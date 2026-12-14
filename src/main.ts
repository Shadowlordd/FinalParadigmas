import path from "path";
import { GestorTareas } from "./aplicacion/gestorTareas";
import { RepositorioArchivo } from "./infraestructura/repositorioArchivo";
import { ejecutarMenu } from "./ui/menu";
/** Punto de entrada: reúne dependencias y maneja fallos de carga. */
function main(): void {
  const raiz = path.resolve(__dirname, "..");
  try {
    const gestor = new GestorTareas(new RepositorioArchivo(path.join(raiz, "tasks.json")));
    ejecutarMenu(gestor, path.join(raiz, "logica", "hechos.pl"));
  } catch (error) {
    console.error("No se inicio el programa: " + (error instanceof Error ? error.message : String(error)));
    console.error("Revise tasks.json. El archivo no fue reemplazado.");
    process.exitCode = 1;
  }
}
main();
