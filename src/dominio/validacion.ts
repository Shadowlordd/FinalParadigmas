/*
* comprueba que los datos sean validos, por ejemplo que la descripcion no este vacia
*/

import { ESTADOS, DIFICULTADES, PRIORIDADES, DatosNuevaTarea, Tarea } from "./tarea";
import type { CambiosTarea } from "./operacionesTareas";

/** Devuelve errores, sin lanzar excepciones ni realizar entrada/salida. */
export function validarDatos(datos: DatosNuevaTarea): string[] {
  const errores: string[] = [];
  if (!datos.descripcion.trim()) errores.push("La descripcion no puede estar vacia.");
  if (!PRIORIDADES.includes(datos.prioridad)) errores.push("Prioridad invalida.");
  if (!DIFICULTADES.includes(datos.dificultad)) errores.push("Dificultad invalida.");
  if (datos.vencimiento && !Number.isFinite(datos.vencimiento.getTime())) errores.push("Fecha invalida.");
  return errores;
}
export function validarCambios(tarea: Tarea, cambios: CambiosTarea): string[] {
  const candidata = { ...tarea, ...cambios };
  const errores = validarDatos({ ...candidata, etiquetas: [...candidata.etiquetas] });
  return ESTADOS.includes(candidata.estado) ? errores : [...errores, "Estado inválido."];
}
