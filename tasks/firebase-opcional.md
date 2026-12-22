---
status: pendiente
priority: 1
created: 2026-12-21
implemented:
plan:
---

# Sesión y sincronización con Firebase

Que una app nueva pueda tener login con Google y datos sincronizados sin volver a escribir esa parte.

## Problema que resuelve

Hilo, tareas y hábitos repiten la misma integración: Auth con Google, Firestore con caché sin conexión y un modo demo cuando no hay sesión. DayPlan no la necesita. Hoy la plantilla solo guarda en `localStorage`.

## Cómo se vería

Sin sesión la app funciona con datos locales. Al entrar con Google, los datos vienen de Firestore y se actualizan solos entre dispositivos.

## Alcance

**Dentro:**

- `AuthGateway`, adaptador de Firestore y elección del repositorio según la sesión.
- `firestore.rules` con acceso solo al dueño de los datos.

**Fuera (por ahora):**

- Migrar los datos del modo local a la cuenta.

## Criterios de aceptación

- [ ] Cuando no hay sesión, entonces la app funciona completa con datos locales.
- [ ] Cuando entro con Google en dos dispositivos, entonces un cambio en uno aparece en el otro.
- [ ] Cuando un proyecto no usa Firebase, entonces no carga su SDK.

## Impacto en la arquitectura

Los repositorios pasarían de leer a suscribirse, porque Firestore avisa de los cambios. Afecta el puerto, los dobles y el store.

## Dudas abiertas

- ¿Viene incluido y se quita, o se agrega con una skill?
- ¿Un proyecto de Firebase por app, o el compartido de hoy? Compartirlo obliga a que las reglas de todas las apps sean la unión de todas.
