import fs from "fs";
import path from "path";
import { DatosPersistidos, RepositorioTareas } from "../aplicacion/repositorioTareas";
import { Tarea, ESTADOS, DIFICULTADES, PRIORIDADES } from "../dominio/tarea";

function objeto(valor: unknown): Record<string, unknown> {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) throw new Error("Estructura JSON inválida.");
  return valor as Record<string, unknown>;
}
function fecha(valor: unknown): Date {
  if (typeof valor !== "string") throw new Error("Fecha JSON inválida.");
  const resultado = new Date(valor);
  if (!Number.isFinite(resultado.getTime())) throw new Error("Fecha JSON inválida.");
  return resultado;
}
/** Reconstruye y valida una tarea, aceptando el modelo antiguo sin campos nuevos. */
export function decodificarTarea(valor: unknown): Tarea {
  const t = objeto(valor);
  if (!Number.isSafeInteger(t.id) || (t.id as number) <= 0) throw new Error("ID inválido en JSON.");
  if (typeof t.descripcion !== "string" || !t.descripcion.trim()) throw new Error("Descripción inválida en JSON.");
  if (!ESTADOS.includes(t.estado as any)) throw new Error("Estado inválido en JSON.");
  const prioridad = t.prioridad ?? "media", dificultad = t.dificultad ?? "media", etiquetas = t.etiquetas ?? [];
  if (!PRIORIDADES.includes(prioridad as any) || !DIFICULTADES.includes(dificultad as any)) throw new Error("Prioridad/dificultad inválida en JSON.");
  if (!Array.isArray(etiquetas) || etiquetas.some(e => typeof e !== "string")) throw new Error("Etiquetas inválidas en JSON.");
  return { id: t.id as number, descripcion: t.descripcion.trim(), estado: t.estado as Tarea["estado"],
    prioridad: prioridad as Tarea["prioridad"], dificultad: dificultad as Tarea["dificultad"],
    etiquetas: [...new Set((etiquetas as string[]).map(e => e.trim().toLowerCase()).filter(Boolean))],
    creacion: fecha(t.creacion), vencimiento: t.vencimiento == null ? undefined : fecha(t.vencimiento) };
}
/** Implementación persistente del contrato. No oculta fallos ni reemplaza JSON corrupto. */
export class RepositorioArchivo implements RepositorioTareas {
  constructor(private readonly archivo: string) {}
  public cargar(): DatosPersistidos {
    if (!fs.existsSync(this.archivo)) return { tareas: [], ultimoId: 0 };
    const valor: unknown = JSON.parse(fs.readFileSync(this.archivo, "utf-8"));
    const antiguo = Array.isArray(valor);
    const contenido = antiguo ? { tareas: valor, ultimoId: 0 } : objeto(valor);
    if (!Array.isArray(contenido.tareas)) throw new Error("Se esperaba un arreglo de tareas.");
    const tareas = contenido.tareas.map(decodificarTarea);
    if (new Set(tareas.map(t => t.id)).size !== tareas.length) throw new Error("IDs duplicados en JSON.");
    const ultimoId = contenido.ultimoId;
    if (!Number.isSafeInteger(ultimoId) || (ultimoId as number) < 0) throw new Error("Ultimo ID inválido.");
    return { tareas, ultimoId: Math.max(ultimoId as number, 0, ...tareas.map(t => t.id)) };
  }
  public guardar(datos: DatosPersistidos): void {
    const temporal = this.archivo + ".tmp";
    try {
      fs.mkdirSync(path.dirname(this.archivo), { recursive: true });
      fs.writeFileSync(temporal, JSON.stringify(datos, null, 2), "utf-8");
      fs.renameSync(temporal, this.archivo);
    } catch (error) {
      if (fs.existsSync(temporal)) fs.unlinkSync(temporal);
      throw new Error("No se pudo guardar el archivo. No se confirmo el cambio: " + String(error));
    }
  }
}
