import { describe, expect, it } from 'vitest';
import { createTestReadingDeps, TEST_NOW } from '../testing/reading-deps';
import { addBook } from './add-book';
import { finishReadingBook } from './finish-reading-book';
import { listBooks } from './list-books';
import { removeBook } from './remove-book';
import { startReadingBook } from './start-reading-book';

const withBooks = async (...titles: string[]) => {
  const deps = createTestReadingDeps();
  for (const title of titles) await addBook(deps, { title, author: '' });
  return deps;
};

describe('casos de uso de lectura', () => {
  it('agrega un libro con id y fecha inyectados', async () => {
    const deps = await withBooks('Aura');
    expect(await listBooks(deps)).toEqual([
      { id: 'id-1', title: 'Aura', author: '', addedAt: TEST_NOW, status: 'pending' },
    ]);
  });

  it('no guarda un libro sin título', async () => {
    const deps = createTestReadingDeps();
    await expect(addBook(deps, { title: '', author: '' })).rejects.toThrow('Ponle un título');
    expect(await listBooks(deps)).toEqual([]);
  });

  it('empieza y termina un libro', async () => {
    const deps = await withBooks('Aura');
    await startReadingBook(deps, 'id-1');
    await finishReadingBook(deps, 'id-1');
    expect(await listBooks(deps)).toMatchObject([{ status: 'finished' }]);
  });

  it('no deja empezar un cuarto libro', async () => {
    const deps = await withBooks('A', 'B', 'C', 'D');
    for (const id of ['id-1', 'id-2', 'id-3']) await startReadingBook(deps, id);
    await expect(startReadingBook(deps, 'id-4')).rejects.toThrow('Termina uno antes');
    expect(await deps.books.findById('id-4')).toMatchObject({ status: 'pending' });
  });

  it('avisa si el libro ya no existe', async () => {
    const deps = await withBooks('Aura');
    await removeBook(deps, 'id-1');
    await expect(startReadingBook(deps, 'id-1')).rejects.toThrow('ya no existe');
  });

  it('lista del más viejo al más nuevo', async () => {
    const deps = createTestReadingDeps();
    await addBook({ ...deps, clock: () => 20 }, { title: 'Nuevo', author: '' });
    await addBook({ ...deps, clock: () => 10 }, { title: 'Viejo', author: '' });
    expect((await listBooks(deps)).map((book) => book.title)).toEqual(['Viejo', 'Nuevo']);
  });
});
