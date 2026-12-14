/**
 * Capa lógica: composición de predicados y motor de consulta.
 * Una regla se arma combinando hechos, sin escribir condiciones nuevas.
 */

import type { Tarea } from "./tarea";
import type { Predicado } from "./predicados";

/** Se cumple si se cumplen TODAS las reglas recibidas. */
export const todas =
  (...predicados: Predicado[]): Predicado =>
  (tarea: Tarea): boolean =>
    predicados.every(predicado => predicado(tarea));

/** Se cumple si se cumple AL MENOS UNA de las reglas recibidas. */
export const alguna =
  (...predicados: Predicado[]): Predicado =>
  (tarea: Tarea): boolean =>
    predicados.some(predicado => predicado(tarea));

/** Niega una regla. */
export const no =
  (predicado: Predicado): Predicado =>
  (tarea: Tarea): boolean =>
    !predicado(tarea);

/** Resuelve una consulta: devuelve las tareas que satisfacen la regla. */
export const consultar = (
  tareas: readonly Tarea[],
  regla: Predicado
): Tarea[] => tareas.filter(regla);
