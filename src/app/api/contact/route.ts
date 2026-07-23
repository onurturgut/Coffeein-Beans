import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const business = String(body.business ?? "").trim();
  const phone = String(body.phone ?? "").replace(/\D/g, "");
  if (name.length < 2 || business.length < 2 || phone.length < 10) return NextResponse.json({ ok: false }, { status: 400 });
  // Üretimde e-posta, CRM veya veritabanı entegrasyonu buraya eklenebilir.
  return NextResponse.json({ ok: true });
}
