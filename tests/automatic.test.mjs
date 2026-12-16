import { test } from "node:test";
import assert from "node:assert/strict";
import { newProjects, autoHold } from "../scripts/lib/automatic.mjs";

const item = {id:"my_game",github:"creator/project",latest:{zip:{name:"mod.zip"}}};
test("discover stable official projects once, preserve links, exclusions and pauses", () => {
  const list = (rows, paused=[]) => newProjects([item,item,{...item,id:"beta",github:"x/y",latest:{zip:{},prerelease:true}}],rows,new Set(paused));
  assert.equal(list([]).length,1);
  assert.equal(list([{homepageUrl:"https://github.com/creator/project-longer"}]).length,1);
  assert.equal(list([{fileUrl:"https://raw.githubusercontent.com/creator/project/abc/x.zip"}]).length,0);
  assert.equal(list([{id:"my-game"}]).length,0);
  assert.equal(list([{homepageUrl:"https://github.com/CREATOR/project"}]).length,0);
  assert.equal(list([],["creator/project"]).length,0);
  assert.equal(newProjects([{...item,github:"../foo"}],[],new Set()).length,0);
});
test("never auto-promote incomplete identities, missing dependencies or extra permissions", () => {
  const check = extra => autoHold({id:"a",version:"1",...extra},new Set(["installed","a"]));
  assert.equal(check({dependencies:["installed"]}),null);
  for (const input of [{id:null},{permissions:["network"]},{permissions:["compute"]},{dependencies:["a"]},{dependencies:["missing"]}])
    assert.ok(check(input));
});

import { matchesBlob, treeCandidate, treeURL } from "../scripts/lib/tree-release.mjs";
test("a creator's unrelated commit cannot move the pinned ZIP", () => {
  const pin = {repo:"user/game", fileName:"party_gen2_v1.0.zip"};
  const head = {sha:"b".repeat(40),date:"2026-12-15"};
  const old = {path:pin.fileName,sha:"a".repeat(40),type:"blob",mode:"100644"};
  const next = {...old,path:"party_gen2_v1.2.zip",sha:"c".repeat(40)};
  assert.equal(treeCandidate(pin,head,[old],[old]).verdict,"unchanged");
  assert.equal(treeCandidate(pin,head,[old],[old,next]).verdict,"held");
  assert.equal(treeCandidate(pin,head,[old],[{...next,path:"party_gen3_v1.2.zip"}]).verdict,"held");
  const asset = treeCandidate(pin,head,[old],[next]).release.assets[0];
  assert.match(asset.url,treeURL);
  assert.equal(asset.blob,next.sha);
  assert.equal(matchesBlob(Buffer.alloc(0),"e69de29bb2d1d6434b8b29ae775ad8c2e48c5391"),true);
  assert.equal(matchesBlob(Buffer.from("changed"),next.sha),false);
});
