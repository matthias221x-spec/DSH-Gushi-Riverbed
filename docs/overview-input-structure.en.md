# Overview input structure: the orthogonal sandwich

When an overview is generated, the input is not one blended block of rules
plus history. It is four orthogonal layers: the rule layers and the material
layer never rewrite each other, and each can be frozen or replaced on its
own. This public edition is desensitized: name placeholders, daily and
intimate material covered only by the principle "never sanitized, never
genericized", no real samples, no local paths.

```mermaid
flowchart TB
    A["1. Frozen prefix (system)<br/>writing rules, frozen verbatim<br/>prefix cache hit 97.5%-99.2% (production-measured)"]
    B["2. Material zone<br/>day-volume material, read-only<br/>rules stay out of material, material never edits rules"]
    C["3. Shuffled date pool<br/>date list shuffled with a fixed seed<br/>day-by-day coverage check, no missed days, no in-order name-checking"]
    D["4. Tail anchor<br/>length and closing anchors next to the generation point<br/>anchors only, no stacked prohibitions"]
    E["Post-processing<br/>coverage and format checks<br/>injection hard cap: 36,000 characters / 24,000 tokens"]
    A --> B --> C --> D --> E
```

## Why layered this way

- **Frozen prefix**: rules stay byte-identical so prefix caching hits. Any
  rule edit voids the cache, so rules evolve as whole frozen versions (see
  the version lineage doc), never as per-run improvisation.
- **Material orthogonal to rules**: material says what happened; rules say
  how to write. Separated, a new rule version needs no material change, and
  added material needs no rule re-review.
- **Shuffled date pool**: the date list is shuffled with a fixed seed and
  handed to the writer as a coverage checklist. It prevents missed days
  while breaking the pull toward in-order, day-by-day chronicle drift.
  See `shuffled-date-pool.en.md`.
- **Tail anchor**: length and closing requirements sit at the end of the
  input, next to the generation point, as anchors only. Stacking negative
  prohibitions on the tail is a falsified dead end: it drags output back
  into day-by-day chronicle.
- **Post-processing and hard cap**: coverage and format are checked after
  generation. The overview injected into the next generation is hard-capped
  at 36,000 characters / 24,000 tokens; overflow trims the overview itself,
  never the underlying material.

## Boundaries

- This structure only organizes overview-generation input. It involves no
  importance scoring or selection: which days enter the material zone is
  decided by coverage range, not by judged importance.
- The cache hit range is measured in production, not an external benchmark
  promise; re-measure after changing model or host.
