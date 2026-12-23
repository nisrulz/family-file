import { test, expect } from '@playwright/test';

export { test, expect };

const OTHER_STATE = JSON.stringify({
  version: 2,
  mode: 'other',
  form: {},
  lists: {},
  custom: {}
});

function seedsMode(hash) {
  return !!hash && hash !== '#step=who';
}

/**
 * Open the app. A hash goes straight to a wizard step.
 *
 * A direct step link seeds the other-person mode so the test skips the who
 * page. Pass no hash, or '#step=who', to test the who page itself.
 */
export async function openApp(page, hash = '') {
  if (seedsMode(hash)) {
    await page.addInitScript((seed) => {
      try {
        if (sessionStorage.getItem('test-mode-seeded')) return;
        sessionStorage.setItem('test-mode-seeded', '1');
        if (!localStorage.getItem('family-file-v2')) {
          localStorage.setItem('family-file-v2', seed);
        }
      } catch (error) {
        // A test can block storage on purpose.
      }
    }, OTHER_STATE);
  }
  await page.goto('/index.html' + hash);
  await page.waitForSelector('#app[data-ready="1"]');
}

/** Open a blank file with the self mode already saved. */
export async function openSelfMode(page) {
  await page.addInitScript(() => {
    try {
      if (localStorage.getItem('family-file-v2')) return;
      localStorage.setItem(
        'family-file-v2',
        JSON.stringify({ version: 2, mode: 'self', form: {}, lists: {}, custom: {} })
      );
    } catch (error) {
      // A test can block storage on purpose.
    }
  });
  await openApp(page);
}

/** Open the app and pass the welcome and who pages. */
export async function startWizard(page, mode = 'other') {
  await openApp(page);
  await page.locator('.wiz-nav .btn.primary').click();
  await page
    .getByRole('radio', { name: mode === 'self' ? /^Myself/ : /^Someone else/ })
    .check();
  await page.locator('.wiz-nav .btn.primary').click();
}
