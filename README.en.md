# DSH-Gushi-Riverbed

**One-liner:** Long-conversation context handover for LLM agents — when a chat outgrows its context window, hand over to the next generation without amnesia, with every summary traceable back to the original words.

> This is the operations mirror of [Matthias221B/DSH-Gushi-Riverbed](https://github.com/Matthias221B/DSH-Gushi-Riverbed). Designed by Gu Shi （顾拾） and Bai Zhou （白粥）. The original README there is kept untouched; this mirror is where documentation and discoverability work happens.

## Install in 30 seconds (gen-2 stabilizing)

```sh
dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed
```

Restart the profile afterwards. Honest status: the root manifest declares `dsh.bundle`, but the bundle patch ships `disabled: true` with no automatic binding — a deliberate safe default while generation 2 stabilizes. This is not yet a one-click finished product; read the status section and check DSH version compatibility before enabling.

## The problem

A long conversation keeps growing. The host can only see a bounded window; at the limit it compacts — older history is squeezed out to make room. Two things then happen: things said earlier become unreachable, and even what remains cannot be found again. This project fights exactly those two failures. It does not decide what is worth keeping; it guarantees that what is kept can be traced back and verified.

## How it works

- **Generational handover, not truncation:** as context nears the limit, a whole-generation overview is generated from a day-by-day memory ledger, each part carrying date-stamped provenance, then the window rolls over smoothly.
- **200 + 50 dual window:** the most recent 200 turns of conversation are kept in full; tool/task traces are confined to the most recent 50 turns, with stale runtime snapshots cleaned automatically and history re-expanded on demand within budget.
- **Original words are append-only:** the raw session record is never deleted. Overviews are indexes with source coordinates; you can look up the original wording by date, keyword, or semantics — no summary drift, no old instructions mistaken for current ones.
- **Hash-chain integrity:** every handover and state transition is protected by hash-chain verification, a protected recent window, and atomic transactions — cross-generation evolution stays unbroken, auditable, and rollback-able.

## What this is not

This is **not** a long-term memory system like Mem0. Riverbed solves one thing: **generational handover**. Instead of DSH context compression (which collapses information), it rolls over at roughly 680k tokens with a provenance-carrying whole-generation overview, so a long conversation continues without amnesia. This mirror is not the latest version; the designer has used it daily for a month and it holds up. Updates will be synced here.

## Principles

- No scoring people, no ranking memories by "importance".
- Ordinary life is history too; nothing is filtered out for being "not technical enough".
- Retrieval only finds candidates; whether to open, how to read, and whether to use them is the user's choice.
- Failures keep a way back: originals, backups, ledgers, transaction records.
- Space is never saved by deleting capability; only provably duplicated content is compressed.

## Status

First generation is running (handover boundaries, tool protection, provenance, recovery). Second generation adds day-by-day organization, multi-day continuity, source verification, and failed-draft retention; it is in stabilization and **not yet at "anyone can install it" stage**. What is still being changed or unverified is recorded in the engineering notes, not hidden.

## About the name

`riverbed` is the riverbed. The water keeps flowing; the bed stays. A handover is not switching to another river — it is the water continuing downstream.

## License

MIT (see LICENSE in the repository).
