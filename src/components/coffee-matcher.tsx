"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

const groups = [
  ["İşletme türünüz nedir?", ["Kafe", "Restoran", "Otel", "Ofis"]],
  ["En çok hangi içecek satılıyor?", ["Sütlü kahveler", "Espresso", "Filtre", "Dengeli dağılım"]],
  ["Nasıl bir karakter arıyorsunuz?", ["Yumuşak", "Dengeli", "Yoğun", "Meyvemsi"]],
] as const;

export function CoffeeMatcher() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const select = (index: number, answer: string) => { const next = [...answers]; next[index] = answer; setAnswers(next); setResult(false); };

  useEffect(() => {
    if (!result || !resultRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.registerPlugin(SplitText);
    const heading = resultRef.current.querySelector<HTMLElement>("strong");
    const rest = resultRef.current.querySelectorAll<HTMLElement>("p, a");
    if (!heading) return;
    const split = new SplitText(heading, { type: "chars" });
    const tl = gsap.timeline();
    tl.from(split.chars, { yPercent: 110, opacity: 0, stagger: 0.02, duration: 0.6, ease: "power4.out" })
      .from(rest, { y: 16, opacity: 0, stagger: 0.08, duration: 0.5 }, "-=0.3");
    return () => { split.revert(); tl.kill(); };
  }, [result]);

  return (
    <section className="matcher section" id="matcher" data-theme="light">
      <div className="shell"><div className="sectionHead"><div><p className="kicker dark" data-reveal="label">04 — Kahve eşleştirme laboratuvarı</p><h2 data-reveal="heading">İşletmenizin kahve<br/>profilini keşfedin.</h2></div><p data-reveal="paragraph">Üç kısa seçimle başlangıç profilinizi oluşturun. Kesin sonuç numune tadımıyla belirlenir.</p></div>
        <div className="matcherShell"><aside><p className="kicker">Coffee Profile</p><h3>Sizin fincanınız<br/>nasıl olmalı?</h3><p>Seçimlerinize göre önerilen profil anında oluşturulur.</p></aside><div className="questions">{groups.map(([question, options], index) => <div className="question" key={question}><h4>{index + 1}. {question}</h4><div>{options.map(option => <button className={answers[index] === option ? "active" : ""} onClick={() => select(index, option)} key={option}>{option}</button>)}</div></div>)}<button className="submit" disabled={answers.filter(Boolean).length < 3} onClick={() => setResult(true)}>Profilimi oluştur →</button>{result && <div className="matchResult" ref={resultRef}><strong>{answers[2] === "Yoğun" ? "Yoğun gövdeli espresso" : "Dengeli, orta gövdeli espresso"}</strong><p>Çikolata, karamel ve fındık notalı; sütle uyumlu bir başlangıç profili öneriyoruz.</p><a href="#contact">Bu profile uygun numune iste →</a></div>}</div></div>
      </div>
    </section>
  );
}
