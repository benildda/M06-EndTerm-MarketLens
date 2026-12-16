"use client";

import { useState, useContext } from "react";
import type { Producto } from "../../tipos";
import EditarProducto from "./EditarProducto";
import { AuthContext } from "../../AuthContext";
import EliminarProducto from "./EliminarProducto";

export default function DetalleProductoCliente(props: {
    producto: Producto
}) {

    const contexto = useContext(AuthContext);

    const productoModificado = contexto?.productosModificados.find(
        (elemento) => elemento.id === props.producto.id
    );

    const [producto, setProducto] = useState(
        productoModificado !== undefined
            ? productoModificado
            : props.producto
    );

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
            <EliminarProducto id={producto.id} />
        </main>
    );
}
