"use client";

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useRouter, usePathname } from "next/navigation";

export default function Cabecera() {

    // consultamos el estado de autenticación y la ruta actual
    const contexto = useContext(AuthContext);
    const router = useRouter();
    const rutaActual = usePathname();

    // enviamos la acción logout al reducer y redirigimos al login
    function cerrarSesion() {
        if (contexto !== null) {
            contexto.dispatch({ type: "LOGOUT" });
        }
        router.push("/login");
    }

    return (
        <header>
            <h2>MarketLens</h2>

            <button onClick={() => router.push("/")}>
                Catálogo
            </button>

            {contexto?.estado.isAuthenticated ? (
                <button onClick={cerrarSesion}>
                    Cerrar sesión
                </button>
            ) : (
                rutaActual !== "/login" && (
                    <button onClick={() => router.push("/login")}>
                        Iniciar sesión
                    </button>
                )
            )}

        </header>
    );
}