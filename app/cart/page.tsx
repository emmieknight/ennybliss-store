"use client";

import Link from "next/link";
import { useCart } from "../../lib/cart";
import { products } from "../../lib/products";

export default function CartPage() {
  const { items, remove, setQty, totalNgn, clear } = useCart();

  const rows = items.map((i) => {
    const p = products.find((x) => x.id === i.productId);
    return { ...i, product: p };
  });

  return (
    <main style={{ marginTop: 20 }}>
      <h1 className="h1">Your Cart</h1>

      {rows.length === 0 ? (
        <p className="small">
          Your cart is empty. <Link href="/">Go shop</Link>
        </p>
      ) : (
        <>
          <div className="hr" />

          {rows.map((r) => {
            if (!r.product) return null;

            return (
              <div key={r.productId} className="card" style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img
                    src={r.product.image}
                    alt={r.product.name}
                    style={{
                      width: 90,
                      height: 90,
                      objectFit: "cover",
                      borderRadius: 10,
                      border: "1px solid rgba(0,0,0,0.08)",
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 900 }}>{r.product.name}</div>
                    <div className="small">₦{r.product.priceNgn.toLocaleString()}</div>

                    <div style={{ marginTop: 10, display: "flex", gap: 10, alignItems: "center" }}>
                      <span className="small">Qty</span>

                      <input
                        className="input"
                        style={{ width: 90 }}
                        type="number"
                        min={1}
                        max={99}
                        value={r.qty}
                        onChange={(e) => setQty(r.productId, Number(e.target.value || 1))}
                      />

                      <button className="button" onClick={() => remove(r.productId)}>
                        Remove
                      </button>
                    </div>
                  </div>

                  <div style={{ fontWeight: 900 }}>
                    ₦{(r.product.priceNgn * r.qty).toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="hr" />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="small">Total</div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                ₦{totalNgn.toLocaleString()}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="button" onClick={clear}>
                Clear cart
              </button>

              {/* ✅ Checkout link styled like a button (no nested <a>) */}
              <Link href="/checkout" className="button" style={{ display: "inline-block" }}>
                Checkout →
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
}