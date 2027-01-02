# Quality Packs architecture (Q01)

Status: bootstrap design, not an executable specification. Date: 2026-12-30.

## 1. Sources of authority

- SQF Quality Rule Model v0.2.0: identity/revision, applicability, criterion, evidence requirements, assessment and policy boundaries.
- SQF Extensibility Model v0.2.0: EXT-P01–11, EXT-D01–208, EXT-I01–24 (especially EXT-D61–100, D161–180, D201–208).
- SQF CLI baseline: [madman/sqf at 98f70504](https://github.com/madman/sqf/commit/98f70504eda46e6356e74ad6ef1ad32a517e57ccaa37350415b3c6f1f6f2cdbf).
- E-08 demonstrated an autonomous, restricted Discovery marker SDK and validation of recorded verification message pairs; it did not establish generic live provider execution or qualification in the CLI. Treat these as implementation boundaries, not permission to define a parallel contract.

The upstream models own normative semantics. The upstream public versioned contracts, when supported, own the machine-readable formats. This repository must not copy/fork schemas as an independent authority or assume the implementation supports the entire conceptual model. When the necessary extension point is unavailable, record a capability gap and coordinate upstream.

## 2. Separation of responsibilities

| Concept | Role |
| --- | --- |
| Rule revision | Normative intent, applicability, criterion, parameter definitions, necessary evidence |
| Policy revision | Authorized selection, versions, bindings, evaluation/conformance obligations |
| Provider | Collects observations or performs verification using a declared method |
| Adapter | Translates external evidence while preserving source, scope, limitations and provenance |
| Pack | Logical composition of knowledge and capabilities, with explicit dependencies |
| Package | Physical distributable artifact; not synonymous with a pack |
| SQF | Resolves authority and context, evaluates evidence, assessment and control coverage; does not accept a provider's exit code as a product verdict |

One rule can have alternative verification methods; one provider can supply evidence for independently assessed rules. A pack need not contain executable code. Rules and policy proposals are kept separate from providers, and policy adoption is external to this repository's release mechanism.

## 3. Proposed layout

```
packs/<pack>/
  README.md
  rules/       # when supported: actual versioned definitions
  policies/    # optional, separately versioned proposals
providers/<provider>/
adapters/<adapter>/
tests/
  contract/
  behavior/
  negative/
  integration/
docs/
```

Only populated directories are created in Q01. Do not use placeholder executable manifests. This layout is a repository convention, not a required SQF package layout.

Logical initial pack families: core, go, architecture, openapi, backend. Security controls may be grouped or composed without creating duplicate rule identities. Product-specific GoShort rules should live in a product-owned pack, not in the general catalog. Pack folders do not imply inheritance or policy precedence.

## 4. Identity and releases

Use stable canonical namespace paths. The earlier bootstrap placeholder `sqf-project/<pack>` is a **historical proposal only** and is **not** an alias for the actual standard-library identity `sqf.stdlib/go@0.1.0` (capability `sqf.stdlib/go/go-mod@0.1.0`, marker `sqf.stdlib/go-mod`). Third-party publishers keep decentralized domain-rooted canonical paths (for example, `example.org/<pack>`) under the same rules, with no general requirement to hold a GitHub account or register with SQF. Confirm authority binding and exact naming against the upstream contract before publishing. A GitHub URL alone is not proof of namespace authority. See [publisher-authority.md](publisher-authority.md) for the proposed namespace governance rules.

Rule identities, rule revisions, provider revisions and pack revisions evolve independently. A change to the normative intent may require a new rule identity; a change to the tool is not by itself a new rule. Published revisions are immutable; withdrawn and deprecated revisions remain traceable. Pin exact revisions, toolchain versions, artifact digests and transitive dependencies at resolution. Do not silently resolve to latest. Distinguish runtime, semantic contract and normative compatibility.

Release procedure (future, gated): reviewed normative definitions and independent test oracles; validated public schemas and dependencies; contract/behavior/negative tests; integration against the actual supported SQF revision; manifest, exact artifact digests, versioned test report and release notes; authorized publication. Publication does not grant trust, qualification, execution rights or policy adoption. No release is implied by merging a draft.

## 5. Discovery, trust and execution

A discovered marker is an observation, not proof of complete coverage, applicability or successful build. Zero Configuration requires an authorized factory bootstrap, not a hidden product-local SQF configuration or implicitly trusted extension. Default to declarative capabilities; use programmatic capabilities only where necessary and through the same public contract. Official extensions have no privileged bypass.

Separate declared capabilities from actual capability and execution status. Execute only within authorized scope, permissions and bounded resources. No implicit network, secrets, writes or arbitrary shell access. Preserve actual source revision, run/attempt, tools, environment, coverage, evidence integrity and limitations. Avoid mutation of product source; when required use a controlled temporary copy and record effects.

A confirmed counterexample may establish Fail even if coverage remains incomplete. Pass requires sufficient evidence for the full effective criterion. A tool error, lost evidence, missing provider or unknown applicability must remain distinguishable from product nonconformity. Not Applicable is an applicability status, not an Assessment outcome. Do not turn absence of findings into Pass.

## 6. Q01 acceptance boundary

Q01 establishes source control, a documentation structure, candidate catalog, contributor and test strategy. It does not implement or qualify an extension, introduce a new rule DSL, approve any normative threshold, configure a CI gate, publish a package or change SQF core. Q02 begins with upstream contract compatibility and a small rule draft set; unsupported execution capabilities are explicit blockers to integration, not grounds for inventing an alternate runtime.
