import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/* La arquitectura, como reglas. El porqué está en docs/arquitectura.md; si una
   regla estorba, se discute ahí antes de aflojarla aquí. */

const LAYERS = ['domain', 'application', 'infrastructure', 'ui', 'testing'];
/** Todo lo demás que haya en `src/` es un módulo. */
const MODULE = '!(app|shared|test)';

/** La misma capa u otra, pero siempre del mismo módulo que importa. */
const sameModule = (...types) => ({
  to: { element: { types, captured: { module: '{{ from.element.captured.module }}' } } },
});
const shared = (...types) => ({ to: { element: { types: types.map((t) => `shared-${t}`) } } });
const publicApi = { to: { element: { type: 'module', fileInternalPath: 'index.ts' } } };
const packages = { to: { module: { origin: ['external', 'core'] } } };
const from = (...types) => ({ element: { types } });

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'dev-dist', '.claude/worktrees'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { alwaysTryTypes: true } },
      'boundaries/elements': [
        ...LAYERS.map((type) => ({
          type,
          pattern: `src/${MODULE}/${type}`,
          capture: ['module'],
          partialMatch: false,
        })),
        { type: 'module', pattern: `src/${MODULE}`, capture: ['module'], partialMatch: false },
        ...['domain', 'infrastructure', 'ui'].map((layer) => ({
          type: `shared-${layer}`,
          pattern: `src/shared/${layer}`,
          partialMatch: false,
        })),
        { type: 'app', pattern: 'src/app', partialMatch: false },
      ],
      'boundaries/files': [
        { pattern: '**/*.test.{ts,tsx}', category: 'test' },
        { pattern: 'src/{main.tsx,index.css,globals.d.ts}', category: 'entry' },
        { pattern: 'src/test/**', category: 'test' },
      ],
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkAllOrigins: true,
          policies: [
            // Dentro de un módulo las dependencias apuntan hacia el dominio.
            { from: from('domain'), allow: [sameModule('domain'), shared('domain')] },
            { from: from('application'), allow: [sameModule('application', 'domain'), shared('domain')] },
            {
              from: from('infrastructure'),
              allow: [
                sameModule('infrastructure', 'application', 'domain'),
                shared('domain', 'infrastructure'),
                packages,
              ],
            },
            {
              from: from('ui'),
              allow: [sameModule('ui', 'application', 'domain'), shared('domain', 'ui'), packages],
            },
            {
              from: from('testing'),
              allow: [sameModule('testing', 'application', 'domain'), shared('domain')],
            },
            { from: from('module'), allow: sameModule('ui', 'application', 'domain') },

            // Entre módulos solo se usa la API pública (`index.ts`). El dominio no sale del suyo.
            { from: from('application', 'infrastructure', 'ui'), allow: publicApi },

            // `shared` no conoce a ningún módulo.
            { from: from('shared-domain'), allow: shared('domain') },
            { from: from('shared-infrastructure'), allow: [shared('domain', 'infrastructure'), packages] },
            { from: from('shared-ui'), allow: [shared('domain', 'ui'), packages] },

            // `app` compone: es el único que elige implementaciones.
            {
              from: from('app'),
              allow: [
                publicApi,
                { to: { element: { types: ['app', 'infrastructure'] } } },
                shared('domain', 'infrastructure', 'ui'),
                packages,
              ],
            },
            {
              from: { file: { categories: 'entry' } },
              allow: [
                { to: { element: { type: 'app' } } },
                { to: { file: { categories: 'entry' } } },
                packages,
              ],
            },

            // Los tests usan además los dobles de `testing/`.
            {
              from: { file: { categories: 'test' } },
              allow: [packages, { to: { element: { type: 'testing' } } }],
            },
          ],
        },
      ],
    },
  },
  {
    // Dominio y casos de uso son deterministas: el tiempo y el azar entran por puertos.
    files: ['src/*/{domain,application}/**/*.ts'],
    ignores: ['**/*.test.ts'],
    rules: {
      'no-restricted-globals': ['error', 'window', 'document', 'localStorage', 'fetch', 'crypto'],
      'no-restricted-syntax': [
        'error',
        {
          selector: "MemberExpression[object.name='Date'][property.name='now']",
          message: 'Usa el puerto Clock.',
        },
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: 'Usa el puerto Clock.',
        },
        {
          selector: "MemberExpression[object.name='Math'][property.name='random']",
          message: 'Usa el puerto IdGenerator.',
        },
      ],
    },
  },
  {
    // Sin esto, `src/utils/dates.ts` pasaría por un módulo llamado "utils". Va en `src/shared/domain/dates.ts`.
    files: ['src/*/**/*.{ts,tsx}'],
    ignores: ['src/{app,shared,test}/**', 'src/*/index.ts', `src/*/{${LAYERS.join(',')}}/**`],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Program',
          message: `Un módulo solo contiene index.ts y sus capas (${LAYERS.join(', ')}). Lo que usan varios módulos, como las fechas, va en src/shared/domain, infrastructure o ui.`,
        },
      ],
    },
  },
  prettier,
);
