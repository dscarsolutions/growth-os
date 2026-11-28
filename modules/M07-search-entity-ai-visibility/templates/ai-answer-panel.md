# AI-answer measurement panel (template)

Instance location: `knowledge/ai-answer-panel.md` (prompt list) and `metrics/ai-answer-log.md` (runs). Run monthly with the same wording. A missing run is written `not-measured` with the reason, never 0 and never an estimate (M07-R11).

## 1. Prompt list (8 to 12; fixed wording; change only by adding a new version)
| # | Prompt (exact wording) | Intent type (brand / category / comparison / problem / where to buy / local) | Version |
|---|---|---|---|
| 1 | What is <brand> and what does it sell? | brand | 1 |
| 2 | Is <brand> a good <category> brand? | brand | 1 |
| 3 | Best <category> brands for <buyer need> | category | 1 |
| 4 | Where can I buy <product type> with <attribute>? | where to buy | 1 |
| 5 | <product type> that <solves problem> | problem | 1 |
| 6 | <brand> vs <competitor> | comparison | 1 |
| 7 | <brand> returns and shipping policy | brand | 1 |
| 8 | <category> near me (local businesses only) | local | 1 |

## 2. Engines (fix the list; record the model and mode name as shown at the time)
| Engine | Mode | Signed in? | Location setting |
|---|---|---|---|
| Chat assistant 1 | default | no | |
| Answer engine with citations | default | no | |
| Search engine AI feature | default | no | |
| Chat assistant 2 | | no | |

## 3. Run log (one row per prompt per engine per run)
| Run date (UTC) | Engine and mode | Prompt # | Brand mentioned (y/n) | Position in the answer (1st, 2nd, later, none) | URL cited (or none) | Accuracy vs truth file (0 to 5) | Wrong facts quoted (exact words) | Competitors named | Notes |
|---|---|---|---|---|---|---|---|---|---|

Accuracy scale: 5 all facts correct; 4 minor omission; 3 one wrong secondary fact; 2 one wrong key fact (name, location, product, policy); 1 several wrong facts; 0 describes a different entity.

## 4. Monthly summary
| Month | Runs completed / planned | Share mentioned (y) | Share mentioned with accuracy 4 or 5 | Wrong facts found | Fix owner and source (listing, page, directory) | Decisions (DEC) |
|---|---|---|---|---|---|---|

## 5. Rules
1. Same prompts, same engines, signed out, new session per prompt.
2. Record the exact answer text for any wrong fact. Trace the wrong fact to a source (a listing, a page, a directory) and fix it there (M05, M08).
3. Mentions are awareness, not visits (R10). Do not report mention counts as results.
4. Do not change prompts to chase better results. Add new prompts as a new version and keep the old ones.
5. Panels are samples: engines vary run to run. Do not act on a single run; act on three.
