# Example — the retitle that lost a term

*Example from the source business (sanitised).* Source business: a local mobile service business, 2026.

## What happened
The business changed the title of one service page as part of a batch of website changes. Each change in the batch had a written reason, an expected effect labelled as an estimate and a measurement window; windows had not yet closed at the time of the audit.

After the retitle, the page's impressions doubled, but its average position for one search term it had previously ranked for worsened. The retitle had removed that term from the title. The business restored the term; a later measurement date was set. Whether the term removal caused the loss was not proven: other changes were also live in the same period.

## What worked in the method
- Each change had a stated reason and an expected effect before it shipped.
- The business watched the metric after the change and noticed the position loss.

## What did not work
- Several changes were live on the same site at the same time, so causes could not be separated.
- No list of the page's existing queries existed before the retitle.
- A statement that impressions had grown after the changes was written before any window closed, and a new analytics property had been added in the same period.

## What the framework adds
- M04-R08: before retitling, list the queries the page already gets and keep them (this rule is `[HYP]`: the source business's observation was not proven).
- M04-R03: one change per asset per window, and refusal of overlapping windows.
- M04-R04: no before-and-after claim until the read-back is written.
- M04-R06: a guard with a noise floor and a cause checklist that looks at own changes first.
