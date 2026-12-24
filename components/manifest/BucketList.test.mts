import { test } from "bun:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import BucketList from "./BucketList";
import type { BucketItem } from "@/data/manifest";

function render(items: BucketItem[]) {
  return renderToStaticMarkup(createElement(BucketList, { items }));
}

test("an empty bucket list has no progress bar", () => {
  const html = render([]);
  assert.doesNotMatch(html, /<progress|0 of 0/);
  assert.match(html, /No goals yet\./);
});

test("completion follows the month supplied by the owner", () => {
  const done = { title: "Publish my portfolio", doneAt: "2025-01" };
  const open = { title: "Run a half marathon" };
  assert.doesNotMatch(render([open]), /<time|<img/);
  for (const [n, items] of [
    [open, { title: "Visit Japan" }],
    [done, open],
    [done, { title: "Visit Japan", doneAt: "2025-01" }],
  ].entries()) {
    const html = render(items);
    assert.ok(html.includes(`${n} of 2 done`));
    assert.match(html, /<progress[^>]*max="2"/);
    assert.match(html, new RegExp(`<progress[^>]*value="${n}"`));
    assert.equal(html.match(/Done Jan 2025/g)?.length ?? 0, n);
  }
});
