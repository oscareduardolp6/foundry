import { storageKey } from '@/shared/infrastructure/storage-key';
import type { Book } from '../domain/book/book';
import type { BookRepository } from '../domain/book/book-repository';

const KEY = storageKey('reading.books');

const isText = (value: unknown): value is string => typeof value === 'string';
const isInstant = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

function isBook(raw: unknown): raw is Book {
  if (typeof raw !== 'object' || raw === null) return false;
  const book = raw as Record<string, unknown>;
  if (!isText(book.id) || !isText(book.title) || !isText(book.author) || !isInstant(book.addedAt))
    return false;
  if (book.status === 'pending') return true;
  if (book.status === 'reading') return isInstant(book.startedAt);
  return book.status === 'finished' && isInstant(book.startedAt) && isInstant(book.finishedAt);
}

/** Si lo guardado no se entiende, falla en lugar de devolver una lista vacía:
 *  el siguiente guardado pisaría los datos del usuario. */
export function createLocalStorageBookRepository(storage: Storage = localStorage): BookRepository {
  const read = (): Book[] => {
    const parsed: unknown = JSON.parse(storage.getItem(KEY) ?? '[]');
    if (!Array.isArray(parsed) || !parsed.every(isBook)) throw new Error(`Datos ilegibles en "${KEY}"`);
    return parsed;
  };
  const write = (books: Book[]) => storage.setItem(KEY, JSON.stringify(books));

  return {
    findAll: async () => read(),
    findById: async (id) => read().find((book) => book.id === id),
    save: async (book) => {
      const books = read();
      const exists = books.some((other) => other.id === book.id);
      write(exists ? books.map((other) => (other.id === book.id ? book : other)) : [...books, book]);
    },
    remove: async (id) => write(read().filter((book) => book.id !== id)),
  };
}
