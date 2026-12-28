import type { Cover } from '../artKit';
import { COVERS as SHEET1 } from './sheet1';
import { COVERS as SHEET2 } from './sheet2';
import { COVERS as SHEET3 } from './sheet3';
import { COVERS as SHEET4 } from './sheet4';
import { COVERS as SHEET5 } from './sheet5';
import { COVERS as SHEET6 } from './sheet6';

/** The picture on each case, by the id of the case. Like stamps, they were drawn in sheets. */
export const COVERS: Record<string, Cover> = { ...SHEET1, ...SHEET2, ...SHEET3, ...SHEET4, ...SHEET5, ...SHEET6 };
