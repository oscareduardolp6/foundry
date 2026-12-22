/* Dobles para test: repositorio en memoria, reloj fijo e ids predecibles. */

import type { ReadingDeps } from '../application/dependencies';
import type { Book } from '../domain/book/book';
import type { BookRepository } from '../domain/book/book-repository';

export const TEST_NOW = Date.UTC(2026, 0, 15, 18);

export function createInMemoryBookRepository(initial: readonly Book[] = []): BookRepository {
  const byId = new Map(initial.map((book) => [book.id, book]));
  return {
    findAll: async () => [...byId.values()],
    findById: async (id) => byId.get(id),
    save: async (book) => void byId.set(book.id, book),
    remove: async (id) => void byId.delete(id),
  };
}

export function createTestReadingDeps(overrides: Partial<ReadingDeps> = {}): ReadingDeps {
  let lastId = 0;
  return {
    books: createInMemoryBookRepository(),
    clock: () => TEST_NOW,
    newId: () => `id-${++lastId}`,
    ...overrides,
  };
}
