// Hand-picked sets of mods the app installs together.
//
// A pack names listings by their catalog id and carries nothing else about
// them: the file, its hash, its engine range and its creator stay on the
// listing, so a pack can never pin different bytes from the row beside it.
//
// Everything here that is an error is a pack that would fail on a phone: a
// member nobody can install, a member that does not run on the pack's own
// game, two members that refuse each other, or a member whose required mod is
// not in the set. The engine answers the last two by loading neither, with
// nothing on screen, so they are refused here.

const text = (value) => typeof value === "string" && value.trim().length > 0;
const list = (value) => Array.isArray(value) && value.length > 0 && value.every(text);

export function packErrors(packs, entries) {
  if (!Array.isArray(packs)) return ["packs.json must be an array"];
  const errors = [];
  const byID = new Map(entries.map((entry) => [entry.id, entry]));
  const seen = new Set();

  for (const pack of packs) {
    const label = `pack ${pack?.id ?? "(no id)"}`;
    for (const field of ["id", "title", "tagline", "summary"]) {
      if (!text(pack?.[field])) errors.push(`${label}: ${field} is required`);
    }
    if (seen.has(pack?.id)) errors.push(`${label}: duplicate id`);
    seen.add(pack?.id);
    if (!list(pack?.games)) errors.push(`${label}: games is required`);
    if (!list(pack?.mods) || pack.mods.length < 2) errors.push(`${label}: needs at least two mods`);
    if (pack?.art !== undefined && !/^https:\/\//.test(pack.art)) errors.push(`${label}: art must use HTTPS`);
    // A pack is sold on what it looks like, and every picture is somebody's
    // work: each one names the mod it shows, and the app credits the creator.
    const shown = new Set([...(pack?.mods ?? []), ...(pack?.extras ?? []).flatMap((extra) => extra?.mods ?? [])]);
    if (!Array.isArray(pack?.screenshots) || !pack.screenshots.some((shot) => pack.mods?.includes(shot?.mod))) {
      errors.push(`${label}: needs a screenshot of one of its own mods`);
    }
    for (const shot of pack?.screenshots ?? []) {
      if (!/^https:\/\//.test(shot?.url ?? "") || !text(shot?.caption)) {
        errors.push(`${label}: a screenshot needs an HTTPS url and a caption`);
      }
      if (!shown.has(shot?.mod)) errors.push(`${label}: a screenshot names ${shot?.mod}, which is not in the pack`);
      // A branch name lets the picture change after somebody chose it.
      if (/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/(main|master|HEAD)\//.test(shot?.url ?? "")) {
        errors.push(`${label}: pin the screenshot of ${shot.mod} to a tag or a commit`);
      }
    }
    for (const extra of pack?.extras ?? []) {
      if (!text(extra?.id) || !text(extra?.title) || !text(extra?.detail) || !list(extra?.mods)) {
        errors.push(`${label}: an extra needs an id, a title, a detail and mods`);
      }
    }
    if (errors.length) continue;

    // The set as it would be installed: on its own, then with each extra.
    const sets = [[pack.title, pack.mods],
      ...(pack.extras ?? []).map((extra) => [extra.title, [...pack.mods, ...extra.mods]])];
    for (const [name, ids] of sets) {
      const members = [];
      for (const id of ids) {
        const entry = byID.get(id);
        if (!entry) errors.push(`${label}, ${name}: ${id} is not in the catalog`);
        else if (!entry.download) errors.push(`${label}, ${name}: ${id} cannot be installed from here`);
        else members.push(entry);
      }
      if (new Set(ids).size !== ids.length) errors.push(`${label}, ${name}: names a mod twice`);
      const modIDs = new Set(members.map((entry) => entry.modID.toLowerCase()));
      for (const entry of members) {
        const needs = entry.requirements ?? {};
        for (const game of pack.games) {
          if (needs.games?.length && !needs.games.includes(game)) {
            errors.push(`${label}, ${name}: ${entry.id} does not run on ${game}`);
          }
        }
        for (const id of needs.conflicts ?? []) {
          if (modIDs.has(id.toLowerCase())) errors.push(`${label}, ${name}: ${entry.id} refuses to run beside ${id}`);
        }
        for (const id of needs.requires ?? []) {
          if (!modIDs.has(id.toLowerCase())) errors.push(`${label}, ${name}: ${entry.id} needs ${id}, which is not in it`);
        }
      }
    }
  }
  return [...new Set(errors)];
}
