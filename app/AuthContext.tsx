"use client";
import { createContext, useReducer, useState } from "react";
import type { Producto } from "./tipos";

type Usuario = {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
};

type EstadoAuth = {
    isAuthenticated: boolean;
    usuario: Usuario | null;
    token: string | null;
};

const estadoInicial: EstadoAuth = {
    isAuthenticated: false,
    usuario: null,
    token: null
};

type AccionAuth =
    | { type: "LOGIN_OK"; user: Usuario; token: string }
    | { type: "LOGOUT" };

function reducerAuth(estado: EstadoAuth, accion: AccionAuth) {


    if (accion.type === "LOGIN_OK") {
        return {
            isAuthenticated: true,
            usuario: accion.user,
            token: accion.token
        };
    }

    if (accion.type === "LOGOUT") {
        return estadoInicial;
    }

    return estado;
};

type ContextoAuth = {
    estado: EstadoAuth;
    dispatch: React.Dispatch<AccionAuth>;
    productosModificados: Producto[];
    actualizarProducto: (producto: Producto) => void;
};

export const AuthContext = createContext<ContextoAuth | null>(null);

export function AuthProvider(props: { children: React.ReactNode }) {

    const [estado, dispatch] = useReducer(reducerAuth, estadoInicial);
    const [productosModificados, setProductosModificados] = useState<Producto[]>([]);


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

    return (
        <AuthContext.Provider value={{
            estado,
            dispatch,
            productosModificados,
            actualizarProducto
        }}>
            {props.children}
        </AuthContext.Provider>
    );
}

