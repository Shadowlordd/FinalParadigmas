/**
 * Capa lógica: cada predicado expresa UNA sola idea sobre una tarea.
 * Son funciones puras y reciben todos sus datos por parámetro.
 */

import type { Dificultad, Estado, Prioridad, Tarea } from "./tarea";
import { inicioDelDia } from "./fechas";

export type Predicado = (tarea: Tarea) => boolean;

/** ¿La tarea está en este estado? */
export const esDelEstado =
  (estado: Estado): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.estado === estado;

/** ¿La tarea tiene esta dificultad? */
export const esDeDificultad =
  (dificultad: Dificultad): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.dificultad === dificultad;

/** ¿La tarea tiene esta prioridad? */
export const esDePrioridad =
  (prioridad: Prioridad): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.prioridad === prioridad;

/** Hecho derivado: la tarea ya está terminada. */
export const esTerminada: Predicado = esDelEstado("terminada");

/** Hecho derivado: la tarea es de prioridad alta. */
export const esPrioridadAlta: Predicado = esDePrioridad("alta");

/** ¿La tarea tiene fecha de vencimiento anterior a hoy? */
export const estaVencida =
  (hoy: Date): Predicado =>
  (tarea: Tarea): boolean => {
    if (tarea.vencimiento === undefined) {
      return false;
    }

    return (
      inicioDelDia(tarea.vencimiento).getTime() < inicioDelDia(hoy).getTime()
    );
  };

/** ¿La tarea tiene una etiqueta determinada? */
export const tieneEtiqueta =
  (etiqueta: string): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.etiquetas.includes(etiqueta.trim().toLowerCase());

/** ¿Comparte al menos una etiqueta con otra tarea? (no se compara consigo misma) */
export const comparteEtiquetaCon =
  (otra: Tarea): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.id !== otra.id &&
    tarea.etiquetas.some(etiqueta => otra.etiquetas.includes(etiqueta));

/** ¿La descripción contiene el texto buscado, sin distinguir mayúsculas? */
export const coincideTexto =
  (texto: string): Predicado =>
  (tarea: Tarea): boolean => {
    const buscado = texto.trim().toLowerCase();
    return tarea.descripcion.toLowerCase().includes(buscado);
  };

/** ¿Es la tarea con este id? */
export const esMismaTarea =
  (id: number): Predicado =>
  (tarea: Tarea): boolean =>
    tarea.id === id;
