"use client";

import { useState } from "react";

const groups = [
  ["İşletme türünüz nedir?", ["Kafe", "Restoran", "Otel", "Ofis"]],
  ["En çok hangi içecek satılıyor?", ["Sütlü kahveler", "Espresso", "Filtre", "Dengeli dağılım"]],
  ["Nasıl bir karakter arıyorsunuz?", ["Yumuşak", "Dengeli", "Yoğun", "Meyvemsi"]],
] as const;

export function CoffeeMatcher() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState(false);
  const select = (index:number, answer:string) => { const next=[...answers]; next[index]=answer; setAnswers(next); setResult(false); };
  return (
    <section className="matcher section" data-theme="light">
      <div className="shell"><div className="sectionHead reveal"><div><p className="kicker dark">08 — Kahve eşleştirme laboratuvarı</p><h2>İşletmenizin kahve<br/>profilini keşfedin.</h2></div><p>Üç kısa seçimle başlangıç profilinizi oluşturun. Kesin sonuç numune tadımıyla belirlenir.</p></div>
        <div className="matcherShell"><aside><p className="kicker">Coffee Profile</p><h3>Sizin fincanınız<br/>nasıl olmalı?</h3><p>Seçimlerinize göre önerilen profil anında oluşturulur.</p></aside><div className="questions">{groups.map(([question,options],index)=><div className="question" key={question}><h4>{index+1}. {question}</h4><div>{options.map(option=><button className={answers[index]===option?"active":""} onClick={()=>select(index,option)} key={option}>{option}</button>)}</div></div>)}<button className="submit" disabled={answers.filter(Boolean).length<3} onClick={()=>setResult(true)}>Profilimi oluştur →</button>{result&&<div className="matchResult"><strong>{answers[2]==="Yoğun"?"Yoğun gövdeli espresso":"Dengeli, orta gövdeli espresso"}</strong><p>Çikolata, karamel ve fındık notalı; sütle uyumlu bir başlangıç profili öneriyoruz.</p><a href="#contact">Bu profile uygun numune iste →</a></div>}</div></div>
      </div>
    </section>
  );
}
