import { ESTADOS, DIFICULTADES, Tarea } from "./tarea";

export interface Conteo { cantidad: number; porcentaje: number; }
export interface Estadisticas {
  total: number;
  porEstado: Record<string, Conteo>;
  porDificultad: Record<string, Conteo>;
}
/** Calcula una proporción sin dividir por cero. */
export function porcentaje(cantidad: number, total: number): number {
  return total === 0 ? 0 : cantidad * 100 / total;
}
/** Resume el listado sin modificarlo. Un listado vacío tiene porcentajes cero. */
export function estadisticas(tareas: readonly Tarea[]): Estadisticas {
  const total = tareas.length;
  const resumir = (campo: "estado" | "dificultad", valores: readonly string[]) =>
    Object.fromEntries(valores.map(valor => {
      const cantidad = tareas.reduce((acum, t) => acum + Number(t[campo] === valor), 0);
      return [valor, { cantidad, porcentaje: porcentaje(cantidad, total) }];
    }));
  return { total, porEstado: resumir("estado", ESTADOS), porDificultad: resumir("dificultad", DIFICULTADES) };
}
