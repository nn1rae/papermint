import { expect, test } from '@playwright/test';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';

test('office acoustics settings persist, collapse cleanly, reset without touching cases, and show OS reduced-motion note', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 860 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  // Seed one completed case so we can verify Reset settings never deletes progress.
  await page.evaluate((key) => {
    localStorage.setItem(key, JSON.stringify({ 'demo-case': { score: 91 } }));
  }, CASE_RESULTS_STORAGE_KEY);

  await page.getByRole('button', { name: 'Settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Settings' });
  await expect(dialog).toBeVisible();

  // At defaults, Reset settings is disabled, and the live OS reduced-motion note is shown.
  const reset = dialog.getByRole('button', { name: 'Reset settings' });
  await expect(reset).toBeDisabled();
  await expect(dialog.getByText('Off already — your device asks for less motion.')).toBeVisible();

  // Adjust per-channel sound controls and acoustics.
  await dialog.getByLabel('Volume').fill('75');
  await dialog.getByLabel('At the desk').fill('50');
  await dialog.getByLabel('Atmosphere level').fill('60');
  await dialog.getByLabel('Outside the window').selectOption('no-thunder');
  await dialog.getByLabel('Voice level').fill('85');
  await dialog.getByLabel('Softer stamps and thunder').check();
  await expect(reset).toBeEnabled();

  if (process.env.SHOT) {
    await page.screenshot({ path: `${process.env.SHOT}/settings-desktop.png` });
  }

  // Reload and verify every new setting persisted.
  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(dialog.getByLabel('Volume')).toHaveValue('75');
  await expect(dialog.getByLabel('At the desk')).toHaveValue('50');
  await expect(dialog.getByLabel('Atmosphere level')).toHaveValue('60');
  await expect(dialog.getByLabel('Outside the window')).toHaveValue('no-thunder');
  await expect(dialog.getByLabel('Voice level')).toHaveValue('85');
  await expect(dialog.getByLabel('Softer stamps and thunder')).toBeChecked();

  // Dragging Atmosphere level to 0% disables Outside the window cleanly.
  await dialog.getByLabel('Atmosphere level').fill('0');
  await expect(dialog.getByLabel('Outside the window')).toBeDisabled();
  await dialog.getByLabel('Atmosphere level').fill('60');
  await expect(dialog.getByLabel('Outside the window')).toBeEnabled();

  // Unchecking Room atmosphere / Interview voices hides their sub-controls cleanly.
  await dialog.getByLabel('Room atmosphere').uncheck();
  await expect(dialog.getByLabel('Atmosphere level')).toHaveCount(0);
  await expect(dialog.getByLabel('Outside the window')).toHaveCount(0);
  await dialog.getByLabel('Interview voices').uncheck();
  await expect(dialog.getByLabel('Voice level')).toHaveCount(0);
  await dialog.getByLabel('Room atmosphere').check();
  await dialog.getByLabel('Interview voices').check();

  // Checking Sound off disables audio sub-controls while keeping the radiator secret clickable.
  await dialog.getByLabel('Sound').uncheck();
  await expect(dialog.getByLabel('At the desk')).toBeDisabled();
  await expect(dialog.getByLabel('Outside the window')).toBeDisabled();
  await expect(dialog.getByLabel('Softer stamps and thunder')).toBeDisabled();
  await dialog.getByRole('button', { name: 'radiator' }).click();
  await expect(page.locator('.secret-note')).toContainText('Clank.');

  // Reset settings restores defaults, moves focus to Close, and keeps saved case results intact.
  await reset.click();
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
  await expect(dialog.getByText('Settings returned to defaults.')).toBeVisible();
  await expect(reset).toBeDisabled();
  await expect(dialog.getByLabel('Sound')).toBeChecked();
  await expect(dialog.getByLabel('Volume')).toHaveValue('100');
  await expect(dialog.getByLabel('At the desk')).toHaveValue('100');
  await expect(dialog.getByLabel('Outside the window')).toHaveValue('all');
  await expect(dialog.getByLabel('Softer stamps and thunder')).not.toBeChecked();

  const savedResults = await page.evaluate((key) => localStorage.getItem(key), CASE_RESULTS_STORAGE_KEY);
  expect(savedResults).toContain('demo-case');
});

test('settings dialog stays overflow-free on a 320px phone with larger text and keeps sticky footer in view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Settings' });
  await dialog.getByLabel('Larger text').check();
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeInViewport();
  if (process.env.SHOT) {
    await page.screenshot({ path: `${process.env.SHOT}/settings-phone.png` });
  }
});
