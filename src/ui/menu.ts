import { GestorTareas } from "../aplicacion/gestorTareas";
import { ESTADOS, PRIORIDADES, DIFICULTADES } from "../dominio/tarea";
import { CRITERIOS } from "../dominio/ordenamiento";
import { coincideTexto, esDelEstado, esPrioridadAlta, esTerminada, estaVencida, comparteEtiquetaCon } from "../dominio/predicados";
import { todas, no } from "../dominio/reglas";
import { consultarUrgentes } from "../dominio/consultas";
import { obligatorio, entero, elegir, pedirFecha, pedirEtiquetas } from "./entrada";
import { formatDetalles, mostrarListado, mostrarEstadisticas } from "./vistaTareas";
import { exportarHechos } from "../infraestructura/exportadorProlog";

/** Diálogo estructurado: control secuencial, selección y repetición.
 * Las transformaciones están delegadas al gestor; los efectos permanecen aquí.
 */
export function ejecutarMenu(gestor: GestorTareas, archivoHechos: string): void {
  let opcion: number;
  do {
    console.log("\n=== Gestor de tareas ===\n1: Todas\n2: Por estado\n3: Detalles\n4: Buscar\n5: Agregar\n6: Editar\n7: Eliminar\n8: Ordenar\n9: Estadísticas\n10: Prioridad alta\n11: Relacionadas\n12: Vencidas\n13: Exportar hechos para Prolog\n14: Urgentes\n0: Salir");
    opcion = entero("Opción: ", 0, 14);
    try {
      switch (opcion) {
        case 1:
          mostrarListado(gestor.listar(), "Todas las tareas");
          break;
        case 2:
          mostrarListado(gestor.consultar(esDelEstado(elegir("Estado: ", ESTADOS))), "Por estado");
          break;
        case 3: {
          const tarea = gestor.buscar(entero("ID: ", 1, Number.MAX_SAFE_INTEGER));
          if (!tarea) throw new Error("No existe una tarea con ese ID.");
          console.log(formatDetalles(tarea));
          break;
        }
        case 4:
          mostrarListado(gestor.consultar(coincideTexto(obligatorio("Texto a buscar: "))), "Resultados");
          break;
        case 5: {
          const descripcion = obligatorio("Descripción: ");
          const dificultad = elegir("Dificultad: ", DIFICULTADES);
          const prioridad = elegir("Prioridad: ", PRIORIDADES);
          const vencimiento = pedirFecha();
          const etiquetas = pedirEtiquetas();
          const tarea = gestor.agregar({ descripcion, dificultad, prioridad, vencimiento, etiquetas }, new Date());
          console.log(`Tarea ${tarea.id} agregada y guardada.`);
          break;
        }
        case 6:
          editarDesdeConsola(gestor);
          break;
        case 7:
          gestor.eliminar(entero("ID: ", 1, Number.MAX_SAFE_INTEGER));
          console.log("Tarea eliminada y guardada.");
          break;
        case 8:
          mostrarListado(gestor.ordenar(elegir("Ordenar por: ", CRITERIOS)), "Ordenadas");
          break;
        case 9:
          mostrarEstadisticas(gestor.estadisticas());
          break;
        case 10:
          mostrarListado(gestor.consultar(esPrioridadAlta), "Prioridad alta");
          break;
        case 11: {
          const tarea = gestor.buscar(entero("ID: ", 1, Number.MAX_SAFE_INTEGER));
          if (!tarea) throw new Error("No existe una tarea con ese ID.");
          mostrarListado(gestor.consultar(comparteEtiquetaCon(tarea)), "Relacionadas por etiquetas");
          break;
        }
        case 12:
          mostrarListado(gestor.consultar(estaVencida(new Date())), "Todas las tareas con vencimiento pasado");
          break;
        case 13:
          exportarHechos(gestor.listar(), new Date(), archivoHechos);
          console.log("Hechos actualizados para Prolog: logica/hechos.pl");
          break;
        case 14:
          mostrarListado(consultarUrgentes(gestor.listar(), new Date()), "Urgentes: alta prioridad, vencidas y no terminadas");
          break;
        case 0:
          console.log("Hasta luego.");
      }
    } catch (error) {
      console.log("Error: " + (error instanceof Error ? error.message : String(error)));
    }
  } while (opcion !== 0);
}

/** Edita un campo por vez; obtiene el estado actual, no un listado obsoleto. */
function editarDesdeConsola(gestor: GestorTareas): void {
  const id = entero("ID: ", 1, Number.MAX_SAFE_INTEGER);
  if (!gestor.buscar(id)) throw new Error("No existe una tarea con ese ID.");
  const campo = elegir("Campo: ", ["descripcion", "estado", "vencimiento", "prioridad", "dificultad", "etiquetas"] as const);
  switch (campo) {
    case "descripcion": gestor.editar(id, { descripcion: obligatorio("Nueva descripción: ") }); break;
    case "estado": gestor.editar(id, { estado: elegir("Estado: ", ESTADOS) }); break;
    case "vencimiento": gestor.editar(id, { vencimiento: pedirFecha() }); break;
    case "prioridad": gestor.editar(id, { prioridad: elegir("Prioridad: ", PRIORIDADES) }); break;
    case "dificultad": gestor.editar(id, { dificultad: elegir("Dificultad: ", DIFICULTADES) }); break;
    case "etiquetas": gestor.editar(id, { etiquetas: pedirEtiquetas() }); break;
  }
  console.log("Tarea actualizada y guardada.");
}
