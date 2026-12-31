# Overview prompt version lineage

How the continuity-overview prompt evolved, what each version changed, and why
older versions are kept. Internal evaluation only; no external benchmark is
claimed. Public prompt editions are desensitized (name placeholders, faithful-
in-principle daily/intimate handling, no private samples or local paths).

| Version | Date | Shape | What changed and why |
|---|---|---|---|
| Arm_A2.1 | 2026-11-30 | Single file, 9,384 B | Early frozen control. Intimate passages were rewritten restrainedly and paragraphs were pinned to 320-350 characters. Kept as historical control; the restrained rewrite flattened real action and reaction wording into generic euphemisms, so it is not the production choice. |
| H7-M1 | early Dec 2026 | Single file, 10,488 B | Intermediate frozen variant kept in-repo for comparison. Superseded by the GS line below. |
| GS0.29 | 2026-12-05 | Minimal system base, 1,947 B | Byte-identical to GS0.17; re-validated rather than rewritten. Ranked first in the internal cross-version blind review (80.13), only variant with 3/3 runs covering 30/30 days and low chronicle drift (mono 0.58 / 0.66). Production base for lighter models and automated runs. No separate tail file exists; none is invented. |
| v20261220 | 2026-12-20 | Two files: system 5,277 B + tail 3,141 B | Current full edition for stronger models. Two-line coverage header, four-step intellectual-exchange chain with two leak guards, technology capped at 8%, one-way clock, first-paragraph relationship anchor, 22,000-24,000 character golden length for 20-35 day windows. |

## Mechanisms that survived validation

- Orthogonal sandwich input: frozen system prefix + dated material + shuffled
  date pool + tail anchor. Prefix cache hit rate measured at 97.5%-99.2% in
  production; rules stay out of the recalled narrative.
- Deterministic shuffled date pool (fixed seed): forces day-by-day coverage
  checking without inviting in-order name-checking chronicle drift.
- In-memory stripping of day-volume segment tags before overview generation:
  measured -17.2% prompt tokens, disk originals untouched. Side effect:
  shorter input shortens default output by roughly 3,000-4,000 characters, so
  the length anchor in the tail has to hold the sweet spot.
- Single blank isolated writer, one pass: no long-context bias drafting, no
  mid-write rule injection. Overview-writing rules never enter the main
  system prompt.

## Dead ends already falsified (do not repeat)

1. Stacking negative prohibitions on the tail: 3/3 runs degraded into
   day-by-day chronicle on the lighter production model.
2. Long reasoning locks plus arithmetic length formulas: reasoning chains
   exploded; 2/3 runs stopped mid-sentence, one covering only 17/30 days.
3. Replacing paragraph-length anchors with sentence counts: output oscillated
   between early stopping and giant comma-less blocks.
4. Stacking length pressure while removing the paragraph-count brake: near
   the length ceiling the model entered a zero-comma compression mode.
5. Blind regex replacement of pronouns in source material: about 22.7% of
   hits were legitimate usage, including core letters; blind replacement
   destroys verbatim text and breaks prefix caching.
6. Post-hoc automatic retry gates: rejected on call-cost grounds by the
   operator; failures are handled by re-running deliberately, not by a gate.

## The open tension

GS0.29 (minimal) versus v20261220 (detailed) is a model-tier question, not a
settled ranking. Detailed rules help stronger models and hurt lighter ones
(rule overload, long reasoning, shrinkage, missed days). Production keeps
both: GS0.29 as the automated/lighter base and tuning control, v20261220 for
stronger-model and hand-finished overviews. When switching tiers, tune one
variable at a time from GS0.29; do not paste the full v20261220 rule set into
a lighter model.
