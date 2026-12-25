import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidDriveId, driveEmbedUrl } from "./drive.ts";

test("accepts real Google Drive file ids", () => {
  assert.equal(isValidDriveId("1z2e-w6sEsdxTG_chqQhsfFkZt5wbS2o7"), true);
  assert.equal(isValidDriveId("1MwWhem7flatIkSQLAsSzbxDrJjpPOjdA"), true);
});

test("rejects empty, short or unsafe ids", () => {
  assert.equal(isValidDriveId(""), false);
  assert.equal(isValidDriveId("abc"), false);
  assert.equal(isValidDriveId("1z2e-w6sEsdxTG_chqQhsfFkZt5wbS2o7/../x"), false);
  assert.equal(isValidDriveId("1z2e-w6sEsdxTG_chqQhsfFkZt5wbS2o7?x=1"), false);
  assert.equal(isValidDriveId('"><script>alert(1)</script>aaaaaaaaaaaa'), false);
});

test("builds the preview embed url", () => {
  assert.equal(
    driveEmbedUrl("1z2e-w6sEsdxTG_chqQhsfFkZt5wbS2o7"),
    "https://drive.google.com/file/d/1z2e-w6sEsdxTG_chqQhsfFkZt5wbS2o7/preview",
  );
});
