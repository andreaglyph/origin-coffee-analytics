const { generarVentas } = require("./generator");
const { clientesRecurrentes } = require("./analytics");

const tamanos = [100000];

const resultados = [];

for (const n of tamanos) {

    // Generar las ventas antes de medir
    const ventas = generarVentas(n);

    // Medir el tiempo de ejecución
    const etiqueta = `Ventas: ${n}`;

    console.time(etiqueta);

    const recurrentes = clientesRecurrentes(ventas);

    console.timeEnd(etiqueta);

    resultados.push({
        ventas: n,
        clientesRecurrentes: recurrentes.length
    });
}

console.log("\nResumen de registros:");
console.table(resultados);
