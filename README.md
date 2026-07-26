# Coffee'in Beans — Next.js Deneyimi

İşletmelere özel kahve seçimi, numune ve tedarik danışmanlığı sunan **Coffee'in Beans** markası için hazırlanmış, tek sayfalık (single-page) sinematik bir B2B tanıtım sitesi prototipi. Next.js App Router üzerine kurulu; GSAP tabanlı scroll animasyonları, özel imleç ve yatay kaydırmalı bölümlerle zengin bir kullanıcı deneyimi sunar.

## İçindekiler

- [Site Hakkında](#site-hakkında)
- [Sayfa İçeriği ve Bölümler](#sayfa-i̇çeriği-ve-bölümler)
- [Öne Çıkan Etkileşimli Bileşenler](#öne-çıkan-etkileşimli-bileşenler)
- [Teknolojiler](#teknolojiler)
- [Proje Yapısı](#proje-yapısı)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [Komutlar](#komutlar)
- [API](#api)
- [Notlar ve Sınırlamalar](#notlar-ve-sınırlamalar)

## Site Hakkında

Coffee'in Beans, kafe, restoran, otel ve ofis gibi işletmelere; farklı kavuruculardan espresso ve filtre kahve alternatiflerini numune, tadım ve fiyat değerlendirmesiyle sunan bir aracı/danışmanlık modelini tanıtır. Site; markanın yaklaşımını, çalışma sürecini, kahve seçkisini ve satış sonrası desteğini anlatan uzun bir tek sayfa (landing page) deneyimidir. Tüm metinler Türkçe'dir ve içerik hâlihazırda prototip/örnek verilerle doldurulmuştur (gerçek kavurucu ve işletme isimleri sonradan eklenecek şekilde tasarlanmıştır).

Sayfa; giriş yükleme animasyonu, sinematik scroll efektleri, interaktif bir "kahve eşleştirme" anketi, hover ile açılan bir fotoğraf galerisi ve iletişim formundan oluşan sekiz ana bölüm ile bir üst navigasyon, yan gezinme (rail) menüsü ve footer'dan oluşur.

## Sayfa İçeriği ve Bölümler

Sayfa `src/app/page.tsx` içinde tanımlanır ve şu sırayla ilerler:

| # | Bölüm | İçerik |
|---|-------|--------|
| — | **Yükleme ekranı & Navigasyon** | "COFFEE'IN BEANS" markalı sayaçlı loader; üstte sabit navigasyon (Hakkımızda, Süreç, Numune Talep Et) |
| Hero | **Kinetik Başlık** | İki katmanlı tipografik giriş: küçük "Doğru kahve." satırı + altında dev, italik, soluk renkli "Gerçek karakter." satırı (scroll'da ölçeklenip solar); "Numune Talep Et" ve "Süreci Keşfet" aksiyon butonları |
| 01 | **Hakkımızda** *(`#about`)* | Marka manifestosu ("İyi kahve yalnızca seçilmez, işletmenin kimliğine göre keşfedilir"), "Biz Kimiz?" metni ve küçük, yuvarlak, gölgeli kart halinde kahve çekirdeği gravür görseli |
| — | **Kahvenin Arkasındaki İsim** *(`#story`)* | Kurucu/marka hikâyesi anlatımı; kurucu fotoğrafı da aynı küçük yuvarlak/gölgeli kart formatında sunulur |
| 02 | **Süreç** *(`#process`)* | 4 adımlık çalışma yöntemi: (1) İhtiyacı dinleme, (2) Alternatifleri belirleme, (3) Numune ve tadım, (4) Kahvi seçme. Ayrıca "5+ kavurucu alternatifi", "4 seçim aşaması", "1:1 özel destek" gibi rakamsal vurgular |
| 03 | **Kavurucu İş Ortakları** *(`#partners`)* | 5 örnek iş ortağı kartı (Dengeli Espresso, Modern Espresso, Filtre Seçkisi, Yüksek Hacim, Özel Profil) — gerçek kavurucu bilgileriyle değiştirilmek üzere tasarlanmış |
| 04 | **Kahve Eşleştirme Laboratuvarı** *(`#matcher`)* | 3 soruluk interaktif anket (işletme türü, en çok satılan içecek, aranan karakter) sonucunda öneri profil ve numune talebine yönlendirme |
| 05 | **Çalıştığımız İşletmeler** *(`#businesses`)* | Sürekli kayan (marquee) yatay logo şeridi — her logonun altında işletme adı; ve "Fethiye'den başlayan kahve yolculuğu" bölgesel hizmet haritası görseli |
| 06 | **Başarı Hikâyeleri** *(`#cases`)* | Örnek vaka çalışmaları: sütlü içeceklerde kaybolmayan espresso ihtiyacı/çözümü, yoğun sezona uygun sürdürülebilir tedarik ihtiyacı/çözümü |
| 07 | **Satış Sonrası Destek** *(`#support`)* | Reçete ve Kalibrasyon, Barista Desteği, Ekipman Çözümleri başlıklı üç destek kalemi |
| 08 | **İletişim** *(`#contact`)* | "Fincandaki imzanız" fotoğraf galerisi (3 kart; hover'da kart yukarı kalkar ve altındaki başlık/açıklama görünür) ve numune talep formu |
| — | **Footer** | Marka logosu, kısayol linkleri, telif hakkı notu |

Ayrıca sayfanın solunda, scroll konumuna göre aktif bölümü vurgulayan gizli bir **yan gezinme rayı (rail)** bulunur; noktalara tıklanarak ilgili bölüme yumuşak kaydırma ile gidilebilir.

## Öne Çıkan Etkileşimli Bileşenler

- **`Experience`** (`src/components/experience.tsx`): Sitenin animasyon motoru. Lenis ile yumuşak scroll, GSAP ScrollTrigger/SplitText/DrawSVG/CustomEase eklentileriyle metin parçalama animasyonları, paralaks görseller, "wipe" (perde açılma) görsel geçişleri, yükleme ekranı sayaç animasyonu ve buton üzerinde manyetik imleç takibi sağlar. `prefers-reduced-motion` tercihine saygı gösterir.
- **`Cursor`** (`src/components/cursor.tsx`): Yalnızca ince işaretçili (mouse) cihazlarda görünen özel imleç; link/buton üzerinde "hover", görsel üzerinde "view" durumu gösterir.
- **`CoffeeMatcher`** (`src/components/coffee-matcher.tsx`): Üç soruluk kahve profili eşleştirme anketi; cevaplara göre öneri metni üretir ve karakter bazlı animasyonla gösterir.
- **`BusinessGrid`** (`src/components/business-grid.tsx`): Örnek iş ortağı logolarının kesintisiz yatay kaydığı (marquee) bir şerit; her logonun altında işletme adı yer alır.
- **`ContactForm`** (`src/components/contact-form.tsx`): Ad soyad, işletme adı, telefon, işletme türü ve mesaj alanlarından oluşan; `/api/contact` uç noktasına `fetch` ile gönderim yapan, durum (gönderiliyor/başarılı/hata) geri bildirimi veren form.

## Teknolojiler

- **Next.js 16** (App Router) — [next.config.ts](next.config.ts)
- **React 19** ve **TypeScript**
- **Tailwind CSS 4** ve özel tasarım sistemi ([globals.css](src/app/globals.css))
- **GSAP** (ScrollTrigger, SplitText, DrawSVG, CustomEase) — scroll bağlantılı sinematik animasyonlar
- **Lenis** — yumuşak (smooth) scroll deneyimi
- **Three.js**, **React Three Fiber** ve **Drei** — 3B/görsel efekt altyapısı için hazır bağımlılıklar
- **Next/Image** ve **Next Font** (Cormorant Garamond & Manrope) — görsel optimizasyonu ve tipografi

## Proje Yapısı

```
src/
├── app/
│   ├── api/contact/route.ts   # Numune talep formu için demo API uç noktası
│   ├── layout.tsx             # Kök layout, fontlar ve metadata
│   ├── page.tsx                # Tüm site içeriği ve bölümleri (tek sayfa)
│   └── globals.css            # Tasarım sistemi ve animasyon stilleri
└── components/
    ├── business-grid.tsx      # Filtrelenebilir işletme kartları
    ├── coffee-matcher.tsx     # Kahve eşleştirme anketi
    ├── contact-form.tsx       # İletişim / numune talep formu
    ├── cursor.tsx              # Özel imleç
    └── experience.tsx          # Loader, scroll ve animasyon motoru

public/images/                 # hero, story, engraving, roast, beans, cafe görselleri
```

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Ardından tarayıcıda `http://localhost:3000` adresini açın.

## Komutlar

```bash
npm run dev     # Geliştirme sunucusu
npm run build   # Prodüksiyon derlemesi
npm run start   # Prodüksiyon sunucusu
npm run lint    # ESLint kontrolü
```

## API

`POST /api/contact` ([src/app/app/api/contact/route.ts](src/app/api/contact/route.ts)): `name`, `business`, `phone` ve isteğe bağlı `type`/`message` alanlarını doğrular (ad ve işletme adı en az 2 karakter, telefon en az 10 rakam) ve `{ ok: true }` demo yanıtı döner. Şu an herhangi bir kalıcı depolama, e-posta veya CRM entegrasyonu yapılmamaktadır.

## Notlar ve Sınırlamalar

- İçerikteki kavurucu adları, iş ortağı/işletme kartları, vaka çalışmaları ve harita verileri **örnek/placeholder** içeriklerdir; gerçek marka bilgileriyle değiştirilmek üzere tasarlanmıştır.
- `/api/contact` yalnızca demo amaçlıdır; üretim ortamında CRM, e-posta bildirimi veya veritabanı bağlantısı eklenmelidir.
- Bu proje, standart Next.js davranışından farklılıklar içerebilecek özel bir sürüm üzerine kuruludur; yeni API veya kural eklerken `node_modules/next/dist/docs/` altındaki güncel dokümantasyona bakılması önerilir.
