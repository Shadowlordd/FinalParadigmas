import { DatosPersistidos, RepositorioTareas } from "../aplicacion/repositorioTareas";
import { decodificarTarea } from "./repositorioArchivo";
/** Segunda implementación del contrato: permite probar sin archivos. */
export class RepositorioMemoria implements RepositorioTareas {
  private contenido: DatosPersistidos = { tareas: [], ultimoId: 0 };
  public cargar(): DatosPersistidos {
    return { ultimoId: this.contenido.ultimoId, tareas: this.contenido.tareas.map(t => decodificarTarea(JSON.parse(JSON.stringify(t)))) };
  }
  public guardar(datos: DatosPersistidos): void {
    this.contenido = { ultimoId: datos.ultimoId, tareas: datos.tareas.map(t => decodificarTarea(JSON.parse(JSON.stringify(t)))) };
  }
}
