import { crearTarea, DatosNuevaTarea, Tarea } from "../dominio/tarea";
import { agregarAlListado, actualizarEnListado, eliminarDelListado, buscarPorId, proximoId, CambiosTarea } from "../dominio/operacionesTareas";
import { ordenarPor, CriterioOrden } from "../dominio/ordenamiento";
import { estadisticas } from "../dominio/estadisticas";
import { validarDatos, validarCambios } from "../dominio/validacion";
import { Predicado } from "../dominio/predicados";
import { consultar } from "../dominio/reglas";
import { DatosPersistidos, RepositorioTareas } from "./repositorioTareas";

/** Coordina los casos de uso. No lee teclado ni muestra mensajes.
 * El repositorio se inyecta: archivo en producción, memoria en pruebas.
 * Sus operaciones escriben antes de actualizar el estado; propagan errores.
 */
export class GestorTareas {
  private datos: DatosPersistidos;
  constructor(private readonly repositorio: RepositorioTareas) {
    this.datos = repositorio.cargar();
  }
  private confirmar(datos: DatosPersistidos): void {
    this.repositorio.guardar(datos);
    this.datos = datos;
  }
  /** Copia defensiva: el consumidor no obtiene acceso mutable al estado. */
  public listar(): Tarea[] {
    return this.datos.tareas.map(t => ({ ...t, etiquetas: [...t.etiquetas],
      creacion: new Date(t.creacion), vencimiento: t.vencimiento ? new Date(t.vencimiento) : undefined }));
  }
  public buscar(id: number): Tarea | undefined { return buscarPorId(this.listar(), id); }
  public agregar(datos: DatosNuevaTarea, ahora: Date): Tarea {
    const errores = validarDatos(datos);
    if (!Number.isFinite(ahora.getTime())) errores.push("Fecha de creación inválida.");
    if (errores.length) throw new Error(errores.join(" "));
    const id = proximoId(this.datos.tareas, this.datos.ultimoId);
    const nueva = crearTarea(id, datos, new Date(ahora));
    const copia = { ...nueva, vencimiento: nueva.vencimiento ? new Date(nueva.vencimiento) : undefined };
    this.confirmar({ tareas: agregarAlListado(this.datos.tareas, copia), ultimoId: id });
    return this.buscar(id)!;
  }
  public editar(id: number, cambios: CambiosTarea): void {
    const tarea = this.buscar(id);
    if (!tarea) throw new Error("No existe una tarea con ese ID.");
    const normalizados: CambiosTarea = { ...cambios };
    if (cambios.descripcion !== undefined) normalizados.descripcion = cambios.descripcion.trim();
    if (cambios.etiquetas) normalizados.etiquetas = [...new Set(cambios.etiquetas.map(e => e.trim().toLowerCase()).filter(Boolean))];
    if (cambios.vencimiento) normalizados.vencimiento = new Date(cambios.vencimiento);
    const errores = validarCambios(tarea, normalizados);
    if (errores.length) throw new Error(errores.join(" "));
    this.confirmar({ ...this.datos, tareas: actualizarEnListado(this.datos.tareas, id, normalizados) });
  }
  public eliminar(id: number): void {
    if (!this.buscar(id)) throw new Error("No existe una tarea con ese ID.");
    this.confirmar({ ...this.datos, tareas: eliminarDelListado(this.datos.tareas, id) });
  }
  public consultar(regla: Predicado): Tarea[] { return consultar(this.listar(), regla); }
  public ordenar(criterio: CriterioOrden): Tarea[] { return ordenarPor(this.listar(), criterio); }
  public estadisticas() { return estadisticas(this.listar()); }
}
