/**
 * define la estructura de una tarea, los estados, las dificultades y las prioridades
 * tambien construye tareas nuevas
 * 
 * Modelo del dominio: una tarea y los valores que puede tomar.
 * No conoce la consola, el archivo ni el menú.
 */

export type Estado = "pendiente" | "en curso" | "terminada";
export type Dificultad = "baja" | "media" | "alta";
export type Prioridad = "baja" | "media" | "alta";

export const ESTADOS: readonly Estado[] = ["pendiente", "en curso", "terminada"];
export const DIFICULTADES: readonly Dificultad[] = ["baja", "media", "alta"];
export const PRIORIDADES: readonly Prioridad[] = ["baja", "media", "alta"];

export interface Tarea {
  readonly id: number;
  readonly descripcion: string;
  readonly estado: Estado;
  readonly prioridad: Prioridad;
  readonly dificultad: Dificultad;
  readonly etiquetas: readonly string[];
  readonly creacion: Date;
  readonly vencimiento?: Date;
}

export interface DatosNuevaTarea {
  descripcion: string;
  prioridad: Prioridad;
  dificultad: Dificultad;
  etiquetas: string[];
  vencimiento?: Date;
}

/**
 * Construye una tarea nueva. Es pura: recibe la fecha actual en lugar de leerla.
 */
export function crearTarea(
  id: number,
  datos: DatosNuevaTarea,
  ahora: Date
): Tarea {
  const etiquetas = datos.etiquetas
    .map(etiqueta => etiqueta.trim().toLowerCase())
    .filter(etiqueta => etiqueta.length > 0);

  return {
    id,
    descripcion: datos.descripcion.trim(),
    estado: "pendiente",
    prioridad: datos.prioridad,
    dificultad: datos.dificultad,
    etiquetas,
    creacion: ahora,
    ...(datos.vencimiento ? { vencimiento: datos.vencimiento } : {})
  };
}
