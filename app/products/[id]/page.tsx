import type { Producto } from "../../tipos";
import DetalleProductoCliente from "./DetalleProductoCliente";

export default async function DetalleProducto(props: {
    params: Promise<{ id: string }>
}) {

    // obtenemos el identificador de la ruta dinámica
    const parametros = await props.params;
    const id = parametros.id;

    // consultamos desde el servidor el producto que corresponde al identificador
    const urlApi = process.env.NEXT_PUBLIC_API_URL + "/products/" + id;

    const respuesta = await fetch(urlApi);

    if (respuesta.ok === false) {
        throw new Error("Error al consultar el producto");
    }

    // convertimos la respuesta en un producto y lo pasamos al componente cliente
    const producto: Producto = await respuesta.json();

    return (
        <DetalleProductoCliente producto={producto} />
    );
}