
function totalVendido(ventas, contador) {
    let total = 0;

    for (let i = 0; i < ventas.length; i++) {
        contador.operaciones++; // Visita un elemento

        total += ventas[i].cantidad * ventas[i].precio;
    }

    return total;
}


function ventaMayor(ventas, contador) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (let i = 0; i < ventas.length; i++) {
        contador.operaciones++; // Visita un elemento

        if (ventas[i].cantidad * ventas[i].precio >
            mayor.cantidad * mayor.precio) {

            contador.operaciones++; // Comparación verdadera
            mayor = ventas[i];

        } else {
            contador.operaciones++; // Comparación falsa
        }
    }

    return mayor;
}


function totalPorCiudad(ventas, contador) {
    const totales = {};

    for (let i = 0; i < ventas.length; i++) {
        contador.operaciones++; // Visita un elemento

        const ciudad = ventas[i].ciudad;

        contador.operaciones++; // Comparación de existencia

        if (!totales[ciudad]) {
            totales[ciudad] = 0;
        }

        totales[ciudad] +=
            ventas[i].cantidad * ventas[i].precio;
    }

    return totales;
}


// Función de complejidad constante
function primeraVenta(ventas, contador) {
    contador.operaciones++;

    return ventas[0] || null;
}


module.exports = {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta
};
