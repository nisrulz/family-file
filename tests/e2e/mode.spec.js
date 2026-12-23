import { expect, openApp, test } from './fixtures.js';

test.describe('who the file is for', () => {
  test('asks after the start page and keeps Continue disabled until a choice', async ({ page }) => {
    await openApp(page);
    await page.locator('.wiz-nav .btn.primary').click();

    await expect(page.locator('#step-who h1')).toHaveText('Who are these details for?');
    await expect(page.locator('.wiz-nav .btn.primary')).toHaveText('Continue');
    await expect(page.locator('.wiz-nav .btn.primary')).toBeDisabled();
    const mask = await page.locator('.who-card .icon-user').evaluate((node) => {
      const style = getComputedStyle(node);
      return style.maskImage || style.webkitMaskImage || '';
    });
    expect(mask).toContain('url(');

    await page.getByRole('radio', { name: /^Myself/ }).check();
    await expect(page.locator('.wiz-nav .btn.primary')).toBeEnabled();
    await page.locator('.wiz-nav .btn.primary').click();

    await expect(page.locator('#step-basics-1 h1')).toHaveText('You');
    await expect(page.locator('#step-basics-1')).toContainText('Fill your own details');
    await expect(page.locator('.wiz-mode')).toContainText('Myself');
    await expect(page.locator('#field-first_relation')).toHaveCount(0);
    await expect(page.locator('#field-prepared_by')).toHaveCount(0);
    await expect(page.locator('#print-field-first_relation')).toHaveCount(0);
    await expect(page.locator('#print-field-prepared_by')).toHaveCount(0);
    await expect(page.locator('label[for="print-field-languages"]')).toHaveText(
      'Languages you speak'
    );

    await page.locator('#field-father_name').fill('Asha Rao');
    await expect(page.locator('#step-basics-1 h1')).toHaveText('Asha Rao');
    expect(await page.locator('.print-sheet .sum-meta').textContent()).toContain('Asha Rao');

    await expect(page.locator('.wiz-save')).toHaveText('Saved');
    await page.reload();
    await page.waitForSelector('#app[data-ready="1"]');
    await expect(page.locator('#step-basics-1 h1')).toHaveText('Asha Rao');
    await expect(page.locator('.wiz-mode')).toContainText('Myself');
    await expect(page.locator('#field-first_relation')).toHaveCount(0);
  });

  test('changes the mode in settings without losing answers', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-first_relation').fill('Father');
    await page.locator('#field-father_name').fill('Ramesh Kumar');
    await expect(page.locator('.wiz-save')).toHaveText('Saved');

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('radio', { name: 'Myself', exact: true }).check();
    await page.keyboard.press('Escape');

    await expect(page.locator('#step-basics-1 h1')).toHaveText('Ramesh Kumar');
    await expect(page.locator('.wiz-mode')).toContainText('Myself');
    await expect(page.locator('#step-basics-1')).toContainText('Fill your own details');
    await expect(page.locator('#field-first_relation')).toHaveCount(0);

    await page.getByRole('button', { name: 'Settings', exact: true }).click();
    await page.getByRole('radio', { name: 'Someone else', exact: true }).check();
    await page.keyboard.press('Escape');

    await expect(page.locator('#step-basics-1')).toContainText('Fill one side for each person');
    await expect(page.locator('#field-first_relation')).toHaveValue('Father');
  });

  test('returns to the question from the first form page', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');

    await page.getByRole('button', { name: 'Change' }).click();
    await expect(page.locator('#step-who h1')).toHaveText('Who are these details for?');
    await expect(page.locator('input[value="other"]')).toBeChecked();

    await page.getByRole('radio', { name: /^Myself/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();
    await expect(page.locator('#step-basics-1 h1')).toHaveText('Ramesh');
    await expect(page.locator('#field-first_relation')).toHaveCount(0);
  });

  test('asks first on a direct link to a form page', async ({ page }) => {
    await page.goto('/index.html#step=list-meds');
    await page.waitForSelector('#app[data-ready="1"]');

    await expect(page.locator('#step-who h1')).toHaveText('Who are these details for?');
    await page.getByRole('radio', { name: /^Someone else/ }).check();
    await page.locator('.wiz-nav .btn.primary').click();

    await expect(page.locator('.wiz-card h1')).toHaveText('Medicines');
    await expect(page.locator('.wiz-card [data-list="meds"]')).toBeVisible();
    await expect(page).toHaveURL(/#step=list-meds$/);
  });

  test('loads the self example with self questions and print copy', async ({ page }) => {
    await openApp(page);
    page.on('dialog', (dialog) => dialog.accept());

    await page.getByRole('button', { name: 'Examples' }).click();
    await page
      .getByRole('button', { name: 'Load example: Single parent with a guardian plan' })
      .click();

    await expect(page.locator('#field-father_name')).toHaveValue('Rohit Deshmukh');
    await expect(page.locator('#field-first_relation')).toHaveCount(0);
    await expect(page.locator('#print-field-prepared_by')).toHaveCount(0);
    await expect(page.locator('.wiz-mode')).toContainText('Myself');
    expect(await page.locator('.print-sheet .sum-meta').textContent()).toContain('Rohit Deshmukh');
  });
});
