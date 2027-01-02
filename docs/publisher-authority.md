# Publisher Authority & Namespace Binding

**Status: governance rules proposal (not an issued mandate, schema, registry, or active policy).** Date: 2027-01-02.

This document proposes governance rules for the `sqf.stdlib` logical namespace inside SQF and records how those rules would apply to the existing declarative Go discovery marker pilot. It does **not** grant authority to any package, publisher, or consumer; does **not** issue a mandate; and does **not** change any runtime contract, schema, license, CI gate, or source index.

Normative semantics remain with the upstream SQF models (SQF Extensibility Model v0.2.0 and Quality Policy Model). The agreed trust-duration decision is `Q04-RC.2.1` (immutable-revision trust without mandatory core expiry timers).

## 1. Roles and authority separation

| Role | Responsibility and boundary |
| --- | --- |
| SQF Project Owner | Approves governance rules for the logical `sqf.stdlib` namespace within SQF and explicitly authorizes any publisher mandate, transfer, or revocation. |
| `sqf-project` (official stdlib publisher role) | Agreed organizational role as official publisher of the SQF standard library **under the owner's control**. Official status does not bypass verification, qualification, or consumer authorization. |
| Third-party publishers | Use decentralized domain-rooted canonical paths (for example, `example.org/pack`) under the same verification and authority rules. There is no general requirement to hold a GitHub account or register with SQF. |
| Consumer / Host | Independently decides whether to trust, adopt, lock, or run a package under its own local policy. Publication or signature alone grants no consumer adoption or execution rights. |

Distinctions that must not be conflated:

- **Namespace role vs. DNS control:** Governance of `sqf.stdlib` applies only within SQF. It is **not** a claim of global domain ownership or proof of DNS control.
- **Publisher role vs. copyright:** Acting as `sqf-project` is distinct from copyright ownership (`The SQF Project Authors`) and from licensing under MIT.
- **Publication vs. consumer grant:** A signed or owner-approved publication does not authorize installation, execution, policy activation, or adoption by a consumer (EXT-D121–123).
- **Descriptive fields vs. trust:** The `author` field, an MIT license notice, a Git commit hash, a URL, a content digest, or successful structural parsing do **not** by themselves grant authority or trust.

## 2. Exact identity and first candidate scope

Governance rules in this document do **not** themselves issue any mandate. Separately, on `2027-01-02` the SQF Project Owner issued a first publisher mandate for `sqf.stdlib/go@0.1.0`, documented at [sqf-stdlib-go-0.1.0-publisher-mandate-issuance.md](decisions/sqf-stdlib-go-0.1.0-publisher-mandate-issuance.md) (superseding nothing; prior `NOT ISSUED` draft preserved at [sqf-stdlib-go-0.1.0-publisher-mandate.md](decisions/sqf-stdlib-go-0.1.0-publisher-mandate.md)). Release approval, consumer trust, adoption, activation, and execution remain **NOT GRANTED**, and `B-EXT-08` remains on **HOLD**. The exact subject is:

| Property | Value |
| --- | --- |
| Logical package identity | `sqf.stdlib/go@0.1.0` |
| Repository / directory | `sqf-project/quality-packs`, `packs/go` |
| Package schema | `ext-package/1` |
| Capability | `discovery-marker` `go-mod` (`sqf.stdlib/go/go-mod@0.1.0`) |
| Marker identity | `marker/1`, `type: sqf.stdlib/go-mod`, `revision: 0.1.0` |
| Extension contract | `1.0.0` (`minContract: "1.0.0"`, `maxContract: "1.0.0"`) |
| Runtime mode | `declarative-only` |
| Manifest SHA-256 | `sha256:9cacb0e277763aa883b72aea25c5050d3fa763da3eeca579da345f970496577c` |
| Historical baseline (`quality-packs`) | `d04795533d1c40b4decb5a5c48f7e8a745e1594be8629c5db9aa2ad75e39de87` |
| Historical baseline (`madman/sqf`, read-only) | `a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63` |

Scope boundaries for this candidate:

- The SHA-256 above is the **manifest digest** of `packs/go/manifest.canonical.json` only. It must **not** be substituted for an archive digest or a resolver `manifest/1` digest.
- The historical commits identify the inspected baseline trees; they do **not** constitute a mandate or endorsement.
- This governance document itself issues **no mandate**. The separate mandate issuance record covers `sqf.stdlib/go@0.1.0` only and grants **no** wildcard rights, **no** subpath rights, **no** rights for future revisions (such as `0.1.1`), **no** rights over `sqf.builtin`, and **no** rights over third-party packages.

## 3. Delegation and separate owner approval

Any future publisher mandate **for the `sqf.stdlib` namespace governed by SQF** must be recorded and approved by the SQF Project Owner **separately from the package itself**. A self-asserted manifest cannot grant its own authority. The SQF Project Owner is **not** a global registration authority: for an independent third-party namespace, authority is determined by that namespace's legitimate controller, and each consumer independently verifies source, scope, and trust. The owner of an external namespace cannot delegate rights into `sqf.stdlib`.

An approval record (conceptually; no new schema is defined here) must capture:

1. **Delegator and delegate** — who grants authority and which publisher identity receives it.
2. **Exact scope** — exact canonical package `path` and `revision` (no wildcards or prefix matching).
3. **Permitted operations** — strictly enumerated actions (for example, publish declarative metadata); no implied execution, activation, or policy adoption.
4. **Source and channel** — approved source locator and delivery channel (a changed locator requires re-checking the source; EXT-D17).
5. **Revision and byte binding** — exact manifest digest and exact approved artifact/material bytes (and platform binding where applicable).
6. **Verification basis** — the evidence or review supporting the grant (including provenance/rights clearance when required).
7. **Validity / effective window** — optional start/end bounds defined by the mandate or grant itself.
8. **Replacement / supersession** — explicit link to any superseded or successor record.
9. **Revocation** — how revocation is expressed and scoped.

**No implicit onward re-delegation (for `sqf.stdlib`).** Within the `sqf.stdlib` namespace governed by SQF, a delegated publisher must not delegate authority onward to another party, path, or sub-namespace unless the SQF Project Owner explicitly grants that delegation right.

> **Hypothetical illustration only (not an issued grant):** If the owner separately approved a mandate naming delegator = SQF Project Owner, delegate = `sqf-project`, exact scope = `sqf.stdlib/go@0.1.0`, approved manifest digest = `sha256:9cacb0e277763aa883b72aea25c5050d3fa763da3eeca579da345f970496577c`, and exact approved file bytes, only that exact package revision and contents would be in scope. Requesting `sqf.stdlib/go@0.1.1`, `sqf.stdlib/core`, or `sqf.stdlib/go-extra` would remain out of scope.

## 4. Ownership change, mirrors, forks, collisions, and platform variants

Each situation has a distinct governance rule (EXT-D16–22, EXT-D201):

| Situation | Rule |
| --- | --- |
| **Ownership change / namespace transfer** | Requires an explicit owner decision and a traceable migration record. Authority is **not** automatically inherited by a new publisher or path (EXT-D201). |
| **Mirror** | A mirror serving byte-identical authorized contents keeps the **same identity** and acquires **no new rights** (EXT-D20). Source policy still controls whether the mirror locator is accepted. |
| **Fork** | An independent or modified fork must **not** reuse an existing canonical identity; it requires a **distinct canonical path** (EXT-D21). |
| **Collision** | Conflicting bytes claimed for the same `path`, `revision`, and `platform` must **stop** processing as an integrity/collision failure (EXT-D22). |
| **Platform variants** | Distinct artifacts explicitly bound to distinct `platform` identifiers under the same revision are **not** a conflict by themselves (EXT-D201). |
| **Source locator change** | Identical package name/identity fetched from a different source locator requires re-checking the source and grants **no automatic trust** (EXT-D17). |

## 5. Trust duration, offline operation, and revocation (Q04-RC.2.1)

Applying the agreed architectural decision `Q04-RC.2.1`:

- **No core expiry timer.** After explicit trust is granted to an immutable revision, SQF core imposes no global expiration time and requires no continuous network connection. Age alone does not deny use when a valid explicit local decision and preserved state exist.
- **No implicit trust.** Installation, presence in the standard library, or a successful lock does not grant trust. If explicit trust is missing or local revocation history is lost, new use stops until verified state is restored.
- **Quality Policy freshness limits.** A Quality Policy may independently impose a maximum age for a trust decision and/or a maximum age for status confirmation (for example, 30 days and 24 hours in a strict profile). At the exact boundary the limit is already unmet. A fresh status confirmation does **not** renew an expired grant. Failing a required confirmation stops new use but does **not** by itself assert revocation.
- **Offline limitation.** An offline client may continue using a previously trusted immutable revision until it imports a verified status update or receives one with an SQF update. No default maximum revocation-detection latency is guaranteed.
- **Confirmed revocation.** Once revocation is confirmed and covers continued use of a revision, persist the revocation across runs, stop new use within the revoked scope, and identify dependent work and decisions for review (EXT-D138–140, EXT-I17). Do **not** assume automatic retroactive invalidation of all historical results. Under **EXT-I17**, dependent uses must be evaluated after Provider replacement, revocation, or method change while preserving history. Separately, as a **resolver implementation behavior** in `madman/sqf` at `a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63` (`src/ext/lock.ts`, `replayLocalLock`), offline replay returns `historicalOnly: true`: historical replay verifies prior closure only and does **not** verify current authorization validity.
- **Separate revocation scopes.** Publisher-mandate revocation, specific-revision revocation, and local consumer-grant revocation have separate scopes and must be tracked independently.

Executable and remote providers require separate risk and rights evaluation; this document grants no execution, activation, or policy rights.

## 6. Current implementation boundaries

Inspected read-only against `madman/sqf` at `a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63`:

- **Resolver authority matching (`src/ext/canonical.ts`, `src/ext/lock.ts`):** `resolveLocalLock` validates `policy/1` (`owners: [{ path, authority }]`, `sources`, `maxNodes`) and checks that `owners.get(path) === m.authority` for the exact `path`. It enforces no automatic mandate binding to a specific `revision`, no validity/expiration window, and no revocation status check.
- **Package schema vs. resolver schema:** `ext-package/1` (used in `packs/go/manifest.canonical.json`) is **not** identical to `manifest/1` (validated by `src/ext/validate.ts` and consumed by `src/ext/lock.ts`). Do not equate their fields or digests.
- **Verification adapter (`src/standard-library/go/verification-adapter.ts`):** Keeps Go-specific parameters out of the neutral verification-method layer, uses `GO_STANDARD_LIBRARY_PATH = "sqf.stdlib/go"`, and refuses to synthesize default provider bindings or implementations.
- **Source index host decisions (`packs/stdlib/index.canonical.json`):** Uses schema `ext-source-index/1`. The fields `autoSelect: true` and `replaces` (`sqf.builtin/go-marker@1.0.0` → `sqf.stdlib/go/go-mod@0.1.0`) are **host decisions** recorded in the bundled index, **not** properties of the package `packs/go`.

## 7. Allowed and rejected examples

| Example | Expected result | Rationale |
| --- | --- | --- |
| Known path and `author: "sqf-project"` only | `NO_AUTHORITY` | Self-declared metadata confers no mandate (§1, §6). |
| MIT-licensed copy published by an unrelated party | `NO_OFFICIAL_STATUS` | MIT licensing does not transfer official publisher status (§1). |
| *Hypothetical* exact delegation for `sqf.stdlib/go@0.1.0` and exact approved bytes | `IN_SCOPE_ONLY` | Matches exact scope, revision, and bound contents (§3). |
| Same delegation requested for `sqf.stdlib/go@0.1.1` | `OUT_OF_SCOPE` | No future-version rights (§2, §3). |
| Same delegation requested for `sqf.stdlib/core` or `sqf.stdlib/go-extra` | `OUT_OF_SCOPE` | No subpath, sibling, or prefix-lookalike rights (§2, §3). |
| Publisher delegates onward without explicit grant | `DENY` | Implicit re-delegation is prohibited (§3). |
| Independent fork reusing `sqf.stdlib/go` | `REQUIRE_DISTINCT_PATH` | Forks must use a distinct canonical path (§4, EXT-D21). |
| Mirror serving byte-identical authorized artifact | `SAME_IDENTITY_NO_NEW_RIGHTS` | Mirrors inherit neither extra identity nor new rights (§4, EXT-D20). |
| Conflicting bytes for same `path`, `revision`, and `platform` | `STOP_INTEGRITY` | Collision stops resolution (§4, EXT-D22). |
| Distinct explicitly bound platform variants | `NO_CONFLICT_BY_ITSELF` | Platform variants are distinct bindings (§4, EXT-D201). |
| Revoked grant covering continued use while old local copy remains | `STOP_NEW_USE_REVIEW_DEPENDENTS` | Stops new use and flags dependents for review (§5, EXT-D139). |
| Historical lock replay after revocation | `HISTORY_ONLY` | Resolver `replayLocalLock` (`src/ext/lock.ts`, `historicalOnly: true`) verifies prior closure only; does not verify current authorization (§5). |
| Offline with valid explicit local decision and no freshness limit | `NO_TIME_BASED_DENIAL` | Core imposes no expiry timer (§5, `Q04-RC.2.1`). |
| Offline with mandatory Quality Policy freshness limit unmet | `STOP_NEW_USE` | Policy freshness stops new use without asserting revocation (§5, `Q04-RC.2.1`). |
| Third party using its own path `example.org/pack` with valid independent mandate | `ELIGIBLE_UNDER_SAME_RULES` | SQF Project Owner approval is not required for `example.org/pack`; does not grant automatic trust (consumer still verifies source, scope, and trust; §1, §3, EXT-D16). |

## 8. Referenced principles and non-goals

Principles reflected in this proposal:

- **EXT-D16–22:** Equal decentralized namespace rules; source locator re-checking; mirror identity without new rights; distinct canonical paths for forks; integrity stop on collisions.
- **EXT-D121–123:** Separation of publication, trust, adoption, and execution authority; no implicit rights from metadata or installation.
- **EXT-D138–140:** Scoped revocation, stopping new use on confirmed revocation, and analyzing/reviewing dependent results (EXT-D139) without silent retroactive rewriting.
- **EXT-D201:** Explicit handling of platform variants and prohibition on automatic inheritance across publisher or namespace transfers.
- **EXT-I17:** Requirement to evaluate dependent uses after Provider replacement, revocation, or method change while preserving history. (EXT-I17 does **not** define a replay API or `historicalOnly`; the `historicalOnly: true` flag is a resolver behavior in `madman/sqf` at `a2f168bd6df2ce0e13e766c9c80c1d897f0de204085596d0cc3b6d8d15960d63`, `src/ext/lock.ts`, `replayLocalLock`.)

Explicit non-goals of this proposal:

- Introduces **no** new schema, registry, signing key format, network service, executable code, or active policy.
- Does **not** modify MIT licensing, `packs/go` contents, CI workflows, `packs/stdlib/index.canonical.json`, or `madman/sqf`.
- Does **not** publish a release, tag, attestation, or npm package.

## 9. Open decisions

The SQF Project Owner documented issuance of the first publisher mandate for `sqf.stdlib/go@0.1.0` on `2027-01-02` at [sqf-stdlib-go-0.1.0-publisher-mandate-issuance.md](decisions/sqf-stdlib-go-0.1.0-publisher-mandate-issuance.md). The prior draft proposal at [sqf-stdlib-go-0.1.0-publisher-mandate.md](decisions/sqf-stdlib-go-0.1.0-publisher-mandate.md) remains preserved unchanged with its historical status **NOT ISSUED**. Merging or reviewing governance documents does **not** issue a mandate or authorize publication.

MIT licensing and attribution were recorded in Q04-RC.6. B-EXT-08 remains on HOLD pending independent verification of representative authority, release approval and attestation, an independent trust decision (`R07`), and verification of revocation (`R09`) and recovery (`R10`). No release or activation is authorized.

The copyright holder's statement of origin recorded in Q04-RC.6 is not an independent legal opinion or an attestation of a specific release. The transport channel and authority-verification mechanism for imported revocation status updates remain to be designed and implemented.
