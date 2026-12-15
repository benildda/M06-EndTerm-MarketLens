"use client";
import { useState, useMemo } from "react";
import type { Producto } from "./tipos";


export default function Catalogo(props: { productos: Producto[] }) {

    const [productos, setProductos] = useState(props.productos);
    const [categoria, setCategoria] = useState("");
    const [busqueda, setBusqueda] = useState("");


    const productosFiltrados = useMemo(() => {
        return productos.filter((producto) => {
            const coincideCategoria = producto.category === categoria || categoria === "";

            const coincideBusqueda = producto.title.toLowerCase().includes(busqueda.toLowerCase());

            return coincideCategoria && coincideBusqueda;
        });
    }, [productos, categoria, busqueda]);
    return (

        <section>
            <h2>Productos disponibles</h2>
            <label htmlFor="categoria">Categoría:</label>
            <label htmlFor="busqueda">Buscar producto:</label>

            <input
                id="busqueda"
                type="search"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
                placeholder="Nombre del producto"
            />


            <select
                id="categoria"
                value={categoria}
                onChange={(evento) => setCategoria(evento.target.value)}>

                <option value="">Todas las categorías</option>
                <option value="beauty">Belleza</option>
                <option value="fragrances">Perfumería</option>
                <option value="furniture">Muebles</option>
                <option value="groceries">Alimentación</option>
            </select>
            <p>Productos disponibles: {productosFiltrados.length}</p>
            {productosFiltrados.map((producto) => (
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