import type { Producto } from "../../tipos";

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
        <main>
            <h1>Producto: {producto.title}</h1>
            <img
                src={producto.thumbnail}
                alt={producto.title}
            />
            <p>Precio: {producto.price}</p>
            <p>Categoría: {producto.category}</p>
            <p>Calificación: {producto.rating}</p>
            <p>Stock: {producto.stock}</p>
            <p>Descripción: {producto.description}</p>
            <p>Identificador: {id}</p>
        </main>
    );
}