"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending"); const form = event.currentTarget;
    const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (response.ok) { setStatus("success"); form.reset(); } else setStatus("error");
  }
  return <form className="contactForm" onSubmit={submit}>
    <label>Ad Soyad<input name="name" required minLength={2} placeholder="Adınız ve soyadınız"/></label>
    <label>İşletme Adı<input name="business" required minLength={2} placeholder="İşletmenizin adı"/></label>
    <label>Telefon<input name="phone" required minLength={10} placeholder="05xx xxx xx xx"/></label>
    <label>İşletme Türü<select name="type"><option>Kafe</option><option>Restoran</option><option>Otel</option><option>Ofis</option></select></label>
    <label className="full">Mesaj<textarea name="message" placeholder="Günlük tüketiminiz ve aradığınız tat profili..."/></label>
    <button className="submit" disabled={status==="sending"} type="submit">{status==="sending"?"Gönderiliyor...":"Numune talebimi gönder →"}</button>
    {status==="success"&&<p className="formNotice success">Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.</p>}
    {status==="error"&&<p className="formNotice error">Talep gönderilemedi. Lütfen tekrar deneyin.</p>}
  </form>;
}
