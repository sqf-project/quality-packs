# Q03.1 — Go Discovery Marker Pilot & Coexistence Plan (`QG08`)

Status: Draft design for integration in **B-EXT-07.5.5.6**. Does not modify `sqf` core, does not activate policy, and does not place `B-EXT-08` out of HOLD.

## 1. Coexistence with `sqf.builtin/go-marker` (QG08)

| Property | Existing built-in | Q03.1 external pilot |
| --- | --- | --- |
| Canonical `type` | `sqf.builtin/go-marker` | `sqf.stdlib/go-mod` |
| `revision` | `1.0.0` | `0.1.0` |
| `filename` | `go.mod` | `go.mod` |
| `label` | `Go` | `Go` |
| `operator` | `regular-file-name` | `regular-file-name` |
| Origin | `builtin-descriptive` | External `ext-package/1` (`sqf.stdlib/go@0.1.0`) |

### Preventing Double Findings

Because both rules match the exact same basename `go.mod`, enabling both blindly in the same catalog produces two observations per `go.mod` file (with distinct `type` values and therefore distinct observation IDs).

Three safe integration modes for B-EXT-07.5.5.6:

1. **Mutually exclusive catalog selection (recommended for pilot):** When `bootstrapMarkers` (or an explicit pinned pack) includes `sqf.stdlib/go-mod@0.1.0`, omit `sqf.builtin/go-marker@1.0.0` from the active discovery catalog. This matches SQF's existing `buildMarkerCatalog` behavior when `bootstrapMarkers` is provided.
2. **Shadowing/supersession declaration (future contract):** Record an explicit `replaces` relationship in the **factory catalog/policy** (never inside the untrusted package manifest itself).
3. **Read-only coexistence with deduplicated UI presentation:** Keep both observations distinct in the audit ledger with explicit `origin`/`type`, and group recommendations in presentation by `(component, locator, source)` so the user sees one finding with both rule attributions. Never merge distinct rule IDs into a single synthetic ID inside core.

## 2. F01 Protection from PR #32 (`unbound-hint-identity`)

PR #32 commit `9343754` (`fix(suggest): reject unbound hint identity without factory worktreeRoot (F01)`) enforces that a discovery hint (such as a `go.mod` module directive) can **never** confirm product identity on its own:

- `verifyIdentityAgainstBootstrap(local, verifiedProduct, hasBoundWorktreeRoot)` rejects `local.kind === "hint"` when `hasBoundWorktreeRoot === false` with reason `unbound-hint-identity`.
- Neither the `sqf.stdlib/go-mod` marker observation nor the `providers/go-mod-hint` `module` output may be promoted to `kind: "verified"` without a verified factory bootstrap and bound `worktreeRoot`.
- The prototype always marks its return value with `hintOnly: true`.

## 3. Replay Compatibility

- **Observation ID stability:** `sqf/src/suggest/discover.ts` derives observation IDs from `(origin, component, type, revision, source, locator, value, provider)`. Because `sqf.stdlib/go-mod@0.1.0` uses a distinct `type` and `revision` from `sqf.builtin/go-marker@1.0.0`, historical replays referencing `sqf.builtin/go-marker@1.0.0` remain unaffected and unambiguous.
- **Canonical digest pinning:** Package artifacts (`manifest.canonical.json`) are pinned by exact `sha256:` over canonical E-03-compatible bytes, with no self-referencing `manifestDigest` field inside the manifest.
- **Zero hidden state:** Replaying the same `manifest.canonical.json`, materials, and `LocalSubject` produces identical structural acceptance results offline without network access.

## 4. Separation of Layers

| Layer | Current status in Q03.1 |
| --- | --- |
| `sqf/ext-sdk` validation (`packs/go`) | Implemented and verified offline (`accepted-structure`, `executionAvailable: false`) |
| Standalone `go.mod` byte-interpreter harness (`providers/go-mod-hint` + `tests/behavior`) | Implemented and verified on simulated host boundary (6 kit vectors + 8 extra vectors) |
| Live SQF CLI integration & host-mediated interpreter execution | **Not available yet** — planned for B-EXT-07.5.5.6+ |
