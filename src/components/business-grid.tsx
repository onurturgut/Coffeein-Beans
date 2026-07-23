"use client";

import { useState } from "react";

const businesses = [
  ["Partner Coffee", "kafe", "Fethiye", "Kahve seçimi · Reçete"],
  ["Partner Hotel", "otel", "Muğla", "Filtre · Yüksek hacim"],
  ["Partner Restaurant", "restoran", "Fethiye", "Espresso · Eğitim"],
  ["Partner Office", "ofis", "İzmir", "Filtre · Tedarik"],
  ["Partner Bakery", "kafe", "Muğla", "Eşleştirme · Numune"],
  ["Partner Resort", "otel", "Ölüdeniz", "Kalibrasyon · Tedarik"],
];

export function BusinessGrid() {
  const [filter, setFilter] = useState("tümü");
  return (
    <section className="businesses section" id="businesses" data-theme="light">
      <div className="shell">
        <div className="sectionHead reveal"><div><p className="kicker dark">06 — Çalıştığımız işletmeler</p><h2 className="kinetic">Kahvemizin yer aldığı<br/>işletmeler.</h2></div><p>Bu prototip kartları gerçek işletme isimleri, logoları ve fotoğraflarıyla değiştirilecektir.</p></div>
        <div className="filters">{["tümü","kafe","restoran","otel","ofis"].map((item)=><button className={filter===item?"active":""} onClick={()=>setFilter(item)} key={item}>{item}</button>)}</div>
        <div className="businessGrid">{businesses.filter(([,type])=>filter==="tümü"||type===filter).map(([name,type,city,tags],index)=><article className="businessCard" key={name}><span>0{index+1}</span><small>{type.toUpperCase()}</small><h3>{name}</h3><p>{city} · {tags}</p></article>)}</div>
        <div className="mapBlock reveal"><div className="mapVisual"><i/><i/><i/><strong>FETHİYE</strong></div><div><p className="kicker dark">Bölgesel hizmet ağı</p><h3>Fethiye’den başlayan<br/>kahve yolculuğu.</h3><p>İşletme ağı büyüdükçe gerçek konumlar ve filtrelenebilir hizmet haritası bu alana bağlanabilir.</p></div></div>
      </div>
    </section>
  );
}
