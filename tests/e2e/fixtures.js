import { test, expect } from '@playwright/test';

export { test, expect };

/** Open the app. A hash goes straight to a wizard step. */
export async function openApp(page, hash = '') {
  await page.goto('/index.html' + hash);
  await page.waitForSelector('#app[data-ready="1"]');
}

/** Open the app and leave the welcome screen. */
export async function startWizard(page) {
  await openApp(page);
  await page.locator('.wiz-nav .btn.primary').click();
}
