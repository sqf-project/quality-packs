/**
 * Single offline runner for clean checkout verification.
 * Runs all zero-SDK tests always. Runs SDK tests if `sqf/ext-sdk` is installed
 * in the caller's temporary NODE_PATH/node_modules.
 */

import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const node = process.execPath;

const zeroSdkTests = [
  "contract/verify-independent.mjs",
  "behavior/marker-match-harness.mjs",
  "behavior/go-mod-interpreter.mjs",
];

for (const rel of zeroSdkTests) {
  execFileSync(node, [join(here, rel)], { stdio: "inherit" });
}

let hasSdk = false;
try {
  await import("sqf/ext-sdk");
  hasSdk = true;
} catch {
  hasSdk = false;
}

if (hasSdk) {
  const sdkTests = [
    "contract/verify-go-pack.mjs",
    "negative/negative-cases.mjs",
  ];
  for (const rel of sdkTests) {
    execFileSync(node, [join(here, rel)], { stdio: "inherit" });
  }
} else {
  console.log("[run-all] SKIP SDK tests (sqf/ext-sdk not installed in environment)");
}
