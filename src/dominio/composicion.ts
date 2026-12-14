/** Composición de funciones del mismo tipo, de izquierda a derecha. */
export function pipe<T>(valor: T, ...pasos: Array<(entrada: T) => T>): T {
  return pasos.reduce((resultado, paso) => paso(resultado), valor);
}
