/// Builds the /mods/ directory from the published catalog.
///
/// The app and library.html already list every one of these. What this adds
/// is a copy a crawler can read without running a script: a page per game, a
/// page per kind of mod, and a page for each mod whose creator has published
/// it under an open licence.
///
/// Only open-licence mods get a page of their own. A creator who has granted
/// nothing is still listed (the catalog policy says why), but every such row
/// links to the creator's own project and to nothing of ours, so a search
/// for their mod's name finds them and not a page about them.

import { site } from "../../../content/site.mjs";

export const gameNames = {
  red: "Pokémon Red",
  blue: "Pokémon Blue",
  yellow: "Pokémon Yellow",
  gold: "Pokémon Gold",
  silver: "Pokémon Silver",
  crystal: "Pokémon Crystal",
  firered: "Pokémon FireRed",
  leafgreen: "Pokémon LeafGreen",
  ruby: "Pokémon Ruby",
  sapphire: "Pokémon Sapphire",
  emerald: "Pokémon Emerald",
};

const gameSystems = {
  red: "Game Boy", blue: "Game Boy", yellow: "Game Boy",
  gold: "Game Boy Color", silver: "Game Boy Color", crystal: "Game Boy Color",
  firered: "Game Boy Advance", leafgreen: "Game Boy Advance", ruby: "Game Boy Advance",
  sapphire: "Game Boy Advance", emerald: "Game Boy Advance",
};

const categoryCopy = {
  VOXEL: { slug: "voxel", name: "Voxel and 3D mods", lede: "These mods redraw the world in 3D: voxel overworlds, modelled battles and new camera angles." },
  GAMEPLAY: { slug: "gameplay", name: "Gameplay mods", lede: "New rules and systems: difficulty modes, randomizers, level caps, new mechanics and challenge runs." },
  QOL: { slug: "quality-of-life", name: "Quality-of-life mods", lede: "Small frictions, removed. Faster text, running shoes, experience share, and the other fixes you wish the original had." },
  UI: { slug: "interface", name: "Interface mods", lede: "Menus, HUDs and readouts. See more of what the game knows, where you need it." },
  ART: { slug: "art-and-effects", name: "Art and effects mods", lede: "New sprites, palettes, lighting and effects that change how the game looks." },
  CONTENT: { slug: "new-content", name: "New content mods", lede: "New places, events, encounters and challenges to play through." },
  AUDIO: { slug: "sound", name: "Sound and music mods", lede: "New soundtracks, remixes and sound effects." },
  TRANSLATION: { slug: "translations", name: "Translation mods", lede: "Play in another language, translated by the community." },
};

function gamesOf(entry) {
  const games = entry.requirements?.games?.length ? entry.requirements.games : entry.engine?.games ?? [];
  return games.filter((game) => gameNames[game]);
}

function downloads(entry) {
  return entry.popularity?.downloads ?? 0;
}

function hasOwnPage(entry) {
  return entry.permission === "open-license" && Boolean(entry.download);
}

function projectUrl(entry) {
  return entry.author?.url ?? entry.project?.url ?? null;
}

function sentence(text) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) return "";
  return /[.!?…]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function listGames(games) {
  const names = games.map((game) => gameNames[game]);
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

function formatBytes(bytes) {
  if (!bytes) return null;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function row(entry, categories) {
  const own = hasOwnPage(entry);
  const tags = (entry.categories ?? [])
    .filter((id) => id !== "PENDING" && categories.has(id))
    .map((id) => categories.get(id).title);
  return {
    title: entry.name,
    href: own ? `/mods/${entry.id}/` : projectUrl(entry),
    external: !own,
    by: entry.author?.name ?? "Unknown creator",
    text: sentence(entry.tagline),
    tags,
  };
}

function truncate(text, limit) {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const installSteps = [
  "Get [Phosphor from the App Store](" + site.appStoreUrl + "). It's free.",
  "Add your own copy of a supported game. [Here's how to add games](/guides/add-games/).",
  "Open Discover in Phosphor and find the mod.",
  "Tap to install it. Phosphor downloads the file from its creator and checks it against the exact file that was reviewed. If it doesn't match, nothing is installed.",
  "Choose Play with Gen1Recomp on your game. [More about playing with Gen1Recomp](/guides/play-with-gen1recomp/).",
];

/// Owed wherever the engine is featured: term 1 of its licence, and the
/// wording the app itself shows.
const creditBlocks = [
  "Mods run on Gen1Recomp, an engine built into Phosphor on iPhone and iPad.",
  { note: "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp). Phosphor integrates it independently. It isn't an official build and isn't endorsed by its authors." },
];

export function buildModPages(manifest, updated) {
  const categories = new Map(manifest.categories.map((category) => [category.id, category]));
  const entries = [...manifest.entries].sort((a, b) => downloads(b) - downloads(a) || a.name.localeCompare(b.name));
  const engineVersion = manifest.engines?.[0]?.catalogedAgainst;
  const installable = entries.filter((entry) => entry.download).length;
  const pages = [];
  const common = { section: "mods", updated, schema: "collection" };

  const gameCards = manifest.games.filter((game) => gameNames[game]).map((game) => {
    const count = entries.filter((entry) => gamesOf(entry).includes(game)).length;
    return { href: `/mods/games/${game}/`, kicker: gameSystems[game], title: `${gameNames[game]} mods`, text: `${count} mods that run on ${gameNames[game]} with Gen1Recomp.` };
  });
  const categoryCards = Object.entries(categoryCopy).map(([id, copy]) => {
    const count = entries.filter((entry) => entry.categories?.includes(id)).length;
    return { href: `/mods/categories/${copy.slug}/`, kicker: `${count} mods`, title: copy.name, text: copy.lede };
  });

  pages.push({
    ...common,
    path: "/mods/",
    crumb: "Mods",
    kicker: "Mod directory",
    title: "Pokémon recomp mods for iPhone and iPad | Phosphor",
    description: `Browse ${entries.length} community mods for Pokémon Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, Emerald and more. Install them in Phosphor on iPhone and iPad.`,
    h1: "Mods for Phosphor",
    lede: [
      `Phosphor can run supported Pokémon games on [Gen1Recomp](/gen1recomp/), an engine that runs community mods. This directory lists ${entries.length} of them, and ${installable} install from inside the app on iPhone and iPad.`,
      "Every mod here belongs to its creator. Phosphor never hosts the files. It downloads each one from the creator's own release and checks it before it runs.",
    ],
    facts: [
      ["Mods listed", String(entries.length)],
      ["Install in the app", String(installable)],
      ["Games", String(gameCards.length)],
      ...(engineVersion ? [["Engine", `gen1recomp ${engineVersion}`]] : []),
    ],
    sections: [
      { h2: "Browse by game", blocks: ["Pick the game you own. Each page lists every mod that runs on it.", { cards: gameCards }] },
      { h2: "Browse by kind", blocks: [{ cards: categoryCards }] },
      { h2: "Most downloaded", blocks: ["The twenty mods players install most.", { rows: entries.slice(0, 20).map((entry) => row(entry, categories)) }] },
      {
        h2: "How mods work in Phosphor",
        blocks: [
          "You need two things: Phosphor, and your own copy of a supported game. Mods never include the game.",
          { ol: installSteps },
          "Features vary by game, engine version and mod. Rewind and cheat codes are part of Phosphor's standard emulator, not Gen1Recomp.",
        ],
      },
      { h2: "About the engine", blocks: creditBlocks },
      {
        h2: "For mod creators",
        blocks: [
          "Your mod stays yours. Listings link to your project, name you as the creator, and download from your own release. If you'd like a listing changed or removed, [open an issue](https://github.com/colsonrice/phosphor-emulator/issues) and we'll sort it out.",
          "Want your mod listed? [Add a release in the Phosphor Library](/library.html#submit).",
        ],
      },
    ],
    faq: [
      { q: "Are the mods free?", a: "Yes. Phosphor is free, and the mods are shared by their creators at no cost." },
      { q: "Do mods include the game?", a: "No. A mod is only the changes. You add your own legally obtained copy of the game, and the mod runs on top of it." },
      { q: "Which games can run mods?", a: `Mods run on Gen1Recomp, which supports ${listGames(manifest.games.filter((game) => gameNames[game]))}. Each mod lists the games it works with.` },
      { q: "Is it safe to install a mod?", a: "Phosphor downloads each mod from the creator's own release and checks it against a recorded SHA-256 checksum. If the file has changed, it doesn't install. Mods also run in a sandbox, kept apart from the rest of the app and your saves." },
    ],
    related: ["/gen1recomp/", "/guides/install-mods/", "/features/mods/"],
    cta: { heading: "Try a mod tonight.", text: "Get Phosphor, add your game, and pick something new to play." },
  });

  for (const game of manifest.games.filter((name) => gameNames[name])) {
    const list = entries.filter((entry) => gamesOf(entry).includes(game));
    const name = gameNames[game];
    pages.push({
      ...common,
      path: `/mods/games/${game}/`,
      crumb: `${name} mods`,
      kicker: `${gameSystems[game]} · Gen1Recomp`,
      title: `${name} mods for iPhone and iPad | Phosphor`,
      description: `${list.length} community mods for ${name} that install in Phosphor on iPhone and iPad: gameplay, quality of life, interface, art, sound and more.`,
      h1: `${name} mods`,
      lede: [
        `${list.length} mods run on ${name} with [Gen1Recomp](/gen1recomp/) in Phosphor. Bring your own copy of the game, then install mods from inside the app.`,
      ],
      facts: [["Mods", String(list.length)], ["System", gameSystems[game]], ["Runs on", "Gen1Recomp"], ["Devices", "iPhone and iPad"]],
      sections: [
        { h2: `All ${name} mods`, blocks: ["Sorted by downloads. A name with an arrow opens the creator's own project page.", { rows: list.map((entry) => row(entry, categories)) }] },
        { h2: "How to install one", blocks: [{ ol: installSteps }, "You add the game yourself. Mods never include it."] },
        { h2: "About the engine", blocks: creditBlocks },
      ],
      related: ["/mods/", "/gen1recomp/", "/guides/install-mods/"],
      cta: { heading: `Play ${name} your way.`, text: "Phosphor is free on the App Store. Add your own game to get started." },
    });
  }

  for (const [id, copy] of Object.entries(categoryCopy)) {
    const list = entries.filter((entry) => entry.categories?.includes(id));
    if (list.length === 0) continue;
    pages.push({
      ...common,
      path: `/mods/categories/${copy.slug}/`,
      crumb: copy.name,
      kicker: "Mods by kind",
      title: `${copy.name} for Pokémon recomp | Phosphor`,
      description: truncate(`${list.length} ${copy.name.toLowerCase()} you can install in Phosphor on iPhone and iPad. ${copy.lede}`, 158),
      h1: copy.name,
      lede: [copy.lede, `${list.length} mods, sorted by downloads.`],
      sections: [
        { h2: `All ${copy.name.toLowerCase()}`, blocks: [{ rows: list.map((entry) => row(entry, categories)) }] },
        { h2: "How to install one", blocks: [{ ol: installSteps }, "You add the game yourself. Mods never include it."] },
        { h2: "About the engine", blocks: creditBlocks },
      ],
      related: ["/mods/", "/gen1recomp/", "/guides/install-mods/"],
    });
  }

  // Two listings can share a name: a mod and its mobile edition, or one mod
  // published from two repositories. A title or description has to be the
  // page's own, so a shared name is told apart by its creator and, where
  // even that matches, by the repository it is published from.
  const ownPages = entries.filter(hasOwnPage);
  const nameCount = new Map();
  for (const entry of ownPages) nameCount.set(entry.name.toLowerCase(), (nameCount.get(entry.name.toLowerCase()) ?? 0) + 1);
  const seenTitles = new Set();

  for (const entry of ownPages) {
    const games = gamesOf(entry);
    const author = entry.author?.name ?? "its creator";
    const tagline = sentence(entry.tagline);
    const description = entry.description && entry.description !== entry.tagline ? sentence(entry.description) : null;
    const kinds = (entry.categories ?? []).filter((id) => categoryCopy[id]);
    const licence = entry.license?.spdx ?? entry.license?.name ?? "Open license";
    const specs = [
      ["Creator", projectUrl(entry) ? `[${author}](${projectUrl(entry)})` : author],
      ...(entry.version ? [["Version", entry.version]] : []),
      ...(formatDate(entry.releasedAt) ? [["Released", formatDate(entry.releasedAt)]] : []),
      ...(games.length ? [["Works with", listGames(games)]] : []),
      ["License", licence],
      ...(formatBytes(entry.download.sizeBytes) ? [["Download size", formatBytes(entry.download.sizeBytes)]] : []),
      ["SHA-256", `\`${entry.download.sha256}\``],
    ];
    const siblings = entries
      .filter((other) => other.id !== entry.id && hasOwnPage(other) && other.categories?.some((id) => kinds.includes(id)))
      .slice(0, 6);
    const path = `/mods/${entry.id}/`;
    const metaDescription = truncate(`${entry.name} by ${author}: ${tagline} Install it in Phosphor on iPhone and iPad${games.length ? `, for ${listGames(games)}` : ""}.`, 158);
    const shared = nameCount.get(entry.name.toLowerCase()) > 1;
    const repository = (projectUrl(entry) ?? entry.id).split("/").filter(Boolean).at(-1);
    let pageTitle = truncate(shared ? `${entry.name} by ${author} | Phosphor mod` : `${entry.name} mod for iPhone and iPad | Phosphor`, 62);
    if (seenTitles.has(pageTitle.toLowerCase())) pageTitle = truncate(`${entry.name} (${repository}) | Phosphor mod`, 62);
    seenTitles.add(pageTitle.toLowerCase());
    pages.push({
      ...common,
      schema: "mod",
      modSchema: {
        "@type": "CreativeWork",
        "@id": site.origin + path,
        url: site.origin + path,
        name: entry.name,
        description: tagline,
        author: { "@type": "Person", name: author, ...(projectUrl(entry) ? { url: projectUrl(entry) } : {}) },
        ...(entry.version ? { version: entry.version } : {}),
        ...(entry.releasedAt ? { datePublished: String(entry.releasedAt).slice(0, 10) } : {}),
        license: licence,
        isAccessibleForFree: true,
        ...(projectUrl(entry) ? { sameAs: projectUrl(entry) } : {}),
      },
      path,
      crumb: entry.name,
      kicker: kinds.length ? categoryCopy[kinds[0]].name : "Mod",
      title: pageTitle,
      description: shared ? truncate(`${repository}: ${metaDescription}`, 158) : metaDescription,
      h1: entry.name,
      card: { title: entry.name, text: tagline },
      lede: [tagline, `Made by ${author}. Install it from inside Phosphor on iPhone or iPad.`],
      sections: [
        ...(description ? [{ h2: "What it does", blocks: [description] }] : []),
        { h2: "Details", blocks: [{ specs }] },
        {
          h2: "How to install it",
          blocks: [
            { ol: [...installSteps.slice(0, 2), `Open Discover in Phosphor and search for **${entry.name}**.`, `Tap to install it. Phosphor downloads the file from ${author}'s own release and checks it against the exact file that was reviewed.`, installSteps[4]] },
            ...(games.length ? [`This mod works with ${listGames(games)}. You add the game yourself. Mods never include it.`] : []),
          ],
        },
        {
          h2: "Credit and source",
          blocks: [
            `${entry.name} is the work of ${author}, shared under the ${licence} license. Phosphor doesn't host the file.${projectUrl(entry) ? ` [Visit the project](${projectUrl(entry)}) for the source, updates and support.` : ""}`,
          ],
        },
        { h2: "About the engine", blocks: creditBlocks },
        ...(siblings.length ? [{ h2: "More like this", blocks: [{ rows: siblings.map((other) => row(other, categories)) }] }] : []),
      ],
      related: ["/mods/", ...games.slice(0, 2).map((game) => `/mods/games/${game}/`)],
      cta: { heading: `Play with ${entry.name}.`, text: "Phosphor is free on the App Store. Add your own game to get started." },
    });
  }

  return pages;
}
