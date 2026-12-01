import assert from "node:assert/strict";
import { test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";

test("AboutSection wraps recent favorite in Suspense instead of awaiting at section level", () => {
  const source = readFileSync(
    path.join(process.cwd(), "components/home/AboutSection.tsx"),
    "utf8",
  );

  assert.equal(
    /export default async function AboutSection/.test(source),
    false,
    "AboutSection should not be an async blocking component",
  );
  assert.match(source, /<Suspense\b/);
});

test("next.config.ts enables optimizePackageImports for icon barrels", () => {
  const source = readFileSync(
    path.join(process.cwd(), "next.config.ts"),
    "utf8",
  );

  assert.match(source, /optimizePackageImports/);
  assert.match(source, /react-icons/);
});

test("RootLayout omits unused Geist fonts, min-w-sm, and hidden Footer", () => {
  const source = readFileSync(
    path.join(process.cwd(), "app/layout.tsx"),
    "utf8",
  );

  assert.equal(/Geist/.test(source), false);
  assert.equal(/min-w-sm/.test(source), false);
  assert.equal(/<Footer\s*\/>/.test(source), false);
});
