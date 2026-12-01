const { ventas } = require("./data");
const { clientesRecurrentes } = require("./analytics");

const resultado = clientesRecurrentes(ventas);

console.log("Clientes recurrentes:");
console.log(resultado);
