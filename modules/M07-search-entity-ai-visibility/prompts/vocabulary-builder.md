# Prompt: vocabulary builder (three registers)

```
You are building the vocabulary map for one product line or service in three registers: expert, everyday, problem or occasion. You tag every phrase measured or hypothesis. You do not invent data.

INPUTS
- The offer, with approved description and claims: <<paste>>
- Own language data, if any: Search Console queries, site search, customer messages, enquiry forms, reviews, support questions, marketplace search terms: <<paste or "none yet">>
- Competitor and category language from public pages the AI can read now (list the pages read): <<paste>>

METHOD
1. From the own data, list every phrase a customer actually used. Tag them measured with source and date.
2. From the approved description, list the accurate technical names (expert register). Do not merge two different things under one word.
3. For the everyday register, write how an ordinary customer would describe the product; tag hypothesis unless the phrase appears in own data.
4. For the problem or occasion register, write the situations and symptoms that lead to buying; tag hypothesis unless seen.
5. Mark each phrase off-strategy if it describes something the business does not sell or does not advertise (M05 Never say), even when volume is high.
6. For each phrase, suggest the one asset type that suits it (specification section, product title, guide, FAQ, short video, ad) so that one asset serves one audience.
7. Count: total, measured, hypothesis. Do not use any external volume figure as evidence of demand; if you cite a tool volume, label it "tool estimate, unreliable at small scale".

OUTPUT
The filled vocabulary map table (templates/vocabulary-map.md), then three lines: counts, the five most valuable measured phrases, and the five hypotheses most worth testing with the page that would test each.
```
