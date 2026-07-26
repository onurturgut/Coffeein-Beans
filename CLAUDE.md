@AGENTS.md

# CLAUDE.md — Coffee'in Beans (B2B Landing Page)

Bu dosya, bu repo üzerinde çalışılırken Claude'un (ve Claude Skills eklentilerinin) uyması gereken
proje bağlamını ve kalite barını tanımlar. Amaç: prototip hissi veren bir siteyi, **10.000$'lık
bir ajans işi gibi hissettiren** bir B2B deneyime çevirmek — özellikle scroll/GSAP animasyon
katmanında.

---

## 1. Proje Özeti

- **Ne:** Kafe/restoran/otel/ofis müşterilerine kahve tedarik danışmanlığı sunan Coffee'in Beans
  için tek sayfalık (single-page), sinematik B2B tanıtım sitesi.
- **Durum:** Prototip. İçerik (kavurucu isimleri, iş ortağı kartları, vaka çalışmaları) placeholder;
  gerçek marka verisiyle değiştirilecek.
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP
  (ScrollTrigger/SplitText/DrawSVG/CustomEase), Lenis, Three.js/R3F/Drei (hazır ama aktif kullanımı
  sınırlı), Next/Image, Next/Font (Cormorant Garamond + Manrope).
- **Dil:** Tüm arayüz metni Türkçe. Ton: güvenilir, danışmanlık odaklı, lüks ama gösterişçi değil.

Detaylı bölüm dökümü ve dosya yapısı için `README.md`'ye bak — burada tekrar etmiyorum, sadece
**tasarım/kalite kararlarını** ekliyorum.

---

## 2. "10.000$'lık site" ne demek — somut kriterler

Bu ifadeyi soyut bırakmıyoruz. Her PR/değişiklik şu kriterlere göre değerlendirilmeli:

| Kriter | Ucuz/template hissi | 10K$ hissi |
|---|---|---|
| Scroll animasyonu | Her elemana aynı fade-in-up | Bölüme özel koreografi; giriş/çıkış farklı, bazı elemanlar scroll'a "pinlenir" |
| Zamanlama | Tüm animasyonlar 0.3s ease-out | Özel `CustomEase` eğrileri, elemanlar arası stagger, hız farklılaşması (büyük görsel yavaş, metin hızlı) |
| Easing | `ease-in-out` default | Fiziksel hissettiren custom curve'ler (örn. hafif overshoot, expo çıkışlar) — ama abartısız |
| Etkileşim | Hover = sadece renk değişimi | Manyetik imleç, cursor state değişimi (hover/view/drag), buton üzerinde micro-shift |
| Performans | Scroll'da takılma, layout shift | 60fps hedefi, `will-change` doğru kullanımı, `prefers-reduced-motion` her zaman saygı görür |
| Tipografi | Tek font ağırlığı, sabit satır aralığı | Cormorant Garamond (başlık, editorial ritim) + Manrope (gövde) arasında bilinçli kontrast, SplitText ile karakter/kelime bazlı reveal |
| Boşluk | Sıkışık, dolu | Cömert whitespace, "nefes alan" bölüm geçişleri |
| Görsel geçişler | Basit fade | "Wipe" perde açılma efektleri, paralaks derinlik katmanları |
| Tutarlılık | Her bölüm farklı motion dili konuşuyor | Tek bir motion sistemi (`experience.tsx`) her yerde aynı gramer ile tekrar ediyor |

**Kural:** Yeni bir bölüm/bileşen eklerken önce mevcut motion diline bakılır
(`src/components/experience.tsx`, `globals.css`), yeni bir animasyon "sistemi" icat edilmez.

---

## 3. Bölüm bazlı animasyon niyeti

README'deki 8 bölüm + hero için, her birinin *neden* var olduğu animasyon açısından:

- **Loader/Nav** — Marka ilk izlenimi kurar; sayaç okunabilir hızda ilerlemeli (hızlı/gösterişçi değil, kontrollü).
- **Hero** — Tam ekran görsel + başlık SplitText ile satır satır açılır; CTA'lar sonda, hafif gecikmeli girer.
- **Hakkımızda** — Manifesto metni scroll ile karakter/kelime reveal; gravür görseli küçük yuvarlak/gölgeli kart içinde paralaks.
- **Kahvenin Arkasındaki İsim** — Anlatı odaklı, animasyon geri planda kalmalı; okuma hızını bozmamalı. Kurucu fotoğrafı da yuvarlak/gölgeli kart formatında.
- **Süreç** — 4 adım sırayla "aktifleşir" hissi (ScrollTrigger ile adım vurgusu), sayısal vurgular (5+, 4, 1:1) count-up olabilir.
- **Kavurucu İş Ortakları** — Kart girişleri stagger'lı, hover'da hafif kalkma/gölge.
- **Kahve Eşleştirme Laboratuvarı** — Anket adımları arası geçiş yumuşak; sonuç ekranı "ödül" hissi verecek şekilde biraz daha belirgin girer.
- **Çalıştığımız İşletmeler** — Logo şeridi sürekli/kesintisiz yatay akışta (marquee); `prefers-reduced-motion`'da otomatik olarak durur.
- **Başarı Hikâyeleri** — İhtiyaç–çözüm karşıtlığı; iki durum arasında görsel bir "önce/sonra" hissi.
- **Satış Sonrası Destek** — Sakin, güven verici; abartılı animasyon yok (bu bölüm "biz hâlâ buradayız" mesajı).
- **İletişim** — "Fincandaki imzanız" fotoğraf galerisinde hover'da kart yüksekliğinin yarısı kadar yukarı kalkar, altındaki başlık/açıklama açığa çıkar (fine-pointer için); dokunmatikte aynı bilgi karta gömülü statik olarak zaten görünür. Form net, animasyon minimal (dönüşüm engeli olmamalı); durum geri bildirimi (gönderiliyor/başarılı/hata) net ve hızlı.

---

## 4. Claude Skills — hangi skill ne zaman

Bu projede aktif olan design skill'leri ve bu repoda ne zaman devreye girecekleri:

### `/design-system`
- Yeni bir bileşen eklemeden **önce** `audit` çalıştır: `globals.css` içindeki token'lara
  (renk, spacing, motion duration/easing) uyuyor mu kontrol et.
- Her yeni tekrarlanabilir desen (kart, buton varyantı, form input'u) eklendiğinde `document` ile
  variant/state/a11y notu yazılır.
- Three.js/R3F gibi "hazır ama kullanılmayan" bağımlılıkları sisteme dahil etmeden önce `extend` ile
  gerekçelendirilir — kullanılmayacaksa eklenmez.

### `/ux-copy`
- Tüm CTA metinleri ("Numune Talep Et", "Süreci Keşfet"), form hata/başarı mesajları,
  `CoffeeMatcher` sonuç metinleri ve boş/hata durumları için kullanılır.
- Ton: profesyonel ama sıcak, İngilizce SaaS klişelerinden kaçın ("Get Started" yerine somut
  Türkçe B2B dili).

### `/accessibility-review`
- Özel imleç (`cursor.tsx`) yalnızca ince işaretçili cihazlarda göründüğü için, dokunmatik/klavye
  kullanıcılarının hiçbir etkileşimi kaçırmadığından emin olmak için **zorunlu** kontrol noktası.
- `prefers-reduced-motion` gerçekten tüm GSAP tetikleyicilerini devre dışı bırakıyor mu — her
  büyük animasyon eklemesinden sonra tekrar doğrulanır.
- Form (`contact-form.tsx`) için label/hata mesajı/focus sırası kontrolü.
- `#contact` galerisindeki hover-ile-açılan başlık/açıklama, dokunmatik ve klavye kullanıcıları için de erişilebilir mi kontrol edilir (kart `tabIndex` ile odaklanabilir olmalı, dokunmatikte bilgi hover'a bağımlı kalmadan zaten görünür olmalı).

### `/design-handoff`
- Prototip "gerçek" bir geliştiriciye veya müşteriye teslim edilmeden önce, bölüm bölüm spec
  (breakpoint davranışı, animasyon timing/easing değerleri, responsive kırılım noktaları) üretmek
  için kullanılır.

### `/user-research`
- Kahve Eşleştirme Laboratuvarı'ndaki 3 sorunun gerçek işletme sahiplerine göre doğru olup
  olmadığını (işletme türü/en çok satılan içecek/aranan karakter kategorileri yeterli mi) test
  etmek; ayrıca "Çalıştığımız İşletmeler" segmentasyonunun (kafe/restoran/otel/ofis) gerçek pazarla
  örtüşüp örtüşmediğini doğrulamak için.

---

## 5. Kırmızı çizgiler

- `node_modules/next/dist/docs/` altına bakılması gerektiği README'de belirtilmiş — bu proje
  standart Next.js davranışından sapabilir, varsayımla API eklenmez.
- Placeholder kavurucu/iş ortağı/vaka içerikleri gerçek marka verisiymiş gibi sunulmaz; her zaman
  "örnek içerik" olarak işaretli kalır.
- `/api/contact` demo'dur — kalıcı depolama/CRM/e-posta entegrasyonu olmadan production'a
  çıkarılmaz; bu konuda sessiz kalınmaz.
- Animasyon "gösteriş için gösteriş" olmaz — her efekt bir bilgi hiyerarşisi veya duygu amacına
  hizmet etmeli (bkz. Bölüm 3). Amaçsız GSAP efekti eklenmez.
- Motion sistemi tek kaynak: yeni animasyon ihtiyacı `experience.tsx`'teki mevcut yardımcılarla
  çözülür, sayfa içine ad-hoc GSAP çağrısı serpiştirilmez.

---

## 6. Hızlı kontrol listesi (her değişiklikten önce)

1. Bu değişiklik Bölüm 2'deki tabloda hangi satırı iyileştiriyor?
2. Mevcut motion/design token'larla mı çalışıyor, yoksa yeni bir sistem mi icat ediyor?
3. `prefers-reduced-motion` ve klavye erişilebilirliği hâlâ çalışıyor mu?
4. Placeholder içerik olduğu hâlâ net mi, yoksa gerçekmiş gibi mi duruyor?
