/* Puertos que usan varios módulos. Los propios de un módulo viven en su dominio. */

/** Instante actual en epoch ms. */
export type Clock = () => number;
export type IdGenerator = () => string;
