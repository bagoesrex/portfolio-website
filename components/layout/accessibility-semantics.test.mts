import assert from "node:assert/strict";
import { test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import sitemap from "../../app/sitemap.ts";
import { MORE_ITEMS, NAV_ITEMS } from "../../config/navigation.ts";

function read(relPath: string) {
  return readFileSync(path.join(process.cwd(), relPath), "utf8");
}

test("RootLayout provides skip link and all routes define #main-content", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /href="#main-content"/);

  for (const pagePath of [
    "app/(site)/page.tsx",
    "app/(site)/about/page.tsx",
    "app/(site)/projects/page.tsx",
    "app/(site)/uses/page.tsx",
    "app/(site)/photos/page.tsx",
    "app/(site)/favorites/page.tsx",
    "app/(site)/manifest/page.tsx",
  ]) {
    assert.match(read(pagePath), /<main\b[^>]*id="main-content"/, pagePath);
  }
});

test("Menu lists the five primary routes followed by both More routes", () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.href),
    ["/", "/about", "/projects", "/uses", "/photos"],
  );
  assert.deepEqual(
    MORE_ITEMS.map((i) => i.href),
    ["/favorites", "/manifest"],
  );
  for (const item of [...NAV_ITEMS, ...MORE_ITEMS]) {
    assert.ok(item.icon);
    assert.ok(item.description.trim());
  }
});

test("Photos follows Uses and has a single canonical sitemap entry", () => {
  assert.deepEqual(NAV_ITEMS.slice(-2).map(({href}) => href), ["/uses", "/photos"]);
  assert.equal(sitemap().filter(({url}) => url === "https://bagoesrex.com/photos").length, 1);
});

test("AboutSection uses valid link children, no circular logs link, and non-redirecting tools dock", () => {
  const about = read("components/home/AboutSection.tsx");

  assert.equal(/<Link\b[^>]*>(?:(?!<\/Link>)[\s\S])*?<p\b/.test(about), false);
  assert.equal(/href="\/"/.test(about), false);
  assert.equal(/\/uses/.test(about), false);
  assert.equal(/<button\b/.test(about), false);
  assert.match(about, /className="dock-btn"/);
});

test("IntroSection renders SOCIAL_LINKS once with aria-hidden icons and fixed copy", () => {
  const intro = read("components/about/IntroSection.tsx");

  assert.equal(intro.match(/SOCIAL_LINKS\.map/g)?.length ?? 0, 1);
  assert.match(intro, /<Icon\b[^>]*aria-hidden="true"/);
  assert.match(intro, /Semarang,\s+where/);
});

test("QuotesSection fixes Equivalent Exchange alt text", () => {
  const quotes = read("components/home/QuotesSection.tsx");
  assert.match(quotes, /Equivalent Exchange/);
});
