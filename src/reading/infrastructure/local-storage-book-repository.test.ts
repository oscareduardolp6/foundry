import { describe, expect, it } from 'vitest';
import { storageKey } from '@/shared/infrastructure/storage-key';
import { createBook, startReading } from '../domain/book/book';
import { createLocalStorageBookRepository } from './local-storage-book-repository';

const KEY = storageKey('reading.books');
const book = createBook({ id: 'b1', title: 'Aura', author: 'Carlos Fuentes', addedAt: 1 });

describe('repositorio en localStorage', () => {
  it('conserva los libros entre instancias', async () => {
    await createLocalStorageBookRepository().save(book);
    expect(await createLocalStorageBookRepository().findAll()).toEqual([book]);
  });

  it('actualiza en su lugar y borra', async () => {
    const repository = createLocalStorageBookRepository();
    await repository.save(book);
    await repository.save(startReading(book, 2));
    expect(await repository.findAll()).toHaveLength(1);
    expect(await repository.findById('b1')).toMatchObject({ status: 'reading', startedAt: 2 });
    await repository.remove('b1');
    expect(await repository.findAll()).toEqual([]);
  });

  it.each(['{no es json', '{}', '[{"id":"b1","status":"reading"}]'])(
    'no pisa datos ilegibles: %s',
    async (corrupted) => {
      localStorage.setItem(KEY, corrupted);
      await expect(createLocalStorageBookRepository().save(book)).rejects.toThrow();
      expect(localStorage.getItem(KEY)).toBe(corrupted);
    },
  );
});
