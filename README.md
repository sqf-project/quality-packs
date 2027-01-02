# SQF Quality Packs

Reusable engineering quality rules and verification capabilities for [Software Quality Factory (SQF)](https://github.com/madman/sqf).

**Status: Q03.1 Go discovery marker pilot.** No published or executable quality pack, activated policy, or product conformity claim is provided yet.

## Purpose

SQF separates the quality criterion from the way evidence is collected and the decision made from that evidence. This repository will develop reusable domain knowledge for that process: versioned rules, discovery and verification capabilities, evidence adapters, optional policy proposals and their tests. The SQF core remains the authority for the common contracts and their semantics.

## Repository layout

| Location | Purpose |
| --- | --- |
| [packs/](packs/README.md) | Logical pack compositions and independently versioned rule definitions |
| [providers/](providers/README.md) | Discovery and verification provider implementations |
| [adapters/](adapters/README.md) | Evidence format adapters |
| [tests/](tests/README.md) | Contract, behavioral, negative and integration tests |
| [docs/architecture.md](docs/architecture.md) | Boundaries, identity, compatibility, release and trust model |
| [docs/publisher-authority.md](docs/publisher-authority.md) | Proposed `sqf.stdlib` namespace governance rules and candidate scope |
| [docs/roadmap.md](docs/roadmap.md) | Track Q milestones and acceptance criteria |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution and review requirements |

The first target is a small universal Core Quality Pack, followed by a Go pack and independent verification on [GoShort](https://github.com/madman/goshort). Product-specific requirements remain outside the shared standard library.

Installation does not authorize a policy or execution. A missing provider does not establish conformity. Rules, policies, evidence and assessments have separate roles.

## Getting started

Start with the [architecture](docs/architecture.md) and [Q02 candidate catalog](packs/core/README.md). There is currently no install command, supported package artifact or CI enforcement workflow.

## Licensing

SQF project materials in this repository are licensed under the [MIT License](LICENSE). When distributing `packs/go` separately, include its [MIT notice](LICENSES/sqf.stdlib-go-0.1.0.txt). External tools and dependencies retain their own licenses. Publishing a package or activating a policy requires separate approval.
