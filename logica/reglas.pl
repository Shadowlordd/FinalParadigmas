% Programación logica real en Prolog: hechos + reglas + consultas.

% Los hechos son la instantanea exportada por la opción 13 del menu.
:- ensure_loaded('hechos.pl').

% Un predicado, una idea. La seleccion restrictiva precede a la comparacion.

prioridad_alta(Id) :- tarea(Id, _, _, alta, _).
terminada(Id) :- tarea(Id, _, terminada, _, _).
vencida(Id) :-
    vencimiento(Id, Fecha),
    hoy(Hoy),
    Fecha < Hoy.
vencida_activa(Id) :-
    vencida(Id),
    \+ terminada(Id).
relacionada(Id, Otra) :-
    etiqueta(Id, Etiqueta),
    etiqueta(Otra, Etiqueta),
    Id =\= Otra.
urgente(Id) :-
    prioridad_alta(Id),
    vencida_activa(Id).

% findall + sort elimina duplicados de tareas con varias etiquetas comunes.
lista_prioridad_alta(Ids) :- findall(Id, prioridad_alta(Id), Resultado), sort(Resultado, Ids).
lista_vencidas(Ids) :- findall(Id, vencida(Id), Resultado), sort(Resultado, Ids).
lista_relacionadas(Id, Ids) :- findall(Otra, relacionada(Id, Otra), Resultado), sort(Resultado, Ids).

lista_vencidas_activas(Ids) :- findall(Id, vencida_activa(Id), Resultado), sort(Resultado, Ids).
