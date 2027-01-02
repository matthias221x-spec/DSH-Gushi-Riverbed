# Daybook parameters

The daybook is the overview's material layer: the native log, split by
calendar day and excerpted into volumes. The parameters below are the
production specification. This public edition is desensitized: name
placeholders, no real samples, no local paths.

| Parameter | Specification | Why |
| :--- | :--- | :--- |
| Split granularity | One volume per calendar day, named `<YYYY-MM-DD>.md` | The date is the overview's provenance coordinate; when the split unit matches the coordinate unit, coverage can be checked day by day |
| Input scope | That day's verbatim words from both parties only; tool calls, reasoning traces, and system/task records are excluded | A daybook records what the two parties said, not what the system did; mixing in non-verbatim material lets a derived summary masquerade as history |
| First-line declaration | A fixed statement that the volume is a derived excerpt, not verbatim speech | Derived text that enters context without a boundary declaration gets mistaken for word-for-word quotes or standing instructions |
| Compression ratio | 8:1 effective-body baseline, set dynamically from that day's verbatim character count; only body text and its punctuation count — declarations, headings, evidence coordinates, and layout whitespace do not | A fixed length makes quiet days pad and busy days amputate events; excluding coordinates and whitespace prevents padding the count with stacked labels |
| Evidence coordinates | Temporary short codes 〔Sxxxx〕, 2-5 per paragraph, cited at paragraph end; a single standalone event with one anchor may cite just one; the program maps them bidirectionally back to native log positions | Emitting native sequence numbers directly invites miscounts, hallucination, and cross-request mix-ups; capping at 2-5 per paragraph forces multi-event paragraphs to split and blocks lazy citation dumps of dozens of numbers |
| Person and address | Fixed viewpoint: second-person "you" for the subject, a configurable name placeholder for the other party; ambiguous pronouns (he/she/user/it, etc.) are banned in narration | Repeated compression easily swaps subject and object and drifts pronouns; explicit subjects and banned ambiguous pronouns cut misattribution off at the source |
| Protected boundary | The daybook cutoff must be strictly less than "completed turns − 200"; violations raise `V2_PROTECTED_200_TURN_BOUNDARY` | The most recent 200 turns are preserved verbatim by the native conversation; daybook intrusion would double-occupy the window with derived summary plus original words for the same period and create register conflicts |

## Notes

- **8:1 is a baseline, not a quota**: actual length follows the facts
  and coverage quality, with slight deviation from the reference range
  allowed. Never repeat, invent, or delete a documented standalone
  experience to hit a number; when material is genuinely thin, do not
  force expansion.
- **Coordinates are temporary codes**: 〔Sxxxx〕 is valid only within a
  single writing request; after writing, the program maps it back to
  native positions to verify authenticity. It is not a global numbering
  and is not comparable across volumes. When daybook material enters
  the overview input, coordinates are stripped in memory (see the
  in-memory label stripping doc) while the files on disk keep them.
- **Automated checks do not cover fidelity**: scripts can verify the
  first-line declaration, coordinate validity, banned pronouns, the 8:1
  range, and the 200-turn boundary, but they cannot catch
  misattribution, lost modality, or missed events. Human day-by-day
  read-through is not optional.
- Tiered archiving (fresh-zone and archive-block thresholds) is a
  separate parameter set, documented separately; this table covers
  single-day volume production only.
