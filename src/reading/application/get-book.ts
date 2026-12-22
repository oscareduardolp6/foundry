import { DomainError } from '@/shared/domain/domain-error';
import type { Book } from '../domain/book/book';
import type { ReadingDeps } from './dependencies';

export async function getBook({ books }: Pick<ReadingDeps, 'books'>, id: string): Promise<Book> {
  const book = await books.findById(id);
  if (!book) throw new DomainError('Ese libro ya no existe');
  return book;
}
