import { expect, openApp, test } from './fixtures.js';

test.describe('keyboard and accessibility', () => {
  test('shows a skip link on first Tab', async ({ page }) => {
    await openApp(page);

    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    const box = await page.locator('.skip-link').boundingBox();
    expect(box.y).toBeGreaterThanOrEqual(0);
    await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main-content');
  });

  test('moves between steps and opens the content map with shortcuts', async ({ page }) => {
    await openApp(page);

    await page.keyboard.press('Control+Enter');
    await expect(page.locator('.wiz-card h1')).toHaveText('Who are these details for?');
    await expect(page.locator('.wiz-nav .btn.primary')).toBeDisabled();

    await page.keyboard.press('Alt+B');
    await expect(page.locator('.wiz-card h1')).toHaveText('Family File');

    await page.keyboard.press('Alt+N');
    await expect(page.locator('.wiz-card h1')).toHaveText('Who are these details for?');
    await page.keyboard.press('Alt+N');
    await expect(page.locator('.wiz-card h1')).toHaveText('Who are these details for?');

    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('.wiz-card h1')).toHaveText('Person 1');

    await page.keyboard.press('Alt+C');
    await expect(page.locator('.menu-panel')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.menu-panel')).toBeHidden();
  });

  test('does not run shortcuts or steal focus while typing', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const name = page.locator('#field-father_name');
    await name.click();
    await page.keyboard.type('Asha');
    await page.keyboard.press('Alt+N');

    await expect(page.locator('#step-basics-1')).toBeVisible();
    await expect(name).toHaveValue('Asha');
    await expect(name).toBeFocused();
  });

  test('exposes labels, expanded state and shortcut hints', async ({ page }) => {
    await openApp(page);

    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
      'title',
      'Switch to light theme'
    );
    await expect(page.locator('.wiz-nav .btn.primary')).toHaveAttribute(
      'aria-keyshortcuts',
      'Alt+N Control+Enter Meta+Enter'
    );
    await expect(page.locator('.wiz-nav .btn.ghost')).toHaveAttribute('aria-keyshortcuts', 'Alt+B');

    const contents = page.getByRole('button', { name: 'Contents' });
    await expect(contents).toHaveAttribute('aria-expanded', 'false');
    await contents.click();
    await expect(contents).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(contents).toHaveAttribute('aria-expanded', 'false');
    await expect(contents).toBeFocused();

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await expect(page.locator('.shortcut-list')).toContainText('Alt');
    await expect(page.locator('.shortcut-list')).toContainText('Next step');
  });
});
