# Arquitectura

Monolito modular con capas. El primer nivel dice de qué trata la app; el segundo, qué papel cumple cada archivo.

```
src/
├─ app/                       composición: dependencies.ts y App.tsx
├─ reading/                   un módulo: un área del negocio
│  ├─ index.ts                API pública
│  ├─ domain/book/            agregado, sus reglas y el puerto de su repositorio
│  ├─ application/            un archivo por caso de uso
│  ├─ infrastructure/         implementaciones de los puertos
│  ├─ ui/                     store, página y componentes
│  └─ testing/                dobles en memoria
└─ shared/                    lo que usan varios módulos
```

Toda carpeta de `src/` es un módulo, salvo `app`, `shared` y `test` (la preparación de los tests).

El código genérico va en `src/shared`, en la capa que le toca: el manejo de fechas en `shared/domain/dates.ts`, un acceso al navegador en `shared/infrastructure`, un botón común en `shared/ui`. No hay carpetas `utils` ni `helpers`.

## Quién puede importar a quién

| Desde | Puede usar |
| --- | --- |
| `domain` | su dominio y `shared/domain`; ningún paquete |
| `application` | su `domain`, `shared/domain` y la API pública de otros módulos; ningún paquete |
| `infrastructure` | su `application` y `domain`, `shared/domain`, `shared/infrastructure`, la API pública de otros módulos y paquetes |
| `ui` | su `application` y `domain`, `shared/domain`, `shared/ui`, la API pública de otros módulos y paquetes; nunca `infrastructure` |
| `app` | la API pública y la `infrastructure` de cualquier módulo, y `shared` |
| `shared` | solo a sí mismo, con las mismas capas |

[eslint.config.js](../eslint.config.js) lo hace cumplir en el editor, en CI y cada vez que el agente edita un archivo.

## Recorrido de una acción

El usuario toca **Empezar** en un libro:

1. `BookCard` llama a `onStart(book.id)`. No sabe qué pasa después.
2. `reading-store` ejecuta el caso de uso y atrapa sus errores.
3. `startReadingBook` lee el libro, pide al dominio que valide y guarda el resultado.
4. `assertCanStartAnother` y `startReading` deciden. Si una regla no se cumple, lanzan `DomainError`.
5. `BookRepository` guarda. El caso de uso no sabe que detrás hay `localStorage`.
6. El store vuelve a leer la lista, o muestra el mensaje de la regla.

## Decisiones

**Módulos primero, capas después.** Abrir `src/` enseña de qué trata la app, y borrar una funcionalidad es borrar una carpeta.

**Los casos de uso declaran sus dependencias.** Cada módulo define su `ReadingDeps` y `app` lo satisface. En las apps anteriores los casos de uso importaban `Deps` desde `src/app`, que a su vez importaba Firebase: la capa interna dependía de la externa y un módulo no se podía probar ni mover solo.

**TypeScript idiomático en lugar de fp-ts.** `ReaderTaskEither` resolvía dos cosas: pasar dependencias y no ignorar errores. Un parámetro `deps` y `async/await` con `DomainError` resuelven lo mismo sin exigir otro vocabulario a quien lee. De la programación funcional se conserva lo que más rinde: datos inmutables, dominio puro y efectos en los bordes.

**Agregados como tipos y funciones, no clases.** Un valor inmutable y serializable se guarda tal cual y React detecta sus cambios por referencia. La unión discriminada impide estados imposibles, como un libro terminado sin fecha de término.

**`DomainError` separa "no se puede" de "falló".** El mensaje de una regla es para el usuario. Un error técnico va a la consola y el usuario ve un mensaje genérico.

**Un store por módulo.** Los módulos no comparten estado global. Si uno necesita datos de otro, los pide por su API pública.

**Ante datos ilegibles, fallar.** Un repositorio que devuelve una lista vacía cuando no entiende lo guardado provoca que el siguiente guardado borre todo.

**Llaves de almacenamiento con el nombre de la app.** El navegador comparte `localStorage` e IndexedDB entre todo lo que se publica en un mismo dominio, como varios proyectos de GitHub Pages. `storageKey` antepone el `name` de `package.json`. Cambiar ese nombre con la app ya en uso deja de encontrar los datos guardados.

## Cuándo no hace falta tanto

Una capa existe cuando tiene algo adentro. Un módulo de solo lectura puede no tener `infrastructure`, y un cálculo que usa un solo componente puede quedarse junto a él. Lo que no se negocia es la dirección de las dependencias.
