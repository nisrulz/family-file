# Contributing to Family File

Family File is a static, local-first web app for Indian families. Answers stay
in the browser, and the app prints an A4 PDF. There is no server, no account
and no network call at runtime.

Read [README.md](README.md) for the user guide.

## Requirements

- Node 20 or newer
- npm
- make
- Chromium, installed by `make setup` for the browser tests

## Local setup

```bash
make setup      # first time: install packages and Chromium
make dev        # start Vite on http://localhost:4173
make build      # build the site into dist/
make serve      # build, then serve dist/
```

Use `PORT=4174 make dev` if port 4173 is busy. Vite allows one dev server per
project, so stop the old one first.

A double-click on `index.html` does not work in most browsers. Browsers block
ES modules on `file://`. Use `make dev` or `make serve`.

## Tests

```bash
make test        # unit tests, then browser tests
make test-unit   # schema, storage, preferences, overview, summary, security
make test-e2e    # Playwright browser tests
make check       # all tests before you publish
```

The browser tests build the site and serve `dist/` on port 4174 by default.
They keep clear of a `make serve` process on port 4173 and do not need the
network. They check desktop (1440px) and mobile (390px) layouts and all 58
wizard steps in both modes.

Run `make test` before you finish a change.

## Project layout

```
index.html            Shell, CSP meta tag, favicon, manifest and boot fallback
img/logo.svg          Source logo used by BrandMark and the favicon
public/boot.js        Fallback message when modules do not start
public/boot.css       Styles for fallback messages
public/manifest.webmanifest  PWA metadata, theme colors and app icons
public/sw.js          Offline app shell service worker
public/icons/         Generated 192px, 512px, maskable and Apple touch icons
vite.config.js        Vite, Vue plugin, base path, dev CSP tweak, unit tests
src/main.js           Applies saved theme, mounts the app, registers the PWA
src/app/App.vue       Wizard state, saving, printing, backups, shortcuts
src/components/       One job per .vue component
  BrandMark.vue       Shared tinted logo mask and project name
  StepCard.vue        One wizard page
  WizardTop.vue       Brand mark, progress, text size, theme, popups, Print
  WizardNav.vue       Back, page counter, save status and primary action
  ChapterMenu.vue     Content map: progress, milestones and chapters
  SettingsMenu.vue    Backups, print options, shortcuts, delete
  ExampleLibrary.vue  Example file picker and blank reset
  WelcomePanel.vue    Start screen
  WhoPanel.vue        Who the details are for
  ReviewPanel.vue     Finish screen
  SectionCard.vue     Full section for the print sheet
src/data/sections/    Form content in chapter order (19 sections)
src/data/lists.js     Repeatable table definitions (16 lists)
src/data/sample.js    Default example data
src/data/examples.js  Example library entries
src/lib/copy.js       Self and other-person copy and hidden fields
src/lib/wizard.js     Turns sections into 58 short wizard pages
src/lib/prefs.js      Versioned theme, text size and last step
src/lib/storage.js    State normalization, save/load, backups, limits
src/lib/overview.js   Content map progress and readiness milestones
src/lib/              Schema, progress, summary helpers
assets/css/           base, icons, components, wizard, print
assets/icons/         Line icons as SVG files
docs/                 Architecture, content map and research notes
tests/                Vitest and Playwright suites
repo-rules/           Detailed rules for maintainers and agents
```

## Architecture and docs

- [AGENTS.md](AGENTS.md): short map, commands and rule index
- [docs/architecture.md](docs/architecture.md): data flow, storage, CSP,
  testing and known limits
- [docs/content-map.md](docs/content-map.md): chapters, repeatable lists,
  milestones and examples
- [docs/research-notes.md](docs/research-notes.md): research sources and
  decisions
- [repo-rules/](repo-rules/): detailed rules for data, state, design, print,
  testing, wizard and deploy

## Storage and preferences

| Key | Contents |
| --- | --- |
| `family-file-v2` | Versioned answers: mode, form fields, lists, custom rows and print setting. |
| `family-file-prefs` | Versioned UI preferences: theme, text scale and last step. |
| `parent-emergency-log-v1` | Legacy key read once to migrate older data. |

- State version is `2`. Preferences version is `1`.
- Backups do not include preferences.
- Reset and Delete clear answers only. Theme and text size choices stay.
- When the browser blocks storage, the app still works for the current session
  and shows a readable warning with an Export backup action.

## Security and privacy

- Answers stay in `localStorage` in the browser. Nothing is sent anywhere.
- `index.html` contains a strict CSP: same-origin scripts and styles only, no
  inline scripts or styles in production, no `eval`, no frames, and only a
  same-origin service worker. Local Vite WebSocket ports are allowed for the
  development server.
- Saved state, preferences, URL hashes and imported backups are treated as
  untrusted input. State is normalized, unknown ids are dropped, text and rows
  are capped, and unsafe object keys such as `__proto__` are ignored.
- User text renders through Vue text interpolation. The code does not use
  `v-html`, `innerHTML` or inline event handlers.
- The service worker caches the app shell and same-origin assets for offline
  use in production builds. It never sends answers anywhere.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository. Keep `main` as the default branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Push to `main`. The workflow in `.github/workflows/pages.yml` builds the site
   and deploys the `dist/` folder.
5. The site is at `https://<user>.github.io/<repo>/`.

Notes:

- `vite.config.js` sets `base: './'`, so the built files work from a project
  subpath such as `/<repo>/`.
- GitHub Pages must serve `dist/` as the site root. Never point it at the
  repository root.
- Do not commit `dist/`. The workflow builds it.
- `.github/workflows/ci.yml` runs unit and browser tests on pushes and pull
  requests. Keep the action versions current before you bump them.
- A meta tag cannot set `frame-ancestors`. Use a host that sends headers if the
  app must block framing.

## Before you open a pull request

- Run `make test`.
- Keep the change focused and update the related test or doc.
- Follow the rules in `repo-rules/` and [AGENTS.md](AGENTS.md).
- Do not add passwords, PINs, CVVs or OTPs to the schema, sample data or tests.
- Do not commit `dist/` or test output.

## Licence

Copyright 2026 Nishant Srivastava. Licensed under the Apache License, Version
2.0. See [LICENSE](LICENSE) for the full text.
