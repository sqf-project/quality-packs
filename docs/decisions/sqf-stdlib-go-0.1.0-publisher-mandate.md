**STATUS: PENDING OWNER DECISION / NOT ISSUED — This document is a draft proposal only and issues no publisher mandate.**

# Publisher Mandate Decision Draft: `sqf.stdlib/go@0.1.0` (`Q04-RC.10`)

- **Gate:** `B-EXT-08 HOLD`
- **Decision status:** `PENDING OWNER DECISION / NOT ISSUED`
- **Governance basis:** [Publisher Authority & Namespace Binding](../publisher-authority.md) §3 and §5 (at `sqf-project/quality-packs` commit `897c7f3b4e3269b3744830d795e762d285c6ba49f2338813d94e9858697a04e3`)

This record presents a draft publisher mandate decision for independent review and separate consideration by the SQF Project Owner. Merging this pull request, approving its review, creating a Git tag, or matching checksums does **not** issue a mandate, approve a release, grant consumer trust, or authorize activation or execution.

All parameters below are **proposals** subject to an explicit, separate owner decision.

---

## 1. Delegator and Delegate

- **Delegator:** SQF Project Owner, acting strictly within the logical `sqf.stdlib` namespace governed by SQF. This record makes **no** claim of DNS control, domain ownership, or authority over third-party namespaces.
- **Delegate (candidate publisher role):** `sqf-project`, as the official publisher role for `sqf.stdlib` under the owner's control.
- **Candidate representative:** GitHub user `madman` (GitHub user ID `1180279`).
  - **Open status:** Formal appointment and independent proof of representative authority remain **OPEN**. Pull-request authorship, Git write access, and repository `admin` permission do **not** prove appointment as an authorized representative.
- **Explicit exclusion:** `q04-lab` is **not** a publisher and receives no role or authority.

## 2. Exact Scope

- **Logical package identity:** `sqf.stdlib/go@0.1.0` (`path: "sqf.stdlib/go"`, `packageRevision: "0.1.0"`)
- **Package schema:** `ext-package/1`
- **Capability:** `discovery-marker`, `localId: "go-mod"`, `revision: "0.1.0"`, `contract: "1.0.0"` (`sqf.stdlib/go/go-mod@0.1.0`)
- **Marker identity:** `schema: "marker/1"`, `type: "sqf.stdlib/go-mod"`, `revision: "0.1.0"`, `filename: "go.mod"`, `label: "Go"`, `operator: "regular-file-name"`
- **Runtime mode:** `declarative-only`
- **Contract range:** `minContract: "1.0.0"`, `maxContract: "1.0.0"`
- **Platforms (from manifest):** `linux/amd64`, `darwin/arm64`, `darwin/amd64`
- **Pinned source repository:** `sqf-project/quality-packs` (GitHub repository ID `1517816546`, Git SHA-256 object format)
- **Pinned source commit (pre-documentation-PR baseline):** `897c7f3b4e3269b3744830d795e762d285c6ba49f2338813d94e9858697a04e3` (root tree `00f1ac7fc0c4fad0657b98bbaea3f6c4d70e8c83ca6fb53b805064bd4eb8fffd`)
- **Package directory & tree OID:** `packs/go` (`7c33d89e20a719bafc9d98011d3f6898eba244a8551e47ec5d15c62e9b2fefe6`)
- **Prohibitions:** No wildcards; no onward re-delegation; no automatic inheritance for future revisions (e.g., `0.1.1`), subpaths, sibling paths (e.g., `sqf.stdlib/core`, `sqf.stdlib/go-extra`), `sqf.builtin`, or another publisher.

## 3. Permitted Operations

- **Proposed single operation:** Present the exact artifact bundle bound in §5 as an official SQF edition through GitHub Releases in `sqf-project/quality-packs`, **only after a separate release approval**.
- **MIT license preservation:** This draft (and any future mandate) governs official status within SQF only and does **not** restrict or alter permissions granted under the MIT license (`LICENSES/sqf.stdlib-go-0.1.0.txt`, Git blob OID `cd4c7a0f8d61b348f9c50fd9227639e2127981dd69b2da3d12b830400106c245`).
- **Not granted:** Consumer trust, adoption, activation, installation, policy enablement, auto-selection (`autoSelect` / `replaces` remain host decisions), and execution rights are **not** granted.

## 4. Source and Channel

- **Source repository:** `sqf-project/quality-packs` (`packs/go` at commit `897c7f3b4e3269b3744830d795e762d285c6ba49f2338813d94e9858697a04e3`)
- **Historical reference baseline:** `d04795533d1c40b4decb5a5c48f7e8a745e1594be8629c5db9aa2ad75e39de87` (identical `packs/go` tree OID `7c33d89e20a719bafc9d98011d3f6898eba244a8551e47ec5d15c62e9b2fefe6` and identical MIT notice blob OID `cd4c7a0f8d61b348f9c50fd9227639e2127981dd69b2da3d12b830400106c245`)
- **Proposed delivery channel:** GitHub Releases in `sqf-project/quality-packs` (**no release has been created**).
- **Locator rule:** Fetching identical bytes from another locator requires re-checking the source and grants no automatic trust (`EXT-D17`).
- **Commit separation:** The commit recording this documentation draft (or any future owner decision) is **not** the source commit of the package artifact.

## 5. Revision and Byte Binding

Git object IDs (SHA-256 object format) hash the canonical Git object header plus payload; content SHA-256 digests hash raw file bytes only. They must not be conflated.

| Artifact | Size (bytes) | Content SHA-256 | Provenance note |
|---|---:|---|---|
| `packs/go/manifest.canonical.json` | 1,164 | `9cacb0e277763aa883b72aea25c5050d3fa763da3eeca579da345f970496577c` | `ext-package/1` SDK manifest (Git blob OID `ccbab6dfcf883e556d5d5a3525ef13c01b55cb7e4700c3c64a88ef68f13ea3f8`); **not** resolver `manifest/1` |
| `sqf.stdlib-go-0.1.0.tar` (USTAR) | 20,480 | `8f54c6ff9c051af27fa825cf3d30f2d5042e16804a07f86c478a91ea757814dc` | Reproducible from the 7 regular files in `packs/go` (ASCII order, mode `0644`, uid/gid/mtime `0`, empty uname/gname, 10240-byte blocking) |
| `LICENSE` | 1,080 | `6ed0b0d32a2ffc94b94070db3e65531e9c7445a756dc72dbcda91c4b5d197c81` | MIT notice for Go (`LICENSES/sqf.stdlib-go-0.1.0.txt`, Git blob OID `cd4c7a0f8d61b348f9c50fd9227639e2127981dd69b2da3d12b830400106c245`) |
| `SCOPE.md` | 815 | `a76dda53e6afd61a68a2167f4e227a09b7a28485608e351972dac08346ddd3ba` | **External input** from the prior `Q04-RC.3` review ZIP outside Git |
| `sqf.stdlib-go-0.1.0-review.zip` | 22,701 | `cce8ea679bdff214af2047ab278a19aae406b74d933f5517f054842d377e1a2f` | **Not reproducible from Git alone** because `SCOPE.md` is external |

- **No resolver `manifest/1`:** There is no publicly approved resolver `manifest/1` artifact or release digest for this candidate.
- **Immutability rule:** Any change to any pinned byte requires a new review before any decision.

## 6. Verification Basis

- Prior review milestones `Q04-RC.6` through `Q04-RC.9.1` (MIT licensing and attribution recorded in `Q04-RC.6`; provenance, exact byte reproduction, contract checks, marker harness, and negative mutation tests recorded in `Q04-RC.9` / `Q04-RC.9.1`).
- **Known limitation (common origin):** The control copy in `madman/sqf` (commit `a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63`, tree `624e5f0c13fd59e0f160a383bbd4f6b886b0c417b2b0d1b0b32d7c2af0fda5bf`) matches the bytes in `sqf-project/quality-packs`, but both copies share a common origin. Byte equality does **not** establish independent trust.
- **Three separate checks must not be conflated:** (a) GitHub identity observation (`madman`, ID `1180279`), (b) explicit owner intent to delegate/issue, and (c) independent consumer trust.

## 7. Validity / Effective Window

- **Proposed effective window:** From the moment of a separate, explicit owner decision until revoked or replaced, with **no mandatory calendar renewal** (`Q04-RC.2.1`).
- **Current effect:** **NONE.** Prior to that explicit owner decision, no authority is granted.
- **No placeholders fabricated:** Effective date, signature, approval record, and future decision commit ID are intentionally absent.
- **Policy independence:** Any consumer Quality Policy freshness limits operate independently of this mandate window.

## 8. Replacement / Supersession

- **Supersedes:** None (first candidate mandate for `sqf.stdlib/go@0.1.0`).
- **Superseded by:** None.
- **Future changes:** Any subsequent change to scope, digest, source commit, publisher identity, or permitted operations must reference its predecessor record and preserve history (`EXT-D201`).

## 9. Revocation

Consistent with [Publisher Authority & Namespace Binding](../publisher-authority.md) §5, revocation scopes are independent:

- **M05a — Publisher-mandate revocation only:** Stops future official publications under the revoked mandate and requires evaluating dependent uses. It does **not** automatically revoke already-published revisions or all local consumer grants. Where a consumer's local policy explicitly requires a valid mandate, that policy condition must be applied.
- **M05b — Confirmed revision revocation covering continued use:** Persists the revoked status across runs, blocks new use and recovery for `sqf.stdlib/go@0.1.0`, and identifies dependent work and decisions for review (`EXT-D138–140`, `EXT-I17`) without automatic retroactive invalidation of all historical results. Historical lock replay (`historicalOnly: true` in resolver `replayLocalLock`) verifies prior closure only and does **not** restore authorization.
- **M05c — Separate local consumer-grant revocation:** Stops use within that individual consumer grant's scope only. Neither the publisher mandate nor other consumers' grants are automatically changed.
- **Offline limitation:** Without a mandatory freshness limit, an offline client may remain unaware of a revocation until it receives or imports a verified status update; **no maximum revocation-detection latency is guaranteed**. Independent Quality Policy freshness conditions remain in force where configured.
- **Open requirement:** The transport channel and independent authority-verification mechanism for revocation status updates remain **OPEN**.

---

## Separate Owner Decision Requirement

If the SQF Project Owner later decides to issue a mandate, that decision must be captured as a **separate record** referencing:

1. The exact revision of this draft document.
2. The exact bound artifact bytes and digests (§5).
3. Explicit owner intent (issue or reject), plus separate decisions for release approval, revocation channel verification, and consumer trust.
4. The date of the decision.
5. The basis for verifying the authorized representative's authority.

Merging this PR, approving code review, creating a tag, or matching checksums is **not** equivalent to that owner decision.

**STATUS: PENDING OWNER DECISION / NOT ISSUED — No publisher mandate is granted by this document.**
