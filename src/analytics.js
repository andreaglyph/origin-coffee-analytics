function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    if (ventas.length === 0) return null;

    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }

    return total;
}

function unidadesVendidas(ventas) {
    if (ventas.length === 0) return null;

    let total = 0;

    for (const venta of ventas) {
        total += venta.cantidad;
    }

    return total;
}

function ventaMayor(ventas) {
  let mayorRegistro = null;
  let montoMaximo = -1;
 
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const montoActual = valorVenta(venta);
      if (montoActual > montoMaximo) {
        montoMaximo = montoActual;
        mayorRegistro = venta;
      }
    }
  }
  return mayorRegistro;
}

function ticketPromedio(ventas){
    let count = 0;
    let acc = 0;

    for (const v of ventas){
        if(v.cantidad == 0) continue;
        acc += valorVenta(v);
        count ++;
    }
    return acc / ventas.length;
}

function ventasPorCiudad(ventas, ciudad) {
    if (!ciudad || typeof ciudad !== "string") return 0;

    const buscar = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === buscar) {
            total += valorVenta(venta);
        }
    }
    return total;
}

function totalVendidoM(ventas) {
    if (ventas.length === 0) return null;

    return ventas.reduce((acumulador, venta) => {
        return acumulador + valorVenta(venta);
    }, 0);
}

function unidadesVendidasM(ventas) {
    if (ventas.length === 0) return null;

    return ventas.reduce((acumulador, venta) => {
        return acumulador + venta.cantidad;
    }, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    if (!ciudad || typeof ciudad !== "string") return 0;

    const buscada = ciudad.trim().toLowerCase();

    const ventasFiltradas = ventas.filter(venta => {
        return venta.ciudad.trim().toLowerCase() === buscada;
    });

    return ventasFiltradas.reduce((acumulador, venta) => {
        return acumulador + valorVenta(venta);
    }, 0);
}

function totalPorCiudad(ventas) {
    return ventas.reduce((acumulador, venta) => {
        const ciudad = venta.ciudad.trim();
        const clave = ciudad.toLowerCase();

        if (!acumulador[clave]) {
            acumulador[clave] = {
                ciudad: ciudad,
                total: 0
            };
        }

        acumulador[clave].total += valorVenta(venta);

        return acumulador;
    }, {});
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((acumulador, venta) => {
        const producto = venta.producto.trim();
        const clave = producto.toLowerCase();

        if (!acumulador[clave]) {
            acumulador[clave] = {
                producto: producto,
                unidades: 0
            };
        }

        acumulador[clave].unidades += venta.cantidad;

        return acumulador;
    }, {});
}

function topProductosPorValor(ventas, k) {
    const agrupados = ventas.reduce((acumulador, venta) => {
        const producto = venta.producto.trim();
        const clave = producto.toLowerCase();

        if (!acumulador[clave]) {
            acumulador[clave] = {
                producto: producto,
                total: 0
            };
        }

        acumulador[clave].total += valorVenta(venta);

        return acumulador;
    }, {});

    return Object.values(agrupados)
        .sort((a, b) => b.total - a.total)
        .slice(0, Math.max(0, k));
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => {
        return venta.fecha === fecha;
    });
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {

        for (let j = i + 1; j < ventas.length; j++) {

            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}


// Versión original: fuerza bruta
function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

// Versión optimizada con Set
function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return [...recurrentes];
}

// Versión optimizada con Map
function comprasPorCliente(ventas) {
    const compras = new Map();

    // Contar cuántas compras tiene cada cliente
    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    // Obtener los clientes que compraron más de una vez
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}



module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventasPorCiudad,

    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,

    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,

    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente
};
