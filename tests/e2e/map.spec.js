import { expect, openApp, test } from './fixtures.js';

test.describe('content map', () => {
  test('shows chapters, progress and milestones', async ({ page }) => {
    await openApp(page);
    await page.getByRole('button', { name: 'Contents' }).click();

    await expect(page.locator('#menu-title')).toHaveText('Content map');
    await expect(page.locator('.menu-item')).toHaveCount(21);
    await expect(page.locator('.menu-panel')).toContainText('0%');
    await expect(page.locator('.milestone')).toHaveCount(8);
    await expect(page.locator('.milestone.is-done')).toHaveCount(0);
    await expect(page.locator('.menu-item[aria-current="true"]')).toContainText('Start');
  });

  test('updates progress and milestones as details are filled', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await page.locator('#field-father_name').fill('Asha');
    await page.locator('.wiz-nav .btn.primary').click();
    await page.locator('#field-father_phone').fill('+91 00000 00001');

    await page.getByRole('button', { name: 'Contents' }).click();
    await expect(page.locator('.menu-panel')).toContainText('Core details started');
    await expect(page.locator('.milestone.is-done')).toHaveCount(1);
    await expect(page.locator('.menu-item[aria-current="true"]')).toContainText('The basics');

    await page.locator('.menu-item', { hasText: 'Finish and print' }).click();
    await expect(page.locator('.wiz-card h1')).toHaveText('You are ready to print');
    await expect(page.locator('.menu-panel')).toBeHidden();
  });
});
