"use client";
import { useState, useMemo, useEffect, useContext } from "react";
import type { Producto } from "./tipos";
import { AuthContext } from "./AuthContext";
import TarjetaProducto from "./TarjetaProducto";


export default function Catalogo(props: { productos: Producto[] }) {

    // estados del catálogo, filtros y mensajes de la consulta
    const [productos, setProductos] = useState(props.productos);
    const [categoria, setCategoria] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [precioMinimo, setPrecioMinimo] = useState("");
    const [precioMaximo, setPrecioMaximo] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    // consultamos los cambios de productos guardados en el contexto global
    const contexto = useContext(AuthContext);
    const productosModificados = contexto?.productosModificados;
    const productosEliminados = contexto?.productosEliminados;

    // volvemos a consultar los productos al montar el componente o cambiar los filtros
    useEffect(() => {

        async function consultarProductos() {

            // activamos el mensaje de carga y limpiamos los errores anteriores
            setCargando(true);
            setError("");

            try {
                const urlApi = process.env.NEXT_PUBLIC_API_URL + "/products?limit=30";
                const respuesta = await fetch(urlApi);

                if (respuesta.ok === false) {
                    throw new Error("Error en la consulta a la API");
                }

                const datos = await respuesta.json();

                // actualizamos el estado con los productos recibidos de la api
                setProductos(datos.products);

            } catch (errorConsulta) {
                setError("Error al consultar los productos");
                console.error(errorConsulta);
            // terminamos la carga tanto si la consulta funciona como si falla
            } finally {
                setCargando(false);
            }
        }

        consultarProductos();

    }, [categoria, busqueda, precioMinimo, precioMaximo]);

    // useMemo recalcula el resultado cuando cambia alguna de sus dependencias
    const productosFiltrados = useMemo(() => {

        // sustituimos los productos originales por sus versiones modificadas en memoria
        const productosActualizados = productos.map((producto) => {

            const productoModificado = productosModificados?.find(
                (elemento) => elemento.id === producto.id
            );

            if (productoModificado !== undefined && productoModificado !== null) {
                return productoModificado;
            }

            return producto;
        });

        // aplicamos los filtros sobre los productos actualizados
        return productosActualizados.filter((producto) => {

            const eliminado = productosEliminados?.includes(producto.id);

            const coincideCategoria = producto.category === categoria || categoria === "";

            // comparamos el título sin distinguir mayúsculas de minúsculas
            const coincideBusqueda = producto.title.toLowerCase().includes(busqueda.toLowerCase());

            // si el campo de precio está vacío no aplicamos ese límite
            const coincidePrecioMinimo = producto.price >= parseFloat(precioMinimo) || precioMinimo === "";

            const coincidePrecioMaximo = producto.price <= parseFloat(precioMaximo) || precioMaximo === "";

            // mostramos únicamente productos que cumplen todos los filtros y no están eliminados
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
                    <TarjetaProducto
                        key={producto.id}
                        producto={producto}
                    />
                ))}
            </div>
        </section>
    );
}