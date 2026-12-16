import { EXCLUDED } from "./excluded.mjs";

const blocked = new Set(Object.keys(EXCLUDED).map(r => r.toLowerCase()));
const token = /^[a-z0-9][a-z0-9_.-]{0,99}$/i;

// Only the engine's official index can introduce a new creator here.
// Existing links, opt-outs and previously reviewed IDs stay under editorial control.
export function newProjects(items, rows, paused) {
  const ids = new Set(rows.flatMap(x => [x.id,x.modId,x.directSource?.modId]).filter(Boolean).map(x => x.toLowerCase()));
  const urls = JSON.stringify(rows).toLowerCase();
  const projects = [];
  for (const item of items) {
    const repo = item.github?.toLowerCase();
    if (!repo || repo.split("/").length !== 2 || !repo.split("/").every(p => token.test(p))
        || !item.id || !token.test(item.id) || item.latest?.prerelease || !item.latest?.zip
        || blocked.has(repo) || paused.has(repo) || urls.includes("github.com/" + repo)) continue;
    const id = item.id.toLowerCase().replace(/[_.]+/g, "-");
    if (ids.has(id) || ids.has(item.id.toLowerCase()) || paused.has(id)) continue;
    const homepageUrl = "https://github.com/" + item.github;
    const clean = s => String(s ?? "").replace(/[<>\r\n]/g, " ").trim();
    const title = clean(item.title).slice(0,100) || item.id;
    projects.push({id, title, creator:clean(item.author).slice(0,80) || item.github.split("/")[0],
      kind:"mod", category:"gen1recomp", compatibility:["gen1recomp"], target:"Gen1Recomp",
      engine:{family:"gen1recomp", games:[]}, summary:clean(item.summary).slice(0,220) || title,
      homepageUrl, modId:item.id, releasesUrl:homepageUrl+"/releases", reviewStatus:"permission-needed"});
    ids.add(id);
    ids.add(item.id.toLowerCase());
  }
  return projects;
}

export function autoHold(manifest, known) {
  if (!manifest?.id || !token.test(manifest.id) || !manifest.version) return "Missing mod identity";
  if ((manifest.permissions ?? []).some(p => p !== "engine_internals")) return "Additional permissions need review";
  if ((manifest.dependencies ?? []).some(dep => typeof dep !== "string" || !known.has(dep) || dep === manifest.id))
    return "Unknown, self or versioned dependency needs review";
  return null;
}
