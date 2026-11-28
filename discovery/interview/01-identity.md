# Interview 01: Identity

**Purpose.** Fix who the business is in public: name, legal form, place, handles, contact points and story. Every later check (listings, schema, claims, consent) compares against this record. Rules for recording are in `discovery/PROTOCOL.md` section 1.

**Home file.** `knowledge/brand-entity.md`. Public phone, email and domain also go into `.growth-os/privacy-allow.txt`.

## Find first (read-only)
Before asking: search the exact business name in a web search and in the major social platforms; open the website footer and contact page; check the map profile; check the public company register for the business name; fetch the domain's public registration record if available; look at the web archive for the domain. Show the founder what you found. Mark name collisions (another business with the same or a near name in the same field).

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| IDN-01 | Public trading name | Names every file, listing and claim; must match everywhere | `knowledge/brand-entity.md` | Yes (site, profiles) |
| IDN-02 | Legal name, entity type, place of registration | Contracts, invoices, compliance and listings need the exact legal form | `knowledge/brand-entity.md` | Partly (public register) |
| IDN-03 | One-line description in the founder's words | The base of titles, bios and profiles; the AI must not invent it | `knowledge/brand-entity.md` | Partly (site text) |
| IDN-04 | Founder role and weekly hours on the business | Sets how much the AI can ask and what must be automated | `knowledge/brand-entity.md` | No |
| IDN-05 | Start date and status (planned, soft launch, trading) and first sale date | Decides the stage (from zero or not) | `knowledge/brand-entity.md` | Partly (archive, first review or order) |
| IDN-06 | Location, ship-from point, service area or markets served | Decides local presence (M08) and consent and tax regions | `knowledge/brand-entity.md` | Partly (site, map profile) |
| IDN-07 | Domains and social handles | One list of what is official; used for `sameAs` and the audit | `knowledge/brand-entity.md` | Yes |
| IDN-08 | Public contact details to publish (phone, email, address, hours) | Wrong contact data spreads through directories; also feeds the privacy allow-list | `knowledge/brand-entity.md` | Partly |
| IDN-09 | Origin story, as true and as the founder is happy to publish | Content and about pages need approved facts, not invented ones | `knowledge/brand-entity.md` | Partly (about page) |
| IDN-10 | Name collisions and trademark checks done | A name shared with another business costs search visibility and risks disputes | `knowledge/brand-entity.md` | Yes (search) |
| IDN-11 | Brand words: three words the founder wants the brand known for | Seeds voice and positioning | `knowledge/brand-entity.md` | No |
| IDN-12 | Existing brand assets (logo, colours, fonts, photos, product shots) and where they are | Avoids rebuilding what exists; shows what the founder owns | `knowledge/brand-entity.md` | Partly (site) |
| IDN-13 | How the business makes money, in the founder's words | Input to the model classification in D4 | `knowledge/brand-entity.md` | No |

## Questions

**Q1.** Ask: "What is the business called, exactly as customers see it?"
*Why:* "I'll use this spelling everywhere, and check it matches your profiles." Fields: IDN-01. Skip if found and unambiguous: ask "I found [name] on [site]. Is that the exact name?"

**Q2.** Ask: "Is the business a registered company, a sole proprietorship, or not registered yet? What is the legal name?"
*Why:* "Invoices, contracts and some listings need the legal name, which can differ from the trading name." Fields: IDN-02. Follow-up: "Where is it registered?" If unsure: `unknown`, owner founder, fix-by date. Skip the legal name if the register result matched and the founder confirms.

**Q3.** Ask: "How would you describe the business in one sentence, the way you'd say it to a friend?"
*Why:* "I'll keep your words as the base for bios and titles instead of inventing wording." Fields: IDN-03. Follow-up if vague: "Who is it for, and what do they get?"

**Q4.** Ask: "What do you do in the business yourself, and about how many hours a week can you give it?"
*Why:* "That tells me how much I should ask you for and how much needs to run without you." Fields: IDN-04.

**Q5.** Ask: "When did the business start, or when do you plan to launch? Have you had a first paying customer?"
*Why:* "This decides whether we start by building foundations or by checking what exists." Fields: IDN-05. From zero: record the planned launch date as `planned`. Existing: ask for the date of the first sale if an export can show it.

**Q6.** Ask: "Where are you based, and where do your customers come from? For example, which cities, regions or countries?"
*Why:* "Place decides local listings, privacy and consent rules, tax and shipping." Fields: IDN-06.
- *Branch e-commerce and apparel:* "Where do orders ship from, and which countries do you ship to?" "Do you sell in person anywhere, such as markets or pop-ups?"
- *Branch local service or service-area:* "Do customers come to you, or do you go to them? What is the farthest you will travel? Is there a place you do not advertise but still serve for an extra charge?"
- *Branch B2B, professional, SaaS, creator:* "Which markets or time zones do you serve?"

**Q7.** Ask: "Which website addresses and social accounts belong to the business?" (Show what you found first.)
*Why:* "I need one official list, so I can check every profile against it." Fields: IDN-07. Follow-up: "Are any of these personal accounts used for the business?" (record as a backlog row for D2). Skip if all found and confirmed.

**Q8.** Ask: "Which phone number, email and address do you want customers to see publicly? Which hours?"
*Why:* "Old or wrong contact details copy themselves across directories. I'll also add these to a list so my privacy check doesn't block them." Fields: IDN-08. Never record a personal number the founder does not want public. Add confirmed items to `.growth-os/privacy-allow.txt`.

**Q9.** Ask: "How did the business start? Tell me the true version in two or three sentences, and say which parts you're happy to publish."
*Why:* "Stories get invented easily. I'll only use what you approve." Fields: IDN-09. Mark unapproved parts `private` in the statement.

**Q10.** (AI-led, no question unless a collision is found.) Show the search findings. If there is a collision ask: "I found another business called [X] in [field]. Did you know about it, and have you checked trademarks?"
*Why:* "A shared name makes it hard for customers and search engines to find you." Fields: IDN-10.

**Q11.** Ask: "Which three words would you like people to use about the brand?"
*Why:* "They set the voice for everything I draft." Fields: IDN-11.

**Q12.** Ask: "Do you already have a logo, brand colours, fonts and product or work photos? Where are they stored?"
*Why:* "I will reuse what exists and note what is missing." Fields: IDN-12. Skip the colour and font parts if found on the site and confirmed.

**Q13.** Ask: "In plain words, how does the business make money? Who pays, for what, and how often?"
*Why:* "This helps me work out which kind of business this is, so I use the right playbook." Fields: IDN-13. Do not classify aloud yet (D4).

## Adaptive rules
- Existing business with a website: Q1, Q3, Q7, Q8 are usually confirmations of found facts, 20 seconds each.
- From zero with no website: record "no website yet" as `not applicable`/`planned`; Q7 asks about handles already reserved.
- Do not ask for Q2 details if the founder says the registration is in progress; record `unknown`, owner founder, fix-by date.

## Read-back (the founder confirms)
> Here is how I have recorded who you are. Please correct anything wrong.
> - Name: [IDN-01]. Legal: [IDN-02].
> - In your words: "[IDN-03]".
> - You: [IDN-04]. Started or launching: [IDN-05].
> - Based in / serving: [IDN-06].
> - Official sites and accounts: [IDN-07]. Public contact: [IDN-08].
> - Brand words: [IDN-11]. How you make money: [IDN-13].
> - Still unknown: [list with owner and date].
> Is that right?

On "yes" (or corrections applied and re-read): append a `decision` row quoting the founder, naming the commit SHA; update `.growth-os/privacy-allow.txt`.
