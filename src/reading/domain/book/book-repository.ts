import type { Book } from './book';

/** Puerto de persistencia. La implementación se elige en `src/app/dependencies.ts`. */
export type BookRepository = {
  findAll: () => Promise<Book[]>;
  findById: (id: string) => Promise<Book | undefined>;
  save: (book: Book) => Promise<void>;
  remove: (id: string) => Promise<void>;
};
