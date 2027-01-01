/**
 * SDK-based offline contract verification for `packs/go` (QG01, QG02, QG07).
 * Uses ONLY the public entrypoint `sqf/ext-sdk`.
 */

import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  canonicalizeSdkJsonBytes,
  createMarkerDeclarationPackage,
  verifyExtensionPackageOffline,
} from "sqf/ext-sdk";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");
const packDir = process.argv[2] ? resolve(process.argv[2]) : join(repoRoot, "packs/go");

function listFilesRecursive(dir, prefix = "") {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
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

const manifestBytes = readFileSync(join(packDir, "manifest.canonical.json"));
const envelopeBytes = readFileSync(join(packDir, "envelope.canonical.json"));
const expectedDigest = readFileSync(join(packDir, "manifest.sha256"), "utf8").trim();

const manifestObj = JSON.parse(manifestBytes.toString("utf8"));
const materials = {};
for (const ref of manifestObj.materials) {
  materials[ref.path] = readFileSync(join(packDir, ref.path));
}

// QG01: Clean external consumer verifies declarative manifest offline.
const res = verifyExtensionPackageOffline(manifestBytes, materials, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(res.ok, true, "offline verification must succeed");
assert.equal(res.status, "accepted-structure");
assert.equal(res.manifestDigest, expectedDigest);
assert.equal(res.executionAvailable, false);
assert.equal(res.codeExecuted, false);
assert.equal(res.networkUsed, false);
assert.equal(res.authority.trusted, false);
assert.equal(res.authority.executable, false);
assert.equal(res.authority.activated, false);
assert.deepEqual(res.authority.grantedRights, []);
assert.equal(res.authority.assessmentStatus, "not-assessed");
assert.equal(res.authority.outcome, null);
assert.deepEqual(res.canonicalIds, ["sqf.stdlib/go/go-mod@0.1.0"]);

// Envelope verification.
const envRes = verifyExtensionPackageOffline(envelopeBytes, materials, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(envRes.ok, true, "envelope offline verification must succeed");
assert.equal(envRes.manifestDigest, expectedDigest);

// QG02: Reproducible rebuild in two separate temp directories matches committed bytes.
const dirA = mkdtempSync(join(tmpdir(), "sqf-qp-a-"));
const dirB = mkdtempSync(join(tmpdir(), "sqf-qp-b-"));
try {
  const input = {
    path: "sqf.stdlib/go",
    packageRevision: "0.1.0",
    author: "sqf-project",
    platforms: ["linux/amd64", "darwin/arm64", "darwin/amd64"],
    capabilities: [
      {
        localId: "go-mod",
        revision: "0.1.0",
        marker: {
          type: "sqf.stdlib/go-mod",
          revision: "0.1.0",
          filename: "go.mod",
          label: "Go",
        },
      },
    ],
    materials: manifestObj.materials.map((ref) => ({
      id: ref.id,
      role: ref.role,
      mediaType: ref.mediaType,
      path: ref.path,
      bytes: materials[ref.path],
    })),
  };

  const pkgA = createMarkerDeclarationPackage(input);
  const pkgB = createMarkerDeclarationPackage(input);
  writeFileSync(join(dirA, "manifest.canonical.json"), pkgA.canonicalBytes);
  writeFileSync(join(dirB, "manifest.canonical.json"), pkgB.canonicalBytes);

  const bytesA = readFileSync(join(dirA, "manifest.canonical.json"));
  const bytesB = readFileSync(join(dirB, "manifest.canonical.json"));
  assert.deepEqual(bytesA, bytesB, "two independent builds must be byte-identical");
  assert.deepEqual(bytesA, manifestBytes, "rebuilt manifest must match committed artifact");
  assert.deepEqual(
    Buffer.from(canonicalizeSdkJsonBytes(pkgA.envelope)),
    envelopeBytes,
    "rebuilt envelope must match committed envelope",
  );
  assert.equal(pkgA.manifestDigest, expectedDigest);
} finally {
  rmSync(dirA, { recursive: true, force: true });
  rmSync(dirB, { recursive: true, force: true });
}

// QG07: Verify actual package contents contain only allowed declarative files.
const packFiles = listFilesRecursive(packDir);
assert.deepEqual(packFiles, [
  "README.md",
  "envelope.canonical.json",
  "manifest.canonical.json",
  "manifest.sha256",
  "materials/go-mod-boundary.md",
  "materials/go-mod-marker-spec.txt",
  "materials/go-mod-vectors.json",
]);

console.log(
  `[verify-go-pack] PASS status=${res.status} digest=${res.manifestDigest} materials=${res.materials.length}`,
);
