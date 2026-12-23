import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const order = new Intl.Collator("en", { numeric: true });
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function files(dir) {
  if (!(await fs.lstat(dir)).isDirectory())
    throw new Error(`Invalid folder: ${dir}`);
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const bad = entries.find(
    (e) => !e.isFile() || !/\.(jpe?g|png|webp)$/i.test(e.name),
  );
  if (bad || !entries.length)
    throw new Error(`Unexpected input: ${bad?.name ?? dir}`);
  return entries
    .map((e) => e.name)
    .sort()
    .sort(order.compare);
}

async function verify(dir, expected) {
  const names = await files(dir);
  if (names.length !== expected.length)
    throw new Error(`File count changed: ${dir}`);
  for (const [i, name] of names.entries()) {
    const [file, hash] = expected[i];
    if (name !== file || digest(await fs.readFile(join(dir, name))) !== hash)
      throw new Error(`File changed: ${join(dir, name)}`);
  }
}

async function encodePhoto(input, name) {
  let smallest = Infinity;
  for (const edge of [1600, 1440, 1280, 1024, 800]) {
    for (const quality of [84, 78, 72, 66]) {
      const bytes = await sharp(input)
        .autoOrient()
        .resize({
          width: edge,
          height: edge,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality })
        .toBuffer();
      if (bytes.length < 300_000) return bytes;
      smallest = Math.min(smallest, bytes.length);
    }
  }
  throw new Error(`${name}: smallest WebP is ${smallest} bytes`);
}

export async function optimizePhotos(root) {
  const dir = join(root, "public/images/photos");
  const local = join(root, ".photos-local");
  const originals = join(local, "originals");
  const previous = join(local, "previous");
  const mapFile = join(local, "map.json");
  const pending = join(local, "pending.json");
  await fs.mkdir(local, { recursive: true });
  const state = await fs.readdir(local);
  if (
    state.includes("previous") ||
    state.includes("pending.json") ||
    state.some((name) => name.startsWith("stage-"))
  )
    throw new Error(`Interrupted run: inspect backups in ${local}`);

  const repeat = state.includes("map.json");
  const source = repeat ? originals : dir;
  const names = await files(source);
  const old = repeat ? JSON.parse(await fs.readFile(mapFile, "utf8")) : [];
  const numbered = names.filter((name) => /^\d+\.webp$/i.test(name));
  if (repeat) {
    await verify(
      originals,
      old.map((row) => [row.source, row.originalHash]),
    );
  } else if (
    numbered.length === names.length ||
    (numbered.length &&
      numbered.every(
        (name, index) => name.toLowerCase() === `${index + 1}.webp`,
      ))
  ) {
    throw new Error(
      `Restore your original photos in ${originals} and map.json before rerunning`,
    );
  }

  const stage = await fs.mkdtemp(join(local, "stage-"));
  let createdPending = false;
  try {
    const mapping = [];
    for (const [index, name] of names.entries()) {
      const bytes = await fs.readFile(join(source, name));
      const { format } = await sharp(bytes).metadata();
      if (!["jpeg", "png", "webp"].includes(format))
        throw new Error(`Unsupported photo: ${name}`);
      const output = `${index + 1}.webp`;
      const result = await encodePhoto(bytes, name);
      const { width, height } = await sharp(result).metadata();
      console.log(
        `${name} -> ${output}: ${width}x${height}, ${result.length} bytes`,
      );
      await fs.writeFile(join(stage, output), result, { flag: "wx" });
      mapping.push({
        source: name,
        output,
        originalHash: digest(bytes),
        outputHash: digest(result),
      });
    }
    const inputs = mapping.map((row) => [row.source, row.originalHash]);
    const outputs = mapping.map((row) => [row.output, row.outputHash]);
    await verify(stage, outputs);
    if (!state.includes("originals")) {
      await fs.cp(dir, originals, {
        recursive: true,
        force: false,
        errorOnExist: true,
      });
    }
    await verify(originals, inputs);
    const expected = repeat
      ? old.map((row) => [row.output, row.outputHash])
      : inputs;
    await verify(dir, expected);
    await fs.writeFile(pending, JSON.stringify(mapping, null, 2), {
      flag: "wx",
    });
    createdPending = true;
    await fs.rename(dir, previous);
    try {
      await verify(previous, expected);
      await fs.rename(stage, dir);
      try {
        await fs.rename(pending, mapFile);
        createdPending = false;
      } catch (error) {
        await fs.rename(dir, stage);
        throw error;
      }
    } catch (error) {
      await fs.rename(previous, dir);
      throw error;
    }
    await fs.rm(previous, { recursive: true });
  } finally {
    if (createdPending) await fs.rm(pending);
    await fs.rm(stage, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await optimizePhotos(process.cwd());
