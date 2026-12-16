"use client";

import { useState } from "react";
import type { Producto } from "../../tipos";
import EditarProducto from "./EditarProducto";

export default function DetalleProductoCliente(props: {
    producto: Producto
}) {

    const [producto, setProducto] = useState(props.producto);

    return (
        <main>
            <h1>Producto: {producto.title}</h1>
            <img src={producto.thumbnail} alt={producto.title} />
            <p>Precio: {producto.price}</p>
            <p>Categoría: {producto.category}</p>
            <p>Calificación: {producto.rating}</p>
            <p>Stock: {producto.stock}</p>
            <p>Descripción: {producto.description}</p>
            <p>Identificador: {producto.id}</p>

            <EditarProducto
                producto={producto}
                alGuardar={setProducto}
            />
        </main>
    );
}
