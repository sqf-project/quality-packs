> **Owner decision — ISSUE. Release approval — NOT GRANTED. B-EXT-08 — HOLD.**
>
> On 2027-01-02 the SQF Project Owner confirmed control of the GitHub account `madman` (user ID `1180279`), appointed themselves as the representative of `sqf-project` for this mandate, and approved issuance for the exact scope and bytes specified below. This record documents the owner's decision. Independent verification of representative authority remains open.

# Publisher Mandate Issuance Record: `sqf.stdlib/go@0.1.0` (`Q04-RC.12`)

- **Decision status:** `ISSUED` (by explicit owner decision on `2027-01-02`)
- **Release approval:** `NOT GRANTED`
- **Consumer trust / adoption / activation / execution:** `NOT GRANTED`
- **Gate:** `B-EXT-08 HOLD`
- **Prior draft proposal (preserved unchanged, historical status `NOT ISSUED`):** [sqf-stdlib-go-0.1.0-publisher-mandate.md](https://github.com/sqf-project/quality-packs/blob/74bee108f8d0244112a7446eb1ea309743483d01b3b2be8b1618af320246f678/docs/decisions/sqf-stdlib-go-0.1.0-publisher-mandate.md) (SHA-256 `a8bc930dbd253bf10b282365c3a5e3c6ffa693ffd804bbec8c1e8efe5a48a2d3`)
- **Governance basis:** [Publisher Authority & Namespace Binding](../publisher-authority.md) §3 and §5

The source of authority for this mandate is the **explicit decision of the SQF Project Owner within SQF**, responding to the three separate items of `Q04-RC.11`. Prior observations from `Q04-RC.10` (GitHub user ID `1180279` and repository `admin` permission) are supplemental only and do **not** by themselves establish appointment. No independent witness, cryptographic signature, sub-second timestamp, or future commit ID is asserted or fabricated here. Neither a pull request nor a merge is the sole basis of issuance.

---

## 1. Delegator and Delegate

- **Delegator:** SQF Project Owner, acting strictly within the logical `sqf.stdlib` namespace governed by SQF. No claim is made over DNS control or third-party namespaces.
- **Delegate (official publisher role):** `sqf-project`, under the owner's control.
- **Representative (per owner statement on `2027-01-02`):** GitHub account `madman` (GitHub user ID `1180279`), appointed by the owner for this mandate.
- **Open verification:** Independent verification of representative authority remains **OPEN**.
- **Explicit exclusion:** `q04-lab` is **not** a publisher and receives no role or authority.

## 2. Exact Scope

- **Logical package identity:** `sqf.stdlib/go@0.1.0` (`path: "sqf.stdlib/go"`, `packageRevision: "0.1.0"`)
- **Package schema:** `ext-package/1`
- **Capability:** `discovery-marker`, `localId: "go-mod"`, `revision: "0.1.0"`, `contract: "1.0.0"` (`sqf.stdlib/go/go-mod@0.1.0`)
- **Marker identity:** `schema: "marker/1"`, `type: "sqf.stdlib/go-mod"`, `revision: "0.1.0"`, `filename: "go.mod"`, `label: "Go"`, `operator: "regular-file-name"`
- **Runtime mode:** `declarative-only`
- **Contract range:** `minContract: "1.0.0"`, `maxContract: "1.0.0"`
- **Platforms (from manifest):** `linux/amd64`, `darwin/arm64`, `darwin/amd64`
- **Source repository:** `sqf-project/quality-packs` (GitHub repository ID `1517816546`, Git SHA-256 object format)
- **Pinned package source commit (prior to documentation PR #4):** `897c7f3b4e3269b3744830d795e762d285c6ba49f2338813d94e9858697a04e3` (root tree `00f1ac7fc0c4fad0657b98bbaea3f6c4d70e8c83ca6fb53b805064bd4eb8fffd`)
- **Package directory & tree OID:** `packs/go` (`7c33d89e20a719bafc9d98011d3f6898eba244a8551e47ec5d15c62e9b2fefe6`)
- **Draft proposal commit (PR #4 merge):** `74bee108f8d0244112a7446eb1ea309743483d01b3b2be8b1618af320246f678`
- **Prohibitions:** No onward re-delegation; no wildcards; no rights over other paths, future revisions (e.g., `0.1.1`), subpaths, sibling paths, `sqf.builtin`, other publishers, or modified bytes.

## 3. Permitted Operations

- **Single permitted operation:** Represent the exact bundle bound in §5 as an official SQF edition through GitHub Releases in `sqf-project/quality-packs` (`ID 1517816546`) **only after a separate release approval**.
- **Release approval status:** **NOT GRANTED.** No GitHub Release, tag, attestation, or package publication is authorized by this record alone.
- **MIT license and third-party rights:** Unchanged (`LICENSES/sqf.stdlib-go-0.1.0.txt`, Git blob OID `cd4c7a0f8d61b348f9c50fd9227639e2127981dd69b2da3d12b830400106c245`).
- **Not granted:** Automatic inheritance, consumer trust, installation, execution, activation, or adoption (`EXT-D121–123`).

## 4. Source and Channel

- **Source repository:** `sqf-project/quality-packs` (GitHub ID `1517816546`), `packs/go` at commit `897c7f3b4e3269b3744830d795e762d285c6ba49f2338813d94e9858697a04e3`
- **Draft decision record commit:** `74bee108f8d0244112a7446eb1ea309743483d01b3b2be8b1618af320246f678`
- **Authorized future channel (pending release approval):** GitHub Releases in `sqf-project/quality-packs`.
- **Locator rule:** Identical bytes retrieved from a different locator require re-checking the source and grant no automatic trust (`EXT-D17`).
- **Commit separation:** Neither the draft PR #4 commit nor this issuance record's commit is the package artifact source commit.

## 5. Revision and Byte Binding

Git object IDs (SHA-256 object format) are distinct from raw content SHA-256 digests and must not be conflated.

| Artifact | Size (bytes) | Content SHA-256 | Distinction / note |
|---|---:|---|---|
| `packs/go/manifest.canonical.json` | 1,164 | `9cacb0e277763aa883b72aea25c5050d3fa763da3eeca579da345f970496577c` | `ext-package/1` SDK manifest (Git blob OID `ccbab6dfcf883e556d5d5a3525ef13c01b55cb7e4700c3c64a88ef68f13ea3f8`); **not** resolver `manifest/1` |
| `sqf.stdlib-go-0.1.0.tar` (USTAR) | 20,480 | `8f54c6ff9c051af27fa825cf3d30f2d5042e16804a07f86c478a91ea757814dc` | 7 regular files from `packs/go` (ASCII order, mode `0644`, uid/gid/mtime `0`, empty uname/gname, 10240-byte blocking) |
| `LICENSE` | 1,080 | `6ed0b0d32a2ffc94b94070db3e65531e9c7445a756dc72dbcda91c4b5d197c81` | MIT notice for Go (`LICENSES/sqf.stdlib-go-0.1.0.txt`, Git blob OID `cd4c7a0f8d61b348f9c50fd9227639e2127981dd69b2da3d12b830400106c245`) |
| `SCOPE.md` | 815 | `a76dda53e6afd61a68a2167f4e227a09b7a28485608e351972dac08346ddd3ba` | **External input** originating from `Q04-RC.3` outside Git |
| `sqf.stdlib-go-0.1.0-review.zip` | 22,701 | `cce8ea679bdff214af2047ab278a19aae406b74d933f5517f054842d377e1a2f` | Full review ZIP (**not** reproducible from Git alone due to external `SCOPE.md`) |

- **No resolver `manifest/1`:** No publicly approved resolver `manifest/1` digest is claimed or invented.
- **Byte immutability:** Any modification to any pinned byte invalidates scope matching and requires a new explicit decision.

## 6. Verification Basis

- Reviews and artifacts from `Q04-RC.6` through `Q04-RC.11`:
  - `Q04-RC.6`: MIT licensing and attribution recorded (`R04` closed).
  - `Q04-RC.9` / `Q04-RC.9.1`: provenance, exact byte reproduction, contract check (`verify-independent.mjs`), marker harness (`marker-match-harness.mjs`), and negative mutation tests.
  - `Q04-RC.10`: read-only GitHub identity observation (`madman`, ID `1180279`, repo ID `1517816546`) and draft decision PR #4 (merged at `74bee108f8d0244112a7446eb1ea309743483d01b3b2be8b1618af320246f678`).
  - `Q04-RC.11`: explicit owner responses on account control, representative appointment, and issuance approval.
- **Caveats:** The control copy in `madman/sqf` (`a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63`) shares a common origin with `sqf-project/quality-packs`; byte equality does **not** establish independent trust. Independent checks remain incomplete.

## 7. Validity / Effective Window

- **Effective:** From owner confirmation on **`2027-01-02`** until revoked or replaced, with **no mandatory calendar renewal** (`Q04-RC.2.1`).
- **Policy independence:** Consumer Quality Policy freshness rules operate independently of this mandate.

## 8. Replacement / Supersession

- **Supersedes:** None (first publisher mandate for `sqf.stdlib/go@0.1.0`).
- **Superseded by:** None.
- **Future changes:** Any change requires a new explicit owner decision referencing its predecessor and preserving history (`EXT-D201`).

## 9. Revocation

Preserving §9 of the draft proposal and [Publisher Authority & Namespace Binding](../publisher-authority.md) §5:

- **M05a — Publisher-mandate revocation only:** Stops future official publications under this mandate and requires evaluating dependent uses. It does **not** automatically ban or revoke all prior revisions or all local consumer grants. Where a consumer's local policy explicitly requires a valid mandate, that condition applies.
- **M05b — Confirmed revision revocation covering continued use:** Persists revoked status across runs, blocks new use and recovery for `sqf.stdlib/go@0.1.0`, and identifies dependent work for review (`EXT-D138–140`, `EXT-I17`) without automatic retroactive invalidation of all historical results. Historical lock replay (`historicalOnly: true` in resolver `replayLocalLock`) verifies prior closure only and does **not** restore authorization.
- **M05c — Separate local consumer-grant revocation:** Stops use within that individual local grant scope only; mandate and other consumers remain unchanged.
- **Offline limitation:** Without a mandatory freshness limit, an offline client may remain unaware of a revocation until it imports a verified status update; **no maximum revocation-detection latency is guaranteed**. Quality Policy freshness limits remain in force where configured.
- **Channel status:** No revocation delivery channel is asserted or fabricated here; transport and independent verification remain **OPEN**.

---

## `B-EXT-08` Criterion Status Summary

| ID | Status | Note |
|---|---|---|
| `R04` | `CLOSED` | MIT licensing and attribution recorded in `Q04-RC.6` (not reopened). |
| `R05` | `ISSUED / PARTIALLY OPEN` | Owner issued the mandate decision on `2027-01-02`; independent verification of representative authority remains **OPEN**. |
| `R06` | `CONFIRMED (with external input)` | Package bytes and commits verified; review ZIP includes external `SCOPE.md` from `Q04-RC.3`. |
| `R07` | `OPEN` | Independent trust anchor outside the publisher channel is not established. |
| `R08` | `LAB EVIDENCE (partial)` | Local contract and marker checks passed; no approved resolver `manifest/1` digest. |
| `R09` | `OPEN` | Production revocation delivery and independent verification are not completed. |
| `R10` | `OPEN` | Production recovery with active-grant verification is not completed. |
| `R11` | `HOLD` | Release approval, consumer trust, and activation remain separate ungranted decisions. |
| `B-EXT-08` | `HOLD` | Gate remains on HOLD. |
