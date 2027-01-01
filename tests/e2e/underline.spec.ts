import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { GameState } from '../../src/engine/types';
import { openTab } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const key = `due-diligence:state:v1:${caseDef.id}`;
const pins = [...new Set(buildPinRegistry(caseDef).values())]
  .filter((pin) => caseDef.initialDocumentIds.includes(pin.sourceId))
  .sort((a, b) => b.text.length - a.text.length)
  .slice(0, 2)
  .map((pin, i) => ({ ...pin, x: i * 292, y: 48, groupId: null, note: '', pinnedAtSlot: 0 }));
const { claims, evidence, impacts } = caseDef.statementParts;
const state: GameState = {
  ...createInitialGameState(caseDef),
  hasCompletedIntro: true,
  pins,
  findings: [{
    id: 'finding-1', pinIds: pins.map((pin) => pin.pinId), claimPartId: claims[0].id, evidencePartId: evidence[0].id,
    impactPartId: impacts[0].id, likelihood: 'low', impact: 'low', csfFunction: 'PR', confidence: 'certain',
  }],
};

for (const [name, viewport] of [['desktop', { width: 1280, height: 800 }], ['phone', { width: 375, height: 812 }]] as const) {
  test(`underlines a part of a long pin on a ${name}, and keeps it`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(([k, v]) => localStorage.getItem(k) ?? localStorage.setItem(k, v), [key, JSON.stringify(state)]);
    await page.goto(`/#case=${caseDef.id}`);
    await openTab(page, 'Report');
    await page.locator('.report__tab').first().click();
    const card = page.locator('.clip').first();
    await card.getByRole('button', { name: /^Underline/ }).click();
    const words = card.locator('.clip__word');
    await words.nth(4).click();
    await words.nth(7).focus();
    await page.keyboard.press('Enter');
    await expect(card.locator('.pen')).toHaveCount(4);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/open-${name}.png`, fullPage: true });
    await card.getByRole('button', { name: /^Done/ }).click();
    const line = card.locator('u.pen--certain');
    const said = (await line.textContent())!;
    expect(said.split(' ')).toHaveLength(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/done-${name}.png`, fullPage: true });

    await page.reload();
    await openTab(page, 'Report');
    await page.locator('.report__tab').first().click();
    await expect(line).toHaveText(said);
    await page.locator('.report__tab--verdict').click();
    await page.locator('.verdict__row').first().click();
    await expect(page.locator('.verdict__open u')).toHaveText(said);
  });
}
