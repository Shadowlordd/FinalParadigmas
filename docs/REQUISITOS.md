# Mapa para la defensa

| Requisito | Implementación |
|---|---|
| ID numérico único | `dominio/operacionesTareas.ts`: `proximoId`; `ultimoId` se guarda junto con las tareas |
| Eliminación física | `eliminarDelListado` + `GestorTareas.eliminar`; opción 7 |
| Persistencia ⭐ | `RepositorioArchivo`, carga validada y escritura mediante archivo temporal |
| Ordenar por un atributo | `ordenarPor`; cuatro comparadores; opción 8 |
| Estadísticas ⭐ | `estadisticas` y `porcentaje`; opción 9 |
| Prioridad alta ⭐ | `esPrioridadAlta`; opción 10 y `prioridad_alta/1` en Prolog |
| Relacionadas ⭐ | `comparteEtiquetaCon`; opción 11 y `relacionada/2` |
| Vencidas ⭐ | `estaVencida`; opción 12 y `vencida/1` |
| Bonus anteriores | Pendiente: falta la consigna original |

## Estructurada

El menú usa secuencia, selección (`switch`) y repetición (`do/while`). La entrada se valida en funciones reutilizables de `ui/entrada.ts`. Los comentarios explican propósito, y las responsabilidades se separan en módulos. Los bucles se concentran en interacción, no en transformación de tareas. `break` termina ramas del `switch`, no salta arbitrariamente entre partes del programa.

## Orientada a objetos

`GestorTareas` coordina los casos de uso y oculta el estado. La persistencia pertenece a otra clase. `RepositorioTareas` define el contrato con los mensajes `cargar` y `guardar`: archivo y memoria responden a los mismos mensajes de forma diferente. Las clases están en archivos propios. No se agregan clases abstractas, herencia o sobrecarga sólo para decorar el trabajo.

El gestor no es puro: lee su estado y realiza guardados. No se debe confundir encapsulamiento con inmutabilidad. `readonly` controla asignaciones en TypeScript pero no congela objetos JavaScript; las fechas son mutables. Se devuelven copias defensivas para evitar que el consumidor cambie el estado interno.

## Funcional

Las operaciones reciben tareas como argumentos y devuelven resultados, sin consola ni disco. Se usan `map`, `filter`, `reduce`, `some`, `every`, funciones que retornan funciones y composición `pipe`. El ordenamiento copia antes de `sort`. La función de vencimiento recibe `hoy` en lugar de leer el reloj. La consulta urgente compone selección y ordenamiento y se ejecuta desde la opción 14.

Las funciones de validación pueden modificar un arreglo local de errores sin perder pureza: no mutan entradas ni estado observable externo. Las transformaciones hacen copias superficiales; no hay que afirmar que copian profundamente toda tarea.

La proporción 70/30 depende de cómo se cuentan las funciones. `inventario-funciones.txt` informa el criterio y no oculta que incluye callbacks. No presentar ese porcentaje como una certificación automática.

## Lógica

La implementación lógica genuina está en `logica/reglas.pl`, no en llamar “lógica” a un `filter`. Los hechos se exportan desde el estado del gestor, y Prolog resuelve consultas mediante reglas y unificación. Cada predicado expresa una idea: prioridad, terminación, vencimiento, relación o urgencia. Se seleccionan hechos antes de realizar comparaciones; la negación por fallo de `vencida_activa/1` se usa después de que el ID queda ligado.

Las relaciones se definen por etiquetas compartidas: es una decisión de modelado explícita. `findall` y `sort` construyen listados sin duplicados. La instantánea debe regenerarse y recargarse cuando cambian los datos o la fecha. El menú ofrece consultas equivalentes en TypeScript por comodidad, pero no invoca automáticamente SWI-Prolog.

## Recorrido sugerido de demostración

1. Agregar una tarea con prioridad y dificultad altas, vencimiento pasado y etiqueta `estudio`.
2. Listar y abrir detalles.
3. Editar descripción y estado; volver a consultar para comprobar los datos actuales.
4. Ordenar por vencimiento y mostrar estadísticas.
5. Consultar prioridad alta, relacionadas, vencidas y urgentes.
6. Exportar hechos y resolver una consulta en SWI-Prolog.
7. Eliminar, salir y reiniciar: comprobar persistencia y que el siguiente ID no se reutiliza.
8. Probar una descripción vacía y una fecha imposible.

## No afirmar durante la defensa

- Que todos los métodos de `GestorTareas` son puros.
- Que una interfaz valida el JSON en ejecución: el cargador lo valida explícitamente.
- Que usar `map` basta para hacer funcional una aplicación.
- Que `readonly` garantiza inmutabilidad profunda.
- Que se ejecutaron las pruebas Prolog aquí: quedaron sin ejecutar por falta del intérprete.
- Que los bonus originales están completos: aún falta conocerlos.
