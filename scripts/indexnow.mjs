/// Tells IndexNow (Bing, Yandex, Seznam, Naver and the engines that share
/// its feed) which pages exist, so a new page is crawled in hours and not
/// whenever a crawler next wanders by. Run it after a deploy that added or
/// changed pages:
///
///   npm run indexnow
///
/// It reads the LIVE sitemap, so it can only announce what is really
/// published. The key file in public/ is how the engines know the request
/// came from the site's owner; it is not a secret.

import { site } from "../content/site.mjs";

const key = "838246bad5b93f219d7b8c8d7ea8ea44";
const host = new URL(site.origin).host;

const sitemap = await (await fetch(`${site.origin}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error("The live sitemap lists no pages.");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${site.origin}/${key}.txt`, urlList }),
});
console.log(`IndexNow answered ${response.status} for ${urlList.length} URLs.`);
if (!response.ok && response.status !== 202) process.exitCode = 1;
