"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "../../lib/cart";
import { products } from "../../lib/products";

export default function CheckoutPage() {
  const { items, totalNgn, clear } = useCart();

  // customer fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const rows = useMemo(() => {
    return items
      .map((i) => {
        const p = products.find((x) => x.id === i.productId);
        if (!p) return null;
        return { ...i, product: p };
      })
      .filter(Boolean) as Array<{ productId: string; qty: number; product: any }>;
  }, [items]);

  const message = useMemo(() => {
    const lines: string[] = [];
    lines.push("🛍️ *New Order – Ennybliss Fashion Store*");
    lines.push("");
    lines.push(`Name: ${name || "-"}`);
    lines.push(`Phone: ${phone || "-"}`);
    lines.push(`City: ${city || "-"}`);
    lines.push(`Address: ${address || "-"}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    lines.push("");
    lines.push("*Items:*");
    if (rows.length === 0) {
      lines.push("- (Cart is empty)");
    } else {
      rows.forEach((r) => {
        lines.push(`- ${r.product.name} x${r.qty} (₦${r.product.priceNgn.toLocaleString()})`);
      });
    }
    lines.push("");
    lines.push(`Subtotal: ₦${totalNgn.toLocaleString()}`);
    lines.push("");
    lines.push("Please confirm availability + delivery fee. धन्यवाद / Thanks!");

    return encodeURIComponent(lines.join("\n"));
  }, [name, phone, city, address, note, rows, totalNgn]);

  // Your WhatsApp number (Nigeria format without +)
  const WHATSAPP_NUMBER = "07065412418";

  const whatsappHref = `https://wa.me/234${WHATSAPP_NUMBER.replace(/^0/, "")}?text=${message}`;

  const canOrder =
    rows.length > 0 && name.trim().length >= 2 && phone.trim().length >= 8 && address.trim().length >= 5;

  return (
    <main style={{ marginTop: 20 }}>
      <h1 className="h1">Checkout</h1>

      {rows.length === 0 ? (
        <p className="small">
          Your cart is empty. <Link href="/">Go shopping</Link>
        </p>
      ) : (
        <>
          <div className="hr" />

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>Customer Details</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div className="small">Full Name</div>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sarah A." />
              </div>

              <div>
                <div className="small">Phone Number</div>
                <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 080..." />
              </div>

              <div>
                <div className="small">City</div>
                <input className="input" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Abuja" />
              </div>

              <div>
                <div className="small">Delivery Address</div>
                <input className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street + area" />
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <div className="small">Order Note (optional)</div>
              <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Any special instructions?" />
            </div>

            <div className="hr" />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <div className="small">Subtotal</div>
                <div style={{ fontWeight: 900, fontSize: 18 }}>₦{totalNgn.toLocaleString()}</div>
                <div className="small">Delivery fee will be confirmed on WhatsApp.</div>
              </div>

              <a
                className="button"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (canOrder) clear();
                }}
                style={{ opacity: canOrder ? 1 : 0.5, pointerEvents: canOrder ? "auto" : "none" }}
              >
                Place Order on WhatsApp →
              </a>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <Link href="/cart" className="small">
              ← Back to Cart
            </Link>
          </div>
        </>
      )}
    </main>
  );
}