import type { Tarea } from "../dominio/tarea";
export interface DatosPersistidos { tareas: Tarea[]; ultimoId: number; }
/** Contrato: cargar devuelve datos válidos; guardar falla lanzando una excepción. */
export interface RepositorioTareas {
  cargar(): DatosPersistidos;
  guardar(datos: DatosPersistidos): void;
}
