/** Llave de `localStorage` (o base de IndexedDB) propia de esta app. Varias apps
 *  publicadas en el mismo dominio comparten almacenamiento: sin el prefijo, una
 *  podría leer o pisar los datos de otra. */
export const storageKey = (name: string): string => `${__APP_ID__}.${name}`;
