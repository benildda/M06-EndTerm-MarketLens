export default async function Home() {
  const urlApi = "https://dummyjson.com/products?limit=30";

  const respuesta = await fetch(urlApi);
  if(respuesta.ok === false) {
    throw new Error("Error en la consulta a la API");
  }

  const datos = await respuesta.json();

  console.log(datos);
  return (
    <main>
      <h1>MarketLens</h1>
      <p>Catálogo de productos</p>

      <section>
        <h2>Productos disponibles</h2>
      </section>
    </main>
  );
}