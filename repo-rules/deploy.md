# Build and deploy

Read this before you change the build, the CI workflows or the hosting.

## Build

- Vite builds the site into `dist/`.
- `vite.config.js` sets `base: './'`, so the output works from a project
  subpath. Do not change it to a fixed path unless the repository name needs it.
- `index.html` loads `/src/main.js`. `src/main.js` imports the CSS and mounts
  `App.vue`.
- Do not commit `dist/`. The workflow builds it.

## Pages

`.github/workflows/pages.yml` runs on a push to `main`:

1. `npm ci`
2. `npm run build`
3. Upload `dist/` and deploy it to GitHub Pages

Set the repository Pages source to **GitHub Actions** once in Settings.

## CI

`.github/workflows/ci.yml` runs on a push and on a pull request:

1. `npm ci` and `npm run build`
2. Chromium install
3. `make test-unit`
4. `make test-e2e`

Keep the action versions current. Check the latest release before you bump one.

## Hosting notes

- There is no server, no account and no network call at runtime.
- A double-click on `index.html` does not work. Browsers block modules on
  `file://`. Use `make dev` or `make serve`.
- `index.html` sets a Content-Security-Policy meta tag. Keep scripts in
  same-origin files. Do not add inline scripts or third-party script URLs.
- The boot fallback script is `public/boot.js`. It is a classic script so it
  still runs when module loading fails.
- GitHub Pages must serve `dist/` as the site root. Never point it at the
  repository root.
- A meta tag cannot set `frame-ancestors`. Use a host that sends headers if the
  app must block framing.
