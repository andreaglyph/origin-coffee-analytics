const { generarVentas } = require("./generator");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente
} = require("./analytics");

function medir(nombre, funcion, ventas) {
    console.time(nombre);

    const resultado = funcion(ventas);

    console.timeEnd(nombre);

    return resultado.length;
}

const cantidades = [1000, 10000, 100000];
const resultados = [];

for (const cantidad of cantidades) {
    console.log(`\n========== ${cantidad} VENTAS ==========`);

    // Generamos los datos antes de iniciar el cronómetro
    const ventas = generarVentas(cantidad);

    let original = "No ejecutada";

    // La original solo se ejecuta hasta 10.000 ventas
    if (cantidad <= 10000) {
        original = medir("Original", clientesRecurrentes, ventas);
    }

    const set = medir("Set", clientesRecurrentesSet, ventas);
    const map = medir("Map", comprasPorCliente, ventas);

    resultados.push({
        ventas: cantidad,
        original,
        set,
        map
    });
}

console.log("\nRESUMEN DE RESULTADOS:");
console.table(resultados);
