const { generarVentas } = require("./generator");

const {
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require("./analytics");

const ventas = generarVentas(10000);
const ciudad = "Medellín";

const resultadoCadena = totalCiudadCadena(ventas, ciudad);
const resultadoUnaPasada = totalCiudadUnaPasada(ventas, ciudad);

console.log("RESULTADOS DE LA COMPARACIÓN");

console.log("Versión encadenada:", resultadoCadena);
console.log("Versión una pasada:", resultadoUnaPasada);

console.log(
    "¿Los resultados son iguales?",
    resultadoCadena === resultadoUnaPasada
);