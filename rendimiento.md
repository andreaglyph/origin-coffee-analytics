# Rendimiento del motor de analítica – Café Origen v0.2

## 1. Objetivo

Este documento presenta el análisis del rendimiento del motor de analítica de Café Origen. Se clasifican sus funciones según la complejidad temporal y espacial, utilizando la notación Big O y las mediciones obtenidas durante los MiniRetos 5, 6 y 7.

El propósito es identificar qué funciones pueden representar un riesgo cuando aumenta la cantidad de ventas y establecer prioridades de optimización.

## 2. Clasificación de funciones

En la tabla se utiliza la siguiente notación:

- `n`: cantidad de ventas.
- `c`: cantidad de ciudades diferentes.
- `p`: cantidad de productos diferentes.
- `k`: cantidad de elementos solicitados en un resultado.

| Función | Qué hace | Tiempo | Espacio | Justificación | Operaciones o medición con 10.000 ventas |
|---|---|---|---|---|---|
| `totalVendido()` | Calcula el valor total de las ventas. | O(n) | O(1) | Recorre las ventas y utiliza un acumulador. | 10.000 operaciones instrumentadas. |
| `ventaMayor()` | Encuentra la venta de mayor valor. | O(n) | O(1) | Recorre las ventas y conserva el registro mayor. | 20.000 operaciones instrumentadas. |
| `totalPorCiudad()` (Día 1) | Agrupa el valor vendido por ciudad. | O(n) | O(c) | Recorre las ventas y almacena un total por ciudad. | 20.000 operaciones instrumentadas. |
| `primeraVenta()` | Devuelve la primera venta. | O(1) | O(1) | Accede directamente a la posición cero del arreglo. | 1 operación instrumentada. |
| `clientesRecurrentes()` | Encuentra clientes que realizaron más de una compra. | O(n²) observado | O(n) | Utiliza dos ciclos anidados y almacena los clientes encontrados. | No se dispone de una medición exacta para 10.000 ventas. |
| `totalCiudadCadena()` | Calcula el total de ventas de una ciudad mediante métodos encadenados. | O(n) | O(n) | Utiliza map, filter, map y reduce. Crea tres arreglos intermedios y copias de objetos. | Pendiente de medir. |
| `totalCiudadUnaPasada()` | Calcula el total de ventas de una ciudad con un único recorrido. | O(n) | O(1) | Utiliza un ciclo y un acumulador sin crear arreglos intermedios. | Pendiente de medir. |
| `valorVenta()` | Calcula el valor de una venta. | O(1) | O(1) | Realiza una multiplicación. | No instrumentada individualmente. |
| `unidadesVendidas()` | Suma las unidades vendidas. | O(n) | O(1) | Recorre las ventas y utiliza un acumulador. | Pendiente de medir. |
| `ventaMayor()` (versión sin contador) | Encuentra el registro de mayor valor. | O(n) | O(1) | Recorre el arreglo y conserva el máximo. | Pendiente de medir. |
| `ticketPromedio()` | Calcula el promedio de los valores de las ventas. | O(n) | O(1) | Utiliza variables acumuladoras y un recorrido. | Pendiente de medir. |
| `ventasPorCiudad()` | Suma las ventas de una ciudad específica. | O(n) | O(1) | Recorre las ventas y acumula los valores que coinciden. | Pendiente de medir. |
| `totalVendidoM()` | Calcula el valor total utilizando reduce. | O(n) | O(1) | Reduce los elementos en un acumulador sin crear arreglos intermedios. | Pendiente de medir. |
| `unidadesVendidasM()` | Suma las unidades utilizando reduce. | O(n) | O(1) | Utiliza un acumulador durante el recorrido. | Pendiente de medir. |
| `ventasPorCiudadM()` | Filtra las ventas de una ciudad y suma sus valores. | O(n) | O(n) | filter crea un arreglo nuevo con las coincidencias. | Pendiente de medir. |
| `unidadesPorProducto()` | Agrupa las unidades vendidas por producto. | O(n) | O(p) | Recorre las ventas y almacena un registro por producto. | Pendiente de medir. |
| `topProductosPorValor()` | Agrupa productos, los ordena por valor y devuelve los primeros k. | O(n + p log p) | O(p) | Agrupa mediante reduce, crea un arreglo con Object.values y lo ordena. | Pendiente de medir. |
| `ventasDelDia()` | Filtra las ventas correspondientes a una fecha. | O(n) | O(n) | filter crea un nuevo arreglo con las ventas coincidentes. | Pendiente de medir. |

**Nota:** Las funciones instrumentadas del MiniReto 5 utilizan contadores de operaciones. Las demás complejidades se clasificaron mediante la lectura de su implementación. Los datos pendientes no se presentan como mediciones realizadas.

## 3. Evidencia de mediciones

### MiniReto 5 – Instrumentación

Se midieron las operaciones de cuatro funciones con diferentes tamaños de entrada.

| Cantidad de ventas | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Los resultados muestran que las tres primeras funciones aumentan proporcionalmente con la cantidad de ventas, mientras que `primeraVenta()` mantiene una operación constante.

### MiniReto 6 – Clientes recurrentes

Se realizaron mediciones de tiempo para observar el comportamiento de la función `clientesRecurrentes()`.

| Cantidad de ventas | Tiempo medido |
|---:|---:|
| 1.000 | 6,853 ms |
| 2.000 | 11,704 ms |
| 4.000 | 38,500 ms |
| 8.000 | 146,073 ms |
| 16.000 | 675,431 ms |
| 100.000 | 31.416 segundos |

Las mediciones muestran que el tiempo aumenta considerablemente a medida que crece el arreglo. Esto se relaciona con los dos ciclos anidados utilizados para comparar los clientes.

Con 100.000 ventas se encontraron 26.680 clientes recurrentes.

### MiniReto 7 – Complejidad espacial

Se analizaron dos implementaciones para calcular el total vendido por ciudad.

| Característica | Versión encadenada | Una sola pasada |
|---|---:|---:|
| Recorridos | 4 | 1 |
| Arreglos intermedios | 3 | 0 |
| Tiempo | O(n) | O(n) |
| Espacio | O(n) | O(1) |

La versión encadenada genera arreglos intermedios y copias de objetos. La versión de una sola pasada utiliza un acumulador y variables auxiliares, por lo que necesita menos memoria adicional.

## 4. Proyección

Para estimar el comportamiento con 1.000.000 de ventas se utilizan las mediciones disponibles y la complejidad observada de cada función.

### Funciones lineales del MiniReto 5

Las funciones `totalVendido`, `ventaMayor` y `totalPorCiudad` presentan un crecimiento lineal en el contador de operaciones.

Al pasar de 10.000 a 1.000.000 de ventas, el tamaño de entrada aumenta 100 veces.

| Función | Operaciones con 10.000 ventas | Proyección para 1.000.000 |
|---|---:|---:|
| totalVendido | 10.000 | 1.000.000 |
| ventaMayor | 20.000 | 2.000.000 |
| totalPorCiudad | 20.000 | 2.000.000 |
| primeraVenta | 1 | 1 |

Estas cifras son proyecciones de operaciones instrumentadas, no tiempos de ejecución.

### Clientes recurrentes

La medición real con 100.000 ventas fue de 31,416 segundos.

Como el comportamiento observado se aproxima a O(n²), al multiplicar la entrada por 10 se estima que el tiempo puede multiplicarse por 100:

31,416 × 100 = 3.141,6 segundos.

Esto equivale aproximadamente a:

**52 minutos y 22 segundos para 1.000.000 de ventas.**

Es una estimación basada en el modelo cuadrático y en una medición real, no una ejecución comprobada.

### Versiones de totalCiudad

Las dos versiones tienen complejidad temporal O(n). Por tanto, al multiplicar la entrada por 100, el trabajo de recorrido también crecería aproximadamente 100 veces.

No se asigna un tiempo en segundos porque todavía no se dispone de una medición de referencia para estas funciones.

## 5. Riesgos

Las funciones se ordenan según el impacto potencial de su crecimiento en tiempo y memoria.

| Prioridad | Función | Riesgo | Motivo |
|---:|---|---|---|
| 1 | `clientesRecurrentes()` | Muy alto | Sus ciclos anidados producen crecimiento cuadrático y el tiempo aumenta considerablemente con los datos. |
| 2 | `topProductosPorValor()` | Alto | Agrupa productos y posteriormente ordena todos los productos diferentes. |
| 3 | `totalCiudadCadena()` | Alto | Crea arreglos intermedios y copias de objetos que aumentan el consumo de memoria. |
| 4 | `ventasPorCiudadM()` | Medio | Genera un arreglo adicional con las ventas filtradas. |
| 5 | `ventasDelDia()` | Medio | Genera un arreglo nuevo con los registros coincidentes. |
| 6 | `totalPorCiudad()` y `unidadesPorProducto()` | Medio | Almacenan información agrupada que crece según las ciudades o productos diferentes. |
| 7 | Funciones de recorrido y acumulación | Bajo | Recorren los datos una vez y utilizan memoria auxiliar constante. |
| 8 | `primeraVenta()` y `valorVenta()` | Muy bajo | Realizan operaciones de acceso o cálculo constante. |

El criterio principal es el crecimiento del tiempo de ejecución y de la memoria adicional cuando aumenta el número de ventas.

La función de clientes recurrentes representa la mayor prioridad porque sus mediciones evidencian un crecimiento considerable y su implementación realiza comparaciones repetidas.

## 6. Plan de optimización

### Función prioritaria: clientesRecurrentes()

La implementación actual utiliza dos ciclos anidados para comparar los clientes de diferentes ventas.

En cada comparación verifica si los identificadores de cliente son iguales. Además, utiliza `includes()` para comprobar si el cliente ya fue agregado al arreglo de recurrentes.

Esto genera trabajo repetido porque se comparan muchos pares de ventas y se vuelve a buscar si un cliente ya existe en el resultado.

### Propuesta de mejora

Para optimizar la función se propone utilizar un `Map` o un `Set` para almacenar los clientes encontrados y evitar búsquedas repetidas en un arreglo.

La idea sería:

1. Recorrer las ventas una sola vez.
2. Registrar cada cliente y la cantidad de compras que ha realizado.
3. Actualizar el registro cuando el cliente aparezca nuevamente.
4. Al finalizar, obtener los clientes cuyo número de compras sea mayor que uno.

De esta manera se evitaría comparar cada venta con todas las siguientes y se podría reducir la complejidad temporal esperada de O(n²) a O(n).

Esta mejora queda planteada para el MiniReto 9 y todavía no se implementa en esta versión.
