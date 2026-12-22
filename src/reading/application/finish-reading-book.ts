import { finishBook } from '../domain/book/book';
import type { ReadingDeps } from './dependencies';
import { getBook } from './get-book';

export async function finishReadingBook(
  deps: Pick<ReadingDeps, 'books' | 'clock'>,
  bookId: string,
): Promise<void> {
  const book = await getBook(deps, bookId);
  await deps.books.save(finishBook(book, deps.clock()));
}
