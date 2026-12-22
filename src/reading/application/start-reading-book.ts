import { startReading } from '../domain/book/book';
import { assertCanStartAnother } from '../domain/book/reading-limit';
import type { ReadingDeps } from './dependencies';
import { getBook } from './get-book';

export async function startReadingBook(
  deps: Pick<ReadingDeps, 'books' | 'clock'>,
  bookId: string,
): Promise<void> {
  const book = await getBook(deps, bookId);
  assertCanStartAnother(await deps.books.findAll());
  await deps.books.save(startReading(book, deps.clock()));
}
