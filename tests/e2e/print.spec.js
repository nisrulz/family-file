import { expect, openApp, test } from './fixtures.js';

test.describe('print view', () => {
  test('the print sheet is hidden on screen', async ({ page }) => {
    await openApp(page);
    await expect(page.locator('.print-sheet')).toBeHidden();
    await expect(page.locator('.wiz-root')).toBeVisible();
  });

  test('printing shows the full sheet, not one wizard page', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');
    await page.emulateMedia({ media: 'print' });

    await expect(page.locator('.wiz-root')).toBeHidden();
    await expect(page.locator('.print-sheet')).toBeVisible();
    await expect(page.locator('.print-sheet #summary')).toBeVisible();
    await expect(page.locator('.print-sheet #basics')).toBeVisible();
  });

  test('skips empty sections in print', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.emulateMedia({ media: 'print' });

    await expect(page.locator('.print-sheet #home')).toBeHidden();
    await expect(page.locator('.print-sheet #identity')).toBeVisible();
  });

  test('fills the section in print after typing', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');
    await page.emulateMedia({ media: 'print' });

    await expect(page.locator('.print-sheet #basics')).toBeVisible();
    await expect(page.locator('.print-sheet #home')).toBeHidden();
  });

  test('print-all keeps empty sections as blank lines', async ({ page }) => {
    await openApp(page);
    await page.getByRole('button', { name: 'Settings' }).click();
    await page.getByLabel(/Print empty chapters/).check();
    await page.keyboard.press('Escape');

    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.print-sheet #home')).toBeVisible();
  });

  test('produces a PDF', async ({ page }) => {
    await openApp(page);
    await page.emulateMedia({ media: 'print' });

    const pdf = await page.pdf({ format: 'A4', printBackground: true });
    expect(pdf.length).toBeGreaterThan(10_000);
    expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
  });
});
