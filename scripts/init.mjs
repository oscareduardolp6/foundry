// Convierte la plantilla en un proyecto nuevo. Se corre una sola vez.
//   npm run init -- mi-app "Mi App" "Para qué sirve"
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const [name, displayName, description] = process.argv.slice(2);
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const writeJson = (path, value) => writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);

if (!/^[a-z0-9][a-z0-9-]*$/.test(name ?? '') || !displayName || !description) {
  fail('Uso: npm run init -- mi-app "Mi App" "Para qué sirve"');
}
const pkg = readJson('package.json');
if (pkg.name !== 'foundry') fail(`Este proyecto ya se inicializó como "${pkg.name}".`);

delete pkg.scripts.init;
writeJson('package.json', { ...pkg, name, displayName, description, version: '0.0.1' });

const lock = readJson('package-lock.json');
lock.name = name;
lock.version = '0.0.1';
Object.assign(lock.packages[''], { name, version: '0.0.1' });
writeJson('package-lock.json', lock);

// El backlog y los planes de la plantilla no son de este proyecto.
const removeMarkdown = (dir, keep) =>
  readdirSync(dir)
    .filter((file) => file.endsWith('.md') && !keep.includes(file))
    .forEach((file) => rmSync(`${dir}/${file}`));
removeMarkdown('tasks', ['README.md', '_template.md']);
removeMarkdown('agents/plans', ['_template.md']);

writeFileSync(
  'README.md',
  `# ${displayName}

${description}

## Desarrollo

Requiere Node 24.

\`\`\`bash
npm install
npm run dev     # app en local
npm run check   # todo lo que exige CI
\`\`\`

- [Arquitectura](docs/arquitectura.md)
- [Backlog](tasks/README.md)
- [Publicación](docs/publicacion.md)
`,
);
rmSync('scripts/init.mjs');
await import('./tasks.mjs');
console.log(`Listo: ${displayName}. El módulo de ejemplo sigue en src/reading como referencia.`);
