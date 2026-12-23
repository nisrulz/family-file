import { expect, openApp, test } from './fixtures.js';

test.describe('security and robustness', () => {
  test('loads under the CSP without inline handlers', async ({ page }) => {
    const violations = [];
    page.on('console', (message) => {
      if (/Content Security Policy/i.test(message.text())) violations.push(message.text());
    });
    await openApp(page);

    const meta = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    expect(meta).toContain("default-src 'self'");
    expect(meta).toContain("style-src 'self'");
    expect(await page.locator('[onclick], [onerror], [onload]').count()).toBe(0);
    expect(violations).toEqual([]);
  });

  test('escapes form values as text', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    const payload = '<img src=x onerror="window.__xss=1">';

    await page.locator('#field-father_name').fill(payload);

    await expect(page.locator('.wiz-card h1')).toHaveText(payload);
    await expect(page.locator('.wiz-card img')).toHaveCount(0);
    await expect(page.locator('.print-sheet img')).toHaveCount(0);
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  });

  test('treats an imported backup as untrusted input', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    const payload = '<script>window.__xss=1</script>';

    await page.locator('input[type="file"]').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(
        JSON.stringify({
          version: 2,
          form: { father_name: payload },
          lists: { not_a_list: [{ why: 'bad' }] },
          custom: { not_a_section: [{ label: 'bad', value: 'bad' }] }
        })
      )
    });

    await expect(page.locator('#field-father_name')).toHaveValue(payload);
    await expect(page.locator('.wiz-card script')).toHaveCount(0);
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  });

  test('reports blocked storage and stays usable with export', async ({ page }) => {
    await page.addInitScript(() => {
      Storage.prototype.setItem = function blocked() {
        throw new DOMException('QuotaExceededError');
      };
    });
    await openApp(page);

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('#step-who')).toBeVisible();
    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();
    await page.locator('#field-father_name').fill('Asha');

    const alert = page.locator('.storage-error');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Your browser blocked saving');
    await expect(page.locator('.wiz-save')).toHaveText('Not saved');

    const downloadPromise = page.waitForEvent('download');
    await alert.getByRole('button', { name: 'Export backup' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('emergency-info-');

    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('#step-basics-2')).toBeVisible();
    await expect(page.locator('#field-father_phone')).toBeVisible();
  });
});
