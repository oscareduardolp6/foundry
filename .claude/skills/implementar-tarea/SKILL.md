---
name: implementar-tarea
description: Lleva una tarea del backlog (tasks/) de idea a código verificado, preguntando lo que falta y acordando un plan antes de programar. Úsala cuando el usuario diga "implementa", "siguiente tarea", "qué sigue", "trabajemos en", "retoma", o nombre una tarea de tasks/ para avanzarla.
---

# Implementar tarea

## 1. Elegir

Lee `tasks/README.md` en el momento; el backlog cambia entre sesiones. Si el usuario no nombró una tarea, muéstrale las pendientes por prioridad con una línea cada una y que elija. Si la que nombró está `en-progreso` o `implementada`, dilo antes de seguir.

## 2. Entender antes de preguntar

Lee la tarea completa, `docs/arquitectura.md`, el código que tocaría y el plan si ya existe. Lo que se pueda responder leyendo no se le pregunta al usuario.

## 3. Preguntar

Presenta lo que de verdad está abierto, junto en una sola ronda:

- **Dudas abiertas** de la tarea y huecos de comportamiento: errores, vacíos, datos ya guardados.
- **Limitaciones** que encontraste en el código o en la plataforma.
- **Opciones**, cuando haya más de un camino razonable: qué implica cada una y cuál recomiendas.

Usa AskUserQuestion si las opciones son discretas. No sigas con huecos que cambien el diseño.

## 4. Planear

Escribe `agents/plans/<slug>.md` a partir de `agents/plans/_template.md` y pide el visto bueno. No toques `src/` antes de tenerlo.

Con el plan aprobado, pon `status: en-progreso` y `plan: agents/plans/<slug>.md` en la tarea y corre `npm run tasks`. CI rechaza una tarea en progreso sin plan.

## 5. Implementar

Trabaja en una rama. Ve de adentro hacia afuera: dominio con sus tests, casos de uso, infraestructura, UI y al final `src/app/`. Para un módulo nuevo usa la skill `nuevo-modulo`. Si la realidad contradice el plan, corrige el plan en el mismo cambio; si cambia lo acordado, pregunta.

## 6. Cerrar

1. `npm run check` en verde y el flujo probado en la app corriendo.
2. Marca los criterios de aceptación que comprobaste. Si alguno no se cumple, la tarea sigue `en-progreso` y se lo dices al usuario.
3. `status: implementada`, `implemented: <hoy>`, y en la tarea lo que se decidió distinto a lo planeado.
4. `npm run tasks`.
