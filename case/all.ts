import { CASE_LOADERS } from './index';

/** Every case in full, for the build and the tests. The game must not import this. */
export const CASE_POOL = await Promise.all(CASE_LOADERS.map((load) => load()));
