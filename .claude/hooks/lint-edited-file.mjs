// Tras cada edición, pasa ESLint al archivo. Así el agente se entera de que rompió
// la arquitectura en ese momento y no al final. Salir con 2 le devuelve stderr.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const eslint = join(root, 'node_modules/eslint/bin/eslint.js');
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;
const path = file ? relative(root, file).replaceAll('\\', '/') : '';

if (/^(src|scripts)\/.*\.(ts|tsx|mjs)$/.test(path) && existsSync(file) && existsSync(eslint)) {
  const { status, stdout, stderr } = spawnSync(process.execPath, [eslint, '--max-warnings', '0', path], {
    cwd: root,
    encoding: 'utf8',
  });
  if (status !== 0) {
    console.error(stdout || stderr);
    process.exitCode = 2;
  }
}
