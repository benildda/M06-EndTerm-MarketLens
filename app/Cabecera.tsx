"use client";

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useRouter, usePathname } from "next/navigation";

export default function Cabecera() {

    const contexto = useContext(AuthContext);
    const router = useRouter();
    const rutaActual = usePathname();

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