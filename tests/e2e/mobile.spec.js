import { expect, openApp, test } from './fixtures.js';

test.use({ viewport: { width: 390, height: 844 } });

test.describe('small screen', () => {
  test('never scrolls the page itself', async ({ page }) => {
    await openApp(page);

    const welcomeScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(welcomeScroll).toBeLessThanOrEqual(1);

    await page.locator('.wiz-nav .btn.primary').click();
    const stepScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(stepScroll).toBeLessThanOrEqual(1);
  });

  test('shows the compact menu button and hides the print tool', async ({ page }) => {
    await openApp(page);

    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Settings' })).toBeVisible();
    await expect(page.locator('.tool-print')).toBeHidden();

    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.locator('.menu-item')).toHaveCount(21);
  });

  test('stacks fields in one column', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const columns = await page
      .locator('.wiz-card .pane .grid')
      .evaluate((node) => getComputedStyle(node).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('keeps the big-text control usable', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const before = await page
      .locator('#field-father_name')
      .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
    await page.getByRole('button', { name: 'Bigger text' }).click();
    const after = await page
      .locator('#field-father_name')
      .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));

    expect(after).toBeGreaterThan(before);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
