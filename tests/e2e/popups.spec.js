import { expect, openApp, test } from './fixtures.js';

async function panelWidth(page, selector) {
  return page.locator(selector).evaluate((node) => Math.round(node.getBoundingClientRect().width));
}

async function gridInfo(page, selector) {
  return page.locator(selector).evaluate((node) => ({
    columns: getComputedStyle(node).gridTemplateColumns.split(' ').length,
    overflow: node.scrollWidth - node.clientWidth
  }));
}

test.describe('popup layout', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('uses wide two-column layouts on desktop', async ({ page }) => {
    await openApp(page);

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    expect(await panelWidth(page, '.settings-panel')).toBeGreaterThanOrEqual(900);
    const settings = await page.locator('.settings-body').evaluate((node) => {
      const groups = [...node.querySelectorAll('.settings-group')].map((group) => {
        const box = group.getBoundingClientRect();
        return { top: Math.round(box.top), left: Math.round(box.left) };
      });
      return {
        columns: getComputedStyle(node).gridTemplateColumns.split(' ').length,
        overflow: node.scrollWidth - node.clientWidth,
        groups
      };
    });
    expect(settings.columns).toBe(2);
    expect(settings.overflow).toBeLessThanOrEqual(1);
    expect(settings.groups[0].top).toBe(settings.groups[1].top);
    expect(settings.groups[2].top).toBe(settings.groups[3].top);
    expect(settings.groups[1].left).toBeGreaterThan(settings.groups[0].left);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Contents' }).click();
    expect(await panelWidth(page, '#chapter-menu')).toBeGreaterThanOrEqual(900);
    expect((await gridInfo(page, '.map-chapters')).columns).toBe(2);
    expect((await gridInfo(page, '.map-chapters')).overflow).toBeLessThanOrEqual(1);
    expect((await gridInfo(page, '.milestones')).columns).toBeGreaterThanOrEqual(3);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Examples' }).click();
    expect(await panelWidth(page, '#example-library')).toBeGreaterThanOrEqual(900);
    const examples = await page.locator('.examples-body').evaluate((node) => {
      const reset = node.querySelector('.example-card.is-reset').getBoundingClientRect();
      const body = node.getBoundingClientRect();
      return {
        columns: getComputedStyle(node).gridTemplateColumns.split(' ').length,
        overflow: node.scrollWidth - node.clientWidth,
        resetRatio: reset.width / body.width
      };
    });
    expect(examples.columns).toBe(2);
    expect(examples.overflow).toBeLessThanOrEqual(1);
    expect(examples.resetRatio).toBeGreaterThan(0.9);
  });
});

test.describe('popup layout on a small screen', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('stacks popup content in one column', async ({ page }) => {
    await openApp(page);

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    expect(await panelWidth(page, '.settings-panel')).toBeGreaterThan(340);
    expect((await gridInfo(page, '.settings-body')).columns).toBe(1);
    expect((await gridInfo(page, '.settings-body')).overflow).toBeLessThanOrEqual(1);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Menu' }).click();
    expect(await panelWidth(page, '#chapter-menu')).toBeGreaterThan(340);
    expect((await gridInfo(page, '.map-chapters')).columns).toBe(1);
    expect((await gridInfo(page, '.map-chapters')).overflow).toBeLessThanOrEqual(1);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Examples' }).click();
    expect(await panelWidth(page, '#example-library')).toBeGreaterThan(340);
    expect((await gridInfo(page, '.examples-body')).columns).toBe(1);
    expect((await gridInfo(page, '.examples-body')).overflow).toBeLessThanOrEqual(1);
  });
});
