import { createBook } from '../domain/book/book';
import type { ReadingDeps } from './dependencies';

export type AddBookInput = { title: string; author: string };

export async function addBook(deps: ReadingDeps, input: AddBookInput): Promise<void> {
  const book = createBook({ ...input, id: deps.newId(), addedAt: deps.clock() });
  await deps.books.save(book);
}
