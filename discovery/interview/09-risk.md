# Interview 09: Risk

**Purpose.** Find what must never be said, sent or done, what has gone wrong before, and how much the AI may do alone. These answers become the never-say list, the authority matrix (D6), spend limits and the freeze switch. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home files.** `knowledge/discovery/09-risk.md`; never-say terms (RSK-03) also go as bullets in `knowledge/claims.md` under `## Never say` (one term or phrase per bullet); comfort levels (RSK-12, RSK-13) become D6 ledger rows.

## Find first (read-only)
Read the public review and complaint pages for the business name; check public lists of regulator actions only for the business's trade if relevant; read your own record: old claims and posts on the site and profiles (the legacy-content risk: pinned and top posts made before any rules carry the biggest claim risk); check the sent and posted history the founder lets you see. Say: "I noticed [claim] on the site. Do you still want to stand behind it?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| RSK-01 | Past incidents: lockouts, chargebacks, complaints, legal letters, bad reviews | Learn what already went wrong | `09-risk.md` | Partly (reviews) |
| RSK-02 | Reputation sensitivities: topics or customers to handle with care | Tone and escalation | `09-risk.md` | No |
| RSK-03 | Never-say list: words, claims, comparisons never to be used | Hard constraint for every draft | `claims.md` (`## Never say`) | Partly (legacy content) |
| RSK-04 | What must never be automated | Authority matrix input | `09-risk.md` | No |
| RSK-05 | Irreversible actions: sending, publishing, deleting, spending, repricing | Safety gate list | `09-risk.md` | No |
| RSK-06 | The founder's biggest fear for the business | Sets priorities | `09-risk.md` | No |
| RSK-07 | Compliance exposures: advertising claims, product safety, labelling, children's data, health claims, licences | Official-source checks (M05) | `09-risk.md` | Partly |
| RSK-08 | Account security today: two-step sign-in, shared logins, personal versus business accounts | Access risk | `09-risk.md` | Partly (D2) |
| RSK-09 | Continuity: what happens if the founder is out for a week | Backup admin and handover | `09-risk.md` | No |
| RSK-10 | Prior AI incidents: anything an AI posted, sent, changed or promised wrongly | Learn from them; registry input | `09-risk.md` | No |
| RSK-11 | Dependencies: single supplier, single platform, single person | Business continuity | `09-risk.md` | No |
| RSK-12 | Spend the AI may commit alone, if any | Becomes a spend-limit rule | `09-risk.md` | No |
| RSK-13 | What may go out without approval (replies, posts, messages) | Becomes authority rows | `09-risk.md` | No |

## Questions

**Q1.** Ask: "Has anything gone badly wrong before: an account blocked, a chargeback, a legal letter, a very bad review, an error that went public?"
*Why:* "I want to avoid repeating it." Fields: RSK-01. Follow-up: "What was the cause and what did you change?"

**Q2.** Ask: "Are there topics, customers or situations that need extra care in how we reply?"
*Why:* "Some matters need your personal touch." Fields: RSK-02.

**Q3.** Ask: "Which words or claims must never appear in anything we publish or send? For example 'best', 'cheapest', 'guaranteed', health claims, competitor names, a place you don't serve."
*Why:* "I'll block them in every draft. Unproven claims wait until there is evidence." Fields: RSK-03. Add each as a bullet to `## Never say`; also add each claim from OFR-13 with no evidence. Apparel prompts: "Anything about 'sustainable', 'organic', 'ethical', 'made in [country]' without paperwork? Size claims such as 'fits everyone'?"

**Q4.** Ask: "What should never be done by a machine without you seeing it first?"
*Why:* "It sets the lines I won't cross." Fields: RSK-04. Prompts: "Customer replies? Refunds? Prices? Posts? Messages to people who never contacted you?"

**Q5.** Ask: "Which actions can't be undone: sending an email, publishing a post, deleting a product, spending money, changing a price?"
*Why:* "Those get an approval step each." Fields: RSK-05.

**Q6.** Ask: "What worries you most about the business right now?"
*Why:* "It tells me what to protect first." Fields: RSK-06.

**Q7.** Ask: "Are there any rules that apply to what you sell or say: labelling, product safety, advertising rules, children's data, health or environmental claims?"
*Why:* "I'll check official sources before we write anything in those areas." Fields: RSK-07. Skip if CON-07 answered fully; confirm.

**Q8.** Ask: "Do your accounts use two-step sign-in? Do you share logins, or use a personal account for the business anywhere?"
*Why:* "Shared and personal logins are the usual way accounts get lost or locked." Fields: RSK-08. Never ask for the logins themselves.

**Q9.** Ask: "If you were away for a week, who could keep orders or jobs moving and who could reach your accounts?"
*Why:* "We write down a handover so a week away doesn't stop the business." Fields: RSK-09.

**Q10.** Ask: "Has an AI tool ever sent, posted or changed something for you that was wrong or that you didn't expect? Is anything scheduled in an AI tool right now?"
*Why:* "Forgotten scheduled tasks can keep sending long after anyone remembers them." Fields: RSK-10. Feed the D2 reconciliation list with every tool named.

**Q11.** Ask: "Is there anything the business depends on a single supplier, platform or person for?"
*Why:* "That's where a single failure stops sales." Fields: RSK-11.

**Q12.** Ask: "Could I ever spend money on your behalf, for example on a small ad test or a tool, without asking? If so, up to how much?"
*Why:* "The safe default is nothing without approval, and I'll record exactly what you choose." Fields: RSK-12. Recommend: nothing alone.

**Q13.** Ask: "Which of these can go out without you checking: replies to common questions, order confirmations, social posts, review requests?"
*Why:* "I'll suggest a default for each, and you decide." Fields: RSK-13. Recommend: transactional messages automatic from approved templates; everything else approval first.

## Adaptive rules
- Record RSK-12 and RSK-13 as the founder's stated preference now; D6 turns them into ledger rows after a line-by-line pass.
- If the founder names no never-say terms, record `unknown`, owner founder, and suggest the defaults to start: unproven superlatives, unverified credentials, fake scarcity or ratings. Do not record them as founder-stated.
- Regulated fields: add a backlog row for an official-source check, with a fix-by date.
- Any dangerous finding (a past legal letter, unauthorised sending): follow rule 11 in `PROTOCOL.md`.

## Read-back
> Here is what I have recorded about risk and limits. Correct anything wrong.
> - What went wrong before: [RSK-01]. Care topics: [RSK-02]. Biggest worry: [RSK-06].
> - Never say: [RSK-03]. Never automate: [RSK-04]. Can't be undone: [RSK-05].
> - Rules that apply to you: [RSK-07]. Account security: [RSK-08]. Continuity: [RSK-09]. Dependencies: [RSK-11].
> - Past AI incidents: [RSK-10]. Spend I may commit alone: [RSK-12]. May go out without approval: [RSK-13].
> - Still unknown: [list].
> Is that right? (We will turn the last two lines into firm rules in step D6.)

On confirmation: `decision` row quoting the founder and naming the SHA.
