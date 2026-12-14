import { ESTADOS, DIFICULTADES, PRIORIDADES, DatosNuevaTarea, Tarea } from "./tarea";
import type { CambiosTarea } from "./operacionesTareas";

/** Devuelve errores, sin lanzar excepciones ni realizar entrada/salida. */
export function validarDatos(datos: DatosNuevaTarea): string[] {
  const errores: string[] = [];
  if (!datos.descripcion.trim()) errores.push("La descripción no puede estar vacía.");
  if (!PRIORIDADES.includes(datos.prioridad)) errores.push("Prioridad inválida.");
  if (!DIFICULTADES.includes(datos.dificultad)) errores.push("Dificultad inválida.");
  if (datos.vencimiento && !Number.isFinite(datos.vencimiento.getTime())) errores.push("Fecha inválida.");
  return errores;
}
export function validarCambios(tarea: Tarea, cambios: CambiosTarea): string[] {
  const candidata = { ...tarea, ...cambios };
  const errores = validarDatos({ ...candidata, etiquetas: [...candidata.etiquetas] });
  return ESTADOS.includes(candidata.estado) ? errores : [...errores, "Estado inválido."];
}
