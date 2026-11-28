# Provenance: every rule says where it comes from

Every rule, recommendation and claim in Growth OS carries exactly one label, written next to the rule.

| Label | Meaning | How the AI must treat it |
|---|---|---|
| `[D-PROVEN]` | Built in the source business and produced a measured, attributable result from a primary source | Strong default; still re-check in this business |
| `[D-OBSERVED]` | Seen in the source business, but not attributable, small sample or not independently verified | Reasoned default; measure in this business before scaling |
| `[D-IMPLEMENTED]` | Built and used in the source business; no outcome evidence | The mechanism works technically; its effect is unknown; measure it |
| `[D-REJECTED]` | Tried or considered in the source business and dropped; the reason is given | Anti-pattern. Do not repeat unless the reason does not apply here, and record why in the ledger |
| `[EXT]` | Outside practice not tested in the source business (platform documentation, regulator rule, established standard). Cites its primary source and a "verify by" date | Check that the source is current before relying on it |
| `[HYP]` | Unverified hypothesis, including plans never run and experiments without results | Use only as an experiment with a change brief (M04) |
| `[LOCAL-PROVEN]`, `[LOCAL-OBSERVED]`, `[LOCAL-REJECTED]` | Added by the business that runs this instance, from its own evidence ledger | This business's own evidence |

"The source business" is a local mobile service business whose measured record (2026) Growth OS was built from. It is described only that way. Its counts appear as anonymised aggregates.

## Rules for labels
- A label applies to one rule, not to a file. A module mixes labels.
- `D-` rules carry a short evidence statement. `[EXT]` rules carry a source and a verify-by date. `[HYP]` rules carry a "test it" line.
- **Promotion path:** `[HYP]` or `[EXT]` → experiment with a change brief → read-back → `[LOCAL-PROVEN]`, `[LOCAL-OBSERVED]` or `[LOCAL-REJECTED]`, recorded in the instance's evidence ledger and its `knowledge/local-evidence.md`.
- **History is never overwritten.** The original label stays visible beside the local result. A `D-` label is fixed history and is never upgraded or downgraded by an instance.
- When local evidence contradicts a `D-` rule, the local result governs that business, and the AI sends the result to the framework maintainer as framework feedback.

## Files
- [`WHY.md`](WHY.md) — every rule ID with its module, title, label, reasoning and evidence, generated from the modules by `node tools/build-why.mjs`. Do not edit it by hand.
