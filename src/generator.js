function generarVentas(n) {
    const productos = [
        { nombre: "Origen Huila 500 g", precio: 42000 },
        { nombre: "Café Premium 250 g", precio: 28000 },
        { nombre: "Café Especial 500 g", precio: 55000 },
        { nombre: "Café Tradicional 250 g", precio: 18000 },
        { nombre: "Café Orgánico 500 g", precio: 48000 }
    ];

    const ciudades = [
        "Medellín",
        "Bogotá",
        "Cali",
        "Barranquilla",
        "Cartagena"
    ];

    const ventas = [];

    // Número de clientes diferentes
    const cantidadClientes = Math.max(1, Math.floor(n / 3));

    for (let i = 0; i < n; i++) {

        // Elegir producto aleatorio
        const indiceProducto = Math.floor(
            Math.random() * productos.length
        );

        const producto = productos[indiceProducto];

        // Elegir ciudad aleatoria
        const indiceCiudad = Math.floor(
            Math.random() * ciudades.length
        );

        // Elegir cliente aleatorio
        const cliente = Math.floor(
            Math.random() * cantidadClientes
        ) + 1;

        // Elegir cantidad entre 1 y 5
        const cantidad = Math.floor(
            Math.random() * 5
        ) + 1;

        const venta = {
            id: i + 1,
            fecha: "2026-09-01",
            cliente: `C${String(cliente).padStart(2, "0")}`,
            producto: producto.nombre,
            ciudad: ciudades[indiceCiudad],
            cantidad: cantidad,
            precio: producto.precio
        };

        ventas.push(venta);
    }

    return ventas;
}

module.exports = { generarVentas };