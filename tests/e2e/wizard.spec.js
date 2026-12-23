import { expect, openApp, test } from './fixtures.js';

test.describe('wizard', () => {
  test('opens on a short welcome screen with no page scroll', async ({ page }) => {
    await openApp(page);

    await expect(page).toHaveTitle('Family File — everything your family needs to know');
    await expect(page.locator('#step-welcome h1')).toHaveText('Family File');
    await expect(page.locator('.wiz-nav .btn.primary')).toHaveText('Start');

    const scroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(scroll).toBeLessThanOrEqual(1);
  });

  test('shows the brand logo and loads line icons from their SVG files', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const logo = page.locator('.wiz-brand .brand-mark-logo');
    await expect(logo).toHaveCount(1);
    await expect(logo).toBeVisible();
    const mask = await logo.evaluate((node) => {
      const style = getComputedStyle(node);
      return style.maskImage || style.webkitMaskImage;
    });
    expect(mask).toContain('url(');

    const missing = await page.$$eval('.wiz-root .icon', (nodes) =>
      nodes
        .filter((node) => {
          const style = getComputedStyle(node);
          const mask = style.maskImage || style.webkitMaskImage || '';
          return !mask.includes('url(');
        })
        .map((node) => node.className)
    );
    expect(missing).toEqual([]);
  });

  test('moves forward and back with large buttons', async ({ page }) => {
    await openApp(page);
    await page.locator('.wiz-nav .btn.primary').click();

    await expect(page.locator('.wiz-card h1')).toHaveText('Who are these details for?');
    await expect(page.locator('.wiz-nav .btn.primary')).toBeDisabled();
    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await expect(page.locator('.wiz-nav .btn.primary')).toBeEnabled();
    await page.locator('.wiz-nav .btn.primary').click();

    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1');
    await expect(page.locator('.wiz-nav .wiz-chapter > span')).toHaveText('Chapter 1 of 19');
    await expect(page.locator('.wiz-page')).toHaveCount(0);

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1, continued');

    await page.locator('.wiz-nav .btn.ghost').click();
    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1');
  });

  test('shows each page in a card that fits the screen', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const card = await page.locator('.wiz-card').boundingBox();
    expect(card.width).toBeGreaterThanOrEqual(page.viewportSize().width - 1);

    const body = page.locator('.wiz-body');
    const sizes = await body.evaluate((node) => ({
      client: node.clientHeight,
      scroll: node.scrollHeight
    }));
    expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 2);
  });

  test('opens the contents menu and jumps to a chapter', async ({ page }) => {
    await openApp(page, '#step=welcome');

    await page.getByRole('button', { name: 'Contents' }).click();
    await expect(page.locator('.menu-panel')).toBeVisible();
    await expect(page.locator('.menu-item')).toHaveCount(21);

    await page.locator('.menu-item', { hasText: 'Health and medical' }).click();
    await expect(page.locator('.wiz-nav .wiz-chapter > span')).toHaveText('Chapter 2 of 19');
    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1');
  });

  test('keeps settings in their own top-bar popup', async ({ page }) => {
    await openApp(page);

    await page.getByRole('button', { name: 'Contents' }).click();
    await expect(page.getByRole('button', { name: 'Export backup' })).toBeHidden();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await expect(page.locator('#settings-title')).toHaveText('Settings');
    await expect(page.getByRole('button', { name: 'Export backup' })).toBeVisible();
    await expect(page.locator('.menu-list')).toBeHidden();

    await page.keyboard.press('Escape');
    await expect(page.locator('#settings-title')).toBeHidden();
  });

  test('uses the name on later pages once it is entered', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh Kumar');

    await expect(page.locator('.wiz-card h1')).toHaveText('Ramesh Kumar');

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('.wiz-card h1')).toHaveText('Ramesh Kumar');
    await expect(page.locator('.wiz-card h1')).not.toContainText('continued');
  });

  test('closes the menu with Escape', async ({ page }) => {
    await openApp(page);
    await page.getByRole('button', { name: 'Contents' }).click();
    await page.keyboard.press('Escape');
    await expect(page.locator('.menu-panel')).toBeHidden();
  });

  test('uses generic words, not father and mother', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1');
    const text = await page.locator('.wiz-card').innerText();
    expect(text).not.toMatch(/father/i);
    expect(text).not.toMatch(/mother/i);
  });

  test('can go straight to a step with a link', async ({ page }) => {
    await openApp(page, '#step=list-meds');
    await expect(page.locator('.wiz-card h1')).toHaveText('Medicines');
    await expect(page.locator('.wiz-card [data-list="meds"]')).toBeVisible();
  });

  test('follows the hash when it changes', async ({ page }) => {
    await openApp(page, '#step=welcome');
    await page.evaluate(() => {
      window.location.hash = '#step=list-identity-1';
    });
    await expect(page.locator('.wiz-card h1')).toHaveText('Identity documents (1 of 3)');
  });
});
