import type { Clock, IdGenerator } from '@/shared/domain/ports';
import type { BookRepository } from '../domain/book/book-repository';

/** Todo lo que el módulo necesita de fuera. Cada caso de uso pide con `Pick`
 *  solo lo que usa. */
export type ReadingDeps = {
  readonly books: BookRepository;
  readonly clock: Clock;
  readonly newId: IdGenerator;
};
