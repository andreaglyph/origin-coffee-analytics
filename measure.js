const { generarVentas } = require("./generator");

const {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta
} = require("./funciones");


// Tamaños de los historiales que vamos a evaluar
const tamanos = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamanos) {

    // Generar historial de ventas
    const ventas = generarVentas(n);

    // Crear contadores independientes
    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };

    // Ejecutar las funciones
    totalVendido(ventas, contadorTotal);

    ventaMayor(ventas, contadorMayor);

    totalPorCiudad(ventas, contadorCiudad);

    primeraVenta(ventas, contadorPrimera);

    // Guardar los resultados
    resultados.push({
        n: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones
    });
}


// Mostrar resultados
console.log("RESULTADOS DE COMPLEJIDAD");

console.table(resultados);
