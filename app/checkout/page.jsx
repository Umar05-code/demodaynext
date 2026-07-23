"use client";

import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";
import './checkout.css'

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const totalPrice = cart.reduce((total, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace("$", ""))
        : item.price;

    return total + price * item.quantity;
  }, 0);

  const handleOrder = () => {
    clearCart()
    alert("✅ Order placed successfully!");
    router.push("/");
  };

  return (
    <div className="checkout">

      <h1>Checkout</h1>

      <div className="checkout-box">

        <div className="customer-info">

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email" />

          <input type="tel" placeholder="Phone Number" />

          <input type="text" placeholder="Address" />

        </div>

        <div className="order-summary">

          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.name}</span>
              <span>
                {item.quantity} × ${item.price}
              </span>
            </div>
          ))}

          <hr />

          <h3>Total: ${totalPrice}</h3>

          <button className="place-order-btn" onClick={handleOrder}>
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
}