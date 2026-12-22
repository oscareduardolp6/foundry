# CLAUDE.md

Foundry: plantilla de apps web (React 19, TypeScript, Vite, Tailwind, zustand, PWA). Interfaz y documentación en español de México; código e identificadores en inglés.

## Comandos

- `npm run dev`: la app en local.
- `npm run check`: todo lo que exige CI, en paralelo. Debe pasar antes de dar algo por terminado.
- `npm run tasks`: valida el backlog y regenera su tabla.
- `npx vitest run <ruta>`: un solo test.

## Arquitectura

El porqué y los ejemplos están en [docs/arquitectura.md](docs/arquitectura.md).

```
src/app/                 composición: elige implementaciones y monta los módulos
src/<módulo>/            index.ts (API pública) · domain/<agregado>/ · application/ · infrastructure/ · ui/ · testing/
src/shared/              domain/ · infrastructure/ · ui/ (lo usan varios módulos)
```

Toda carpeta de `src/` que no sea `app`, `shared` o `test` es un módulo de dominio. No hay `utils` ni `helpers`: lo que usan varios módulos va en la capa que le toca de `src/shared`, como `src/shared/domain/dates.ts`.

1. Las dependencias apuntan al dominio: `ui` e `infrastructure` → `application` → `domain`. ESLint lo comprueba.
2. Entre módulos solo se importa `@/<módulo>`. Los módulos no importan `src/app`.
3. Un caso de uso por archivo en `application/`: `(deps, input) => Promise<…>`, con `Pick` de los puertos que usa.
4. Las reglas viven en el agregado, que es inmutable. Romper una lanza `DomainError`, cuyo mensaje ve el usuario.
5. Solo el store de `ui/` llama casos de uso y atrapa errores. Los componentes reciben props.
6. El dominio y los casos de uso no leen reloj, azar ni navegador: entran por puertos.
7. TypeScript idiomático: `async/await`, uniones discriminadas y funciones. Sin fp-ts ni contenedores de inyección. La única clase es `DomainError`.
8. Lo guardado por versiones anteriores puede no tener campos nuevos: el adaptador los completa al leer. Si no entiende los datos, falla; nunca devuelve vacío, porque el siguiente guardado los pisaría.
9. Toda llave de almacenamiento local pasa por `storageKey` (`src/shared/infrastructure/storage-key.ts`): las apps del mismo dominio comparten `localStorage`.

No aflojes una regla de `eslint.config.js` para que algo pase: si estorba, plantéalo.

## Forma de trabajo

- Una idea nueva se anota en `tasks/` y no se implementa hasta que el usuario lo pida: skill `nueva-idea`.
- Para implementar, primero preguntas y plan aprobado: skill `implementar-tarea`. Un arreglo pequeño y claro no necesita tarea ni plan.
- Módulos, agregados y casos de uso nuevos: skill `nuevo-modulo`.
- Un cambio de comportamiento lleva su test. Si un plan o documento deja de ser cierto, se corrige en el mismo cambio.
- `main` está publicado: los cambios entran por PR.
