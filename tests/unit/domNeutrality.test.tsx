import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DocumentSheet } from '../../src/components/DocumentSheet';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { decodeCaseSolution } from '../../src/engine/codec';

describe('Pre-debrief DOM neutrality', () => {
  it('renders identical classes and attributes for finding evidence and routine items', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const findingPinIds = new Set(
      solution.findings.flatMap((f) => f.evidenceGroups.flatMap((g) => g.pinIds))
    );

    for (const doc of DEMO_CASE.documents) {
      const html = renderToStaticMarkup(
        <DocumentSheet
          caseDef={DEMO_CASE}
          document={doc}
          pinnedIds={new Set()}
          onTogglePin={() => {}}
          onClose={() => {}}
          onOpenBoard={() => {}}
        />
      );

      // Parse rendered HTML in jsdom
      const container = document.createElement('div');
      container.innerHTML = html;

      const pinElements = Array.from(container.querySelectorAll('[data-pin-id]'));
      expect(pinElements.length).toBeGreaterThan(0);

      for (const el of pinElements) {
        const pinId = el.getAttribute('data-pin-id')!;
        const attrNames = el.getAttributeNames().sort();

        // Ensure no attribute leaks importance
        for (const attr of attrNames) {
          expect(attr).not.toMatch(/clue|finding|important|hint|secret|answer|herring/i);
        }

        // Compare element signature against sibling/same-container peer elements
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
        expect(pinId).not.toMatch(/clue|finding|important|hint|secret|herring/i);
      }
    }
  });
});
