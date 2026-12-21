import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalScientificName, matchesSpeciesQuery } from "../src/lib/speciesNameMatch.ts";

test("rejects authorship-only hits such as HH in a microbe citation", () => {
  const ambo = {
    canonicalName: "Ambo dajingensis",
    scientificName: "Ambo dajingensis HH Liu, Z Wang, YH Gao & CP Chen, 2022",
    authorship: "HH Liu, Z Wang, YH Gao & CP Chen, 2022",
    vernacularNames: [],
  };
  assert.equal(matchesSpeciesQuery(ambo, "hh"), false);
  assert.equal(matchesSpeciesQuery(ambo, "Ambo"), true);
  assert.equal(matchesSpeciesQuery(ambo, "dajingensis"), true);
});

test("rejects author surnames that are not part of the species name", () => {
  const wasp = {
    canonicalName: "Sphaeropthalma acontia",
    scientificName: "Sphaeropthalma acontia (Fox) Fox",
    authorship: "(Fox) Fox",
    vernacularNames: [],
  };
  assert.equal(matchesSpeciesQuery(wasp, "fox"), false);
  assert.equal(matchesSpeciesQuery(wasp, "Sphaeropthalma"), true);
});

test("keeps scientific-name and common-name matches", () => {
  const fox = {
    canonicalName: "Vulpes vulpes",
    scientificName: "Vulpes vulpes (Linnaeus, 1758)",
    authorship: "(Linnaeus, 1758)",
    vernacularNames: [{ vernacularName: "Red Fox", language: "eng" }, { vernacularName: "Fox", language: "eng" }],
  };
  assert.equal(matchesSpeciesQuery(fox, "Vulpes"), true);
  assert.equal(matchesSpeciesQuery(fox, "fox"), true);
  assert.equal(matchesSpeciesQuery(fox, "red fox"), true);
  assert.equal(matchesSpeciesQuery(fox, "Linnaeus"), false);

  const splitNames = {
    canonicalName: "Vulpes vulpes",
    scientificName: "Vulpes vulpes (Linnaeus, 1758)",
    authorship: "(Linnaeus, 1758)",
    vernacularNames: [{ vernacularName: "Fox", language: "eng" }, { vernacularName: "Red Fox", language: "eng" }],
  };
  assert.equal(matchesSpeciesQuery(splitNames, "red fox"), true);
});

test("keeps iNaturalist hits whose matched vernacular is not the preferred common name", () => {
  const vine = {
    canonicalName: "Campsis radicans",
    scientificName: "Campsis radicans",
    vernacularNames: [{ vernacularName: "American trumpet vine", language: "eng" }],
    matchedTerm: "foxglove vine",
  };
  assert.equal(matchesSpeciesQuery(vine, "fox"), true);
  assert.equal(matchesSpeciesQuery(vine, "robin"), false);
});

test("strips authorship when canonicalName is missing", () => {
  const row = {
    scientificName: "Ambo dajingensis HH Liu, Z Wang, YH Gao & CP Chen, 2022",
    authorship: "HH Liu, Z Wang, YH Gao & CP Chen, 2022",
  };
  assert.equal(canonicalScientificName(row), "Ambo dajingensis");
  assert.equal(matchesSpeciesQuery(row, "hh"), false);
});

test("matches a stripped scientific name when canonicalName is a placeholder", () => {
  const row = {
    canonicalName: "Escherichia spec.",
    scientificName: "Escherichia coli_E",
    authorship: "",
  };
  assert.equal(matchesSpeciesQuery(row, "Escherichia"), true);
  assert.equal(matchesSpeciesQuery(row, "coli"), true);
});
