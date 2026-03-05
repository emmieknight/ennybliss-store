"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { products } from "../../../lib/products";
import { useCart } from "../../../lib/cart";
import { useState } from "react";

export default function ProductPage() {

  const params = useParams();
  const router = useRouter();
  const { add } = useCart();

  const id = String(params?.id || "");
  const product = products.find((p) => p.id === id);

  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  if (!product) {
    return (
      <main className="container" style={{ marginTop: 20 }}>
        <h1 className="h1">Product not found</h1>
        <Link href="/" className="button">Back to Shop</Link>
      </main>
    );
  }

  return (
    <main className="container" style={{ marginTop: 20 }}>

      <Link href="/" className="small">← Back to Shop</Link>

      <div className="card" style={{
        marginTop: 14,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20
      }}>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: 420,
            objectFit: "cover",
            borderRadius: 12,
            border: "1px solid rgba(0,0,0,0.08)"
          }}
        />

        {/* Product Details */}
        <div>

          <h1 className="h1">{product.name}</h1>

          <div className="price">
            ₦{product.priceNgn.toLocaleString()}
          </div>

          {/* SIZE SELECTOR */}
          <div style={{ marginTop: 18 }}>
            <div className="small">Size</div>

            <select
              className="input"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="">Select Size</option>

              {product.sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}

            </select>
          </div>

          {/* COLOR SELECTOR */}
          <div style={{ marginTop: 14 }}>
            <div className="small">Color</div>

            <select
              className="input"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="">Select Color</option>

              {product.colors.map((c) => (
                <option key={c}>{c}</option>
              ))}

            </select>
          </div>

          {/* ADD TO CART */}
          <div style={{ marginTop: 20, display: "flex", gap: 10 }}>

            <button
              className="button"
              onClick={() => {

                if (!size || !color) {
                  alert("Please select size and color");
                  return;
                }

                add(product.id);
                router.push("/cart");
              }}
            >
              Add to Cart →
            </button>

            <Link href="/cart" className="button">
              View Cart
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}