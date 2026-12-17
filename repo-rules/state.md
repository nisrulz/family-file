# State and storage

Read this before you change the state shape, the save keys or the backup file.

`src/lib/storage.js` is the authority.

## Shape

```js
{
  version: 2,
  form:   { fieldKey: 'text', ... },
  lists:  { listKey: [ { columnKey: 'text' }, ... ] },
  custom: { sectionId: [ { label, value }, ... ] },
  printAll: false
}
```

- The save key is `family-file-v2`.
- The old one-file app used `parent-emergency-log-v1`. `loadState` migrates it.
  Keep that key: it names data the old app wrote, not data this app writes.
- Unknown form keys and list columns are kept on purpose, so schema changes do
  not lose data. Unknown list ids and section ids are dropped.
- `custom` is how every section accepts anything that is not in the template.
- Unknown or unsupported `version` values return a blank state.

## Preferences

Preferences use `family-file-prefs` and are versioned (`version: 1`). They store
`textScale` (0.9 to 1.4), the last `stepId` and `theme` (`dark` or `light`).
Invalid or unknown values are dropped on load and save. They are not part of a
backup. The helpers live in `src/lib/prefs.js`.

Reset and Delete clear answers only. They do not touch preferences.
When storage throws, the app continues for the current session and shows a
storage error banner with Export backup.

## Backups

`serializeBackup` writes plain JSON. `parseBackup` accepts it again and
`normalizeState` merges it. Keep both sides in step. A backup must not contain
preferences.

`parseBackup` uses `MAX_BACKUP_CHARS` to reject a huge file. `normalizeState`
caps text length, list rows, custom rows and unknown keys. It also drops unsafe
object keys such as `__proto__` and `constructor`. Keep those guards. The UI
also stops adding rows at the list and custom row caps.

## Rules

- Never rename an existing form key without a migration.
- Delete removes the state key and the legacy key. It does not touch
  preferences.
- A saved form does not gain new fields. New keys start empty. That is expected.
- `printAll` lives in the state, not in preferences, so it travels with a backup.
