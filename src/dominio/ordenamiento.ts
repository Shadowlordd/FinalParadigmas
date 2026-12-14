/**
 * Ordenamiento funcional: no muta el arreglo recibido.
 * Los criterios viven en una tabla de comparadores, no en una cadena de if.
 */

import type { Dificultad, Tarea } from "./tarea";

export type CriterioOrden =
  | "titulo"
  | "vencimiento"
  | "creacion"
  | "dificultad";

export const CRITERIOS: readonly CriterioOrden[] = [
  "titulo",
  "vencimiento",
  "creacion",
  "dificultad"
];

const PESO_DIFICULTAD: Record<Dificultad, number> = {
  baja: 1,
  media: 2,
  alta: 3
};

const SIN_FECHA = Number.MAX_SAFE_INTEGER;

const COMPARADORES: Record<CriterioOrden, (a: Tarea, b: Tarea) => number> = {
  titulo: (a, b) => a.descripcion.localeCompare(b.descripcion, "es"),
  creacion: (a, b) => a.creacion.getTime() - b.creacion.getTime(),
  vencimiento: (a, b) =>
    (a.vencimiento?.getTime() ?? SIN_FECHA) -
    (b.vencimiento?.getTime() ?? SIN_FECHA),
  dificultad: (a, b) =>
    PESO_DIFICULTAD[b.dificultad] - PESO_DIFICULTAD[a.dificultad]
};

/** Devuelve una copia ordenada del arreglo. */
export function ordenarPor(
  tareas: readonly Tarea[],
  criterio: CriterioOrden
): Tarea[] {
  return [...tareas].sort(COMPARADORES[criterio]);
}
