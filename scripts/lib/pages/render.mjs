/// Turns a page object from content/pages into a complete HTML document.
///
/// These pages are plain HTML with one stylesheet and no script. That is the
/// point of them: the rest of the site is client-rendered React, which a
/// crawler has to execute before it sees a word, and these are the pages
/// written to be found.

import { footer, nav, site } from "../../../content/site.mjs";

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/// The small inline markup the content files use: **bold**, `code` and
/// [text](href). Everything else is escaped, so a content file cannot inject
/// markup by accident.
export function inline(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const external = /^https?:\/\//.test(href);
    const rel = external ? ' rel="noopener"' : "";
    return `<a href="${href}"${rel}>${label}</a>`;
  });
  return html;
}

/// Plain text of a string that may carry inline markup, for JSON-LD and
/// meta tags, where markup would be read as literal characters.
export function plain(text) {
  return String(text)
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

export function slugify(text) {
  return plain(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function block(item) {
  if (typeof item === "string") return `<p>${inline(item)}</p>`;
  if (item.h3) return `<h3>${inline(item.h3)}</h3>`;
  if (item.ul) return `<ul>${item.ul.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`;
  if (item.ol) {
    return `<ol class="steps">${item.ol.map((li) => `<li><div>${inline(li)}</div></li>`).join("")}</ol>`;
  }
  if (item.note) return `<p class="note"><span>Note</span>${inline(item.note)}</p>`;
  if (item.specs) {
    return `<dl class="specs">${item.specs
      .map(([term, detail]) => `<div><dt>${inline(term)}</dt><dd>${inline(detail)}</dd></div>`)
      .join("")}</dl>`;
  }
  if (item.table) {
    const head = item.table.head.map((cell) => `<th scope="col">${inline(cell)}</th>`).join("");
    const rows = item.table.rows
      .map((row) => `<tr>${row.map((cell, index) =>
        index === 0 ? `<th scope="row">${inline(cell)}</th>` : `<td>${inline(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  if (item.qa) {
    return item.qa.map((entry) => `<div class="qa"><h3>${inline(entry.q)}</h3><p>${inline(entry.a)}</p></div>`).join("");
  }
  if (item.cards) return cardGrid(item.cards);
  if (item.rows) {
    return `<ul class="rows">${item.rows.map((entry) => {
      const title = entry.href
        ? `<a href="${escapeHtml(entry.href)}"${entry.external ? ' rel="noopener"' : ""}>${escapeHtml(entry.title)}${entry.external ? ' <span aria-hidden="true">↗</span>' : ""}</a>`
        : escapeHtml(entry.title);
      const tags = entry.tags?.length ? `<span class="row-tags">${entry.tags.map(escapeHtml).join(" · ")}</span>` : "";
      return `<li><div><strong>${title}</strong><span class="row-by">by ${escapeHtml(entry.by)}</span></div><p>${escapeHtml(entry.text)}</p>${tags}</li>`;
    }).join("")}</ul>`;
  }
  if (item.img) {
    const { src, alt, width, height, caption } = item.img;
    return `<figure class="shot"><img src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">${
      caption ? `<figcaption>${inline(caption)}</figcaption>` : ""}</figure>`;
  }
  throw new Error(`Unknown content block: ${JSON.stringify(item).slice(0, 120)}`);
}

export function cardGrid(cards) {
  return `<ul class="cards">${cards
    .map((card) => `<li><a href="${card.href}"><span class="card-kicker">${escapeHtml(card.kicker ?? "")}</span><strong>${inline(card.title)}</strong><span class="card-text">${inline(card.text)}</span></a></li>`)
    .join("")}</ul>`;
}

export function breadcrumbsFor(page, pagesByPath) {
  const name = (other) => other.crumb ?? other.card?.title ?? other.h1;
  const crumbs = [{ name: "Phosphor", path: "/" }];
  // The system and device landing pages live at the top level, where their
  // addresses are shortest, but they belong to the Emulators hub.
  const hub = page.section === "emulators" ? pagesByPath.get("/emulators/") : null;
  if (hub && hub.path !== page.path) crumbs.push({ name: name(hub), path: hub.path });
  const parts = page.path.split("/").filter(Boolean);
  let walked = "/";
  for (let index = 0; index < parts.length - 1; index += 1) {
    walked += `${parts[index]}/`;
    const parent = pagesByPath.get(walked);
    if (parent) crumbs.push({ name: name(parent), path: walked });
  }
  crumbs.push({ name: name(page), path: page.path });
  return crumbs;
}

function jsonLd(objects) {
  return objects
    .map((object) => `<script type="application/ld+json">${JSON.stringify(object).replaceAll("<", "\\u003c")}</script>`)
    .join("\n    ");
}

export function softwareApplication(appStore) {
  const app = {
    "@type": "SoftwareApplication",
    "@id": `${site.origin}/#app`,
    name: site.name,
    description: "A free Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS emulator for iPhone, iPad, Mac and Apple Watch.",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Emulator",
    operatingSystem: "iOS 17.0 or later, iPadOS 17.0 or later, macOS 14.0 or later, watchOS 10.0 or later",
    url: `${site.origin}/`,
    installUrl: site.appStoreUrl,
    downloadUrl: site.appStoreUrl,
    image: `${site.origin}/assets/phosphor/app-icon.png`,
    screenshot: `${site.origin}/assets/phosphor/screenshot-1.png`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    author: { "@id": `${site.origin}/#publisher` },
    publisher: { "@id": `${site.origin}/#publisher` },
  };
  if (appStore?.version) app.softwareVersion = appStore.version;
  if (appStore?.ratingCount > 0) {
    app.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: appStore.ratingValue.toFixed(1),
      ratingCount: appStore.ratingCount,
      bestRating: "5",
      worstRating: "1",
    };
  }
  return app;
}

export function publisher() {
  return {
    "@type": "Organization",
    "@id": `${site.origin}/#publisher`,
    name: site.publisher,
    url: site.publisherUrl,
    logo: `${site.origin}/assets/phosphor/app-icon.png`,
  };
}

function structuredData(page, crumbs, appStore) {
  const url = site.origin + page.path;
  const graph = [publisher()];
  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: plain(crumb.name),
      item: site.origin + crumb.path,
    })),
  });
  const about = { "@id": `${site.origin}/#app` };
  if (page.schema === "software") {
    graph.push(softwareApplication(appStore));
    graph.push({ "@type": "WebPage", "@id": url, url, name: page.title, description: page.description, about, dateModified: page.updated });
  } else if (page.schema === "article") {
    graph.push({
      "@type": "TechArticle",
      "@id": url,
      url,
      headline: plain(page.h1),
      description: page.description,
      datePublished: page.published ?? page.updated,
      dateModified: page.updated,
      author: { "@id": `${site.origin}/#publisher` },
      publisher: { "@id": `${site.origin}/#publisher` },
      image: site.origin + site.socialImage,
      about,
      mainEntityOfPage: url,
    });
  } else if (page.schema === "mod") {
    graph.push(page.modSchema);
  } else {
    graph.push({ "@type": page.schema === "collection" ? "CollectionPage" : "WebPage", "@id": url, url, name: page.title, description: page.description, about, dateModified: page.updated });
  }
  const questions = [
    ...(page.sections ?? []).flatMap((section) => section.blocks.flatMap((item) => item.qa ?? [])),
    ...(page.faq ?? []),
  ];
  if (questions.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: questions.map((entry) => ({
        "@type": "Question",
        name: plain(entry.q),
        acceptedAnswer: { "@type": "Answer", text: plain(entry.a) },
      })),
    });
  }
  return jsonLd([{ "@context": "https://schema.org", "@graph": graph }]);
}

export function headTags({ title, description, path, image, type = "website", robots }) {
  const url = site.origin + path;
  const social = site.origin + (image ?? site.socialImage);
  return `<meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${url}">
    <meta name="robots" content="${robots ?? "index, follow, max-image-preview:large, max-snippet:-1"}">
    <meta name="apple-itunes-app" content="app-id=${site.appId}">
    <meta name="theme-color" content="#020807">
    <meta property="og:site_name" content="${site.name}">
    <meta property="og:type" content="${type}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${social}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Phosphor Emulator: Game Boy, GBA and Nintendo DS on iPhone, iPad, Mac and Apple Watch">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${social}">
    <link rel="icon" type="image/png" sizes="48x48" href="/assets/phosphor/favicon-48.png">
    <link rel="apple-touch-icon" href="/assets/phosphor/apple-touch-icon.png">`;
}

const fontTags = `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">`;

function header(current) {
  const links = nav
    .map((item) => {
      const active = current.startsWith(item.href) ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    })
    .join("");
  return `<header class="site-header">
      <a class="brand" href="/" aria-label="Phosphor Emulator home"><img src="${site.icon}" alt="" width="38" height="38"><span>phosphor<i>_</i></span></a>
      <nav aria-label="Main navigation">${links}</nav>
      <a class="get-app" href="${site.appStoreUrl}">Get the app <span aria-hidden="true">↗</span></a>
    </header>`;
}

function siteFooter() {
  const columns = footer
    .map((column) => `<div><h2>${column.heading}</h2><ul>${column.links
      .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div>`)
    .join("");
  return `<footer class="site-footer">
      <div class="footer-columns">${columns}</div>
      <div class="footer-legal">
        <p>© 2026 ${site.publisher}. Phosphor is free on the <a href="${site.appStoreUrl}">App Store</a>.</p>
        <p>Phosphor doesn't include games, ROMs or BIOS files. Bring your own legally obtained game files. Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS are trademarks of Nintendo. Pokémon is a trademark of Nintendo, Creatures and GAME FREAK. Phosphor isn't affiliated with, sponsored by or endorsed by any of them.</p>
      </div>
    </footer>`;
}

function callToAction(page) {
  const heading = page.cta?.heading ?? "Play it on Phosphor.";
  const text = page.cta?.text ?? "Free on the App Store. No ads, no account, no tracking.";
  return `<aside class="cta" aria-label="Get Phosphor">
      <img src="/assets/phosphor/app-icon-192.webp" alt="Phosphor Emulator app icon" width="96" height="96" loading="lazy">
      <div><h2>${inline(heading)}</h2><p>${inline(text)}</p></div>
      <a class="button" href="${site.appStoreUrl}"><small>Download on the</small>App Store</a>
    </aside>`;
}

/// The whole document for one content page.
export function renderPage(page, { pagesByPath, appStore, cssHref }) {
  const crumbs = breadcrumbsFor(page, pagesByPath);
  const sections = page.sections ?? [];
  const toc = sections.filter((section) => section.h2);
  const ledes = Array.isArray(page.lede) ? page.lede : [page.lede];

  const crumbHtml = crumbs
    .map((crumb, index) => index === crumbs.length - 1
      ? `<li aria-current="page">${inline(crumb.name)}</li>`
      : `<li><a href="${crumb.path}">${inline(crumb.name)}</a></li>`)
    .join("");

  const tocHtml = toc.length >= 3
    ? `<nav class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc
      .map((section) => `<li><a href="#${section.id ?? slugify(section.h2)}">${inline(section.h2)}</a></li>`)
      .concat(page.faq?.length ? ['<li><a href="#questions">Questions</a></li>'] : [])
      .join("")}</ol></nav>`
    : "";

  const sectionHtml = sections
    .map((section) => {
      const id = section.id ?? (section.h2 ? slugify(section.h2) : "");
      const heading = section.h2 ? `<h2 id="${id}">${inline(section.h2)}</h2>` : "";
      return `<section>${heading}${section.blocks.map(block).join("")}</section>`;
    })
    .join("\n        ");

  const faqHtml = page.faq?.length
    ? `<section class="faq"><h2 id="questions">${inline(page.faqHeading ?? "Questions")}</h2>${page.faq
      .map((entry) => `<div class="qa"><h3>${inline(entry.q)}</h3><p>${inline(entry.a)}</p></div>`)
      .join("")}</section>`
    : "";

  const related = (page.related ?? [])
    .map((path) => pagesByPath.get(path))
    .filter(Boolean);
  const relatedHtml = related.length
    ? `<section class="related"><h2>Keep reading</h2>${cardGrid(related.map((other) => ({
      href: other.path,
      kicker: other.kicker,
      title: other.card?.title ?? other.h1,
      text: other.card?.text ?? other.description,
    })))}</section>`
    : "";

  const factsHtml = page.facts?.length
    ? `<dl class="facts">${page.facts.map(([term, detail]) => `<div><dt>${inline(term)}</dt><dd>${inline(detail)}</dd></div>`).join("")}</dl>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    ${headTags({ title: page.title, description: page.description, path: page.path, type: page.schema === "article" ? "article" : "website", robots: page.robots })}
    ${fontTags}
    <link rel="stylesheet" href="${cssHref}">
    ${structuredData(page, crumbs, appStore)}
  </head>
  <body>
    <a class="skip" href="#main">Skip to content</a>
    ${header(page.path)}
    <main id="main" class="${toc.length >= 3 ? "doc has-toc" : "doc"}">
      <div class="${page.shot ? "doc-head has-shot" : "doc-head"}">
        <nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbHtml}</ol></nav>
        <div class="head-copy">
          <p class="kicker">${escapeHtml(page.kicker ?? "")}</p>
          <h1>${inline(page.h1)}</h1>
          ${ledes.map((lede) => `<p class="lede">${inline(lede)}</p>`).join("")}
          ${page.hideGet ? "" : `<p class="head-actions"><a class="button" href="${site.appStoreUrl}"><small>Download on the</small>App Store</a><span>Free. No ads, no account, no tracking.</span></p>`}
        </div>
        ${page.shot ? `<figure class="head-shot"><img src="${page.shot.src}" alt="${escapeHtml(page.shot.alt)}" width="${page.shot.width}" height="${page.shot.height}" fetchpriority="high"></figure>` : ""}
        ${factsHtml}
      </div>
      ${tocHtml}
      <article class="doc-body">
        ${sectionHtml}
        ${faqHtml}
      </article>
      ${relatedHtml}
      ${callToAction(page)}
    </main>
    ${siteFooter()}
  </body>
</html>
`;
}

export { fontTags, header, siteFooter };
