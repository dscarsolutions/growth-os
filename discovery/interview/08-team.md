# Interview 08: Team

**Purpose.** Record who works in and around the business, who decides what, who holds which login (never the login itself), and how the founder wants to work with the AI. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home files.** `knowledge/discovery/08-team.md`; login holders and backup admins are copied as rows into `knowledge/systems-map.md` in D2 (one home per fact: TEA-04 lives in the systems map after D2; this file keeps a pointer).

## Find first (read-only)
Read the About and Team pages; read social bios and the map profile's listed owners; read the platform user-lists the founder shows you in D2 (names and roles only). Say: "The site names [people]. Is that the whole team?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| TEA-01 | People and roles: founder, staff, contractors, freelancers, agencies | Who does what and who may be affected | `08-team.md` | Partly |
| TEA-02 | Hours available for growth work, by person | Plans must fit real hours | `08-team.md` | No |
| TEA-03 | Decision rights: who decides prices, content, spend, hires | Approvals follow decision rights | `08-team.md` | No |
| TEA-04 | Who holds each key login, and who is the backup admin (roles, not credentials) | Access risk and continuity | `systems-map.md` (after D2) | Partly (user lists) |
| TEA-05 | Outsourced work and external access: designer, photographer, bookkeeper, agency | External people with access are a risk | `08-team.md` | Partly |
| TEA-06 | Hiring or outsourcing plans | Capacity plans | `08-team.md` | No |
| TEA-07 | Working preferences: timezone, quiet hours, preferred channel for decisions, how often to hear from the AI | Founder communication rules and quiet-hours rule | `08-team.md` | No |
| TEA-08 | Who may approve public content and spend besides the founder | The approval step must have a named person | `08-team.md` | No |
| TEA-09 | What the founder does not want to do | What to automate or hand off first | `08-team.md` | No |
| TEA-10 | Existing AI use: tools, who uses them, what for | Avoids double work and finds automations | `08-team.md` | Partly (D2) |

## Questions

**Q1.** Ask: "Who works in the business, or helps from outside: staff, contractors, freelancers, an agency?"
*Why:* "I need to know who's involved and who might be affected by changes." Fields: TEA-01. Solo founder: record "founder only", `not applicable` for TEA-05 to TEA-06 if confirmed.

**Q2.** Ask: "How many hours a week could each person give to growth work?"
*Why:* "Plans have to fit real hours." Fields: TEA-02. Skip the founder if OPR-12 and CON-06 already answered; confirm.

**Q3.** Ask: "Who decides prices, what gets posted, and how much is spent?"
*Why:* "Approvals will follow the person who really decides." Fields: TEA-03.

**Q4.** Ask: "For your key accounts (domain, website or store, email, social, ads, payments), who holds the main login, and who could take over if that person is away? Just names or roles, never passwords."
*Why:* "If one person owns everything and is unavailable, the business is stuck. I will never ask for or store a password." Fields: TEA-04. Follow-up: "Is any of it under a personal account or a former employee's?" Record in the D2 audit; add to the backlog.

**Q5.** Ask: "Does anyone outside, like a designer, photographer, bookkeeper or agency, have access to your accounts? What can they do?"
*Why:* "Outside access should be limited and written down." Fields: TEA-05.

**Q6.** Ask: "Are you planning to hire or outsource anything in the next six months?"
*Why:* "It changes what capacity we can plan for." Fields: TEA-06.

**Q7.** Ask: "What time zone are you in, and when shouldn't I ask you for decisions? How would you like to receive decisions: short cards, a message, a weekly list?"
*Why:* "I'll keep to your hours and write them in as a rule." Fields: TEA-07. Record timezone and quiet hours exactly (the D6 quiet-hours rule row uses them).

**Q8.** Ask: "Can anyone besides you approve public posts or spending?"
*Why:* "So approvals don't wait when you're busy, and so I know whose word counts." Fields: TEA-08. If yes: the person must be named and listed in the D6 authority rows.

**Q9.** Ask: "What do you least want to do in the business?"
*Why:* "That's what I'll try to take off your plate first, safely." Fields: TEA-09.

**Q10.** Ask: "Do you already use AI tools for the business? Which ones, for what, and who runs them?"
*Why:* "Anything that runs by itself goes in a register, and I don't want to duplicate work." Fields: TEA-10. Follow-up: "Has an AI ever sent or posted something for you? Is anything scheduled?" Add anything found to the D2 reconciliation.

## Adaptive rules
- Solo founder: Q1, Q3, Q8 take one line each; most others are quick.
- Never ask for credentials, personal addresses or private details of employees.
- If TEA-08 names someone with no authority from the founder, record the founder's answer as is and confirm in D6.

## Read-back
> Here is what I have recorded about your team and how you want to work. Correct anything wrong.
> - People and roles: [TEA-01]. Hours for growth: [TEA-02]. Decisions: [TEA-03]; other approvers: [TEA-08].
> - Who holds key logins and backups (roles only): [TEA-04]. Outside access: [TEA-05].
> - Hiring plans: [TEA-06]. What you least want to do: [TEA-09]. AI already in use: [TEA-10].
> - Your timezone and quiet hours: [TEA-07].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA; append the quiet-hours `rule` row (Statement: timezone and quiet hours exactly as stated; Expires `standing`).
