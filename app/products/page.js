
import ProductsClient from "../components/Products/ProductsClient";

export const metadata = {
  title: "Products | Vivo Style",
  description: "Explore our latest smartphones.",
};

export default function ProductsPage() {
  return (
    <>


      <section className="products-hero">
        <div className="container">
          <h1>Explore Our Smartphones</h1>

          <p>
            Discover flagship performance, elegant design and powerful
            camera technology.
          </p>
        </div>
      </section>

      <main className="container">
        <ProductsClient/>
      </main>

    </>
  );
}