# Track Q — Quality Rule Library

Status: proposed execution roadmap. Q01 is repository bootstrap. Later stages require their own evidence and review.

| Stage | Deliverable | Acceptance focus |
| --- | --- | --- |
| Q01 | Repository bootstrap | Documented boundaries, layout, candidate catalog, governance and roadmap |
| Q02 | Core Quality Pack | Draft normative definitions; contract compatibility; positive/negative/incomplete cases; no unapproved policy |
| Q03 | Go Quality Pack | Discovery facts, Go formatting/static analysis/race/module checks, tool adapters |
| Q04 | Architecture Quality Pack | Dependency constraints with explicit scope and validated graph extraction |
| Q05 | OpenAPI Quality Pack | Contract validation, compatibility and generated-code consistency |
| Q06 | Backend & Resilience Quality Pack | Health, dependency failure, lifecycle and fault-injection scenarios |
| Q07 | GoShort product-owned pack | Product-specific rule definitions and independently specified tests; kept separate from standard packs |
| Q08 | GoShort integration | Pinned product/core/pack revisions, genuine evidence, observed gaps and independent assessment |
| Q09 | Reuse | Repeat selected shared rules unchanged on a second product; record limits |
| Q10 | First stable release | Compatibility, reproducibility, rights/license, artifacts, independent review, explicit publication authorization |

## Q02 minimum vertical slice

1. Pin the effective upstream contract versions; distinguish implemented, prototype-only and unavailable capabilities.
2. Review the [candidate catalog](../packs/core/README.md). Agree criterion, applicability, required evidence and independent identity before writing machine-readable artifacts.
3. Start with build success, required-test success and minimum coverage; add non-degradation as a separate rule once baseline comparability is established.
4. Define evidence fixture cases: success, proven failure, absent/invalid/mismatched evidence, unknown applicability and justified non-applicability; include applicable rule with no available provider.
5. Verify draft rule definitions and mapping against the upstream model. Implement only supported extension interfaces; otherwise deliver specification and test fixtures with explicit integration gaps.
6. Record test environment, tool versions, exact revisions and limitations. A fixture replay verifies only the represented workflow, not the product.
7. Review before Q03; do not authorize adoption or release as a side effect.

The repository uses the [MIT License](../LICENSE).

## Governance and decision status (Q04-RC.7)

- **Proposed governance rules:** [Publisher Authority & Namespace Binding](publisher-authority.md) proposes rules for the `sqf.stdlib` namespace, applying `Q04-RC.2.1` (no mandatory core trust-expiry timer; optional Quality Policy freshness limits; scoped revocation and dependent-use review while preserving history).
- **Licensing and `B-EXT-08 HOLD`:** MIT licensing and attribution were recorded in Q04-RC.6. B-EXT-08 remains on HOLD pending an explicit publisher mandate, verification of release provenance and artifact bindings, an independent trust decision, and verification of revocation and recovery. No release or activation is authorized.

Open maintainer decisions include actual public schema/SDK availability for Rule Source and Verification, canonical namespace authority binding, revocation delivery and verification, release channel, and signing policy. No invented compatibility claim is permitted.
