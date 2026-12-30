# Core Quality Pack — candidate catalog

Status: Q02 input, **not published rules**. Identifiers and normative details below are candidates, not a machine-readable manifest. Policy adoption and parameter bindings are separate.

| Candidate identity | Criterion intent | Minimum evidence focus |
| --- | --- | --- |
| build.success | Designated build targets complete successfully in the specified environment | Expected target inventory, exact revision/configuration, actual run, result per target and required outputs |
| test.success | All independently prescribed required tests in scope pass | Expected tests/scenarios, actual outcomes, skips, missing cases, revision and environment |
| test.coverage.minimum | Defined coverage measure meets the adopted threshold for the specified scope | Coverage numerator/denominator or equivalent measure, scope, exclusions, tool versions and policy-bound threshold |
| test.coverage.non-degradation | Defined coverage measure does not worsen beyond the adopted tolerance relative to an authorized comparable baseline | Candidate and baseline measurements, approved baseline identity, comparable scope and conditions |

Build success is not inferred from an absent build tool. A passing subset of tests does not establish completeness. Coverage is not test effectiveness. Absolute coverage and non-degradation have different normative intent and identities.

Q02 must establish exact definitions, sufficient evidence for each outcome, expected applicability cases, independent fixtures and implementation compatibility before publication. Thresholds, scope, toolchain and mandatory enforcement are not approved here.
