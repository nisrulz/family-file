import { expect, openApp, test } from './fixtures.js';

test.describe('saving and backups', () => {
  test('saves to the browser and resumes the same step', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('.wiz-card h1')).toHaveText('Ramesh');

    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');

    await expect(page.locator('.wiz-card h1')).toHaveText('Ramesh');
    await page.locator('.wiz-nav .btn.ghost').click();
    await expect(page.locator('#field-father_name')).toHaveValue('Ramesh');
    await expect(page.locator('.print-sheet #summary h1')).toContainText('Ramesh');
  });

  test('returns focus when the import picker is cancelled', async ({ page }) => {
    await openApp(page);

    const welcomeImport = page.getByRole('button', { name: 'Import a backup' });
    await welcomeImport.click();
    await page.locator('input[type="file"]').dispatchEvent('cancel');
    await expect(welcomeImport).toBeFocused();

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('button', { name: 'Import backup' }).click();
    await page.locator('input[type="file"]').dispatchEvent('cancel');
    await expect(page.getByRole('button', { name: 'Settings', exact: true })).toBeFocused();
  });

  test('exports a backup and imports it again', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh Kumar');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');

    await page.getByRole('button', { name: 'Settings' }).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export backup' }).click();
    const download = await downloadPromise;
    const file = await download.path();
    expect(file).toBeTruthy();
    await page.keyboard.press('Escape');

    await page.locator('#field-father_name').fill('Changed by mistake');
    await page.locator('input[type="file"]').setInputFiles(file);

    await expect(page.locator('#field-father_name')).toHaveValue('Ramesh Kumar');
  });

  test('loads example data after a confirmation', async ({ page }) => {
    await openApp(page);
    page.on('dialog', (dialog) => dialog.accept());

    await page.getByRole('button', { name: 'Examples' }).click();
    await page
      .getByRole('button', { name: 'Load example: Parents in Delhi, son in London' })
      .click();

    await expect(page.locator('#field-father_name')).toHaveValue('Ramesh Kumar');
    await expect(page.locator('.print-sheet #summary h1')).toHaveText(
      'Ramesh Kumar & Sushila Devi'
    );

    await page.goto('/index.html#step=list-meds');
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('.wiz-card [data-list="meds"] .row')).toHaveCount(4);
  });

  test('clears all data only after a confirmation', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');

    await page.getByRole('button', { name: 'Settings' }).click();
    page.on('dialog', (dialog) => dialog.dismiss());
    await page.getByRole('button', { name: 'Delete all data' }).click();
    await page.keyboard.press('Escape');

    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('#field-father_name')).toHaveValue('Ramesh');
  });

  test('deletes saved answers after accepting the confirmation', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');
    await page.getByRole('button', { name: 'Switch to light theme' }).click();

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    page.on('dialog', (dialog) => dialog.accept());
    const reloaded = page.waitForEvent('load');
    await page.getByRole('button', { name: 'Delete all data' }).click();
    await reloaded;

    await expect(page.locator('#step-who')).toBeVisible();
    const stored = await page.evaluate(() => localStorage.getItem('family-file-v2'));
    expect(stored).toBeNull();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('#field-father_name')).toHaveValue('');
  });
});
