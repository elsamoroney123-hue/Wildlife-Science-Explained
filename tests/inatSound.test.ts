import { test } from "node:test";
import assert from "node:assert/strict";
import { classifySound, collectPlayableSounds, observationsSoundsUrl, soundExtension, toHttpsUrl, SOUND_FETCH_SIZE } from "../src/lib/inatSound.ts";

test("upgrades http sound URLs and strips query strings when reading the extension", () => {
  assert.equal(toHttpsUrl("http://static.inaturalist.org/sounds/1.mp3?123"), "https://static.inaturalist.org/sounds/1.mp3?123");
  assert.equal(soundExtension("https://static.inaturalist.org/sounds/1.m4a?1797825391"), "m4a");
});

test("accepts iOS-safe formats and normalises MIME types", () => {
  assert.deepEqual(classifySound({ file_url: "https://static.inaturalist.org/sounds/1.mp3?1", file_content_type: "audio/mpeg" }), {
    url: "https://static.inaturalist.org/sounds/1.mp3?1", mime: "audio/mpeg", rank: 1,
  });
  assert.equal(classifySound({ file_url: "https://static.inaturalist.org/sounds/2.m4a?1", file_content_type: "audio/mp4" })?.mime, "audio/mp4");
  assert.equal(classifySound({ file_url: "https://static.inaturalist.org/sounds/3.wav?1", file_content_type: "audio/x-wav" })?.mime, "audio/wav");
});

test("rejects .mpga even when the MIME type is audio/mpeg", () => {
  assert.equal(classifySound({ file_url: "https://static.inaturalist.org/sounds/9.mpga?1", file_content_type: "audio/mpeg" }), null);
});

test("rejects formats iOS WebKit cannot play", () => {
  for (const sample of [
    { file_url: "https://static.inaturalist.org/sounds/6727.3gp?1", file_content_type: "video/3gpp" },
    { file_url: "https://static.inaturalist.org/sounds/9.ogg?1", file_content_type: "audio/ogg" },
    { file_url: "https://static.inaturalist.org/sounds/9.oga?1", file_content_type: "audio/ogg" },
    { file_url: "https://static.inaturalist.org/sounds/9.opus?1", file_content_type: "audio/opus" },
    { file_url: "https://static.inaturalist.org/sounds/9.webm?1", file_content_type: "audio/webm" },
    { file_url: "https://static.inaturalist.org/sounds/9.amr?1", file_content_type: "audio/amr" },
    { file_url: "https://static.inaturalist.org/sounds/9.flac?1", file_content_type: "audio/flac" },
  ]) {
    assert.equal(classifySound(sample), null, sample.file_url);
  }
});

test("prefers mp3, then m4a, then wav, and keeps a short candidate list", () => {
  const picked = collectPlayableSounds([
    { uri: "https://www.inaturalist.org/observations/1", sounds: [{ file_url: "https://static.inaturalist.org/sounds/a.wav", file_content_type: "audio/x-wav" }] },
    { uri: "https://www.inaturalist.org/observations/2", sounds: [{ file_url: "https://static.inaturalist.org/sounds/b.m4a", file_content_type: "audio/mp4" }] },
    { uri: "https://www.inaturalist.org/observations/3", sounds: [{ file_url: "https://static.inaturalist.org/sounds/c.3gp", file_content_type: "video/3gpp" }] },
    { uri: "https://www.inaturalist.org/observations/4", sounds: [{ file_url: "https://static.inaturalist.org/sounds/d.mp3", file_content_type: "audio/mpeg" }] },
    { uri: "https://www.inaturalist.org/observations/5", sounds: [{ file_url: "http://static.inaturalist.org/sounds/e.mp3", file_content_type: "audio/mpeg" }] },
  ]);
  assert.deepEqual(picked.map((s) => s.mime), ["audio/mpeg", "audio/mpeg", "audio/mp4", "audio/wav"]);
  assert.equal(picked[0].url.startsWith("https://"), true);
  assert.equal(picked.some((s) => s.url.includes(".3gp")), false);
});

test("asks iNaturalist for a short page of observations and only the sound fields needed for playback", () => {
  const url = new URL(observationsSoundsUrl(42069));
  assert.equal(SOUND_FETCH_SIZE, 10);
  assert.equal(url.searchParams.get("per_page"), "10");
  assert.equal(url.searchParams.get("only_id"), "false");
  assert.match(url.searchParams.get("fields") || "", /sounds\.file_url/);
  assert.equal(url.pathname.includes("/v2/"), true);
});
