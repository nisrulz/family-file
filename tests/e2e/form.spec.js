import { expect, openApp, test } from './fixtures.js';

test.describe('form entry', () => {
  test('every empty field in the print sheet shows a hint', async ({ page }) => {
    await openApp(page);

    const missing = await page.$$eval(
      '.print-sheet input:not([type="checkbox"]), .print-sheet textarea',
      (nodes) =>
        nodes
          .filter((node) => !node.getAttribute('placeholder'))
          .map((node) => node.id || node.getAttribute('aria-label') || node.className)
    );

    expect(missing).toEqual([]);
  });

  test('typing fills the field and updates the summary', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const name = page.locator('#field-father_name');
    await expect(name).toHaveAttribute('placeholder', 'Ramesh Kumar');
    await name.fill('Ramesh Kumar');

    await page.locator('#field-father_blood').selectOption('B+');
    await page.locator('#field-first_relation').fill('Father');

    await page.locator('.wiz-nav .btn.primary').click();
    await page.locator('.wiz-nav .btn.ghost').click();

    await expect(name).toHaveValue('Ramesh Kumar');
    await expect(page.locator('.print-sheet #summary h1')).toHaveText('Ramesh Kumar');
    await expect(page.locator('.print-sheet #summary')).toContainText('Blood group B+');
  });

  test('shows the info tooltip on click', async ({ page }) => {
    await openApp(page, '#step=basics-1');

    const tip = page.locator('.wiz-card .tip').first();
    const pop = tip.locator('.tip-pop');

    await expect(pop).toBeHidden();
    await tip.locator('.tip-btn').click();
    await expect(pop).toBeVisible();
    await expect(pop).toContainText('Aadhaar');

    await tip.locator('.tip-btn').click();
    await expect(tip.locator('.tip-btn')).toHaveAttribute('aria-expanded', 'false');
    await page.mouse.move(0, 0);
    await expect(pop).toBeHidden();
  });

  test('adds and removes a medicine row', async ({ page }) => {
    await openApp(page, '#step=list-meds');

    const meds = page.locator('.wiz-card [data-list="meds"]');
    await expect(meds.locator('.row')).toHaveCount(0);

    await meds.locator('.add').click();
    const row = meds.locator('.row').first();
    await row.locator('input').nth(1).fill('Telma 40');
    await row.locator('input').nth(2).fill('40 mg');

    await expect(meds.locator('.row')).toHaveCount(1);

    await row.hover();
    await row.locator('.row-del').click();
    await expect(meds.locator('.row')).toHaveCount(0);
  });

  test('accepts your own detail rows', async ({ page }) => {
    await openApp(page, '#step=custom-basics');

    const custom = page.locator('.wiz-card .custom');
    await custom.locator('.custom-add').click();
    await custom.locator('.custom-row input').fill('Preferred name');
    await custom.locator('.custom-row textarea').fill('Papa and Mummy');

    await expect(custom.locator('.custom-row input')).toHaveValue('Preferred name');
    await expect(custom.locator('.custom-row textarea')).toHaveValue('Papa and Mummy');
  });

  test('keeps values when moving between steps', async ({ page }) => {
    await openApp(page, '#step=basics-1');
    await page.locator('#field-father_name').fill('Ramesh');

    for (let i = 0; i < 3; i += 1) await page.locator('.wiz-nav .btn.primary').click();
    for (let i = 0; i < 3; i += 1) await page.locator('.wiz-nav .btn.ghost').click();

    await expect(page.locator('#field-father_name')).toHaveValue('Ramesh');
  });
});
