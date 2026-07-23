import Image from "next/image";
import { Experience } from "@/components/experience";
import { CoffeeMatcher } from "@/components/coffee-matcher";
import { BusinessGrid } from "@/components/business-grid";
import { ContactForm } from "@/components/contact-form";

const steps = [
  ["01", "İhtiyacınızı dinliyoruz", "Konseptinizi, ekipmanınızı, müşteri profilinizi ve günlük tüketiminizi değerlendiriyoruz."],
  ["02", "Alternatifleri belirliyoruz", "Farklı kavuruculardan işletmenize uygun espresso ve filtre profillerini seçiyoruz."],
  ["03", "Numune ve tadım yapıyoruz", "Gövde, asidite, aroma ve süt uyumunu aynı koşullarda karşılaştırıyoruz."],
  ["04", "Kahvenizi seçiyoruz", "Lezzet, maliyet ve sürdürülebilir tedarik açısından doğru kararı birlikte veriyoruz."],
];

const partners = ["Dengeli Espresso", "Modern Espresso", "Filtre Seçkisi", "Yüksek Hacim", "Özel Profil"];

export default function Home() {
  return (
    <main>
      <Experience />
      <nav className="nav shell">
        <a className="brand" href="#top">COFFEE&apos;IN <small>BEANS</small></a>
        <div className="navLinks"><a href="#about">Hakkımızda</a><a href="#process">Süreç</a><a href="#selection">Seçki</a><a className="button ghost" href="#contact">Numune Talep Et</a></div>
      </nav>

      <header className="hero" id="top">
        <Image src="/images/hero.jpg" alt="Coffeein Beans espresso hazırlığı" fill preload sizes="100vw" className="heroImage" />
        <div className="heroShade" />
        <div className="orbit" aria-hidden="true" />
        <div className="heroCopy shell">
          <p className="kicker">Nitelikli kahve · Doğru seçim · Güvenilir tedarik</p>
          <h1 className="kinetic">Doğru kahve.<em>Gerçek karakter.</em></h1>
          <p className="heroLead">Seçkin kavuruculardan espresso ve filtre kahve alternatiflerini; numune, tadım ve fiyat değerlendirmesiyle işletmenize özel olarak sunuyoruz.</p>
          <div className="actions"><a className="button light" href="#contact">Numune Talep Et</a><a className="button ghost" href="#process">Süreci Keşfet</a></div>
        </div>
        <div className="scrollHint">AŞAĞI KAYDIR</div>
      </header>

      <section className="about" id="about" data-theme="light">
        <div className="shell aboutHead reveal"><p className="kicker dark">01 — Coffeein yaklaşımı</p></div>
        <div className="manifesto narrow shell"><h2 className="manifestoText">İyi kahve yalnızca seçilmez. <em>İşletmenin kimliğine göre keşfedilir.</em></h2></div>
        <div className="split">
          <div className="copyPanel reveal"><p className="kicker dark">Biz Kimiz?</p><h3 className="kinetic">Kahvenizin<br/>karakterini buluruz.</h3><p>Coffeein Beans olarak nitelikli espresso ve filtre kahve seçeneklerini işletmelerle buluşturuyoruz. Numuneleri birlikte değerlendiriyor; lezzet, kullanım ve fiyat açısından size en uygun kahveyi belirliyoruz.</p></div>
          <div className="engraving wipe reveal"><Image src="/images/engraving.jpg" alt="Kahve çekirdeği gravürü" width={1024} height={1536} sizes="(max-width:900px) 100vw, 50vw" /><span className="wipeCurtain" aria-hidden="true" /></div>
        </div>
      </section>

      <section className="story split" id="story">
        <div className="storyImage wipe"><Image src="/images/story.jpg" alt="Coffeein Beans kurucusu" fill sizes="(max-width:900px) 100vw, 50vw" /><span className="wipeCurtain" aria-hidden="true" /></div>
        <div className="copyPanel reveal"><p className="kicker dark">Kahvenin arkasındaki isim</p><h2 className="kinetic">Bir fincandan<br/>daha fazlası.</h2><p>Kahve seçimi yalnızca tat notalarından ibaret değildir. İşletmenin konsepti, müşteri profili, ekipmanı ve servis yoğunluğu doğru sonucu belirler.</p><p>Amacımız yalnızca kahve satmak değil; işletmenizin hikâyesine uyacak lezzeti birlikte keşfetmek.</p><span className="signature">Coffeein Beans</span></div>
      </section>

      <section className="process section darkSection" id="process" data-theme="dark">
        <div className="shell">
          <div className="sectionHead reveal"><div><p className="kicker">02 — Nasıl çalışıyoruz?</p><h2 className="kinetic">Dört adımda<br/>doğru kahve.</h2></div><p>Hazır bir ürün dayatmak yerine, seçenekleri birlikte deneyerek karar veririz.</p></div>
          <div className="steps">
            <svg className="stepsLine" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true"><line x1="2" y1="0" x2="2" y2="100" /></svg>
            {steps.map(([no, title, text]) => <article className="step" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="facts reveal"><div><strong>5+</strong><span>Kavurucu alternatifi</span></div><div><strong>4</strong><span>Seçim aşaması</span></div><div><strong>1:1</strong><span>Özel destek</span></div></div>
        </div>
      </section>

      <section className="partners section" id="partners" data-theme="light">
        <div className="shell"><div className="sectionHead reveal"><div><p className="kicker dark">03 — Kavurucu iş ortaklarımız</p><h2 className="kinetic">Tek bir markaya değil,<br/>doğru kahveye bağlıyız.</h2></div><p>Farklı kavurucuların güçlü yönlerini karşılaştırıyor, ihtiyacınıza uygun profili belirliyoruz.</p></div><div className="partnerGrid">{partners.map((name, index) => <article className="partnerCard reveal" key={name}><small>İŞ ORTAĞI 0{index + 1}</small><h3>{name}</h3><p>Gerçek kavurucu adı, logosu ve tat profili bu alana eklenecektir.</p></article>)}</div></div>
      </section>

      <section className="selection section" id="selection" data-theme="light">
        <div className="shell selectionInner">
          <div className="sectionHead reveal"><div><p className="kicker dark">04 — Kahve seçkisi</p><h2 className="kinetic">Her işletmeye<br/>başka bir karakter.</h2></div><p>Dengeli, yoğun veya aromatik kahve alternatiflerini operasyonunuza göre karşılaştırın.</p></div>
          <div className="selectionTrack" data-cursor="drag" data-cursor-label="Sürükle">
            <article className="profileCard"><small>ESPRESSO / 01</small><h3>Dengeli<br/>Blendler</h3><p>Çikolata, karamel ve fındık karakteri.</p></article>
            <article className="profileCard inverse"><small>ESPRESSO / 02</small><h3>Modern<br/>Espresso</h3><p>Tatlı, canlı ve meyvemsi karakter.</p></article>
            <article className="profileCard imageCard wipe"><Image src="/images/beans.jpg" alt="Kahve çekirdekleri" fill sizes="70vw" /><span className="wipeCurtain" aria-hidden="true" /></article>
            <article className="profileCard warm"><small>FİLTRE / 03</small><h3>Aromatik<br/>Seçkiler</h3><p>Floral, narenciye ve temiz bitiş.</p></article>
          </div>
          <div className="selectionFoot"><div className="selectionProgress"><i/></div><div className="selectionCounter"><span className="current">01</span> / <span className="total">04</span></div></div>
        </div>
      </section>

      <CoffeeMatcher />

      <BusinessGrid />

      <section className="cases section darkSection" id="cases" data-theme="dark"><div className="shell"><div className="sectionHead reveal"><div><p className="kicker">07 — Başarı hikâyeleri</p><h2 className="kinetic">İhtiyaçtan<br/>doğru fincana.</h2></div><p>Gerçek veriler geldiğinde işletme bazlı vaka çalışmaları burada yayınlanacak.</p></div><div className="caseGrid"><article className="caseCard reveal"><span>01</span><h3>Sütlü içeceklerde kaybolmayan espresso</h3><b>İHTİYAÇ</b><p>Mevcut kahvenin sütlü içeceklerde karakterini kaybetmesi.</p><b>ÇÖZÜM</b><p>Üç numune, kör tadım ve yeni espresso reçetesi.</p></article><article className="caseCard reveal"><span>02</span><h3>Yoğun sezona uygun sürdürülebilir tedarik</h3><b>İHTİYAÇ</b><p>Otel operasyonunda tutarlı tat ve kesintisiz ürün erişimi.</p><b>ÇÖZÜM</b><p>Tüketim analizi, alternatif plan ve periyodik kalibrasyon.</p></article></div></div></section>

      <section className="support section" id="support" data-theme="light"><div className="shell"><div className="sectionHead reveal"><div><p className="kicker dark">08 — Satış sonrası destek</p><h2 className="kinetic">Kahveyi teslim etmekle<br/>yetinmiyoruz.</h2></div><p>Ekipman, reçete, öğütüm ve ekip bilgisini birlikte ele alıyoruz.</p></div><div className="supportGrid"><article><span>A</span><h3>Reçete ve Kalibrasyon</h3><p>Doz, çıktı, süre ve öğütüm ayarını standartlaştırırız.</p></article><article><span>B</span><h3>Barista Desteği</h3><p>Ekibin doğru ekstraksiyon ve günlük kontrol adımlarını öğrenmesini sağlarız.</p></article><article><span>C</span><h3>Ekipman Çözümleri</h3><p>Değirmen, espresso makinesi, filtre ve su sistemi seçimine destek oluruz.</p></article></div></div></section>

      <section className="contact section" id="contact" data-theme="light">
        <div className="contactBanner wipe"><Image src="/images/cafe.jpg" alt="Kafe masasında latte" fill sizes="100vw" /><span className="wipeCurtain" aria-hidden="true" /><div className="contactBannerCopy"><span>Fincandaki imzanız</span><p>Her fincan, doğru çekirdekle başlar.</p></div></div>
        <div className="shell contactGrid"><div className="reveal"><p className="kicker dark">09 — Birlikte başlayalım</p><h2 className="kinetic">İlk numunenizi<br/>talep edin.</h2><p>Bilgilerinizi paylaşın; uygun kahve seçenekleri ve tadım süreci için sizinle iletişime geçelim.</p></div><ContactForm /></div>
      </section>

      <footer><div className="shell"><div className="footerTop"><strong>COFFEE&apos;IN<br/>BEANS</strong><div><a href="#about">Hakkımızda</a><a href="#process">Süreç</a><a href="#selection">Seçki</a><a href="#contact">İletişim</a></div></div><div className="footerBottom"><span>© 2026 COFFEEIN BEANS</span><span>NİTELİKLİ KAHVE · DOĞRU SEÇİM</span></div></div></footer>
    </main>
  );
}
