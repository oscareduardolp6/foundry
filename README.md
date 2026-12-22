# Foundry

Plantilla con la que empiezo mis aplicaciones web: arquitectura por módulos de dominio, backlog versionado, reglas para trabajar con agentes de IA y un pipeline que no publica código sin verificar.

> **In English:** Foundry is my template for shipping small web apps. It combines a modular, DDD-style React and TypeScript codebase whose boundaries are enforced by lint, a backlog that lives in the repo and is validated in CI, AI agent skills that ask and plan before coding, and a deploy that only runs when every check passes.

## De la idea a producción

```mermaid
flowchart LR
  idea["Idea<br/>tasks/"] --> preguntas["Preguntas y plan<br/>agents/plans/"]
  preguntas --> codigo["Código<br/>por capas"]
  codigo --> pr["PR<br/>ci-ok"]
  pr --> deploy["Deploy<br/>GitHub Pages"]
```

| Etapa | Qué la sostiene |
| --- | --- |
| Capturar | La skill `nueva-idea` anota la idea con su problema, alcance y criterios de aceptación. |
| Decidir | `implementar-tarea` lee el código, pregunta lo que falta, plantea opciones y límites, y espera el visto bueno del plan. |
| Construir | `nuevo-modulo` sigue la arquitectura. Cada archivo que edita el agente pasa por ESLint al momento. |
| Integrar | CI revisa formato, arquitectura, tipos, tests, cobertura, backlog y build. |
| Publicar | El deploy repite todo sobre `main`. Si algo falla, sigue en línea la versión anterior. |

El backlog también es parte del pipeline: CI rechaza una tarea en progreso sin plan, o una implementada con criterios sin marcar.

## Arquitectura

```
src/app/                 composición
src/<módulo>/            domain/<agregado> · application · infrastructure · ui
src/shared/              lo que usan varios módulos
```

El dominio no conoce React, el navegador ni la base de datos, y ESLint impide que alguien lo cambie sin querer. Las reglas y las razones están en [docs/arquitectura.md](docs/arquitectura.md).

`src/reading` es un ejemplo completo: una lista de lectura con un agregado, sus casos de uso, un repositorio y tests en cada capa.

## Empezar un proyecto

Requiere Node 24, que incluye npm 11. En GitHub, **Use this template**; después, en el repo nuevo:

```bash
npm install
npm run init -- mi-app "Mi App" "Para qué sirve"
npm run dev
```

`init` pone el nombre, vacía el backlog de la plantilla y deja un README nuevo. Con Claude Code, la skill `iniciar-proyecto` hace esto y crea contigo el primer módulo. La configuración de GitHub está en [docs/publicacion.md](docs/publicacion.md).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | App en local |
| `npm run check` | Todo lo que exige CI, en paralelo |
| `npm run tasks` | Valida el backlog y regenera su tabla |
| `npm run format` | Da formato al código |
| `npm run icons` | Genera los íconos de la PWA |

## Lo que sigue

El backlog de la plantilla está en [tasks/README.md](tasks/README.md).
