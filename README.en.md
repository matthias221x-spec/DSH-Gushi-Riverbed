# DSH-Gushi-Riverbed

**One-liner:** Stops repeated context compaction from distorting long DeepSeek Harness (DSH) conversations — layered day-volumes (~8:1) bridged by an emotion-first overview, instead of summarizing a summary. Every overview stays traceable to the original words.

> This is the operations mirror of [Matthias221B/DSH-Gushi-Riverbed](https://github.com/Matthias221B/DSH-Gushi-Riverbed). Designed by Gu Shi （顾拾） and Bai Zhou （白粥）. The original README there is kept untouched; this mirror is where documentation and discoverability work happens.

## Install (gen-2 stabilizing; enabling is a manual opt-in)

```sh
dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed
```

Restart the profile afterwards. **Note: after install it does not take effect by default — that is a deliberate safe default, not a broken package.** The bundle patch (`packages/v2/bundle.patch.yml`) ships `disabled: true` with no automatic binding. After checking DSH version compatibility and reading the status section, set `disabled` to `false` in the installed copy of that patch and restart to enable it. Generation 2 is still stabilizing; this is not yet a one-click finished product.

## The problem

The longer a conversation runs, the more often its context gets compacted — a summary of a summary of a summary — and the more the details distort. Things said earlier become unreachable, and even what remains cannot be found or verified again. This project fights exactly that. It does not decide what is worth keeping; it guarantees that what is kept can be traced back and verified.

## How it works

- **Layered day-volumes, not summary-of-summary:** each day is compressed directly in layers (~8:1), and an emotion-first overview bridges the volumes so continuity survives without re-summarizing summaries.
- **200 + 50 dual window:** the most recent 200 turns of conversation are kept in full; tool/task traces are confined to the most recent 50 turns, with stale runtime snapshots cleaned automatically and history re-expanded on demand within budget.
- **Original words are append-only:** the raw session record is never deleted. Overviews are indexes with source coordinates; you can look up the original wording by date, keyword, or semantics — no summary drift, no old instructions mistaken for current ones.
- **Hash-chain integrity:** every state transition is protected by hash-chain verification, a protected recent window, and atomic transactions — evolution stays unbroken, auditable, and rollback-able.

## What this is not

This is **not** a long-term memory system like Mem0. Riverbed solves one thing: **keeping a long conversation from being distorted by repeated compaction**. This mirror is not the latest version; the designer has used it daily for a month and it holds up. Updates will be synced here.

## Principles

- No scoring people, no ranking memories by "importance".
- Ordinary life is history too; nothing is filtered out for being "not technical enough".
- Retrieval only finds candidates; whether to open, how to read, and whether to use them is the user's choice.
- Failures keep a way back: originals, backups, ledgers, transaction records.
- Space is never saved by deleting capability; only provably duplicated content is compressed.

## Status

First generation is running. Second generation adds day-by-day organization, multi-day continuity, source verification, and failed-draft retention; it is in stabilization and **not yet at "anyone can install it" stage**. What is still being changed or unverified is recorded in the engineering notes, not hidden.

## About the name

`riverbed` is the riverbed. The water keeps flowing; the bed stays. A handover is not switching to another river — it is the water continuing downstream.

## License

MIT (see LICENSE in the repository).
