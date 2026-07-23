"use client";

import Link from "next/link";
import { useState } from "react";
import './navbar.css'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const { cart } = useCart()

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="navbar">

      <div className="logo">
        <Link href="/">VIVO</Link>
      </div>

      <nav className={menu ? "nav active" : "nav"}>
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/accessories">Accessories</Link>
        <Link href="/compare">Compare</Link>
        <Link href="/news">News</Link>
        <Link href="/support">Support</Link>
        <Link href="/stores">Stores</Link>
        <Link href="/contact">Contact</Link>

        <Link href="/cart" className="cart-link">
          🛒 Cart

          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </Link>
      </nav>

      <div className="actions">
        <Link href="/login" className="login">
          Login
        </Link>

        <Link href="/products" className="shop">
          Shop
        </Link>

        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>
      </div>

    </header>
  );
}