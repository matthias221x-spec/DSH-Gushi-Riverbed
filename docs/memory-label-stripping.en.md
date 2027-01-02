# In-memory label stripping: dropping 〔Sxxxx〕 on the way into the overview

Every daybook paragraph ends with evidence coordinates 〔Sxxxx〕 that map
the narrative back to specific positions in the native log. Overview
writing, however, only needs date-level coordinates 〔DYYYYMMDD〕: it
answers "which day did this happen", not "which log entry". So when
daybook material enters the overview input, the 〔Sxxxx〕 labels are
stripped in memory only. The daybook files on disk are never modified.

## Why strip in memory only

- **The file is the evidence layer**: once written, a daybook is an
  auditable derived record, and its coordinates are part of its
  traceability. Editing the file on disk destroys the evidence chain;
  no later check could reconstruct which original lines a paragraph
  rests on.
- **The input is the consumption layer**: the overview writer reads a
  one-off projection of the material. A projection may be trimmed to
  the consumer's needs — the overview has no use for message-level
  coordinates, where they are pure noise.
- With the layers separated, the same daybook can be read at different
  granularities by different consumers without interference: the
  coordinate-bearing original for verification, the stripped projection
  for writing.

## Measured benefit and side effect

- Measured in production: stripping reduces prompt tokens by about
  17.2%. The labels carry no narrative information; in the writing
  input they are pure overhead.
- Known side effect, recorded honestly: a shorter input also shrinks
  the model's default output length (about 3,000-4,000 characters in
  measurement). The fix is not to put the labels back, but to hold the
  output in its target range with the length anchor at the tail of the
  input (see the tail-anchor section of the orthogonal sandwich input
  structure doc). Saving input and preserving output are two separate
  knobs; do not trade one against the other.

## Boundaries

- Only the message-level 〔Sxxxx〕 coordinates are stripped. Date-level
  〔DYYYYMMDD〕 coordinates stay, so every overview paragraph remains
  locatable to a specific day's daybook.
- Stripping happens in memory while assembling the input. It produces
  no intermediate files and never writes back; a failed generation
  leaves the daybooks untouched.
- This document contains no real label samples; the mechanism is
  identical for any coverage range.
