import type { Tarea } from "./tarea";
import type { Predicado } from "./predicados";
import { esPrioridadAlta, esTerminada, estaVencida } from "./predicados";
import { todas, no, consultar } from "./reglas";
import { ordenarPor } from "./ordenamiento";
import { pipe } from "./composicion";

/** Regla derivada: prioridad alta, sin terminar y con vencimiento pasado. */
export const esUrgente = (hoy: Date): Predicado =>
  todas(esPrioridadAlta, no(esTerminada), estaVencida(hoy));

/** Composición usada por la aplicación: seleccionar urgentes y ordenar por vencimiento. */
export function consultarUrgentes(tareas: readonly Tarea[], hoy: Date): Tarea[] {
  return pipe<Tarea[]>([...tareas],
    listado => consultar(listado, esUrgente(hoy)),
    listado => ordenarPor(listado, "vencimiento")
  );
}
