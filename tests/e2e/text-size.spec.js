import { expect, openApp, test } from './fixtures.js';

test.describe('text size', () => {
  test('grows and shrinks the text from the top bar', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const input = page.locator('#field-father_name');
    const before = await input.evaluate((node) => getComputedStyle(node).fontSize);

    await page.getByRole('button', { name: 'Bigger text' }).click();
    const afterUp = await input.evaluate((node) => getComputedStyle(node).fontSize);
    expect(parseFloat(afterUp)).toBeGreaterThan(parseFloat(before));

    await page.getByRole('button', { name: 'Smaller text' }).click();
    const afterDown = await input.evaluate((node) => getComputedStyle(node).fontSize);
    expect(afterDown).toBe(before);
  });

  test('stops at the smallest and largest size', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const smaller = page.getByRole('button', { name: 'Smaller text' });
    const bigger = page.getByRole('button', { name: 'Bigger text' });

    await smaller.click();
    await expect(smaller).toBeDisabled();

    for (let i = 0; i < 5; i += 1) await bigger.click();
    await expect(bigger).toBeDisabled();
  });

  test('scrolls the page card inside when text is large', async ({ page }) => {
    await openApp(page);

    const bigger = page.getByRole('button', { name: 'Bigger text' });
    for (let i = 0; i < 4; i += 1) await bigger.click();

    const card = page.locator('#step-welcome');
    const sizes = await card.evaluate((node) => ({
      client: node.clientHeight,
      scroll: node.scrollHeight,
      overflowY: getComputedStyle(node).overflowY
    }));

    expect(sizes.overflowY).toBe('auto');
    expect(sizes.scroll).toBeGreaterThan(sizes.client);

    await card.evaluate((node) => {
      node.scrollTop = node.scrollHeight;
    });
    const scrolled = await card.evaluate((node) => node.scrollTop);
    expect(scrolled).toBeGreaterThan(0);

    const pageScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(pageScroll).toBeLessThanOrEqual(1);
  });

  test('remembers the choice after a reload', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await page.getByRole('button', { name: 'Bigger text' }).click();
    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');

    const scale = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--ts').trim()
    );
    expect(scale).toBe('1.1');
  });
});
