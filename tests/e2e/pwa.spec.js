import { expect, openApp, test } from './fixtures.js';

test.describe('brand and PWA', () => {
  test('uses the shared BrandMark with logo on welcome and top bar', async ({ page }) => {
    await openApp(page);

    await expect(page.locator('.brand-mark')).toHaveCount(1);
    await expect(page.locator('.wiz-brand .brand-mark')).toHaveCount(0);
    await expect(page.locator('.wiz-brand')).toHaveClass(/is-empty/);
    await expect(page.locator('#step-welcome .brand-mark-name')).toHaveText('Family File');

    const logo = page.locator('#step-welcome .brand-mark-logo');
    await expect(logo).toBeVisible();
    const logoStyle = await logo.evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        mask: style.maskImage || style.webkitMaskImage,
        background: style.backgroundColor,
        parentBackground: getComputedStyle(node.parentElement).backgroundColor
      };
    });
    expect(logoStyle.mask).toContain('url(');
    expect(logoStyle.background).toBe('rgb(0, 191, 178)');
    expect(logoStyle.parentBackground).toBe('rgba(0, 0, 0, 0)');
    await expect(page.locator('.wiz-nav .wiz-save')).toHaveText('Saved');
    await expect(page.locator('.wiz-brand .wiz-save')).toHaveCount(0);
    const favicon = page.locator('link[rel="icon"]');
    await expect(favicon).toHaveAttribute('type', 'image/svg+xml');
    expect(await favicon.getAttribute('href')).toMatch(/logo|data:image\/svg\+xml/);
  });

  test('provides a manifest with installable icons', async ({ page }) => {
    await openApp(page);

    const result = await page.evaluate(async () => {
      const link = document.querySelector('link[rel="manifest"]');
      const response = await fetch(link.href);
      const manifest = await response.json();
      const icons = [];
      for (const icon of manifest.icons) {
        const iconResponse = await fetch(new URL(icon.src, link.href));
        icons.push({
          sizes: icon.sizes,
          purpose: icon.purpose,
          ok: iconResponse.ok,
          type: iconResponse.headers.get('content-type')
        });
      }
      return { status: response.status, manifest, icons };
    });

    expect(result.status).toBe(200);
    expect(result.manifest.name).toBe('Family File');
    expect(result.manifest.short_name).toBe('Family File');
    expect(result.manifest.start_url).toBe('./');
    expect(result.manifest.display).toBe('standalone');
    expect(result.icons.every((icon) => icon.ok)).toBe(true);
    expect(result.icons.every((icon) => icon.type.includes('image/png'))).toBe(true);
    expect(result.icons.some((icon) => icon.sizes === '192x192')).toBe(true);
    expect(result.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'maskable')).toBe(
      true
    );
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  });

  test('shows the top-bar brand only away from the welcome screen', async ({ page }) => {
    await openApp(page);
    await expect(page.locator('.wiz-brand .brand-mark')).toHaveCount(0);

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('.wiz-brand .brand-mark')).toHaveCount(1);
    await expect(page.locator('.wiz-brand .brand-mark-name')).toHaveText('Family File');
  });

  test('registers the offline service worker', async ({ page }) => {
    await openApp(page);

    const registration = await page.evaluate(() =>
      navigator.serviceWorker.ready.then((reg) => ({
        active: !!reg.active,
        scope: reg.scope
      }))
    );
    expect(registration.active).toBe(true);
    expect(registration.scope).toContain('/');
    const cacheNames = await page.evaluate(() => caches.keys());
    expect(cacheNames).toContain('family-file-shell-v1');
  });
});
