import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import type { ReadingDeps } from '../application/dependencies';
import type { Book } from '../domain/book/book';
import { AddBookForm } from './components/AddBookForm';
import { BookCard } from './components/BookCard';
import { createReadingStore } from './reading-store';

const SECTIONS: readonly { status: Book['status']; title: string; empty: string }[] = [
  { status: 'reading', title: 'Leyendo', empty: 'Empieza uno de tus pendientes.' },
  { status: 'pending', title: 'Pendientes', empty: 'Agrega el próximo libro que quieras leer.' },
  { status: 'finished', title: 'Terminados', empty: 'Aquí verás los que termines.' },
];

/** `deps` se lee solo al montar. */
export function ReadingPage({ deps }: { deps: ReadingDeps }) {
  const [store] = useState(() => createReadingStore(deps));
  const { books, loaded, error, load, add, start, finish, remove } = useStore(store);

  useEffect(() => void load(), [load]);

  return (
    <div className="flex flex-col gap-8">
      <AddBookForm onAdd={add} />
      {error && (
        <p role="alert" className="rounded-lg border border-danger px-4 py-3 text-danger">
          {error}
        </p>
      )}
      {loaded &&
        SECTIONS.map(({ status, title, empty }) => {
          const inSection = books.filter((book) => book.status === status);
          return (
            <section key={status} aria-label={title}>
              <h2 className="mb-3 text-sm font-semibold text-muted">
                {title} ({inSection.length})
              </h2>
              {inSection.length === 0 ? (
                <p className="text-muted">{empty}</p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {inSection.map((book) => (
                    <BookCard key={book.id} book={book} onStart={start} onFinish={finish} onRemove={remove} />
                  ))}
                </ul>
              )}
            </section>
          );
        })}
    </div>
  );
}
