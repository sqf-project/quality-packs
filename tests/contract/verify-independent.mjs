/**
 * Independent zero-SDK canonicalizer and offline verifier for `packs/go`.
 * Uses ONLY Node.js built-ins (no `sqf/ext-sdk`, no network, no global installs).
 */

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");
const packDir = process.argv[2] ? resolve(process.argv[2]) : join(repoRoot, "packs/go");

function sha256(bytes) {
  return `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
}

function compareAscii(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function canonicalize(value) {
  if (value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new Error(`Invalid canonical number: ${value}`);
    }
    return String(value);
  }
  if (typeof value === "string") {
    for (let i = 0; i < value.length; i += 1) {
      const c = value.charCodeAt(i);
      if (c < 0x20 || c > 0x7e) {
        throw new Error(`Non-ASCII character code ${c} in canonical JSON string`);
      }
    }
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(canonicalize).join(",")}]`;
  }
  if (typeof value === "object") {
    const keys = Object.keys(value).sort(compareAscii);
    return `{${keys.map((k) => `${canonicalize(k)}:${canonicalize(value[k])}`).join(",")}}`;
  }
  throw new Error(`Unsupported canonical value type: ${typeof value}`);
}

function listFilesRecursive(dir, prefix = "") {
  const out = [];
  for (const name of readdirSync(dir).sort(compareAscii)) {
    const rel = prefix ? `${prefix}/${name}` : name;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...listFilesRecursive(full, rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

// 1. Verify no executable source files exist inside packs/go/.
const actualFiles = listFilesRecursive(packDir);
const forbiddenExt = /\.(js|mjs|cjs|ts|mts|cts|sh|wasm|exe|go|py)$/i;
for (const rel of actualFiles) {
  assert.equal(
    forbiddenExt.test(rel),
    false,
    `Declarative package must not contain executable file: ${rel}`,
  );
}

// 2. Verify canonical manifest bytes and detached expected digest.
const manifestBytes = readFileSync(join(packDir, "manifest.canonical.json"));
assert.equal(
  manifestBytes[0] === 0xef && manifestBytes[1] === 0xbb && manifestBytes[2] === 0xbf,
  false,
  "manifest must not have UTF-8 BOM",
);
assert.equal(
  manifestBytes[manifestBytes.byteLength - 1],
  0x7d, // '}'
  "canonical manifest must end with '}' and no trailing newline",
);

const expectedDigest = readFileSync(join(packDir, "manifest.sha256"), "utf8").trim();
const computedDigest = sha256(manifestBytes);
assert.equal(computedDigest, expectedDigest, "computed digest must match manifest.sha256");

// 3. Re-canonicalize independently and assert byte-for-byte identity.
const manifest = JSON.parse(manifestBytes.toString("utf8"));
const recanonicalBytes = Buffer.from(canonicalize(manifest), "utf8");
assert.deepEqual(
  recanonicalBytes,
  manifestBytes,
  "manifest.canonical.json must be byte-identical to independent canonicalization",
);

// 4. Verify envelope consistency.
const envelopeBytes = readFileSync(join(packDir, "envelope.canonical.json"));
const envelope = JSON.parse(envelopeBytes.toString("utf8"));
assert.equal(envelope.schema, "ext-package-envelope/1");
assert.equal(envelope.manifestDigest, expectedDigest);
assert.deepEqual(
  Buffer.from(canonicalize(envelope), "utf8"),
  envelopeBytes,
  "envelope.canonical.json must be canonical",
);
assert.deepEqual(
  Buffer.from(canonicalize(envelope.manifest), "utf8"),
  manifestBytes,
  "envelope.manifest canonical bytes must match manifest.canonical.json",
);

// 5. Verify all declared materials independently.
for (const ref of manifest.materials) {
  const matBytes = readFileSync(join(packDir, ref.path));
  assert.equal(matBytes.byteLength, ref.size, `material size mismatch: ${ref.path}`);
  assert.equal(sha256(matBytes), ref.digest, `material digest mismatch: ${ref.path}`);
}

console.log(
  `[verify-independent] PASS digest=${computedDigest} files=${actualFiles.length} materials=${manifest.materials.length}`,
);
