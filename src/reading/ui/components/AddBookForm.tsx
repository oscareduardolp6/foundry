import { useState, type FormEvent } from 'react';
import type { AddBookInput } from '../../application/add-book';

const EMPTY: AddBookInput = { title: '', author: '' };
const FIELD = 'min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2';

export function AddBookForm({ onAdd }: { onAdd: (input: AddBookInput) => Promise<boolean> }) {
  const [draft, setDraft] = useState(EMPTY);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (await onAdd(draft)) setDraft(EMPTY);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <input
        aria-label="Título"
        placeholder="Título"
        className={FIELD}
        value={draft.title}
        onChange={(event) => setDraft({ ...draft, title: event.target.value })}
      />
      <input
        aria-label="Autor"
        placeholder="Autor (opcional)"
        className={FIELD}
        value={draft.author}
        onChange={(event) => setDraft({ ...draft, author: event.target.value })}
      />
      <button type="submit" className="rounded-lg bg-accent px-4 py-2 font-medium text-accent-fg">
        Agregar
      </button>
    </form>
  );
}
