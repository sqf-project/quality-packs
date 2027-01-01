/**
 * Standalone host-boundary simulation harness for the pure `go.mod` byte
 * interpreter prototype (QG06).
 *
 * NOTE: The host check below (`simulateSqfHostCheck`) is explicitly a
 * SIMULATION of SQF's trusted host responsibilities (existence, symlink
 * rejection, regular-file check, maxBytes, stability, SHA-256). It does not
 * access the real filesystem or spawn Go processes.
 */

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { interpretGoModBytes } from "../../providers/go-mod-hint/parse-go-mod.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");

function sha256(bytes) {
  return `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
}

function decodeVectorBytes(vector) {
  if (typeof vector.inputHex === "string") {
    return Uint8Array.from(Buffer.from(vector.inputHex, "hex"));
  }
  if (typeof vector.inputUtf8 === "string") {
    return new TextEncoder().encode(vector.inputUtf8);
  }
  if (typeof vector.inputBase64 === "string") {
    return Uint8Array.from(Buffer.from(vector.inputBase64, "base64"));
  }
  return null;
}

/**
 * Simulated SQF host boundary. Counts exactly how many times the untrusted
 * pure byte interpreter is invoked.
 */
function runSimulatedHostBoundary(vector, interpreterFn) {
  // SIMULATED host condition handling (no real fs access).
  switch (vector.hostCondition) {
    case "ENOENT":
      return {
        invoked: false,
        result: {
          present: false,
          path: "go.mod",
          readable: false,
          module: null,
          sha256: null,
        },
      };
    case "symlink_not_followed":
      return {
        invoked: false,
        result: {
          present: true,
          path: "go.mod",
          readable: false,
          module: null,
          sha256: null,
          reason: "symlink_not_followed",
        },
      };
    case "changed_during_read":
      return {
        invoked: false,
        result: {
          present: true,
          path: "go.mod",
          readable: false,
          module: null,
          sha256: null,
          reason: "changed_during_read",
        },
      };
    case "size_limit_exceeded":
      return {
        invoked: false,
        result: {
          present: true,
          path: "go.mod",
          readable: false,
          module: null,
          sha256: null,
          reason: "size_limit_exceeded",
        },
      };
    case "regular-file-stable": {
      const bytes = decodeVectorBytes(vector);
      assert.ok(bytes instanceof Uint8Array, `vector ${vector.id} missing bytes`);
      if (bytes.byteLength > vector.maxBytes) {
        return {
          invoked: false,
          result: {
            present: true,
            path: "go.mod",
            readable: false,
            module: null,
            sha256: null,
            reason: "size_limit_exceeded",
          },
        };
      }
      const digest = sha256(bytes);
      const hint = interpreterFn({
        path: "go.mod",
        bytes,
        sha256: digest,
        maxBytes: vector.maxBytes,
      });
      return { invoked: true, result: hint };
    }
    default:
      throw new Error(`Unknown simulated hostCondition: ${vector.hostCondition}`);
  }
}

let interpreterCalls = 0;
const countedInterpreter = (input) => {
  interpreterCalls += 1;
  return interpretGoModBytes(input);
};

// 1. Run the 6 reference vectors from the Q03.1 kit.
const kitVectors = JSON.parse(
  readFileSync(join(repoRoot, "tests/fixtures/go-mod-vectors.json"), "utf8"),
);
assert.equal(kitVectors.vectors.length, 6);

let kitInvoked = 0;
let kitStopped = 0;
for (const v of kitVectors.vectors) {
  const before = interpreterCalls;
  const { invoked, result } = runSimulatedHostBoundary(v, countedInterpreter);
  assert.equal(invoked, !v.stoppedBySqfBeforeInterpreter, `vector ${v.id} host-stop mismatch`);
  assert.equal(interpreterCalls - before, invoked ? 1 : 0);
  if (invoked) kitInvoked += 1;
  else kitStopped += 1;

  assert.equal(result.present, v.expected.present, `${v.id}: present`);
  assert.equal(result.path, v.expected.path, `${v.id}: path`);
  assert.equal(result.readable, v.expected.readable, `${v.id}: readable`);
  assert.equal(result.module, v.expected.module, `${v.id}: module`);
  if (v.expected.sha256Required) {
    assert.match(result.sha256, /^sha256:[0-9a-f]{64}$/, `${v.id}: sha256Required`);
  } else {
    assert.equal(result.sha256, v.expected.sha256, `${v.id}: sha256`);
  }
  if (v.expected.reason !== undefined) {
    assert.equal(result.reason, v.expected.reason, `${v.id}: reason`);
  }
  if (invoked) {
    assert.equal(result.hintOnly, true, `${v.id}: hintOnly`);
  }
}

// 2. Run additional edge-case vectors.
const extraVectors = JSON.parse(
  readFileSync(join(repoRoot, "tests/fixtures/go-mod-extra-vectors.json"), "utf8"),
);
let extraInvoked = 0;
for (const v of extraVectors.vectors) {
  const before = interpreterCalls;
  const { invoked, result } = runSimulatedHostBoundary(v, countedInterpreter);
  assert.equal(invoked, true, `extra vector ${v.id} expected interpreter call`);
  assert.equal(interpreterCalls - before, 1);
  extraInvoked += 1;

  assert.equal(result.module, v.expectedModule, `extra ${v.id}: module`);
  assert.equal(result.hintOnly, true, `extra ${v.id}: hintOnly`);
  if (v.expectedReason !== undefined) {
    assert.equal(result.reason, v.expectedReason, `extra ${v.id}: reason`);
  }
}

// 3. Guard: interpreter itself refuses over-limit bytes or wrong path even if called directly.
assert.throws(
  () =>
    interpretGoModBytes({
      path: "sub/go.mod",
      bytes: new Uint8Array(),
      sha256: "sha256:" + "a".repeat(64),
    }),
  RangeError,
);
assert.throws(
  () =>
    interpretGoModBytes({
      path: "go.mod",
      bytes: new TextEncoder().encode("module example.com/too-big\n"),
      sha256: "sha256:" + "a".repeat(64),
      maxBytes: 8,
    }),
  RangeError,
);

// 4. Static guard: prototype has no fs, child_process, net/http, or sqf imports.
const protoSrc = readFileSync(
  join(repoRoot, "providers/go-mod-hint/parse-go-mod.mjs"),
  "utf8",
);
const codeOnly = protoSrc
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\/\/.*$/gm, "");
const importLines = codeOnly
  .split(/\r?\n/)
  .filter((line) => /^\s*(?:import|export\s+.*\s+from)\b|\b(?:require|import)\s*\(/.test(line));
assert.equal(importLines.length, 0, `prototype must have zero imports; found: ${importLines.join("; ")}`);

console.log(
  `[go-mod-interpreter] PASS kit=${kitVectors.vectors.length} (invoked=${kitInvoked}, stoppedBySimulatedHost=${kitStopped}) extra=${extraInvoked} totalInterpreterCalls=${interpreterCalls}`,
);
