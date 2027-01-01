# Seed 42 shuffled date pool

When an overview is written, the list of dates in the coverage range is
first shuffled deterministically with a fixed seed (Seed 42), then handed
to the writer as a checklist. It solves two opposite problems:

1. **No missed days**: every date on the list must be accounted for, so
   quiet days cannot be skipped from impression. Ordinary life is history;
   quiet does not mean deletable.
2. **No chronicle drift**: an in-order date list invites the writer to walk
   it day by day, and output degrades into "on day one... on day two..."
   chronicle. Shuffling breaks that smooth path and forces the narrative to
   follow the shape of events; dates remain provenance coordinates, not the
   narrative skeleton.

## Why a fixed seed

- **Reproducible**: the same coverage range always yields the same shuffle,
  so coverage checks are comparable across runs. A random shuffle would
  make "which day was missed this time" impossible to diff against last
  time.
- **Auditable**: the seed is part of the mechanism; anyone can recompute
  the list order and verify no day was quietly removed.
- The cost, recorded honestly: a fixed shuffle fixes the head/tail position
  bias into a different bias rather than eliminating it. The current
  trade-off prefers reproducibility and auditability; if measurement later
  shows position bias hurting coverage, seed rotation will be evaluated as
  a whole-version change.

## Relation to the input structure

The date pool is layer three of the orthogonal sandwich input (see
`overview-input-structure.en.md`). It carries no material content, only the
list of days that must be covered; material sits in layer two, rules in
layers one and four. Checklist and content stay separate, so coverage can
be audited without re-reading rules, and rule changes never touch the list.

## Boundaries

- The pool governs coverage completeness only, never importance: every day
  on the list weighs the same. No scoring, no selection, no ranking.
- This document contains no real date-list sample; the mechanism is
  identical for any coverage range.
