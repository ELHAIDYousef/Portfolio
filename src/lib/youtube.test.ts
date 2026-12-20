import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidYouTubeId, youtubeEmbedUrl } from "./youtube.ts";

test("accepts a normal 11-character video id", () => {
  assert.equal(isValidYouTubeId("dQw4w9WgXcQ"), true);
});

test("rejects empty, too long, or unsafe ids", () => {
  assert.equal(isValidYouTubeId(""), false);
  assert.equal(isValidYouTubeId("abc"), false);
  assert.equal(isValidYouTubeId("dQw4w9WgXcQ/../x"), false);
  assert.equal(isValidYouTubeId("dQw4w9WgXc?"), false);
  assert.equal(isValidYouTubeId('"><script>1'), false);
});

test("builds a privacy-friendly embed url", () => {
  assert.equal(
    youtubeEmbedUrl("dQw4w9WgXcQ"),
    "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
  );
});
