"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { requireAdminOrRedirect } from "../../../lib/adminGuard";
import { supabase } from "../../../lib/supabaseClient";

type Order = {
  id: string;
  customer_name: string;
  phone: string;
  address: string | null;
  items: any;
  total: number;
  created_at: string;
};

export default function AdminOrders() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const ok = await requireAdminOrRedirect(router);
      if (!ok) return;

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) alert(error.message);
      setOrders((data ?? []) as Order[]);
      setLoading(false);
    })();
  }, [router]);

  return (
    <main className="container" style={{ marginTop: 20 }}>
      <h1 className="h1">Orders</h1>

      <div className="card">
        {loading ? (
          <div>Loading...</div>
        ) : orders.length === 0 ? (
          <div>No orders yet.</div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {orders.map((o) => (
              <div key={o.id} style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: 12 }}>
                <div style={{ fontWeight: 800 }}>
                  {o.customer_name} • {o.phone}
                </div>
                <div className="small">
                  Total: ₦{o.total.toLocaleString()} • {new Date(o.created_at).toLocaleString()}
                </div>
                {o.address ? <div className="small">Address: {o.address}</div> : null}

                <details style={{ marginTop: 8 }}>
                  <summary>Items</summary>
                  <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(o.items, null, 2)}</pre>
                </details>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}