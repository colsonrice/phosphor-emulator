/// Runs after `vite build` and finishes the site for search:
///
///   1. writes every content page and mod directory page as static HTML,
///   2. renders the React pages into their own HTML so a crawler reads the
///      words without running a script (the browser then hydrates them),
///   3. writes sitemap.xml, robots.txt, llms.txt and 404.html.
///
/// Before this ran, the whole site was five documents whose body was an
/// empty <div id="root">, with no sitemap and no robots.txt.

process.env.NODE_ENV = "production";

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { site } from "../content/site.mjs";
import { loadAllPages, loadAppStore, staticPaths } from "./lib/pages/load.mjs";
import { publisher, renderPage, softwareApplication } from "./lib/pages/render.mjs";
import { validatePages } from "./lib/pages/validate.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");

function write(relativePath, contents) {
  const target = join(dist, relativePath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, contents);
}

const pages = await loadAllPages();
const errors = validatePages(pages, { staticPaths, editorial: (page) => page.editorial });
if (errors.length > 0) {
  console.error(`${errors.length} page problem(s):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}

const appStore = loadAppStore();
const css = readFileSync(join(root, "public/assets/pages.css"));
const cssHref = `/assets/pages.css?v=${createHash("sha256").update(css).digest("hex").slice(0, 10)}`;
const pagesByPath = new Map(pages.map((page) => [page.path, page]));

for (const page of pages) {
  write(join(page.path, "index.html"), renderPage(page, { pagesByPath, appStore, cssHref }));
}

// --- 404 -------------------------------------------------------------------

const notFound = {
  path: "/404.html",
  title: "Page not found | Phosphor Emulator",
  description: "That page isn't here. Head back to Phosphor's home page, or browse features, guides and mods.",
  h1: "That page isn't here.",
  kicker: "404",
  crumb: "Not found",
  lede: "The link might be old, or the address might have a typo. Here's where most people are headed.",
  robots: "noindex, follow",
  schema: "page",
  updated: site.updated,
  sections: [{
    blocks: [{
      cards: [
        { href: "/", kicker: "Start here", title: "Phosphor home", text: "What Phosphor is and where to get it." },
        { href: "/features/", kicker: "Features", title: "What it does", text: "Rewind, save states, fast-forward, iCloud saves and more." },
        { href: "/guides/", kicker: "Guides", title: "How to do things", text: "Add games, patch ROM hacks, connect a controller, trade." },
        { href: "/mods/", kicker: "Mods", title: "Mod directory", text: "Community mods you can install in the app." },
      ],
    }],
  }],
};
writeFileSync(join(dist, "404.html"), renderPage(notFound, { pagesByPath, appStore, cssHref }));

// --- React pages -----------------------------------------------------------

const reactPages = [
  { html: "index.html", module: "/src/HomeApp.tsx", name: "default" },
  { html: "library.html", module: "/src/App.tsx", name: "LibraryApp" },
  { html: "privacy.html", module: "/src/privacy/PrivacyApp.tsx", name: "default" },
  { html: "licenses.html", module: "/src/licenses/LicensesApp.tsx", name: "default" },
];

const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    publisher(),
    { "@type": "WebSite", "@id": `${site.origin}/#website`, url: `${site.origin}/`, name: site.name, publisher: { "@id": `${site.origin}/#publisher` }, inLanguage: "en" },
    softwareApplication(appStore),
  ],
};

const vite = await createServer({
  root,
  mode: "production",
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "warn",
});
try {
  for (const entry of reactPages) {
    const module = await vite.ssrLoadModule(entry.module);
    let markup = renderToString(createElement(module[entry.name]));
    // React puts image preloads ahead of the markup. They belong in <head>,
    // and left where they are they sit inside the node the browser hydrates.
    let preloads = "";
    markup = markup.replace(/^(<link rel="preload"[^>]*>)+/, (found) => { preloads = found; return ""; });
    let html = readFileSync(join(dist, entry.html), "utf8");
    if (!html.includes('<div id="root"></div>')) throw new Error(`${entry.html} has no empty #root to render into`);
    html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = html.replace("</head>", `${preloads}</head>`);
    if (entry.html === "index.html") {
      html = html.replace("<!--structured-data-->", `<script type="application/ld+json">${JSON.stringify(homeGraph).replaceAll("<", "\\u003c")}</script>`);
    }
    writeFileSync(join(dist, entry.html), html);
  }
} finally {
  await vite.close();
}

// --- Sitemap, robots, llms.txt ---------------------------------------------

const sitemapEntries = [
  ...staticPaths.map((path) => ({ path, updated: site.updated })),
  ...pages.map((page) => ({ path: page.path, updated: page.updated })),
];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map((entry) => `  <url><loc>${site.origin}${entry.path}</loc><lastmod>${entry.updated}</lastmod></url>`).join("\n")}
</urlset>
`);

write("robots.txt", `# Phosphor Emulator. Everything here is meant to be read.
User-agent: *
Allow: /
# Machine-readable catalogs the app fetches. Nothing in them is a page.
Disallow: /v1/

Sitemap: ${site.origin}/sitemap.xml
`);

const editorial = pages.filter((page) => page.editorial);
const sections = [
  ["Emulators", (page) => page.section === "emulators"],
  ["Features", (page) => page.section === "features"],
  ["Guides", (page) => page.section === "guides"],
  ["Gen1Recomp and mods", (page) => page.section === "gen1recomp" || page.path === "/mods/"],
  ["About", (page) => page.section === "about"],
];
write("llms.txt", `# ${site.name}

> Phosphor is a free emulator for iPhone, iPad, Mac and Apple Watch. It plays Game Boy, Game Boy Color and Game Boy Advance games, plus Nintendo DS games on iPhone and iPad. It has no ads, no accounts and no tracking, and it doesn't include any games: you bring your own legally obtained files.

- App Store: ${site.appStoreUrl}
- Publisher: ${site.publisher}
- Price: free, with no in-app purchases

${sections.map(([heading, belongs]) => `## ${heading}\n\n${[...editorial, ...pages.filter((page) => page.path === "/mods/")]
    .filter((page, index, all) => all.findIndex((other) => other.path === page.path) === index)
    .filter(belongs)
    .map((page) => `- [${page.title.replace(/ \| Phosphor.*$/, "")}](${site.origin}${page.path}): ${page.description}`)
    .join("\n")}`).join("\n\n")}
`);

console.log(`Wrote ${pages.length} pages (${editorial.length} editorial, ${pages.length - editorial.length} from the mod catalog), prerendered ${reactPages.length} React pages, and listed ${sitemapEntries.length} URLs in sitemap.xml.`);
