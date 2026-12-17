import { expect, openApp, test } from './fixtures.js';

async function box(page, selector) {
  return page.locator(selector).boundingBox();
}

function centerY(rect) {
  return rect.y + rect.height / 2;
}

test.describe('bottom navigation', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('moves chapter progress to the bottom and puts Saved left of Next', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await expect(page.locator('.wiz-top .wiz-chapter')).toHaveCount(0);
    await expect(page.locator('.wiz-nav .wiz-chapter > span')).toHaveText('Chapter 1 of 19');
    await expect(page.locator('.wiz-nav .wiz-bar')).toBeVisible();
    await expect(page.locator('.wiz-page')).toHaveCount(0);
    await expect(page.locator('.wiz-nav .wiz-save')).toHaveText('Saved');

    const save = await box(page, '.wiz-nav .wiz-save');
    const next = await box(page, '.wiz-nav .btn.primary');
    const chapter = await box(page, '.wiz-nav .wiz-chapter');
    expect(save.x + save.width).toBeLessThanOrEqual(next.x + 1);
    expect(Math.abs(centerY(save) - centerY(next))).toBeLessThanOrEqual(2);
    expect(chapter.x + chapter.width).toBeLessThanOrEqual(save.x + 1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('returns to the start page when the top-bar brand is clicked', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await page.getByRole('button', { name: 'Family File, go to start page' }).click();

    await expect(page.locator('#step-welcome')).toBeVisible();
    await expect(page).toHaveURL(/#step=welcome$/);
  });
});

test.describe('bottom navigation on a small screen', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('keeps progress, save status and Next in one row', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await expect(page.locator('.wiz-top .wiz-chapter')).toHaveCount(0);
    await expect(page.locator('.wiz-nav .wiz-bar')).toBeVisible();
    await expect(page.locator('.wiz-chapter > span')).toBeHidden();
    await expect(page.locator('.wiz-page')).toHaveCount(0);

    const save = await box(page, '.wiz-nav .wiz-save');
    const next = await box(page, '.wiz-nav .btn.primary');
    expect(save.x + save.width).toBeLessThanOrEqual(next.x + 1);
    expect(Math.abs(centerY(save) - centerY(next))).toBeLessThanOrEqual(2);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
