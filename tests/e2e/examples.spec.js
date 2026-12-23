import { expect, openApp, test } from './fixtures.js';

test.describe('example library', () => {
  test('opens from the welcome page and from settings', async ({ page }) => {
    await openApp(page);

    await page.getByRole('button', { name: 'Examples' }).click();
    await expect(page.locator('#examples-title')).toHaveText('Example library');
    await expect(page.locator('.example-card')).toHaveCount(5);
    await expect(page.getByRole('button', { name: 'Start fresh with a blank file' })).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.locator('#examples-title')).toBeHidden();

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('button', { name: 'Example library' }).click();
    await expect(page.locator('#examples-title')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#examples-title')).toBeHidden();
  });

  test('loads an example and keeps it after reload', async ({ page }) => {
    await openApp(page);
    page.on('dialog', (dialog) => dialog.accept());

    await page.getByRole('button', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Load example: Elder care at home' }).click();

    await expect(page.locator('#field-father_name')).toHaveValue('Lakshmi Nair');
    await expect(page.locator('.print-sheet #summary h1')).toContainText('Lakshmi Nair');

    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('#field-father_name')).toHaveValue('Lakshmi Nair');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');
  });

  test('starts fresh without clearing theme or text size preferences', async ({ page }) => {
    await openApp(page);
    page.on('dialog', (dialog) => dialog.accept());

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.getByRole('button', { name: 'Bigger text' }).click();
    await page.getByRole('button', { name: 'Examples' }).click();
    await page
      .getByRole('button', { name: 'Load example: Couple in Hyderabad, daughter in Dubai' })
      .click();
    await expect(page.locator('#field-father_name')).toHaveValue('Imran Sheikh');

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('button', { name: 'Example library' }).click();
    await page.getByRole('button', { name: 'Start fresh with a blank file' }).click();

    await expect(page.locator('#step-welcome')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.goto('/index.html#step=basics-1');
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('#step-who')).toBeVisible();
    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('#field-father_name')).toHaveValue('');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const scale = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--ts').trim()
    );
    expect(scale).toBe('1.1');
  });
});
