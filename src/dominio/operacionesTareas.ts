/**
 * bacicamente agrega, actialuza, elimina y busca tareas en un listado ; calcula el proximo ID
 * 
 * Las Operaciones del núcleo funcional: reciben tareas y devuelven tareas nuevas.
 * No imprimen, no leen teclado y no guardan archivos.
 */

import type { Dificultad, Estado, Prioridad, Tarea } from "./tarea";

/** Campos que se pueden modificar. No incluye id ni creación: son inmutables. */
export interface CambiosTarea {
  descripcion?: string;
  estado?: Estado;
  prioridad?: Prioridad;
  dificultad?: Dificultad;
  etiquetas?: string[];
  vencimiento?: Date;
}

/** Devuelve un arreglo nuevo con la tarea agregada al final. */
export function agregarAlListado(
  tareas: readonly Tarea[],
  nueva: Tarea
): Tarea[] {
  return [...tareas, nueva];
}

/** Devuelve un arreglo nuevo con la tarea indicada actualizada. */
export function actualizarEnListado(
  tareas: readonly Tarea[],
  id: number,
  cambios: CambiosTarea
): Tarea[] {
  return tareas.map(tarea =>
    tarea.id === id ? { ...tarea, ...cambios } : tarea
  );
}

/** Devuelve un arreglo nuevo sin la tarea indicada. */
export function eliminarDelListado(
  tareas: readonly Tarea[],
  id: number
): Tarea[] {
  return tareas.filter(tarea => tarea.id !== id);
}

/** Busca una tarea por id. */
export function buscarPorId(
  tareas: readonly Tarea[],
  id: number
): Tarea | undefined {
  return tareas.find(tarea => tarea.id === id);
}

/**
 * Calcula el próximo id sin reutilizar números: tiene en cuenta
 * el último id persistido y el mayor id que haya en el arreglo.
 */
export function proximoId(
  tareas: readonly Tarea[],
  ultimoId: number
): number {
  return Math.max(ultimoId, 0, ...tareas.map(tarea => tarea.id)) + 1;
}
