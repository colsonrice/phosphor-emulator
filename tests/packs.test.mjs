import test from "node:test";
import assert from "node:assert/strict";
import { packErrors } from "../scripts/lib/packs.mjs";
import { buildManifest } from "../scripts/build-manifest.mjs";

const mod = (id, requirements = {}, download = {}) => ({
  id, modID: id, download, requirements: { games: ["firered"], ...requirements },
});
const pack = (extra = {}) => ({
  id: "p", title: "P", tagline: "t", summary: "s", games: ["firered"], mods: ["a", "b"],
  screenshots: [{ mod: "a", url: "https://example.com/a.png", caption: "A" }], ...extra,
});

test("a sound pack has nothing to report", () => {
  assert.deepEqual(packErrors([pack()], [mod("a"), mod("b", { requires: ["a"] })]), []);
});

test("a pack that would fail on a phone is refused", () => {
  const cases = [
    [[mod("a")], /b is not in the catalog/],
    [[mod("a"), mod("b", {}, null)], /b cannot be installed/],
    [[mod("a"), mod("b", { games: ["emerald"] })], /b does not run on firered/],
    [[mod("a"), mod("b", { conflicts: ["A"] })], /b refuses to run beside A/],
    [[mod("a"), mod("b", { requires: ["c"] })], /b needs c/],
  ];
  for (const [entries, wanted] of cases) {
    assert.match(packErrors([pack()], entries).join("\n"), wanted);
  }
});

test("an extra is judged together with the pack it is added to", () => {
  const extras = [{ id: "x", title: "X", detail: "d", mods: ["c"] }];
  const errors = packErrors([pack({ extras })], [mod("a"), mod("b"), mod("c", { conflicts: ["a"] })]);
  assert.match(errors.join("\n"), /X: c refuses to run beside a/);
});

test("the published 3D Pack covers both Kanto remakes and says what its extra changes", async () => {
  const { packs, entries } = await buildManifest();
  const found = packs.find((row) => row.id === "papermon-3d");
  assert.deepEqual(found.games, ["firered", "leafgreen"]);
  assert.deepEqual(found.mods, ["papermon", "papermon-battles", "gen1recomp-running-shoes"]);
  const battles = entries.find((row) => row.id === "papermon-battles");
  assert.deepEqual(battles.requirements.requires, ["papermon"]);
  // WoobleDex changes moves, items and types. It is never part of the pack
  // itself, whose summary promises a new look and faster feet and no more.
  assert.ok(!found.mods.includes("national-dex-gen3"));
  assert.match(found.extras[0].detail, /Also changes the game/);
});

test("every picture is pinned, captioned and credited to a mod in the pack", () => {
  const entries = [mod("a"), mod("b")];
  const shot = { mod: "a", url: "https://example.com/a.png", caption: "A" };
  for (const [screenshots, wanted] of [
    [[], /needs a screenshot of one of its own mods/],
    [[shot, { ...shot, mod: "z" }], /names z, which is not in the pack/],
    [[{ ...shot, caption: "" }], /an HTTPS url and a caption/],
    [[{ ...shot, url: "https://raw.githubusercontent.com/o/r/main/a.png" }], /pin the screenshot of a/],
  ]) {
    assert.match(packErrors([pack({ screenshots })], entries).join("\n"), wanted);
  }
});

test("a pack's pictures reach the listing of the mod they show, and no other", async () => {
  const { packs, entries } = await buildManifest();
  const shots = packs.flatMap((row) => row.screenshots);
  for (const entry of entries.filter((row) => shots.some((shot) => shot.mod === row.id))) {
    assert.ok(entry.screenshots.length > 0, `${entry.id} has a picture in a pack and none of its own`);
  }
  const battles = entries.find((row) => row.id === "papermon-battles");
  assert.deepEqual(battles.screenshots.map((shot) => shot.url),
    shots.filter((shot) => shot.mod === "papermon-battles").map((shot) => shot.url));
});
