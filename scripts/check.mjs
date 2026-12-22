// Corre en paralelo las mismas verificaciones que CI y solo imprime las que
// fallan.   npm run check
import { spawn } from 'node:child_process';

const CHECKS = ['format:check', 'lint', 'typecheck', 'test:cov', 'tasks:check', 'build'];

const run = (name) =>
  new Promise((resolve) => {
    const started = performance.now();
    const child = spawn(`npm run --silent ${name}`, { shell: true });
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => {
      const seconds = ((performance.now() - started) / 1000).toFixed(1);
      console.log(`${code === 0 ? '✓' : '✗'} ${name} (${seconds} s)`);
      resolve({ name, code, output });
    });
  });

const failed = (await Promise.all(CHECKS.map(run))).filter(({ code }) => code !== 0);
for (const { name, output } of failed) console.error(`\n── ${name} ──\n${output.trim()}`);
process.exitCode = failed.length ? 1 : 0;
