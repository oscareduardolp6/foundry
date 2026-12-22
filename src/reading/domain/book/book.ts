/* Agregado Book. Es inmutable: cada operación valida la regla y devuelve el
   libro nuevo. El estado es una unión, así que un libro terminado sin fecha de
   término no se puede ni escribir. */

import { DomainError } from '@/shared/domain/domain-error';

type BookDetails = {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly addedAt: number;
};

export type PendingBook = BookDetails & { readonly status: 'pending' };
export type ReadingBook = BookDetails & { readonly status: 'reading'; readonly startedAt: number };
export type FinishedBook = BookDetails & {
  readonly status: 'finished';
  readonly startedAt: number;
  readonly finishedAt: number;
};
export type Book = PendingBook | ReadingBook | FinishedBook;

export type NewBook = { id: string; title: string; author: string; addedAt: number };

export function createBook({ id, title, author, addedAt }: NewBook): PendingBook {
  const cleanTitle = title.trim();
  if (!cleanTitle) throw new DomainError('Ponle un título al libro');
  return { id, title: cleanTitle, author: author.trim(), addedAt, status: 'pending' };
}

export function startReading(book: Book, startedAt: number): ReadingBook {
  if (book.status !== 'pending') throw new DomainError(`Ya habías empezado "${book.title}"`);
  return { ...book, status: 'reading', startedAt };
}

export function finishBook(book: Book, finishedAt: number): FinishedBook {
  if (book.status !== 'reading') throw new DomainError(`No estás leyendo "${book.title}"`);
  return { ...book, status: 'finished', finishedAt };
}
