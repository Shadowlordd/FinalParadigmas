import readline from "readline-sync";
import { parsearFecha } from "../dominio/fechas";
/** Entrada/salida estructurada. Validación y repetición se concentran aquí. */
export function texto(mensaje: string): string { return readline.question(mensaje); }
export function obligatorio(mensaje: string): string {
  while (true) {
    const valor = texto(mensaje).trim();
    if (valor) return valor;
    console.log("El texto no puede quedar vacío.");
  }
}
export function entero(mensaje: string, minimo: number, maximo: number): number {
  while (true) {
    const valor = texto(mensaje).trim();
    const numero = Number(valor);
    if (valor && Number.isSafeInteger(numero) && numero >= minimo && numero <= maximo) return numero;
    console.log(`Ingrese un entero entre ${minimo} y ${maximo}.`);
  }
}
export function elegir<T extends string>(mensaje: string, valores: readonly T[]): T {
  valores.forEach((valor, i) => console.log(`${i + 1}: ${valor}`));
  return valores[entero(mensaje, 1, valores.length) - 1];
}
export function pedirFecha(): Date | undefined {
  while (true) {
    const valor = texto("Vencimiento (AAAA-MM-DD, vacío = sin fecha): ").trim();
    if (!valor) return undefined;
    const fecha = parsearFecha(valor);
    if (fecha) return fecha;
    console.log("Fecha inexistente o formato inválido.");
  }
}
export function pedirEtiquetas(): string[] {
  return [...new Set(texto("Etiquetas separadas por coma (opcional): ").split(",").map(e => e.trim().toLowerCase()).filter(Boolean))];
}
