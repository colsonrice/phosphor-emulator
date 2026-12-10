# Writing pages for phosphoremulator.com

Every file under `content/pages/` default-exports one page object, or an
array of them. `scripts/build-pages.mjs` turns each into a static HTML page at
its `path`. Run `npm run check:pages` while you write and `npm test` before
you push: both apply the rules below, and the build refuses a page that
breaks them.

## Voice

Phosphor's pages follow Slack's writing style: **clear, concise, human**.
Slack's five copy principles are the test. A page should show at least three.

1. **Don't make me think.** Answer the question the reader arrived with in
   the first two sentences.
2. **Make it memorable.** A little play is welcome in a headline, a lede or a
   closing line. Never inside instructions.
3. **Be compelling.** Say what's in it for the reader.
4. **Be approachable.** Write to one person, as "you", in the words they'd
   use. Expert enough for someone who knows what a BPS patch is, plain enough
   for someone who doesn't.
5. **Respect the reader.** Every word earns its place. Put what matters first.

The mechanics:

- Sentence case for headings and titles.
- Contractions, second person, active voice.
- Short sentences. Paragraphs of one to three.
- Plain words. No filler: "seamless", "leverage", "utilize", "cutting-edge",
  "revolutionary", "unleash" and friends fail the check.
- No em dashes or en dashes. Use a comma, a colon or a full stop.
- At most one exclamation mark on a page. No emoji.
- US spelling. Numerals for numbers. `×` for speeds.
- Say what doesn't work, plainly, and what to do instead.

## What a page may claim

Only what the shipping app does. A page that describes a menu that isn't
there sends a reader hunting for it, so when you don't know the exact label,
be general ("open the game's menu").

- Phosphor doesn't include games. Never say or imply where to get them, other
  than from cartridges the reader owns. Don't name ROM sites or other
  emulators.
- Don't promise performance ("full speed", "no lag") or compatibility.
- Nintendo DS and Gen1Recomp are iPhone and iPad only. Say so wherever they
  come up beside Mac or Apple Watch.
- Any page that features Gen1Recomp or its mods carries the engine's credit
  line, verbatim, and `tests/pages.test.mjs` checks it:

  > Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp)

## The page object

```js
export default {
  path: "/features/rewind/",   // lowercase, hyphenated, ends in a slash
  section: "features",         // "emulators", "features", "guides", "gen1recomp" or "about"
  order: 1,                    // position on the section's hub page
  schema: "software",          // "software" (landing and feature pages), "article" (guides), "page"
  kicker: "Feature",
  title: "…",                  // <title>, 62 characters at most, unique
  description: "…",            // meta description, 70 to 160 characters, unique
  h1: "…",
  card: { title: "…", text: "…" },   // how hubs and "Keep reading" list the page
  lede: ["…", "…"],
  facts: [["Label", "Value"]],       // optional strip under the lede
  sections: [{ h2: "…", blocks: [/* see below */] }],
  faq: [{ q: "…?", a: "…" }],
  related: ["/features/save-states/"],
  cta: { heading: "…", text: "…" },
};
```

Blocks: a string is a paragraph. `{ ul: [] }`, `{ ol: [] }` (numbered steps),
`{ h3: "" }`, `{ note: "" }`, `{ specs: [["Term", "Detail"]] }`,
`{ table: { head: [], rows: [[]] } }`, `{ qa: [{ q, a }] }`,
`{ cards: [{ href, kicker, title, text }] }` and
`{ img: { src, alt, width, height, caption } }`.

Inline: `**bold**`, `` `code` `` and `[text](/path/)`. Internal links must be
pages that exist; the check tells you when one isn't.

A page needs at least 250 words. Hub pages (`hub: "features"`) list their
section's pages on their own and are exempt.
