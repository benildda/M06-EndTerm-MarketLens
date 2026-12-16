"use client";

import { useState, useContext } from "react";
import { AuthContext } from "../../AuthContext";
import { useRouter } from "next/navigation";

export default function EliminarProducto(props: {
    id: number
}) {

    // accedemos al contexto y a la navegación de next.js
    const contexto = useContext(AuthContext);
    const router = useRouter();

    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    // ocultamos la eliminación si no hay una sesión iniciada
    if (contexto?.estado.isAuthenticated !== true) {
        return null;
    }

    async function eliminarProducto() {

        // pedimos confirmación antes de realizar la petición
        const confirmacion = window.confirm("¿Quieres eliminar este producto?");

        // cancelamos la operación si el usuario no confirma
        if (confirmacion === false) {
            return;
        }

        setCargando(true);
        setError("");

        try {
            const urlApi = process.env.NEXT_PUBLIC_API_URL + "/products/" + props.id;

            // solicitamos la eliminación del producto mediante delete y enviamos el token
            const respuesta = await fetch(urlApi, {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + contexto?.estado.token
                }
            });

            if (respuesta.ok === false) {
                throw new Error("Error al eliminar el producto");
            }

            const datos = await respuesta.json();

            // si la api confirma la eliminación guardamos el identificador y regresamos al catálogo
            if (datos.isDeleted === true) {
                contexto?.eliminarProducto(props.id);
                router.push("/");
            }

        } catch (errorConsulta) {
            setError("Error al eliminar el producto");
            console.error(errorConsulta);

        } finally {
            setCargando(false);
        }
    }

    return (
        <section>
            <button onClick={eliminarProducto} disabled={cargando}>
                Eliminar producto
            </button>

            {cargando && <p>Eliminando producto...</p>}
            {error !== "" && <p>{error}</p>}
        </section>
    );
}