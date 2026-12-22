/* Regla que abarca varios libros: por eso no vive dentro del agregado. */

import { DomainError } from '@/shared/domain/domain-error';
import type { Book } from './book';

export const MAX_BOOKS_IN_PROGRESS = 3;

export function assertCanStartAnother(books: readonly Book[]): void {
  const inProgress = books.filter((book) => book.status === 'reading').length;
  if (inProgress >= MAX_BOOKS_IN_PROGRESS) {
    throw new DomainError(`Termina uno antes: ya lees ${MAX_BOOKS_IN_PROGRESS} libros a la vez`);
  }
}
