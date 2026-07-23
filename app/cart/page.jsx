"use client";

import { useCart } from "../context/CartContext";
import './cart.css'
import  Link from 'next/link'

export default function CartPage() {

    const { cart, removeFromCart } = useCart();

    const totalPrice = cart.reduce((total, item) => {
        const price =
            typeof item.price === "string"
                ? Number(item.price.replace("$", ""))
                : item.price;

        return total + price * item.quantity;
    }, 0);


    return (
        <div className="cart">

            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
                <h2>Your cart is empty.</h2>
            ) : (

                cart.map((item) => (

                    <div key={item.id} className="cart-item">

                        <img
                            src={item.image}
                            width={120}
                        />

                        <div>

                            <h2>{item.name}</h2>

                            <p>{item.price}</p>

                            <p>Qty: {item.quantity}</p>

                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            
                        >
                            Remove
                        </button>

                        

                    </div>

                ))

            )}

            <div className="cart-total">
                <h2>Total Price</h2>

                <h1>${totalPrice.toFixed(2)}</h1>

                <Link href="/checkout">
                    <button className="checkout-btn">
                        Proceed to Checkout
                    </button>
                </Link>
            </div>

        </div>
    );
}