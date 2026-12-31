# GS0.29 minimal frozen overview base (2026-12-05)

Public desensitized edition: `prompts/GS0.29-overview-system.desensitized.txt`.
Names are placeholders (`{{SELF_NAME}}` / `{{PARTNER_NAME}}`); configure them before use.
Daily and intimate experience is kept faithful in principle; no private samples or private rules are included.

## What this version is

GS0.29 is the minimal frozen system base for generating the continuity overview
from dated day-volumes. It is byte-identical to the earlier GS0.17 system text:
the "new" version number records a re-validation, not a rewrite. There is no
separate GS0.29 tail file in the production set, so none is invented here.

## Why minimal

In the project's own cross-version blind review (internal evaluation, not an
external benchmark), GS0.29 ranked first (80.13) and was the only variant to
achieve 3/3 runs covering all 30/30 recorded days with low chronicle drift
(mono 0.58 / 0.66). Later attempts to stack more negative prohibitions onto the
tail degraded output into day-by-day chronicle (see the version lineage doc).
The lesson kept in production: a short frozen base plus dated source material
beats a long rule list, especially on lighter models.

## When to use it

- Lighter / cheaper models, automated generation, prefix-cache-sensitive runs.
- As the control baseline when tuning: change one variable at a time from here.

For stronger models and hand-finished overviews, see the v20261220 two-file
edition. The tension between the two is documented, not resolved by fiat.
