import Link from "next/link";
import { products } from "../lib/products";

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="heroInner">
          <div className="heroText">
            <div className="heroKicker">New Arrivals</div>
            <h1 className="heroTitle">Premium women’s fashion</h1>
            <p className="heroSub">
              Nationwide Delivery across Nigeria. Fast confirmation on WhatsApp.
            </p>

            <div className="heroRow">
              <span className="heroBadge">Nationwide Delivery</span>

              <Link href="#products" className="button heroBtn">
                Shop Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <div id="products" className="container" style={{ marginTop: 18 }}>
        <h1 className="h1">Shop New Arrivals</h1>
        <p className="small">
          Premium women’s fashion. Delivered nationwide across Nigeria.
        </p>

        <div className="grid">
          {products.map((p) => (
            <div key={p.id} className="card">
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: 240,
                  objectFit: "cover",
                  borderRadius: 12,
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              />
              <div style={{ marginTop: 10, fontWeight: 800 }}>{p.name}</div>
              <div className="price">₦{p.priceNgn.toLocaleString()}</div>

              <Link className="button" href={`/product/${p.id}`}>
                View & Add to Cart →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}