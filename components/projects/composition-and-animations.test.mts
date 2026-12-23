import assert from "node:assert/strict";
import { test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function read(relPath: string) {
  return readFileSync(path.join(process.cwd(), relPath), "utf8");
}

test("ProjectCard and ToolGrid eliminate duplicated card and grid markup", () => {
  assert.equal(
    existsSync(path.join(process.cwd(), "components/projects/ProjectCard.tsx")),
    true,
  );
  assert.equal(
    existsSync(path.join(process.cwd(), "components/uses/ToolGrid.tsx")),
    true,
  );

  const homeProjects = read("components/home/ProjectsSection.tsx");
  const projectsPage = read("app/(site)/projects/page.tsx");
  const usesPage = read("app/(site)/uses/page.tsx");

  assert.match(homeProjects, /<ProjectCard\b/);
  assert.match(projectsPage, /<ProjectCard\b/);
  assert.match(projectsPage, /headingAs="h2"/);
  assert.match(usesPage, /<ToolGrid\b/);
});

test("usePrefersReducedMotion is shared and ToleToleMusicBox removes hidden pin button", () => {
  assert.equal(
    existsSync(path.join(process.cwd(), "lib/use-prefers-reduced-motion.ts")),
    true,
  );

  const ranpo = read("components/home/RanpoSprite.tsx");
  const tole = read("components/about/ToleToleMusicBox.tsx");

  assert.match(ranpo, /usePrefersReducedMotion/);
  assert.match(tole, /usePrefersReducedMotion/);
  assert.equal(/subscribeToReducedMotion/.test(ranpo), false);
  assert.equal(/subscribeToReducedMotion/.test(tole), false);
  assert.equal(/toggle-pinned/.test(tole), false);
});

test("UI transitions avoid transition-all and layout properties", () => {
  for (const file of [
    "components/home/HeroSection.tsx",
    "components/home/AboutSection.tsx",
    "components/home/RecentFavoriteCard.tsx",
    "components/layout/Header.tsx",
    "components/ui/button.tsx",
    "components/projects/ProjectCard.tsx",
  ]) {
    assert.equal(/\btransition-all\b/.test(read(file)), false, file);
  }

  const hero = read("components/home/HeroSection.tsx");
  const card = read("components/home/RecentFavoriteCard.tsx");

  assert.equal(/group-hover:top-/.test(hero), false);
  assert.equal(/group-hover\/card:-right-/.test(card), false);
  assert.equal(/group-hover\/link:-mt-/.test(card), false);
});

test("globals.css isolates app-header view transition backdrop blur and respects reduced motion for marquee", () => {
  const css = read("app/globals.css");
  assert.match(css, /::view-transition-old\(app-header\)/);
  assert.match(css, /::view-transition-new\(app-header\)/);
  assert.match(css, /@layer utilities\s*\{[\s\S]*?\.animate-marquee/);
});

test("reduced-motion overrides cover RanpoSprite hover, AboutSection arrow translate, and package.json test script", () => {
  const about = read("components/home/AboutSection.tsx");
  const ranpo = read("components/home/RanpoSprite.tsx");
  const pkg = JSON.parse(read("package.json")) as {
    scripts?: { test?: string };
  };

  assert.equal(
    /motion-reduce:group-hover\/link:transform-none/.test(about),
    false,
  );
  assert.match(about, /motion-reduce:group-hover\/link:translate-none/);
  assert.match(ranpo, /motion-reduce:transition-none/);
  assert.match(ranpo, /motion-reduce:hover:scale-100/);
  assert.match(ranpo, /motion-reduce:hover:rotate-0/);
  assert.equal(pkg.scripts?.test, "bun test");
});
