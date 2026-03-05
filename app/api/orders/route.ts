import { NextResponse } from "next/server";
import { supabaseServer } from "../../../lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { customer_name, phone, city, address, note, items, total_ngn } = body;

    if (!customer_name || !phone || !address || !Array.isArray(items) || !total_ngn) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { data, error } = await supabaseServer
      .from("orders")
      .insert({
        customer_name,
        phone,
        city: city || null,
        address,
        note: note || null,
        items,
        total_ngn,
      })
      .select("id")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ ok: true, order_id: data.id });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}