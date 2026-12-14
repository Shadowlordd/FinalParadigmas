% Datos iniciales de demostración, reemplazables desde la opción 13.
:- discontiguous tarea/5, vencimiento/2, etiqueta/2.
:- dynamic tarea/5, vencimiento/2, etiqueta/2.
hoy(20261211).
tarea(1, 'Preparar defensa', pendiente, alta, alta).
vencimiento(1, 20261201).
etiqueta(1, estudio).
tarea(2, 'Revisar presentación', 'en curso', media, media).
etiqueta(2, estudio).
tarea(3, 'Entregar ejercicio', terminada, alta, baja).
vencimiento(3, 20261201).
