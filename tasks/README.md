# Backlog

Cada idea es un archivo `tasks/<slug>.md` con contexto suficiente para que alguien, humano o agente, pueda planearla después.

## Tareas

<!-- tabla:inicio -->

| Tarea | Prioridad | Status |
| --- | --- | --- |
| [Sesión y sincronización con Firebase](firebase-opcional.md) | 1 | Pendiente |
| [Prueba de punta a punta antes de publicar](pruebas-de-punta-a-punta.md) | 2 | Pendiente |

<!-- tabla:fin -->

La tabla se genera con `npm run tasks`. No la edites a mano: CI comprueba que coincida con los archivos.

## Ciclo de vida

1. **`pendiente`**: la idea está anotada con [_template.md](_template.md). Puede tener dudas abiertas.
2. **`en-progreso`**: se resolvieron las dudas y hay un plan aprobado en `agents/plans/<slug>.md`.
3. **`implementada`**: todos los criterios de aceptación están marcados y `implemented` tiene fecha.
4. **`descartada`**: no se borra. Se anota por qué, para no volver a proponerla.

## Frontmatter

```yaml
status: pendiente # pendiente | en-progreso | implementada | descartada
priority: 1 # entero, 1 = más urgente
created: 2026-01-15
implemented: # fecha, solo al implementarla
plan: # agents/plans/<slug>.md, obligatorio en en-progreso
```
