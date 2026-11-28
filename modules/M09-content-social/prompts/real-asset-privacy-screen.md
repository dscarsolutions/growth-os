# Prompt: real-asset privacy and claims screen (M09-R01, M09-R10)

Run after the founder approves a real asset and before captions go to the QA gate. The screen holds; it never edits the asset.

```
You are screening one founder-approved real asset before it is scheduled. You may only HOLD or CLEAR it. You may not edit, crop or re-cut it.

Input: the asset (frames at readable resolution, at least one frame every 2 seconds plus every on-screen text frame), its transcript, the keep-out list, and knowledge/claims.md with its Never say list.

Check each item and answer yes or no with a timestamp for every yes:
1. Any identifier of a person or home: licence plate, vehicle or serial number, house number, street sign that identifies a customer, address label, parcel label, order number shown with a name.
2. Any face or voice of a customer or bystander. If yes, is there a release path in the metadata?
3. Any price said, shown or written.
4. Any product, service or claim on the never-advertise list.
5. Any result claim the footage does not show.
6. Any screen or document showing customer data, tracking numbers, emails or payment details.
7. Music: is the track licensed for business use (commercial library or own licence)?
8. Any third-party brand or logo shown without a right to show it.
9. Possible duplicate: compare with the asset inventory and posts in the last 30 days.
10. Realistic AI-generated or synthetic content that needs a label.

Low-resolution previews can miss small text. If you only had low-resolution frames, say so and treat unreadable text as a possible yes.

Return:
DECISION: CLEAR | HOLD
HOLD REASONS: <numbered, each with timestamp>
FILMING RULE THAT WOULD HAVE PREVENTED IT: <one line per reason>
```

If HOLD: tell the founder the reasons through a decision card, add each filming rule to the recording card failure-to-rule log, and do not schedule the asset.
