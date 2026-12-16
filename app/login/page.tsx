"use client";

import { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const contexto = useContext(AuthContext);
    const router = useRouter();

    async function iniciarSesion() {
        setCargando(true);
        setError("");
        try {
            const urlApi = 	process.env.NEXT_PUBLIC_API_URL + "/auth/login";

            const respuesta = await fetch(urlApi, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: usuario,
                    password: contrasena
                })
            });

            if (respuesta.ok === false) {
                throw new Error("Usuario o contraseña incorrectos");
            }

            const datos = await respuesta.json();

            if (contexto !== null) {
                contexto.dispatch({
                    type: "LOGIN_OK",
                    user: datos,
                    token: datos.accessToken
                });
                router.push("/");
            }

        } catch (errorConsulta) {
            setError("Error al iniciar sesión");
            console.error(errorConsulta);
        } finally {
            setCargando(false);
        }
    }

    return (
        <main>
            <h1>Iniciar sesión</h1>
            <form onSubmit={(evento) => {
                evento.preventDefault();
                iniciarSesion();

            }}>
                <label htmlFor="usuario">Usuario:</label>
                <input
                    id="usuario"
                    type="text"
                    value={usuario}
                    onChange={(evento) => setUsuario(evento.target.value)}
                    required
                />

                <label htmlFor="contrasena">Contraseña:</label>
                <input
                    id="contrasena"
                    type="password"
                    value={contrasena}
                    onChange={(evento) => setContrasena(evento.target.value)}
                    required
                />

                <button type="submit" disabled={cargando}>
                    Iniciar sesión
                </button>
            </form>

            {cargando && <p>Iniciando sesión...</p>}
            {error !== "" && <p>{error}</p>}
            {contexto?.estado.isAuthenticated && (
                <p>Bienvenida, {contexto.estado.usuario?.firstName}</p>
            )}

        </main>
    );
}