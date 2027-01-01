# `go-mod-hint` — Pure Byte-Interpreter Prototype (Q03.1)

Status: **Standalone design prototype** for future Q03 integration. Not included in `packs/go/` and **not** executed by `sqf/ext-sdk` 1.0.0.

## Responsibility Boundary

| Condition | Owner | Calls interpreter? |
| --- | --- | --- |
| Missing file (`ENOENT`) | SQF host | **No** (`present: false, readable: false, module: null, sha256: null`) |
| Symlink (`O_NOFOLLOW` / `lstatSync`) | SQF host | **No** (`present: true, readable: false, reason: "symlink_not_followed"`) |
| Size limit exceeded (`> maxBytes`) | SQF host | **No** (`present: true, readable: false, reason: "size_limit_exceeded"`) |
| Changed during read (metadata drift) | SQF host | **No** (`present: true, readable: false, reason: "changed_during_read"`) |
| Non-regular file (directory, FIFO, etc.) | SQF host | **No** (`present: true, readable: false, reason: "non_regular_file"`) |
| Verified regular file bytes | SQF host passes `{ path, bytes, sha256 }` | **Yes** |

`interpretGoModBytes(input)` has:
- zero filesystem access (`node:fs` is not imported),
- zero network access,
- zero subprocess execution (no `go` binary),
- zero internal `sqf` imports.

## Comparison vs Historical Reader (`src/standard-library/go/module.ts`)

| Case | Historical reader | `interpretGoModBytes` prototype | Notes |
| --- | --- | --- | --- |
| `module example.com/app\n\ngo 1.24\n` | `"example.com/app"` | `"example.com/app"` | Match |
| Invalid UTF-8 bytes | `null` | `null` (`reason: "invalid_utf8"`) | Same `module: null`; prototype adds descriptive reason |
| Empty file / whitespace only | `null` | `null` | Match |
| Comments only (`// ...`) | `null` | `null` | Match |
| CRLF line endings (`\r\n`) | `"example.com/app"` | `"example.com/app"` | Match |
| Quoted path (`module "example.com/app"`) | `"example.com/app"` | `"example.com/app"` | Match |
| Missing `module` directive (only `go 1.24`) | `null` | `null` | Match |
| Conflicting `module` directives | Returns **first** (`"example.com/a"`) | Returns `null` (`reason: "conflicting_module_directives"`) | Intentional improvement: refuses to pick silently |
| Inline comment without space (`module example.com/app//note`) | `"example.com/app//note"` | `"example.com/app"` | Prototype strips unquoted `//` line comments |

## Syntax Limitations

- Not a full Go `go.mod` parser (does not parse `require`, `replace`, `exclude`, `retract`, or `toolchain` blocks).
- Does not validate Go module path grammar or version semantics.
- Does not unescape Go quoted string escapes (`\"`, `\\`, raw backtick strings).
- Does not confirm product identity, build success, or criterion conformity.
- Output field `hintOnly: true` marks the result as untrusted descriptive metadata.
