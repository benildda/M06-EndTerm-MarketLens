import type { Producto } from "./tipos";
import Catalogo from "./Catalogo";


export default async function Home() {
  // consulta inicial de 30 productos desde el servidor
  const urlApi = process.env.NEXT_PUBLIC_API_URL + "/products?limit=30";

  // next.js permite reutilizar los datos y revalidarlos cada 60 segundos (isr)
  const respuesta = await fetch(urlApi, {
    next: {
      revalidate: 60
    }
  });

  // comprobamos que la respuesta http sea correcta
  if (respuesta.ok === false) {
    throw new Error("Error en la consulta a la API");
  }

  const datos = await respuesta.json();

  // extraemos el array de productos y lo pasamos al catálogo mediante props
  const productos: Producto[] = datos.products;

  return (
    <main>
      <h1>MarketLens</h1>
      <p>Catálogo de productos</p>
      <Catalogo productos={productos} />
    </main>
  );
}