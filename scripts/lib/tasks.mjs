// Reglas del backlog (puras). El formato está en tasks/README.md.

export const STATUSES = {
  pendiente: 'Pendiente',
  'en-progreso': 'En progreso',
  implementada: 'Implementada',
  descartada: 'Descartada',
};
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const START = '<!-- tabla:inicio -->';
const END = '<!-- tabla:fin -->';

export function parseTask(slug, source) {
  const text = source.replaceAll('\r\n', '\n');
  const [, frontmatter = '', body = ''] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text) ?? [];
  const fields = Object.fromEntries(
    frontmatter.split('\n').map((line) => {
      const [key, ...rest] = line.split(':');
      return [
        key.trim(),
        rest
          .join(':')
          .replace(/\s+#.*$/, '')
          .trim(),
      ];
    }),
  );
  return {
    slug,
    status: fields.status ?? '',
    priority: Number(fields.priority || NaN),
    created: fields.created ?? '',
    implemented: fields.implemented ?? '',
    plan: fields.plan ?? '',
    title: /^# (.+)$/m.exec(body)?.[1].trim() ?? '',
    openCriteria: (body.match(/^\s*- \[ \]/gm) ?? []).length,
  };
}

/** Problemas de una tarea, en texto. `planExists` recibe la ruta del plan. */
export function validateTask(task, planExists) {
  const problems = [];
  if (!task.title) problems.push('falta el título (# …)');
  if (!Object.hasOwn(STATUSES, task.status)) problems.push(`status inválido: "${task.status}"`);
  if (!Number.isInteger(task.priority) || task.priority < 1)
    problems.push('priority debe ser un entero desde 1');
  if (!DATE.test(task.created)) problems.push('created debe ser AAAA-MM-DD');
  if (task.plan && !planExists(task.plan)) problems.push(`el plan no existe: ${task.plan}`);
  if (task.status === 'en-progreso' && !task.plan) problems.push('en-progreso exige un plan aprobado');
  if (task.status === 'implementada') {
    if (!DATE.test(task.implemented)) problems.push('implementada exige la fecha en implemented');
    if (task.openCriteria) problems.push(`quedan ${task.openCriteria} criterios de aceptación sin marcar`);
  } else if (task.implemented) {
    problems.push('implemented solo se llena al implementarla');
  }
  return problems.map((problem) => `tasks/${task.slug}.md: ${problem}`);
}

/** Tabla ordenada: primero lo que está abierto y, dentro, por prioridad. */
export function renderTable(tasks) {
  const closed = ({ status }) => Number(status === 'implementada' || status === 'descartada');
  const rows = tasks
    .toSorted((a, b) => closed(a) - closed(b) || a.priority - b.priority || a.slug.localeCompare(b.slug))
    .map((t) => `| [${t.title}](${t.slug}.md) | ${t.priority} | ${STATUSES[t.status]} |`);
  return ['| Tarea | Prioridad | Status |', '| --- | --- | --- |', ...rows].join('\n');
}

export function replaceTable(readme, table) {
  const start = readme.indexOf(START);
  const end = readme.indexOf(END);
  if (start < 0 || end < start) throw new Error(`tasks/README.md necesita las marcas ${START} y ${END}`);
  return `${readme.slice(0, start + START.length)}\n\n${table}\n\n${readme.slice(end)}`;
}
