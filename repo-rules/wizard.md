# Wizard pages

Read this before you change page order, page size or deep links.

`src/lib/wizard.js` builds the steps from the section schema. Edit the schema,
not the steps.

## How the steps are built

- Welcome, the who page (`who`), then the form pages, then the review page.
  The who page asks who the details are for: `Myself` (`self`) or
  `Someone else` (`other`).
- `buildSteps` runs on the sections and lists for the chosen mode. Self mode
  uses the localized sections and lists from `src/lib/copy.js`, so hidden
  fields are already removed and page ids stay the same. Keep ids equal in
  both modes.
- A page holds at most 5 rows of fields (`MAX_ROWS`).
- A grid that is too long is split into balanced chunks.
- A pane (Person 1 or Person 2, or You and Person 2 in self mode) is split
  into pages of at most 5 fields.
- Long seeded lists (identity, review) are paged at 5 rows per step.
- A section's `custom` block joins the last page when there is room. That page
  also gets an anchor id such as `custom-basics` for a deep link.
- Page ids look like `basics-1`, `list-meds`, `list-identity-2`.
- Pane pages carry `person` and `part`, so `StepCard` can show the entered name
  instead of "Person 1, continued".

## Links

- The app keeps the current step in the URL: `#step=basics-1`.
- A hash on load wins over the saved step.
- Keep ids stable. Tests and shared links use them.
- Chapter menu entries use ids `welcome`, section ids and `finish`.
- If no mode is saved yet, a form page, review link or chapter jump goes to
  the who page first and continues to the linked page after the choice.
  Changing the mode later keeps every answer.

## Layout

- The page fills the whole window width. Do not put it back in a narrow centred
  card.
- Welcome and review also fill the window.
- The field grid drops to one column on a phone.
- The top bar wraps the progress bar to a second row on a phone.
- The primary nav button uses a short label on a phone (`Print`, not
  `Print / Save PDF`).

## Height

- A wizard page must not scroll on a 1366x850 laptop or a 1280x720 laptop.
- On a phone the page body may scroll a little; the document itself must not.
- If a page scrolls, reduce `MAX_ROWS` or the pane chunk size. Do not hide
  fields.

## Print

The print sheet is separate. It renders every section at all times. Printing
never depends on the current step.
