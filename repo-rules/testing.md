# Testing

Read this before you add or change a test.

## Commands

```
make test        # unit tests, then browser tests
make test-unit   # fast: schema, storage, prefs, progress, overview, summary, security, components
make test-e2e    # Playwright. Builds the site and serves dist/ itself
```

Run `make test` before you finish.

## Unit tests

- Vitest with jsdom. Config lives in `vite.config.js`.
- They must stay fast and offline.
- They import `.vue` files directly.
- If you add a field, the "every empty field shows a hint" test fails when the
  hint is missing.
- The wizard test fails when a page is too tall, a field is missing from the
  steps, a step id is duplicated, or a list is not shown.

## Browser tests

- Playwright. The config builds the site and serves `dist/` with `vite preview`,
  so no network is needed.
- Browser tests use port `4174` by default and bypass Vite's per-project
  preview lock. Set `TEST_PORT` to change the port. This keeps `make serve` and
  `make dev` on port `4173` undisturbed.
- `tests/e2e/fixtures.js` holds `openApp`, `startWizard` and `openSelfMode`.
  `openApp(page, hash)` seeds the other-person mode for direct step links.
  Use `openApp(page)` or `#step=who` to test the who question.
- Use `#step=<id>` links to go straight to a page. Do not click through many
  screens.
- The print sheet and the wizard both render the same fields. Use `#field-...`
  for the wizard and `#print-field-...` for the print sheet.
- Prefer a role and a name over a CSS class.
- Keep the checks at 1440 and 390 wide when a layout changes.

## Stable selectors

`.wiz-card h1`, `.wiz-chapter > span`, `.wiz-body`, `.wiz-page`, `.tool-print`,
`#settings-title`, `.menu-item`, `.milestone`, `.example-card`, `.brand-mark`,
`.wiz-page-head`, `#wizard-nav`, `#main-content`, `.skip-link`, `.storage-error`.

## Theme, layout and security checks

- Test both first-run defaults (`data-theme="dark"`) and light theme reload
  persistence.
- Test layout at 1440px and 390px across all wizard steps.
- Test CSP, escaped values, unsafe backup input and blocked localStorage.
- Keep shortcuts covered, including the rule that typing in a field does not
  trigger them.
