import { Tarea } from "../dominio/tarea";
import { formatearFecha } from "../dominio/fechas";
import { Estadisticas } from "../dominio/estadisticas";
/** Formateadores puros: presentación separada de la impresión. */
export function formatTask(t: Tarea): string {
  return `${t.id} - ${t.descripcion} [${t.estado}] | dificultad: ${t.dificultad} | prioridad: ${t.prioridad} | vence: ${formatearFecha(t.vencimiento)}`;
}
export function formatDetalles(t: Tarea): string {
  return `${formatTask(t)}\nCreación: ${formatearFecha(t.creacion)}\nEtiquetas: ${t.etiquetas.join(", ") || "ninguna"}`;
}
/** La impresión es un efecto secundario explícito. */
export function mostrarListado(tareas: readonly Tarea[], titulo: string): void {
  console.log(`\n=== ${titulo} ===`);
  if (!tareas.length) console.log("No hay tareas para mostrar.");
  tareas.forEach(t => console.log(formatTask(t)));
}
export function mostrarEstadisticas(datos: Estadisticas): void {
  console.log(`\n=== Estadísticas ===\nTotal: ${datos.total}`);
  console.log("Por estado:");
  Object.entries(datos.porEstado).forEach(([nombre, c]) => console.log(`${nombre}: ${c.cantidad} (${c.porcentaje.toFixed(1)}%)`));
  console.log("Por dificultad:");
  Object.entries(datos.porDificultad).forEach(([nombre, c]) => console.log(`${nombre}: ${c.cantidad} (${c.porcentaje.toFixed(1)}%)`));
}
