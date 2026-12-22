import type { Book } from '../domain/book/book';
import type { ReadingDeps } from './dependencies';

/** Del más viejo al más nuevo. */
export async function listBooks({ books }: Pick<ReadingDeps, 'books'>): Promise<Book[]> {
  return (await books.findAll()).toSorted((a, b) => a.addedAt - b.addedAt);
}
