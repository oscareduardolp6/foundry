/* Composition root: el único lugar que decide qué implementación usa cada puerto. */

import type { ReadingDeps } from '@/reading';
import { createLocalStorageBookRepository } from '@/reading/infrastructure/local-storage-book-repository';
import { randomId, systemClock } from '@/shared/infrastructure/system';

/** Un campo por módulo. */
export type AppDeps = {
  readonly reading: ReadingDeps;
};

export function createProductionDeps(): AppDeps {
  const system = { clock: systemClock, newId: randomId };
  return {
    reading: { ...system, books: createLocalStorageBookRepository() },
  };
}
