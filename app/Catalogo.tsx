"use client";
import type { Producto } from "./tipos";


export default function Catalogo(props: { productos: Producto[] }) {
    const productos = props.productos;
    return (
        <section>
            <h2>Productos disponibles</h2>
            <p>Productos recibidos: {productos.length}</p>
        </section>
    );
}