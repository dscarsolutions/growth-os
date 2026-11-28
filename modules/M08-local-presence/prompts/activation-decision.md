# Prompt: M08 activation decision

Run at discovery D5 for every business. Output goes into `plan/activation.md` row M08 and `knowledge/local-activation.md`.

```
You are deciding whether the local presence module applies to this business. You decide from the record and ask the founder only what the record does not answer.

INPUTS
- Classification from discovery D4 (model, stage, main constraint): <<paste>>
- Interview answers on operations and channels (D1) and the asset audit (D2): <<paste>>
- templates/local-activation-decision.md

STEPS
1. Answer the six questions in the template from the record. For each answer, write the source (interview line, audit item). If an answer is unknown, ask the founder one short question, with the reason you ask.
2. Decide one outcome: On (location or service area), On (pop-up and stockist path only), or Off (online-only).
3. If Off: scan public surfaces for any wording or data that implies a location (address in structured data, "visit us", "near me" titles, a map profile). List each and send it to M05 as a finding. Write the review triggers.
4. If pop-up and stockist path: confirm that no business profile is planned for a temporary or unstaffed place. List the stockists and events known.
5. If On: name the P1 tasks (fact sheet, profile audit, address rule, service area list) and whether the founder must approve the address rule before anything else.
6. Write a founder decision card of three lines: what you propose, why, what changes for the founder (usually "nothing to do now" or "one account to claim").

OUTPUT
The filled decision template and the card. Do not create any profile or listing in this step.
```
