import { extractDocumentPins, type RegisteredPinMeta } from './pinRegistry';
import type { EvidenceDocument } from './types';

/** Lines in the given files that contain every word of the query. */
export function searchFiles(docs: readonly EvidenceDocument[], query: string): RegisteredPinMeta[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.join('').length < 2) return [];
  return docs.flatMap(extractDocumentPins).filter((line) => {
    const text = `${line.contextLabel} ${line.text}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DATE =
  /\b(\d{4})-(\d{2})-(\d{2})\b|\b(\d{1,2}) (Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b(?:,? (\d{4})\b)?/g;

export interface DatedLine {
  /** YYYY-MM-DD, so text order is date order. */
  day: string;
  /** The text gives no year, so this is the one closest to the date of the file. */
  yearAssumed: boolean;
  line: RegisteredPinMeta;
}

/** False for days such as 31 February, which browsers move into March. */
function isRealDay(day: string): boolean {
  const time = Date.parse(day);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(day);
}

function findDates(text: string, fileDate?: string): Omit<DatedLine, 'line'>[] {
  return [...text.matchAll(DATE)].flatMap((match) => {
    const [, isoYear, isoMonth, isoDay, dayOfMonth, monthName, year] = match;
    const month = isoMonth ?? String(MONTHS.indexOf(monthName.slice(0, 3)) + 1).padStart(2, '0');
    const onYear = (y: number | string) => `${y}-${month}-${(isoDay ?? dayOfMonth).padStart(2, '0')}`;
    let day: string | undefined;
    if (isoYear ?? year) {
      day = onYear(isoYear ?? year);
    } else if (fileDate) {
      const gap = (d: string) => Math.abs(Date.parse(d) - Date.parse(fileDate));
      const fileYear = Number(fileDate.slice(0, 4));
      day = [fileYear, fileYear - 1, fileYear + 1]
        .map(onYear)
        .filter(isRealDay)
        .sort((a, b) => gap(a) - gap(b))[0];
    }
    if (!day || !isRealDay(day)) return [];
    return [{ day, yearAssumed: !(isoYear ?? year) }];
  });
}

/** Every date written in the given files, oldest first. */
export function listDates(docs: readonly EvidenceDocument[]): DatedLine[] {
  return docs
    .flatMap((doc) => {
      const fileDate = findDates(doc.date)[0]?.day;
      return extractDocumentPins(doc).flatMap((line) => {
        const seen = new Set<string>();
        return findDates(line.text, fileDate)
          .filter(({ day }) => !seen.has(day) && seen.add(day))
          .map((found) => ({ ...found, line }));
      });
    })
    .sort((a, b) => a.day.localeCompare(b.day));
}
