
const { ventas } = require("./data");
const { generarVentas } = require("./generator");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente
} = require("./analytics");

function compararResultados(ventasPrueba, nombre) {
    const original = clientesRecurrentes(ventasPrueba);
    const resultadoSet = clientesRecurrentesSet(ventasPrueba);
    const resultadoMap = comprasPorCliente(ventasPrueba);

    const ordenar = (array) => [...array].sort();

    const iguales =
        JSON.stringify(ordenar(original)) ===
        JSON.stringify(ordenar(resultadoSet)) &&
        JSON.stringify(ordenar(original)) ===
        JSON.stringify(ordenar(resultadoMap));

    console.log(`\n========== ${nombre} ==========`);
    console.log("Original:", original.length);
    console.log("Set:", resultadoSet.length);
    console.log("Map:", resultadoMap.length);
    console.log("¿Los resultados coinciden?", iguales);
}

// Prueba 1: datos reales del Día 1
compararResultados(ventas, "DATOS DEL DÍA 1");

// Prueba 2: 5.000 ventas generadas
const ventas5000 = generarVentas(5000);

compararResultados(ventas5000, "5.000 VENTAS GENERADAS");
