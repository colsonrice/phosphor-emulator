// Some creators commit packaged ZIPs alongside dozens of unrelated mods.
// Compare immutable trees. An unrelated commit must never rotate a pin.
import { createHash } from "node:crypto";
export const treeURL = /^https:\/\/raw\.githubusercontent\.com\/([\w.-]+)\/([\w.-]+)\/([a-f0-9]{40})\/([^/?#]+\.zip)$/i;
export function matchesBlob(data, sha) {
  return createHash("sha1").update("blob " + data.length + "\0").update(data).digest("hex") === sha;
}
export function treeCandidate(pin, head, oldFiles, files) {
  const shape = name => name.toLowerCase().replace(/v?\d+(?:\.\d+)+(?=\.zip$)/,"#");
  const old = oldFiles.find(f => f.path === pin.fileName);
  const hits = files.filter(f => f.type === "blob" && f.mode === "100644"
    && shape(f.path) === shape(pin.fileName) && !/[\\/]/.test(f.path) && [...f.path].every(c => c.charCodeAt(0) >= 32));
  if (!old || hits.length !== 1) return {verdict:"held",why:["No unique matching creator archive"]};
  const file = hits[0];
  if (file.sha === old.sha) return {verdict:"unchanged"};
  const url = "https://raw.githubusercontent.com/" + pin.repo + "/" + head.sha + "/" + encodeURIComponent(file.path);
  return {release:{tag:head.sha,published:head.date,assets:[
    {name:file.path,url,size:file.size,blob:file.sha}
  ]}};
}
