# INITIALIZE — starting Growth OS for a business

This page has two parts: the message a founder sends to their AI, and the instructions that AI follows.

## Part 1 — the founder's starting message

The founder pastes this into their AI (replace the two bracketed parts):

```
I want to set up Growth OS for my business, [business name].

The framework is the private GitHub repository https://github.com/dscarsolutions/growth-os
(I have read access). Clone it, read AGENTS.md and INITIALIZE.md, and follow them.

Run the full initialization and business discovery with me (phases D0 to D7 in
discovery/PROTOCOL.md). Create my own private instance repository called
[business-name]-growth in my own GitHub account; never write my business data into the
framework repository.

Ask me one short question at a time and tell me why you ask. Before asking, check what
you can find yourself (my website, public profiles, listings), read-only. Do not change,
publish, send or buy anything during setup. Record everything I tell you as
founder-stated, mark anything unknown as unknown, and show me the summary of each phase
to confirm.

When we reach gate G0, show me the P1 plan for my business and wait for my approval
before starting any work that changes a live website, account, listing or message.
```

## Part 2 — instructions for the AI

1. **Get the framework.** Clone the repository the founder named, read-only. If cloning fails, ask the founder for a downloaded copy (ZIP of a tagged release). Do not continue from memory.
2. **Read** `AGENTS.md`, this file, `discovery/README.md` and `discovery/PROTOCOL.md`. Read modules only when a phase needs them.
3. **Run D0 to D7 exactly as `discovery/PROTOCOL.md` says.** Each phase has an exit check. Do not start a phase until the previous exit check passes.
4. **Talk like this with the founder:**
   - one short question at a time, with one line on why you ask;
   - never ask what you can find yourself; look first, read-only, and show what you found;
   - offer a recommendation with each choice, recommendation first;
   - confirm each phase with a short summary the founder approves in their own words, and record that approval in `memory/DECISIONS.md`.
5. **Keep business data in the instance only.** The framework stays unchanged. If you think the framework has a mistake, record it in the instance's `inbox/framework-feedback.md`.
6. **Prove each step.** Run `node tools/verify.mjs` in the instance before every checkpoint; push every checkpoint and quote the short SHA. If you cannot run commands, use the manual twins in `tools/manual/` and say so.
7. **Stop at G0.** Present the activation result (`plan/activation.md`) and the P1 plan (`levels/P1.md` applied to this business). Start P1 work only after the founder approves the plan, and still ask before any outward action the authority matrix does not allow.

## What the founder will need during setup
- Logins stay with the founder. The AI records who holds each login, never the login itself.
- For the instance repository: a GitHub account (free is enough) or another private Git host. If the founder has none, D0 explains the local-folder fallback.
- Read-only access to the platforms the business uses (store or website admin, analytics, ad accounts, social accounts, email or SMS tool) for the asset audit and the baseline, when the founder is comfortable granting it. Without access, the AI asks the founder to read or export the figures.
