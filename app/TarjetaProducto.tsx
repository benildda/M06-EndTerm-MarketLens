import type { Producto } from "./tipos";
import Image from "next/image";
import Link from "next/link";

export default function TarjetaProducto(props: {
    producto: Producto
}) {

    // recibimos el producto mediante props para reutilizar la tarjeta en el catálogo
    const producto = props.producto;

    // generamos las estrellas según la valoración
    function mostrarEstrellas(valoracion: number): string {

        if (valoracion >= 4.5) {
            return "★★★★★";
        } else if (valoracion >= 3.5) {
            return "★★★★☆";
        } else if (valoracion >= 2.5) {
            return "★★★☆☆";
        } else if (valoracion >= 1.5) {
            return "★★☆☆☆";
        } else if (valoracion >= 0.5) {
            return "★☆☆☆☆";
        } else {
            return "☆☆☆☆☆";
        }
    }


    return (
        <article className="tarjeta-producto">
            <Image
                src={producto.thumbnail}
                alt={producto.title}
                width={180}
                height={180}
            />

            <h3>{producto.title}</h3>
            <h4>Precio: {producto.price} $</h4>
            <p>Valoración:<span className="estrella">{mostrarEstrellas(producto.rating)}</span>{" "}{producto.rating}</p>
            <p>Categoría: {producto.category}</p>
            <p>Existencias: {producto.stock}</p>
            <Link href={`/products/${producto.id}`}>
                Ver detalles
            </Link>
        </article>
    );
}