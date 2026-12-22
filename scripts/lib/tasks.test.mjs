import { describe, expect, it } from 'vitest';
import { parseTask, renderTable, replaceTable, validateTask } from './tasks.mjs';

const source = (fields = {}, body = '# Buscar\n\n- [x] Listo\n') => {
  const all = {
    status: 'pendiente',
    priority: '1 # urgente',
    created: '2026-01-15',
    implemented: '',
    plan: '',
    ...fields,
  };
  return `---\n${Object.entries(all)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')}\n---\n\n${body}`;
};
const problems = (fields, body, planExists = () => true) =>
  validateTask(parseTask('buscar', source(fields, body)), planExists);

describe('backlog', () => {
  it('lee una tarea aunque tenga saltos de línea de Windows', () => {
    const task = parseTask('buscar', source().replaceAll('\n', '\r\n'));
    expect(task).toMatchObject({ title: 'Buscar', status: 'pendiente', priority: 1 });
    expect(validateTask(task, () => true)).toEqual([]);
  });

  it('rechaza un archivo sin frontmatter', () => {
    expect(validateTask(parseTask('x', '# Hola'), () => true)).not.toEqual([]);
  });

  it('no deja empezar sin plan', () => {
    expect(problems({ status: 'en-progreso' })).toEqual([
      'tasks/buscar.md: en-progreso exige un plan aprobado',
    ]);
    expect(problems({ status: 'en-progreso', plan: 'agents/plans/x.md' }, undefined, () => false)).toEqual([
      'tasks/buscar.md: el plan no existe: agents/plans/x.md',
    ]);
  });

  it('no deja cerrar con criterios pendientes o sin fecha', () => {
    expect(problems({ status: 'implementada' }, '# Buscar\n\n- [ ] Falta\n')).toHaveLength(2);
    expect(problems({ status: 'implementada', implemented: '2026-01-20' })).toEqual([]);
  });

  it('ordena lo abierto antes que lo cerrado y luego por prioridad', () => {
    const task = (slug, priority, status) => ({ slug, title: slug, priority, status });
    const table = renderTable([
      task('c', 1, 'implementada'),
      task('b', 2, 'pendiente'),
      task('a', 1, 'en-progreso'),
    ]);
    expect([...table.matchAll(/\[(\w)\]/g)].map((match) => match[1])).toEqual(['a', 'b', 'c']);
  });

  it('reemplaza la tabla sin acumular espacios', () => {
    const readme = 'Antes\n<!-- tabla:inicio -->\nvieja\n<!-- tabla:fin -->\nDespués\n';
    const once = replaceTable(readme, 'nueva');
    expect(once).toContain('nueva');
    expect(once).not.toContain('vieja');
    expect(replaceTable(once, 'nueva')).toBe(once);
  });
});
