/**
 * Utilidades de fecha. Todas son funciones puras: no leen el reloj del sistema.
 */

/** Devuelve la fecha del día sin hora, para comparar días completos. */
export function inicioDelDia(fecha: Date): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

/**
 * Convierte "AAAA-MM-DD" en Date. Devuelve undefined si el formato
 * o la fecha no son válidos (por ejemplo 2026-02-31).
 */
export function parsearFecha(texto: string): Date | undefined {
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto.trim());
  if (!coincidencia) {
    return undefined;
  }

  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  const fecha = new Date(anio, mes - 1, dia);

  const esValida =
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia;

  return esValida ? fecha : undefined;
}

/** Formatea una fecha como DD/MM/AAAA. */
export function formatearFecha(fecha?: Date): string {
  if (!fecha) {
    return "sin definir";
  }

  const dia = String(fecha.getDate()).padStart(2, "0");
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  return `${dia}/${mes}/${fecha.getFullYear()}`;
}
