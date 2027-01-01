/**
 * Behavior check for `marker/1` `regular-file-name` matching semantics (QG05).
 * Mirrors the host-side basename-only matcher contract without importing sqf internals.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");

const manifest = JSON.parse(readFileSync(join(repoRoot, "packs/go/manifest.canonical.json"), "utf8"));
const rule = manifest.capabilities[0].marker;
assert.equal(rule.operator, "regular-file-name");
assert.equal(rule.filename, "go.mod");

function posixBasename(relPath) {
  const idx = relPath.lastIndexOf("/");
  return idx === -1 ? relPath : relPath.slice(idx + 1);
}

function posixDirname(relPath) {
  const idx = relPath.lastIndexOf("/");
  return idx === -1 ? "." : relPath.slice(0, idx);
}

function isExcluded(relPath) {
  const parts = relPath.split("/");
  return parts[0] === ".sqf" || parts.includes(".git");
}

function matchMarker(entry, marker) {
  if (entry.state === "deleted" || entry.kind !== "file") return null;
  if (isExcluded(entry.path)) return null;
  if (posixBasename(entry.path) !== marker.filename) return null;
  return {
    component: posixDirname(entry.path),
    locator: entry.path,
    type: marker.type,
    revision: marker.revision,
    value: "present",
  };
}

const entries = [
  { path: "go.mod", kind: "file", state: "present", expected: { component: "." } },
  { path: "services/api/go.mod", kind: "file", state: "present", expected: { component: "services/api" } },
  { path: "go.mod.bak", kind: "file", state: "present", expected: null },
  { path: "go.mod2", kind: "file", state: "present", expected: null },
  { path: "Go.mod", kind: "file", state: "present", expected: null },
  { path: "mygo.mod", kind: "file", state: "present", expected: null },
  { path: "go.sum", kind: "file", state: "present", expected: null },
  { path: "go.mod", kind: "directory", state: "present", expected: null },
  { path: "go.mod", kind: "symlink", state: "present", expected: null },
  { path: ".sqf/go.mod", kind: "file", state: "present", expected: null },
  { path: ".git/go.mod", kind: "file", state: "present", expected: null },
  { path: "go.mod", kind: "file", state: "deleted", expected: null },
];

for (const e of entries) {
  const actual = matchMarker(e, rule);
  if (e.expected === null) {
    assert.equal(actual, null, `expected no match for ${e.kind}:${e.path}`);
  } else {
    assert.ok(actual !== null, `expected match for ${e.kind}:${e.path}`);
    assert.equal(actual.component, e.expected.component);
    assert.equal(actual.locator, e.path);
  }
}

console.log(`[marker-match-harness] PASS cases=${entries.length}`);
