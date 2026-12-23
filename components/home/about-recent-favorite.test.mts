import assert from "node:assert/strict";
import { mock, spyOn, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToReadableStream } from "react-dom/server";

mock.module("server-only", () => ({}));

test("About streams before the favorite and keeps a profile link without a Spotify ID", async () => {
  const { default: AboutSection } = await import("./AboutSection");
  const original = process.env.STATSFM_USERNAME;
  process.env.STATSFM_USERNAME = "bagoesrex";
  const response = Promise.withResolvers<Response>();
  const request = spyOn(globalThis, "fetch").mockReturnValue(response.promise);
  try {
    // React resolves the shell before the pending music request only with Suspense.
    const stream = await renderToReadableStream(createElement(AboutSection));
    const track = { name: "Thunderclouds", artists: [{ name: "Sia" }] };
    response.resolve(Response.json({ items: [{ position: 1, track }] }));
    const html = await new Response(stream).text();
    assert.match(html, /id="about"/);
    assert.match(html, /Thunderclouds/);
    assert.match(html, /Top track · Last 4 weeks/);
    assert.match(html, /href="https:\/\/stats\.fm\/bagoesrex"/);
    assert.doesNotMatch(html, /plays this week/);
  } finally {
    request.mockRestore();
    if (original === undefined) delete process.env.STATSFM_USERNAME;
    else process.env.STATSFM_USERNAME = original;
  }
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
