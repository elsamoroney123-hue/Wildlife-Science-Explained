import { test } from "node:test";
import assert from "node:assert/strict";
import {
  gbifFieldPhoto,
  gbifHumanObservationPhotoSearch,
  inatFieldPhoto,
  isHerbariumMedia,
  pickGbifFieldPhoto,
} from "../src/lib/livingPhoto.ts";

test("flags herbarium packets, museum envelopes, and specimen publishers", () => {
  assert.equal(isHerbariumMedia("https://sweetgum.nybg.org/images/123.jpg"), true);
  assert.equal(isHerbariumMedia("https://www.kew.org/herbarium/sheet.jpg"), true);
  assert.equal(isHerbariumMedia("https://example.org/photo.jpg", "Virtual Herbarium JACQ"), true);
  assert.equal(isHerbariumMedia("https://inaturalist-open-data.s3.amazonaws.com/photos/1/medium.jpg"), false);
});

test("uses iNaturalist medium field photos and rejects herbarium attributions", () => {
  const living = inatFieldPhoto({
    medium_url: "https://inaturalist-open-data.s3.amazonaws.com/photos/111/medium.jpg",
    attribution: "(c) observer, CC BY",
  });
  assert.equal(living?.url, "https://inaturalist-open-data.s3.amazonaws.com/photos/111/medium.jpg");
  assert.equal(inatFieldPhoto({
    medium_url: "https://example.org/herbarium/packet.jpg",
    attribution: "Herbarium sheet",
  }), null);
});

test("keeps GBIF human observation photos and drops preserved specimens", () => {
  const field = pickGbifFieldPhoto([
    {
      basisOfRecord: "PRESERVED_SPECIMEN",
      media: [{ type: "StillImage", identifier: "https://example.org/sheet.jpg", publisher: "Herbarium" }],
    },
    {
      basisOfRecord: "HUMAN_OBSERVATION",
      media: [{ type: "StillImage", identifier: "https://live.staticflickr.com/1/fungus.jpg", creator: "A. Mycologist", publisher: "iNaturalist" }],
    },
  ]);
  assert.equal(field?.url, "https://live.staticflickr.com/1/fungus.jpg");
  assert.equal(gbifFieldPhoto(
    { type: "StillImage", identifier: "https://example.org/label.jpg", publisher: "NYBG" },
    { basisOfRecord: "HUMAN_OBSERVATION" },
  ), null);
});

test("GBIF fallback search asks only for human observations and still images", () => {
  const url = new URL(gbifHumanObservationPhotoSearch(5470458));
  assert.equal(url.searchParams.get("basisOfRecord"), "HUMAN_OBSERVATION");
  assert.equal(url.searchParams.get("mediaType"), "StillImage");
  assert.equal(url.searchParams.get("taxonKey"), "5470458");
});
