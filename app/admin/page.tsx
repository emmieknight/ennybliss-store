"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { requireAdminOrRedirect } from "../../lib/adminGuard";
import { supabase } from "../../lib/supabaseClient";

export default function AdminHome() {
  const router = useRouter();

  useEffect(() => {
    requireAdminOrRedirect(router);
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <main className="container" style={{ marginTop: 20 }}>
      <h1 className="h1">Admin Dashboard</h1>

      <div className="card" style={{ display: "grid", gap: 12 }}>
        <Link className="button" href="/admin/products">Manage Products</Link>
        <Link className="button" href="/admin/orders">View Orders</Link>
        <button className="button" onClick={logout}>Log out</button>
      </div>
    </main>
  );
}