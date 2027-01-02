# Contributing to SQF Quality Packs

The project uses the [MIT License](LICENSE). External code contributions remain deferred pending a separate maintainer decision. Do not submit third-party materials without appropriate rights. Package releases require explicit approval.

## Propose a rule

Include:
- Stable proposed identity, revision, name, description, rationale and source/requirement references.
- Explicit applicability domain and evaluation target.
- Criterion and parameter definitions (not policy-bound values); unit and measurement conditions where relevant.
- Evidence claims, required coverage, provenance, freshness and limitations.
- At least one independent positive and negative oracle, plus insufficient-evidence and applicability cases.
- Revision change record and compatibility impact for existing rules.

Use Draft until normative review and authorized publication. Do not embed Enabled, Blocking or waiver lists in a rule. Mark all examples and hypothetical numbers as such.

## Propose a provider or adapter

Identify the public extension contract and supported capabilities. Document dependencies, tool versions, real permissions, execution limits and failure modes. Preserve original observations and traceable sources; do not relabel an execution failure as a product failure or silently discard evidence. No arbitrary shell fallback or implicit permission escalation.

## Review and testing

Follow [the testing strategy](tests/README.md). Keep independent expected outcomes separate from the implementation under review. Use reviewable changelogs and auditable commits; maintainer approval of a PR does not automatically publish a normative revision or adopt a policy.

Do not commit credentials, production data, generated evidence containing sensitive information, or third-party assets without verified rights. Prefer small synthetic fixtures and references by digest.
