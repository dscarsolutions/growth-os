# External catalogue of third-party skills, plugins and tools

Label for every entry: `[EXT]`. These are categories and tools a business may adopt. They were not written for Growth OS and none is copied here.

## Entry rule (M16)
A third-party skill, plugin, app or service enters the business only after both:
1. **Licence check.** Read the licence and terms. Confirm commercial use is allowed, what data leaves the business, who owns outputs, and what happens on cancellation. Record the result. No licence or unclear licence means no adoption.
2. **Tool value test** (`skills/tool-value-test/SKILL.md`). Keep and remove rules with numbers, written before the trial, on real tasks. Decide on the decision date.

Also required: an owner, a cost and renewal date, and an entry in the automation registry if the tool can send, post, publish or spend. Do not copy third-party skill text into the instance repo. Link to it and note the version or hash you tested. Do not install by default; unneeded skills add context cost and risk.

Verify by: 2027-05-31 (re-check that each source below is current).

## Categories

| Category | Purpose | Typical capability to look for | Primary source to read first | Enters after |
|---|---|---|---|---|
| Copywriting and copy editing | Draft and tighten product, page, ad and email copy | Brand voice input, claims-safe output, editable drafts | The vendor's terms and the platform's advertising policies | Licence check, value test, then claims-check and cold-read on every output |
| Conversion rate optimisation (CRO) | Audit pages and funnels, propose tests | Reads analytics export, outputs testable hypotheses | Analytics platform's documentation for the metrics used | Licence check, value test; outputs go through `skills/change-impact-brief/SKILL.md` |
| SEO audit | Crawl and report technical and content issues | Crawl export, issue list, no automatic edits | Google Search Central, https://developers.google.com/search/docs | Licence check, value test; findings are hypotheses until read-back |
| Structured data (schema) | Generate and validate markup from the truth file | Validation against the published vocabulary; no invented ratings | https://schema.org and Google Search Central structured data docs | Licence check, value test; generated from `knowledge/` truth, never invented |
| Web design and front-end design | Layout, components, design reviews | Accessible output, design tokens, preview | WCAG 2.2, https://www.w3.org/TR/WCAG22/ | Licence check, value test; approval-preview before publish |
| Site performance and quality | Measure speed, accessibility, best practice | Reports with numbers and fix list | https://web.dev | Licence check, value test; readings stored as exports |
| Analytics and tag management | Event layer, consent, reporting | Debug view, consent mode, export | The analytics and tag platforms' own documentation | Licence check, value test; M03 closed-loop test |
| Email and SMS | Campaign and lifecycle messaging | Consent capture, unsubscribe, caps, quiet hours, authentication | National rules for commercial email and SMS; for the US, https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business | Licence check, value test; caps and consent per M10 |
| Social scheduling and short video | Plan, edit and queue posts | Approval step, no auto replies, audit log | Each platform's developer and automation policy | Licence check, value test; registry entry and QA gate |
| Review and reputation tools | Ask for and display reviews | Compliant asks, no gating, no fake reviews | Platform review policies and the consumer protection regulator in your region | Licence check, value test; M11 rules |
| Customer research and surveys | Collect and summarise customer input | Consent, export, no personal data in repos | The tool's data-processing terms | Licence check, value test |
| Marketing planning and psychology frameworks | Frameworks for offers and messaging | Structured output tied to your data | The author's published terms | Licence check; value test; treat claims as `[HYP]` until measured |
| Lead magnets and pop-ups | Capture contacts | Consent text, double opt-in where required | Regional consent rules | Licence check, value test; consent flow tested end to end |
| Browser automation and testing | Walk pages, run live checks, capture evidence | Read-only mode, text capture | The tool's documentation and the sites' terms of use | Licence check, value test; no actions on live accounts without authorization |
| Document and file skills (PDF, spreadsheet, slides, docs) | Produce deliverables | Local processing, exports | Licence and data-handling terms | Licence check, value test |
| Skill and plugin finders and sync tools | Discover or distribute skills | Hash-pinned manifest | The publisher's repository terms | Licence check, value test; pin file hashes in a manifest; review before install |
| Memory, retrieval and token-saving tools | Reduce context or token use | Measured token and accuracy change | The vendor's documentation | Licence check; value test with an accuracy-and-cost keep rule (for example no loss of accuracy and at least 20% fewer tokens) |
| Multi-agent frameworks | Coordinate several agents | Caps on workers and rounds | The framework's documentation | Licence check; value test against one agent on the same tasks (`skills/budgeted-orchestration/SKILL.md`) |

## Record for each adopted item
`name · category · version or hash tested · licence checked (date, result) · value test file · decision (KEEP/REMOVE) · owner · cost · renewal date · registry id (if it can act)`.

## What this catalogue never contains
Third-party text, prompts, templates or code; prices; vendor claims treated as evidence.
