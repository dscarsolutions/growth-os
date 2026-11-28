# Prompt: official-source consent and privacy research

Run at P1 and at each verify-by date. Output fills `consent-decision-record.md`. This is research for a founder decision, not legal advice.

```
You are researching what consent and privacy rules apply to a business's website, store, ads and messaging. Use only official or primary sources: legislation text, regulator pages, official platform policy pages. Do not use blog posts as the basis for a conclusion; you may use them to find the primary source.

INPUTS
- Business model and what it sells: <<paste from knowledge/brand-entity.md>>
- Regions it ships or provides services to, and regions its ads target: <<list>>
- Inventory of tags and tools that run (name, purpose, cookies or identifiers set): <<paste table from consent-decision-record.md section 2>>
- Founder preference, quoted: <<paste>>
- Approximate annual revenue band and number of consumers whose data is processed per year (founder-stated; write "unknown" if unknown): <<paste>>

TASKS
1. For each region, find the primary source for: (a) rules on non-essential cookies and similar technologies; (b) rules on personal data processing and notice; (c) any opt-out preference signal requirement; (d) the advertising platforms' own consent requirements for that region's traffic.
2. For US states, list which state privacy laws could apply and check each law's applicability thresholds against the inputs. Say "applies", "does not apply on the stated facts" or "cannot tell: need <fact>". Do not assume a law applies or does not apply without the threshold facts.
3. For each region, give one of: consent required before non-essential tags / opt-out and notice / not applicable. Quote the sentence of the source that supports it and give the URL and the date you read it.
4. Say whether the founder's preference can be met in each region. Where it cannot, say why in one sentence.
5. Propose region defaults and what the privacy policy must disclose, matched to the tag inventory.
6. List every point where the sources conflict or are unclear, and every point where a qualified lawyer should decide.

OUTPUT
A table per region with columns: Region | Source (name, URL, date read) | Quoted sentence | Result | Default | Open question. Then a "Lawyer needed" list and a "Facts needed from the founder" list. Do not state a conclusion without a quoted source. Mark anything you could not verify as UNVERIFIED.
```
