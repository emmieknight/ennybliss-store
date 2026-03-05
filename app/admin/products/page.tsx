"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { requireAdminOrRedirect } from "../../../lib/adminGuard";
import { supabase } from "../../../lib/supabaseClient";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string | null;
  image_url: string | null;
  created_at: string;
};

export default function AdminProducts() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState<string>("");
  const [category, setCategory] = useState("general");
  const [file, setFile] = useState<File | null>(null);

  const canSave = useMemo(() => {
    const p = Number(price);
    return name.trim().length > 1 && Number.isFinite(p) && p > 0;
  }, [name, price]);

  useEffect(() => {
    (async () => {
      const ok = await requireAdminOrRedirect(router);
      if (!ok) return;
      await load();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      alert(error.message);
    } else {
      setProducts((data ?? []) as Product[]);
    }
    setLoading(false);
  }

  async function uploadImage(productId: string) {
    if (!file) return null;

    const ext = file.name.split(".").pop() || "jpg";
    const path = `${productId}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from("product-images")
      .upload(path, file, { upsert: true });

    if (upErr) throw upErr;

    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  }

  async function addProduct() {
    if (!canSave) return;

    setSaving(true);
    try {
      const p = Number(price);

      // 1) create product first
      const { data: created, error } = await supabase
        .from("products")
        .insert([{ name: name.trim(), price: p, category }])
        .select("*")
        .single();

      if (error) throw error;
      const newProduct = created as Product;

      // 2) optional: upload image and update
      if (file) {
        const url = await uploadImage(newProduct.id);
        const { error: upErr } = await supabase
          .from("products")
          .update({ image_url: url })
          .eq("id", newProduct.id);

        if (upErr) throw upErr;
      }

      // reset form
      setName("");
      setPrice("");
      setCategory("general");
      setFile(null);

      await load();
      alert("Product added ✅");
    } catch (e: any) {
      alert(e?.message ?? "Failed to add product");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id: string) {
    const yes = confirm("Delete this product?");
    if (!yes) return;

    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) alert(error.message);
    else await load();
  }

  return (
    <main className="container" style={{ marginTop: 20 }}>
      <h1 className="h1">Manage Products</h1>

      <div className="card" style={{ display: "grid", gap: 10 }}>
        <div className="small">Add new product</div>

        <input
          className="input"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          placeholder="Price (₦)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          className="input"
          placeholder="Category (e.g. dresses, tops)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          className="input"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />

        <button className="button" disabled={!canSave || saving} onClick={addProduct}>
          {saving ? "Saving..." : "Add Product"}
        </button>
      </div>

      <div style={{ height: 16 }} />

      <div className="card">
        <div className="small" style={{ marginBottom: 10 }}>
          Products
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : products.length === 0 ? (
          <div>No products yet.</div>
        ) : (
          <div style={{ display: "grid", gap: 10 }}>
            {products.map((p) => (
              <div
                key={p.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr auto",
                  gap: 12,
                  alignItems: "center",
                  padding: 10,
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: 10,
                }}
              >
                <div style={{ width: 80, height: 60, overflow: "hidden", borderRadius: 10 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={p.name}
                    src={p.image_url ?? "/file.svg"}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div>
                  <div style={{ fontWeight: 700 }}>{p.name}</div>
                  <div className="small">₦{p.price.toLocaleString()} • {p.category ?? "general"}</div>
                </div>

                <button className="button" onClick={() => deleteProduct(p.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}