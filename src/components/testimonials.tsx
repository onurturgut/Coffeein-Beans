"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

const testimonials = [
  ["/images/partner-guru.jpg", "Zeynep A.", "Guru Coffee & Cookie Shop · İstanbul", "Coffee'in Beans ile numune sürecini üç haftada tamamladık. İşletmemize özel espresso profilini bulduk, müşteri memnuniyetimiz belirgin şekilde arttı."],
  ["/images/roast.jpg", "Emre K.", "Kumsal Otel · Muğla", "Yoğun sezonda bile kesintisiz tedarik almak büyük rahatlık. Kalibrasyon desteği sayesinde her baristamız aynı standardı yakalıyor."],
  ["/images/beans.jpg", "Derya S.", "Ofis Bloğu · İzmir", "Ofis kahvesini ciddiye alan bir tedarikçi bulmak zordu. Hem bütçemize hem damak zevkimize uygun bir çözüm bulduk."],
  ["/images/partner-manch.jpg", "Barış Y.", "Manch Burger · Fethiye", "Numune tadımı sürecinde ekibimizle birlikte karar verdik. Bu ortaklık hissi bizim için çok değerliydi."],
  ["/images/story.jpg", "Naz T.", "Ada Pastane · Muğla", "Filtre kahve seçkisi sayesinde menümüze yeni bir katman ekledik. Müşterilerimiz fark etti."],
] as const;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [photo, name, role, quote] = testimonials[active];

  useEffect(() => {
    if (!cardRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.from(cardRef.current, { opacity: 0, y: 16, duration: 0.5, ease: "power2.out" });
  }, [active]);

  return (
    <section className="testimonials section" id="testimonials" data-theme="light">
      <div className="shell">
        <div className="sectionHead">
          <div>
            <p className="kicker dark" data-reveal="label">Coffee&apos;in Beans&apos;lilerle tanışın!</p>
            <h2 data-reveal="heading">İşletmeler bizimle<br/>nasıl büyüdü?</h2>
          </div>
        </div>
        <div className="testiTabs reveal">
          {testimonials.map(([src, n], index) => (
            <button className={`testiTab${index === active ? " active" : ""}`} onClick={() => setActive(index)} key={n} type="button">
              <span className="testiTabPhoto"><Image src={src} alt="" fill sizes="112px" /></span>
              <span>{n}</span>
            </button>
          ))}
        </div>
        <div className="testiCard" ref={cardRef} key={active}>
          <span className="testiMark" aria-hidden="true">&rdquo;</span>
          <p className="testiQuote">{quote}</p>
          <div className="testiWho">
            <span className="testiAvatar"><Image src={photo} alt="" fill sizes="48px" /></span>
            <div><strong>{name}</strong><small>{role}</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
