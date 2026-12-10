/// Refreshes content/app-store.json from Apple's public lookup API.
///
/// The pages quote the App Store rating in their structured data, and a
/// rating that is not the real one is worse than none. The deploy workflow
/// runs this before building and carries on with the committed snapshot if
/// Apple cannot be reached, so a lookup outage never blocks a deploy.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { site } from "../content/site.mjs";

const target = resolve(import.meta.dirname, "../content/app-store.json");
const previous = JSON.parse(readFileSync(target, "utf8"));

try {
  const response = await fetch(`https://itunes.apple.com/lookup?id=${site.appId}&country=us`, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const app = (await response.json()).results?.[0];
  if (!app?.version) throw new Error("the lookup returned no app");
  const next = {
    version: app.version,
    ratingValue: Number(app.averageUserRating.toFixed(2)),
    ratingCount: app.userRatingCount,
    released: app.currentVersionReleaseDate.slice(0, 10),
    checked: new Date().toISOString().slice(0, 10),
  };
  writeFileSync(target, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`App Store: ${next.version}, ${next.ratingValue} from ${next.ratingCount} ratings.`);
} catch (error) {
  console.warn(`App Store lookup failed (${error.message}); keeping the snapshot from ${previous.checked}.`);
}
