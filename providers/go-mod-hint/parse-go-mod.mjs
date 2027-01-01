/**
 * Pure, zero-I/O prototype interpreter for already-verified `go.mod` bytes.
 *
 * This module is NOT part of the declarative `packs/go` distribution and is
 * NOT executed by `sqf/ext-sdk` 1.0.0. It is a standalone design prototype for
 * the future Q03 host-mediated byte-interpreter boundary.
 *
 * Guarantees:
 * - Zero filesystem access (no node:fs)
 * - Zero network access
 * - Zero subprocess execution (no Go toolchain)
 * - Zero internal imports from `sqf`
 * - Descriptive hint only; confers no authority, identity trust, or verdict.
 */

const utf8Decoder = new TextDecoder("utf-8", { fatal: true });

/**
 * Parse a `module` directive from already-verified raw `go.mod` bytes.
 *
 * Differences vs historical `sqf` reader (`src/standard-library/go/module.ts`):
 * - Historical reader returns the FIRST `module` line encountered and silently
 *   ignores any subsequent conflicting `module` directives.
 * - This prototype detects conflicting `module` directives and returns
 *   `{ module: null, reason: "conflicting_module_directives" }` so ambiguity is
 *   never silently resolved.
 * - Duplicate identical `module` directives are treated as non-conflicting.
 * - Inline trailing comments (`// ...`) after the module path are stripped in
 *   this prototype (historical reader keeps the token before whitespace, so
 *   `module example.com/app // comment` works in both, while
 *   `module example.com/app//comment` would differ — documented in README.md).
 * - Quoted module paths (`module "example.com/app"`) have surrounding double
 *   quotes stripped when both opening and closing quotes are present.
 * - Does not implement full Go `go.mod` grammar (no Go string escape unescaping,
 *   no block parsing for `require (...)`, no `go.mod` semantic validation).
 *
 * @param {object} input
 * @param {string} input.path - Verified relative path (expected "go.mod").
 * @param {Uint8Array} input.bytes - Raw bytes already verified by trusted host.
 * @param {string} input.sha256 - Host-computed SHA-256 (`sha256:<64 hex>`).
 * @param {number} [input.maxBytes] - Optional host-enforced byte limit guard.
 * @returns {{
 *   present: true,
 *   path: "go.mod",
 *   readable: true,
 *   module: string | null,
 *   sha256: string,
 *   reason?: string,
 *   hintOnly: true
 * }}
 */
export function interpretGoModBytes(input) {
  if (input === null || typeof input !== "object") {
    throw new TypeError("input must be an object");
  }
  if (input.path !== "go.mod") {
    throw new RangeError(`unexpected path '${String(input.path)}'; expected 'go.mod'`);
  }
  if (!(input.bytes instanceof Uint8Array)) {
    throw new TypeError("input.bytes must be a Uint8Array");
  }
  if (typeof input.sha256 !== "string" || !/^sha256:[0-9a-f]{64}$/.test(input.sha256)) {
    throw new TypeError("input.sha256 must be sha256:<64 lowercase hex>");
  }
  if (input.maxBytes !== undefined && input.bytes.byteLength > input.maxBytes) {
    throw new RangeError("input.bytes exceeds declared maxBytes; host must stop before invoking interpreter");
  }

  let text;
  try {
    text = utf8Decoder.decode(input.bytes);
  } catch {
    return {
      present: true,
      path: "go.mod",
      readable: true,
      module: null,
      sha256: input.sha256,
      reason: "invalid_utf8",
      hintOnly: true,
    };
  }

  const foundModules = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (trimmed === "" || trimmed.startsWith("//")) continue;

    // Strip inline line comment unless inside quotes on a quoted module path.
    const lineWithoutComment = stripLineComment(trimmed).trim();
    if (lineWithoutComment === "") continue;

    const match = /^module\s+(\S+)/.exec(lineWithoutComment);
    if (match && match[1]) {
      const parsed = unquoteSimple(match[1]);
      if (parsed === "") continue;
      foundModules.push(parsed);
    }
  }

  if (foundModules.length === 0) {
    return {
      present: true,
      path: "go.mod",
      readable: true,
      module: null,
      sha256: input.sha256,
      hintOnly: true,
    };
  }

  const uniqueModules = new Set(foundModules);
  if (uniqueModules.size > 1) {
    return {
      present: true,
      path: "go.mod",
      readable: true,
      module: null,
      sha256: input.sha256,
      reason: "conflicting_module_directives",
      hintOnly: true,
    };
  }

  return {
    present: true,
    path: "go.mod",
    readable: true,
    module: foundModules[0],
    sha256: input.sha256,
    hintOnly: true,
  };
}

function stripLineComment(line) {
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (!inQuotes && ch === "/" && line[i + 1] === "/") {
      return line.slice(0, i);
    }
  }
  return line;
}

function unquoteSimple(token) {
  if (token.length >= 2 && token.startsWith('"') && token.endsWith('"')) {
    return token.slice(1, -1);
  }
  return token;
}
