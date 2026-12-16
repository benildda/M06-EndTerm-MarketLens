"use client";

import { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {

    // estados que almacenan los campos del formulario, la carga y los errores
    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    // accedemos al contexto global y al sistema de navegación
    const contexto = useContext(AuthContext);
    const router = useRouter();

    // enviamos las credenciales a la api mediante una petición post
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

            // si la respuesta http no es correcta lanzamos un error
            if (respuesta.ok === false) {
                throw new Error("Usuario o contraseña incorrectos");
            }

            // convertimos la respuesta json en un objeto de javascript
            const datos = await respuesta.json();

            // enviamos la acción de inicio de sesión al reducer y volvemos al catálogo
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
        // desactivamos la carga aunque la petición falle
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