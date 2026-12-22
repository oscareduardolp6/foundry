import { describe, expect, it } from 'vitest';
import { createBook, finishBook, startReading } from './book';
import { assertCanStartAnother } from './reading-limit';

const pending = createBook({ id: 'b1', title: 'Pedro Páramo', author: 'Juan Rulfo', addedAt: 1 });

describe('Book', () => {
  it('nace pendiente y sin espacios sobrantes', () => {
    expect(createBook({ id: 'b1', title: '  Aura ', author: ' Carlos Fuentes ', addedAt: 1 })).toEqual({
      id: 'b1',
      title: 'Aura',
      author: 'Carlos Fuentes',
      addedAt: 1,
      status: 'pending',
    });
  });

  it('exige un título', () => {
    expect(() => createBook({ id: 'b1', title: '   ', author: '', addedAt: 1 })).toThrow('Ponle un título');
  });

  it('pasa de pendiente a leyendo y de leyendo a terminado', () => {
    const finished = finishBook(startReading(pending, 2), 3);
    expect(finished).toMatchObject({ status: 'finished', startedAt: 2, finishedAt: 3 });
  });

  it('no se empieza dos veces ni se termina sin empezar', () => {
    expect(() => startReading(startReading(pending, 2), 3)).toThrow('Ya habías empezado');
    expect(() => finishBook(pending, 2)).toThrow('No estás leyendo');
  });
});

describe('límite de lecturas', () => {
  const reading = startReading(pending, 2);

  it('permite empezar otro por debajo del límite', () => {
    expect(() => assertCanStartAnother([reading, reading, pending])).not.toThrow();
  });

  it('lo impide al llegar al límite', () => {
    expect(() => assertCanStartAnother([reading, reading, reading])).toThrow('Termina uno antes');
  });
});
