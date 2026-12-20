import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMailto } from "./mailto.ts";

test("builds a mailto link with subject and body", () => {
  const url = buildMailto("me@example.com", {
    name: "Ana",
    email: "ana@x.com",
    subject: "Hello",
    message: "Hi there",
  });
  assert.ok(url.startsWith("mailto:me@example.com?subject=Hello&body="));
  assert.ok(url.includes(encodeURIComponent("Hi there")));
  assert.ok(url.includes(encodeURIComponent("Ana")));
});

test("encodes special characters so extra fields cannot be injected", () => {
  const url = buildMailto("me@example.com", {
    name: "Eve",
    email: "eve@x.com",
    subject: "x&cc=boss@evil.com",
    message: "line1\nbcc=spy@evil.com&body=oops",
  });
  const query = url.split("?")[1];
  const keys = query.split("&").map((p) => p.split("=")[0]);
  assert.deepEqual(keys, ["subject", "body"]);
  assert.ok(!url.includes("\n"));
  assert.ok(url.includes("x%26cc%3Dboss%40evil.com"));
});

test("strips line breaks from the subject", () => {
  const url = buildMailto("me@example.com", {
    name: "A",
    email: "a@x.com",
    subject: "Hi\r\nBcc: x@y.com",
    message: "m",
  });
  const subjectPart = url.split("&body=")[0];
  assert.ok(!subjectPart.includes("%0D") && !subjectPart.includes("%0A"));
});
