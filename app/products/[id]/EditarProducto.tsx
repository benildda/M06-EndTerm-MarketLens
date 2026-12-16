"use client";

import { useState, useContext } from "react";
import { AuthContext } from "../../AuthContext";
import type { Producto } from "../../tipos";

export default function EditarProducto(props: {
    producto: Producto;
    alGuardar: (producto: Producto) => void;
}) {

    // accedemos a la autenticación y preparamos los estados del formulario
    const contexto = useContext(AuthContext);
    const [editando, setEditando] = useState(false);
    const [titulo, setTitulo] = useState(props.producto.title);
    const [precio, setPrecio] = useState(props.producto.price);
    const [stock, setStock] = useState(props.producto.stock);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    // ocultamos la edición cuando el usuario no está autenticado
    if (contexto?.estado.isAuthenticated !== true) {
        return null;
    }
    // guardamos los cambios del formulario mediante una petición put
    async function guardarCambios() {


        setCargando(true);
        setError("");
        setMensaje("");

        try {
            const urlApi = process.env.NEXT_PUBLIC_API_URL + "/products/" + props.producto.id;

            // enviamos los campos modificados y el token de acceso
            const respuesta = await fetch(urlApi, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + contexto?.estado.token
                },
                body: JSON.stringify({
                    title: titulo,
                    price: precio,
                    stock: stock
                })
            });

            if (respuesta.ok === false) {
                throw new Error("Error al modificar el producto");
            }

            // recuperamos el producto devuelto por la api
            const datos: Producto = await respuesta.json();

            // actualizamos el producto en el catálogo y en el detalle mediante el contexto y la función recibida por props
            contexto?.actualizarProducto(datos);
            props.alGuardar(datos);

            // cerramos el formulario y mostramos la confirmación
            setEditando(false);
            setMensaje("Producto modificado correctamente");

        } catch (errorConsulta) {
            setError("Error al guardar los cambios");
            console.error(errorConsulta);

        } finally {
            setCargando(false);
        }
    }
    return (
        <section>
            <button onClick={() => setEditando(!editando)}>
                {editando ? "Cancelar edición" : "Editar producto"}
            </button>

            {editando && (
                <form onSubmit={(evento) => {
                    evento.preventDefault();
                    guardarCambios();
                }}>
                    <label htmlFor="titulo">Nombre:</label>
                    <input
                        id="titulo"
                        type="text"
                        value={titulo}
                        onChange={(evento) => setTitulo(evento.target.value)}
                    />
                    <label htmlFor="precio">Precio:</label>
                    <input
                        id="precio"
                        type="number"
                        min="0"
                        step="0.01"
                        value={precio}
                        onChange={(evento) => setPrecio(Number(evento.target.value))}
                    />
                    <label htmlFor="stock">Stock:</label>
                    <input
                        id="stock"
                        type="number"
                        min="0"
                        step="1"
                        value={stock}
                        onChange={(evento) => setStock(Number(evento.target.value))}
                    />

                    <button type="submit" disabled={cargando}>
                        Guardar cambios
                    </button>
                </form>


            )}

            {cargando && <p>Guardando cambios...</p>}
            {error !== "" && <p>{error}</p>}
            {mensaje !== "" && <p>{mensaje}</p>}


        </section>
    );
}