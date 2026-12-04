BITÁCORA DE ANÁLISIS - CAFÉ ORIGEN (v0.1)

1. DICCIONARIO DE DATOS

A continuación se detalla cada propiedad presente en los registros del historial de ventas:

- id (Number): Identificador único y secuencial de la transacción de venta.
- fecha (String - Formato ISO AAAA-MM-DD): Fecha exacta en la que se realizó la transacción de venta.
- cliente (String): Código único asignado al cliente que realizó la compra (ej. C01, C02).
- producto (String): Nombre o referencia comercial del artículo de café o accesorio vendido.
- ciudad (String): Ciudad de destino o sucursal donde se efectuó o despachó la compra.
- cantidad (Number): Número de unidades adquiridas del producto en dicha transacción.
- precio (Number): Precio unitario del producto en pesos colombianos (COP).


2. CASOS BORDE DETECTADOS Y DECISIONES DE CALIDAD

Durante la exploración de los datos en datos.js, se identificaron tres problemas de calidad que requieren un manejo programático para evitar alteraciones en los indicadores de negocio:

1. Inconsistencia de formato en cadenas de texto (Ciudades en minúscula):
   - Problema: El registro con id: 5 tiene la ciudad escrita como "medellín" en minúscula, a diferencia del resto que usan la inicial en mayúscula ("Medellín"). Al agrupar o filtrar por ciudad, esto crearía dos categorías separadas incorrectamente ("Medellín" y "medellín").
   - Decisión: Estandarizar todas las ciudades aplicando métodos de normalización de cadenas de texto (como .toLowerCase() o .trim()) antes de realizar cualquier agrupación, conteo o acumulación por ciudad.

2. Unidades de cantidad en cero (Ventas nulas o inválidas):
   - Problema: El registro con id: 8 (cliente: "C06") tiene una cantidad de 0 unidades vendidas, lo que matemáticamente no aporta al volumen de ventas pero sí afecta el conteo de transacciones si no se valida.
   - Decisión: Implementar una validación condicional (cantidad > 0) al momento de calcular acumulados e ingresos totales, descartando o filtrando registros con cantidad cero para que no distorsionen los resultados reales del negocio.

3. Duplicidad potencial de Clientes con registros múltiples:
   - Problema: Algunos clientes (como C01) aparecen en múltiples transacciones en fechas distintas (id: 1, id: 4, id: 11), lo que es un comportamiento de negocio válido, pero al calcular clientes únicos o frecuentes requiere un análisis con estructuras de control adecuadas (por ejemplo, usando conjuntos o acumuladores por ID de cliente).
   - Decisión: Tratar el campo cliente como una clave categórica para identificar frecuencias de compra y asegurar que los rankings por cliente agrupen correctamente todas sus transacciones históricas sin duplicar identificadores.

DEL CICLO AL MÉTODO: RANKINGS Y AGRUPACIONES

1. TOTAL VENDIDO

¿Qué recorro?
Recorro todas las ventas del arreglo.

¿Qué filtro?
No filtro ninguna venta.

¿Qué transformo?
Calculo el valor de cada venta multiplicando la cantidad por el precio.

¿Qué acumulo?
Sumo el dinero de todas las ventas utilizando reduce().

¿Cómo agrupo?
No agrupo, solamente acumulo el total vendido.

2. UNIDADES VENDIDAS

¿Qué recorro?
Recorro todas las ventas del arreglo.

¿Qué filtro?
No filtro ningún elemento.

¿Qué transformo?
Obtengo la cantidad de unidades de cada venta.

¿Qué acumulo?
Sumo las cantidades para conocer el total de unidades vendidas.

¿Cómo agrupo?
No agrupo, utilizo reduce() para sumar todas las unidades.

3. VENTAS POR CIUDAD

¿Qué recorro?
Recorro las ventas del arreglo.

¿Qué filtro?
Selecciono solamente las ventas que pertenecen a la ciudad indicada.

¿Qué transformo?
Normalizo el nombre de la ciudad utilizando trim() y toLowerCase() para evitar diferencias por espacios o mayúsculas.

¿Qué acumulo?
Sumo el valor de las ventas que corresponden a esa ciudad.

¿Cómo agrupo?
Utilizo filter() para seleccionar las ventas y reduce() para calcular el total.

4. TOTAL VENDIDO POR CIUDAD

¿Qué recorro?
Recorro todas las ventas registradas.

¿Qué filtro?
No filtro ninguna venta.

¿Qué transformo?
Normalizo los nombres de las ciudades para que, por ejemplo, "Bogotá" y "Bogotá " pertenezcan al mismo grupo.

¿Qué acumulo?
Acumulo el dinero generado por cada ciudad.

¿Cómo agrupo?
Utilizo un objeto como diccionario, donde cada ciudad tiene su propio total de ventas.

5. UNIDADES POR PRODUCTO

¿Qué recorro?
Recorro todas las ventas del arreglo.

¿Qué filtro?
No filtro productos.

¿Qué transformo?
Obtengo el nombre del producto y la cantidad vendida.

¿Qué acumulo?
Sumo las unidades de cada producto.

¿Cómo agrupo?
Utilizo un objeto como diccionario para reunir las cantidades de las ventas que tienen el mismo producto.

6. TOP 3 PRODUCTOS POR VALOR

¿Qué recorro?
Recorro todas las ventas registradas.

¿Qué filtro?
No filtro ventas individualmente.

¿Qué transformo?
Calculo cuánto dinero genera cada producto.

¿Qué acumulo?
Sumo el valor de las ventas correspondientes a cada producto.

¿Cómo agrupo?
Utilizo reduce() para agrupar las ventas por producto, sort() para ordenar de mayor a menor y slice() para seleccionar los tres primeros productos. Finalmente, utilizo map() para asignar una posición a cada uno.

CONCLUSIÓN

Con esta actividad aprendí a utilizar métodos de arreglos como map(), filter() y reduce() para trabajar con información de ventas. También aprendí a agrupar datos mediante objetos, ordenar productos según el dinero generado y seleccionar los primeros resultados sin modificar el arreglo original. Además, comprendí la importancia de comparar los resultados de los ciclos con los métodos para comprobar que ambos realizan el mismo proceso.

ERRORES REPORTADOS POR LA GERENTE

ERROR 1: CÁLCULO INCORRECTO DEL TOTAL VENDIDO

Síntoma:
El total vendido no coincidía con el resultado esperado.

Entrada que lo produce:
Una venta con cantidad mayor que uno. Por ejemplo:
producto: Café
cantidad: 3
precio: 20000

Hipótesis:
La función estaba sumando solamente el precio del producto y no tenía en cuenta la cantidad vendida.

Prueba realizada:
Se comparó el resultado de la función anterior con el cálculo correcto de cantidad por precio.

Resultado anterior: 20000
Resultado esperado: 60000

Causa:
En la versión anterior se acumulaba venta.precio en lugar de multiplicar venta.cantidad por venta.precio.

Corrección:
Se creó la función valorVenta(venta), que multiplica la cantidad por el precio. Después se utilizó esta función dentro de reduce() para acumular correctamente el dinero generado por las ventas.

ERROR 2: RESULTADO INCORRECTO EN VENTAS POR CIUDAD

Síntoma:
La función de ventas por ciudad devolvía un arreglo de ventas en lugar del total de dinero generado. También podía dejar por fuera registros cuando el nombre de la ciudad tenía diferencias de espacios o mayúsculas.

Entrada que lo produce:
Ventas registradas con nombres como:
"Medellín"
"medellín"
"Medellín "

Hipótesis:
La función solamente estaba filtrando las ventas, pero no estaba sumando su valor. Además, comparaba los nombres sin normalizarlos.

Prueba realizada:
Se ejecutó la función anterior con una ciudad y se verificó que el resultado era un arreglo. Después se ejecutó la versión corregida y se comparó con la función que utiliza ciclos.

Causa:
La función utilizaba filter() como resultado final y no aplicaba una normalización de los nombres de las ciudades.

Corrección:
Se utilizó trim() y toLowerCase() para normalizar los nombres. Después se combinó filter() con reduce() para seleccionar las ventas de la ciudad y sumar el valor de cada una.

CONCLUSIÓN DE LAS PRUEBAS

Se reprodujeron los dos comportamientos incorrectos de las versiones anteriores y se verificó que las funciones corregidas producen los resultados esperados. Las pruebas permiten comprobar que los cálculos y las agrupaciones funcionan correctamente con los datos disponibles.

GENERADOR DE VENTAS Y MEDICIÓN DE COMPLEJIDAD

1. PREDICCIÓN ANTES DE REALIZAR LA MEDICIÓN

Antes de ejecutar el código, pensamos que al aumentar la cantidad de ventas también aumentaría el número de operaciones de las funciones que recorren el arreglo.

Nuestra predicción fue:

- totalVendido: creemos que si multiplicamos las ventas por 10, las operaciones también aumentarán 10 veces, porque debe recorrer todas las ventas para calcular el total.

- ventaMayor: pensamos que tendrá el mismo crecimiento, ya que necesita revisar y comparar cada venta para encontrar la de mayor valor.

- totalPorCiudad: consideramos que también aumentará 10 veces, porque debe revisar cada venta para identificar su ciudad y acumular los valores.

- primeraVenta: creemos que siempre tendrá una operación, sin importar cuántas ventas tenga el arreglo, porque solamente consulta el primer elemento.

2. DESARROLLO DE LA ACTIVIDAD

Primero creamos un generador de ventas utilizando listas fijas de productos, precios y ciudades. Después utilizamos valores aleatorios para asignar los clientes, productos, ciudades y cantidades de cada venta.

Luego modificamos las funciones totalVendido, ventaMayor y totalPorCiudad para agregar un contador que nos permitiera saber cuántas operaciones realizaba cada una.

También creamos la función primeraVenta para tener un ejemplo de complejidad constante y poder comparar su comportamiento con las demás.

Finalmente, ejecutamos las funciones con diferentes cantidades de ventas: 100, 1.000, 10.000 y 100.000, y mostramos los resultados en una tabla utilizando console.table().

3. RESULTADOS OBTENIDOS

Al realizar las mediciones, obtuvimos los siguientes resultados:

Función          100      1.000     10.000    100.000

totalVendido     100      1.000     10.000    100.000
ventaMayor       200      2.000     20.000    200.000
totalPorCiudad   200      2.000     20.000    200.000
primeraVenta     1        1         1         1

4. COMPARACIÓN CON NUESTRA PREDICCIÓN

Al comparar los resultados con lo que habíamos pensado inicialmente, comprobamos que nuestras predicciones fueron correctas.

Las funciones totalVendido, ventaMayor y totalPorCiudad aumentaron proporcionalmente a la cantidad de ventas. Por cada aumento de 10 veces en los datos, también aumentaron 10 veces sus operaciones.

En cambio, primeraVenta mantuvo siempre una operación, incluso cuando el arreglo tenía 100.000 ventas.

5. CLASIFICACIÓN DE COMPLEJIDAD

- totalVendido – O(n): porque recorre todas las ventas para sumar sus valores.

- ventaMayor – O(n): porque revisa y compara cada venta para encontrar la de mayor valor.

- totalPorCiudad – O(n): porque recorre las ventas y agrupa los valores según la ciudad.

- primeraVenta – O(1): porque accede directamente al primer elemento del arreglo.

MINIRETO 6 - ANALISIS DE CLIENTES RECURRENTES

1. VERIFICACION DE LA FUNCION

Primero agregué la función clientesRecurrentes() al archivo analytics.js. Su objetivo es identificar los clientes que han realizado más de una compra.

Para comprobar que funcionaba correctamente, utilicé las 12 ventas originales del Día 1. Al ejecutar checkRecurring.js, obtuve como resultado los clientes C01, C02 y C03. Con esto confirmé que la función estaba identificando correctamente las compras repetidas.

2. TRAZA Y ANALISIS DE COMPARACIONES

La función utiliza dos ciclos for anidados. El primero recorre las ventas y el segundo compara cada venta con las siguientes.

Con un arreglo de 5 ventas se realizan 10 comparaciones entre pares:

4 + 3 + 2 + 1 = 10

La fórmula general de comparaciones entre pares es:

n(n - 1) / 2

Esto demuestra que la cantidad de comparaciones crece de manera cuadrática, es decir, O(n²).

3. MEDICION DE TIEMPOS

Utilicé el generador del MiniReto 5 para crear diferentes cantidades de ventas y medí el tiempo de ejecución con console.time() y console.timeEnd().

Los resultados obtenidos fueron:

- 1.000 ventas: 6.853 ms.
- 2.000 ventas: 11.704 ms.
- 4.000 ventas: 38.500 ms.
- 8.000 ventas: 146.073 ms.
- 16.000 ventas: 675.431 ms.
- 100.000 ventas: 31.416 segundos.

Al revisar los resultados observé que el tiempo aumenta considerablemente cuando crece la cantidad de registros. Esto se relaciona con el crecimiento cuadrático de la función.

4. ESTIMACIONES

Antes de ejecutar la prueba de 100.000 ventas, estimé que tardaría aproximadamente 26,38 segundos. Sin embargo, el resultado real fue de 31,416 segundos.

La diferencia entre la estimación y el resultado real fue de aproximadamente un 19,1 %. Esto puede variar por las condiciones del computador, Node.js y los datos aleatorios generados.

Para estimar el tiempo de un millón de ventas utilicé como referencia la medición real de 100.000 registros. Al multiplicar por diez la cantidad de ventas, el tiempo estimado aumenta cien veces si mantenemos el supuesto de crecimiento cuadrático.

31,416 x 100 = 3.141,6 segundos

Esto equivale aproximadamente a 52 minutos y 22 segundos. Por esta razón decidí no ejecutar la prueba de un millón de ventas.

5. COSTO ADICIONAL DE includes()

También identifiqué que la función utiliza el método includes() para comprobar si un cliente ya se encuentra dentro del arreglo recurrentes.

Este método busca un elemento dentro del arreglo y, en el peor caso, puede revisar todos sus elementos. Esto representa un costo adicional a las comparaciones realizadas por los ciclos.

Por lo tanto, el costo de includes() puede aumentar el trabajo de la función. En un peor caso, si se realizan muchas búsquedas sobre un arreglo de resultados que también crece, el costo podría llegar a ser cúbico, O(n³). Sin embargo, el crecimiento observado en estas mediciones se aproxima al comportamiento cuadrático.

6. CLASIFICACION DE COMPLEJIDAD

La función presenta un crecimiento cuadrático O(n²), principalmente por los dos ciclos anidados que comparan las ventas entre sí. El método includes() agrega un costo adicional de búsqueda.

7. CONCLUSION PARA LA GERENTE

Después de realizar las pruebas pude comprobar que el reporte funciona correctamente, pero tiene problemas cuando aumenta la cantidad de ventas.

Esto sucede porque el sistema compara los registros entre sí para encontrar los clientes que han comprado varias veces. Cuando tenemos más ventas, necesita realizar muchas más comparaciones y el tiempo de espera aumenta considerablemente.

Por eso, aunque funciona con historiales pequeños, no es la mejor solución para manejar grandes cantidades de información. Sería conveniente optimizar la forma en que se identifican los clientes recurrentes para que el reporte pueda responder más rápido.

COMPLEJIDAD ESPACIAL

1. DESARROLLO DE LA ACTIVIDAD

Durante este reto trabajé en el análisis de la complejidad espacial de diferentes funciones utilizadas para procesar las ventas del marketplace.

El objetivo principal fue comprender que no solamente importa cuántas veces se recorre un arreglo, sino también cuánta memoria adicional se utiliza durante la ejecución de un algoritmo.

Para esto, comparé dos formas de calcular el total de ventas de una ciudad: una utilizando métodos encadenados de JavaScript (map(), filter() y reduce()), y otra utilizando un único ciclo for...of.

2. COMPARACIÓN DE LAS IMPLEMENTACIONES

En la primera versión utilicé métodos encadenados. Esta implementación realiza cuatro recorridos y genera tres arreglos intermedios. Además, el primer map() crea copias de los objetos de venta para normalizar el nombre de la ciudad.

En la segunda versión utilicé un ciclo for...of, que permite recorrer las ventas una sola vez, comparar las ciudades y acumular directamente los valores, sin crear arreglos intermedios.

Ambas implementaciones tienen complejidad temporal O(n), porque recorren los elementos del arreglo. Sin embargo, su complejidad espacial es diferente:

- Versión encadenada: O(n), porque crea arreglos y objetos temporales.
- Versión de una sola pasada: O(1), porque utiliza únicamente variables auxiliares y un acumulador.

3. ANÁLISIS DE OTRAS FUNCIONES

También revisé la complejidad espacial de otras funciones del proyecto:

- totalVendido() y unidadesVendidas(): O(1), porque utilizan variables acumuladoras.
- ventaMayor(): O(1), porque conserva el registro de mayor valor y una variable para comparar.
- ventasPorCiudadM(): O(n), porque utiliza filter() para crear un arreglo nuevo.
- totalPorCiudad(): O(c), porque almacena los totales de las ciudades en un objeto.
- unidadesPorProducto(): O(p), porque agrupa las unidades por producto.
- topProductosPorValor(): O(p), porque crea un objeto agrupado y arreglos auxiliares para ordenar los productos.
- ventasDelDia(): O(n), porque utiliza filter() y genera un arreglo nuevo.
- clientesRecurrentes(): O(n) de espacio en el peor caso, porque almacena los clientes encontrados en un arreglo.

Con este análisis comprendí que los métodos de JavaScript pueden facilitar la lectura del código, pero algunos generan estructuras adicionales que aumentan el consumo de memoria.

4. COMPROBACIÓN DE RESULTADOS

Para comprobar que las dos implementaciones realizan correctamente el mismo cálculo, preparé una prueba utilizando 10.000 ventas generadas.

La idea es ejecutar ambas funciones con la misma información y comparar sus resultados. De esta manera puedo verificar que, aunque utilizan estrategias diferentes, obtienen el mismo total para la ciudad seleccionada.

# MiniReto 9 – Clientes recurrentes en tiempo lineal

## 1. Entender el problema

El objetivo fue optimizar el reporte de clientes recurrentes del marketplace Café Origen para que pudiera procesar 100.000 ventas en menos de un segundo.

- **Entrada:** un arreglo de ventas que contiene información de los clientes.
- **Salida:** un arreglo con los clientes que realizaron más de una compra.
- **Restricciones:** las tres implementaciones deben devolver los mismos clientes y las versiones optimizadas deben procesar 100.000 ventas en menos de un segundo.
- **Consideración:** el orden de los resultados puede cambiar, por lo que es necesario ordenarlos antes de compararlos.

## 2. Ejemplos y casos borde

Para comprender el comportamiento esperado, consideré los siguientes casos:

| Caso | Entrada | Resultado esperado |
|---|---|---|
| Cliente repetido | Andrea, Carlos, Andrea | Andrea |
| Varios clientes repetidos | Andrea, Carlos, Andrea, Carlos | Andrea y Carlos |
| Sin clientes repetidos | Andrea, Carlos, Laura | Arreglo vacío |
| Arreglo vacío | Sin ventas | Arreglo vacío |
| Un solo cliente | Andrea | Arreglo vacío |

Estos casos permiten comprobar que un cliente debe aparecer una sola vez en el resultado, aunque haya realizado varias compras.

## 3. Fuerza bruta

La versión original utiliza dos ciclos `for` para comparar cada venta con las siguientes. Cuando encuentra dos ventas del mismo cliente, comprueba que ese cliente todavía no esté en el arreglo de recurrentes utilizando `includes()`.

La complejidad temporal se considera O(n²) en el análisis del ejercicio, debido a las comparaciones entre pares de ventas. Además, `includes()` puede realizar búsquedas lineales adicionales.

La complejidad espacial es O(n) en el peor caso, porque se almacenan los clientes recurrentes.

El principal problema es que se repiten muchas comparaciones a medida que aumenta la cantidad de ventas.

## 4. Optimizar la solución

Para eliminar las comparaciones repetidas implementé dos alternativas.

**Solución con Set**

Utilicé dos conjuntos:

- `vistos`: almacena los clientes que ya aparecieron.
- `recurrentes`: almacena los clientes que aparecen más de una vez.

Con `has()` puedo consultar si un cliente ya existe y con `add()` puedo agregarlo sin duplicados.

La complejidad temporal esperada es O(n), porque recorro las ventas una sola vez y las operaciones de búsqueda e inserción tienen un costo promedio constante.

La complejidad espacial es O(u), donde u representa la cantidad de clientes únicos.

**Solución con Map**

Utilicé un `Map` para almacenar cada cliente y la cantidad de compras que realizó.

Primero cuento las compras de cada cliente utilizando `has()`, `get()` y `set()`. Después recorro el mapa para obtener aquellos clientes que tienen más de una compra.

La complejidad temporal esperada es O(n) y la complejidad espacial es O(u).

## 5. Implementar

Implementé las tres funciones:

- `clientesRecurrentes()`: versión original con ciclos anidados.
- `clientesRecurrentesSet()`: versión optimizada con dos conjuntos Set.
- `comprasPorCliente()`: versión optimizada con Map.

Conservé la versión original para poder comparar los resultados y medir las diferencias de rendimiento.

## 6. Probar y medir

Primero comparé las tres implementaciones con los datos del Día 1 y con 5.000 ventas generadas.

Para verificar que los resultados fueran iguales, ordené los arreglos antes de compararlos, ya que el orden de los clientes puede cambiar entre las implementaciones.

Después utilicé `console.time()` y `console.timeEnd()` para medir los tiempos de ejecución con 1.000, 10.000 y 100.000 ventas.

### Resultados de rendimiento

| Cantidad de ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 9.7 ms | 0.14 ms | 0.21 ms |
| 10.000 | 254.435 ms | 1.943 ms | 1.195 ms |
| 100.000 | No ejecutada | 9.106 ms | 11.313 ms |

La versión original no se ejecutó con 100.000 ventas debido a su alto costo de ejecución.

### Resultados de clientes recurrentes

| Cantidad de ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 270 | 270 | 270 |
| 10.000 | 2.668 | 2.668 | 2.668 |
| 100.000 | No ejecutada | 26.594 | 26.594 |

Las versiones optimizadas encontraron la misma cantidad de clientes recurrentes que la versión original en las pruebas donde se ejecutaron las tres.

### Intercambio entre tiempo y memoria

La optimización permitió pasar de una complejidad temporal O(n²) a una complejidad esperada O(n).

Sin embargo, esta mejora implica utilizar memoria adicional:

- Set almacena los clientes que ya aparecieron y los que son recurrentes.
- Map almacena cada cliente y la cantidad de compras realizadas.

Por lo tanto, se utiliza memoria adicional O(u), donde u representa la cantidad de clientes únicos. En el peor caso puede llegar a O(n).

Considero que este intercambio es conveniente para el marketplace, porque se necesita priorizar la velocidad de respuesta de los reportes.

### Conclusión

Este reto me permitió comprender cómo las estructuras de datos influyen directamente en el rendimiento de un algoritmo.

La versión original realizaba demasiadas comparaciones cuando aumentaba la cantidad de ventas. Al implementar Set y Map pude evitar ese trabajo repetido y obtener una solución mucho más eficiente.

En las mediciones, Set procesó 100.000 ventas en 9.106 ms y Map en 11.313 ms. Ambas versiones cumplieron el requisito de responder en menos de un segundo.

También comprendí que optimizar un algoritmo puede implicar utilizar más memoria para reducir el tiempo de ejecución. En este caso, considero que es un intercambio adecuado para las necesidades del marketplace.
