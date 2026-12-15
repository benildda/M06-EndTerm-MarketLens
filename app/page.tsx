import type { Producto } from "./tipos";
import Catalogo from "./Catalogo";


export default async function Home() {
  const urlApi = "https://dummyjson.com/products?limit=30";

  const respuesta = await fetch(urlApi, {
    next: {
      revalidate: 60
    }
  });

  if (respuesta.ok === false) {
    throw new Error("Error en la consulta a la API");
  }

  const datos = await respuesta.json();

  const productos: Producto[] = datos.products;
  console.log(productos.length);

  console.log(productos);
  return (
    <main>
      <h1>MarketLens</h1>
      <p>Catálogo de productos</p>
      <Catalogo productos={productos} />
    </main>
  );
}