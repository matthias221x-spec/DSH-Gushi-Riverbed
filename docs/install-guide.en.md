# Install guide (dry-run first, enabling is manual opt-in)

Generation 2 is still stabilizing. Install is three steps, and one of them
deliberately does nothing — that is the safe default, not a broken package.

## 1. Install

```bash
dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed
```

Restart the profile. The bundle patch ships `disabled: true` and binds to no
session automatically, so nothing activates yet.

## 2. Dry-run check

From the installed copy (or a fresh clone), read-only, changes nothing:

```bash
node tools/install-check.mjs          # human-readable
node tools/install-check.mjs --json   # machine-readable
# or
npm run install:check
```

It verifies the Node version, entry file, declared peer dependencies, every
path in the manifest `files` list, the bundle patch enable state, and that
`LICENSE` matches the manifest. Exit code 0 means the layout is installable;
non-zero lists exactly what is missing.

## 3. Enable (opt-in)

After confirming DSH version compatibility and reading the README, set
`disabled: false` in the **installed copy** of
`packages/v2/bundle.patch.yml` and restart the profile. Leave the repository
default alone — it is the safe default for everyone.

## Roll back

Set `disabled: true` again and restart. Original records are append-only;
disabling never touches accumulated day-volumes or overviews.

## Common misunderstandings

- "Installed but nothing happens": disabled by design; run the dry-run check
  and read the patch state line.
- "A directory review called it a broken package": status files now match
  reality; the license is MIT, see `LICENSE` in the root.
- "Is this a long-term memory system?": no. It only does long-conversation
  context handover without compaction, with summaries traceable to the
  original words.
