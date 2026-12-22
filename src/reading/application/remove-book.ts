import type { ReadingDeps } from './dependencies';

export async function removeBook({ books }: Pick<ReadingDeps, 'books'>, bookId: string): Promise<void> {
  await books.remove(bookId);
}
