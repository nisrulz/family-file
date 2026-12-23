# AGENTS.md

Stay in this file until you know which rule file to open. Read only the file
that matches the task.

## What this is

Family File is a step-by-step web app for families in India. They use it to
collect emergency information. Answers stay in the browser. The app prints a
complete A4 PDF through the browser print dialog.

The byline is *Everything your family needs to know, in one place.*

The UI is a wizard with one short topic per screen, large text and large
buttons. It uses a dark-by-default quiet studio theme and a real light theme.
After the start page, it asks who the details are for. It then uses "you"
questions for your own details, or "they" questions for someone else.

## Stack

- Vue 3.5 single-file components, built with Vite 8.
- No dependencies beyond Vue. No CSS framework.
- State lives in `localStorage`. There is no server and no account.
- Tests use Vitest and Playwright. Licence: Apache-2.0.

## Commands

```
make help          # list commands
make setup         # first time: npm install + Chromium
make dev           # Vite dev server on http://localhost:4173
make build         # build into dist/
make serve         # build, then serve dist/
make test          # unit tests, then browser tests
make test-unit     # fast unit tests only
make test-e2e      # Playwright only
make check         # all tests before you publish
```

Use `PORT=4174 make dev` if the port is busy. Vite allows one dev server per
project, so stop the old one first.

## File map

```
index.html                 Shell, CSP, favicon, manifest and boot fallback.
CONTRIBUTING.md            Developer setup, tests, architecture links and deploy steps.
img/logo.svg               Source logo for the tinted BrandMark mask and favicon.
public/                    Boot fallback, PWA manifest, service worker and icons.
vite.config.js             Vite, Vue plugin, dev CSP tweak, unit test settings.
src/main.js                Applies saved theme, mounts app, registers PWA worker.
src/app/App.vue            Wizard state, saving, print, backups, shortcuts, dialogs.
src/components/*.vue       One job per component (includes BrandMark, ExampleLibrary).
src/data/sections/*.js     Chapter content, in chapter order (19 sections).
src/data/lists.js          Repeatable table definitions (16 lists).
src/data/sample.js         Default example data.
src/data/examples.js       Example library entries and blank reset.
src/lib/                   schema, copy, storage, prefs, progress, overview, summary, wizard.
assets/css/                base, icons, components, wizard, print.
assets/icons/*.svg         Line icons, used as CSS masks.
docs/                      Architecture, content map and research notes.
tests/unit/                Vitest.
tests/e2e/                 Playwright.
repo-rules/                Detailed rules. Read on demand.
.github/workflows/         ci.yml tests, pages.yml deploys dist/.
LICENSE                    Apache License 2.0.
```

## Rule files

| Task                                   | Read                    |
| -------------------------------------- | ----------------------- |
| Add or change a field, list or chapter | `repo-rules/data.md`    |
| Change page order, page size or links  | `repo-rules/wizard.md`  |
| Change state, save keys or backups     | `repo-rules/state.md`   |
| Change styles, layout, icons or copy   | `repo-rules/design.md`  |
| Change print output or `print.css`     | `repo-rules/print.md`   |
| Add or change a test                   | `repo-rules/testing.md` |
| Change the build, CI or hosting        | `repo-rules/deploy.md`  |

## Non-negotiables

- Do not put passwords, PINs, CVVs or OTPs in the schema, sample or tests.
- The UI says "Person 1" and "Person 2", never "father" and "mother".
  In self mode, Person 1 shows as "You".
- Keep every escape hatch: the `people` list, the `other_*` text areas, the
  `custom` rows and the `extra` list.
- Buttons are only as wide as their label. The page fills the window, but no
  button spans it.
- Run `make test` before you finish.
