# Architecture

Family File is a static, client-side Vue 3 app. It has no server, no account
and no network calls at runtime. Everything a family enters stays in browser
storage until it is exported or printed.

## File layout

```
index.html                 Static shell, CSP meta tag, favicon, manifest and boot fallback.
img/logo.svg               Source logo for BrandMark and the favicon.
vite.config.js             Vite build, unit test settings and dev-only CSP tweak.
public/boot.js             Fallback message when modules do not start.
public/boot.css            Styles for boot and no-JavaScript messages.
public/manifest.webmanifest  PWA metadata, theme colors and icons.
public/sw.js               Offline app shell service worker.
public/icons/              Generated 192px, 512px, maskable and Apple touch icons.
src/main.js                Sets saved theme, mounts the app and registers the PWA worker.
src/app/App.vue            Wizard state, saving, printing, backups and shortcuts.
src/components/            Focused Vue components, one job per file.
  BrandMark.vue            Shared tinted logo mask plus project name.
src/data/sections/*.js     Chapter content in chapter order (19 sections).
src/data/lists.js          Repeatable table definitions (16 lists).
src/data/sample.js         Default example data.
src/data/examples.js       Example library entries and blank reset option.
src/lib/schema.js          Field helpers and safe data key checks.
src/lib/copy.js            Self and other-person copy, hidden fields, list variants.
src/lib/storage.js         State normalization, save/load, backups and limits.
src/lib/prefs.js           Versioned UI preferences: theme, nav, text size, step.
src/lib/wizard.js          Splits sections into 58 short wizard steps.
src/lib/progress.js        Overall and per-section progress, section print checks.
src/lib/overview.js        Content map chapters and readiness milestones.
src/lib/summary.js         Builds page 1 of the printed sheet.
assets/css/                Tokens, icons, components, wizard and print styles.
assets/icons/*.svg         Line icons used as CSS masks.
tests/unit/                Vitest unit and content integrity tests.
tests/e2e/                 Playwright browser tests.
docs/                      Architecture, content map and research notes.
repo-rules/                Detailed maintenance rules.
```

## Data flow

1. `main.js` reads saved preferences and applies the theme before mount so
   light mode does not flash dark. In production it registers `public/sw.js`
   after load.
2. `App.vue` loads state with `loadState()`, which normalizes untrusted JSON
   against the current schema. It loads preferences with `loadPrefs()`.
3. `App.vue` keeps localized sections and lists for the saved mode (`self` or
   `other`). `buildSteps()` turns them into 58 screens: welcome, the who page,
   form pages and review. Page ids match in both modes.
4. The current step renders `StepCard`, `WelcomePanel`, `WhoPanel` or
   `ReviewPanel`. `BlocksRenderer` renders grids, panes, lists, notes and
   custom rows from the schema. Inputs bind directly to the normalized state.
   The who page stores the mode; a fresh file asks there before any form page.
5. Deep state changes queue a save after 400 ms. Progress, the content map and
   the summary follow the active mode. Hidden self-mode fields do not count.
6. The print sheet always sits in the DOM outside the wizard. It renders
   `SummarySheet` and every `SectionCard` from the localized sections and
   lists. Print CSS hides the wizard and shows the sheet. Empty sections are
   skipped unless `printAll` is set.
7. `buildContentMap()` combines chapters, per-section progress and eight
   readiness milestones for the content map popup.
8. The example library loads a chosen example through `normalizeState()` with
   the example's mode, or resets answers to an empty state for the who question.
   Preferences are not touched.

## State and preferences

The state key is `family-file-v2`. The legacy migration key is
`parent-emergency-log-v1`.

```js
{
  version: 2,
  mode:    '' | 'other' | 'self',
  form:    { fieldKey: 'text' },
  lists:   { listKey: [{ columnKey: 'value' }] },
  custom:  { sectionId: [{ label, value }] },
  printAll: false
}
```

- `mode` is part of the file, not a preference. Backups include it. Old files
  and backups without a mode load as `'other'`. A blank file starts at `''`.

The preferences key is `family-file-prefs`.

```js
{
  version: 1,
  textScale: 1,
  stepId: 'basics-1',
  theme: 'dark'
}
```

- Backups do not include preferences.
- Reset and Delete clear answers only. Theme and text size preferences survive.
- Unknown form keys and list columns stay on purpose. This avoids data loss
  across schema changes. Unknown list ids and section ids are dropped.
- The app drops unsafe keys: `__proto__`, `constructor`, `prototype` and
  inherited object keys.
- Text is clipped to `MAX_TEXT_LENGTH`. List rows, custom rows and unknown keys
  have caps. Backup files have size caps.

## Security rules

- `index.html` contains a strict Content Security Policy meta tag:
  `default-src 'self'`, `script-src 'self'`, `style-src 'self'`,
  `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`,
  `worker-src 'self'`, `frame-src 'none'` and `manifest-src 'self'`.
  `worker-src 'self'` allows the same-origin PWA service worker.
- `connect-src` allows same-origin requests plus local Vite WebSocket ports for
  development.
- There are no inline scripts, inline event handlers or inline styles in the
  shell. Vue style bindings use the CSSOM. The Vite dev server uses a dev-only
  plugin to permit its injected style tags. Production builds stay strict.
- Vue interpolation escapes user text. Source code does not use `v-html`,
  `innerHTML`, `outerHTML`, `document.write` or `eval`.
- LocalStorage access is wrapped. When storage throws, the app continues for
  the current session and shows a readable error banner with an Export backup
  action.
- There are no secrets, tokens or network dependencies in the repository.

## Brand and PWA

- `img/logo.svg` is the single logo source. `BrandMark.vue` renders it as a
  transparent CSS mask tinted with the theme accent (`--accent`) plus the
  "Family File" name. It is reused in the top bar and welcome screen. The
  top-bar copy is hidden on the welcome screen so the brand never appears
  twice. The top-bar copy is a button that returns to the welcome step.
- The Saved/Saving/Not saved status sits beside the Next button in the bottom
  bar, not inside the brand mark.
- The favicon links directly to `img/logo.svg`.
- `public/manifest.webmanifest` sets the app name, standalone display, start
  URL, slate black theme colors and 192px, 512px and maskable icons. The icons
  use the slate black background and Light Sea Green logo.
- `public/sw.js` caches the app shell and same-origin assets for offline use.
  Navigations use network-first with a cached shell fallback. Assets use
  cache-first with a network fallback.
- Service worker registration runs only in production builds. The dev server
  skips it to avoid stale development assets.

## Accessibility and controls

- Text scale runs from 90% to 140% and persists in preferences.
- Dark is the default theme. Light is an option. CSS variables drive both.
- The bottom step bar stays fixed. The top bar does not need a hide control.
- Keyboard shortcuts: `Ctrl/Cmd + Enter` for the primary action, `Alt + N`
  for next, `Alt + B` for back, `Alt + C` for the content map, and `Esc` to
  close a popup. Shortcuts pause while focus is in a form control.
- A skip link sits before the header. Dialog focus moves to the Close button
  and returns to the trigger.
- Line SVG icons pair with text labels or accessible labels. The UI does not
  use emoji or unicode symbols as icons.

## Testing

```
make test        # unit tests, then browser tests
make test-unit   # Vitest: schema, storage, prefs, progress, overview, summary, security
make test-e2e    # Playwright: wizard, map, examples, preferences, security, layout
```

Unit tests cover schema validity, example integrity, state sanitization,
preferences versioning, progress, milestones, summary output, brand mark and
security scans. Browser tests use port 4174 by default, so they do not stop a
local `make serve` process on 4173. They cover first-run dark theme, reload
persistence, theme toggle, content map, example library and reset, keyboard
shortcuts, skip link, focus return, CSP, escaped input, failed storage,
installable PWA manifest and service worker, and layouts at 1440px and 390px.

## Known limits

- Browser storage is not encrypted. Anyone with access to the browser profile
  or an exported backup can read it.
- Clearing browser data removes saved answers. Export a backup and print a copy.
- Printing depends on the browser print dialog and its PDF settings.
- The app is a static site. It has no server-side protection or recovery.
- The service worker keeps a cached app shell for offline use. A new deploy
  refreshes it on the next online visit.
- Content is in English. The print sheet is A4.
