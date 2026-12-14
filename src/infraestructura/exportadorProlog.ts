import fs from "fs";
import path from "path";
import { Tarea } from "../dominio/tarea";
/** Escapa átomos: los textos se exportan como datos, no como código Prolog. */
function atomo(texto: string): string {
  return "'" + texto.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\r/g, "\\r").replace(/\n/g, "\\n") + "'";
}
function claveDia(fecha: Date): number { return fecha.getFullYear() * 10000 + (fecha.getMonth() + 1) * 100 + fecha.getDate(); }
/** Construye hechos a partir de la instantánea del gestor; no toca archivos. */
export function generarHechos(tareas: readonly Tarea[], hoy: Date): string {
  const hechos = tareas.flatMap(t => [
    `tarea(${t.id}, ${atomo(t.descripcion)}, ${atomo(t.estado)}, ${atomo(t.prioridad)}, ${atomo(t.dificultad)}).`,
    ...(t.vencimiento ? [`vencimiento(${t.id}, ${claveDia(t.vencimiento)}).`] : []),
    ...t.etiquetas.map(e => `etiqueta(${t.id}, ${atomo(e)}).`)
  ]);
  return "% Instantánea: volver a exportar después de cambiar tareas o de cambiar el día.\n" +
    ":- discontiguous tarea/5, vencimiento/2, etiqueta/2.\n" +
    ":- dynamic tarea/5, vencimiento/2, etiqueta/2.\n" +
    `hoy(${claveDia(hoy)}).\n` + hechos.join("\n") + "\n";
}
/** Efecto secundario aislado: guarda la instantánea para el intérprete Prolog. */
export function exportarHechos(tareas: readonly Tarea[], hoy: Date, archivo: string): void {
  fs.mkdirSync(path.dirname(archivo), { recursive: true });
  fs.writeFileSync(archivo, generarHechos(tareas, hoy), "utf-8");
}
