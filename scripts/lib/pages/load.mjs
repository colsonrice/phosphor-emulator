/// Reads every page the generator owns: the editorial pages under
/// content/pages and the mod directory built from the published catalog.
/// The build and the tests both call this, so they cannot disagree about
/// what the site contains.

import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { pageShots, shots } from "../../../content/shots.mjs";
import { site } from "../../../content/site.mjs";
import { buildModPages } from "./mods.mjs";

const root = resolve(import.meta.dirname, "../../..");

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith(".mjs") ? [full] : [];
  });
}

/// The pages the generator does not write but a content page may link to.
export const staticPaths = ["/", "/library.html", "/privacy.html", "/licenses.html", "/logo.html"];

export async function loadEditorialPages() {
  const pages = [];
  for (const file of walk(join(root, "content/pages")).sort()) {
    const module = await import(pathToFileURL(file).href);
    const exported = Array.isArray(module.default) ? module.default : [module.default];
    for (const page of exported) {
      const shot = shots[pageShots[page.path]];
      pages.push({ schema: "page", updated: site.updated, editorial: true, ...(shot ? { shot } : {}), ...page });
    }
  }
  return pages;
}

export function loadModPages() {
  const manifest = JSON.parse(readFileSync(join(root, "public/v1/manifest.json"), "utf8"));
  return buildModPages(manifest, String(manifest.generated ?? site.updated).slice(0, 10));
}

export function loadAppStore() {
  return JSON.parse(readFileSync(join(root, "content/app-store.json"), "utf8"));
}

/// Hub pages list their section's pages as cards. Resolved here, once, so
/// a new page in content/pages appears on its hub without a second edit.
export function resolveHubs(pages) {
  for (const page of pages) {
    if (!page.hub) continue;
    const children = pages
      .filter((other) => other.section === page.hub && other.path !== page.path && !other.hub)
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.h1.localeCompare(b.h1));
    page.sections = [
      ...(page.sections ?? []),
      {
        h2: page.hubHeading,
        blocks: [{
          cards: children.map((child) => ({
            href: child.path,
            kicker: child.kicker,
            title: child.card?.title ?? child.h1,
            text: child.card?.text ?? child.description,
          })),
        }],
      },
      ...(page.afterHub ?? []),
    ];
  }
  return pages;
}

export async function loadAllPages() {
  const pages = [...await loadEditorialPages(), ...loadModPages()];
  return resolveHubs(pages);
}
