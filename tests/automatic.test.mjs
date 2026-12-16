import { test } from "node:test";
import assert from "node:assert/strict";
import { newProjects, autoHold } from "../scripts/lib/automatic.mjs";

const item = {id:"my_game",github:"creator/project",latest:{zip:{name:"mod.zip"}}};
test("discover stable official projects once, preserve links, exclusions and pauses", () => {
  const list = (rows, paused=[]) => newProjects([item,item,{...item,id:"beta",github:"x/y",latest:{zip:{},prerelease:true}}],rows,new Set(paused));
  assert.equal(list([]).length,1);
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
