# Public-presence freeze runbook (template)

Instance location: `knowledge/freeze-runbook.md`. Fill the surface table at P1. The freeze switch skill is `../../skills/freeze-switch/SKILL.md` (framework path).

## When to freeze
- The founder says stop, freeze, hold or equivalent.
- A public change appears that nobody can account for.
- A customer, platform or regulator reports something wrong on a public surface.
- An automation behaves outside its registry row.

## What a freeze means
No agent may modify, delete, publish, post, send, reprice, edit schema, change a listing or ad, or "correct" anything public. Pending "publish" and "claim it" answers are held until the founder re-confirms after the audit. Read-only actions are allowed. Pause instead of delete.

## Surface table (fill at P1)
| Surface | URL or place | Who holds the login | How to pause without deleting | Change history source | Automations touching it (AUTO ids) |
|---|---|---|---|---|---|
| Website / store | | | maintenance page or unpublish a single page; never delete | platform change log / repo history | |
| Marketplace listings | | | set inventory to 0 or deactivate listing | | |
| Business profiles | | | | | |
| Social accounts | | | stop scheduler | | |
| Ads | | | pause campaigns | | |
| Email / SMS automations | | | pause flows | | |
| Auto-replies | | | switch off | | |

## Steps
1. **Announce.** Write a DEC row (type `rule`, scope "all public surfaces", expires `-`) quoting the founder, and set every `on` automation row that can publish, send or spend to `paused` in `knowledge/automation-registry.md`.
2. **Stop.** Pause every item in the surface table that is live or scheduled. Record each action and the time.
3. **Preserve evidence.** Before touching anything else, capture: full-page captures of each affected surface, export of change histories, the approval trail log, the registry, and the relevant message logs. Store under `evidence/artefacts/freeze-<id>/`. Add an EV row.
4. **Read-only audit.** Compare each public surface with the truth file, claims register and approval trail. List every difference: what, where, since when, who or what changed it, approval row (or none).
5. **Report.** One page to the founder: what was found, what is wrong, what is proposed. No fixes yet.
6. **Fix or lift.** Only on the founder's recorded word. Fixes follow the normal publish approval. Lift with a new DEC row; mark the freeze row `withdrawn`; reconcile the registry.
7. **Review.** What allowed the unexplained change? Add a rule, a test or a registry row.

## Freeze test (run once at setup, D6)
| Check | Result |
|---|---|
| Every surface in the table has a named pause method | |
| Every `on` automation can be paused (list tried) | |
| Evidence folder created and contains captures | |
| Time from "freeze" to all paused (target under 15 minutes) | |
Record as an EV row, evidence type `export` or `screenshot`.
