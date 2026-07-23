"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function AccessoriesGrid({ accessories = [] }) {
  const { addToCart } = useCart();

  return (
    <div className="product-grid">
      {accessories.map((item) => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.name} />

          <h2>{item.name}</h2>

          <p>{item.description}</p>

          <h3>${item.price}</h3>

          <div className="buttons">
            <Link href={`/accessories/${item.id}`}>
              <button className="details-btn">
                View Details
              </button>
            </Link>

            <button
              className="buy-btn"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}