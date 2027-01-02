import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { REPLAY_LOADERS } from '../../case/index';
import { loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { allBoxes } from '../../src/components/ArchiveIndex';
import { CaseSelect } from '../../src/components/CaseSelect';
import { DocumentSheet } from '../../src/components/DocumentSheet';
import { EvidenceBoard } from '../../src/components/EvidenceBoard';
import { InvestigationDesk } from '../../src/components/InvestigationDesk';
import { OpeningCurtain } from '../../src/components/OpeningCurtain';
import { casePath } from '../../src/engine/caseLink';
import { folderColour } from '../../src/engine/caseSelector';
import { summariseCase, withoutReviewText } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { buildShareText, GAME_URL } from '../../src/engine/shareText';
import { createInitialGameState } from '../../src/engine/storage';
import { validateCase } from '../../src/engine/validator';
import { TEAS } from '../../src/story/teas';

const editions = await Promise.all(REPLAY_LOADERS.map(r => r.load()));
const papers = [...CASE_POOL, ...editions, FRIDAY];

/** A JPEG is a chain of blocks. The one marked C0 (or C2, if progressive) holds the height, then the width. */
function jpegSize(jpg: Buffer): [number, number] {
  let at = 2;
  while (![0xffc0, 0xffc2].includes(jpg.readUInt16BE(at))) at += 2 + jpg.readUInt16BE(at + 2);
  return [jpg.readUInt16BE(at + 7), jpg.readUInt16BE(at + 5)];
}

describe('Playable case pool validation and pre-debrief neutrality', () => {
  it('keeps the heading “Source IP” for logs that mostly hold IP addresses', () => {
    for (const caseDef of papers) {
      for (const doc of caseDef.documents) {
        if (doc.kind !== 'log') continue;
        const addresses = doc.entries.filter((e) => /^\d+(\.\d+){3}$/.test(e.sourceIp)).length;
        expect(doc.sourceHeading === undefined, `${caseDef.id} ${doc.code}`).toBe(addresses * 2 >= doc.entries.length);
      }
    }
  });

  it('ships every case solution pre-encoded in the build bundle without plaintext leaks', () => {
    expect(CASE_POOL.length).toBeGreaterThanOrEqual(1);
    const distAssetsDir = path.join(process.cwd(), 'dist', 'assets');
    const jsBundles = fs.existsSync(distAssetsDir)
      ? fs
          .readdirSync(distAssetsDir)
          .filter((f) => f.endsWith('.js'))
          .map((file) => fs.readFileSync(path.join(distAssetsDir, file), 'utf8'))
      : [];

    const chunks = new Set<number>();
    for (const caseDef of papers) {
      expect(caseDef.encodedSolution.startsWith('dd1:')).toBe(true);
      if (jsBundles.length > 0) {
        const chunk = jsBundles.findIndex(js => js.includes(caseDef.encodedSolution));
        expect(chunk, caseDef.id).toBeGreaterThanOrEqual(0);
        expect(chunks.has(chunk), caseDef.id).toBe(false);
        chunks.add(chunk);
        const solution = decodeCaseSolution(caseDef.encodedSolution);
        for (const bundleText of jsBundles) {
          expect(bundleText).not.toContain(solution.verdict.modelRationale.slice(0, 48));
          for (const item of [...solution.falseAlarms, ...solution.workingControls]) {
            expect(bundleText).not.toContain(item.explanation);
          }
          if (solution.aftermath) {
            expect(bundleText).not.toContain(solution.aftermath.approve.body[0].slice(0, 48));
            const review = solution.aftermath.review;
            if (review) {
              for (const reply of Object.values(review.replies)) expect(bundleText).not.toContain(reply);
              for (const record of Object.values(review.evidence)) expect(bundleText).not.toContain(record.feedback);
            }
          }
          for (const letter of Object.values(solution.enquiry ?? {})) {
            expect(bundleText).not.toContain(letter.body[0].slice(0, 48));
            if (!letter.question) continue;
            for (const reply of Object.values(letter.question.replies)) expect(bundleText).not.toContain(reply);
            for (const record of Object.values(letter.question.evidence)) expect(bundleText).not.toContain(record.feedback);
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

  it('labels at most one debrief story in a case with “At work,”, because they are read one after another', () => {
    for (const { id, encodedSolution } of [...CASE_POOL, FRIDAY]) {
      const labelled = decodeCaseSolution(encodedSolution).findings.filter((f) => f.debriefNarrative.includes('At work, '));
      expect(labelled.length, id).toBeLessThanOrEqual(1);
    }
  });

  it('lists every case by a summary that finds the full one, and keeps full cases out of the main script', async () => {
    expect(PLAYABLE_CASES).toEqual(JSON.parse(JSON.stringify(CASE_POOL.map((c, i) => ({
      ...withoutReviewText(summariseCase(c)),
      archived: i >= MAIN_GAME.length || undefined,
    })))));
    for (const caseDef of CASE_POOL) {
      expect(await loadCase(caseDef.id)).toBe(caseDef);
      // The id goes into the case's link as it is.
      expect(caseDef.id).toMatch(/^[a-z0-9-]+$/);
    }

    const dist = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(dist)) return;
    const main = /src="([^"]+\.js)"/.exec(fs.readFileSync(path.join(dist, 'index.html'), 'utf8'))![1];
    const script = fs.readFileSync(path.join(dist, main), 'utf8');
    for (const caseDef of papers) {
      expect(script).toContain(caseDef.id);
      expect(script).not.toContain(caseDef.encodedSolution);
      expect(script).not.toContain(caseDef.people[0].openingLine.slice(0, 24));
    }
    // Nobody should learn from the source that there is a thirteenth case, or what it is about.
    expect(script).not.toContain(FRIDAY.title);
    expect(script).not.toContain(FRIDAY.briefLeadText);
    expect(script).not.toContain(TEAS[0].opening);
  });

  it('has a link preview whose image is in the build at the size it states', () => {
    const dist = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(dist)) return;
    const page = new DOMParser().parseFromString(
      fs.readFileSync(path.join(dist, 'index.html'), 'utf8'),
      'text/html'
    );
    const meta = (name: string) =>
      page.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute('content');
    expect(meta('description')).toBeTruthy();
    expect(meta('og:url')).toBe(GAME_URL);
    expect(meta('twitter:card')).toBe('summary_large_image');
    // Without its own picture, a Twitter card uses og:image.
    expect(meta('twitter:image') ?? meta('og:image')).toBe(meta('og:image'));
    expect(meta('og:image')!.startsWith(GAME_URL)).toBe(true);
    const jpg = fs.readFileSync(path.join(dist, meta('og:image')!.slice(GAME_URL.length)));
    expect(jpg.readUInt16BE(0)).toBe(0xffd8);
    expect(jpegSize(jpg)).toEqual([1200, 630]);
    expect([meta('og:image:width'), meta('og:image:height')]).toEqual(['1200', '630']);
  });

  it('has an envelope for every case, and for nothing else', () => {
    const folder = path.join(process.cwd(), 'public/case');
    const made = fs.readdirSync(folder).filter((name) => !name.startsWith('.'));
    // Friday is a secret, so it must not be here. For a missing one: npm run envelopes -- <id>
    expect(made.sort()).toEqual(CASE_POOL.map((c) => c.id).sort());
    for (const id of made) {
      const jpg = fs.readFileSync(path.join(folder, id, 'share.jpg'));
      expect(jpegSize(jpg)).toEqual([1200, 630]);
      // WhatsApp shows only small pictures.
      expect(jpg.length).toBeLessThan(300_000);
    }
  });

  it('gives every case a page with its own preview, which sends the player to the case', () => {
    const dist = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(dist)) return;
    for (const c of CASE_POOL) {
      const html = fs.readFileSync(path.join(dist, casePath(c.id), 'index.html'), 'utf8');
      const page = new DOMParser().parseFromString(html, 'text/html');
      const meta = (name: string) => page.querySelector(`meta[property="${name}"]`)?.getAttribute('content');
      expect(meta('og:title')).toContain(c.title);
      // Only what the player reads before the work starts
      expect(meta('og:description')).toBe(c.briefLeadText);
      expect(meta('og:url')).toBe(GAME_URL + casePath(c.id));
      expect(meta('og:image')).toBe(`${GAME_URL}${casePath(c.id)}share.jpg`);
      expect(fs.existsSync(path.join(dist, casePath(c.id), 'share.jpg'))).toBe(true);
      expect(page.querySelector('a')!.getAttribute('href')).toBe(`../../#case=${c.id}`);
      expect(page.querySelector('script')!.textContent).toContain(`'../../#case=${c.id}'`);
    }
    expect(fs.existsSync(path.join(dist, casePath(FRIDAY.id)))).toBe(false);
  });

  it('shares a result in the same spoiler-free shape for both sound and faulty suppliers', () => {
    for (const caseDef of CASE_POOL) {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
        const evaluation = evaluateCaseSubmission(caseDef, solution, [], {
          verdict,
          conditions: '',
          rationale: '',
          submittedAtSlot: 0,
          scoringVersion: 7,
        });
        // Every case shares the exact same four lines so neither finding count nor absence spoils it.
        const lines = buildShareText(caseDef.title, evaluation).split('\n');
        expect(lines).toEqual([
          `PaperMint: ${caseDef.title}`,
          `Score: ${evaluation.normalizedScore} / 100`,
          'Wrong accusations: 0',
          GAME_URL,
        ]);
        expect(lines.join('\n')).not.toMatch(/Problems caught:/i);
      }
    }
  });

  it('keeps drawer, welcome, opening, guidance, docs and structural metadata free of wrongdoing tells', () => {
    const shortCases = CASE_POOL.filter((c) => c.isShort);
    const fullCases = CASE_POOL.filter((c) => !c.isShort);
    // Consistent clause counts within each drawer so clean suppliers cannot be spotted by length.
    expect(new Set(shortCases.map((c) => (c.clauses ?? []).length)).size).toBe(1);
    expect(new Set(fullCases.map((c) => (c.clauses ?? []).length)).size).toBe(1);

    const firstShort = shortCases[0];
    const drawerHtml = renderToStaticMarkup(
      <CaseSelect
        cases={PLAYABLE_CASES}
        badLink={false}
        enteringArchive={false}
        archiveFilter={allBoxes}
        onFilterArchive={() => {}}
        onShowSettings={() => {}}
        onChooseCase={() => {}}
        onOpenIntake={() => {}}
      />
    );
    const openingHtml = renderToStaticMarkup(
      <OpeningCurtain
        caseDef={firstShort}
        folder={folderColour(PLAYABLE_CASES, firstShort)}
        onShowSettings={() => {}}
        onShowCases={() => {}}
        onStartInvestigation={() => {}}
      />
    );
    const deskHtml = renderToStaticMarkup(
      <InvestigationDesk
        caseDef={firstShort}
        state={createInitialGameState(firstShort)}
        tools={[]}
        mugInHand={false}
        onStandMug={() => {}}
        onLiftMug={() => {}}
        onPutMugBack={() => {}}
        onOpenDocument={() => {}}
        onOrderFiles={() => {}}
        onPickUpObject={() => {}}
        onRequestDocument={() => {}}
        onReadEmail={() => {}}
      />
    );
    const boardHtml = renderToStaticMarkup(
      <EvidenceBoard
        place={{}}
        selection={[]}
        onSelect={() => {}}
        caseDef={firstShort}
        pins={[]}
        groups={[]}
        connections={[]}
        findings={[]}
        isReadOnly={false}
        onMovePin={() => {}}
        onLeaveHoles={() => {}}
        onUpdatePinNote={() => {}}
        onSetPinGroup={() => {}}
        onRemovePin={() => {}}
        onAddGroup={() => {}}
        onUpdateGroup={() => {}}
        onMoveGroupWithPins={() => {}}
        onRemoveGroup={() => {}}
        onToggleConnection={() => {}}
        onUpdateConnectionLabel={() => {}}
        onRemoveConnection={() => {}}
        onJumpToSource={() => {}}
        onDraftFindingFromPins={() => {}}
      />
    );
    const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
    const readme = fs.readFileSync(path.join(process.cwd(), 'README.md'), 'utf8');

    const forbidden =
      /something is missing from every one|something is missing\.\s*(<br\s*\/?>\s*)?find it|find the gaps|can you find the lie|some of it is untrue/i;
    for (const text of [drawerHtml, openingHtml, deskHtml, boardHtml, indexHtml, readme]) {
      expect(text).not.toMatch(forbidden);
    }
    // Missing-piece motif and opening quick start remain intact.
    expect(drawerHtml).toContain('Start your first review');
    expect(drawerHtml).toContain(firstShort.title);
    expect(openingHtml).toContain('cover-picture__hole');
    expect(openingHtml).toContain('One piece is missing.');
  });

  it('validates all referenced IDs, independent evidence sources, and a route with slots to spare for every case', () => {
    for (const caseDef of papers) {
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
      expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(caseDef.isShort ? 1 : 4);
      expect(result.totalOptionalActionCost).toBeGreaterThan(result.totalSlots);
    }
  });

  it('contains nothing in rendered document DOM before debrief that separates important evidence from routine content', () => {
    for (const caseDef of papers) {
      const solution = decodeCaseSolution(caseDef.encodedSolution);
      const findingPinIds = new Set(
        solution.findings.flatMap((f) => f.evidenceGroups.flatMap((g) => g.pinIds))
      );

      for (const doc of caseDef.documents) {
        const html = renderToStaticMarkup(
          <DocumentSheet
            caseDef={caseDef}
            document={doc}
            pinnedIds={new Set()}
            onTogglePin={() => {}}
            onClose={() => {}}
            onOpenBoard={() => {}}
          />
        );
        if (doc.kind === 'log') {
          const isUtc = doc.entries.every((e) => e.timestamp.endsWith('Z'));
          expect(html.includes('Time (UTC)'), `${caseDef.id} ${doc.code}`).toBe(isUtc);
        }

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
    // Every file of every case, which takes a slow machine more than the usual 5 seconds.
  }, 30_000);
});
