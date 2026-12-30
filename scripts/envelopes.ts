/**
 * Makes public/case/<id>/share.jpg, the picture that a shared case shows. It needs Google Chrome.
 * Every case: npm run envelopes. Only some: npm run envelopes -- kevin-thrupling-it-2027
 */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';
import type { EnvelopeProps } from '../src/dev/envelope';
import type { CaseDefinition } from '../src/engine/types';

/** Where a case names a street, a journey or a region instead of the client's town. */
const TOWNS: Record<string, string> = {
  'tattlesea-evensheet-2030': 'Tattlesea',
  'vesperline-skystave-2028': 'Harkdown',
  'whimbrel-eiderdown-2027': 'London',
  'wrackholm-ebbward-2028': 'Wrackholm',
  'hawkerby-awning-2029': 'Mardlesea',
  'woldshire-mootfolio-2028': 'Briggstowe',
  'sawdust-ledger-2027': 'Much Haddle',
  'marrowbeck-cradlebell-2028': 'Marrowbeck',
};
const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const DAY = 86_400_000;

/** The client posts it on the day before the work starts. There is no post on a Sunday. */
function postedOn(caseDef: CaseDefinition, deadline: number): Date {
  let day = deadline;
  for (const name of [...caseDef.schedule.days].reverse()) {
    while (WEEKDAYS[new Date(day).getUTCDay()] !== name) day -= DAY;
  }
  day -= DAY;
  return new Date(new Date(day).getUTCDay() === 0 ? day - DAY : day);
}

function readCase(caseDef: CaseDefinition): Omit<EnvelopeProps, 'colour'> {
  const due = /^(\w+) (\d+ \w+ \d{4}), (\d\d:\d\d)/.exec(caseDef.decisionDeadlineSummary);
  if (!due) throw new Error(`${caseDef.id}: cannot read the deadline "${caseDef.decisionDeadlineSummary}"`);
  const [day, month, year] = postedOn(caseDef, Date.parse(`${due[2]} UTC`))
    .toLocaleDateString('en-US', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })
    .replace(/(\w+) (\d+), (\d+)/, '$2 $1 $3')
    .toUpperCase()
    .split(' ');
  return {
    caseId: caseDef.id,
    title: caseDef.title,
    client: caseDef.clientOrganisation,
    length: caseDef.isShort ? 'One day' : 'Five days',
    town: TOWNS[caseDef.id] ?? caseDef.places[0].city.split(',')[0],
    posted: [`${day} ${month}`, year],
    answerBy: `${due[1]}, ${due[3]}`,
  };
}

const server = await createServer({ server: { port: 5197 }, logLevel: 'error' });
await server.listen();
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const pool = (await server.ssrLoadModule('/case/all.ts')).CASE_POOL as CaseDefinition[];
  const { folderColour } = (await server.ssrLoadModule(
    '/src/engine/caseSelector.ts'
  )) as typeof import('../src/engine/caseSelector');
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((id) => !pool.some((c) => c.id === id));
  if (unknown.length > 0) throw new Error(`No such case: ${unknown.join(', ')}`);
  const queue = pool.filter((c) => wanted.length === 0 || wanted.includes(c.id));

  const photograph = async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('papermint:last-seen:v1', String(Date.now())));
    await page.goto(server.resolvedUrls!.local[0]);
    await page.locator('.masthead__print').waitFor({ timeout: 10_000 });
    for (let next = queue.shift(); next; next = queue.shift()) {
      const props: EnvelopeProps = { ...readCase(next), colour: folderColour(pool, next) };
      await page.evaluate(async (p) => {
        const module = '/src/dev/envelope.tsx';
        ((await import(module)) as typeof import('../src/dev/envelope')).showEnvelope(p);
        await document.fonts.ready;
      }, props);
      // The picture is engraved just after it appears.
      await page.waitForTimeout(900);
      mkdirSync(`public/case/${next.id}`, { recursive: true });
      await page.screenshot({ path: `public/case/${next.id}/share.jpg`, type: 'jpeg', quality: 82 });
      console.log(next.id, props.town, props.posted.join(' '), props.answerBy);
    }
  };
  await Promise.all([photograph(), photograph(), photograph(), photograph()]);
} finally {
  await browser.close();
  await server.close();
}
