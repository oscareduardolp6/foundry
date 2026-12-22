---
status: pendiente
priority: 2
created: 2026-12-21
implemented:
plan:
---

# Prueba de punta a punta antes de publicar

Abrir en un navegador real la versión compilada y recorrer un flujo antes de cada deploy.

## Problema que resuelve

Los tests corren en jsdom sobre el código fuente. Un error que solo aparece en la versión compilada, como una ruta base mal puesta o un service worker roto, llegaría a producción.

## Cómo se vería

Un paso más en CI que bloquea el deploy si el flujo falla.

## Alcance

**Dentro:**

- Un flujo principal con Playwright, servido bajo la misma ruta base que GitHub Pages.

**Fuera (por ahora):**

- Comparación visual y varios navegadores.

## Criterios de aceptación

- [ ] Cuando la versión compilada no arranca, entonces el deploy no ocurre.

## Impacto en la arquitectura

Ninguno en `src/`. Un script y un trabajo nuevo en `ci.yml`.

## Dudas abiertas

- ¿Vale los minutos extra en cada PR o solo antes de publicar?
