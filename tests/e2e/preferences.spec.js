import { expect, openApp, test } from './fixtures.js';

test.describe('preferences', () => {
  test('starts in the dark theme', async ({ page }) => {
    await openApp(page);

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#12161b');
    const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(background).toBe('rgb(18, 22, 27)');
    const card = await page
      .locator('.wiz-card')
      .evaluate((node) => getComputedStyle(node).backgroundColor);
    expect(card).toBe('rgb(28, 34, 41)');
    const palette = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return ['sea', 'stormy', 'teal', 'cream', 'plum'].map((name) =>
        style.getPropertyValue('--palette-' + name).trim().toLowerCase()
      );
    });
    expect(palette).toEqual(['#00bfb2', '#1a5e63', '#028090', '#f0f3bd', '#c64191']);
    const contrast = await page.evaluate(() => {
      const parse = (value) => value.match(/\d+/g).slice(0, 3).map(Number);
      const lum = (rgb) => {
        const channels = rgb.map((channel) => {
          const value = channel / 255;
          return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
      };
      const ratio = (a, b) => {
        const first = lum(parse(a));
        const second = lum(parse(b));
        return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      };
      const bodyStyle = getComputedStyle(document.body);
      const cardStyle = getComputedStyle(document.querySelector('.wiz-card'));
      return {
        body: ratio(bodyStyle.color, bodyStyle.backgroundColor),
        card: ratio(cardStyle.color, cardStyle.backgroundColor)
      };
    });
    expect(contrast.body).toBeGreaterThanOrEqual(7);
    expect(contrast.card).toBeGreaterThanOrEqual(7);
  });

  test('uses Light Sea Green for add actions in dark and light themes', async ({ page }) => {
    await openApp(page, '#step=custom-basics');
    const add = page.locator('.wiz-root .custom-add');
    let colors = await add.evaluate((node) => {
      const style = getComputedStyle(node);
      return { background: style.backgroundColor, color: style.color };
    });
    expect(colors.background).toBe('rgb(35, 45, 53)');
    expect(colors.color).toBe('rgb(121, 230, 220)');

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    colors = await add.evaluate((node) => {
      const style = getComputedStyle(node);
      return { background: style.backgroundColor, color: style.color };
    });
    expect(colors.background).toBe('rgb(0, 191, 178)');
    expect(colors.color).toBe('rgb(11, 47, 53)');
  });

  test('switches to the light theme and remembers it after reload', async ({ page }) => {
    await openApp(page);

    await page.getByRole('button', { name: 'Switch to light theme' }).click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#ffffff');
    const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(background).toBe('rgb(255, 255, 255)');
    const card = await page
      .locator('.wiz-card')
      .evaluate((node) => getComputedStyle(node).backgroundColor);
    expect(card).toBe('rgb(255, 255, 255)');
    await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute(
      'title',
      'Switch to dark theme'
    );

    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});
