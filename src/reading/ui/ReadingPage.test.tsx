import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { createInMemoryBookRepository, createTestReadingDeps } from '../testing/reading-deps';
import { ReadingPage } from './ReadingPage';

const section = (name: string) => within(screen.getByRole('region', { name }));

describe('ReadingPage', () => {
  it('lleva un libro de pendiente a terminado', async () => {
    const user = userEvent.setup();
    render(<ReadingPage deps={createTestReadingDeps()} />);

    await user.type(screen.getByLabelText('Título'), 'Aura{Enter}');
    expect(await screen.findByText('Aura')).toBeInTheDocument();
    expect(screen.getByLabelText('Título')).toHaveValue('');

    await user.click(section('Pendientes').getByRole('button', { name: 'Empezar' }));
    await user.click(await section('Leyendo').findByRole('button', { name: 'Terminar' }));
    expect(await section('Terminados').findByText('Aura')).toBeInTheDocument();
  });

  it('muestra la regla que se rompió y conserva lo escrito', async () => {
    const user = userEvent.setup();
    render(<ReadingPage deps={createTestReadingDeps()} />);

    await user.type(screen.getByLabelText('Autor'), 'Anónimo{Enter}');
    expect(await screen.findByRole('alert')).toHaveTextContent('Ponle un título al libro');
    expect(screen.getByLabelText('Autor')).toHaveValue('Anónimo');
  });

  it('no enseña en crudo una falla técnica', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const books = {
      ...createInMemoryBookRepository(),
      findAll: () => Promise.reject(new Error('QuotaExceeded')),
    };
    render(<ReadingPage deps={createTestReadingDeps({ books })} />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Algo falló');
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });
});
