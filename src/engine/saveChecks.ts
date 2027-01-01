export type Check = (value: unknown) => boolean;

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const text: Check = (v) => typeof v === 'string';
export const num: Check = (v) => Number.isFinite(v);
export const flag: Check = (v) => typeof v === 'boolean';
export const oneOf = (...allowed: unknown[]): Check => (v) => allowed.includes(v);
export const list = (item: Check): Check => (v) => Array.isArray(v) && v.every(item);
export const mapOf = (item: Check): Check => (v) => isObject(v) && Object.values(v).every(item);
/** Fields in `optional` can be missing, because older versions of the game did not save them. */
export const shape =
  (required: Record<string, Check>, optional: Record<string, Check> = {}): Check =>
  (v) =>
    isObject(v) &&
    Object.entries(required).every(([key, check]) => check(v[key])) &&
    Object.entries(optional).every(([key, check]) => v[key] === undefined || check(v[key]));
