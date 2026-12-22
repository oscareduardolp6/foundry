/** Una regla del negocio dijo que no. Su mensaje se le puede enseñar al usuario
 *  tal cual; cualquier otro error es una falla técnica y no se muestra en crudo. */
export class DomainError extends Error {
  override readonly name = 'DomainError';
}
