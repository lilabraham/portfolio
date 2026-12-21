// Run with node --test scripts/security.test.mjs after npm run build.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("production routes restrict framing, scripts and form submissions", () => {
  const manifest = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
  for (const path of ["/", "/projects", "/about", "/images/ink/star.svg"]) {
    const headers = new Map(manifest.headers
      .filter(rule => new RegExp(rule.regex).test(path))
      .flatMap(rule => rule.headers.map(({ key, value }) => [key.toLowerCase(), value])));
    assert.equal(headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(headers.get("x-frame-options"), "DENY", path);
    assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin", path);
    const directives = headers.get("content-security-policy").split(/;\s*/);
    for (const directive of [
      "default-src 'self'", "script-src 'self' 'unsafe-inline'", "script-src-attr 'none'",
      "frame-ancestors 'none'", "form-action 'none'", "object-src 'none'", "base-uri 'none'",
    ]) {
      assert.ok(directives.includes(directive), path + " missing " + directive);
    }
  }
});
