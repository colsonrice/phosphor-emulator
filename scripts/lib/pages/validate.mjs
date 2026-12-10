/// The rules every generated page has to meet before it is published.
///
/// The build runs these and so does `npm test`, because a page with a
/// duplicate title or a link to nowhere builds perfectly well and is found
/// months later, by a search engine, as a soft 404.

import { plain } from "./render.mjs";

const TITLE_MAX = 62;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;

/// Words the editorial pages may not use. Each is here for a reason: the
/// first group is the house style (plain words, no em dashes), the second is
/// what Phosphor must never be read as offering.
const bannedEditorial = [
  [/—/, "an em dash (use a comma, a colon or a full stop)"],
  [/–/, "an en dash (write 'to' or use a hyphen)"],
  [/\b(leverage|seamless(ly)?|utili[sz]e|cutting-edge|game-?changer|revolutionary|unleash|supercharge|elevate your)\b/i, "marketing filler"],
  [/!!/, "stacked exclamation marks"],
  [/\b(free roms?|rom downloads?|download roms?|roms? for free|bios download)\b/i, "wording that reads as offering games"],
];

function textOf(page) {
  const parts = [page.title, page.description, page.h1, ...(Array.isArray(page.lede) ? page.lede : [page.lede])];
  for (const section of page.sections ?? []) {
    if (section.h2) parts.push(section.h2);
    for (const item of section.blocks) {
      if (typeof item === "string") parts.push(item);
      else if (item.h3) parts.push(item.h3);
      else if (item.ul) parts.push(...item.ul);
      else if (item.ol) parts.push(...item.ol);
      else if (item.note) parts.push(item.note);
      else if (item.specs) parts.push(...item.specs.flat());
      else if (item.table) parts.push(...item.table.head, ...item.table.rows.flat());
      else if (item.cards) parts.push(...item.cards.flatMap((card) => [card.title, card.text]));
      else if (item.qa) parts.push(...item.qa.flatMap((entry) => [entry.q, entry.a]));
    }
  }
  for (const entry of page.faq ?? []) parts.push(entry.q, entry.a);
  if (page.cta) parts.push(page.cta.heading, page.cta.text);
  return parts.filter(Boolean);
}

export function wordCount(page) {
  return textOf(page).map(plain).join(" ").split(/\s+/).filter(Boolean).length;
}

function linksIn(page) {
  const found = [];
  for (const text of textOf(page)) {
    for (const match of String(text).matchAll(/\]\(([^)\s]+)\)/g)) found.push(match[1]);
  }
  for (const section of page.sections ?? []) {
    for (const item of section.blocks) {
      if (item.cards) found.push(...item.cards.map((card) => card.href));
      if (item.rows) found.push(...item.rows.filter((entry) => entry.href && !entry.external).map((entry) => entry.href));
    }
  }
  found.push(...(page.related ?? []));
  return found;
}

/// `staticPaths` are the pages the generator does not own (the React pages
/// and files in public/), which a content page may still link to.
export function validatePages(pages, { staticPaths = [], editorial = () => true } = {}) {
  const errors = [];
  const known = new Set([...pages.map((page) => page.path), ...staticPaths]);
  const titles = new Map();
  const descriptions = new Map();

  for (const page of pages) {
    const where = page.path ?? "(no path)";
    const fail = (message) => errors.push(`${where}: ${message}`);

    if (!/^\/([a-z0-9-]+\/)*$/.test(page.path ?? "")) fail("path must be lowercase, hyphenated, and end in a slash");
    for (const field of ["title", "description", "h1", "lede", "schema", "updated"]) {
      if (!page[field] || (Array.isArray(page[field]) && page[field].length === 0)) fail(`missing ${field}`);
    }
    if (!page.title || !page.description) continue;

    if (page.title.length > TITLE_MAX) fail(`title is ${page.title.length} characters, over ${TITLE_MAX}`);
    if (page.description.length > DESCRIPTION_MAX) fail(`description is ${page.description.length} characters, over ${DESCRIPTION_MAX}`);
    if (page.description.length < DESCRIPTION_MIN) fail(`description is ${page.description.length} characters, under ${DESCRIPTION_MIN}`);

    if (titles.has(page.title)) fail(`title duplicates ${titles.get(page.title)}`);
    titles.set(page.title, where);
    if (descriptions.has(page.description)) fail(`description duplicates ${descriptions.get(page.description)}`);
    descriptions.set(page.description, where);

    for (const href of linksIn(page)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const target = href.split("#")[0];
      if (target === "") continue;
      if (!known.has(target)) fail(`links to ${href}, which is not a page`);
    }

    if (editorial(page)) {
      for (const text of textOf(page)) {
        for (const [pattern, reason] of bannedEditorial) {
          if (pattern.test(text)) fail(`"${String(text).slice(0, 60)}" has ${reason}`);
        }
      }
      if (!page.hub && wordCount(page) < 250) fail(`only ${wordCount(page)} words, which is too thin to publish`);
      const questions = [
        ...(page.sections ?? []).flatMap((section) => section.blocks.flatMap((item) => item.qa ?? [])),
        ...(page.faq ?? []),
      ];
      for (const entry of questions) {
        if (!/\?$/.test(entry.q.trim())) fail(`question "${entry.q}" does not end with a question mark`);
      }
    }
  }
  return errors;
}
