"use client";
import { useState, useMemo, useEffect, useContext } from "react";
import type { Producto } from "./tipos";
import Link from "next/link";
import { AuthContext } from "./AuthContext";


export default function Catalogo(props: { productos: Producto[] }) {

    const [productos, setProductos] = useState(props.productos);
    const [categoria, setCategoria] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [precioMinimo, setPrecioMinimo] = useState("");
    const [precioMaximo, setPrecioMaximo] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const contexto = useContext(AuthContext);
    const productosModificados = contexto?.productosModificados;
    const productosEliminados = contexto?.productosEliminados;

    useEffect(() => {

        async function consultarProductos() {

            setCargando(true);
            setError("");

            try {
                const urlApi = "https://dummyjson.com/products?limit=30";
                const respuesta = await fetch(urlApi);

                if (respuesta.ok === false) {
                    throw new Error("Error en la consulta a la API");
                }

                const datos = await respuesta.json();

                setProductos(datos.products);

            } catch (errorConsulta) {
                setError("Error al consultar los productos");
                console.error(errorConsulta);
            } finally {
                setCargando(false);
            }
        }

        consultarProductos();

    }, [categoria, busqueda, precioMinimo, precioMaximo]);

    const productosFiltrados = useMemo(() => {

        const productosActualizados = productos.map((producto) => {

            const productoModificado = productosModificados?.find(
                (elemento) => elemento.id === producto.id
            );

            if (productoModificado !== undefined && productoModificado !== null) {
                return productoModificado;
            }

            return producto;
        });

        return productosActualizados.filter((producto) => {

            const eliminado = productosEliminados?.includes(producto.id);

            const coincideCategoria = producto.category === categoria || categoria === "";

            const coincideBusqueda = producto.title.toLowerCase().includes(busqueda.toLowerCase());

            const coincidePrecioMinimo = producto.price >= parseFloat(precioMinimo) || precioMinimo === "";

            const coincidePrecioMaximo = producto.price <= parseFloat(precioMaximo) || precioMaximo === "";

            return coincideCategoria && coincideBusqueda && coincidePrecioMinimo && coincidePrecioMaximo && eliminado !== true;
        });
    }, [productos, categoria, busqueda, precioMinimo, precioMaximo, productosModificados, productosEliminados]);
    return (

        <section className="catalogo">
            <h2>Productos disponibles</h2>

            <div className="filtros">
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

                <label htmlFor="precioMinimo">Precio mínimo:</label>
                <input
                    id="precioMinimo"
                    type="number"
                    min="0"
                    value={precioMinimo}
                    onChange={(evento) => setPrecioMinimo(evento.target.value)}
                />

                <label htmlFor="precioMaximo">Precio máximo:</label>
                <input
                    id="precioMaximo"
                    type="number"
                    min="0"
                    value={precioMaximo}
                    onChange={(evento) => setPrecioMaximo(evento.target.value)}
                />
            </div>
            {cargando && <p>Cargando productos...</p>}
            {error !== "" && <p>{error}</p>}


            <p>Productos disponibles: {productosFiltrados.length}</p>
            <div className="lista-productos">
                {productosFiltrados.map((producto) => (
                    <article key={producto.id}>
                        <h3>{producto.title}</h3>
                        <p>Precio: {producto.price} $</p>
                        <p>Categoría: {producto.category}</p>
                        <p>Valoración: {producto.rating}</p>
                        <p>Existencias: {producto.stock}</p>
                        <Link href={`/products/${producto.id}`}>Ver detalles</Link>
                    </article>
                ))}
            </div>
        </section>
    );
}