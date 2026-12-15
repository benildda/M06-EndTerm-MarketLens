"use client";
import type { Producto } from "./tipos";


export default function Catalogo(props: { productos: Producto[] }) {
    const productos = props.productos;
    return (
        <section>
            <h2>Productos disponibles</h2>
            <p>Productos recibidos: {productos.length}</p>
            {productos.map((producto) => (
                <article key={producto.id}>
                    <h3>{producto.title}</h3>
                    <p>Precio: {producto.price} $</p>
                    <p>Categoría: {producto.category}</p>
                    <p>Valoración: {producto.rating}</p>
                    <p>Existencias: {producto.stock}</p>
                </article>
            ))}
        </section>
    );
}