"use client";

import { useState } from "react";

export default function Login() {

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    async function iniciarSesion() {
        try {
            const urlApi = "https://dummyjson.com/auth/login";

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

            console.log(datos.username);

        } catch (errorConsulta) {
            console.error(errorConsulta);
        }
    }

    return (
        <main>
            <h1>Iniciar sesión</h1>
            <form onSubmit={(evento) => {
                evento.preventDefault();
                console.log(usuario);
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

                <button type="submit">Iniciar sesión</button>
            </form>
        </main>
    );
}