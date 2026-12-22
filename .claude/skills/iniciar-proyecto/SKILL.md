---
name: iniciar-proyecto
description: Convierte la plantilla Foundry recién clonada en un proyecto nuevo. Úsala cuando el usuario diga "inicia el proyecto", "arranca una app nueva", "configura la plantilla", o cuando package.json todavía se llame "foundry" en un repo que ya tiene otro nombre.
---

# Iniciar proyecto

1. **Confirma que aplica.** `package.json` debe llamarse `foundry` y el remoto no debe ser el de la plantilla. Si el remoto sí es la plantilla, detente: borrarías su backlog.
2. **Pregunta solo lo que falte:** nombre del repo (kebab-case), nombre visible, una frase de para qué sirve y cuál es el primer concepto del dominio.
3. **Inicializa:** `npm install` y luego `npm run init -- <nombre> "<Nombre visible>" "<Para qué sirve>"`.
4. **Ajusta la primera sección de `CLAUDE.md`** para que describa la app nueva.
5. **Captura las ideas** que el usuario ya haya mencionado, con la skill `nueva-idea`.
6. **Crea el primer módulo real** con la skill `nuevo-modulo`, si el usuario quiere avanzar ya. Cuando exista, borra el ejemplo: `src/reading`, su campo en `src/app/dependencies.ts` y su uso en `src/app/App.tsx` y `src/app/App.test.tsx`.
7. **Verifica** con `npm run check`.
8. **Publicación:** explica los pasos de `docs/publicacion.md`. Cambian la configuración del repo en GitHub, así que córrelos solo si el usuario lo aprueba.
