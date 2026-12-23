import { afterEach, beforeEach, spyOn, test } from "bun:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { optimizePhotos } from "./optimize-photos.mjs";

let root: string, dir: string;
beforeEach(async () => {
  root = await fs.mkdtemp(join(tmpdir(), "gallery-"));
  dir = join(root, "public/images/photos");
  await fs.mkdir(dir, { recursive: true });
});
afterEach(async () => {
  await fs.rm(root, { force: true, recursive: true });
});

const image = (width = 80, height = 60) =>
  sharp({ create: { width, height, channels: 3, background: "orange" } });

async function snapshot(folder: string) {
  const names = (await fs.readdir(folder)).sort();
  return Promise.all(
    names.map(async (name) => [name, await fs.readFile(join(folder, name))]),
  );
}

test("numeric order, verified originals and repeatable output", async () => {
  for (const [i, name] of ["1.webp", "14.webp", "2.webp", "a.jpg"].entries()) {
    await image(100 + i).toFile(join(dir, name));
  }
  const before = await snapshot(dir);
  await optimizePhotos(root);
  assert.deepEqual(
    await snapshot(join(root, ".photos-local/originals")),
    before,
  );
  const map = await Bun.file(join(root, ".photos-local/map.json")).json();
  assert.deepEqual(
    map.map((row: { source: string }) => row.source),
    ["1.webp", "2.webp", "14.webp", "a.jpg"],
  );
  assert.equal(
    (await sharp(await fs.readFile(join(dir, "2.webp"))).metadata()).width,
    102,
  );
  const once = await snapshot(dir);
  await optimizePhotos(root);
  assert.deepEqual(await snapshot(dir), once);
  await fs.writeFile(join(dir, "2.webp"), "new content");
  await assert.rejects(optimizePhotos(root));
  assert.equal(await fs.readFile(join(dir, "2.webp"), "utf8"), "new content");
});

test("detect WebP behind PNG extension, apply EXIF once and strip metadata", async () => {
  await fs.writeFile(join(dir, "a.png"), await image().webp().toBuffer());
  await image(120, 80)
    .withMetadata({ orientation: 6 })
    .toFile(join(dir, "b.jpg"));
  await optimizePhotos(root);
  const dimensions = [];
  for (const name of ["1.webp", "2.webp"]) {
    const m = await sharp(await fs.readFile(join(dir, name))).metadata();
    assert.equal(m.format, "webp");
    assert.equal(m.exif, undefined);
    dimensions.push([m.width, m.height]);
  }
  assert.deepEqual(dimensions, [
    [80, 60],
    [80, 120],
  ]);
});

for (const name of ["broken.jpg", "notes.txt", "1.webp"]) {
  test(`refuse unsafe input ${name} without changing public files`, async () => {
    if (name === "1.webp") await image().toFile(join(dir, name));
    else await fs.writeFile(join(dir, name), "not an image");
    const before = await snapshot(dir);
    await assert.rejects(optimizePhotos(root));
    assert.deepEqual(await snapshot(dir), before);
  });
}

test("missing archived originals cannot renumber published photos", async () => {
  await image().toFile(join(dir, "a.jpg"));
  await image(120).toFile(join(dir, "b.jpg"));
  await optimizePhotos(root);
  const before = await snapshot(dir);
  const map = join(root, ".photos-local/map.json");
  const originalMap = await fs.readFile(map);
  await fs.unlink(join(root, ".photos-local/originals/a.jpg"));
  await assert.rejects(optimizePhotos(root), /File count changed/);
  assert.deepEqual(await snapshot(dir), before);
  assert.deepEqual(await fs.readFile(map), originalMap);
});

test("an extra JPEG cannot turn a published sequence into originals", async () => {
  for (const name of ["1.webp", "2.webp", "new.jpg"]) {
    await image().toFile(join(dir, name));
  }
  const before = await snapshot(dir);
  await assert.rejects(optimizePhotos(root), /Restore/);
  assert.deepEqual(await snapshot(dir), before);
});

test("preserve a pending mapping from an interrupted run", async () => {
  await image().toFile(join(dir, "photo.jpg"));
  const pending = join(root, ".photos-local/pending.json");
  await fs.mkdir(join(root, ".photos-local"));
  await fs.writeFile(pending, "recovery data");
  await assert.rejects(optimizePhotos(root), /Interrupted run/);
  assert.equal(await fs.readFile(pending, "utf8"), "recovery data");
});

test("restore previous folder on failed publication", async () => {
  await image().toFile(join(dir, "test.jpg"));
  const before = await snapshot(dir);
  const rename = fs.rename;
  const spy = spyOn(fs, "rename").mockImplementation(async (from, to) => {
    if (to === dir && String(from).includes("stage-"))
      throw new Error("publication failed");
    return rename(from, to);
  });
  try {
    await assert.rejects(optimizePhotos(root), /publication failed/);
    assert.deepEqual(await snapshot(dir), before);
  } finally {
    spy.mockRestore();
  }
  await optimizePhotos(root);
  assert.deepEqual(await fs.readdir(dir), ["1.webp"]);
});
