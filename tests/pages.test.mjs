import assert from "node:assert/strict";
import { test } from "node:test";
import { footer, nav, site } from "../content/site.mjs";
import { loadAllPages, loadAppStore, staticPaths } from "../scripts/lib/pages/load.mjs";
import { renderPage } from "../scripts/lib/pages/render.mjs";
import { validatePages } from "../scripts/lib/pages/validate.mjs";

const pages = await loadAllPages();
const pagesByPath = new Map(pages.map((page) => [page.path, page]));
const known = new Set([...pagesByPath.keys(), ...staticPaths]);
const credit = "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp)";

test("every page meets the publishing rules", () => {
  const errors = validatePages(pages, { staticPaths, editorial: (page) => page.editorial });
  assert.deepEqual(errors, []);
});

test("the header and footer link only to pages that exist", () => {
  const links = [...nav.map((item) => item.href), ...footer.flatMap((column) => column.links.map(([href]) => href))];
  for (const href of links) assert.ok(known.has(href), `${href} is linked from the navigation but is not a page`);
});

test("every page renders as one document with one h1 and its own canonical", () => {
  const appStore = loadAppStore();
  for (const page of pages) {
    const html = renderPage(page, { pagesByPath, appStore, cssHref: "/assets/pages.css" });
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, `${page.path} should have exactly one h1`);
    assert.ok(html.includes(`<link rel="canonical" href="${site.origin}${page.path}">`), `${page.path} is missing its canonical`);
    assert.ok(html.includes(`app-id=${site.appId}`), `${page.path} is missing the App Store banner`);
    for (const block of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      assert.doesNotThrow(() => JSON.parse(block[1]), `${page.path} has structured data that is not JSON`);
    }
  }
});

// Term 1 of the engine's licence: the credit has to be visible wherever the
// engine is featured. A page about Gen1Recomp or its mods that drops the
// line is a page that breaks the terms Phosphor ships it under.
test("every Gen1Recomp and mod page carries the engine's credit line", () => {
  const appStore = loadAppStore();
  const owed = pages.filter((page) => page.section === "gen1recomp" || page.section === "mods"
    || ["/features/mods/", "/guides/install-mods/", "/guides/play-with-gen1recomp/"].includes(page.path));
  assert.ok(owed.length > 100, "expected the mod directory to be among the pages checked");
  for (const page of owed) {
    const html = renderPage(page, { pagesByPath, appStore, cssHref: "/assets/pages.css" });
    assert.ok(html.includes(credit), `${page.path} features Gen1Recomp without its credit line`);
  }
});

// A creator who has granted nothing is listed, and linked to, but never
// given a page of ours that could outrank their own.
test("only open-licence mods get a page of their own", async () => {
  const { readFileSync } = await import("node:fs");
  const manifest = JSON.parse(readFileSync(new URL("../public/v1/manifest.json", import.meta.url), "utf8"));
  const open = new Set(manifest.entries.filter((entry) => entry.permission === "open-license" && entry.download).map((entry) => `/mods/${entry.id}/`));
  const reserved = /^\/mods\/(games|categories)\//;
  const modPages = pages.filter((page) => page.path.startsWith("/mods/") && page.path !== "/mods/" && !reserved.test(page.path));
  assert.equal(modPages.length, open.size);
  for (const page of modPages) assert.ok(open.has(page.path), `${page.path} has a page but is not open-licence`);
});
