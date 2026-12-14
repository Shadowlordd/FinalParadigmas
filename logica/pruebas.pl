:- begin_tests(consultas).
:- ensure_loaded('reglas.pl').
test(prioridad) :- lista_prioridad_alta([1, 3]).
test(vencidas) :- lista_vencidas([1, 3]).
test(vencidas_activas) :- lista_vencidas_activas([1]).
test(relacionadas) :- lista_relacionadas(1, [2]).
test(urgente) :- urgente(1).
test(terminada_no_activa, [fail]) :- vencida_activa(3).
:- end_tests(consultas).
