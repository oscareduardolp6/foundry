// Valida el backlog y regenera la tabla de tasks/README.md.
//   npm run tasks         escribe la tabla
//   npm run tasks:check   solo comprueba (CI)
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseTask, renderTable, replaceTable, validateTask } from './lib/tasks.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const tasks = readdirSync('tasks')
  .filter((file) => file.endsWith('.md') && file !== 'README.md' && !file.startsWith('_'))
  .map((file) => parseTask(file.slice(0, -3), readFileSync(`tasks/${file}`, 'utf8')));

const problems = tasks.flatMap((task) => validateTask(task, existsSync));
if (problems.length === 0) {
  const current = readFileSync('tasks/README.md', 'utf8').replaceAll('\r\n', '\n');
  const next = replaceTable(current, renderTable(tasks));
  if (next !== current) {
    if (process.argv.includes('--check'))
      problems.push('La tabla de tasks/README.md está vieja: corre `npm run tasks`');
    else writeFileSync('tasks/README.md', next);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Backlog en orden (${tasks.length} tareas).`);
}
