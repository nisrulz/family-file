# Data and content

Read this before you add or change a field, a list or a chapter.

## Where the content lives

```
src/data/sections/index.js   Ordered list of sections. This is the chapter order.
src/data/sections/*.js       One file per chapter: fields, lists, notes.
src/data/lists.js            Columns, hints and seeds for repeatable tables.
src/data/sample.js           Default example data for the example library and tests.
src/data/examples.js         Loadable example library entries and blank reset.
```

Array order in `sections/index.js` sets the page order and the chapter numbers.

## A section

```js
export const basics = {
  id: 'basics',
  title: 'The basics',
  lead: 'One short line shown under the page title.',
  blocks: [ /* grid, panes, list, heading, note, custom */ ]
};
```

Block kinds:

- `grid`: fields in two columns.
- `panes`: Person 1 and Person 2 side by side, then split into short pages.
- `list`: a repeatable table from `src/data/lists.js`.
- `heading` and `note`: short copy inside the page. A note `icon` uses a named
  line icon: `info`, `wallet`, `scale`, `warning` or `plus`. Do not use unicode
  symbols as icons.
- `custom`: the "Anything else in this section" rows.

`custom` joins the last page when there is room, so a section does not grow an
extra step. Every section keeps a `custom` block except `review` and `other`.

Set `keepEmpty: true` only when the empty section must print. Identity documents
and the yearly checklist are fill-in forms, so they print with blank lines.

## A field

```js
{ k: 'unique_key', label: 'Short label', ph: 'An example value', info: 'Why it matters.' }
```

- `k` must be unique across the whole app.
- `ph` is mandatory. It is the placeholder an empty field shows. Use a realistic
  Indian example, never "Enter value".
- `info` adds the small "i" tooltip. Use it for terms a person may not know:
  PPO, TPA, ABHA, nominee, Jeevan Pramaan, legal heir. One or two short sentences.
- Optional: `type` (`text`, `tel`, `email`, `date`, `select`, `textarea`),
  `options` for selects, `span` for width in a grid, `inputmode`, and `hint` for
  a small line under the control.
- Optional `self`: an object of overrides for self mode. The base strings keep
  the other-person voice. Allowed field keys: `label`, `ph`, `hint`, `info` and
  `hidden: true`. Hidden fields stay in the schema for the other voice. Never
  change a key per mode.
- Sections, panes, notes, list definitions and list columns take the same
  optional `self` override for their own text (`lead`, `title`, `text`, `add`,
  `label`, `ph`, `info`). See `src/lib/copy.js`. Do not write two schemas.

Run `make test-unit`. The schema test fails when a key or a hint is missing.

If the field belongs on page 1, update `src/lib/summary.js` and its test.

## A repeatable list

1. Add an entry to `src/data/lists.js` with `title`, `add`, `tpl`, `columns`,
   and optional `lead`, `seed`, `noAdd`, `noRemove`.
2. Every editable column needs `label` and `ph`. Fixed and checkbox columns do
   not need `ph`.
3. Add `{ kind: 'list', key: 'your_list' }` to a section.
4. The schema test checks widths, keys and hints.

Long seeded lists (identity, review) are paged at 5 rows per step.

Example library entries live in `src/data/examples.js`. Add `primary: true` to
one entry if it should use the highlighted button style.

## Language and keys

- The UI says "Person 1" and "Person 2", never "father" and "mother".
  In self mode, Person 1 shows as "You".
- `father_*` and `mother_*` are legacy keys kept for saved data. They mean
  Person 1 and Person 2. Do not rename them without a migration.
- Relationship fields (`first_relation`, `second_relation`) carry the meaning.
- Summaries fall back to "Person 1", "Person 2", or "Emergency information".
- Avoid "my parents" in new copy. Use "the people in this file" or "your family".

## Variability

Every family is different. Do not remove these escape hatches:

- The `people` list for additional dependants.
- `other_health`, `other_story`, `other_money`, `other_people` text areas.
- The `custom` rows in each section.
- The `extra` list on the "Anything else" page.
- The `who` column on medicines, so a row can name any person.

Do not assume exactly two parents.

## Never

Never put a password, PIN, CVV or OTP in the schema, the sample data or the
tests. The app tells users not to do it. Keep that rule.
