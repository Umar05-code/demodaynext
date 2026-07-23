"use client";

import { useCart } from "../../context/CartContext";

export default function ProductGrid({ products = [] }) {

  const { addToCart } = useCart();

  return (
    <div className="product-grid">

      {products.map((item) => (

        <div className="product-card" key={item.id}>

          <img src={item.image} alt={item.name} />

          <h2>{item.name}</h2>

          <p>{item.price}</p>

          <button
            className="buy-btn"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>

        </div>

      ))}

    </div>
  );
}