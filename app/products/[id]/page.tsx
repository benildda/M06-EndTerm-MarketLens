import type { Producto } from "../../tipos";
import DetalleProductoCliente from "./DetalleProductoCliente";

export default async function DetalleProducto(props: {
    params: Promise<{ id: string }>
}) {

    const parametros = await props.params;
    const id = parametros.id;

    const urlApi = "https://dummyjson.com/products/" + id;

    const respuesta = await fetch(urlApi);

    if (respuesta.ok === false) {
        throw new Error("Error al consultar el producto");
    }

    const producto: Producto = await respuesta.json();

    return (
        <DetalleProductoCliente producto={producto} />
    );
}