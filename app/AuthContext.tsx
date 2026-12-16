"use client";
import { createContext, useReducer, useState } from "react";
import type { Producto } from "./tipos";

// definimos los datos básicos del usuario recibido de la api
type Usuario = {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
};

// estructura del estado de autenticación
type EstadoAuth = {
    isAuthenticated: boolean;
    usuario: Usuario | null;
    token: string | null;
};

// al iniciar la aplicación no hay ningún usuario autenticado
const estadoInicial: EstadoAuth = {
    isAuthenticated: false,
    usuario: null,
    token: null
};

// acciones que puede recibir el reducer
type AccionAuth =
    | { type: "LOGIN_OK"; user: Usuario; token: string }
    | { type: "LOGOUT" };

// el reducer devuelve el nuevo estado según la acción recibida
function reducerAuth(estado: EstadoAuth, accion: AccionAuth) {


    // guardamos los datos del usuario y su token de acceso
    if (accion.type === "LOGIN_OK") {
        return {
            isAuthenticated: true,
            usuario: accion.user,
            token: accion.token
        };
    }

    // restauramos el estado inicial al cerrar sesión
    if (accion.type === "LOGOUT") {
        return estadoInicial;
    }

    return estado;
};

// datos y funciones que compartimos con los componentes
type ContextoAuth = {
    estado: EstadoAuth;
    dispatch: React.Dispatch<AccionAuth>;
    productosModificados: Producto[];
    actualizarProducto: (producto: Producto) => void;
    productosEliminados: number[];
    eliminarProducto: (id: number) => void;
};

// creamos el contexto para acceder a los datos globales
export const AuthContext = createContext<ContextoAuth | null>(null);

export function AuthProvider(props: { children: React.ReactNode }) {

    // useReducer gestiona la autenticación y dispatch envía las acciones
    const [estado, dispatch] = useReducer(reducerAuth, estadoInicial);
    // guardamos los cambios simulados por dummyjson en memoria
    const [productosModificados, setProductosModificados] = useState<Producto[]>([]);
    const [productosEliminados, setProductosEliminados] = useState<number[]>([]);


    // guardamos la nueva versión del producto sin duplicar su identificador
    function actualizarProducto(producto: Producto) {

        setProductosModificados((productosAnteriores) => {
            return [
                ...productosAnteriores.filter(
                    (elemento) => elemento.id !== producto.id
                ),
                producto
            ];
        });
    }
    // guardamos el identificador eliminado para excluirlo del catálogo
    function eliminarProducto(id: number) {

        setProductosEliminados((productosAnteriores) => {
            return [...productosAnteriores, id];
        });

    }

    // el provider comparte los valores con sus componentes hijos
    return (
        <AuthContext.Provider value={{
            estado,
            dispatch,
            productosModificados,
            actualizarProducto,
            productosEliminados,
            eliminarProducto
        }}>
            {props.children}
        </AuthContext.Provider>
    );
}

