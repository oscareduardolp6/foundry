---
name: nueva-idea
description: Anota una idea en el backlog (tasks/) con contexto suficiente para planearla después, sin implementarla. Úsala cuando el usuario diga "se me ocurrió", "estaría bien que", "anota esto", "agrega al backlog", "nueva tarea", o quiera cambiar la prioridad de una idea.
---

# Nueva idea

El objetivo es que la idea no se pierda. No la implementes ni interrogues al usuario.

1. Lee la tabla de `tasks/README.md`. Si ya existe una tarea parecida, propón ampliarla en vez de duplicarla. Si está `descartada`, dile por qué se descartó.
2. Copia `tasks/_template.md` a `tasks/<slug>.md`. Llena cada sección con lo que se pueda inferir de la conversación y del código. Lo que no sepas va en **Dudas abiertas**; no lo inventes.
3. Escribe criterios de aceptación verificables: "cuando X, entonces Y".
4. Usa la prioridad que diga el usuario. Si no dice, propón una comparándola con las que ya hay y menciónalo.
5. Corre `npm run tasks` para validar y regenerar la tabla. No edites la tabla a mano.
6. Responde en dos o tres líneas: qué anotaste, con qué prioridad y qué dudas quedaron.
