"use client";

import { useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import { useRouter } from "next/navigation";
export default function AdminLogin() {
  const [email, setEmail] = useState("ennyblissstores@gmail.com");
  const [password, setPassword] = useState("");
  const router = useRouter();

  return (
    <main className="container" style={{ marginTop: 20, maxWidth: 520 }}>
      <h1 className="h1">Admin Login</h1>

      <div className="card" style={{ padding: 16 }}>
        <div className="small">Email</div>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />

        <div className="small" style={{ marginTop: 10 }}>Password</div>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button
          className="button"
          style={{ width: "100%", marginTop: 14 }}
          onClick={async () => {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) return alert(error.message);
            router.push("/admin/products");
          }}
        >
          Sign in
        </button>

        <div className="small" style={{ marginTop: 10 }}>
          If you don’t have a password user yet: go to Supabase → Authentication → Users → “Add user”.
        </div>
      </div>
    </main>
  );
}