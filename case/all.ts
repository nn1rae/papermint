import { CASE_LOADERS, LAST_CASE } from './index';

/** Every case in full, for the build and the tests. The game must not import this. */
export const CASE_POOL = await Promise.all(CASE_LOADERS.map((load) => load()));

/** And the one that is not in the pool */
export const FRIDAY = await LAST_CASE();
