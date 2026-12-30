# Test strategy

Future test suites are separated by purpose:

| Suite | What it establishes |
| --- | --- |
| Contract | Documents and messages satisfy a pinned public contract; reject invalid, unknown-critical or conflicting inputs |
| Behavior | Correct actual capability behavior over independently specified positive and negative cases |
| Negative | Missing/mismatched/stale evidence, incomplete coverage, provider absence, unknown applicability, refused permissions and version incompatibility are not hidden |
| Integration | End-to-end behavior on an exact SQF version and exact product revision; no implicit claims from standalone fixtures |

Test each rule with appropriate Pass, Fail and Inconclusive examples and appropriate applicability states. Keep execution errors distinct from conformance. Verify that an empty or partial evidence set cannot prove full conformity. Confirm that a counterexample and incomplete remaining coverage can coexist.

Each test report records fixture revision, independent expected outcome, actual result, tools/environment, scope, exact digests and limitations. Contract compliance, functional correctness, qualification and authorized use are separate.

No executable tests exist at Q01; no test count or certification is claimed. Add suites alongside the first actual definitions.
