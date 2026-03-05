import "./globals.css";
import NavBar from "./NavBar";
import Link from "next/link";
import { BRAND } from "../lib/brand";
import { CartProvider } from "../lib/cart";

export const metadata = {
  title: "Ennybliss Fashion Store",
  description: "Gold & white fashion store with nationwide delivery in Nigeria.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
        <div className="container">
         <NavBar />
          {children}
        <footer
            style={{
              marginTop: 28,
              paddingTop: 16,
              borderTop: "1px solid var(--border)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800 }}>{BRAND.name}</div>
                <div className="small">{BRAND.tagline}</div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div className="small">Need help?</div>
                <div>
                  <a
                    href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                      "Hi Ennybliss, I want to place an order."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp: {BRAND.whatsappDisplay}
                  </a>
                </div>
                <div>
                  <a href={`mailto:${BRAND.supportEmail}`}>
                    {BRAND.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
        </CartProvider>
      </body>
    </html>
  );
}