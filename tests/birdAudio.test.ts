import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { birdCalls, ukBirdCalls } from "../src/data/birdAudio.ts";

test("the Study bird-call quiz uses UK species only and keeps the kākāpō on its blog post", () => {
  assert.equal(ukBirdCalls.length >= 25, true);
  assert.equal(ukBirdCalls.some((call) => call.id === "kakapo"), false);
  assert.equal(birdCalls["Strigops habroptilus"]?.src, "/audio/birds/kakapo.mp3");
  const ids = ukBirdCalls.map((call) => call.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const call of ukBirdCalls) {
    assert.equal(existsSync("public" + call.src), true, call.src);
    assert.equal(/new zealand/i.test(call.where), false, call.id);
  }
});
