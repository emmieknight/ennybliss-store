"use client";

import Link from "next/link";
import { useCart } from "../lib/cart";

export default function NavBar() {
  const { count } = useCart();

  return (
  <div className="nav">
    <div className="brand">
      <img src="/logo.png" alt="Ennybliss" className="logo" />
      <div>
        <div style={{ fontWeight: 800 }}>ENNYBLISS</div>
        <div className="small">Luxury Fashion</div>
      </div>
    </div>

    <div className="navLinks">
      <Link href="/">Shop</Link>
      <Link href="/cart">Cart ({count})</Link>
      <Link href="/checkout">Checkout</Link>
    </div>
  </div>
);
}
