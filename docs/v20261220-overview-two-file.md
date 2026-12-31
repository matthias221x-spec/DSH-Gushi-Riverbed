# v20261220 two-file overview edition (2026-12-20)

Public desensitized editions:
- `prompts/v20261220-overview-system.desensitized.txt` (system part)
- `prompts/v20261220-overview-tail.desensitized.txt` (tail anchor)

Names are placeholders (`{{SELF_NAME}}` / `{{PARTNER_NAME}}`). Daily and
intimate experience is kept faithful in principle; no private samples, private
rules, local paths, or account details are included.

## What changed versus GS0.29

The two-file edition is the current full edition for stronger models and
hand-finished overviews. It strengthens: the two-line coverage header, the
four-step chain for intellectual exchanges (context, rebuttal, loosening,
landing), technology capped at 8% of the body, the one-way clock inside and
across paragraphs, the first-paragraph relationship anchor, and the
22,000-24,000 character golden length for 20-35 day windows.

## Input shape (orthogonal sandwich)

Frozen system prefix (stable, cache-friendly) + dated day-volume material +
shuffled date pool + short tail anchor. Rules live in the prefix and tail;
history lives in the middle, so instructions are less likely to leak into the
recalled narrative. Production measurements and failure modes are documented
in the version lineage doc.

## When to use it

- Stronger models, external generation of a high-quality overview.
- Not by default on lighter models: rule overload there triggers long
  reasoning chains, shrinkage, and missed days. Start from GS0.29 instead and
  tune one variable at a time. This tension is real and documented, not
  resolved by fiat.
