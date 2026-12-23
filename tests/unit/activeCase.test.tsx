import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { DocumentSheet } from '../../src/components/DocumentSheet';
import { decodeCaseSolution } from '../../src/engine/codec';
import { validateCase } from '../../src/engine/validator';

describe('Playable case pool validation and pre-debrief neutrality', () => {
  it('ships every case solution pre-encoded in the build bundle without plaintext leaks', () => {
    expect(PLAYABLE_CASES.length).toBeGreaterThanOrEqual(1);
    const distAssetsDir = path.join(process.cwd(), 'dist', 'assets');
    const jsBundles = fs.existsSync(distAssetsDir)
      ? fs
          .readdirSync(distAssetsDir)
          .filter((f) => f.endsWith('.js'))
          .map((file) => fs.readFileSync(path.join(distAssetsDir, file), 'utf8'))
      : [];

    for (const caseDef of PLAYABLE_CASES) {
      expect(caseDef.encodedSolution.startsWith('dd1:')).toBe(true);
      if (jsBundles.length > 0) {
        const solution = decodeCaseSolution(caseDef.encodedSolution);
        for (const bundleText of jsBundles) {
          expect(bundleText).not.toContain(solution.verdict.modelRationale.slice(0, 48));
          if (solution.aftermath) {
            expect(bundleText).not.toContain(solution.aftermath.approve.body[0].slice(0, 48));
          }
          for (const c of solution.clauses!) {
            expect(bundleText).not.toContain(c.explanation.slice(0, 40));
          }
          for (const f of solution.findings) {
            expect(bundleText).not.toContain(f.debriefNarrative.slice(0, 48));
            expect(bundleText).not.toContain(f.likelihoodReason);
            expect(bundleText).not.toContain(f.impactReason);
          }
        }
      }
    }
  });

  it('validates all referenced IDs, independent evidence sources, and route with >=2 spare slots for every case', () => {
    for (const caseDef of PLAYABLE_CASES) {
      const result = validateCase(caseDef);

      for (const check of result.findingChecks) {
        if (!check.passed) {
          throw new Error(`FAIL ${caseDef.id}/${check.findingId}: ${check.errorCodes.join(',')}`);
        }
      }

      if (!result.valid) {
        throw new Error(`VALIDATOR_FAIL ${caseDef.id}: ${result.errors.join(' | ')}`);
      }

      expect(result.valid).toBe(true);
      expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(2);
      expect(result.totalOptionalActionCost).toBeGreaterThan(result.totalSlots);
    }
  });

  it('contains nothing in rendered document DOM before debrief that separates important evidence from routine content', () => {
    for (const caseDef of PLAYABLE_CASES) {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      const findingPinIds = new Set(
        solution.findings.flatMap((f) => f.evidenceGroups.flatMap((g) => g.pinIds))
      );

      for (const doc of caseDef.documents) {
        const html = renderToStaticMarkup(
          <DocumentSheet
            document={doc}
            pinnedIds={new Set()}
            onTogglePin={() => {}}
            onClose={() => {}}
            onOpenBoard={() => {}}
          />
        );

        const container = document.createElement('div');
        container.innerHTML = html;

        const pinElements = Array.from(container.querySelectorAll('[data-pin-id]'));
        expect(pinElements.length).toBeGreaterThan(0);

        for (const el of pinElements) {
          const pinId = el.getAttribute('data-pin-id')!;
          for (const attr of el.getAttributeNames()) {
            expect(attr).not.toMatch(/clue|finding|important|hint|secret|answer|herring/i);
          }
          expect(pinId).not.toMatch(/clue|finding|important|hint|secret|answer|herring/i);

          const sameContainerPeers = pinElements.filter(
            (peer) => peer.tagName === el.tagName && peer.parentElement === el.parentElement
          );
          const importantPeers = sameContainerPeers.filter((p) =>
            findingPinIds.has(p.getAttribute('data-pin-id')!)
          );
          const fillerPeers = sameContainerPeers.filter(
            (p) => !findingPinIds.has(p.getAttribute('data-pin-id')!)
          );

          if (importantPeers.length > 0 && fillerPeers.length > 0) {
            for (const imp of importantPeers) {
              expect(imp.getAttribute('class') ?? '').toBe(
                fillerPeers[0].getAttribute('class') ?? ''
              );
              expect(imp.getAttributeNames().sort()).toEqual(
                fillerPeers[0].getAttributeNames().sort()
              );
            }
          }
        }
      }
    }
  });
});
