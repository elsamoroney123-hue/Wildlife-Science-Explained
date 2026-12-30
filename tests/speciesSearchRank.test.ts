import { test } from "node:test";
import assert from "node:assert/strict";
import { EVERYDAY_LOOKUP, speciesSearchRank } from "../src/lib/speciesSearchRank.ts";
import { taxonMayHaveSound } from "../src/lib/speciesSound.ts";

test("robin ranks the European robin ahead of Robinia", () => {
  const robin = speciesSearchRank("European Robin", "Erithacus rubecula", "robin");
  const locust = speciesSearchRank("black locust", "Robinia pseudoacacia", "robin");
  const american = speciesSearchRank("American Robin", "Turdus migratorius", "robin");
  assert.ok(robin < locust);
  assert.ok(robin < american);
});

test("tit, owl, fox, otter, seal, swift, badger and hedgehog prefer the animal", () => {
  assert.ok(speciesSearchRank("Eurasian Blue Tit", "Cyanistes caeruleus", "tit") < speciesSearchRank("Titan arum", "Amorphophallus titanum", "tit"));
  assert.ok(speciesSearchRank("Tawny Owl", "Strix aluco", "owl") < speciesSearchRank("American Barn Owl", "Tyto furcata", "owl"));
  assert.ok(speciesSearchRank("Red Fox", "Vulpes vulpes", "fox") < speciesSearchRank("Fox Moth", "Macrothylacia rubi", "fox"));
  assert.ok(speciesSearchRank("Eurasian Otter", "Lutra lutra", "otter") < speciesSearchRank("Otter shell", "Lutraria lutraria", "otter"));
  assert.ok(speciesSearchRank("Harbor Seal", "Phoca vitulina", "seal") < speciesSearchRank("Sea slug", "x", "seal"));
  assert.ok(speciesSearchRank("Common Swift", "Apus apus", "swift") < speciesSearchRank("Swift moth", "x", "swift"));
  assert.ok(speciesSearchRank("European Badger", "Meles meles", "badger") < speciesSearchRank("American Badger", "Taxidea taxus", "badger"));
  assert.ok(speciesSearchRank("Common Hedgehog", "Erinaceus europaeus", "hedgehog") < speciesSearchRank("scarlet hedgehog cactus", "Echinocereus coccineus", "hedgehog"));
});

test("a short query still prefers a whole common-name word over a Latin substring", () => {
  assert.ok(speciesSearchRank("Daubenton's bat", "Myotis daubentonii", "bat") < speciesSearchRank("American Bullfrog", "Lithobates catesbeianus", "bat"));
});

test("short animal searches also look up the everyday UK species", () => {
  assert.equal(EVERYDAY_LOOKUP.swift, "common swift");
  assert.equal(EVERYDAY_LOOKUP.bat, "common pipistrelle");
  assert.ok(speciesSearchRank("Common Pipistrelle", "Pipistrellus pipistrellus", "bat") < speciesSearchRank("Bat Star", "Patiria miniata", "bat"));
});

test("plants, fungi and microbes are treated as silent", () => {
  assert.equal(taxonMayHaveSound("Plantae"), false);
  assert.equal(taxonMayHaveSound(["all", "plants", "trees"]), false);
  assert.equal(taxonMayHaveSound("Fungi"), false);
  assert.equal(taxonMayHaveSound("Aves"), true);
  assert.equal(taxonMayHaveSound("Mammalia"), true);
  assert.equal(taxonMayHaveSound(), true);
});
