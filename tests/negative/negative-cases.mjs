/**
 * Negative contract tests for `packs/go` (QG03, QG04).
 * Uses ONLY the public entrypoint `sqf/ext-sdk`.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  canonicalizeSdkJsonBytes,
  createMarkerDeclarationPackage,
  validateExtensionPackage,
  validatePackageCollection,
  verifyExtensionPackageOffline,
} from "sqf/ext-sdk";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");
const packDir = process.argv[2] ? resolve(process.argv[2]) : join(repoRoot, "packs/go");

const manifestBytes = readFileSync(join(packDir, "manifest.canonical.json"));
const manifestObj = JSON.parse(manifestBytes.toString("utf8"));
const expectedDigest = readFileSync(join(packDir, "manifest.sha256"), "utf8").trim();
const materials = {};
for (const ref of manifestObj.materials) {
  materials[ref.path] = readFileSync(join(packDir, ref.path));
}

// QG03.1: Same localId under different package paths are accepted and distinct.
const otherPathPkg = createMarkerDeclarationPackage({
  path: "org.example/alt-go",
  packageRevision: "0.1.0",
  author: "example-author",
  platforms: ["linux/amd64"],
  capabilities: [
    {
      localId: "go-mod",
      revision: "0.1.0",
      marker: {
        type: "org.example/go-mod",
        revision: "0.1.0",
        filename: "go.mod",
        label: "Go",
      },
    },
  ],
});
const distinctCol = validatePackageCollection([manifestBytes, otherPathPkg.canonicalBytes]);
assert.equal(distinctCol.ok, true);
assert.deepEqual(
  distinctCol.entries.map((e) => e.canonicalRef),
  ["sqf.stdlib/go/go-mod@0.1.0", "org.example/alt-go/go-mod@0.1.0"],
);

// QG03.2: Exact duplicate identity rejected.
const dupCol = validatePackageCollection([manifestBytes, manifestBytes]);
assert.equal(dupCol.ok, false);
assert.equal(dupCol.reason, "duplicate-identity");

// QG03.3: Ambiguous identity (same path@packageRevision, different content) rejected.
const conflictingPkg = createMarkerDeclarationPackage({
  path: "sqf.stdlib/go",
  packageRevision: "0.1.0",
  author: "other-author",
  platforms: ["linux/amd64"],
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
});
const ambigCol = validatePackageCollection([manifestBytes, conflictingPkg.canonicalBytes]);
assert.equal(ambigCol.ok, false);
assert.equal(ambigCol.reason, "ambiguous-identity");

// QG04.1: Unsupported contract version.
const badContract = structuredClone(manifestObj);
badContract.contract = "2.0.0";
const badContractRes = validateExtensionPackage(canonicalizeSdkJsonBytes(badContract));
assert.equal(badContractRes.ok, false);
assert.equal(badContractRes.reason, "unsupported-contract");

// QG04.2: Forbidden authority field inside manifest.
const withTrusted = structuredClone(manifestObj);
withTrusted.trusted = true;
const authRes = validateExtensionPackage(canonicalizeSdkJsonBytes(withTrusted));
assert.equal(authRes.ok, false);
assert.equal(authRes.reason, "authority-field-forbidden");

// QG04.3: Forbidden authority field inside capability.
const withRights = structuredClone(manifestObj);
withRights.capabilities[0].grantedRights = ["fs:read"];
const rightsRes = validateExtensionPackage(canonicalizeSdkJsonBytes(withRights));
assert.equal(rightsRes.ok, false);
assert.equal(rightsRes.reason, "authority-field-forbidden");

// QG04.4: Tampered manifest content vs expected digest.
const tampered = structuredClone(manifestObj);
tampered.author = "tampered-author";
const tamperRes = verifyExtensionPackageOffline(canonicalizeSdkJsonBytes(tampered), materials, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(tamperRes.ok, false);
assert.equal(tamperRes.reason, "manifest-digest-mismatch");

// QG04.5: Missing declared material.
const missingMats = { ...materials };
delete missingMats["materials/go-mod-vectors.json"];
const missingRes = verifyExtensionPackageOffline(manifestBytes, missingMats, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(missingRes.ok, false);
assert.equal(missingRes.reason, "missing-material");

// QG04.6: Material size mismatch.
const wrongSizeMats = {
  ...materials,
  "materials/go-mod-marker-spec.txt": Buffer.from("short", "utf8"),
};
const sizeRes = verifyExtensionPackageOffline(manifestBytes, wrongSizeMats, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(sizeRes.ok, false);
assert.equal(sizeRes.reason, "material-size-mismatch");

// QG04.7: Material digest mismatch (same byte length, altered content).
const alteredBuf = Buffer.from(materials["materials/go-mod-marker-spec.txt"]);
alteredBuf[0] = alteredBuf[0] === 0x53 ? 0x58 : 0x53; // 'S' <-> 'X'
const wrongDigestMats = {
  ...materials,
  "materials/go-mod-marker-spec.txt": alteredBuf,
};
const digestRes = verifyExtensionPackageOffline(manifestBytes, wrongDigestMats, {
  expectedManifestDigest: expectedDigest,
});
assert.equal(digestRes.ok, false);
assert.equal(digestRes.reason, "material-digest-mismatch");

// QG04.8: Envelope digest mismatch.
const badEnv = {
  schema: "ext-package-envelope/1",
  manifestDigest: "sha256:" + "0".repeat(64),
  manifest: manifestObj,
};
const envRes = validateExtensionPackage(canonicalizeSdkJsonBytes(badEnv));
assert.equal(envRes.ok, false);
assert.equal(envRes.reason, "manifest-digest-mismatch");

console.log("[negative-cases] PASS checks=11");
