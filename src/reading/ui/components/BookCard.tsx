import type { Book } from '../../domain/book/book';

type BookCardProps = {
  book: Book;
  onStart: (bookId: string) => void;
  onFinish: (bookId: string) => void;
  onRemove: (bookId: string) => void;
};

const BUTTON = 'rounded-md px-3 py-1.5 text-sm hover:bg-bg';

export function BookCard({ book, onStart, onFinish, onRemove }: BookCardProps) {
  return (
    <li className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="break-words font-medium">{book.title}</p>
        {book.author && <p className="text-sm text-muted">{book.author}</p>}
      </div>
      {book.status === 'pending' && (
        <button type="button" className={`${BUTTON} text-accent`} onClick={() => onStart(book.id)}>
          Empezar
        </button>
      )}
      {book.status === 'reading' && (
        <button type="button" className={`${BUTTON} text-accent`} onClick={() => onFinish(book.id)}>
          Terminar
        </button>
      )}
      <button
        type="button"
        aria-label={`Quitar ${book.title}`}
        className={`${BUTTON} text-muted`}
        onClick={() => onRemove(book.id)}
      >
        Quitar
      </button>
    </li>
  );
}
