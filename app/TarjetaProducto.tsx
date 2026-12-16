import type { Producto } from "./tipos";
import Image from "next/image";
import Link from "next/link";

export default function TarjetaProducto(props: {
    producto: Producto
}) {

    // recibimos el producto mediante props para reutilizar la tarjeta en el catálogo
    const producto = props.producto;

    return (
        <article className="tarjeta-producto">
            <Image
                src={producto.thumbnail}
                alt={producto.title}
                width={180}
                height={180}
            />

            <h3>{producto.title}</h3>
            <p>Categoría: {producto.category}</p>
            <p>Precio: {producto.price} $</p>
            <p>Valoración: {producto.rating}</p>
            <p>Existencias: {producto.stock}</p>

            <Link href={`/products/${producto.id}`}>
                Ver detalles
            </Link>
        </article>
    );
}