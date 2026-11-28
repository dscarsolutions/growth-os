# Evidence-gated states

Every task, change and project stage moves through these states. **A state may be set only when its required evidence is recorded in `evidence/EVIDENCE.md`.** `tools/verify.mjs` enforces this.

| State | Required evidence type | What the artefact must show |
|---|---|---|
| `proposed` | `brief` | A written task brief or change brief (`changes/CHG-*/BRIEF.md`) |
| `built` | `commit`, `draft-id` or `file` | The change exists: short commit SHA, platform draft ID, or file path |
| `tested` | `test-report` | Test run output saved **after** the build, with counts: passed, failed = 0, skipped = 0, todo = 0 (or each skip listed with a reason and an approval `DEC` row) |
| `reviewed` | `review` | Review record from a different model or a fresh context: verdict, findings, what was checked. Reviewer ≠ author |
| `approved` | `approval` | The founder's words quoted, and the exact version approved (SHA, draft ID or content hash). Any later edit needs a new approval |
| `published` | `live-check` | The live URL or post fetched after release: timestamp, content hash or key text, and a match against the approved version |
| `measured` | `read-back` | `changes/CHG-*/READBACK.md` written after the window closed, using the metric source named in the brief |
| `outcome-accepted` | `acceptance` | A `DEC` row in which the founder accepts the outcome |

Supporting evidence types: `export` (platform export or API output; preferred), `screenshot` (weakest; only when no export exists, and labelled as such).

## Words that never mean "done"
| Said | Is actually |
|---|---|
| "Saved" | Saved = committed **and pushed**, quoting the short SHA |
| "Scheduled" | Not published until a live check passes |
| "Sent to the agent / the tool" | Not done until the result is verified |
| "Tests pass" | Not tested until the report shows 0 failed **and 0 skipped** |
| "Results came from our change" | Not measured until the window closes and the read-back exists |
| "Approved" (by anyone but the founder, or for an earlier version) | Not approved |

## Why `[D-OBSERVED]`
In the source business, status files repeatedly said "verified" or "working" for items that had never been checked end to end, and a memory-less AI asked to recover status from the record scored 0 of 4 on its first walk test because newer work had not been folded in. Tying each state to a specific evidence type is the fix.
