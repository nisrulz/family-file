import { expect, openApp, openSelfMode, test } from './fixtures.js';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { buildSteps } from '../../src/lib/wizard.js';

const STEP_IDS = buildSteps(SECTIONS, LISTS).map((step) => step.id);

async function controlBox(page, id) {
  return page.locator(id).evaluate((node) => {
    const box = node.getBoundingClientRect();
    return { top: box.top, height: box.height };
  });
}

async function expectSameRow(page, firstId, secondId) {
  const first = await controlBox(page, firstId);
  const second = await controlBox(page, secondId);
  expect(Math.abs(first.top - second.top)).toBeLessThanOrEqual(1);
  expect(Math.abs(first.height - second.height)).toBeLessThanOrEqual(1);
}

async function expectFits(page) {
  const metrics = await page.evaluate(() => {
    const card = document.querySelector('.wiz-card');
    const body = document.querySelector('.wiz-body');
    return {
      docY: document.documentElement.scrollHeight - window.innerHeight,
      docX: document.documentElement.scrollWidth - window.innerWidth,
      cardBottom: card ? card.getBoundingClientRect().bottom - window.innerHeight : 0,
      bodyX: body ? body.scrollWidth - body.clientWidth : 0
    };
  });
  expect(metrics.docY).toBeLessThanOrEqual(1);
  expect(metrics.docX).toBeLessThanOrEqual(1);
  expect(metrics.cardBottom).toBeLessThanOrEqual(1);
  expect(metrics.bodyX).toBeLessThanOrEqual(1);
}

async function expectEveryStepFits(page) {
  for (const id of STEP_IDS) {
    await page.evaluate((hash) => {
      window.location.hash = hash;
    }, '#step=' + id);
    await page.waitForSelector('#step-' + id);
    await expectFits(page);
  }
}



test.describe('layout', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('separates the page title from the scrolling body', async ({ page }) => {
    await openApp(page, '#step=medical-7');

    const head = page.locator('#step-medical-7 .wiz-page-head');
    await expect(head.locator('h1')).toHaveText('Health insurance');
    const layout = await head.evaluate((node) => {
      const style = getComputedStyle(node);
      const body = node.nextElementSibling.getBoundingClientRect();
      return {
        border: parseFloat(style.borderBottomWidth),
        borderStyle: style.borderBottomStyle,
        headBottom: Math.round(node.getBoundingClientRect().bottom),
        bodyTop: Math.round(body.top)
      };
    });
    expect(layout.border).toBeGreaterThan(0);
    expect(layout.borderStyle).not.toBe('none');
    expect(layout.bodyTop).toBeGreaterThanOrEqual(layout.headBottom);
  });

  test('aligns controls in the same grid row', async ({ page }) => {
    await openApp(page, '#step=basics-5');

    await expectSameRow(page, '#field-living', '#field-languages');
    await expectSameRow(page, '#field-living', '#field-english');
    await expectSameRow(page, '#field-med_decider', '#field-prepared_by');
  });

  test('aligns controls when a label wraps at large text', async ({ page }) => {
    await page.setViewportSize({ width: 730, height: 900 });
    await page.addInitScript(() => {
      localStorage.setItem('family-file-prefs', JSON.stringify({ textScale: 1.4 }));
    });
    await openApp(page, '#step=contacts-1');

    const labels = await page.evaluate(() => {
      const height = (id) =>
        document.querySelector(id).closest('.field').querySelector('.lbl').getBoundingClientRect().height;
      return {
        long: height('#field-n_power'),
        short: height('#field-n_water')
      };
    });
    expect(labels.long).toBeGreaterThan(labels.short);

    await expectSameRow(page, '#field-n_power', '#field-n_water');
  });

  test('centers the select arrow at every text size', async ({ page }) => {
    await openApp(page, '#step=basics-5');

    const select = page.locator('#field-english');
    const bigger = page.getByRole('button', { name: 'Bigger text' });

    for (let i = 0; i < 4; i += 1) await bigger.click();

    const position = await select.evaluate((node) => getComputedStyle(node).backgroundPosition);
    const vertical = position.split(',').map((part) => part.trim().split(/\s+/).at(-1));
    expect(vertical).toEqual(['50%', '50%']);
  });

  test('shows the renamed English option for saved data', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('family-file-v2', JSON.stringify({ form: { english: 'Some' } }));
    });
    await openApp(page, '#step=basics-5');

    await expect(page.locator('#field-english')).toHaveValue('Little');
    await expect(page.locator('#field-english option:checked')).toHaveText('Little');
  });

  test('fits every wizard page in the window', async ({ page }) => {
    await openApp(page, '#step=welcome');
    await expectEveryStepFits(page);
  });

  test('fits every self-mode wizard page in the window', async ({ page }) => {
    await openSelfMode(page);
    await expectEveryStepFits(page);
  });

  test('aligns print sheet controls in a grid row', async ({ page }) => {
    await openApp(page, '#step=basics-5');
    await page.emulateMedia({ media: 'print' });

    await expectSameRow(page, '#print-field-med_decider', '#print-field-prepared_by');
  });
});

test.describe('layout on a small screen', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('fits every wizard page in the window', async ({ page }) => {
    await openApp(page, '#step=welcome');
    await expectEveryStepFits(page);
  });

  test('fits every self-mode wizard page in the window', async ({ page }) => {
    await openSelfMode(page);
    await expectEveryStepFits(page);
  });
});
