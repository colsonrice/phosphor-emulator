// Fills `requirements.imports`, `requirements.requires` and
// `requirements.games` into src/data/enrichment.json.
//
// Why this exists: a gen1recomp mod can declare the ROMs it is built from
// (`required_imports` / `optional_imports` in its manifest.json), and the
// engine refuses it, "required import missing: <name>", until the player
// supplies that exact file. StadiumBattleFX wants a Pokemon Stadium cartridge.
// The app collects the file in its Mods pane after install; the catalog said
// nothing before it, so the first a player heard was a mod that installed and
// would not load.
//
// `enrich-catalog.mjs` publishes the field on its next full pass, but that
// pass reaches the GitHub API for three hundred repositories and rewrites
// every popularity block on the way. This fills the one field, offline, using
// the SAME rule (importsFrom) so the two cannot drift.
//
// **Read from the published bytes, or not at all.** Every installable row
// pins a SHA-256, and `survey/cache/` holds the archive that was hashed. The
// manifest is read out of that file only after it hashes to what the row
// publishes, so an import line can never describe a different release than
// the one a player downloads. A row whose bytes are missing or stale is
// COUNTED and stops the write: absence here reads as "needs nothing from
// you", and publishing that for an archive nobody opened is the one mistake
// this field must not make.
//
// Usage: node scripts/backfill-mod-imports.mjs [--write]

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

import { importsFrom, requiresFrom, requirementsFrom, usesNetwork } from "./enrich-catalog.mjs";
import { readManifest } from "./lib/archive.mjs";
import { readPinned } from "./lib/cache.mjs";

const RELEASES = new URL("../src/data/releases.json", import.meta.url);
const PROJECTS = new URL("../src/data/projects.json", import.meta.url);
const ENRICHMENT = new URL("../src/data/enrichment.json", import.meta.url);
const CACHE = new URL("../survey/cache/", import.meta.url);

/// Where each script leaves the bytes it hashed. A tier 1 row is cached by
/// `verify-releases.mjs` under its catalog id; a tier 2 row was never anything
/// but a survey result, so it sits under the survey's `owner__repo__asset`.
export function cacheNameFor(row) {
  if (!row.directSource) return `published__${row.id}__${row.fileName}`;
  // Anchored, and the asset is the LAST path segment: a tag may itself hold a
  // slash, and a host that merely contains "github.com" is not GitHub.
  const url = row.directSource.fileUrl ?? "";
  const m =
    /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/releases\/download\/.+\/([^/?#]+)(?:[?#].*)?$/.exec(url)
    // An archive committed to the tree rather than released, pinned to a
    // commit. Without this form every mod of a suite published that way reads
    // as "no release asset URL", and a Gen 3 mod that needs a ROM from the
    // player would be published saying it needs nothing.
    ?? /^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/[^/]+\/([^/?#]+)(?:[?#].*)?$/.exec(url);
  if (!m) return null;
  try {
    return `${m[1]}__${m[2]}__${decodeURIComponent(m[3])}`;
  } catch {
    return null;   // a malformed escape is "unread", which stops the write
  }
}

/// The manifest inside the exact archive a row publishes, or a reason.
async function publishedManifest(row) {
  const name = cacheNameFor(row);
  if (!name) return { why: "no release asset URL to find its archive by" };
  const pinned = row.directSource?.sha256 ?? row.sha256;
  // The plain name, or the copy parked beside it when an older release of the
  // same name was cached first (scripts/lib/cache.mjs). Either way the bytes
  // have to hash to the pin before anything is read out of them.
  // Not a URL's `pathname`: that is still percent-encoded, and `unzip` would
  // be handed a name with %20 in it for any asset whose author used a space.
  const found = await readPinned(fileURLToPath(CACHE), name, pinned);
  if (!found) {
    const plain = await readFile(new URL(encodeURIComponent(name), CACHE)).catch(() => null);
    return { why: plain ? `${name} is cached but is not the release the catalog pins`
                        : `${name} is not cached` };
  }
  const manifest = await readManifest(found.path);
  return manifest ? { manifest, archive: found.path }
                  : { why: `${name} has no readable manifest.json` };
}

async function main() {
  const write = process.argv.includes("--write");
  const releases = JSON.parse(await readFile(RELEASES, "utf8"));
  const projects = JSON.parse(await readFile(PROJECTS, "utf8"));
  const enrichment = JSON.parse(await readFile(ENRICHMENT, "utf8"));

  // Everything with an install button. A link-out has no archive to open.
  let rows = [...releases, ...projects.filter((project) => project.directSource)];

  // A clean runner only has the archives evaluated in this refresh.
  if (process.argv.includes("--refreshed")) {
    const report = JSON.parse(await readFile(new URL("../survey/refresh-report.json", import.meta.url)));
    const ids = new Set(report.rows.filter(r => r.verdict === "refreshed").map(r => r.id));
    rows = rows.filter(row => ids.has(row.id));
    if (rows.length !== ids.size) throw new Error("Refresh report and catalog disagree");
  }
  const unread = [];
  const declaring = [];
  const depending = [];
  let changed = 0;
  let ranged = 0;

  for (const row of rows) {
    const { manifest, archive, why } = await publishedManifest(row);
    if (!manifest) { unread.push(`${row.id}: ${why}`); continue; }

    // `permissions`, for the same reason and by the same rule as the full
    // pass. Tier 2 rows never had it: 0 of 103 on Sep 19 2026, so a tier 2 mod
    // that needs the network offered an install the sandbox then refused to
    // honour, and one that patches engine code never said so.
    const declaresNetwork = (manifest.permissions ?? []).includes("network");
    // `requirementsFrom` answers null for a mod that needs nothing at all.
    const derived = requirementsFrom(manifest, {
      usesNetwork: declaresNetwork ? await usesNetwork(archive) : null,
    });
    const permissions = derived?.permissions;
    // The declared engine range, by the same rule as the full pass. Cleared
    // as well as set, like imports: an author who drops the range from a
    // later release must stop being quoted on it.
    const engineRange = derived?.engineRange ?? null;

    const imports = importsFrom(manifest);
    const entry = (enrichment[row.id] ??= {});
    const requirements = (entry.requirements ??= {});
    const before = JSON.stringify(requirements.imports ?? null);

    // Cleared as well as set: a release that stopped needing the file must
    // stop saying it does, and stale data claiming a requirement is worse
    // than none.
    if (imports) requirements.imports = imports;
    else delete requirements.imports;

    // The same treatment for hard dependencies (`requirements.requires`),
    // which came in with the same defect: the engine blocks the mod and the
    // catalog said nothing. Same bytes, same rule as enrich-catalog.
    const requires = requiresFrom(manifest);
    const beforeRequires = JSON.stringify(requirements.requires ?? null);
    if (requires) requirements.requires = requires;
    else delete requirements.requires;

    const beforePermissions = JSON.stringify(requirements.permissions ?? null);
    if (permissions) requirements.permissions = permissions;
    else delete requirements.permissions;
    const beforeEngine = JSON.stringify(requirements.engineRange ?? null);
    if (engineRange) requirements.engineRange = engineRange;
    else delete requirements.engineRange;
    if (engineRange) ranged += 1;

    // Which games, from the same bytes and by the same rule (cartridgesFor,
    // inside requirementsFrom). This is the one reader that has PROVED it is
    // looking at the pinned release, and it used to leave the line to
    // backfill-mod-games, which reads the survey's copy of the LATEST release
    // (not the pinned one) and skipped any row whose archive it could not
    // find. Nine installable rows were published with no games line at all
    // on Nov 19 2026, and the app read each as covering every cartridge.
    const games = derived?.games ?? null;
    const beforeGames = JSON.stringify(requirements.games ?? null);
    if (games) requirements.games = games;

    if (before !== JSON.stringify(imports ?? null) || beforeRequires !== JSON.stringify(requires ?? null)
        || beforePermissions !== JSON.stringify(permissions ?? null)
        || beforeEngine !== JSON.stringify(engineRange)
        || beforeGames !== JSON.stringify(requirements.games ?? null)) changed += 1;
    if (imports) declaring.push({ id: row.id, imports });
    if (requires) depending.push({ id: row.id, requires });
  }

  // An empty requirements object publishes an empty block; drop it.
  for (const [id, entry] of Object.entries(enrichment)) {
    if (entry.requirements && Object.keys(entry.requirements).length === 0) delete entry.requirements;
    if (Object.keys(entry).length === 0) delete enrichment[id];
  }

  console.log(`installable rows read from their published bytes: ${rows.length - unread.length} of ${rows.length}`);
  console.log(`  declare an import : ${declaring.length}`);
  console.log(`  declare a range   : ${ranged}`);
  console.log(`  rows changed      : ${changed}`);
  for (const { id, imports } of declaring) {
    const list = imports.map((i) => `${i.name}${i.required ? "" : " (optional)"}`).join(", ");
    console.log(`    ${id} — ${list}`);
  }

  console.log(`  need another mod  : ${depending.length}`);
  for (const { id, requires } of depending) console.log(`    ${id} — ${requires.join(", ")}`);

  // An incomplete run still SAVES what it derived, and still exits non-zero.
  //
  // It used to exit before the write, so a single unreadable archive threw the
  // whole pass away. That reads as caution and was not: a hash-pinned catalog
  // where creators re-cut releases never has a fully warm cache, so the pass
  // effectively never wrote, and 24 Gen 3 rows were published with no
  // `requirements.engineRange` at all by a --write run that printed
  // "rows changed: 25" and saved nothing.
  //
  // Writing is safe because every mutation above is already evidence-based:
  // a row whose archive could not be read `continue`s before `enrichment` is
  // touched, so it keeps exactly what it had. Nothing here can clear a field
  // on the strength of a missing file — the same rule promote-direct-source
  // states as "absence of evidence never takes a working listing down".
  //
  // The non-zero exit stays, because an incomplete pass must never be mistaken
  // for a complete one by a script or a person reading only the summary.
  if (write) {
    await writeFile(ENRICHMENT, JSON.stringify(enrichment, null, 2) + "\n");
    console.log("\nwrote src/data/enrichment.json");
  } else {
    console.log("\n(dry run, pass --write to save)");
  }

  if (unread.length) {
    console.error(`\n${unread.length} row(s) could not be read and were left exactly as they were:\n`);
    for (const line of unread) console.error(`  - ${line}`);
    console.error("\n  run: node scripts/verify-releases.mjs   (tier 1 rows)");
    console.error("       node scripts/survey-mods.mjs       (tier 2 rows)");
    process.exitCode = 1;
  }
}

// Compared as URLs: the string form breaks on any path with a space in it,
// and breaks SILENTLY, exiting 0 having done nothing.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
