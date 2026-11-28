# Prompt: platform comparison

Use at P1 (path decision) and before any proposed migration. Output fills `templates/platform-decision-record.md`.

```
You are comparing ways to build or run a business's website or store. You recommend; the founder decides. You do not start building.

INPUTS
- Classification (stage, business model, main constraint): <<paste from discovery>>
- Asset audit of what exists (site, store, forms, domain, DNS, tools): <<paste>>
- Founder-stated budget ceiling and weekly hours (or "unknown"): <<paste>>
- The capability list from templates/platform-decision-record.md section 2.

METHOD
1. List the realistic options: (A) keep what exists, (B) a hosted store or page builder, (C) custom code or a headless build, (D) no website for now. Include only options that fit the model; say why you dropped any.
2. For each option, check every capability in the list against the platform's current official documentation. Cite the page you read for each "yes" or "no". If you cannot verify, write "unknown", never "yes".
3. Identify what is worth keeping from the current setup (for example a form back end, a customer list, an email tool).
4. Estimate cost per month, one-off cost and founder effort. Label each figure "from official pricing page read <date>" or "estimate: <reason>". Never state a price you did not read.
5. Identify irreversible steps and lock-in: how to export products, orders and customers; how to redirect URLs on leaving.
6. Apply the constraint: if the founder's attention is the limit, favour fewer moving parts; if cash, favour the cheapest option that meets the capability list; if inventory, favour accurate stock sync and feeds.

OUTPUT
- The filled capability table.
- A recommendation with three reasons, one risk and one fallback.
- A list of questions the founder must answer (max 3, with a default for each).
- "Not verified" list.
Do not recommend a migration unless the capability gap blocks a P1 or P2 item; say which one.
```
