import assert from "node:assert/strict";
import { test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";

test("AboutSection awaits recent favorite on the server without Suspense loading fallback", () => {
  const source = readFileSync(
    path.join(process.cwd(), "components/home/AboutSection.tsx"),
    "utf8",
  );

  assert.match(source, /export default async function AboutSection/);
  assert.equal(/<Suspense\b/.test(source), false);
  assert.equal(/RecentFavoriteFallback/.test(source), false);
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
