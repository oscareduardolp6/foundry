/* Estado de la pantalla. Es el único lugar que llama casos de uso y atrapa sus
   errores: los componentes solo leen estado y disparan acciones. */

import { createStore } from 'zustand/vanilla';
import { DomainError } from '@/shared/domain/domain-error';
import { addBook, type AddBookInput } from '../application/add-book';
import type { ReadingDeps } from '../application/dependencies';
import { finishReadingBook } from '../application/finish-reading-book';
import { listBooks } from '../application/list-books';
import { removeBook } from '../application/remove-book';
import { startReadingBook } from '../application/start-reading-book';
import type { Book } from '../domain/book/book';

export type ReadingState = {
  readonly books: readonly Book[];
  readonly loaded: boolean;
  readonly error: string | null;
  readonly load: () => Promise<boolean>;
  /** Las acciones resuelven a `false` si algo falló; el motivo queda en `error`. */
  readonly add: (input: AddBookInput) => Promise<boolean>;
  readonly start: (bookId: string) => Promise<boolean>;
  readonly finish: (bookId: string) => Promise<boolean>;
  readonly remove: (bookId: string) => Promise<boolean>;
};

export type ReadingStore = ReturnType<typeof createReadingStore>;

export function createReadingStore(deps: ReadingDeps) {
  return createStore<ReadingState>()((set) => {
    const run = async (action?: () => Promise<void>): Promise<boolean> => {
      try {
        await action?.();
        set({ books: await listBooks(deps), loaded: true, error: null });
        return true;
      } catch (error) {
        if (error instanceof DomainError) {
          set({ error: error.message });
        } else {
          console.error(error);
          set({ error: 'Algo falló y el cambio no se guardó. Intenta de nuevo.' });
        }
        return false;
      }
    };

    return {
      books: [],
      loaded: false,
      error: null,
      load: () => run(),
      add: (input) => run(() => addBook(deps, input)),
      start: (bookId) => run(() => startReadingBook(deps, bookId)),
      finish: (bookId) => run(() => finishReadingBook(deps, bookId)),
      remove: (bookId) => run(() => removeBook(deps, bookId)),
    };
  });
}
