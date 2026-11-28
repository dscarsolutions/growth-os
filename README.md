# Growth OS

**A complete, AI-run operating system for growing a business, written so that any capable AI can set it up and run it with the founder.**

Growth OS is plain Markdown plus a few optional, dependency-free scripts. It works for an online store, a local service, a B2B company, a creator or a mix, whether the business is starting from zero or already running. It does not require any particular website platform, ad network, CRM or AI tool.

## What it does for a founder

1. **Sets itself up by talking with you.** Your AI interviews you one short question at a time, checks what already exists (website, accounts, listings, tools), takes first measurements, and decides which parts of Growth OS your business needs. You never fill in a questionnaire.
2. **Runs growth work in three levels.** P1 builds the foundations (measurement that actually closes the loop, truthful claims, working contact and order paths, safe automation). P2 runs the growth engine (content, search, reviews, retention, partners, experiments). P3 adds advanced mechanisms only once the basics hold for 8 weeks.
3. **Proves what it did.** Nothing counts as done without evidence. A skipped test counts as a failure. A marketing change without a written plan and a measurement window is recorded as "unmeasured", not progress. Nothing is published, sent or paid for without your approval, unless you allowed it in advance.
4. **Learns from your business.** Every rule says where it comes from. Rules proven elsewhere are re-checked in your business; untested ideas run only as experiments; your own results are recorded beside the original evidence.

## Where the knowledge comes from

Most rules come from the measured record of a real small business (described here only as "the source business, a local mobile service business, 2026"): what worked, what was measured to fail, and how it kept AI work honest. Every rule carries one label:

| Label | Meaning |
|---|---|
| `[D-PROVEN]` | Measured, attributable result in the source business |
| `[D-OBSERVED]` | Seen in the source business; small sample or not attributable |
| `[D-IMPLEMENTED]` | Built and used in the source business; no outcome measured |
| `[D-REJECTED]` | Tried and dropped in the source business, with the reason |
| `[EXT]` | Outside practice (platform docs, regulators, standards), with its source and a re-check date |
| `[HYP]` | Untested idea: run it only as a measured experiment |
| `[LOCAL-…]` | Your own business's result, added by your AI |

Full meaning and promotion rules: [`provenance/README.md`](provenance/README.md). Every rule and its reasoning: [`provenance/WHY.md`](provenance/WHY.md).

## How to start

Give your AI the starting message in [`INITIALIZE.md`](INITIALIZE.md). It does the rest, from creating your own private instance repository to the first walk test (gate G0).

You need:
- An AI assistant that can read files and, ideally, run commands and use Git (for example Claude Code, ChatGPT with code tools, or similar). Without command access, every script has a manual checklist twin.
- Read access to this repository.
- About an hour for the first conversation, spread over several sittings if you like.

## What is inside

| Folder | Contents |
|---|---|
| `discovery/` | The setup protocol D0–D7, interview modules, classification, asset audit, baseline, module activation |
| `core/` | Templates, procedures and knowledge files copied into your instance |
| `modules/` | 18 modules: the complete method, rules, procedures, templates, prompts, examples, done criteria |
| `skills/`, `agents/`, `prompts/` | Reusable AI skills, agent roles and verbatim prompts |
| `reference-implementations/` | 14 stack-neutral specifications, each with a working, tested example |
| `adapters/` | Optional notes for common platforms |
| `verification/`, `levels/` | The verification system and the objective G0/P1/P2/P3 gates |
| `tools/` | Optional scripts: `verify`, privacy guard, ledger lint, stale report, walk test, framework check |

## Checks this repository passes

```
node --test "**/*.test.mjs"                  # all reference-implementation and tool tests; 0 skipped allowed
node tools/framework-check.mjs               # every module complete, every rule labelled, links resolve
node tools/privacy-guard.mjs .               # no secrets, personal data or identifiers
```

Known limits of this version: [`KNOWN-ISSUES.md`](KNOWN-ISSUES.md).

License: private, all rights reserved (see `LICENSE`). Version: see `VERSION` and `CHANGELOG.md`.
