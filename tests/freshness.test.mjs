import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, cp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { sha256Of } from "../scripts/lib/cache.mjs";

test("clean runner can refresh a pinned release and read its new requirements without credentials", async t => {
  const cwd = await mkdtemp(join(tmpdir(), "workshop-"));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  for (const directory of ["scripts", "src/data", "public/v1"]) {
    await cp(new URL("../" + directory, import.meta.url), join(cwd, directory), {recursive:true});
  }
  const cache = join(cwd, "survey/cache");
  await mkdir(cache, {recursive:true});
  const row = {
    id: "fixture-project", modId: "fixture_mod", version: "1.0", license: "MIT",
    fileUrl: "https://github.com/test/fixture/releases/download/v1.0/archive.zip",
    fileName: "archive.zip", sha256: "a".repeat(64), fileSizeBytes: 210,
  };
  await writeFile(join(cwd, "src/data/releases.json"), JSON.stringify([row]));
  await writeFile(join(cwd, "src/data/projects.json"), "[]");
  await writeFile(join(cwd, "src/data/enrichment.json"), "{}");
  const version = "900.0.1";
  const name = "fixture.zip";
  const file = join(cache, "published__" + row.id + "__" + name);
  await writeFile(join(cwd,"manifest.json"), JSON.stringify({id:row.modId, version, name:"Fixture", games:["leafgreen"], game_version:">=0.4.13"}));
  await writeFile(join(cwd,"main.lua"), "-- fixture");
  await writeFile(join(cwd,"LICENSE"), "Fixture license");
  execFileSync("zip", ["-q", file, "manifest.json", "main.lua", "LICENSE"], {cwd});
  const data = await readFile(file);
  const release = {tag:version, published:"2026-12-16", assets:[{name, size:data.length,
    url:row.fileUrl.split("/download/")[0] + "/download/" + version + "/" + name, digest:"sha256:" + sha256Of(data)}]};
  await writeFile(join(cwd,"gh"), '#!/bin/sh\ncase "$*" in *"/license"*) echo "$LICENSE_JSON";; *) echo "$RELEASE_JSON";; esac\n', {mode:0o755});
  const env = {PATH:cwd + ":" + process.env.PATH, LICENSE_JSON:JSON.stringify({spdx:row.license,text:"Fixture"}), RELEASE_JSON:JSON.stringify(release)};
  const run = (...args) => execFileSync(process.execPath, args, {cwd, env, timeout:15000});
  run("scripts/refresh-releases.mjs", "--write", "--only", row.id);
  const report = JSON.parse(await readFile(join(cwd,"survey/refresh-report.json")));
  assert.equal(report.rows[0].verdict, "refreshed", JSON.stringify(report.rows[0]));
  run("scripts/backfill-mod-imports.mjs", "--refreshed", "--write");
  const entry = JSON.parse(await readFile(join(cwd,"src/data/enrichment.json")))[row.id];
  assert.equal(entry.requirements.engineRange, ">=0.4.13");
  assert.deepEqual(entry.requirements.games, ["leafgreen"]);
  const previous = await readFile(join(cwd, "src/data/releases.json"), "utf8");
  // A renamed source cannot silently replace the accepted release.
  release.assets[0].url = release.assets[0].url.replace("test/fixture", "other/fixture");
  env.RELEASE_JSON = JSON.stringify(release);
  run("scripts/refresh-releases.mjs", "--write", "--only", row.id);
  const held = JSON.parse(await readFile(join(cwd, "survey/refresh-report.json")));
  assert.equal(held.rows[0].verdict, "held");
  assert.equal(await readFile(join(cwd, "src/data/releases.json"), "utf8"), previous);
});
