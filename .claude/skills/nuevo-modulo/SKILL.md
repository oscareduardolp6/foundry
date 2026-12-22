---
name: nuevo-modulo
description: Crea un módulo de dominio, un agregado o un caso de uso con la estructura por capas del proyecto. Úsala cuando haga falta un módulo nuevo en src/, agregar una operación de negocio a uno existente, o cuando el usuario pregunte dónde va cierto código.
---

# Nuevo módulo, agregado o caso de uso

Lee `docs/arquitectura.md` y un módulo existente antes de escribir: `src/reading` es la referencia mientras siga en el repo.

## ¿Módulo nuevo o existente?

Un módulo es un área del negocio con su propio vocabulario, no una pantalla. Si comparte reglas o se guarda junto con algo que ya existe, va en ese módulo. Si dudas, empieza en el existente: separar después es más barato que unir.

Cada módulo es una carpeta directa de `src/`, por ejemplo `src/users`. `app`, `shared` y `test` están reservados. Lo genérico que usan varios módulos, como las fechas, no es un módulo: va en `src/shared/domain`, `infrastructure` o `ui`.

## Orden

1. **Dominio**, `domain/<agregado>/`: el tipo inmutable y sus operaciones, los tests de cada regla y el puerto `<agregado>-repository.ts`. Los estados con datos distintos son una unión discriminada. Una regla que se rompe lanza `DomainError` con un mensaje para el usuario.
2. **Casos de uso**, `application/`: un archivo por operación, con nombre de verbo y objeto (`finish-reading-book.ts`). Firma `(deps, input) => Promise<…>`, pidiendo con `Pick` solo los puertos que usa. Las reglas se quedan en el dominio; el caso de uso solo coordina.
3. **Dobles**, `testing/`: repositorio en memoria, reloj fijo e ids predecibles.
4. **Infraestructura**, `infrastructure/`: el adaptador, que valida lo que lee y falla si no lo entiende. Las llaves de almacenamiento local salen de `storageKey`.
5. **UI**, `ui/`: un store que llama los casos de uso, una página y componentes que solo reciben props.
6. **API pública**, `index.ts`: exporta la página, el tipo de dependencias y nada más hasta que otro módulo lo necesite.
7. **Composición:** un campo en `AppDeps` y el montaje en `App`.

No crees carpetas vacías: una capa aparece cuando tiene algo adentro. Termina con `npm run check`.
