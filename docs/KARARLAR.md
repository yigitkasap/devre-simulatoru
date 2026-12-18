# Devre Simülatörü

> Bu belge, deponun 5 Kasım 2026'ya kadarki README'sidir: geliştirme kararları, parça modelleri, testler ve yayın adımları burada olduğu gibi duruyor. Projenin kısa tanıtımı: [README.md](../README.md).

Fizik bölümü öğrencileri için tarayıcıda çalışan, şematik görünümlü, Türkçe bir devre kurma ve
simülasyon aracı. Arayüz ve çalışma mantığı derslerde kullanılan şematik simülatörlerden ilham
alır; görseller, adlar ve kod bu projeye özgüdür. Sunucu ya da veritabanı yoktur: `npm run build`
çıktısı (`dist/`) herhangi bir statik hostinge yüklenebilir.

**Yayındaki adres:** <https://yigitkasap.github.io/devre-simulatoru/>

> Sitenin adı tek bir yerde tanımlıdır: [`src/config.ts`](../src/config.ts).

## Özellikler

- **Parçalar:** pil (iç dirençli), AC kaynak (sinüs/kare/üçgen), toprak, direnç (güç sınırlı),
  kondansatör (elektrolitik ya da seramik/film), bobin (sargı direnci ve sargı kapasitesiyle; akımı
  kesilince Lenz uyarısı), transformatör (karşılıklı indüktans, galvanik yalıtım), diyot, zener diyot, LED (kırmızı/sarı/yeşil/mavi), NPN ve PNP transistör, N ve P kanallı JFET,
  N ve P kanallı MOSFET, anahtar, röle (elektromıknatıs, çekme/bırakma histerezisi), DC motor
  (zıt EMK, yük torku, jeneratör olarak çalışma), potansiyometre (kaydırıcıyla canlı), LDR, NTC
  termistör (öz ısınmalı), akkor lamba (filaman ısınması, ilk an akımı, aşırı gerilimde kopma),
  hoparlör ve aktif buzzer (sesi tarayıcıda gerçekten çalınır), sigorta (I²t ile atar), işlemsel
  yükselteç (741: kazanç-bant genişliği, eğim hızı, beslemeye bağlı doyum), 555 zamanlayıcı, voltmetre, ampermetre (DC/AC kipi), su haznesi (dört problu
  seviye sensörü; elle ya da Doldur/Boşalt ile). Diyot, NPN, N kanallı JFET
  ve N kanallı MOSFET'te föydeki parçaların modelleri (1N4001, BC107, BF245A, IRF510; eklem
  kapasiteleri ve ters toparlanma dahil) ya da eski basit modeller seçilir.
- **Arduino Uno:** ATmega328P işlemcisi avr8js ile komut komut, gerçek zamanlamayla çalışır;
  11 örnek program önceden derlenir (Blink, düğme, sayaç, trafik ışığı, PWM, potansiyometre, LDR,
  NTC termometre, PWM süzgeci, melodi, röle). Pinler devreye gerçek elektriksel modelle bağlıdır
  (25 Ω çıkış, 35 kΩ çekme, Schmitt eşikleri, 10 bit ADC); Seri ekran ve kod İnceleme panelinde.
- **3B tezgâh:** "Şema | 3B" ile aynı devre bir masada, parçalar breadboard'a takılı (yerleşim
  şemadan otomatik: şeritler, raylar, jumper'lar); bütün parçaların ve Arduino'nun gerçek
  ölçülere yakın 3B modelleri, ağ renkli atlama kabloları; LED, lamba, motor, cihaz ekranları ve
  osiloskop izleri simülasyonla canlı; anahtar ve potansiyometre 3B'de de kullanılır.
- **Laboratuvar cihazları:** fonksiyon üreteci (GFG-8015G benzeri: 0,2 Hz – 2 MHz, 50 Ω, offset,
  simetri, −20 dB, TTL çıkışı), iki çıkışlı akım sınırlamalı DC güç kaynağı (CV/CC), iki kanallı
  osiloskop. Üretecin ve osiloskobun COM ucu laboratuvardaki gibi şebeke toprağına bağlıdır.
- **Şematik editör:** ızgaralı tuval, sürükle-bırak ya da seç-tıkla yerleştirme, uçtan uca kablo,
  T bağlantısı, taşıma (kablolar esner), döndürme, seçim kutusu, geri alma/yineleme, sağda İnceleme
  paneli (canlı ölçüm, "Neden bu değer?" notu, SI önekli değer girişi), zigzag ya da kutu (IEC)
  direnç sembolü.
- **Arayüz:** masaüstü (kütüphane, tuval, cihaz rafı, İnceleme paneli), tablet (araç şeridi,
  dokunmatik panel) ve telefon (Kur / Bağla / Ölç kipleri, alt çubuk ve tek alt sayfa; yatayda yan
  panel). Yazı tipi IBM Plex Sans ve Mono (projeyle birlikte gelir, OFL).
- **İlk açılış ve yardım:** hoş geldin penceresi, 4 adımlı kısa tur, Yardım penceresi (klavye
  kısayolları, fare ve dokunma, simgeler ve renkler, laboratuvar ipuçları).
- **Simülasyon:** Oynat / Duraklat / Durdur, ×10⁻⁶ … ×1 hız (MHz'lik sinyaller için), çalışırken
  değer değiştirme ve anahtara tıklama. Kondansatör ve eklem yükleri ikinci dereceden (yamuk
  kuralı) ve yerel kesme hatası denetimli, uyarlanır zaman adımıyla çözülür; kare dalga kenarları
  adımın tam üstüne denk gelir.
- **Eğitsel görünüm:** akım noktaları (geleneksel akım ya da elektron akışı), gerilime göre kablo
  rengi (klasik ya da renk körlüğüne uygun ölçek), düğüm gerilimi etiketleri, LED parlaklığı ve
  yanması, kondansatör dolma çubuğu, ölçü aleti ekranları, İnceleme panelinde canlı V/I/P ve Ohm
  yasası notu, hata ve uyarı rozetleri, toprak isteğe bağlı (toprak yokken sıfır noktasında
  "0 V" işareti), toprak noktaları arasında kesikli "toprak hattı" (üstünde akım noktaları) ve
  akım bu hattan dönünce mesaj, toprak tuzağı uyarısı, yanan LED için önerilen ön direnç, veri
  sayfası sınırları (LED ve 1N4001'in ters gerilimi, direncin güç sınırı ve ısınması, elektrolitik
  kondansatörün ters gerilimi).
- **Manyetik alan:** Ayarlar'da "Manyetik alanı göster" açıkken kabloların çevresinde ⊙/⊗ (sağ el
  kuralı, yoğunluk akımla artar), bobin ve röle sargısında alan çizgileri ve N/S kutupları,
  transformatörün çekirdeğinde akı okları.
- **Klavye ve erişilebilirlik:** "Tuvale atla" bağlantısı, tuvalde oklarla parçadan parçaya geçiş,
  kısayollar, görünür odak, ekran okuyucu için parça listesi ve seyreltilmiş canlı duyurular.
- **Osiloskop:** iki kanal (A, B) ortak uca göre; DC/AC/GND kuplaj, A ve B, ADD (A + B; INV ile
  A − B) ve X-Y kipi, B'yi ters çevirme (INV), gerçek giriş (1 MΩ ‖ 25 pF) ya da ideal giriş,
  volt/bölme, zaman/bölme (0,1 µs … 1 s), kanal konumu, otomatik tetikleme, "Oto" ayar (hızı da
  ayarlar); ekranın altında tepe-tepe, etkin değer ve frekans.
- **Örnekler:** üst çubuktaki "Örnekler" penceresinde 16 grupta 51 hazır devre: temel devreler,
  laboratuvar cihazları (köprüde toprak tuzağı), elektromanyetizma (transformatör, röle, DC motor),
  ayarlı parçalar ve sensörler (potansiyometre, LDR, NTC, akkor lamba), ses ve koruma (hoparlör,
  buzzer, sigorta), entegreler (işlemsel yükselteç, 555), Elektronik Laboratuvarı föyünün dokuz deneyi
  (diyot karakteristikleri, doğrultucular, kenetleyici ve katlayıcı, kırpıcılar, FET
  karakteristikleri, JFET/BJT/MOSFET yükselteçleri, transistörün anahtar olarak kullanılması) ve
  baraj su seviyesi uyarısı projesi. Her birinin yanında devrenin ne işe yaradığı (dayandığı fizik
  yasası ve simülasyonda görülen sayılarla) ve günlük hayatta nerede kullanıldığı anlatılır.
- **Baraj sayfası:** <https://yigitkasap.github.io/devre-simulatoru/baraj/>: transistörlerle su
  seviyesi uyarısı (su yükseldikçe yeşil → sarı → kırmızı), derste projeksiyonla kullanılacak düzen:
  numaralı problar ve ışık kulesi, canlı Durum tablosu (prob → transistör → LED), seviye bantlı şema,
  tek kumanda (Su akışı, Kuru / Seviye 1–3), Soru, klavye ve sunum kumandası; çubuk gösterge
  (3 transistör) ya da tek ışık (5 transistör).
- **Kaydetme ve paylaşma:** tarayıcıya otomatik kayıt, JSON dışa/içe aktarma, paylaşım bağlantısı.

## Kurulum ve komutlar

Node.js 22.12 ya da üstü gerekir.

```bash
npm install        # bağımlılıkları kur
npm run dev        # geliştirme sunucusu: http://localhost:4321/devre-simulatoru/
npm test           # testler (Vitest): çözücü, birimler, model, örnekler, ngspice karşılaştırması
npm run test:spice # yalnızca ngspice ile çapraz doğrulama (tests/spice; aşağıya bak)
npm run build      # tür denetimi (astro check) + statik derleme → dist/
npm run preview    # derlenmiş siteyi yerelde aç: http://localhost:4321/devre-simulatoru/
npm run ios-kontrol  # iOS/dokunmatik kontrol listesi (dev sunucusu açıkken; aşağıya bak)
npm run arduino:derle  # Arduino örnek kodlarını derle (src/arduino/sketches → *.gen.ts; aşağıya bak)
npm run tarama:performans:motor  # performans taraması (Node): örnek başına hesap süresi
npm run tarama:performans:site -- <adres>  # performans ve hata taraması (tarayıcı) + rapor
```

Adresteki `/devre-simulatoru/`, GitHub Pages için ayarlanan `base` değeridir (aşağıya bak).

**ngspice (yalnızca testler):** `npm run test:spice` aynı devreleri bizim çözücümüzle ve ngspice
ile çözüp karşılaştırır. ngspice, `npm install` ile gelen `eecircuit-engine` geliştirme
bağımlılığıdır (ngspice'ın WebAssembly derlemesi, MIT; sürüm 1.8.0'a sabit): ayrıca bir şey
kurmak gerekmez, siteye girmez. Paket kurulu değilse karşılaştırmalar atlanır (`describe.skip`)
ve nedeni test çıktısında yazar; öbür testler etkilenmez. `SPICE_RAPOR=dosya.txt npm run
test:spice` her karşılaştırmayı dosyaya yazar.

## Yayın

### GitHub Pages (şu anki yayın)

Site, `main` dalına her push'ta [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) ile
derlenip yayımlanır. İş akışı Astro'nun resmî GitHub Pages rehberindekidir: `withastro/action`
bağımlılıkları `package-lock.json`'dan kurar (`npm ci`), `npm run build` çalıştırır (tür denetimi
dahil) ve `dist/`'i GitHub Pages'e yükler. Depo ayarlarında **Settings → Pages → Source: GitHub
Actions** seçilidir. Yayının durumu deponun **Actions** sekmesinden izlenir; iş akışı elle de
(**Run workflow**) çalıştırılabilir.

Adres `https://<kullanıcı>.github.io/<depo>/` biçiminde olduğu için `astro.config.mjs` içinde
`site: 'https://yigitkasap.github.io'` ve `base: '/devre-simulatoru'` ayarlıdır. Depo adı değişirse
`base` da değişmelidir.

### Hostinger ya da başka bir statik hosting

Site tamamen statiktir; PHP, veritabanı ya da Node.js sunucusu gerekmez. Bir alan adının **kök
dizinine** yüklemek için önce `astro.config.mjs` içindeki `base` satırını sil ve `site` değerini
alan adınla değiştir (ör. `site: 'https://alanadi.com'`). Bir **alt klasöre** (ör.
`alanadi.com/devre/`) yüklemek için `base: '/devre'` yaz ve `dist` içeriğini `public_html/devre/`
altına çıkart. Sayfadaki tüm yollar ve paylaşım bağlantıları `base`'e göre kurulur.

1. **Derle:** `npm run build`. Sonuç `dist/` klasöründedir: `index.html`, `favicon.svg` ve
   `_astro/` (JavaScript ve CSS dosyaları).
2. **Paketle:** `dist` klasörünün **içindekileri** (klasörün kendisini değil) zip'le. PowerShell'de:

   ```powershell
   Compress-Archive -Path dist\* -DestinationPath devre-simulatoru.zip -Force
   ```

3. **hPanel → Web Siteleri → Yönet → Dosyalar → Dosya Yöneticisi** ile `public_html` klasörünü aç.
   Hostinger'ın yeni sitelerde koyduğu `default.php` dosyası varsa sil.
4. Zip dosyasını `public_html` içine yükle, sağ tıklayıp **Çıkart (Extract)** de ve zip'i sil.
   `index.html` doğrudan `public_html` altında olmalı (`public_html/dist/index.html` değil).
5. Alan adını tarayıcıda aç. SSL kapalıysa **hPanel → Güvenlik → SSL** bölümünden aç; paylaşım
   bağlantısını panoya kopyalama düğmesi tarayıcıda yalnızca HTTPS'te çalışır.
6. **Güncelleme:** Adımları tekrarla. Eski `_astro/` dosyaları zararsızdır ama yer kaplamasın diye
   yüklemeden önce `public_html` içindeki eski `index.html`, `favicon.svg` ve `_astro/` silinebilir.

## Kullanım

Tam liste uygulamada **Yardım** penceresinde (`?`).

| İşlem | Masaüstü |
|---|---|
| Parça ekle | Kütüphaneden sürükleyip bırak ya da seçip tuvale tıkla (Shift + tıkla: art arda); klavyede listede oklar, Enter: tuvalin ortasına |
| Kablo çek | Bir parçanın ucuna tıkla, ara tıklamalar köşe olur, bir uca ya da kabloya tıklayarak bitir; çift tık: boşta bitir |
| Kablo aracı | W (boş noktadan ya da bir kablonun üzerinden başlatmak için) |
| Döndür / ters çevir | R: 90° döndürür, kablolar uçları izler · F: yönlü parçanın uçlarını yer değiştirir |
| Sil | Delete / Backspace |
| Geri al / yinele | Ctrl+Z / Ctrl+Y (ya da Ctrl+Shift+Z); örnek, yeni devre, içe aktarma ve silme bildirimlerinde Geri al düğmesi |
| Özellikler | Parçayı seç: sağdaki İncele sekmesi; çift tık ya da Enter: ilk değer alanı |
| Tuvalde gezinme | "Tuvale atla" (ilk Tab), oklar: en yakın parça, Shift + ok: kaydır, Esc: panelden tuvale dön |
| Görünüm | Tekerlek ya da + / −, Shift+1: sığdır, Boşluk + sürükle ya da orta tuş: kaydır |
| Tam ekran | Üst çubukta yakınlığın yanındaki düğme: tarayıcı tam ekranı, yalnızca devre şeması; sol ve sağ panel çubuğun iki ucundaki düğmelerle açılır; Esc ya da aynı düğme: çık |
| Simülasyon | Oynat / Duraklat / Durdur (P: oynat/duraklat); çalışırken anahtara tıklayınca açılır/kapanır |
| Panel | Alt+1 … 3: İncele, Örnek, Mesajlar |
| Örnekler | Üst çubuktaki "Örnekler" düğmesi |

| Telefon | |
|---|---|
| Kur kipi | Alttaki **Parça** ile ekle (seçili parçanın boş ucuna "zincirle ekle"); parçaya dokun: seç, alt çubuk Değer / Döndür / Çevir / Sil olur; parçayı 150 ms basılı tutup sürükle: taşı; basılı tut: menü ve büyüteç |
| Bağla kipi | **Bağla** ya da bir uca dokun; uçlar 44 pt etiketli hedeflere dönüşür; iki uca dokun: kablo; kablonun ortası: T bağlantısı; Bitti ya da boşluğa çift dokunuş: çık |
| Ölç kipi | Oynat'tan sonra yapı kilitli: dokun: ölçümler alttaki sayfada, sürükle: kaydır, anahtara dokun: aç/kapat, −/+ ile değer canlı değişir; Cihazlar: osiloskop, üreteç, güç kaynağı |
| Kalabalık yer | "Burada N öğe var" seçicisi ve büyüteç |
| Tablet | Soldaki şeritte Parça (tuvalin üstünde kart) ve Bağla; tuvalde telefonla aynı kipler; cihazlar İnceleme panelinin Cihazlar sekmesinde |

## Dosya biçimi ve paylaşım bağlantısı

Dışa aktarılan JSON (sürüm 1). Koordinatlar ızgara birimindedir (1 birim = 10 piksel);
noktalar `[x, y]` dizisidir. Değerler SI temel birimlerindedir (Ω, V, F).

```json
{
  "version": 1,
  "parts": [
    { "id": "p1", "type": "battery", "label": "B1", "x": 0, "y": 0, "rotation": 90,
      "props": { "voltage": 9, "internalResistance": 1 } },
    { "id": "p2", "type": "resistor", "label": "R1", "x": 8, "y": -8, "rotation": 0,
      "props": { "resistance": 1000 } }
  ],
  "wires": [{ "id": "w1", "points": [[0, -4], [0, -8], [4, -8]] }]
}
```

Paylaşım bağlantısı bu JSON'un `lz-string` ile sıkıştırılmış halini adresin `#d=` kısmına yazar.
`#` sonrası tarayıcıdan sunucuya gönderilmez; devre yalnızca bağlantının kendisindedir. Bağlantı
açılınca devre yüklenir ve adresten `#d=` kaldırılır (yenileyince kullanıcının kendi devresi
otomatik kayıttan gelir).

## Mimari

```
src/
  config.ts          site adı ve açıklaması (tek yer)
  sim/               saf TypeScript çözüm motoru (React'ten bağımsız)
    netlist.ts       çözücünün girdisi: bileşenler, pinlerin ağları, kablo bağlantıları
    compile.ts       union-find ile düğüm numaralama, iç düğümler, akım bilinmeyenleri
    topology.ts      toprak, boşta uç, direnç içermeyen döngü, kopuk parça, paralel ampermetre
    mna.ts           MNA sistemi (A·x = z) ve stamp yardımcıları
    lu.ts            kısmi pivotlamalı yoğun LU ayrıştırması
    engine.ts        zaman adımı, Newton-Raphson, LU önbelleği, LED yanması, kısa devre
    units.ts         SI önekli değer ayrıştırma ve Türkçe sayı biçimi
    devices/         her bileşenin stamp ve durum kodu ayrı dosyada
  model/             şema belgesi (React'ten bağımsız)
    types.ts         belge, parça, kablo (sürüm 1)
    catalog.ts       parça kataloğu: pinler, kapladığı alan, özellik alanları
    connectivity.ts  geometriden netlist'e: pin, köşe, T bağlantısı
    flow.ts          kablo parçalarındaki akım (animasyon için)
    docOps.ts        ekleme, taşıma (kablo esnetme), döndürme, silme
    serialize.ts     JSON biçimi ve doğrulaması
    share.ts         paylaşım bağlantısı (lz-string)
  editor/            React arayüzü
    Simulator.tsx    kök bileşen: durum, yükleme, düzenler (masaüstü, tablet, telefon)
    Canvas.tsx       SVG tuval; fare, klavye ve dokunma (Kur / Bağla / Ölç) etkileşimleri
    useSimulation.ts simülasyon döngüsü (requestAnimationFrame)
    useLayout.ts     düzen seçimi (kırılma noktaları, yatay telefon, tablet)
    TopBar, Library, SimBar, HintStrip, Inspector (+ InspectTab, ExampleTab, MessagesTab)
                     masaüstü kabuğu ve İnceleme paneli
    DeviceRack, ScopeFace, InstrumentFaces, RackControls   cihaz rafı ve ön paneller
    Phone*.tsx, BottomSheet.tsx, phoneTools.ts             telefon: üst şerit, alt çubuk, alt sayfa,
                     cihazlar, dosya/⋯ sayfaları, zincirle ekleme ve kablo yolu
    TabletChrome.tsx tablet araç şeridi, alt çubuk, parça kartı
    HelpDialog.tsx, Welcome.tsx   Yardım, hoş geldin ve kısa tur
    messages.ts      Mesajlar: tanılamalar, toprak tuzağı, önerilen ön direnç
    readouts.ts      canlı ölçüm satırları ve ölçü aleti ekranı metinleri
  assets/fonts/      IBM Plex Sans ve Mono (woff2; lisans public/fonts/OFL.txt)
  examples/          hazır örneklerin JSON dosyaları
  i18n/tr.ts         arayüzdeki tüm metinler (Türkçe); i18n/ek.ts: R1’in, R2’nin gibi ekler
  layouts/, pages/   Astro sayfaları; simülatör tek bir React adası: <Simulator client:only="react" />
tests/               Vitest testleri
```

**Veri akışı:** Editör belgeyi (`model/types.ts`) değiştirir → `connectivity.ts` belgeden netlist
üretir → `sim/` netlist'i derler ve çözer → `useSimulation.ts` her animasyon karesinde motoru
ilerletip gerilimleri, akımları ve durumları tuvale aktarır. Arayüz motoru yalnızca
[`src/sim/index.ts`](../src/sim/index.ts) üzerinden kullanır. Çözücü metin üretmez; hata ve uyarıları
kod + sayısal parametre olarak döndürür, Türkçe metinler `tr.ts`'tedir.

**Yeni bileşen eklemek** (ör. transistör, op-amp, AC kaynak):
1. `sim/netlist.ts` → `DeviceType` birleşimine türü ekle.
2. `sim/devices/` altına `Device` sınıfını (stamp fonksiyonları başında denklem yorumuyla) ve
   `DeviceModel`'i yaz; `sim/devices/index.ts` tablosuna ekle. Doğrusal olmayan bileşenler
   `stampNonlinear` + `updateIterate`, zamana bağlı olanlar `stampStep` + `accept` kullanır.
3. `model/catalog.ts` → pinler, alan, varsayılan değerler, özellik alanları; yönlü bir parçaysa
   `polarized: true` (Ters çevir komutu yalnızca bunlarda çalışır).
4. `editor/symbols.tsx` → sembol çizimi; `i18n/tr.ts` → ad, açıklama, alan adları.
5. `tests/` altına sonucu bilinen bir devreyle test ekle.

İçerik sayfaları (birimler, dönüşümler, formüller) `src/pages/` altına `BaseLayout` kullanan
`.astro` ya da `.md` sayfaları olarak eklenebilir; simülatörden bağımsızdırlar.

## Testler

`npm test` 600 test çalıştırır: görev tanımının 8. bölümündeki tüm devreler (gerilim bölücü,
voltmetre ve ampermetre etkisi, LED karakteristiği ve yanması, diyot, RC dolma, kısa devre,
topoloji, birim ayrıştırma), sayısal sağlamlık, şema modeli, kablo akımları, V/I/P metinleri,
AC kaynak (dalga biçimleri, doğrultmaç, kare dalgalı RC), ölçü aletlerinin DC/AC kipi,
osiloskop kaydı ve ekranı (tetikleme, X-Y, ölçümler, Oto ayar), zener ve transistörlerin el
hesabıyla bilinen çalışma noktaları (`tests/transistor.test.ts`), föy parça modelleri (1N4001,
BC107, BF245A, IRF510: veri sayfası noktaları, ters toparlanma, frekansla kazanç düşmesi;
`tests/models.test.ts`), su haznesi (ıslak/kuru prob, doldurma ve boşaltma; `tests/tank.test.ts`), laboratuvar cihazları
(50 Ω çıkış, offset, simetri, TTL, CV/CC, 1 MΩ giriş, AC kuplaj, toprak tuzağı ve ADD ile doğru
ölçüm; `tests/instruments.test.ts`), bütün hazır örneklerin
metinlerindeki sayılar (`tests/examples.test.ts`, `tests/examples-lab.test.ts`), örnek şemalarının
kalitesi (`tests/examples-sema.test.ts`: dik kablolar, gövdeden geçmeyen kablolar, ayrık parçalar,
tek toprak sembolü, akımın kablodan dönmesi, kesişme sınırı), paylaşım bağlantısı, mesajlar
(toprak tuzağı, ön direnç önerisi), renk ölçekleri ve telefon yardımcıları (ekler, zincirle ekleme,
kablo yolu; `tests/phone.test.ts`), toprak isteğe bağlı (`tests/toprak.test.ts`), açık devrede tam 0
akım (`tests/acik-devre.test.ts`), toprak hattı (`tests/toprak-hatti.test.ts`) ve zaman adımı
doğruluğu (`tests/zaman-adimi.test.ts`: küçük τ, RC süzgeçte genlik ve faz, kondansatörde faz,
kare dalga kenarları), gerçek dünya sınırları (`tests/sinirlar.test.ts`: her uyarı için "çıkar"
ve "çıkmaz"), bobin (`tests/bobin.test.ts`: RL dolma, enerji, reaktans, faz, LC salınımı, seri RLC
rezonansı, açılan anahtar ve serbest geçiş diyodu, iki örnek), transformatör (`tests/transformator.test.ts`), röle (`tests/role.test.ts`), DC motor (`tests/motor.test.ts`), sensörler ve lamba (`tests/sensorler.test.ts`), ses ve sigorta (`tests/ses.test.ts`), işlemsel yükselteç (`tests/opamp.test.ts`), 555 (`tests/timer555.test.ts`), manyetik alan gösterimi (`tests/manyetik.test.ts`) ve ngspice ile çapraz doğrulama
(`tests/spice/`: DC, geçici durum — RL ve LC dahil — ve AC). Arayüz kontrol listesi ayrıca `npm run ios-kontrol` ile çalışır
(aşağıya bak).

**Fizik denetimi** (`tests/fizik-denetimi.test.ts`): 71 kontrol, her biri analitik olarak hesaplanan
değerle karşılaştırılır: Ohm, iç direnç, seri/paralel, KCL ve KVL (dengesiz köprü), enerji korunumu
(Tellegen), süperpozisyon, Thévenin/Norton, en büyük güç aktarımı, ölçü aleti yüklemesi, açık/kapalı
devre ve toprak, RC dolma/boşalma ve enerji, seri/paralel kondansatör, yük paylaşımı, AC etkin değer,
güç, reaktans ve faz, RC süzgeç, doğrultucu, diyot/LED/zener/BJT/MOSFET çalışma noktaları, güç
kaynağının akım sınırı ve osiloskop toprak döngüsü. `FIZIK_RAPOR=dosya.txt npx vitest run
tests/fizik-denetimi.test.ts` her kontrolün beklenen ve bulunan değerini dosyaya yazar.

## Kararlar

Görev tanımında açık bırakılan, sonradan istenen ya da ortamdan kaynaklanan kararlar.

### Araçlar ve sürümler

- **Astro 6.4.8 (7 değil).** Geliştirme bilgisayarında Windows *Smart App Control* açık ve
  Astro 7'nin derleyicisinin yerel modülünü (`@astrojs/compiler-binding-*.node`) engelliyor.
  Astro 6 derleyicisi WebAssembly olduğu için engellenmiyor. Smart App Control kapalı bir
  ortamda Astro 7'ye geçmek, `astro` ve `@astrojs/react` sürümlerini yükseltmekten ibaret.
- **Rollup'ın WebAssembly sürümü.** Aynı nedenle `package.json` içindeki `overrides` ile
  `rollup`, resmî `@rollup/wasm-node` paketine yönlendirildi. Ayrıca `esbuild` ve `sharp`
  güvenlik düzeltmesi içeren sürümlere, `vite` ise tek sürüme (7.x) sabitlendi.
- `npm audit`, Astro 6 için hâlâ uyarı gösteriyor: bunlar sunucu tarafı (SSR) çalışma,
  görünüm geçişleri (view transitions) ve görsel optimizasyonu ile ilgili. Bu site statik,
  kullanıcı içeriği işlemiyor ve bu özellikleri kullanmıyor; uyarılar burada tetiklenmez.
- **TypeScript 6.** `@astrojs/check`, TypeScript 7'yi henüz desteklemiyor.
- **Ek kütüphane:** yalnızca `lz-string` (paylaşım bağlantısı). Simgeler projeye özel çizildi.

### Çözücü

- **Pil:** İç direnç > 0 ise ideal kaynak + seri direnç (bir iç düğüm). Yapının değer
  değişikliklerinde sabit kalması için iç düğüm ve akım satırı her zaman ayrılır; iç direnç 0
  ise iç düğüm yalnızca gmin ile toprağa bağlı kalır.
- **İdeal pilde kısa devre eşiği:** Görevdeki kural (akım > V / (2·Riç)) iç direnç 0 iken
  tanımsız. Bu durumda dış yük 0,1 Ω'un altına düşerse kısa devre uyarısı verilir.
- **Ampermetre:** İdeal/gerçek geçişinde yapı değişmesin diye akım satırı her zaman ayrılır;
  gerçek ampermetrede bu satır kullanılmaz (A[k][k] = 1, z[k] = 0).
- **Diyot:** 1 mA'de 0,60 V ve 20 mA'de 0,70 V ⇒ N ≈ 1,29, Is ≈ 1,6·10⁻¹¹ A.
- **LED parametreleri** (Is, 20 mA'de veri sayfası ileri gerilimini verecek şekilde hesaplanır):

  | Renk    | Vf (20 mA) | Mutlak en büyük | N   | Rs   | Is (hesaplanan) |
  |---------|-----------:|----------------:|----:|-----:|----------------:|
  | Kırmızı | 1,85 V     | 30 mA           | 2,6 | 2 Ω  | ≈ 4·10⁻¹⁴ A     |
  | Yeşil   | 2,2 V      | 25 mA           | 3,0 | 3 Ω  | ≈ 2·10⁻¹⁴ A     |
  | Mavi    | 3,3 V      | 30 mA           | 4,4 | 5 Ω  | ≈ 1·10⁻¹⁴ A     |

- **LED parlaklığı:** (I / 20 mA)^(1/2,2), en fazla 1.
- **LED yanması (2026-11-09'a kadar anlıktı):** akım mutlak en büyük değeri (30 mA) bir adımda bile aşarsa
  LED yanıyordu. Artık kademeli: aşağıda "Teşhis ve metinler", 4. madde. Yanan LED'in o adımı yine LED açık
  devre olarak yeniden çözülür.
- **Newton-Raphson gerilim sınırlaması:** Görevdeki formül (Vold > 0 iken) aynen uygulanır.
  Vold ≤ 0 iken Vnew = N·VT·ln(Vnew/(N·VT)) kullanılır; ters kutuplanmış bir eklemin
  0,3 V'luk adımlarla tırmanmasını önler. Yakınsama için düğüm gerilimlerine ek olarak eklem
  akımının doğrusal tahmine yakınlığı da kontrol edilir.
- **DC yedeği:** Kondansatörsüz devrede zaman adımı küçültülemeyeceği için NR yakınsamazsa
  kaynak adımlama (%10, %20 … %100) denenir.
- **Zaman ilerletme:** Adım uyarlanır (ayrıntı aşağıda, "Fizik 4"). Kare süresine sığmayan
  adım bir sonraki kareye aktarılır; simülasyon zamanı kaymaz. Testlerdeki `runUntil` son adımı
  istenen ana tam denk getirir.
- **Toprak isteğe bağlı:** ayrıntı aşağıda, "Fizik 1". Toprak varken toprağa bağlı olmayan devre
  parçaları kendi sıfır noktasını alır; Mesajlar'da bilgi olarak gösterilir.
- **Değer girişi:** Görevdeki önekler dışında `K` (kilo) ve `4k7` yazımı da kabul edilir.
  Rakamlar arasındaki boşluk hata sayılır ("1 2").

### Fizik denetimi ve düzeltmeler (2026-10)

Çözücü 71 kontrolle denetlendi (commit 3d9bc92; `tests/fizik-denetimi.test.ts`). 62 kontrol doğru
çıktı; 9 kontrol eksik gösterdi ve testte `it.fails` ile işaretlendi: toprak zorunluluğu (Aşama 1),
açık devrede gmin kaçak akımı (Aşama 2), iki toprak sembolü üzerinden görünmez kapanma (Aşama 3),
küçük zaman sabitinde ve RC süzgeçte zaman adımı hatası (Aşama 4), LED ters gerilimi, direnç gücü ve
kutuplu kondansatör sınırları (Aşama 5). Hepsi düzeldi ve normal teste çevrildi: 71 kontrolün 71'i
geçiyor. Aşamaların kararları aşağıda.

**Fizik 1: toprak isteğe bağlı, her ada için otomatik sıfır noktası.**

- *Gerekçe:* Fizikte gerilim iki nokta arasındaki farktır; toprak yalnızca sıfır noktasının
  seçimidir. Pille çalışan bir devre gerçekte toprağa bağlı değildir ve yine de çalışır. Eskiden
  toprak sembolü yoksa `no-ground` hatası verilip simülasyon başlatılmıyordu; bu hata kaldırıldı.
- *Ada:* kablolarla ve bileşenlerin içinden birbirine bağlanan pinler (`couplingPins`). Yalnızca
  matrise kesinlikle hiçbir şey eklemeyen bağlantılar adaları ayırır: açık anahtar, ideal voltmetre,
  osiloskobun ideal girişi ya da GND kuplajı, DC güç kaynağının birbirinden yalıtılmış iki çıkışı.
  Ötekiler (kondansatör, su haznesi dahil) iki yanını aynı ada sayar.
- *Sıfır noktası seçimi* (`compile.ts`, `chooseReferences`): toprağa (toprak sembolü ya da topraklı
  cihaz) bağlı olmayan her ada için önce adadaki bir kaynağın − ucu (pil, AC kaynak, DC güç
  kaynağının çıkışı, topraksız fonksiyon üretecinin COM'u), yoksa adanın ilk pini. Sıra bileşen ve
  pin sırasıdır; devre değişmedikçe aynı nokta seçilir. Seçilen pin derlemede toprak ağına katılır
  (tam 0 V; sayısal olarak iyi koşullu).
- *Neden adalar arasında akım yolu oluşmaz:* her ada çözücünün referansına tek bir noktadan bağlanır;
  bu bağlantılar ağaç biçimindedir, döngü yoktur. Bir adaya yalnızca bir noktadan girilebildiği için
  o noktadan geçen net akım 0'dır (KCL). Bu yüzden adayı fazla geniş tutmak güvenlidir, bir iletken
  yolu iki referansa bölmek değildir. Testte iki ada arasındaki akım ölçülür (`tests/toprak.test.ts`).
- *Uyarılar:* toprak varken toprağa bağlı olmayan ada artık "gerilimler anlamsız" uyarısı değil,
  bilgidir: "Bu devre parçası toprağa bağlı değil; gerilimler kendi sıfır noktasına göre
  gösteriliyor." Hiçbir şeye bağlı olmayan toprak sembolü (`ground-unconnected`) hata değil
  uyarıdır. Tanılamalara `info` önem düzeyi eklendi (tuvalde rozet almaz, sayaçlara girmez).
- *Arayüz:* otomatik seçilen sıfır noktasında, toprak sembolüyle karışmasın diye mavi bir "0 V"
  etiketi ve pinde halka (yalnızca kaynak içeren ve en az iki parçalı adalarda; tek başına duran
  parçada, ör. güç kaynağının kullanılmayan ikinci çıkışında, işaret kalabalık yapar). Etiket ekran ölçüsündedir (yakınlaştırmayla küçülmez); dokunmatikte hedefi
  44 px. Dokununca ya da tıklayınca kısa açıklama açılır. Eski "devrede toprak yok" afişi ve tek
  tıkla toprak ekleme kaldırıldı.

**Fizik 2: açık devrede akım tam sıfır.**

- *Sorun:* her düğümden toprağa 1 TΩ (gmin = 1e-12 S) ekleniyordu; bu, açık devreyi toprak üzerinden
  kapatıyordu. Kablosu eksik devrede ampermetre 3,56·10⁻¹¹ A ("35,6 pA") gösteriyordu; KCL ve enerji
  korunumu artıkları 10⁻⁹ mertebesindeydi.
- *gmin yalnızca gerekli yerde* (`engine.ts`, `floatingNodes`): her bileşen hangi düğümlerini iletken
  bir yolla bağladığını söyler (`conductiveGroups`). Direnç, kapalı anahtar, gerilim kaynakları,
  gerçek ölçü aletleri, ideal ampermetre, diyot/LED/zener eklemleri ve transistörler (eklemlerdeki
  paralel gmin sayesinde), geçici çözümde (h > 0) kondansatör iletken yol sayılır; açık anahtar,
  ideal voltmetre, osiloskobun ideal girişi, yanmış LED, MOSFET'in yalıtılmış kapısı (doğru akımda)
  ve iç direnci 0 olan pilin kullanılmayan iç düğümü sayılmaz. Su haznesinin probları, seviye
  yapıyı değiştirmeden değiştiği için iletken sayılmaz (fazladan gmin zararsızdır). Referansa (toprak
  ya da otomatik sıfır noktası) iletken yolu olmayan her düğüm grubuna gmin **tek bir düğümden**
  eklenir: matris tekil olmaz, ve tek noktadan bağlı bir gruptan net akım geçemeyeceği için gmin hiçbir
  yerde kaçak oluşturmaz. Eklemlerin içindeki gmin (Newton-Raphson yakınsaması için) değişmedi.
- *Köprü kenarları tam 0* (`findZeroPins`): iletken çizgide (düğümler ve bileşenler; çok uçlu
  bileşen sanal bir düğüme yıldız) köprü olan bir kenar kesilince çizge ikiye ayrılır; iki yan
  arasında başka yol olmadığından köprüden geçen net akım KCL gereği 0'dır. Bu uçların akımı
  (ölçüm, uç akımları, kablo animasyonu, ampermetre okuması) çözümün yuvarlama artığı (≈ 10⁻¹⁵ A)
  yerine tam 0 verilir. Köprüler Tarjan'ın algoritmasıyla, her derlemede ve zaman adımı değişince
  bulunur (O(düğüm + kenar)). Burada "iletebilecek" her yol sayılır (su haznesinin probları dahil):
  bir yolu eksik saymak gerçek bir akımı sıfırlardı.
- *Doğru akım çözümünde bir Newton adımı daha:* Newton-Raphson'un yakınsama ölçütü düğüm gerilimine
  göredir (|ΔV| < 1e-3·|V| + 1 µV, SPICE'taki RELTOL/VNTOL); bu, transistörlü devrede 10⁻⁸
  mertebesinde bir KCL artığı bırakıyordu. Doğru akım çözümü devre değişince bir kez yapıldığı için
  yakınsamadan sonra bir yineleme daha yapılır (maliyeti yok); artık 10⁻¹⁵'e iner.
- *Sonuç (Ek A):* kablosu eksik devre 2,66·10⁻¹¹ A → 0; açık devrede ampermetre 3,56·10⁻¹¹ A → 0
  (ekranda "0,000 A"); köprüde KCL artığı 4,7·10⁻⁹ → 2,7·10⁻¹⁶, enerji korunumu 3,7·10⁻⁹ →
  2,1·10⁻¹⁶; BJT devresinde KCL 8,5·10⁻⁸ → 2,3·10⁻¹⁵. Föy, baraj ve transistörlü örneklerde yakınsama
  sorunu çıkmadı (bütün testler geçiyor).

**Fizik 3: görünür toprak hattı ve toprak üzerinden dönen akım.**

- *Karar:* toprak sembolleri ve topraklı cihazların (osiloskop, fonksiyon üreteci) COM uçları
  birbirine bağlı sayılmaya devam eder (Proteus ve SPICE gibi); gerçekte de binanın toprak hattıyla
  bağlıdırlar. Eksik olan bu bağlantının görünmemesiydi.
- *Toprak noktası:* toprak sembolü ya da topraklı COM içeren kablo adası (aynı kabloya bağlı iki
  toprak sembolü tek noktadır). Her noktadan toprak hattına geçen akım, o adadaki bileşen uçlarının
  akımlarından KCL ile bulunur (`engine.ts`, `groundLineCurrents`); `flow.ts` aynı akımı kablo
  adalarındaki dengesizlikten bulur ve canlandırır. Osiloskobun kendi giriş akımı (1 MΩ ‖ 25 pF,
  birkaç µA) sayılmaz: cihazın ölçüm akımıdır; sayılsaydı doğru bağlanmış her topraklı prob mesaj
  verirdi.
- *Çizim ve yol seçimi:* iki ya da daha fazla toprak noktası varsa her kablo adasından bir temsilci
  (toprak sembolünün ortası ya da COM ucu) seçilir ve temsilciler **en kısa kapsayan ağaçla** (Prim,
  düz uzaklık) birleştirilir: n nokta için n − 1 çizgi, en az mürekkep; şema kalabalıklaşmaz. Her
  parça kesikli ve aşağı doğru hafifçe sarkan bir eğridir (sarkma uzunluğun %15'i, 1–3 ızgara
  birimi). Kablolar hep dik açılı olduğu için eğri kabloyla karışmaz ve aynı hizadaki bir kablonun
  üstüne binmez (düz çizgi toprak tuzağı örneğinde kablonun üstüne biniyordu). Renk toprak yeşili,
  1,5 px (vurguda 2,2 px), parçaların altında; "toprak hattı" etiketi en uzun parçanın ortasında,
  eğrinin hemen dışında, bir kez (telefonda uzaklaştırınca gizlenir). Hattaki akım kablolardaki
  gibi akım noktalarıyla canlandırılır. Tek toprak noktası varsa ne çizgi ne mesaj var (KCL gereği
  hattan akım geçmez). Eski "şebeke toprağı (cihazlarda)" çizgisinin (COM uçlarından devrenin altına
  inen) yerini aldı.
- *Mesaj ve eşik:* bir noktadan hatta geçen akım 1 µA'i, en büyük kaynak akımının %1'ini ve
  osiloskop girişlerinden geçen akımın iki katını aşarsa: "Akım toprak hattı üzerinden dönüyor: G1
  ile G2 binanın toprak hattıyla birbirine bağlıdır. Şemada aralarında kablo olmasa da toprak
  hattından … geçiyor." Topraklı cihazda cihazın adı kullanılır ("OSC1 osiloskobunun COM ucu").
  1 µA, föy devrelerindeki anlamlı akımların (en küçüğü µA'ler mertebesindeki baz akımları)
  altında, sayısal artıkların (10⁻¹⁵ A) çok üstündedir; %1 oranı büyük akımlı devrelerde önemsiz
  sızıntıları ayıklar. AC devrede tepe değer bir periyot boyunca tutulur (sıfır geçişinde mesaj
  yanıp sönmez). Mesaja tıklayınca ilgili toprak noktaları ve toprak hattı vurgulanır.
- *Önem düzeyi (görev tanımından ayrılan yer):* tanım bu durumda "uyarı" istiyor; ama föyün
  yükselteç, kırpıcı ve anahtar devreleri ortak toprağı ayrı toprak sembolleriyle çizer (ders
  kitaplarındaki gibi) ve devre akımı (0,56–10,6 mA) bu sembollerin arasından döner. Hepsinde uyarı
  çıkması gereksiz olurdu. Bu yüzden yalnızca toprak sembolleri arasında dönen akım **bilgi**dir
  (Mesajlar'da görünür, toprak hattı çizilir; rozet, sayaç ve kendiliğinden sekme değişimi yok).
  Topraklı bir cihazın COM ucu (toprak sembolü olmadan) akım taşıyorsa **uyarı**dır: gerçek toprak
  döngüsü (Ek A F'de R2 kısa devre olur). Toprak tuzağı mesajı varsa aynı durumu çözümüyle anlattığı
  için toprak hattı mesajı ayrıca gösterilmez.
- *Örneklerde:* toprak tuzağında uyarı (toprak tuzağı mesajı). Örnek şemaları 2026-10-17'de
  yeniden çizildi (bkz. "Örnekler"): her devrede tek toprak sembolü var ve dönüş akımı kablodan
  döner, bu yüzden öteki örneklerde toprak hattı da mesaj da yok (önceden ayrı toprak sembolleriyle
  çizilen föy ve baraj devrelerinde 0,56–10,6 mA "bilgi" olarak toprak hattından dönüyordu). Bilgi sorun olmadığı için Mesajlar sekmesinin rozeti ve ipucu şeridi
  yalnızca hata ve uyarıları sayar.

**Fizik 4: zaman adımı doğruluğu (yamuk kuralı, LTE denetimli uyarlanır adım).**

- *Sorun:* geri Euler (birinci dereceden) ve sabit adım (50 µs ya da AC periyodunun 1/50'si).
  τ = 10 µs'lik RC'de v(τ) 0 V çıkıyordu (ilk adım τ'yu atlıyordu), v(5τ) 8,33 V; RC süzgeçte
  |H| 0,6861 (beklenen 0,7071), kondansatörde faz 89,55°.
- *Yöntem: yamuk (trapez) kuralı.* SPICE'ın varsayılanı; Gear-2'ye (BDF2) göre hata katsayısı
  küçük (h³/12 ile 2h³/9) ve kayıpsızdır: LC devresinde enerjiyi korur. Gear-2 periyotta 40 adımda
  (10 mH, 10 µF ve 50 µs adım) enerjinin %1,1'ini sayısal olarak söndürür; bobin aşamasındaki %1
  koşulunu tutmazdı. Yamuk kuralının bilinen kusuru, süreksizlikten sonra sönmeyen salınımdır
  (sert bir kipte çarpan −1'e yaklaşır). Bu yüzden ilk adım ve her süreksizlikten (kare dalga ve
  TTL kenarı, üçgenin köşesi, anahtar ya da değer değişimi, LED'in yanması, Newton-Raphson'un
  yakınsamaması) sonraki adım geri Euler'dir; geri Euler sert kipleri bir adımda söndürür.
  Kondansatör: i(n+1) = 2C/h·(v(n+1) − v(n)) − i(n); eklem yükleri aynı biçimde
  (`ChargeState`). Osiloskobun 25 pF'lık giriş kapasitesi ölçü aletinin kendi yüküdür; sert
  (50 Ω'luk üreteçte τ ≈ 1 ns) olduğu için geri Euler ile çözülür ve hata denetimine girmez.
- *Yerel kesme hatası (LTE):* durum değişkenleri kondansatör gerilimleri ve yük modeli olan
  eklemlerin gerilimleridir (bobin akımı da girecek); bunlar süreksizlikte de süreklidir, kaynak
  düğümleri gibi sıçrayan büyüklükler hata ölçüsüne girmez. Tahmin öngörücü-düzeltici
  (Milne) yöntemiyle: son kabul edilmiş p + 1 noktadan geçen polinom yeni ana uzatılır (yamukta
  p = 2) ve çözümle farkı LTE'ye çevrilir: LTE ≈ |x − x_öngörücü|·C_d/(C_d + C_ö) (eşit adımda
  yamukta 1/13, geri Euler'de 1/3). Tolerans SPICE'tadır: |LTE| ≤ TRTOL·(RELTOL·|x| + VNTOL),
  RELTOL = 10⁻³, VNTOL = 1 µV, TRTOL = 7. Oran 1'i aşarsa adım reddedilir ve
  0,9·oran^(−1/(p+1)) kadar küçülür (en az yarıya, en fazla onda bire); kabul edilen adımdan sonra
  aynı formülle büyür (en fazla 2 kat, en büyük adıma kadar). En küçük adım 1 ns, en büyük adım
  50 µs (ya da AC periyodunun 1/50'si) aynı kaldı. Geçmiş olmayan başlangıçta (simülasyonun ilk
  adımı, devre değişince) ilk adım en büyük adımın on binde biridir (5 ns; Fizik 7'de 50 ns'den
  indirildi) ve her adımda iki katına çıkar; hata denetimi üç nokta birikince başlar, o zamana
  kadar adımlar geri Euler'dir.
- *Kırılma noktaları:* kaynaklar bir sonraki süreksizliği verir (`nextBreakpoint`): kare dalganın
  iki kenarı, üçgenin köşeleri, simetri %50 değilse bükülmüş sinüsün kırıkları ve fonksiyon
  üretecinin TTL kenarları (yalnızca TTL ucu bir yere bağlıysa). Adım tam kenara denk getirilir;
  o adımda kaynak kenarın hemen öncesindeki değerle çözülür (sol limit), kenar bir sonraki geri
  Euler adımının başında olur. Kenardan sonra öngörücü eski eğilimi taşıdığından hata büyük
  çıkar ve adım hızlı geçiş çözülene kadar küçülür; yavaş devrede (τ ≫ adım) küçülmez.
- *TRTOL seçimi:* TRTOL = 1 ile doğruluk biraz daha iyi (küçük τ'da %0,12) ama kırpıcılarda adım
  sayısı 3,6 katına çıkıyordu; TRTOL = 7 ile hedefler rahatça tutuyor: τ = 10 µs'de v(τ) 6,3427 V
  (%0,34), v(5τ) %0,13; RC süzgeçte |H| %0,001 (kilitlemeli ölçüm; AC voltmetre 0,7066, %0,07), faz −44,999°; kondansatörde faz 90,000°; üreteçle
  kare dalgada (τ = 10,5 µs) v(τ) salınımın %0,12'si kadar sapıyor. Ek A'nın C ve D bölümleri
  geçmeye devam ediyor.
- *Hız (önce → sonra; Node, 60 Hz karelerle 1 s simülasyon; simülasyon saniyesi başına adım ve
  süre):* RC dolma 20 000 → 20 000 adım, 11 → 23 ms; kare dalgalı RC 20 000 → 20 002, 14 → 40 ms;
  toprak tuzağı 50 000 → 49 999, 179 → 222 ms; 1N4001 X-Y 50 000 → 69 041, 115 → 255 ms; zener
  50 000 → 49 999, 124 → 139 ms; LED 50 000 → 49 999, 95 → 125 ms; yarım dalga 20 000 → 20 156,
  49 → 77 ms; köprü 20 000 → 20 301, 61 → 95 ms; negatif kenetleyici 50 000 → 71 944, 102 → 283 ms;
  pozitif kenetleyici 50 000 → 72 673, 103 → 271 ms; katlayıcı 50 000 → 51 007, 160 → 216 ms;
  paralel kırpıcı 50 000 → 76 666, 247 → 544 ms; çift kırpıcı 50 000 → 99 715, 320 → 847 ms;
  JFET yükselteç 50 000 → 50 000, 319 → 422 ms; BJT yükselteç 50 000 → 50 000, 327 → 380 ms;
  MOSFET yükselteç 50 000 → 50 000, 318 → 388 ms; BJT anahtar 20 000 → 20 154, 61 → 138 ms;
  emetörde LED 20 000 → 20 047, 54 → 117 ms; baraj çubuk 20 000 → 20 000, 106 → 139 ms; baraj tek
  ışık 20 000 → 20 000, 139 → 184 ms. Adımlar diyotların iletime girip çıktığı anlarda toplanır
  (1N4001'in ters toparlanması µs ölçeğindedir; periyotta dört olay, olay başına 25–70 deneme).
  Tarayıcıda (Edge, ×1 hız) ölçüm sırasında bütün föy ve baraj örnekleri önce ve sonra gerçek
  zamanı tutuyordu (4 s'de simülasyon/gerçek zaman oranı 0,999–1,002), gecikme uyarısı yoktu.
- *Sonradan yapılan eşleştirilmiş ölçüm (Aşama 7'den sonra, makine daha yüklüyken; önce = Aşama 3
  sürümü, sonra = son sürüm, aynı oturumda):* çift yönlü kırpıcı Node'da 382 → 1636 ms/sim-s, paralel
  kırpıcı 305 → 983 ms/sim-s, BJT yükselteç 594 → 826 ms/sim-s. Tarayıcıda aynı yükte canlı site
  (eski çözücü) çift yönlü kırpıcıda 85 fps ve gerçek zamanda; yeni çözücü 14 fps ve gerçek zamanın
  %79'unda kalıyor ("gerçek zamana yetişemiyor" uyarısı çıkıyor). Öteki bütün örnekler gerçek zamanı
  tutuyor (paralel kırpıcı 45 fps). Neden: iki 1N4001'in ters toparlanması (τ_T = 5,76 µs) SPICE
  toleranslarında her diyot geçişinde 25–70 deneme istiyor (periyotta dört geçiş); adım sayısı 2,
  Newton-Raphson yinelemesi ≈ 1,5 kat. Yamuk adımında Newton-Raphson'u son iki çözümden doğrusal
  öngörüyle başlatmak yinelemeyi %17–25 azalttı (JFET yükselteçte süre %10 kısaldı); büyüme
  güvenlik çarpanını değiştirmek kazandırmadı. Görev tanımı gereği bu durum raporlandı.
- *Sonra hızlandırma (kullanıcı onayıyla):* CPU profilinde zamanın ≈ %10'u statik matrisin önbellek
  anahtarını her denemede metin olarak kurmaya gidiyordu; anahtar sayısal karşılaştırmaya çevrildi
  (LU önbelleği hazırlık sıra numarasıyla). Yakınsamayan her Newton yinelemesinde yalnızca hata
  mesajı için kurulan dizi, döngü bitince bir kez kuruluyor; adım bağlamı nesnesi yayma (spread)
  olmadan oluşturuluyor. Adım sayıları ve sonuçlar aynı; Node'da çift yönlü kırpıcı 1080 → 709,
  paralel kırpıcı 579 → 406, BJT yükselteç 366 → 258 ms/sim-s. Tarayıcıda (aynı yükte) çift yönlü
  kırpıcı gerçek zamanı tutuyor (0,999; 83 fps, eski çözücü 85 fps), paralel kırpıcı 180 fps. Kalan
  sürenin büyüğü yoğun LU ayrıştırması ve model hesapları (üstel, akım sınırlayıcının tanh'ı).
- *Testler:* `tests/zaman-adimi.test.ts` (küçük τ, RC süzgeçte genlik ve faz, kondansatörde faz,
  kare dalga kenarları, salınımsızlık, kullanılmayan TTL); adım sayısını sabit 50 µs'ye bağlayan
  iki eski test "en az 2000, en fazla 2015" (başlangıçtaki ≈ 14 küçük adım) olarak güncellendi;
  fizik denetiminde örnekleme aralığı olarak çözücünün adımı yerine `maxTimeStep` kullanılıyor.

**Fizik 5: ters gerilim, güç ve kutup sınırları.**

Sınır aşılınca yalnızca uyarı verilir (Mesajlar sekmesi, parça vurgusu ve rozeti); bozulmanın ne
zaman ve nasıl olacağına dair veri sayfalarında dayanak olmadığı için yanma ya da bozulma
modellenmez. AC devrede ters gerilimin bir periyotluk tepesine, direnç gücünün bir periyotluk
ortalamasına bakılır (ısınma ortalama güçle olur; uyarı yarım periyotta yanıp sönmez). Değerler
[`src/sim/ratings.ts`](../src/sim/ratings.ts) içinde, kaynaklarıyla:

| Sınır | Değer | Kaynak |
|---|---|---|
| LED ters gerilimi | 5 V (bütün renkler) | Kingbright 5 mm (T-1 3/4) LED'ler, L-53 serisi veri sayfası ve katalog: "Absolute Maximum Ratings — Reverse Voltage V_R = 5 V" |
| 1N4001 ters gerilimi | V_RRM = 50 V | Vishay General Semiconductor 1N4001–1N4007 veri sayfası (1N4004: 400 V) |
| Elektrolitik kondansatör ters gerilimi | 1 V | Nippon Chemi-Con, "Guidelines for Using Aluminum Electrolytic Capacitors": "Generally, an intermittent reverse voltage of 1 volt DC is allowed." Nichicon hiç ters gerilim uygulanmamasını, Cornell Dubilier en fazla 1,5 V'u söyler; en sıkı sayısal sınır seçildi. |
| Direnç güç sınırı | varsayılan 1/4 W; seçenekler 1/8, 1/4, 1/2, 1, 2, 5 W | Föy ve README dirençlerin güç sınıfını vermiyor; öğrenci laboratuvarlarında en yaygın 1/4 W karbon film dirençler varsayıldı (görev tanımının önerisi). |

- *LED:* uyarı metni "LED ters yönde X V görüyor; gerçek bir LED en fazla 5 V'a dayanır ve
  bozulabilir." (görev tanımındaki gibi). *1N4001:* benzer metin, V_RRM ile. Genel (basit) diyot
  modelinin bir veri sayfası yok: sınırı da yok. Zenerin ters yönü normal çalışmasıdır.
- *Direnç:* `powerRating` özelliği (İnceleme panelinde "Güç sınırı"). Sınır aşılınca direnç
  tuvalde ısınıyormuş gibi çizilir: sınırda turuncu, iki katında ve ötesinde kırmızı, çevresinde
  hafif kızıllık. Eski kayıtlı devreler varsayılanı (1/4 W) kullanır.
- *Kondansatör:* `kind` özelliği ("Tür"): elektrolitik (kutuplu, sembolde + işareti) ya da
  seramik/film (kutupsuz, + işaretsiz). Yeni yerleştirilen kondansatör elektrolitiktir (varsayılan
  100 µF; gerçekte bu değer elektrolitiktir). Türü kayıtlı olmayan eski devreler kutupsuz sayılır:
  eskiden ters gerilim uyarısı yoktu, eski devreler yeni uyarı vermesin (sembolden + işareti
  kalkar, davranış aynı). Kondansatör artık "ters çevrilebilir" bir parçadır (F; elektrolitikte
  + ucunu çevirmek için).
- *Örnekler:* kutbu hiç terslenmeyen kondansatörler elektrolitik (RC dolma, kare dalgalı RC,
  yarım dalga filtreleri 1/22/470 µF, negatif kenetleyici, BJT yükseltecin 10 µF kuplajı,
  katlayıcının C2'si, baraj devrelerinin 10 µF'ları). Pozitif kenetleyicinin kondansatörü
  çizimde ters duruyordu (hep −4,25…0 V): çevrildi ve elektrolitik oldu (+ ucu yüksek gerilim
  tarafında; gerilim artık +). Gerilimi sıfır çevresinde salınan ya da 1 V'tan fazla terslenen
  kondansatörler kutupsuz: JFET yükseltecin 1 µF kuplajı, katlayıcının C1'i (başlangıçta −1,3 V).
  "Ampermetrenin etkisi"ndeki 100 Ω'luk direnç 12 V'ta 1,44 W harcar: 2 W'lık yapıldı (açıklamada
  da yazar). Testte bütün örnekler (anahtarlı durumlar ve dolu hazne dahil) sınır uyarısı vermez.
- *Testler:* `tests/sinirlar.test.ts` (14): her uyarı için "çıkar" ve "çıkmaz", AC'de uyarının her
  karede durması, AC'de ortalama güç (10 V tepe, 220 Ω: ortalama 0,227 W, tepe 0,45 W, uyarı yok),
  eski kayıtların varsayılanları, örnekler. Bir eski test ("dış yük iç dirençten büyükse uyarı
  yok") artık yalnızca kısa devre uyarısının olmadığını denetliyor: o devrede 10 Ω'a 6,7 W düşer ve
  güç uyarısı fiziksel olarak doğrudur.

**Fizik 6: ngspice ile çapraz doğrulama (yalnızca testlerde).**

- *Çalıştırma yolu:* geliştirme bilgisayarında ngspice komut satırı sürümü kurulu değildi
  (`where ngspice` boş; Program Files'ta yok). İkinci yol olarak ngspice'ın WebAssembly derlemesi
  `eecircuit-engine` 1.8.0 Node'da (Vitest içinde) çalıştırılır; tek örnek başlatılır (≈ 0,3 s),
  devreler sırayla çözülür. Bu derleme netlist'te ASCII olmayan bir karakter görünce takılıyor:
  metin ngspice'a ASCII'ye çevrilerek verilir (yalnızca başlık satırlarında Türkçe harf vardı).
- *Dönüştürücü* (`tests/spice/netlist.ts`): `Netlist` → SPICE. Parametreler modelimizden aynen
  alınır: diyotta IS, N (1N4001'de CJO, VJ, M, TT, FC = 0,5 de); LED, seri dirençli diyot (IS, N,
  RS); zener, bizdeki yapıyla aynı (1 Ω + ileri diyot + ters "kırılma" diyodu); BJT, Gummel-Poon
  (eski modellerde IS, BF, BR, VAF: Early'li Ebers-Moll taşıma modelimizin aynı denklemleri; BC107'de
  kartın tamamı: ISE, NE, ISC, NC, IKF, IKR, VAR, NF, NR); MOSFET, LEVEL 1 (KP = 2β, VTO, LAMBDA, W = L, gövde source'ta). Sıcaklık 300 K
  (TEMP = TNOM = 26,85 °C; ngspice'ın varsayılanı 27 °C, VT'de %0,05 fark yaratırdı). ngspice'ın
  kendi toleransı karşılaştırmayı bozmasın diye `.op`'ta RELTOL = 10⁻⁶, `.tran`'da 10⁻⁵ ve küçük
  en büyük adım kullanılır.
- *Sonuçlar* (en büyük fark; sınır DC %0,1, geçici ve AC %1):

  | Devre | Karşılaştırılan | ngspice | Bizim | Fark |
  |---|---|---|---|---|
  | Wheatstone köprüsü | V(B), V(C), I(R5) | 6,580645 V; 5,935484 V; 129,0323 µA | aynı | %0,0000 |
  | Süperpozisyon | V(m) | 6,818182 V | 6,818182 V | %0,0000 |
  | Diyot 1N4001 (5 V, 1 kΩ) | V_D, I | 0,5577133 V; 4,442287 mA | 0,5577134 V; 4,442287 mA | %0,0000 |
  | Diyot genel | V_D, I | 0,6490825 V; 4,350918 mA | 0,6490827 V; 4,350917 mA | %0,0000 |
  | LED kırmızı / sarı / yeşil / mavi (9 V, 470 Ω) | V_LED | 1,822411 / 2,064875 / 2,159019 / 3,206578 V | 1,822412 / 2,064876 / 2,159020 / 3,206579 V | %0,0000 |
  | Zener 5,1 V (12 V, 330 Ω) | V_Z | 5,106436 V | 5,106438 V | %0,0000 |
  | BJT aktif (R_B = 430 kΩ) | V_B, V_C, I_C | 0,6672881 V; 4,866789 V; 4,133211 mA | 0,6672883 V; 4,866789 V; 4,133211 mA | %0,0000 |
  | BJT doyum (R_B = 10 kΩ) | V_B, V_CE(sat) | 0,7035564 V; 25,26656 mV | 0,7035566 V; 25,26657 mV | %0,0000 |
  | MOSFET IRF510 doyum / omik | V_D | 8,326879 V / 41,95908 mV | aynı | %0,0000 |
  | RC τ = 0,1 s | v_C (25 nokta, 0,5 s) | t = 40 ms: 3,296799 V | 3,296800 V | %0,0000 |
  | RC τ = 10 µs | v_C (60 nokta, 60 µs) | t = 12 µs: 6,988058 V | 6,990686 V | %0,026 |
  | Yük paylaşımı (100 µF 10 V, 10 Ω, 100 µF) | v_C1, v_C2 (5 ms) | t = 0,5 ms: 6,839398 / 3,160602 V | 6,838003 / 3,161997 V | %0,028 |
  | Yarım dalga (50 Hz, 10 V, 1N4001, 1 kΩ) | 160 nokta; tepe; ortalama | tepe 9,403207 V; ortalama 2,907909 V | 9,403207 V; 2,907900 V | %0,007 |
  | RC süzgeç, f_c = 1 kHz | \|H\|, faz | 0,7071178; −44,99911° | 0,7071105; −44,99918° | %0,001 |

  Geçici durumda fark, dalganın ölçeğine (en büyük |değer|) oranlanır: sıfırdan geçen dalgada
  noktasal oran anlamsızdır. Hiçbir karşılaştırma toleransı aşmadı; analitik hakemliğe gerek
  kalmadı (RC'de ikisi de e^(−t/τ)'ya %0,03 içinde). AC'de bizim değerimiz zaman uzayında, oturmuş
  dalga üzerinde kilitlemeli ölçümle bulunur (bizde ayrı bir küçük sinyal analizi yok).
- *Eklenen bağımlılık:* `eecircuit-engine` 1.8.0 (`devDependencies`, sürüm sabit; 2026-09-05'te
  yayımlandı; bağımlılığı yok). `npm audit`'in bildirdiği kritik açık bu paketle ilgili değil,
  Astro 6.4.8'in kendisinde (düzeltmesi Astro 7'ye geçiş istiyor; bu aşamanın kapsamı dışında).

**Fizik 7: bobin, Faraday ve Lenz yasaları.**

- *Parça:* "Bobin" (pasif parçalar, etiket öneki L). Özellikler: endüktans (varsayılan 10 mH) ve
  sargı direnci (varsayılan 12 Ω). Varsayılanlar gerçek bir bobinden: **Bourns RLB1314-103KL**
  radyal bobin, 10 mH ±%10, DC direnci en fazla 12 Ω, I_dc 100 mA, öz rezonans frekansı (SRF)
  0,53 MHz (üretici veri sayfası değerleri; Farnell ve RS listeleri). 10 V / 100 Ω'luk RL devresinin
  100 mA'i bu bobinin akım sınırıdır.
- *Model* ([`inductor.ts`](../src/sim/devices/inductor.ts)): uç 0 ── R_dc ── L ── uç 1, MNA'da akım
  bilinmeyeniyle (dal satırı v_L − R_eş·i = sağ taraf). Yamukta R_eş = 2L/h, sağ taraf
  −R_eş·i(n) − v(n); geri Euler'de R_eş = L/h; doğru akımda kısa devre. Aşama 4'ün integrasyonu
  ve LTE denetimi (bobin akımı bir durum değişkenidir, akım toleransıyla). Sembol dört sarım
  (yarım daire), çizgi kalınlığı öbür sembollerle aynı. İnceleme panelinde endüktans, akım, uç
  gerilimi ve ½LI²; not, akımın arttığını ya da azaldığını L'nin kendi geriliminin işaretinden
  söyler.
- *Lenz yasası ve açılan anahtar (görev tanımından ayrılan yer):* tanım örnek olarak açık anahtara
  kaçak direnci ve kapasite koymayı öneriyor; ama bu, Fizik 2'deki "açık devrede akım tam 0"
  kuralını bozardı (açık anahtarlı devrede ampermetre 0 göstermezdi). Bunun yerine gerçek
  bobinin kendi **sargı kapasitesi** modellenir: C_p = 1/((2π·SRF)²·L) ≈ 9,0 pF (RLB1314-103KL'nin
  SRF'sinden; her endüktans için aynı alınır), uçlar arasında. Anahtar açılınca bobin akımı
  C_p'ye akar; gerilim enerji korunumuyla ≈ I·√(L/C_p)'ye çıkar (89 mA'de ≈ 3 kV; gerçekte bu
  gerilimde kontaklar arasında ark oluşur, ark modellenmez) ve SRF'de salınarak söner. Sonlu,
  NaN yok; açık anahtardan akım yine tam 0. C_p parazit ve serttir (100 Ω'da τ ≈ 1 ns): yamuk
  kuralı onda sönmeyen bir akım salınımı bırakıyordu, bu yüzden geri Euler ile çözülür
  (osiloskobun 25 pF'ı gibi); geri Euler'in sönümü ilk tepeyi ≈ %10 düşürür (2,70 kV; ideal
  2,98 kV) ve salınımı birkaç periyotta söndürür (gerçek bobinin SRF'deki çekirdek kayıplarına
  benzer). Anahtar açılınca başlayan hızlı salınımı baştan izleyebilmek için başlangıç adımı en
  büyük adımın on binde birine (5 ns) indirildi ve hata denetimi devreye girene kadar (geçmişte
  üç nokta) geri Euler kullanılır (yamuk kuralı denetimsiz başlangıç adımlarında diyot ekleminde
  ≈ %8'lik bir aşma yapıyordu).
- *Uyarı:* "Bobin akımı aniden kesildi: yüksek gerilim sıçraması (Lenz yasası)…". Bobin, devre
  değiştiği anda (ör. anahtar açıldı) akım taşıyorduysa kurulur ve o andan sonraki en büyük uç
  gerilimini tutar; bu, devredeki kaynakların ve kondansatörlerin başlangıç gerilimlerinin iki
  katını (en az 20 V) aşarsa uyarı çıkar ve devre yeniden değişene kadar kalır. Böylece seri
  RLC rezonansındaki yüksek gerilim ya da LC salınımı uyarı vermez. Serbest geçiş diyodu bağlıysa
  akım diyottan dolaşır, sıçrama bir diyot gerilimiyle (≈ −0,6 V) sınırlanır, uyarı çıkmaz.
- *Testler* (`tests/bobin.test.ts`, analitik değerlerle): RL dolma (10 V, 100 Ω, 10 mH) i(τ) =
  63,2 mA, i(5τ) %1 içinde; kararlı durumda ½LI² = 50 µJ; 50 Hz'te X_L = 3,1416 Ω ve etkin akım
  %1 içinde; bobinde gerilim akımdan 90° önde (1° içinde); LC (10 µF 10 V'ta, 10 mH ideal)
  periyot 1,987 ms (%0,5), tepe akım 0,316 A (%1), enerji bir periyotta en fazla %1 kayıp (yamuk
  kuralı enerjiyi korur); seri RLC'de akım f₀ = 503,3 Hz'te V/R ve komşu frekanslarda küçük;
  açılan anahtar: sıçrama sonlu, ideal değerin %85–100'ü, NaN yok, uyarı var; serbest geçiş
  diyoduyla tepe 1 V'un altında, uyarı yok; iki örneğin cevap metnindeki sayılar. ngspice
  karşılaştırmasına RL dolma (%0,007) ve LC salınımı (iki periyotta %0,36: yamuk kuralının
  50 µs'lik adımdaki küçük faz kayması) eklendi.
- *Örnekler:* "RL devresi" (10 V, anahtar, 100 Ω / 1 W, ideal ampermetre, 10 mH bobin, bobine
  voltmetre; τ = L/(R + R_L) ≈ 89 µs, son akım ≈ 89 mA) ve "Bobin ve serbest geçiş diyotu" (aynı
  devre, bobine ters paralel 1N4001).

### Yeni parçalar 1: transformatör (2026-10-17)

Kullanıcı simülatöre dört grup parça eklenmesini istedi (elektromanyetizma, ayarlı parçalar ve
sensörler, ses ve koruma, entegreler); sekiz aşama, her biri ayrı commit. Bu 1. aşama.

- *Parça:* "Transformatör" (pasif parçalar, etiket öneki T). Dört uç: birincil • ve birincil
  (solda), ikincil • ve ikincil (sağda); noktalı uçlar aynı anda aynı işaretli gerilimdedir.
  Özellikler: sarım oranı N₁ / N₂, birincil endüktansı L₁, kuplaj k (en fazla 0,999: k = 1'de
  endüktans matrisi tekil), birincil ve ikincil sargı dirençleri. Sembol: iki sargı (dört sarım),
  ortada demir çekirdek (iki çizgi), polarite noktaları.
- *Model* ([`transformer.ts`](../src/sim/devices/transformer.ts)): iki sargı, her biri "sargı direnci
  + endüktans", MNA'da iki akım bilinmeyeniyle; v_L₁ = L₁·di₁/dt + M·di₂/dt, v_L₂ = M·di₁/dt +
  L₂·di₂/dt, M = k·√(L₁L₂), L₂ = L₁ / n². Yamuk kuralı ve LTE denetimi bobindeki gibi (dal
  satırlarına −cs·[[L₁, M], [M, L₂]]). Doğru akımda sargılar kısa devredir, ikincilde gerilim
  yoktur. Sargı kapasiteleri (C₁ = 100 pF, C₂ = C₁·n²; birincilin öz rezonansı ≈ 3 kHz, küçük
  şebeke transformatörlerindeki kHz mertebesi; veri sayfasında yok) akımı kesilen sargının
  gerilimini sonlu tutar ve geri Euler ile çözülür. Akımı aniden kesilince bobindeki Lenz uyarısı
  transformatöre de verilir (kendi metniyle). Çekirdek kaybı ve doyma modellenmez.
- *Varsayılanlar gerçek bir parçadan:* **RS PRO 504-464** (3 VA, 230 V → 12 + 12 V, baskı devre
  tipi; RS veri sayfası). Birincil sargı direnci 1167 Ω, ilk ikincil sargısı 14,8 Ω. Birincil
  endüktansı veri sayfasının kayıplarından: tam yükte bakır kaybı 1,05 W, ikincillerin payı
  (2 × 125 mA, 14,8 + 17,3 Ω) 0,50 W, birincilin akımı ≈ 21,7 mA; yükün yansıyan akımı (15,6 mA)
  çıkınca mıknatıslanma akımı ≈ 15 mA (veri sayfasının en büyük değeri 30 mA), L₁ = 230 V /
  (2π·50 Hz·15,1 mA) ≈ 48,5 H. Sarım oranı 16: yüksüz ≈ 14,2 V, sargı başına tam yükte (125 mA)
  ≈ 11,8 V, düzenleme ≈ %20 (veri sayfası: tipik < %22). Kuplaj 0,99 (küçük EI
  transformatörlerinde kaçak endüktans ≈ %1).
- *Galvanik yalıtım:* İki sargı ayrı iletken gruplar ve ayrı adalardır (`couplingPins`). Topraksız
  ikincil devre kendi sıfır noktasını alır (Mesajlar'da bilgi). Önce dört uç tek ada sayılıyordu:
  topraksız köprü doğrultmaçta dört diyot birden kesime girince ikincil tarafın ortak gerilimini
  yalnızca GMIN belirliyordu ve Newton-Raphson yakınsamıyordu. Örnek testleri artık yalnızca hata
  ve uyarıları "sorun" sayar (bilgi olabilir).
- *Testler* (`tests/transformator.test.ts`, 9 test): yüksüz ve 96 Ω yükte akım, gerilim ve faz
  fazör (karmaşık sayı) çözümüyle %0,5 ve 1° içinde; enerji korunumu (giriş gücü = yük gücü +
  sargı kayıpları, %0,5); neredeyse ideal transformatörde V₂ / V₁ = N₂ / N₁ (2, 10 ve 0,5 ile
  yükseltme); doğru akımda Faraday: anahtar kapanınca ∫ε dt = M·ΔI₁ (%1), kararlı durumda ikincilde
  gerilim yok; galvanik yalıtım (iki taraf arasındaki 100 V'luk farktan ortalama akım geçmez);
  üç örneğin metnindeki sayılar. ngspice karşılaştırmasına transformatör eklendi (iki bobin ve K
  bağlaşımı; açılıştan itibaren iki periyot, en büyük fark %0,0003).
- *Örnekler* (yeni grup "Elektromanyetizma"): "Transformatör: şebekeden 12 V" (230 V, 96 Ω yük,
  AC kipte ölçü aletleri; 11,8 V, 123 mA, birincilde 16,4 mA, verim ≈ %73), "Adaptör:
  transformatör, köprü ve filtre" (470 µF, 470 Ω: 15,8 V DC, 0,47 V dalgalanma, yüksüz 19,1 V),
  "Transformatörde doğru akım (Faraday)" (12 V ve anahtar; kapanışta ikincilde ≈ 0,74 V'tan
  τ = L₁/R₁ ≈ 42 ms ile sönen darbe, açılışta ≈ −270 V ve Lenz uyarısı).

### Yeni parçalar 2: röle (2026-10-17)

- *Parça:* "Röle" (anahtarlar, etiket öneki K). Beş uç: solda sargının iki ucu, sağda kontak:
  NK (normalde kapalı) ve NA (normalde açık) üstte, ortak uç C altta. Bu sıra, sargı ve kontak
  devrelerinin (kendini tutma, transistörlü sürücü) kablo kesişmeden çizilebilmesi için seçildi.
  Özellikler: sargı direnci, sargı endüktansı (palet açıkken), çekme ve bırakma gerilimi. Sembol:
  IEC röle sargısı (dikdörtgen, palet çekiliyken hafifçe dolu), kesikli çizgiyle bağlı değiştirme
  kontağı; dil bırakılmışken NK'ya, çekiliyken NA'ya değer. Kullanılmayan NA ya da NK boşta
  kalabilir (uyarı yok).
- *Model* ([`relay.ts`](../src/sim/devices/relay.ts)): sargı bobindeki gibi (R + L, sargı kapasitesi
  100 pF), kontak C ile kapalı uç arasında 30 mΩ. Sargının akımı |i| çekme akımına (V_ç / R)
  ulaşınca palet çekilir, bırakma akımının (V_b / R) altına inince bırakılır (kuvvet akımın
  karesiyle orantılı: yön önemsiz). Palet çekilince hava aralığı kapanır, endüktans 1,15 H'den
  2,29 H'e çıkar; palet anında hareket eder ve akı bağı λ = L·i korunur: çekme anında akım yarıya
  düşer (gerçek rölelerdeki "akım çukuru"), bırakmada iki katına çıkar. Bu yüzden bırakma akımı
  çekme akımının en fazla 0,45 katı olabilir (yoksa palet aynı anda geri çekilirdi). Dal satırının
  sağ tarafı akı bağıyla yazılır (yamukta v_L − cs·L·i = −cs·λ(n) − v_L(n)). Paletin hareket süresi
  ve kontak sıçraması modellenmez. Akımı aniden kesilen sargıya bobindeki Lenz uyarısı (kendi
  metniyle) verilir; uyarı devre değişmeden de (transistör kesince) çıkar.
- *Eşik olayları (motor):* `Device.switching`, `eventFraction` ve `switchState`. Bir adımın
  çözümünde eşik aşılıyorsa (son kabul edilen adımdan doğrusal aradeğerle) adım, geçişin en fazla
  10 ns sonrasına kısaltılır (`EVENT_RESOLUTION`); geçiş adımın sonuna gelince bileşenin durumu
  değişir ve adım yeni durumla yeniden çözülür (LED'in yanması gibi), sonraki adım geri Euler'dir.
  Geçişten önceki çözüm de hata (LTE) denetiminden geçer: yoksa akımı kesilen sargının salınımı
  tek bir kaba adımla geçiliyor, sıçramanın tepesi adımlamaya göre 2 kV ile 5 kV arasında
  değişiyordu. Çekme anı analitik değerle 2 µs içinde.
- *Varsayılanlar gerçek bir röleden:* **Omron G2R-1, 12 V DC** (Omron veri sayfası; Farnell
  1648376): sargı 275 Ω ±%10 (43,6 mA, 0,53 W), endüktans (referans değer) palet açıkken 1,15 H,
  çekiliyken 2,29 H; çekme gerilimi en fazla %70 (8,4 V), bırakma gerilimi en az %15 (1,8 V);
  kontak direnci en fazla 30 mΩ. Eşikler veri sayfasının garanti sınırlarıdır. Anma geriliminde
  çekme süresi τ·ln(1/0,3) ≈ 5,0 ms (veri sayfası: en fazla 15 ms), diyotsuz bırakma µs'ler
  içinde (en fazla 5 ms); serbest geçiş diyoduyla ≈ 14 ms (diyodun bırakmayı geciktirdiği bilinir).
  Güncel G2R veri sayfasında endüktans satırı yok; değerler Farnell'deki eski Omron sayfasından.
- *Testler* (`tests/role.test.ts`, 9 test): çekme anı −τ·ln(1 − 0,7) ≈ 5,035 ms (2 µs içinde);
  çekmede akının korunması (akım L₁/L₂ oranında düşer) ve ardından τ = L_ç/R ile yükselme (%0,2);
  kontak akımları (NK 50 mA, NA 100 mA) ve sargıdan yalıtım; histerezis (8,3 V'ta çekmez, 8,5 V'ta
  çeker, 1,9 V'ta tutar, 1,7 V'ta bırakır); diyotsuz açılışta µs'de bırakma ve kilovoltluk sıçrama;
  serbest geçiş diyoduyla bırakma süresi (L·di/dt = −(R·i + V_D) tahmininin %15'i içinde) ve
  bırakmada akımın sıçraması; üç örneğin metnindeki sayılar.
- *Örnekler* ("Elektromanyetizma" grubuna): "Röle: yalıtılmış bir devreyi anahtarlamak" (12 V,
  anahtar, ampermetre, serbest geçiş diyodu; kontakta ayrı 9 V'luk pil, NA'da yeşil, NK'da kırmızı
  LED; ≈ 5 ms'de çeker, akım ≈ 15 mA'e düşüp 43,6 mA'e çıkar, ≈ 14 ms'de bırakır), "Röle sürücüsü:
  transistör ve serbest geçiş diyodu" (TTL 1 Hz, 4,7 kΩ, BC107; S2 ile diyot çıkarılınca
  kollektörde ≈ 5 kV ve Lenz uyarısı), "Kendini tutma (mühürleme) devresi" (BAŞLAT S1 ile NA
  kontağı paralel, DUR S2 seri).

### Yeni parçalar 3: DC motor (2026-10-17)

- *Parça:* "DC motor" (yeni kütüphane grubu "Çıkış elemanları"; etiket öneki M). İki uç (+ solda;
  akım + uçtan girince ileri döner), yönlü (ters çevrilebilir). Özellikler: yük torku (mN·m;
  canlı değiştirilebilir), sargı direnci ve endüktansı, tork sabiti k (mN·m/A), rotor ataleti J
  (g·cm²), sürtünme torku (mN·m); birimler veri sayfalarındaki gibi. Sembol: daire içinde M
  (IEC); dairedeki nokta milin dönüşünü gerçek hızın 1/100'üyle gösterir (simülasyon zamanıyla
  ilerler, ters dönüşte ters döner). Bilgi kutusu: hız (dev/dk), zıt EMK, akım, motor torku,
  yüke verilen güç; notu duruma göre (dönüyor, durmuş, jeneratör/frenleme).
- *Model* ([`motor.ts`](../src/sim/devices/motor.ts)): elektriksel eşdeğer devre, ayrı bir mekanik
  çözücü yok. Mil denklemi J·dω/dt = k·i − T zıt EMK e = k·ω ile yazılınca (J/k²)·de/dt = i − T/k
  olur: sargının (R + L) akımı bir C_m = J/k² kapasitesini doldurur (kinetik enerji ½Jω² =
  ½C_m·e²). Sürtünme ve yük torku dönmeye karşı koyan doğrusal olmayan bir akım:
  (T/k)·tanh(ω/ω_s), ω_s = 0,1 rad/s (Newton-Raphson ile; durgun motorda yön değişimini
  yumuşatır, sürünme en fazla birkaç dev/dk). Uçlar arasında 1 nF (sargı ve fırça kapasitesi; veri
  sayfasında yok). Akımı kesilen motor boşta döner ve uçlarında zıt EMK görülür (jeneratör); kısa
  devre edilince akım ters döner ve motor frenlenir. Lenz uyarısı motora da (kendi metniyle).
- *Aşırı yük:* sargının bakır kaybı (R·I²) ısıl zaman sabitiyle (13 s, veri sayfası) ortalanır;
  sürekli çalışma sınırını (1,08 A, 2,4 W) aşınca "Motor zorlanıyor" uyarısı (`motor-overload`).
  Durmuş motorda (5,8 A) ≈ 0,5 s sonra çıkar; kalkıştaki kısa akım darbesi çıkarmaz.
- *Varsayılanlar gerçek bir motordan:* **maxon A-max 26 (110937; 12 V, 11 W, grafit fırçalı)**,
  maxon veri sayfası: R = 2,07 Ω, L = 0,227 mH, k = 13,9 mN·m/A, J = 13,6 g·cm², boşta 57 mA
  (sürtünme k·I₀ = 0,792 mN·m). Model veri sayfasını tutturuyor: boşta 8163 dev/dk (8190),
  kalkış ≈ 5,8 A (5,79 A), durma torku ≈ 79,8 mN·m (80,2), mekanik zaman sabiti 14,6 ms (14,6 ms),
  hız/tork eğimi 102 dev/dk/mN·m (103), 10 mN·m'de verim %80 (en yüksek verim %81).
- *Testler* (`tests/motor.test.ts`, 11 test): boşta hız ve akım; kalkış akımı ve τ_m'de %63,2; yük
  altında akım I₀ + T/k ve hız düşümü; enerji korunumu (pilin verdiği = bakır kaybı + sürtünme ve
  yük işi + ½Jω² + ½LI², %0,5); durma ve aşırı yük uyarısı; jeneratör olarak boşta dönme (hız
  sürtünmeyle doğrusal azalır, J·ω₀/T ≈ 1,47 s'de durur); 1 Ω'la dinamik frenleme (akım ters,
  τ = (R + 1 Ω)·J/k²); diyotsuz açılışta yüzlerce voltluk sıçrama, diyotla yok; üç örneğin
  metnindeki sayılar. ngspice karşılaştırmasına motor eklendi (R, L, C_m, uç kapasitesi ve
  sürtünme için B kaynağı; 12 V, 1 Ω seri, 5 mN·m yük, kalkıştan 60 ms: en büyük fark %0,07).
- *Örnekler* ("Elektromanyetizma" grubuna): "DC motor: kalkış akımı, zıt EMK ve yük" (12 V, S1,
  ampermetre, voltmetre; ≈ 5,6 A kalkış, boşta 57 mA ve 11,88 V zıt EMK, 10 mN·m'de 7130 dev/dk ve
  0,78 A, 100 mN·m'de durma ve uyarı), "Motor jeneratör olur: boşta dönme ve frenleme" (serbest
  geçiş diyodu, S2 ile 33 Ω fren direnci; boşta ≈ 1,5 s'de, frenle ≈ 0,5 s'de durur, akım ters
  ≈ 0,34 A), "Motorun yönü: H köprüsü" (dört anahtar; ileri/geri, dönerken yön değişince ≈ 11 A,
  aynı kolun iki anahtarı kısa devre).

### Yeni parçalar 4: manyetik alanı göster (2026-10-17)

- *Ayar:* Ayarlar → Akım → "Manyetik alanı göster" (varsayılan kapalı; tarayıcıda saklanır).
  Simülasyon çalışırken açılır; gösterimde (sol alt) ⊙ ve ⊗ açıklanır.
- *Kablolar* ([`MagneticField.tsx`](../src/editor/MagneticField.tsx)): akım taşıyan her kablo
  parçasının iki yanında (9 px) ⊙ (alan sayfadan dışarı) ve ⊗ (sayfaya doğru) işaretleri;
  B = I·dl × r̂ (sağ el kuralı): akıma bakınca solda ⊙, sağda ⊗. Saat yönünde dönen bir akım
  halkasının içi hep ⊗ olur. Büyüklük akımın logaritmasıyla (1 µA'de görünmez, 1 mA'de yarı, 1 A'de
  tam): işaretler sıklaşır (40 px'ten 18 px'e) ve koyulaşır. Alan geleneksel akımdan çizilir
  (elektron akışı seçeneğinden bağımsız). AC devrede kablo renkleri ve akım noktaları gibi karenin
  ortalamasından: gerçek zamanda 50 Hz'in alanı ortalamada sönük görünür, yavaş çekimde yön
  değiştirdiği görülür.
- *Bobinler:* bobin ve röle sargısında, sargının içinden eksen boyunca geçen ve dışarıdan dönen
  kesikli alan çizgileri, oklar ve N, S kutupları (harfler parça dönse de dik). Sembolde sargı yönü
  belirsiz olduğu için sağ el kuralına uyan sargı varsayılır: alan sargının içinde akımın girdiği
  uçtan çıktığı uca doğrudur (N, akımın çıktığı uçta). Transformatörde çekirdeğin iki yanında akı
  okları; yönü ve büyüklüğü birincile indirgenmiş mıknatıslanma akımından (i₁ + i₂ / n).
- *Testler* (`tests/manyetik.test.ts`, 3 test): sağa akan akımın üstünde ⊙, altında ⊗, akım ters
  dönünce yer değiştirir; aşağı akan akımda ⊙ sağda (−ŷ × x̂ = +ẑ); yoğunluk akımla artar.

### Yeni parçalar 5: potansiyometre, LDR, NTC, akkor lamba (2026-10-17)

- *Kaydırıcı:* sayısal özelliğin altında kaydırıcı (`NumberPropDef.slider`; [`PropSlider.tsx`](../src/editor/PropSlider.tsx)):
  potansiyometrenin konumu (%0–100), LDR'nin aydınlığı (0,1–100 000 lüks, logaritmik), NTC'nin
  sıcaklığı (−40…125 °C). Masaüstünde sürüklerken değer canlı uygulanır ve geçmişe yazılmaz
  (düzenleyicinin `preview` eylemi); bırakınca sürüklemeden önceki belge geçmişe eklenir (tek geri
  alma adımı). Telefonda bırakınca uygulanır.
- *Potansiyometre* (pasif parçalar, P; üç uç: 1. uç, sürgü, 3. uç): **Bourns PTV09A** 10 kΩ doğrusal
  (±%20, artık direnç en fazla %1, 0,05 W). R₁₂ = R_a + (R − 2R_a)·p, R₂₃ = R − R₁₂. Sembolde ok
  gövdeye konuma göre değer. Güç sınırı izin her bölümüne boyu oranında (en az %10) dağıtılır;
  aşılınca direncinki gibi uyarı (kendi metniyle).
- *LDR* (sensörler): **GL5528** (Senba GL55 veri sayfası): 10 lükste 10–20 kΩ (15 kΩ), karanlıkta
  en az 1 MΩ, γ = 0,6: R = R₁₀·(E/10 lx)^(−γ), karanlık direnciyle paralel. Tepki süresi (20/30 ms)
  modellenmez. Sembolde ışık okları aydınlıkla koyulaşır.
- *NTC termistör* (sensörler): **Vishay NTCLE100E3103** (10 kΩ, B₂₅/₈₅ = 3977 K); direnç
  üreticinin bu malzeme için verdiği R(T)/R₂₅ = exp(A + B/T + C/T² + D/T³) eğrisinden (veri sayfası
  tablosunu −40…100 °C'ta %0,2 içinde tutturur). Öz ısınma: δ = 7 mW/K, ısıl zaman sabiti 15 s.
  Isıl düğüm ortamın üstündeki ısınmadır: ortam sıcaklığı değişince termistör hemen uyar (gerçekte
  havada ≈ 15 s; simülasyonda beklememek için).
- *Akkor lamba* (çıkış elemanları, LP): 12 V 0,1 A minyatür lamba. Filaman sıcaklığı MNA'da bir iç
  düğüm (ısıl devre benzetmesi; [`thermal.ts`](../src/sim/devices/thermal.ts)): C·dT/dt + P_kayıp(T) =
  V²/R(T), elektrikle birlikte Newton-Raphson ile; NTC aynı çözümü kullanır. Veri sayfaları soğuk
  direnci ve ısıl zaman sabitini vermediği için tungstenden türetildi: ρ ∝ T^1,215 (Desai ve diğ.
  1984), anma sıcaklığı 2500 K (uzun ömürlü vakumlu lamba) → soğukken 8,9 Ω, sıcakken 120 Ω (13,5
  kat); ışınımla kayıp k·(T⁴ − T₀⁴); ısı sığası filamanın kütlesinden (anma değerlerini verecek tel:
  ≈ 16 µm, 35 mm; salım oranı 0,3, 0,15 J/(g·K)) ≈ 2,1·10⁻⁵ J/K, ısıl zaman sabiti ≈ 11 ms. Işık ∝
  (T/T_n)^8,9 (Φ ∝ V^3,4); sembolde akkor rengiyle parlar. 3695 K'de filaman erir: lamba yanar
  (açık devre, `lamp-burned`, Onar ile düzelir). LED'e özel "Onar" yerleri genelleştirildi.
- *Testler* (`tests/sensorler.test.ts`, 16 test): potansiyometrenin yüksüz ve yüklü bölücüsü, güç
  uyarısı; LDR'nin 10 lüks, γ ve karanlık direnci; NTC eğrisinin veri sayfası tablosu (−40, 0, 50,
  100 °C) ve B değeri, bölücüde ortam değişimi, öz ısınmanın zaman sabiti; lambanın anma akımı ve
  sıcaklığı, soğuk direnci, ilk an akımı (≈ 1,35 A), enerji korunumu (pil = ışınım + C·ΔT, %0,5),
  6 V'ta akım (V ∝ T^2,6), 36 V'ta kopma, 18 V'ta kopmama; dört örneğin metnindeki sayılar.
- *Örnekler* (yeni grup "Ayarlı parçalar ve sensörler"): "Potansiyometre: ayarlı gerilim bölücü"
  (9 V; sürgüde voltmetre ve 4,7 kΩ + LED; yükleme: %50'de 4,5 V yerine 3,57 V), "LDR ile gece
  lambası" (100 kΩ + LDR bölücüsü, BC107; ≈ 40 lüksün altında yanar), "NTC ile termometre" (5 V,
  10 kΩ; −20 °C'ta 0,47 V … 100 °C'ta 4,68 V), "Akkor lamba: ilk an akımı" (1 Ω ölçme direnci ve
  osiloskop; ≈ 1,21 A'den ≈ 6 ms'de 0,2 A'in altına).

### Yeni parçalar 6: hoparlör, buzzer, sigorta (2026-10-17)

- *Ses* ([`audio.ts`](../src/editor/audio.ts), npm bağımlılığı yok): WebAudio ile. Her karede
  simülasyonun ilerlediği aralığın sesi hazırlanıp ≈ 90 ms gecikmeyle çalma sırasına eklenir
  (AudioBufferSource parçaları). Hoparlörün sesi adım adım kaydedilen zar ivmesidir (ses kartının
  hızına doğrusal aradeğerle); aktif buzzerin osilatörü simülasyonda olmadığından ses 2400 Hz'lik
  ton olarak üretilir (genlik uç gerilimiyle, ≈ 3 V'un altında sessiz). Yumuşak kırpma (tanh). Ses
  yalnızca ×1 hızda ve simülasyon yetişirken çalar; ses bağlamı Oynat'a basınca açılır (tarayıcı
  kuralı). Ayarlar → "Sesi çal (hoparlör, buzzer)" (varsayılan açık).
- *Hoparlör* (çıkış elemanları, HP): **Visaton FRS 5 (8 Ω)** veri sayfası: R_dc 7,2 Ω, L 0,2 mH,
  f_s 290 Hz, Q_ms 3,19, Q_es 1,81, 5 W, 84 dB (1 W, 1 m). Thiele-Small elektriksel eşdeğeri: R_e +
  L_e ile seri, paralel C_mes = Q_es/(2πf_sR_e) ≈ 138 µF (kütle), L_ces ≈ 2,18 mH (askı), R_es =
  R_e·Q_ms/Q_es ≈ 12,7 Ω (kayıplar). Ses basıncı C_mes'in akımıyla (zarın ivmesi) orantılı; ses
  düzeyi (1 m) bundan: 1 kHz'te 1 W'ta 84 dB. Empedans rezonansta ≈ 19,9 Ω. Ortalama güç (2 s ısıl
  ortalama) anma gücünü aşınca uyarı (doğru akım da bobini ısıtır). Bilgi kutusu: gerilim, akım,
  ortalama güç, ses basıncı (1 m). Sembol: mıknatıs ve koni; çalarken üstünde ses dalgaları.
- *Aktif buzzer* (çıkış elemanları, BZ; kutuplu): **Same Sky (CUI) CMI-1295IC-0585T**: 5 V'ta
  30 mA, 4–7 V, 2400 Hz, 10 cm'de 85 dB. Elektriksel model: iç sürücünün eklemi (diyot) + seri
  direnç: ters bağlanınca akım geçmez. Ses basıncı 85 dB + 20·log(V/5 V).
- *Sigorta* (anahtarlar ve koruma, F): **Littelfuse 217, 1 A hızlı** (ürün sayfası: soğuk direnç
  0,09635 Ω, erime I²t 1,042 A²s). Telin ısınması τ·dθ/dt = (I/I_min)² − θ (θ = 1'de erir), τ =
  I²t/I_min², en küçük eritme akımı I_min = 1,8·I_n: IEC 60127-2 hızlı sigorta noktalarını tutar
  (2,75·I_n'de 0,18 s, 4·I_n'de 73 ms, 10·I_n'de 10,6 ms; 1,5·I_n'de atmaz). Erime anı motorun
  eşik olaylarıyla bulunur; atan sigorta açık devredir (`fuse-blown`, Onar ile yenisi). Sigortalı
  dirençli bir devre de zamanla çözülür (telin ısısı bir durumdur).
- *Testler* (`tests/ses.test.ts`, 9 test): hoparlörün empedansı 290 Hz ve 1 kHz'te fazör çözümüyle
  (%1, 1°), 1 W'ta ses örneklerinin ölçeği, doğru akımın ses vermemesi ve aşırı güç uyarısı;
  buzzerin 5 V'ta 30 mA ve 85 dB'i, 2,5 V'ta sessizliği, ters bağlantıda akımsızlığı; sigortanın
  atma süreleri (ısıl denklemle %3 içinde) ve 1,5 A'de atmaması, Onar; üç örneğin sayıları.
- *Örnekler* (yeni grup "Ses ve koruma"): "Hoparlör: elektrikten ses" (fonksiyon üreteci 440 Hz;
  ≈ 79 dB, rezonansta ≈ 83 dB, 100 Hz'te ≈ 57 dB), "Sıcaklık alarmı: NTC ve buzzer" (≈ 54 °C'ın
  üstünde öter), "Sigorta: kısa devrede devreyi açar" (12 V akü, 6 W lamba; kısa devrede ≈ 76 A,
  0,17 ms'de atar; lambanın ≈ 5,7 A'lik ilk an akımı attırmaz).

### Yeni parçalar 7: işlemsel yükselteç (2026-10-17)

- *Parça:* "İşlemsel yükselteç" (yeni kütüphane grubu "Entegreler"; etiket öneki U). Beş uç: eviren
  (−) giriş sol üstte, evirmeyen (+) sol altta, çıkış sağda, V+ üstte, V− altta; besleme uçları
  bağlanmalıdır. Sembol: üçgen, içinde "741"; ad sağ üst köşede (üstte V+, sağda çıkış kablosu var).
- *Değerler* **TI LM741** veri sayfasından (±15 V, tipik): A = 200 V/mV, giriş 2 MΩ, yükselme süresi
  0,3 µs → birim kazanç bant genişliği 0,35/0,3 µs ≈ 1,17 MHz (veri sayfasının formülü), eğim hızı
  0,5 V/µs, kısa devre akımı 25 mA, besleme akımı 1,7 mA, salınım 10 kΩ'da ±14 V, 2 kΩ'da ±13 V. Bu
  iki salınım noktasından raylara uzaklık H ≈ 0,73 V ve çıkış direnci ≈ 196 Ω. (TI'ın 2026'da
  yayımladığı yeni µA741 veri sayfası başka bir yongayı anlatıyor: 540 GΩ giriş, ±14,95 V salınım;
  okullardaki klasik bipolar 741 için LM741 alındı.) Giriş kayma gerilimi (1 mV) ve kutuplama akımı
  (80 nA) modellenmez.
- *Model* ([`opamp.ts`](../src/sim/devices/opamp.ts), davranışsal, tek kutuplu): kazanç düğümü y (iç
  düğüm) τ·dy/dt = A·v_d − y, τ = A/(2π·GBW) ≈ 27 ms (baskın kutup ≈ 5,8 Hz); dy/dt yumuşak olarak
  eğim hızıyla sınırlı (S·tanh(u/(S·τ))): giriş katı v_d ≈ 70 mV'ta doyar, 1 mV'luk farkla çıkış
  eğim hızıyla değil 2π·GBW·v_d ≈ 7 V/ms ile değişir (gerçek 741 gibi). y raylardan 1 V'tan fazla
  uzaklaşamaz (doyumdan çabuk çıkış). Çıkış katı: y raylar arasına (V− + H, V+ − H) yumuşakça
  kırpılır (köşe genişliği 50 mV), akım I_ks·tanh(ΔV/(R_o·I_ks)); verilen akım V+ ucundan, çekilen
  V− ucundan gelir (beslemenin akımı doğru). Girişler arasında 2 MΩ, besleme uçları arasında
  1,7 mA'lik yük. Hepsi Newton-Raphson ile birlikte çözülür. Bilgi kutusu: giriş farkı, çıkış
  gerilimi ve akımı, durum (doğrusal, pozitif/negatif doyum, eğim sınırı, akım sınırı) ve duruma
  göre not.
- *Testler* (`tests/opamp.test.ts`, 10 test): evirmeyen (×11; hata ≈ kazanç/A) ve eviren (×−10,
  sanal toprak < 100 µV) yükselteç; 10 kΩ'da +14 V, 2 kΩ'da +13 V doyum (veri sayfası); eğim hızı
  (%5) ve küçük farkta 2π·GBW·v_d; 100 kHz'te kazanç 11/√(1 + (11f/GBW)²) (%3); kısa devrede 25 mA
  ve akımın V+'tan çekilmesi; üç örneğin sayıları.
- *Örnekler* (yeni grup "Entegreler"; şemalarda uç sırası yüzünden iki zorunlu kesişme): "Evirmeyen
  yükselteç (741, ×11)" (fonksiyon üreteci, AC voltmetreler: 0,354 V → 3,889 V; 3 V t-t'de ±14,2 V'ta
  kırpılma; 20 kHz'te eğim sınırı), "Eviren yükselteç ve sanal toprak" (1,5 V → −8,40 V; R2 = 100 kΩ'da
  doyum), "Karşılaştırıcı: LDR ile ışık eşiği" (7,5 V eşik, ≈ 19,7 lüks; ters paralel yeşil/kırmızı LED,
  çıkış LED yüküyle ±12,2 V).

### Yeni parçalar 8: 555 zamanlayıcı (2026-10-17)

- *Parça:* "555 zamanlayıcı" (Entegreler, U). Sekiz uç veri sayfasının sırasıyla (GND, TRIG, OUT,
  RESET, CONT, THRES, DISCH, VCC); sembolde solda DISCH, THRES, TRIG (zamanlama kolu sırasıyla),
  sağda OUT, üstte VCC ve RESET, altta GND ve CV; kutuda uç adları ve "555"; çıkış yüksekken OUT'un
  yanında sarı nokta.
- *Model* ([`timer555.ts`](../src/sim/devices/timer555.ts)), **TI NE555** veri sayfası (SLFS022K):
  VCC–CONT–iç düğüm–GND arasında üç 5 kΩ (eşikler 2/3 ve 1/3 V_CC), RESET 0,7 V; flip-flop: TRIG <
  1/3·V_CC → yüksek (öncelikli), THRES > CONT → düşük, RESET → düşük. Çıkış yüksekte V_CC − 0,9 V
  arkasında 8 Ω (100 mA'de V_CC − 1,7 V, 200 mA'de − 2,5 V), düşükte 0,025 V arkasında 7,5 Ω (10 mA'de
  0,1 V, 50 mA'de 0,4 V); deşarj anahtarı 19 Ω (8 mA'de 0,15 V); besleme akımı bölücü + 1,67 kΩ (15 V'ta
  10 mA, 5 V'ta 3 mA). Geçişler motorun eşik olaylarıyla 10 ns içinde bulunur (zamanlama doğru);
  çıkışın 100 ns'lik yükselme süresi ve girişlerin nA'lik akımları modellenmez. Deşarj anahtarının
  gerilimi gerçekteki gibi düşük süreyi uzatır: R_A = 1 kΩ, 9 V'ta ≈ 0,17 V, düşük süre ln2·R_B·C
  yerine (R_B + R_ds)·C·ln((2V/3 − V_d)/(V/3 − V_d)) (%4 uzun; 1 kHz'lik devre 1008 değil ≈ 990 Hz).
- *Testler* (`tests/timer555.test.ts`, 8 test): astabilde ilk yüksek süre RC·ln3, yüksek ve düşük
  süre (%1), 1 kHz'lik devrenin frekansı, kondansatörün 1/3–2/3 V_CC arasında salınması, RESET;
  monostabil süresi RC·ln3; 15 V'ta çıkış seviyeleri (100 mA'de 13,3 V, 10 mA'de 0,1 V) ve besleme
  akımı (10 mA); üç örneğin sayıları.
- *Örnekler* ("Entegreler"): "555 ile yanıp sönen LED (astabil)" (1 kΩ, 68 kΩ, 10 µF; ≈ 1 Hz,
  kondansatörde voltmetre 3–6 V), "555 ile zamanlayıcı (monostabil)" (S1 ile tetik, 100 kΩ ve 47 µF:
  5,16 s), "555 ile ses (hoparlör)" (1 kΩ, 10 kΩ, 68 nF; ≈ 990 Hz, 100 µF ve 47 Ω üzerinden hoparlöre;
  1 s'lik simülasyon ≈ 0,2 s'de: ses kesintisiz çalar).

### Editör

- **Bağlantı kuralları:** Aynı noktadaki pinler ve kablo köşeleri bağlıdır. Bir kablonun ucu
  başka bir kablonun ortasına denk gelirse bağlanır (T bağlantısı, dolu nokta). Köşesiz
  kesişen kablolar ve bir kablonun ortasından geçtiği pinler bağlı değildir. Bağlanmamış
  pinler ve kablo uçları küçük halkayla gösterilir.
- **Kablo çekme:** Pinden pine tıklanır; araya yatay/dikey (L biçimli) yol otomatik çizilir.
  Kablo aracında (W) boş bir noktadan ya da bir kablonun üzerinden de başlanabilir.
- **Kablo yolu (masaüstü, 2026-11-07):** Yol engellerden kaçar (`src/model/route.ts`): parça gövdesinden,
  yazısından ve ölçü aletinin ekranından geçmez; başka kablonun üstünden boyuna geçmez; bir ucun ya da
  kablo köşesinin üstünden geçmez; köşesi bir uca, kablo köşesine ya da kablonun üstüne düşmez (dik
  kesişme serbest). Adaylar: düz, iki L, Z ve U (en çok 10 birim dışarıdan); temiz aday yoksa ızgarada
  köşe cezalı en kısa yol (A*). Kullanıcı testinde L yolunun köşesi kablolara ve uçlara düşüp devreyi
  fark ettirmeden değiştiriyordu (multimetre LED yerine pilin − ucunu ölçtü, fonksiyon üretecinin OUT'u
  COM'a kısa devre oldu). Telefondaki iki seçenekli yol (routeAround) değişmedi.
- **Beklenmeyen bağlantı:** Kablo bitince, bırakılan iki uçtaki ağlar dışında kabloyla birleşen bir ağ
  varsa (`src/model/wireCheck.ts`) kırmızı bildirim ("Kablo, bıraktığın iki uçtan başka şuna da bağlandı:
  R2 2. uç") ve Geri al; o uç ve kablo 5 s yanıp söner (telefonda ve tablette de). Bir uca bırakılan
  kablonun o ucun üstünden geçen kabloyla kurduğu T bağlantısı da beklenmeyendir.
- **Tıklayarak yol çiz:** Çekme bir uçta bitmeyince (ya da uca tıklanıp sürüklenmeyince) sol altta
  vurgulu şerit: "Tıklayarak yol çiz · her tıklama bir köşe koyar…"; konan köşeler noktayla gösterilir.
  Kablo çekerken bütün parça uçları kabloların ve önizlemenin üstünde halkayla görünür.
- **Yerleştirme:** Kütüphaneden seçilen parça bir kez yerleştirilir ve seçme aracına
  dönülür; Shift + tıklama ile art arda yerleştirilir.
- **Taşıma:** Parçaya bağlı kablolar esner; esneyen kablo parçasına T ile bağlı kablolar da
  onu izler. Seçili bir kablo parçası sürüklenince kendine dik yönde kayar.
- **Döndürme ve ters çevirme (kullanıcı kararı):** R parçayı her basışta 90° döndürür ve bağlı
  kablolar pinleri izler; bağlantı hiçbir zaman değişmez. Kablonun parçanın yakınındaki kuyruğu
  atılır ve ondan önceki ilk köşeden yeni pine, parçanın gövdesinden geçmeyen yatay/dikey bir
  yol çizilir (yalnızca ucu kaydırmak 180°'de kabloyu gövdenin üstünden geçirip parçayı kısa
  devre edebilirdi). Dört dönüşten sonra kablolar başlangıçtaki haline döner. Yönlü parçalarda (diyot, LED, pil,
  voltmetre, ampermetre) ayrı bir **Ters çevir** komutu (F, sağ tık menüsü) vardır: parça 180° döner,
  uçları yer değiştirir ve kablolar yerinde kalır; böylece ör. diyot devrede gerçekten ters bağlanır.
  Kondansatör de + ucu işaretli olduğu için yönlüdür ama istenen listede olmadığından ters
  çevrilemez (gerekirse `catalog.ts` → `polarized: true`).
- **Otomatik kayıt (kullanıcı isteğiyle Aşama 3'e alındı):** Devre her değişiklikten 0,4 s
  sonra ve sayfa kapanırken `localStorage` içine (`devre-simulatoru:devre`) yazılır; açılışta
  okunur. Bozuk ya da tanınmayan veri sessizce yok sayılır. Ayarlar ayrı anahtarda tutulur.
- **Dokunmatik ekran ve iOS Safari:**
  - Telefonda (< 900 px) ve tablette (dokunmatik, ≥ 900 px) tuvalde üç kip vardır: **Kur** (dokun:
    seç; parçayı 150 ms basılı tutup sürükle: taşı, daha önce kayarsa tuval kayar; uca dokun: Bağla;
    basılı tut: menü ve büyüteç), **Bağla** (uçlar 44 pt etiketli hedefler; iki dokunuş kablo; yol,
    iki L seçeneğinden parçaların gövdesinden daha az geçenidir) ve **Ölç** (yapı kilitli).
    Kalabalık bir noktada parmağın altında birden çok "sahip" varsa (bir uca bağlanan kablo o
    parçayla aynı sahip sayılır) "Burada N öğe var" seçicisi açılır.
  - Telefonda tek alt sayfa vardır (peek / yarım / tam). Sayfa tuvalin üstüne binmez: tuval sayfanın
    üst kenarında biter ve devre kalan alana yeniden sığar (kullanıcı yakınlaştırdıysa yalnızca
    seçili parça görünür tutulur). Tutamaçtan ya da başlık satırından çekilen sayfa parmağı izler,
    bırakınca en yakın boya oturur (en küçüğün altına çekilirse kapanır); çekerken tuval yeniden
    sığdırılmaz. Parça ekle sayfası pencerenin ≈ %60'ı kadar açılır ve yukarı çekilince tam boy
    olur (kullanıcı isteği); kategori çiplerinin kaydırma çubuğu gizlidir, sağ kenar solar.
    Boş tuval ipucu ("Örneklerden başla") telefonda ekranın ortasına sabittir: sayfa açılıp
    çekildikçe yeri ve boyu değişmez, sayfa üstüne biner (kullanıcı isteği); tam boy sayfada gizlenir. Karartmalı sayfalar (Dosya, ⋯, Örnekler) açıkken tuvalin
    `touch-action` değeri kaldırılır; WebKit, `touch-action: none` bölgesini üstüne binen katmanlara
    da uygulayabiliyor.
  - Tuvalin tüm çizimi olay almaz (`pointer-events: none`); hedef her zaman SVG'dir. Dokunmatikte
    işaretçi dokunulan öğeye örtük olarak yakalandığı için, yeniden çizilen bir alt öğe sürüklemeyi
    koparabilirdi.
  - iOS Safari dokunuşları sayfaya yalnızca o olay türünü dinleyen bir öğenin alanında iletir.
    React dinleyicilerini Astro'nun kutusuz (`display: contents`) `astro-island` öğesine bağladığı
    için bu alan boş kalabiliyor ve tuvale hiçbir işaretçi olayı gelmiyordu. Bu yüzden belgeye boş ve
    pasif dokunma/işaretçi dinleyicileri bağlanır; SVG'ye de doğrudan, varsayılanı engelleyen
    `touchstart`/`touchmove` dinleyicileri bağlanır. Parça sayfasında basılı tutup sürüklerken
    listenin `touchmove`'u da etkin bir dinleyiciyle engellenir.
  - Birincil işaretçi her basıldığında eski işaretçi kayıtları silinir; kaçırılmış bir `pointerup`
    yüzünden tek parmağın iki parmak sanılıp tuvalin kıstırma kipinde takılması önlenir.
  - Dokunma hedefleri en az 44 px, giriş alanlarının yazısı 16 px'tir (iOS daha küçük yazılı alana
    odaklanınca sayfayı yakınlaştırır). Arayüzde çift dokunuşla sayfa yakınlaşmaz
    (`touch-action: manipulation`), sayfa esneyip kaymaz (`overscroll-behavior: none`); güvenli
    alanlar (`viewport-fit=cover`, `env(safe-area-inset-*)`) gözetilir.
  - **Kontrol listesi:** Tuvale, alt sayfalara, pencerelere ya da olay işleyicilerine dokunan her
    değişiklikten sonra `npm run dev` (ya da `npm run build && npm run preview`) açıkken
    `npm run ios-kontrol` çalıştırılır (`scripts/ios-kontrol.mjs`; yayındaki siteyi denemek için
    adresi ver: `npm run ios-kontrol -- https://yigitkasap.github.io/devre-simulatoru/`). Chromium'un
    iPhone öykünmesiyle telefon (390×844, 375×667, yatay 844×390), tablet ve masaüstünde 140 madde
    dener ve bir madde kalırsa hata koduyla çıkar. Öykünme yukarıdaki dokunma alanı hatasını
    göremiyordu; bu yüzden listenin ilk bölümü bu kuralların yerinde durduğunu doğrudan denetler.
    `playwright-core` bu projeye kurulu değildir; yolu `PLAYWRIGHT_CORE` ortam değişkeniyle verilir.
    Dokunmatik davranışı değiştiren işler ayrıca gerçek bir iPhone'da denenmelidir.
- **Kütüphanenin bilgi alanı:** Masaüstünde kütüphanenin altında, fareyle üzerine gelinen (ya da
  yerleştirilmekte olan, seçili) parçanın açıklaması gösterilir; telefonda yoktur.
- **Sabit boyutlar (kullanıcı isteği, 2026-10-17):** Yazısı değişen bileşenler yazıyla büyüyüp
  küçülmez, çünkü değişen boy yanındaki öğeleri kaydırıyor ve fareyle gezinmeyi bozuyordu.
  Kütüphanenin bilgi kutusunda bütün açıklamalar aynı ızgara hücresinde üst üste durur (görünmeyenler
  gizli): kutu en uzun açıklama kadardır ve sabit kalır; ekran okuyucu için ayrı bir canlı bölge
  vardır. Hız penceresinin alt cümlesi iki satırlık sabit yükseklikte, hız düğmesindeki değer ve not
  sabit genişlikte; simülasyon çubuğu sabit yükseklikte (darda iki satır), iletisi tek satır (tamamı
  ipucunda) ve yanında düğme olsa da olmasa da 32 px yüksekliğinde, zaman göstergesi sabit
  genişlikte; baraj Durum tablosunun satırları sabit yükseklikte. Denetim: tarayıcıda her öğenin
  yüksekliği izlenir (ResizeObserver); kütüphanede bütün parçaların üzerinde gezinme, hız sürgüsü,
  29 örneğin çalıştırılması ve baraj seviyeleri boyunca boyu değişen öğe kalmaz. ios-kontrol'de iki
  madde (bilgi kutusu ve hız penceresi).
- **Yükleme:** Örnek açmak, JSON içe aktarmak, paylaşım bağlantısı açmak ve "Yeni devre"
  mevcut devrenin yerine geçer ama geri alma geçmişine girer. Bu yüzden onay sorulmaz; bildirimde
  5 saniye Geri al düğmesi durur (Ctrl+Z ve alt çubuktaki Geri al da çalışır).

### Simülasyon ve animasyon

- **Yapı değişikliği:** Parça ya da kablo eklemek, silmek, taşımak ya da döndürmek
  simülasyonu durdurur. Değer, ad ve anahtar değişiklikleri simülasyonu durdurmaz;
  kondansatör gerilimleri ve yanmış LED'ler korunarak devre yeniden derlenir.
- **Hız:** Kaydırıcı logaritmiktir (×10⁻⁶ … ×1) ve ×1, ×0,5, ×0,1, ×0,05, ×0,01, ×10⁻³ …
  ×10⁻⁶ değerlerine yapışır. Bir karede en fazla 6000 adım atılır ve hesap süresi kesindir (süre
  bitince kare kesilir, adım sınırına gelinmemiş olsa da). Sınır, gerçek zamana yetişmek için gereken
  süredir (ölçülen hesap hızıyla, %50 paylı; en az 10, en çok 25 ms); kare aralığı 26 ms'yi aşarsa
  (yavaş işlemci) farkla orantılı kısalır (en az 2 ms), ama çizim tek başına 50 ms'yi aşıyorsa hesap payı
  kare süresinin %40'ının altına inmez. Baraj sayfasında kare hızı korunmaz (hesap en çok 200 ms). Bilgisayar
  yetişemezse simülasyon gerçek zamandan geri kalır (donmaz) ve üst çubukta "gerçek zamana yetişemiyor"
  simgesi çıkar (son karelerin yarısından çoğu kesildiyse); telefonda açıklaması Durum sayfasında
  (süreye dokununca).
- **Kablo akımları:** Çözücü kabloları tek düğümde birleştirdiği için kablo parçası
  başına akım ayrıca bulunur: pinlerin akımları bir kapsayan ağaç üzerinde toplanır, toprak
  sembolleri kendi kablo adasındaki dengesizliği karşılar. Kablolar kendi aralarında döngü
  oluşturuyorsa döngüyü kapatan parçada nokta gösterilmez.
- **Akım noktalarının hızı (2026-11-09'da değişti, "Teşhis ve metinler" 4c):** eskiden 8 + 22·log₁₀(I / 1 µA)
  piksel/s, 4 ile 150 arasında sınırlı (1 µA ≈ 8, 1 mA ≈ 74, 1 A ≈ 140). 10 nA'in altında noktalar hareketsizdir:
  ters diyot sızıntısı ve gmin kaynaklı 10⁻¹¹ A düzeyindeki akımlar gösterilmez, 10 MΩ'luk
  voltmetrenin çektiği µA düzeyindeki akım gösterilir (kullanıcı kararı). Nokta hızı
  simülasyon hızı ayarından bağımsızdır; yalnızca akımın büyüklüğünü gösterir (kullanıcı kararı).
- **Kablo rengi:** Ton (hue) üzerinden mavi (−Vmax) → yeşil (0 V) → sarı/turuncu → kırmızı
  (+Vmax). Vmax, devredeki en büyük pil gerilimidir. Gerilimi belirsiz (toprağa bağlı olmayan)
  kablolar gri ve kesiklidir. Ayarlardan renk körlüğüne uygun ölçek (mavi – gri – turuncu)
  seçilebilir.
- **Kondansatör çubuğu:** |V| / Vmax oranında dolar; kırmızı: + ucu yüksek, mavi: ters
  yönde dolu. Dikey kondansatörde aşağıdan yukarı dolar.

### Ölçü aletleri ve eğitsel özellikler

- **Ölçü aleti ekranı:** Otomatik ölçekli (V/mV/µV, A/mA/µA), 4 anlamlı basamak; yuvarlama
  bir basamak eklerse (9,9999 → 10,00) basamak sayısı korunur. Voltmetre v(+) − v(−),
  ampermetre + uçtan giren akımı gösterir; ters bağlanırsa değer eksi çıkar. Ekran yatay
  alette üstte, dikey alette sağdadır; o tarafta başka bir parça varsa karşı tarafa açılır.
- **Canlı ölçüm (İnceleme paneli, telefonda alt sayfa):** Simülasyon çalışırken ya da
  duraklatılmışken seçili parçanın değerleri gösterilir. Pasif bileşenlerde gerilim ve akım büyüklük olarak (yönü noktalar gösterir), pilde
  ve ölçü aletlerinde işaretiyle yazılır. Dirençte Ohm yasası, iç dirençli pilde
  V = E − I·Riç kontrolü, kondansatörde depolanan enerji, ölçü aletlerinde iç direncin
  etkisi gösterilir.
- **Mesajlar sekmesi:** Topoloji kontrolleri devre her değiştiğinde (simülasyon durdurulmuşken
  de) çalışır. Sekme, kurulum sırasında sık çıkan "boşta uç" uyarılarıyla kendiliğinden öne
  gelmez; simülasyon hatası ya da yeni bir çalışma uyarısı (kısa devre, yanan LED) gelince öne
  gelir (odak alınmaz). Tuvaldeki rozetler yalnızca simülasyon çalışırken ya da başlayamayınca
  çıkar. Simülasyon başlatılamazsa hatanın parçaları vurgulanır. Vurgulanan parça ekran
  dışındaysa görünüm ona kaydırılır.
- **Yanmış LED:** Yanında açıklama balonu çıkar (Kapat / Onar). Sağ tık menüsünde "Onar"
  vardır; Durdur da onarır. Devre değişmediyse onarılan LED yeniden yanar.
- **Sağ tık menüsü:** Parçalarda Özellikler, Döndür, Ters çevir (yönlü parçalarda), Sil (ve
  yanmış LED'de Onar).
- **Formüllerde alt simge (kullanıcı isteği):** Metinlerde alt simge `_{...}` ile işaretlenir
  (`R_{iç}`, `V_{f}`) ve ekranda gerçek alt simge (`<sub>`) olarak çizilir
  ([`editor/Rich.tsx`](../src/editor/Rich.tsx)).

### AC kaynak, osiloskop ve DC/AC kipi

- **AC kaynak:** e(t) = kayma + tepe · dalga(f · t); sinüs, kare ve üçgen t = 0'da ilk yarım
  periyodun başındadır. İç yapı pil ile aynıdır (iç direnç, iç düğüm). Kaynağın matris katkısı
  sabittir, yalnızca sağ taraf her adımda değişir; doğrusal devrelerde LU yine bir kez yapılır.
  Frekans en fazla 2 MHz'tir.
- **Zaman adımı:** AC kaynaklı devre kondansatörsüz de olsa adım adım çözülür; en büyük adım
  50 µs ile en kısa periyodun 1/50'sinden küçük olanıdır (1 kHz'te 20 µs, 1 MHz'te 20 ns). Bu bir
  üst sınırdır; kondansatörlü ve yük modelli devrelerde adım bunun altında uyarlanır (Fizik 4).
  Periyot başına 50 adım düzgün bir dalga ve doğru tepe değerleri için yeterlidir; 1 kHz'i
  gerçek zamanda izlemek saniyede 50 000 adım ister (dört diyotlu köprüde motor ≈ 180 000
  adım/s atabiliyor). Kare ortalamaları (renkler, noktalar) her adımda değil, periyot başına
  ≈ 25 örnekle alınır.
- **Ölçü aletlerinin kipi (kullanıcı kararı):** Voltmetre ve ampermetrede DC (ortalama) ve AC
  (etkin değer, √(ortalama v²), DC bileşen dahil) kipi vardır. AC kaynaklı devrede gösterge
  devredeki AC kaynakların en uzun periyodu üzerinden hesaplanır ve her periyotta bir
  güncellenir (rakamlar sinyalle titremez). AC kaynak yoksa gösterge anlık değerdir (AC kipinde
  büyüklüğü); eski devreler aynı davranır. AC kipinde değerin sonuna "~" eklenir (7,071 V~).
- **AC'de tuvaldeki çizim:** Kablo renkleri, akım noktaları ve kondansatör çubuğu her animasyon
  karesindeki ortalamadan çizilir; anlık değer kare hızında örneklenince titrer ya da yanıltıcı
  biçimde yavaş dalgalanırdı. LED parlaklığı ayrıca 60 ms'lik bir yumuşatmadan geçer (göz hızlı
  yanıp sönmeyi ortalama parlaklık olarak görür); simülasyon yavaşlatılınca LED'in yanıp söndüğü
  görülür. Kısa devre uyarısı AC kaynakta son periyodun tepe akımına bakar.
- **Osiloskop (kullanıcı kararı: ayrı panel, iki kanal + ortak uç):** Girişleri idealdir (akım
  çekmez); kullanılmayan A ya da B kanalı uyarı vermez, boşta ortak uç verir. Kayıt ekran
  çözünürlüğünde kovalara (bir ekran = 500 kova) bölünür, her kovada en küçük/en büyük/son değer
  tutulur; ekrandan hızlı sinyal bant olarak görünür. Dört ekranlık geçmiş saklanır.
- **Tetikleme:** Tetik kanalının orta seviyesi ((en küçük + en büyük) / 2), %10'luk ölü bantla
  yukarı yönde kesildiği en son an, ardından tam bir ekranlık kayıt varsa ekranın sol kenarıdır;
  kesim yoksa ekran kayar. Frekans, kayıttaki ardışık kesimlerden ölçülür.
- **Oto ayar:** Ekranda ≈ 2,5 periyot görünecek zaman/bölme ve sinyalin ±3,5 bölmeye sığacağı
  volt/bölme (1-2-5 dizisi); kayıt yoksa devredeki AC kaynağın frekansı ve kaynak gerilimleri.
- **Ön panelin yeri:** Masaüstünde tuvalin altındaki cihaz rafında (yan yana ya da tek tek,
  tutamaçtan büyütülür), tablette İnceleme panelinin Cihazlar sekmesinde, telefonda Cihazlar alt
  sayfasında. Ayarlar parçanın özelliklerinde saklanır (kaydedilir, paylaşılır, geri alınabilir;
  simülasyonu durdurmaz). Raf ya da sayfa açılıp kapanınca devre kalan alana yeniden sığdırılır.

### Laboratuvar cihazları (föy için 1. aşama)

Fizik 2. sınıf Elektronik Laboratuvarı föyündeki dokuz deney ve laboratuvardaki cihazlar
(Protek 6502A / Matrix MOS-620CH osiloskop, GW Instek GFG-8015G fonksiyon üreteci, DC güç
kaynağı) esas alındı.

- **Şebeke toprağı:** Bir cihaz modeli `earthPin` ile bir ucunu (COM) şebeke toprağına
  bağlayabilir: derleyici bu ucu devrenin toprak düğümüne birleştirir. Topraklı bir cihaz varsa
  devrede toprak sembolü gerekmez; akım çizgesinde bu uç toprak hattının bir ucudur (Fizik 3). Bu sayede
  laboratuvardaki **toprak tuzağı** gerçekten oluşur: köprü doğrultmaçta prob toprağını yükün
  eksi ucuna takmak, üretecin COM'u ile birleşip bir diyodu kısa devre eder ve ekranda yarım
  dalga görülür. Doğru ölçüm iki kanal + B INV + ADD (A − B) ya da topraksız (yalıtılmış)
  osiloskopla yapılır ("Toprak tuzağı" örneği).
- **Fonksiyon üreteci:** COM ─ ideal kaynak ─ 50 Ω ─ OUT; TTL çıkışı aynı yapıda 0/5 V.
  Genlik açık devre tepe-tepe değeridir (ön paneldeki gibi), 50 Ω'luk yükte yarıya iner.
  Simetri (%10–90) fazı büker: kare dalgada darbe genişliği, üçgende testere dişi, sinüste eğik
  sinüs. −20 dB zayıflatıcı bütün çıkışı (offset dahil) 10'da 1'e indirir.
- **DC güç kaynağı:** İki yüzer çıkış; her biri ideal kaynak + akım sınırlayıcıdır:
  I = I_sınır · tanh(v / 10 mV). Küçük akımda neredeyse kısa devre (CV, 12 mA'de ≈ 1 mV düşüm),
  yük sınırı aşmaya çalışınca akım sınırda kalır (CC) ve sembolde CC lambası yanar.
- **Osiloskop girişi:** Gerçek girişte her kanal COM'a 1 MΩ ‖ 25 pF ile bağlıdır (GND
  kuplajında giriş kesik). AC kuplaj, kaydedilen değere 10 Hz'lik birinci dereceden yüksek
  geçiren süzgeç olarak uygulanır (kuplaj kondansatörü + 1 MΩ; analog osiloskoplarda tipik alt
  sınır). **Geriye uyumluluk:** Bu özellikler eklenmeden önce kaydedilmiş devrelerde osiloskop
  ideal girişli ve topraksız kalır; yeni yerleştirilen osiloskop gerçek girişli ve topraklıdır.
- **ADD:** Tek çizgi A + B (B ters çevrilmişse A − B), A'nın volt/bölme ve konumuyla; tetik ve
  ölçümler bu toplamdan.
- **Oto ve hız:** Oto, devrede bir üreteç ya da AC kaynak varsa frekansı oradan alır (kayıtta
  frekans değişikliğinden önceki sinyal kalabilir); ayrıca simülasyon hızını bir ekran taraması
  ≈ 0,2 s sürecek biçimde ayarlar (en fazla ×1): 1 MHz'te 0,5 µs/bölme ve ×2,5·10⁻⁵.

### Yarı iletken modelleri

Parametreler yaygın parçaların veri sayfalarına ve SPICE modellerine göre seçildi; özellik
penceresinden değiştirilebilir. Her model `tests/transistor.test.ts` ile el hesabına karşı
doğrulanır.

- **Zener diyot (1N4733A benzeri, V_Z = 5,1 V):** İleri yönde genel amaçlı diyot; ters yönde
  ayrı bir kırılma eklemi ve 1 Ω seri direnç. Kırılma ekleminin üssü V_Z / (N·VT) = 40 olacak
  biçimde seçilir (düşük gerilimli zenerlerin yumuşak dizi), Is'i 20 mA'de uçlar arası gerilim
  tam V_Z olacak biçimde hesaplanır (LED'lerdeki 20 mA kuralı gibi). 20 mA'deki dinamik direnç
  ≈ 7 Ω (veri sayfası Z_ZT ≤ 7 Ω).
- **BJT (BC547B / BC557B benzeri; BC107 için Gummel-Poon, aşağıdaki ngspice bölümü):** Ebers-Moll taşıma modeli, Early etkisiyle:
  I_CT = (I_F − I_R)·(1 − V_BC/V_A), I_C = I_CT − I_R/β_R, I_B = I_F/β_F + I_R/β_R.
  Is = 2,39·10⁻¹⁴ A, β_R = 7,9, V_A = 63 V (NXP BC547B SPICE modeli); β_F varsayılanı 200
  (veri sayfası 200–450). PNP aynı denklemlerin ters işaretlisidir. İki eklemin gerilim adımı
  diyottaki gibi sınırlanır; bölge (kesim/aktif/doyum) bilgi kutusunda gösterilir.
- **JFET (2N5457 benzeri):** Shichman-Hodges kare yasası, β = I_DSS / V_P², λ = 0,01 V⁻¹;
  I_DSS = 3 mA, V_P = −1,5 V (veri sayfası 1–5 mA ve −0,5…−6 V). Kapı-kanal eklemleri
  Is = 10⁻¹⁴ A'lik diyotlardır (kapı ileri kutuplanırsa akım çeker). Kanal simetriktir.
- **MOSFET (2N7000 benzeri, kanal oluşturmalı):** I_D = k·(V_GS − V_T)²·(1 + λV_DS) doyumda,
  k·(2(V_GS − V_T)V_DS − V_DS²)·(1 + λV_DS) omik bölgede; V_T = 2,1 V, k = 50 mA/V²
  (V_GS = 4,5 V'ta I_D(on) ≈ 0,29 A, veri sayfası en az 75 mA), λ = 0,01 V⁻¹. Kapı yalıtılmıştır.
  Gövde diyodu (gövde source'a bağlı; IS = 10⁻¹⁴ A, ngspice MOS1 varsayılanı) V_DS < 0'da
  ≈ −0,8 V'ta iletir; adımı eklem gibi (pnjlim) sınırlanır.
- **Newton-Raphson:** Üç uçlu bileşenler uçlarına giren akımları iki kontrol geriliminin
  (V_BE, V_BC ya da V_GS, V_DS) fonksiyonu olarak verir ve bunların Jacobian'ıyla doğrusallaştırılır
  ([`sim/devices/threeTerminal.ts`](../src/sim/devices/threeTerminal.ts)). FET'lerde V_GS adımı 1 V,
  V_DS adımı 5 V ile sınırlanır. Kablo akımları için her bileşen uçlarına giren akımları verir.

### Su haznesi ve sarı LED (baraj projesi, A aşaması)

İsmail Hoca'nın istediği baraj su seviyesi uyarısı için. Proje ayrı bir sayfada olacak
(`/baraj`, sonraki aşamalar); parçalar ana simülatörde de kullanılabilir.

- **Sarı LED:** 20 mA'de ≈ 2,1 V (kırmızı 1,85 V ile yeşil 2,2 V arası), en fazla 30 mA.
- **Su haznesi (kütüphanede "Sensörler"):** Dört prob sağ kenarda: ortak prob dipte (%12,5),
  Seviye 1, 2, 3 (%37,5, %62,5, %87,5) — uçların sembolde durduğu yükseklik. Her ıslak prob
  suya (iç düğüm) R_su / 2 ile bağlanır; iki ıslak prob arası R_su (varsayılan 5 kΩ, musluk suyu
  için birkaç kΩ). Kuru prob açık devre. Su yüzeyi probu ±%1'lik aralıkta yumuşakça ıslatır:
  iletkenlik birden atlamaz.
- **Seviye:** Başlangıç seviyesi (kaydırıcı) ve su akışı (Boşalt / Dur / Doldur). Doldur'da
  seviye boştan doluya "dolma süresi"nde artar (simülasyon zamanıyla); Durdur'dan sonra
  başlangıç seviyesine döner (kondansatörün başlangıç gerilimi gibi). Çalışırken akış ya da
  süre değişince seviye kaldığı yerden sürer; kaydırıcı bırakılınca yeni seviye geçerlidir.
  Seviye zamanla değişirken devre adım adım çözülür; iletkenlik seviyeye bağlı olduğu için hazne
  Newton-Raphson iterasyonunda yeniden eklenir (`stampNonlinear`).
- **Denetimler:** Cihaz rafında ve telefonun Cihazlar sayfasında aynı bileşen
  ([`TankControls.tsx`](../src/editor/TankControls.tsx)): seviye göstergesi, ıslak prob lambaları,
  kaydırıcı, su akışı, dolma süresi, su direnci, jaklar. Sembolde su canlı yükselir.
- **Suda akımı iyonlar taşır (kullanıcı isteği, 2026-10-17):** Prob kuruyken devre açıktır; su
  gelince devreyi su tamamlar, çünkü içinde çözünmüş iyonlar (Ca²⁺, Mg²⁺, Na⁺, Cl⁻, HCO₃⁻…) vardır.
  Simülasyon çalışırken hazne sembolünde ve baraj sahnesinde iyonlar çizilir
  ([`ions.ts`](../src/editor/ions.ts)): prob akımları anot → katot kanallarına ayrılır (her anodun
  akımı katotlara, katot akımlarıyla orantılı; toplamlar korunur), her kanalda üç alan çizgisi
  boyunca katyonlar (turuncu, +) akım yönünde, anyonlar (mor, −) ters yönde sürüklenir; arada
  başka bir prob varsa çizgi onun ucunun solundan kavis yapar. Hız, kablolardaki akım
  noktalarının ölçeğidir (gerçek sürüklenme µm/s düzeyindedir) ve "elektron akışı" seçeneğinden
  bağımsızdır: iki iyon türü de gerçekten hareket eder. Akım taşımayan su da iyon doludur:
  birkaç iyon yerinde kıpırdar (ısıl hareket). Akım taşıyan probun ucunda gaz kabarcıkları çıkar
  (katotta H₂; anotta, aynı yük için yarısı kadar O₂), sayısı akımla artar. Tuvalin gerilim
  göstergesine "Suda iyonlar · + akım yönünde, − ters" satırı, baraj sahnesinin altına tek
  satırlık açıklama eklenir; sahnenin ekran okuyucu etiketi de iyonları söyler.
- **Elektrot polarizasyonu (elektroliz; kullanıcı isteği, 2026-10-17):** Yük metal ile su arasında
  ancak kimyasal tepkimeyle geçer: anotta su yükseltgenir (O₂) ya da metal çözünür, katotta H₂
  çıkar. Bunun için suyun ayrışma gerilimi (tersinir 1,23 V) ve aşırı gerilimler gerekir. Her ıslak
  prob dalı artık "elektrot arayüzü + R_su / 2" seridir; arayüz Butler–Volmer biçiminde
  (α = 0,5): i = 2·i₀·sinh(η / b), b = 2·V_T ≈ 52 mV (Tafel eğimi ≈ 119 mV/onlu). Tersinir gerilim
  ve aşırı gerilimler bu tek terime toplandı; i₀ = 3·10⁻¹¹ A, bir anot ile bir katodun toplamı
  0,1 mA'de 1,55 V, 0,4 mA'de 1,70 V, 1 mA'de 1,79 V olacak biçimde seçildi (suyun elektrolizinde
  gözlenen 1,5–2 V); 1 V'luk çiftte akım 1 µA'in altındadır. Dalın akımı, η + R·i(η) = V'nin kökü
  olarak Newton ile çözülür (f artan ve dışbükey; önceki çözümden başlar), Newton-Raphson'a
  türeviyle eklenir; yakınsama denetiminde çözülen dal bir sonraki doğrusallaştırmada yeniden
  kullanılır. Çift katmanın kapasitesi modellenmez. İnceleme panelinde "Elektrotlarda
  (elektroliz)" satırı bu gerilimi gösterir.
  - *Sonuçlar:* musluk suyunda (5 kΩ) Seviye 1'in baz akımı 0,55 → 0,43 mA (I_B ≈ (9 − 0,65 −
    1,7) V / 15 kΩ); transistör yine doyumda, LED'ler aynı anlarda yanar (3,4 / 8,4 / 13,4 s).
    Saf suda (1 MΩ) LED akımı 0,48 → 0,25 mA. Su direnci büyüdükçe devre polarizasyon yüzünden
    daha erken çalışmaz olur (100 kΩ'da transistör aktif bölgeye iner).
  - *Hız:* baraj örnekleri Node'da aynı oturumda eski modele göre ≈ %8 (dolarken) ile %15–30
    (hazne doluyken) yavaş; tarayıcıda gerçek zamanı tutar.
  - *Testler:* `tests/tank.test.ts` (polarizasyon eğrisi, dalın simetrisi ve tekdüzeliği, 9 V /
    10 kΩ devresinde 9 = I·15 kΩ + polarizasyon(I), Kirchhoff), baraj testlerinde yeni sayılar.
  - *Gerçekte de:* doğru akım elektrotları aşındırır (Faraday'ın elektroliz yasası: 0,5 mA'lik
    sürekli akım bir yılda ≈ 5 g bakır çözer); gerçek sensörlerde paslanmaz çelik ya da grafit
    prob, alternatif akım ya da kısa aralıklı ölçüm kullanılır. Bu, örnek metinlerinde ve baraj
    sayfasının Soru cevabında anlatılır.

### Baraj su seviyesi uyarısı devreleri (B aşaması)

Örnekler penceresinde "Proje · Baraj su seviyesi uyarısı" grubu: iki devre, aynı hazne
(%20'den Doldur, 20 s'lik dolma süresi: %37,5 / %62,5 / %87,5'e 3,4 / 8,4 / 13,4 s'de ulaşır).

- **Çubuk gösterge (3 transistör):** Her seviye için prob → 10 kΩ → BC107 bazı (10 µF ve 100 kΩ
  toprağa: dalgalı yüzeyde titremeyi önler, LED yumuşak yanar) ; kollektörde LED + 470 Ω, +9 V.
  Ortak prob +9 V'ta. Seviye 1'de I_B ≈ (9 − 0,65) / (5 kΩ + 10 kΩ) ≈ 0,55 mA, transistör
  doyumda, LED ≈ 14,5 mA. Su direnci 1 MΩ olunca (çok saf su) LED'den yalnızca ≈ 0,5 mA geçer.
- **Tek ışık (5 transistör):** Ek iki susturma transistörü: Q4 Seviye 2'den, Q5 Seviye 3'ten
  sürülür; kollektörleri yeşilin ve sarının baz düğümünü toprağa çeker (yeşil = Seviye 1 VE
  Seviye 2 DEĞİL). Aynı anda tek LED yanar.
- **Yerleşim:** Satırlar haznedeki probların sırasıyla (üstte kırmızı, altta yeşil): prob
  kabloları kesişmez. Susturma transistörü satırın sol üstünde, kollektör kablosu etiketinin
  sağından baz düğümüne iner. Devreler, uç konumlarını katalogdan hesaplayıp kabloları doğrulayan
  bir üreticiyle kuruldu (föy örnekleri gibi).
- Testler (`tests/examples-lab.test.ts`): LED'lerin yanma anları ve sırası, doyum/kesim,
  baz akımı, saf su, boşaltırken ışığın geri dönüşü. Devreler yavaş olduğu için testte 2 ms adım.

### Baraj sayfası (ders düzeni)

Ayrı sayfa: `/baraj/` (`src/pages/baraj.astro` → `src/baraj/BarajSayfasi.tsx`). Örnekler
penceresinde baraj grubunun altındaki bağlantıdan ve baraj örneklerinin "Örnek" sekmesinden açılır.
Tasarım `docs/tasarim/baraj/` altında (B00–B07 ekranları, bağlayıcı belge BN). Derste projeksiyonla
kullanılır: öğretmen tek elle yönetir, sınıf barajı, devreyi ve durumu aynı anda görür; anlatım metni
yok, ekrandaki her şey ya bir ölçüm ya bir düğme.

- **Tek kumanda** (`useBarajKumanda.ts`): ayrı Oynat / Duraklat yok. Açılışta örnek yüklenir, tankın
  `mode`'u `stop` yapılır (örnek dosyasında `fill`), simülasyon kendiliğinden başlar; su %20'de durur.
  Su akışı (Boşalt / Durdur / Doldur) tankın `mode` özelliğini değiştirir; yalnızca değer değiştiği
  için simülasyon durumunu korur, seviye kaldığı yerden sürer. %100'de (Doldur) ya da %0'da (Boşalt)
  kendiliğinden Durdur. Kuru / Seviye 1 / 2 / 3 düğmeleri hedef tutar (%25 / 50 / 75 / 95), doldurarak
  ya da boşaltarak gider, hedefi geçince durur (su atlamaz). Sahnedeki tutamak ve kumandadaki kaydırıcı
  sürüklenirken akış durur ve önizleme gösterilir; bırakınca `level` uygulanır. Motor, `level`
  özelliği değişmezse anlık seviyeyi korur (`adoptState`); aynı seviye yeniden istenirse özellik
  görünmez bir payla (1e-9) değiştirilir. Başa al: %20, Durdur, zaman 0; su direnci ve dolma süresi
  korunur. Devre değişince yeni dokümanda tankın `level`'ı anlık seviye olur, akış ve ayarlar taşınır;
  yapı değiştiği için simülasyon yeniden başlatılır ("düzenleme yüzünden durdu" bildirimi gösterilmez),
  açık cevap gizlenir.
- **Sahne** (`BarajSahnesi.tsx`, SVG): baraj kesiti, haznedeki su, ölçü iskelesi, numaralı problar
  (renkli rozet ve "Seviye n"; ortak prob "+" rozeti ve "Ortak +9 V"), lambaların içinde numara.
  İskelenin solunda seviye etiketi ve sürükleme tutamağı (`role="slider"`, çizimle aynı görünüm
  kutusunda ayrı bir SVG katmanı; oklar, Sayfa tuşları, Home/End). Sol üstte uyarı rozeti, simge ve
  metinle: Uyarı yok (boş daire), Normal (yeşil onay), Dikkat: su yüksek (sarı üçgen), Tehlike: su
  taşmak üzere (kırmızı sekizgen); uyarı lambalara bakar (`alertOf`). Görünüm kutusu düzene göre
  kırpılır (geniş, tablet, telefon `240 40 552 400`, yatay telefon); yazılar sahnenin ekrandaki
  ölçeğine göre istenen px boyunda (masaüstü ≈ 14,7, tablet ve telefon 13, projeksiyon 16,7).
  Telefonda lambaların yan yazıları yok.
- **Durum tablosu** (`DurumTablosu.tsx`, `seviye.ts`): satırlar Seviye 3, 2, 1; Prob (ıslak / kuru,
  damla simgesiyle), Transistör (Qn ve kesim / aktif / doyum), LED (nokta, yanıyor / sönük / çok zayıf /
  sönüyor, akım). Veri karede: tankın `wetProbes`'u, Qn'nin `region`'u, LED'in parlaklığı ve akımı.
  Parlaklık 0,3'ün üstünde yanıyor; 0,02–0,3 arası azalıyorsa sönüyor, değilse çok zayıf. Tek ışıkta
  Q1 kesimde ve Q4 doyumdaysa "Q4 susturuyor" (Q2 için Q5); prob kuru ama Qn kesimde değilse "Cn
  boşalıyor". Çalışan katın satırı seviye renginin açık tonuyla boyanır. "Gizle" tabloyu kaldırır
  (tercih `localStorage`'da, okuma ve yazma try/catch içinde).
- **Şema:** `CircuitView`'in isteğe bağlı `underlay` katmanında her katın bandı (RBn, Cn, RPn, Qn,
  LEDn, RCn'nin sınır kutusu): çalışan kat açık ton ve kenarlık, kesimdeki kat kesik gri kenarlık,
  sol altta "Seviye n · renk". Ana simülatör etkilenmez.
- **Soru:** kapalı açılır; masaüstü ve tablette başlığın altında şerit ("Tahmin et" ve soru; "Cevabı
  göster" ya da açılmış cevap ve "Cevabı gizle"), telefonda alt sayfa (sahne ve kumanda açık kalır).
  Soru ve cevaplar `tr.baraj.questions` altında; cevaplarda saniye yerine seviye.
- **Ayarlar:** su ön ayarı (Musluk suyu 5 kΩ / Saf su 1 MΩ), su direnci ("iki ıslak prob arası") ve
  dolma süresi ("boştan doluya") adımlayıcıları (sınırlar `TANK_LIMITS`, adımlar 1-2-5), Varsayılanlara
  dön; masaüstünde "Tek tuş kısayolları" anahtarı. Masaüstü ve tablette kumandanın üstüne açılan kart,
  telefonda alt sayfa; dışarı dokununca ya da Esc ile kapanır.
- **Klavye ve sunum kumandası:** ↑ Doldur, ↓ Boşalt, Boşluk Durdur ↔ son akışı sürdür, 0–3 seviyeye
  git, Sayfa Aşağı bir üst seviyeye doldur, Sayfa Yukarı bir alt seviyeye boşalt, R Başa al, T devre
  değiştir, S Soru, F tam ekran. Odak bir giriş alanında, kaydırıcıda ya da açık kartta iken çalışmaz;
  odak bir düğmedeyken Boşluk ve Enter o düğmeye basar, radyo gruplarında oklar seçimi değiştirir.
- **Erişilebilirlik:** "Kumandaya atla" bağlantısı; odak sırası başlık → soru → sahne (tutamak) → durum
  tablosu → devre (tek durak) → kumanda; canlı duyuru (`aria-live="polite"`) yalnızca seviye bandı ya
  da yanan lambalar değişince ("Su Seviye 2’ye ulaştı. Yeşil ve sarı yanıyor."); seviye numarası her
  yerde, uyarı simgesi biçimle, transistör durumu yazıyla; dokunmatikte hedefler en az 44 px; sayfa
  kaymaz, paneller kendi içinde kayar; güvenli alanlar.
- **Düzenler:** masaüstü (≥ 1100 px): başlık (Devre seçimi, Soru, Tam ekran, Simülatörde aç), soru
  şeridi, iki kart (sahne + Durum | devre şeması ve lejant), altta kumanda şeridi (Su akışı, seviye ve
  yön, 1-2-3 işaretli kaydırıcı, Kuru / Seviye 1–3, Başa al, Ayarlar). Tablet (< 1100 px): aynısı,
  kaydırıcısız. Telefon dikey: başlık (Soru, ⋯: Simülatörde aç, Ayarlar, Tam ekran), devre seçimi,
  sahne, Durum | Devre sekmeleri, altta kumanda. Telefon yatay: sahne solda, sekmeler sağda, kumanda
  tek satır. Tam ekranda (projeksiyon) sahne yazıları, tablo değerleri ve düğmeler en az 16 px,
  kumandadaki klavye ipuçları gizli.
- "Simülatörde aç", devrenin o anki hâlini (anlık seviye, akış, su direnci, dolma süresi) paylaşım
  bağlantısıyla (`#d=…`) ana simülatörde açar. Raftaki `TankControls` ana simülatörde aynen kalır.
- Testler: `tests/baraj-sayfa.test.ts` (bant, hedefler, LED durumu, Durum satırları gerçek
  simülasyonla, şema bantları). `npm run ios-kontrol` baraj sayfası için 15 madde içerir (telefonda
  açılış, Seviye 1, 44 px hedefler, devre değişimi, Soru alt sayfası, ⋯ → Ayarlar, tutamak
  sürükleme; yatay telefon; masaüstünde düzen ve bantlar, Ayarlar ve Esc, klavye, Soru şeridi, Durum
  Gizle, projeksiyon yazı boyu, Simülatörde aç).

### Baraj sayfası v3 (2026-10-28 – 29)

Tasarım `docs/tasarim-v3/` → "Baraj sayfası (B1–B6)". Simülasyon, sahne çizimi ve örnek devreler aynı;
değişen sayfanın düzeni. Dört aşama: 1 düzen, 2 devre paneli (kat sekmeleri, tek kat çizimi, Tüm
devre), 3 three.js sahnesi (SVG yedek kalır), 4 "İçini göster". Yukarıdaki ders düzeninin yerini alan
kısımlar:

1. **Düzen** (`BarajSayfasi.tsx`, `UstKumanda.tsx`): tek satır üst çubuk: solda "← Simülatör" ve
   başlık; ortada Çubuk gösterge | Tek ışık, su akışı yalnızca simge (▼ ■ ▲; adları `aria-label` ve
   `title`, ↓ / Boşluk / ↑ ipucuyla) ve ince seviye çubuğu (6 px iz, mavi dolu kısım, 22 px tutamak;
   izin üstünde Seviye 1–3 noktaları %37,5 / %62,5 / %87,5, tıklanınca su o seviyeye gider); sağda
   Devre, Soru, tema ve ⋯ (Ayarlar, Başa al, Tam ekran, Simülatörde aç). Dar ekranda başlık yalnızca
   ekran okuyucuya, Devre ve Soru yalnızca simge. Varsayılan görünüm yalnızca sahne (B1); Devre sağda
   600 px'lik paneli açar (B2; bu aşamada tam şema ve kat bantları). Alt kumanda satırı, Durum tablosu
   (`Kumanda.tsx`, `DurumTablosu.tsx` silindi) ve yüzdeli seviye etiketi kalktı. Sahnenin sol üstünde
   tek büyük değer: doluluk (eş genişlikli yazı); çerçeve ve işaret durumun rengini taşır, işaretin
   biçimi de durumu söyler (renk tek başına anlam taşımasın diye eski uyarı simgeleri; çizimde düz
   nokta), durum metni `aria-label`'da. Sol altta "Göster: İyonlar · Yüzde ölçeği" çipleri (yazıyla birlikte
   yarı saydam panel zemininde: koyu temada toprak üstünde de okunur; ikisi de
   varsayılan kapalı; iyon açıklaması yalnızca iyonlar açıkken). Sahnede "Seviye N" yazıları yok
   (prob ve lamba aynı numara ve renk), ıslak prob ucu yeşil halkalı, su yüzeyindeki tutamakta yalnızca
   ok. Telefon (B3): üst çubuk (geri, başlık, Soru, ⋯: Simülatörde aç, Ayarlar, Başa al, İyonlar, Yüzde
   ölçeği, tema, Tam ekran), altında Çubuk gösterge | Tek ışık ve tek satır kumanda; sahne ekranın
   altına kadar, sol altta "Devreyi gör ›" (devre tam ekran); su yüzeyi tutamağı yok. Yatay telefonda
   devre seçimi ve kumanda üst çubukta. Ayarlar kartı ⋯ menüsünün altında açılır. Kumanda mantığı
   (`useBarajKumanda`) ve klavye kısayolları aynı. ios-kontrol'ün baraj maddeleri yeni düzene göre
   yazıldı (174 madde).
2. **Devre paneli** (`DevrePaneli.tsx`, `seviye.ts` → `katDevreleri`): tam şema ve kat bantları
   (`SeviyeBantlari.tsx`, `durumRows`, `levelBands` silindi) yerine kendi çizimleri. Başlıkta "Devre" ve
   sekmeler: Kat 1, Kat 2, Kat 3 (lambayla aynı renkli numara) ve Tüm devre (ok tuşları, Home / End).
   Sahnede lambaya tıklamak (ya da odaklanıp Enter) o katı seçer, panel kapalıysa açar; lambalar ekranda
   44 px'ten küçük kalırsa (telefon, dar tablet) tıklanmaz. Kat çizimi (B2): +9 V bara, ortak prob, su
   (kuruysa kesikli turuncu "Su yok · açık"), prob, RB, baz düğümü (C ve RP toprağa), Q, RC, LED;
   altında "Baz akımı" ve "LED akımı" (≈ 0,43 mA, ≈ 14,5 mA) ve "Tüm devreyi simülatörde aç". Kat
   çizimleri (2026-10-30, kullanıcı isteği) panelin genişliğine sığar ve dikeyde geniştir (560 × 510,
   tek ışıkta 560 × 490): RC ve LED'in yazısı LED'in solunda ("LED yeşil · sönük" kesilmez), değerler
   satırı çizimin hemen altında; bağlantı yer yoksa alt satıra geçer. Tek
   ışıkta (B4) panelin üstünde öncelik kuralı (Yeşil = 1 VE 2 değil · Sarı = 2 VE 3 değil · Kırmızı = 3);
   Kat 1'in çiziminde Q4 (Prob 2'den RS4 ile), Kat 2'ninkinde Q5 (Prob 3'ten RS5 ile), kollektörleri
   katın baz düğümünde. Susturma etkinken Q4'ün altında "susturucu · doyumda", baz düğümünde ≈ 0,01 V
   ve akımların yerine tek cümle ("Prob 2 ıslanınca Q4 doyuma girer ve Q1'in bazını toprağa çeker…").
   Tüm devre (B5): sahne 600 px, panel kalan genişlik (1440 px'te 840 px); kamera dar sahne ayarında
   (`all`: fov 42, kamera (6,5, 8, 36), hedef (5,6, 5,4, 0)); problar, tutamak ve ışık kulesi her
   genişlikte kadrajda (dışarıda kalan varsa kamera geri çekilir); hazne (su seviyesi canlı),
   pil, +9 V bara, toprak barası ve üç kat tek çizimde; tek ışıkta Q4 / Q5 ve onları süren teller
   (kesişmede köprü). Panelin üstünde her kapanan halka için "Kat N devresi tamamlandı: B1 + → ortak
   prob → su → Prob N → RBN → QN → toprak → B1 −" (susturulan katta QN yerine Q4), kuru problar için
   "Prob 2, 3 kuru: devre açık"; kuru prob ucunda kesikli turuncu halka ve "açık". Başlıktaki "Devreyi
   tam ekran aç" paneli sayfa genişliğine açar (sahne gizlenir). Akım yolu vurgusu simülasyondan gelir:
   her dal (su yolu ve RB, baz, kondansatör, emetör, LED; susturucunun bazı ve kollektörü) uçlarına
   giren akım 2 µA'in üstündeyse yeşil çizilir; akım yönü okları da yalnızca akım geçen dallarda. Akım
   geçmeyen parça grubu gri (prob kuru ve baz düğümü boş; transistör kesimde). Bu yüzden su probun
   altına inince kondansatörün bazı bir süre beslediği de görünür. Çizim renkleri tema belirteçleriyle
   (koyu temada okunur); su ve seviye renkleri sahneyle aynı. Tasarımdaki iki küçük düzeltme: Tüm devre
   çizimindeki LED'in yönü (anot RC'de, katot kollektörde; çizimde tersti) ve "Ortak prob" yazısı hazne
   duvarının dışına alındı. Telefonda panel tam ekran: başlık ve kapat, altında sekmeler; çizim
   açılışta ekran genişliğine sığar (iki parmakla yakınlaştırılıp kaydırılabilir). Testler: `katDevreleri` gerçek
   simülasyonla (%50 Kat 1 doyumda ve akımlar, kondansatörün boşalması, tek ışık %75 Q4 susturuyor,
   saf su). ios-kontrol'e panel maddeleri eklendi (178 madde).
3. **three.js sahnesi** (`barajScene.ts`, `BarajSahnesi3B.tsx`; başlangıç
   `docs/tasarim-v3/baraj-3b/main.js`): toprak bloğu, beton baraj (kesit yüzü koyu), taç yolu ve
   korkuluk, kontrol evi (içinde üç katlı devre kartı, klemens, 9 V pil), hazne suyu, mansap deresi,
   paslanmaz problar (renkli bilezik, grafit uç; yükseklikler tankınkiyle aynı: %12,5, 37,5, 62,5,
   87,5), beton içinde kablo kanalı ve dört kablo, üç lambalı ışık kulesi, evden kuleye kablo. Işık ve
   malzeme tezgâhla aynı dil (ACES, RoomEnvironment, MeshStandardMaterial, yumuşak gölge; çizici
   `bench3d/stage.ts`'ten). Kamera sabit: sahne alanının en-boy oranına göre README'deki ön ayarlardan
   seçilir (≥ 1,35 masaüstü, ≥ 0,85 devre açık, ≥ 0,66 tüm devre, altı telefon); lambalar, problar ve
   ev kadrajda kalmazsa kamera geri çekilir. Su seviyesi, ıslak problardaki elektroliz kabarcıkları
   (katotta daha çok) ve lambaların parlaklığı canlı; sahne yalnızca bir şey değişince çizilir
   (kabarcıklar akarken sürekli). HTML katmanı (3B noktaların izdüşümü): prob ve lamba numaraları,
   ıslak prob ucunda yeşil halka, "Ortak +9 V", su yüzeyi tutamağı (masaüstü; sürükle ya da oklar),
   yüzde ölçeği ve iyonlar (iyon açıklaması yalnızca iyonlar açıkken), lambalara 44 px'lik tıklama
   alanı (o katın devresi). Sahne tembel yüklenir; WebGL yoksa SVG çizimi (BarajSahnesi) kullanılır.
   ios-kontrol: kamera ön ayarları (desk / open / all / phone), tutamakla su yükseltme, %50'de
   kabarcıklar ve yalnız yeşil lamba (186 madde).
4. **İçini göster** (B6; `barajScene.ts` → `setXray`, `setInset`; katman `BarajSahnesi3B.tsx`):
   sahnenin sağ altındaki aç / kapa düğmesi (basılıyken koyu; telefonda da sağ altta). Basılınca beton,
   kesit yüzü, taç yolu, ev duvarları, çatı, camlar ve kablo kanalı yarı saydam olur, kenarları ince
   çizgiyle çizilir (`main.js`'teki `ghost()` ve `outline()`; yarı saydamken gölge düşürmezler); kamera
   eve ve kablo kanalına yaklaşır (ön ayar "xray"; problar, ev ve kanal kadrajda kalmazsa geri çekilir).
   Malzemeler ve kamera yaklaşık 0,7 s'de yumuşakça geçer; kamera yine kullanıcıya bırakılmaz. Beton
   içinde dört kablo (Prob 1 yeşil, 2 sarı, 3 kırmızı, ortak siyah) bağlantı plakalarından kanala girip
   yukarıda eve çıkar; yanında "Kablo kanalı · beton içinde" etiketi. Ev kesikli mavi çerçeveli; sağ
   üstte evin yakın planı (ön ayar "house"; aynı çizici sahnenin içindeki pencereye ikinci kamerayla
   çizer): "Kumanda evi", kartın her katında 1, 2, 3 numarası, "Devre kartı · 3 kat", "Klemens", "9 V
   pil", "Prob kabloları", "Lamba kablosu → kule". Masaüstünde pencere en çok 520 × 380 px, dar sahnede
   (telefon) üstte tam genişlik; pencerenin altında kalan ana görünüm etiketleri gizlenir (pencere aynı
   tuvale çizildiği için HTML onu örtemez). Su, kabarcıklar ve lambalar canlı kalır, seviye bu
   görünümde de değişir; tekrar basınca normal görünüme döner. WebGL yoksa (SVG çizimi) düğme yok.
   ios-kontrol: masaüstünde açma (kamera "xray", beton saydamlığı, kenar çizgileri, yakın plan ve
   etiketleri, su ayarı) ve kapatma; telefonda 44 px düğme ve tam genişlik yakın plan (189 madde).

### Föy parça modelleri (föy için 2. aşama)

Diyot, NPN, N kanallı JFET ve N kanallı MOSFET'te İnceleme panelinde bir **Model** seçimi var.
Yeni yerleştirilen parça föydeki modelle gelir; `model` özelliği olmayan (bu aşamadan önce
kaydedilmiş) devreler yukarıdaki genel modellerle aynen çalışır (`PartDef.legacyProps`). Model
değişince o modelin parametreleri de gelir (`modelPresets`; ör. BF245A'da I_DSS ve V_P);
parametreler sonra yine değiştirilebilir (öğrencinin ölçtüğü β ya da I_DSS).

| Model | Kaynak | Doğru akım | Yük depolama |
|---|---|---|---|
| 1N4001 | Vishay 1N4001 veri sayfası (tipik eğriler); τ_T LTspice'ın 1N4001 kartı | 10 mA'de 0,60 V, 100 mA'de 0,72 V (N ≈ 2,0, Is ≈ 1·10⁻⁷ A) | C_j0 = 30 pF, V_J = 0,4 V, M = 0,33; τ_T = 5,76 µs |
| BC107 | Central BC107 veri sayfası; kapasiteler NXP BC547B kartı (aynı yonga ailesi) | V_BE(2 mA) ≈ 0,65 V, β = 200 (110–450) | C_je = 13,6 pF, C_jc = 3,7 pF, τ_F = 0,44 ns (f_T ≈ 300 MHz) |
| BF245A | NXP SPICE kartı | I_DSS = 3,52 mA, V_P = −1,74 V, λ = 0,0177 | C_GS = C_GD = 2,2 pF, PB = 0,78 V |
| IRF510 | Yaygın MODPEX kartı (V_T, k); Vishay veri sayfası (kapasiteler, 25 V) | V_T = 3,83 V, k = 1,24 A/V², λ = 0,003 (varsayım) | C_GS = 165 pF; C_GD 25 V'ta 15 pF, C_DS 25 V'ta 66 pF (eklem biçiminde) |

- **Yük depolama:** SPICE'taki gibi boşluk yükü Q = C_j0·V_J/(1 − M)·(1 − (1 − V/V_J)^(1−M))
  (V > V_J/2'de doğrusal uzatma) ve difüzyon yükü Q = τ·I. Zaman adımında yamuk kuralıyla
  i = 2(Q(v) − Q_önceki)/h − i_önceki, iletkenliği 2C(v)/h (ilk adımda ve süreksizliklerden sonra
  geri Euler: i = (Q(v) − Q_önceki)/h; Fizik 4); bu katkı `stampNonlinear(sys, ctx)` içinde
  Newton-Raphson'a girer ([`junction.ts`](../src/sim/devices/junction.ts) → `ChargeState`).
  Doğru akım çözümünde (h = 0) yük akımı yoktur: kondansatörsüz devreler eskisi gibi tek
  çözümle kalır. Ölçülen akımlar son adımın yük akımlarını da içerir.
- **Sonuçları (testler: `tests/models.test.ts`):** 1N4001'de ±5 V kare dalga ters dönünce
  ≈ 3 µs boyunca ≈ −5,4 mA ters akım akar (genel modelde hiç akmaz); 1 MHz'te diyot doğrultmaz.
  BC107'li ortak emetörlü yükselteçte (10 kΩ'dan sürülen baz) kazanç 1 kHz'te ≈ 63 (Gummel-Poon
  kartıyla eski modelden ≈ %5 düşük), 100 kHz'te ≈ %25, 1 MHz'te ≈ %90 düşer (Miller etkisi). IRF510'lu kaynak dirençli
  yükselteçte (R_D = 10 kΩ, R_S = 1 kΩ) kazanç 1 kHz'te ≈ 9,8; C_GD yüzünden kutup ≈ 420 kHz
  (R_S transistörü akım kaynağı gibi yaptığından C_DS'in etkisi neredeyse yoktur).
- **İhmal edilenler:** 1N4001'in seri direnci (≈ 0,05 Ω; föy devrelerinde akım 10 mA'i
  geçmez) ve ters kırılması (50 V); BF245A kartının 9 Ω'luk drain/source dirençleri; IRF510'un
  iç dirençleri (≈ 0,5 Ω). Bunlar için parçaya iç düğüm
  eklemek gerekir; föydeki akımlarda fark ölçüm belirsizliğinin çok altında.

### Yeniden tasarım (2026-10)

Arayüz `docs/tasarim/` altındaki tasarıma göre 9 aşamada yeniden yazıldı; hesap ve veri mantığı
(`src/sim`, `src/model`), otomatik kayıt, paylaşım bağlantısı ve JSON sürüm 1 değişmedi.

- **Düzenler:** < 900 px telefon (yükseklik < 500 px ise yatay telefon: yan panel ve dikey çubuk),
  ≥ 900 px dokunmatik tablet, fareyle 900–1279 px sıkışık masaüstü (kütüphane şerit), ≥ 1280 px
  masaüstü. Dokunmatik ve kısa (< 500 px) ekranda genişlik 900 px'i aşsa da telefon düzeni.
- **Devrenin adı:** açık örneğin adı, yoksa "Devrem" (boş devrede "Yeni devre"); yalnızca arayüzde,
  JSON'a ve bağlantıya girmez.
- **Ölç düzeni (masaüstü):** Oynat'tan sonra rafta cihaz varsa raf büyür; kütüphane ve İnceleme
  paneli olduğu gibi açık kalır (Oynat panelleri kapatmaz).
- **Osiloskop kipleri:** modeldeki üç kip (A ve B, A + B, X-Y); tasarımdaki tek kanal kipleri yok.
- **Hatalar:** yanan LED ve kısa devre arayüzde hata olarak gösterilir; "R1'i … yap" önerisi
  yalnızca LED'e tek direnç seri bağlıysa (arada ampermetre olabilir) çıkar. Önerilen değer
  (V − V_f) / 20 mA'nın bir üst E24 değeridir.
- **Telefon:** panel sekmeleri (Örnek / Devre ya da Ölçümler / Mesajlar) yarım boyda görünür;
  zincirle ekleme saat yönünde döner (pil → direnç → LED); −/+ direnç ve sığada E12, gerilimde
  0,5 V (2 V'un altında 0,1 V), diğerlerinde 1-2-5 adımıdır.
- **Tablet:** cihazlar İnceleme panelinin Cihazlar sekmesindedir; tuvaldeki "Cihaz rafı" düğmesi
  o sekmeyi açar.
- **Ayarlar:** düğüm gerilimleri, akım noktaları, elektron akışı, renk ölçeği, direnç sembolü.
  Koyu tema ve projeksiyon kipi sonraki işlere bırakıldı.
- **Tam ekran (kullanıcı isteği, masaüstü ve tablet):** köşeli simgeli düğme artık devreyi
  sığdırmaz; tarayıcıyı tam ekrana alır (F11 gibi, Fullscreen API; `src/editor/fullscreen.ts`) ve
  yalnızca devre şeması kalır: sol (kütüphane; tablette Parça / Bağla şeridi) ve sağ (İnceleme
  paneli) gizlenir. Üst çubuğun iki ucunda çıkan düğmeler (basılı = açık) panelleri istenince
  açar; Alt+1…3 ve tabletteki "Cihaz rafı" düğmesi sağ paneli kendiliğinden açar. Girmeden önce
  devre sığdırılır, böylece genişleyen tuvale yeniden sığar. Esc (tarayıcının çıkışı) ya da aynı
  düğme kipi kapatır, paneller geri gelir. Üst çubuk, raf ve simülasyon çubuğu yerinde kalır.
  Tarayıcı tam ekranı desteklemiyorsa yalnızca paneller gizlenir. Sığdırma ayrı düğmeye
  (çerçeve içinde kutu simgesi) taşındı, Shift+1 aynı. Telefonda değişiklik yok (iPhone Safari
  sayfaları tam ekrana almaz; ⋯ menüsündeki "Ekrana sığdır" kaldı).

### Örnekler

- **Örnekler penceresi (2026-11-05'te sadeleşti):** Üst çubuktaki "Örnekler" düğmesi açar.
  Masaüstünde ≈ 1160 px'lik pencere: başlık satırında arama ("/" tuşu odaklar) ve toplam devre
  sayısı; solda 264 px yan liste (Akdeniz Üniversitesi logosu, klasörün grupları numarasıyla:
  Deney 1–9, P baraj projesi, ! arıza bulma; çizgi, "Genel" ve genel gruplar). Sağda bütün gruplar
  tek kayan listede: grubun üst yazısı (DENEY N, PROJE, ARIZA BULMA), föydeki adı ve amaç cümlesi;
  kartlarda devrenin küçük şeması (simülasyonsuz `CircuitView`; kart görünür olunca çizilir,
  önbellekte kalır), şekil çipi ya da "Föyde yok · ek", başlık, tek satırlık cümle
  (`tr.examples.cues`) ve "Tahtada kur". Yan listeye tıklayınca içerik o gruba kayar, kaydırınca
  görünen grup vurgulanır; açık örnek "Açık" çipiyle işaretlidir, pencere ona kayarak açılır.
  Telefonda iki adım: ana ekranda arama, açık örneğin satırı, Akdeniz kutusu ve genel gruplar;
  gruba dokununca o grubun kartları. Arama başlıkta, cümlede, açıklamada, grup adında ve devredeki
  parçaların adlarında (ör. "zener", "555") Türkçe karakterlere duyarsız arar
  ([`src/editor/examplesIndex.ts`](../src/editor/examplesIndex.ts)). Uzun açıklama, "Ne işe yarar?"
  ve "Günlük hayatta" listede değil, açılan örneğin defter kartındadır. Gruplar ve sıraları
  [`src/examples/index.ts`](../src/examples/index.ts) içindedir; iOS kuralı gereği pencere açıkken
  tuvalin `touch-action` değeri kaldırılır (pencere parmakla kaydırılabilsin).
- **Gruplar:** Temel devreler (görevdeki beş örnek, "Ampermetrenin etkisi", "Kare dalga ile RC",
  "RL devresi", "Bobin ve serbest geçiş diyotu"),
  Laboratuvar cihazları ("Toprak tuzağı") ve Fizik 2. sınıf Elektronik Laboratuvarı föyünün
  dokuz deneyi (föy 3. aşama; eski genel laboratuvar örneklerinin yerine), en sonda "Proje · Baraj
  su seviyesi uyarısı" (iki devre; bkz. baraj bölümleri). Föy örneklerinde
  föydeki parçalar (1N4001, BC107, BF245A, IRF510, föydeki direnç ve kondansatör değerleri) ve
  laboratuvar cihazları (fonksiyon üreteci, iki çıkışlı DC güç kaynağı, osiloskop) kullanılır:

  | Deney | Örnekler (föydeki şekil) |
  |---|---|
  | 1 Diyot karakteristikleri | 1N4001 doğru akımda (Şekil-2: güç kaynağı, ampermetre, voltmetre 1 kΩ'un uçlarında); 1N4001, 5,6 V zener ve LED X-Y'de (Şekil-3) |
  | 2 Doğrultucular | Yarım dalga, 1 kHz + 1 / 22 / 470 µF ve R_L = ∞ (anahtarlarla; Şekil-4a); dört 1N4001'lik köprü, 100 kΩ (Şekil-5a) |
  | 3 Kenetleyici ve katlayıcılar | Negatif ve pozitif kenetleyici (2,2 µF, 10 kΩ; Şekil-9a, b); tam dalga katlayıcı, iki 1N4001 + iki 10 µF (Şekil-10) |
  | 4 Kırpıcı devreler | Şekil-13a–d: seri kırpıcı; 4 V öngerilimli paralel kırpıcı; 3 V ve 2 V'luk iki diyotlu iki devre (iki pil; laboratuvarda güç kaynağının iki çıkışı) |
  | 5 FET karakteristikleri | BF245A (Şekil-15): V_DD ve V_GG güç kaynağından, I_D ampermetreyle, V_DS voltmetreyle |
  | 6–8 Yükselteçler | BF245A (Şekil-17: R_D = 2,7 kΩ, R_g = 10 kΩ, kazanç ≈ 10,1), BC107 (Şekil-18: R_B = 10 kΩ, R_C = 1 kΩ, kayma 0,98 V, kazanç ≈ 16,3), IRF510 (Şekil-21: R_g = 10 kΩ, R_D = 1 kΩ, R_S yok, kayma 3,907 V) |
  | 9 Transistör anahtar | BC107, R1 = 10 kΩ, R2 = 1 kΩ, LED kollektörde (Şekil-24) ve emetörde (Şekil-25); üretecin TTL çıkışı, 1 Hz |

  Föyde olmayan ama deneyin konusunu sürdüren örnekler (Schottky, KBP307 köprü, tristör ve
  yükselteçlerin eski kuplajlı / R_S'li devreleri) "Föyde yok · ek" etiketiyle deney grubunun
  sonundadır.
- **Föy kartları (2026-11-05):** Föydeki örneklerin defter kartı ayrı düzendedir: başlıkta
  "Deney N · Şekil-M"; Amaç, Teorik bilgi (katlı; föydeki formüller ve denklem numaraları,
  transistörün bacak bağlantısı), Adımlar ve sorular (tek liste: her adımda föydeki metin adım
  numarasıyla, 2a/2b gibi alt maddeler ayrı satır; altında "Simülasyonda:" satırı; adımın sorusu
  varsa altında kapalı "Cevabı göster") ve Günlük hayatta. Bir deneyin birden çok şekli varsa her
  şeklin kartında yalnızca o şekle ait adımlar bulunur. Örnekler penceresinde
  her deney grubunun başlığının altında tek cümlelik amaç var. Metinler tipli yapıda
  [`src/i18n/foy.ts`](../src/i18n/foy.ts) içindedir; ek örnekler ve föy dışı örnekler eski düzende
  (açıklama, "Ne işe yarar?", "Günlük hayatta") kalır.
  - **Kaynak:** Elektronik Lab. Deney Föyü (21 sayfa, dokuz deney; depoda değil). Adımların metni
    föyden alıntıdır (yazım hataları düzeltildi); amaç, teorik bilgi, "Simülasyonda:" satırları ve
    cevaplar föyün anlamı ve sayılarıyla yeniden yazıldı. Föydeki hatalar düzeltildi: Deney 6'da "IDDS" → I_DSS, "Şekil.1" →
    Şekil-17; Deney 4'te çıkışın anlık değeri υ_ç = υ_g − V_G (föyde υ_T − υ_G, yani tepe değeri);
    Deney 8'de V_T "I_D'yi sıfır yapan" gerilim. Deney 8'in (9) formülünün υ_GS = 0'da kutuplanan
    azaltmalı tip için olduğu, IRF510'da K_υ = 2K(V_GS − V_T)R_d olduğu not edildi.
  - **Bacak bağlantıları** föydeki şekillerle (Şekil-16, 19, 22) ve kataloglarla karşılaştırıldı:
    BC107 (Central: 1 E, 2 B, 3 C) ve IRF510 (Vishay: G D S) föyle aynı; BF245A'da föy 1 kapı,
    3 drain derken Philips kataloğu 1 drain, 3 kapı der (kartta not olarak).
  - **Testler** ([`tests/foy-deney.test.ts`](../tests/foy-deney.test.ts)): föyün iskeleti (dokuz
    deney, şekiller, adım numaraları ve hangi adımların sorusu olduğu) testte ayrıca yazılıdır;
    bir deneyin amacı, teorik bilgisi, bir adımı ya da bir sorunun cevabı eksikse test düşer.
    Cevaplardaki her sayı testte simülasyonla ölçülür; cevap metnindeki sayı okunup ölçülen
    değerle, yazıldığı basamağın yarısı kadar toleransla karşılaştırılır (2 basamakta ±0,006).
    Böylece yuvarlama sınırındaki bir ölçüm (ör. −9,525) platforma göre farklı yuvarlansa da test
    düşmez.
- **Föyün belirtmediği ayrıntılarda varsayımlar:**
  - **Zener:** Föy değerini vermiyor. Düzeni en çok benzeyen föyler (Bilecik ve Bandırma: 1N4001,
    LED ve zener, 1 kΩ) 5,6 V (1N4734A) kullanıyor. Föydeki 5 V genlik bu zeneri kırmadığı için
    örnekte üreteç 20 V tepe-tepe (nedeni föy kartındaki soruda).
  - **Kenetleyici ve kırpıcılarda genlik:** Föy vermiyor; kenetleyicide 10 V, kırpıcılarda kırpma
    seviyelerini aşsın diye 20 V tepe-tepe.
  - **Genlikler:** Föydeki "~0,5 V", "~0,1 V" yükselteç girişleri üretecin ön panelindeki gibi
    tepe-tepe alındı.
  - **Çalışma noktaları:** Şekil-18 ve Şekil-21'de kuplaj kondansatörü yok; bazın ve kapının DC
    gerilimini üretecin DC kayması verir (föyde "osilatörün DC-ofset düğmesi").
  - **Tasarım ödevleri** (JFET'te V_DD, R_D, R_g; BJT'de R_B ve R_C) için birer çözüm konuldu;
    formülle hesap ve ölçülen kazanç föy kartındaki 1. sorunun cevabında.
  - **Referans toprak:** Föyün bazı şekillerinde toprak yok; her örnekte tek toprak kuralı için
    dönüş hattına bir referans toprak kondu.
- **Kuplajlı BJT yükseltecinde (ek örnek)** kuplaj kondansatörünün başlangıç gerilimi çalışma
  noktasındaki V_BE'dir (2,2 MΩ üzerinden dolması 22 s sürerdi); Oynat'a basınca kararlı çalışma
  görülür.
- **Kullanılmayan cihaz çıkışları:** Üretecin kullanılmayan OUT ya da TTL çıkışı ve güç
  kaynağının iki ucu da boş olan çıkışı "boşta uç" uyarısı vermez (tek ucu bağlı çıkış uyarır).
- **Osiloskobun AC kuplajı** artık girişte 1 MΩ ile seri ≈ 16 nF'lık kuplaj kondansatörü gibi
  davranır: doğru akım çekmez. Önceden AC kuplajda da 1 MΩ doğru akımda devreyi yüklüyordu;
  sabit öngerilimli BJT'nin bazına bağlanan prob baz akımının ≈ %12'sini çalıyordu.
- Devreler `src/examples/*.json` dosyalarında, metinleri (başlık, açıklama, ne işe yarar, günlük
  hayatta) `i18n/tr.ts` içindedir; föy kartlarının amaç, teorik bilgi, adım ve soruları
  uzunlukları yüzünden ayrı dosyada, `i18n/foy.ts`.
- **Ne işe yarar ve günlük hayatta (kullanıcı isteği, 2026-10-17):** Örneklerdeki tahmin sorusu,
  isteğe bağlı tahmin alanı ve Oynat'la açılan cevap kaldırıldı. Örnek sekmesinde kurulum
  açıklamasının altında iki bölüm var: "Ne işe yarar?" (devrenin işlevi, dayandığı yasa — Ohm,
  Kirchhoff, Faraday ve Lenz, diyot denklemi vb. —, simülasyonda görülen sayılar ve denenecek
  değişiklikler) ve "Günlük hayatta" (devrenin gerçek cihazlarda nerede kullanıldığı). Şeritteki
  yönlendirme "Örnek açık: ne işe yaradığı Örnek sekmesinde; çalıştırmak için Oynat'a bas" oldu ve
  ilk Oynat'ta kalkar. Baraj sayfasının kendi "Soru" şeridi ders düzeninin parçası olduğu için kaldı.
- **Şemalar sıfırdan yeniden çizildi (kullanıcı isteği, 2026-10-17):** Eski şemalarda föy ve baraj
  devrelerinin çoğunda devre başına 3–9 toprak sembolü vardı; dönüş akımı aralarındaki kesikli
  "toprak hattı" üzerinden, şemada görünmeden dönüyordu (köprü doğrultmaçta osiloskobun COM'u
  yalnızca bir toprak sembolüne bağlıydı). Yeni kurallar:
  - Her akımın dönüş yolu kablodur ve her devrede kapalı döngüler görünür (Kirchhoff yasaları);
    devre başına **tek toprak sembolü**, ortak dönüş hattında. Toprak hattı yalnızca, bilerek iki
    cihaz toprağı arasında kurulan "Toprak tuzağı"nda çizilir.
  - Cihazların COM uçları ortak hatta kabloyla bağlanır (prob toprak klipsi devrenin ortağına
    takılır); güç kaynağının − ucu ortak hatta döner.
  - Osiloskopta **A kanalı giriş, B kanalı çıkış** (yükselteçlerde ve transistör anahtarda önceden
    tersiydi; volt/bölme ve tetik buna göre değişti).
  - Kablolar dik; kablo bir parçanın gövdesinden geçmez, parçalar üst üste binmez, yazılar kablolara
    değmez. **Kesişme** yalnızca topolojik olarak kaçınılmaz olduğu yerde: yükselteçlerde ve
    transistör anahtarda osiloskobun giriş kablosu besleme hattını keser (transistör, osiloskop ve
    besleme giriş, çıkış ve ortak düğümün üçüne birden bağlıdır: K3,3, düzlemde kesişmesiz
    çizilemez); JFET karakteristiğinde güç kaynağının uç sırası yüzünden ortak hat kapı kablosunu
    keser; barajda her seviye bandı hazneden V_CC rayına uzanan bir duvar olduğundan ortak bara iki
    RC bağlantısını keser (tek ışıkta susturma transistörlerinin beslemesi de birer prob kablosunu).
    Bu örneklerin açıklaması "Dolu nokta olmayan kablo kesişmeleri bağlı değildir" der.
  - X-Y ölçümünde ve köprü doğrultmaçta osiloskop döngünün içindedir: üç prob kablosunun sırası
    (A, B, COM) ancak böyle kesişmesiz bağlanır. Köprüde üretecin COM'u köprünün altından dolaşıp
    sağ kolun ortasına gelir.
  - Çift yönlü kırpıcıda güç kaynağı yerine iki pil (3 V ve ters bağlı 2 V): iki çıkışlı güç
    kaynağının uç sırası (1+, 1−, 2+, 2−) bu kırpıcıyı kesişmesiz çizdirmiyor; açıklama
    laboratuvardaki karşılığını söyler.
  - Föy değerleri, parça adları (baraj sayfası RBn, Cn, RPn, Qn, LEDn, RCn ile bantları bulur) ve
    bütün sayısal sonuçlar aynı kaldı; fizik testlerinin hepsi yeni şemalarla geçti. Baraj
    şemaları dikeyde sıkıştırıldı (bantlar 26 birim arayla, pil ve toprak sağ altta).
  - Kalıcı denetim: `tests/examples-sema.test.ts`. Eski şemalarla çalıştırıldığında 29 örneğin
    19'unda hata bulur (çoklu toprak, toprak hattından dönen akım), yenilerde geçer. Tarayıcıda
    (Edge, ×1 hız) bütün örnekler gerçek zamanı tutar; çift yönlü kırpıcı aynı oturumda eski
    şemayla 15–23, yenisiyle 44–51 fps (çözücünün adım sayısı aynı).
- Elle hesabın temiz çıkması için örneklerdeki pillerin iç direnci 0'dır (açıklamada "ideal"
  yazar). Her örneğin metnindeki sayılar `tests/examples.test.ts` ve `tests/examples-lab.test.ts`
  ile simülasyona karşı doğrulanır.
- Örnek yüklenince görünüm, sol üstteki örnek kartının kapladığı alan boş kalacak şekilde
  devreye sığdırılır (telefonda kartın altına).

## Lisans notu

Bu projenin kodu sıfırdan yazıldı. Falstad CircuitJS1 (GPL) ve PhET Circuit Construction Kit
(GPL) kaynak kodlarından hiçbir şey kopyalanmadı ya da uyarlanmadı. Sitede başka bir simülatörün
adı, logosu ya da ekran görüntüsü kullanılmaz.

### ngspice karşılaştırması (2026-10-27)

ngspice'ın kaynak kodu (açık kaynak, 2026-10-26 sürümü) motorla ve aygıt modelleriyle satır satır
karşılaştırıldı; bulunan hatalar düzeltildi (testler: `tests/ngspice-karsilastirma.test.ts`,
`tests/scope-yakalama.test.ts`, `tests/canli-olcum.test.ts`):

- **MOSFET gövde diyodu** yoktu (`mos1load.c`'de bulk diyotları hep var): V_DS < 0'da kanal
  açılıyordu (IRF510, −5 V / 10 Ω: −4,1 V ve 90 mA yerine şimdi −0,81 V ve 0,42 A).
- **Ters aktif BJT** "kesim" görünüyordu; artık "Ters aktif" bölgesi var.
- **exp sınırının ötesinde iletkenlik** (üs > 80) akımın türevinden (1 + üs − 80) kat büyüktü
  (`safeExpSlope`); sonuç aynı, Newton daha hızlı yakınsar.
- **Osiloskop, küçük zaman/bölmede** (≤ 100 µs/b) tetiklenemiyor, birkaç noktadan düz çizgi
  çiziyor ve her adımda 2000 kovayı yeniden yazdığı için kare hızını düşürüyordu. Kayıt artık
  tetik sinyalini her ölçümde izler; tetik kenarı motorun olay mekanizmasıyla adımın içinde
  bulunur ve bir ekran ince adımlarla (ekranın 1/250'si) yakalanır. Arayüz kaydı karede bir
  yeniden kurar. Frekans tetik kesimlerinden ölçülür.
- **Canlı ölçümler** kare anındaki anlık değerdi; AC'de ve salınan devrelerde okunamıyordu.
  Motor gösterilen parçaların ölçüm ve durum yapraklarını her adımda tümler (`sim/watch.ts`);
  arayüz 0,4 s'lik pencerelerde salınan değeri "≈" ile etkin değer ya da ortalama olarak, gidip
  gelen durumu "Yüksek ⇄ Düşük" olarak gösterir (`editor/liveReadout.ts`). NaN ve sonsuz değer
  "hesaplanamıyor" yazar. 2026-10-29: fonksiyon üretecinin kartındaki "Çıkış (OUT − COM)" satırı
  anlık değeri gösteriyordu (AC'de her karede −5 … +5 V arası zıplıyordu); artık aynı kuralla
  (`stableValue`). Gerilim ve akımın etkin değeri yalnızca ağırlıkla tek kutuplu değerde
  (|ortalama| ≥ 0,2 × etkin) ortalamanın işaretini alır; simetriğe yakın AC işaretsizdir (diyotlu
  yükte ortalama hafif negatif olduğu için "≈ −3,46 V" yazıyordu).
  Aynı gün: tuvaldeki düğüm gerilimi etiketleri ve kablo seçiliyken panel AC devrede karenin
  ortalamasını gösteriyordu; bir kare (1/60 s) tam sayıda periyot içermediği için kareden kareye
  oynuyordu (1N4001 X-Y örneğinde −1,19 … −1,52 V). Artık 0,4 s'lik pencere (`NodeWindow`):
  salınan gerilim "≈ ortalama" (etikette ve panelde), panelde altında pencerenin en düşük ve en
  yüksek değeri; sabit ya da tek yönde değişen gerilim canlı. Uçlar motordan, her kabul edilen
  adımda (`voltageRangeAt`; yalnızca sayaç, fiziğe etkisi yok); AC kaynaksız devrede (hızlı 555)
  karede bir anlık değerden. Osiloskobun ekran altı ölçümleri (tepe-tepe, etkin, frekans) da
  pencere boyunca sabit (son hane karede bir titriyordu); iz her karede güncellenir.
  2026-10-30: ölçü aletinin okuması yerden yere farklıydı (555 örneğinde duraklatılmışken 3B etiketi
  4,458 V, defter kartı 4,902 V, 3B aletin ekranı "– – –"): şema göstergesi her karede, defter kartı
  ve 3B etiketi ayrı 250 ms'lik saatlerle, 3B ekranı ham değerle besleniyordu; ekranın 0,1 s'lik
  çizim sınırı duraklatınca son değeri atlıyordu. Artık okuma karede bir kez hesaplanır
  (`meterReadings`, `SimFrame.meterTexts`): 0,25 s'de bir (multimetre gibi) ve duraklatınca hemen
  yenilenir; şema göstergesi, defter kartı (kapalı ve açık kartın Gösterge satırı), 3B etiketi ve
  3B aletin ekranı aynı metni gösterir; salınıyorsa başında "≈". Kapalı kartlar okumayla birlikte
  yenilenir (`readoutTick`). 3B ekranlar sıklık sınırına takılan değişikliği bekletir, sonra çizer.

Kalan dört fark da ele alındı (2026-10-27; testler `tests/ngspice-karsilastirma.test.ts`,
`tests/gummel-poon.test.ts`, `tests/dc-homotopi.test.ts`; kıyas `scripts/tarama/qrr.tarama.ts`):

- **Kırılma noktasından sonra adım** (`dctran.c`): kenara denk gelen adımdan sonraki ilk adım
  0,1·min(önceki adım, sonraki kenara kalan süre); kenardan önceki son iki adım eşitlenir.
  1N4001, ±5 V 10 kHz kare: ters toparlanma yükü −%7,2 yerine −%3,1 (sıkı toleranslı ngspice'a
  göre; varsayılan ayarlı ngspice'ın kendi tümleme noktalarıyla aynı ölçüt +%138), RC'de
  reddedilen adım 93 → 0.
- **Eklem yükünün hata denetimi** (`cktterr.c`): uygulandı ve ölçüldü, **benimsenmedi**. Kare
  dalgada ters toparlanma yükünü −%3,1'den −%0,5'e getiriyor, sinüste fark yok (≈ %6; ngspice
  varsayılanı %9,4); örneklerde doğruluk değişmiyor (katlayıcı, kenetleyici zaten %0,01–0,06)
  ama toplam süre %6,6, gerilim katlayıcıda adım sayısı 2 kat artıyor. Örneklerde hızlı kare
  dalgayla sürülen 1N4001 olmadığı için gerilim tabanlı denetim kaldı.
- **BJT Gummel-Poon** (`bjtload.c`): BC107 kartın tam doğru akım modeliyle (ISE/NE, ISC/NC,
  IKF/IKR, VAR, NF/NR; FC = 0,9579). 2 mA'de h_FE ≈ β, 100 mA'de ≈ %30 düşük; ters Early
  gerilimi taşıma akımını ≈ %2,5 azaltır. BC107 yükselteç örneği: I_C 1,1 → 1,05 mA, kazanç
  215 → 204, 1 MHz'te 150 → 127 (FC ileri kutuplu C_je'yi büyütür). ngspice çapraz testi artık
  BC107'yi tam kartla karşılaştırır. Eski BC547B ve PNP modeli değişmedi (kayıtlar aynı sonucu
  verir). Seri dirençler (RB, RE, RC) iç düğüm gerektirdiği için yok.
- **DC çalışma noktası** (`cktop.c`): doğrudan Newton yakınsamazsa dinamik gmin adımlama (her
  düğüme 1e-3 S'ten gmin'e, başarısız adımda geri dönüp çarpanı küçülterek), o da olmazsa
  uyarlanır kaynak adımlama (%10'dan, başarısızlıkta artış yarıya). Bilinen zor devrelerin
  (mandal, 20 LED / 100 V, Darlington / 1000 V, diyot köprüsü / 1000 V) hepsi düz Newton'la da
  yakınsıyor; yollar güvenlik ağıdır ve tek başına aynı çözümü bulduğu sınanır.

### Hata taraması ve optimizasyon (2026-10-27)

İki tarama betiği (olağan testlerle çalışmaz; uzun sürer, rapor yazar):

- `npm run tarama:motor` (`scripts/tarama/motor.tarama.ts`): 51 örneğin her biri arayüz gibi kare
  kare 2 s çalıştırılır; sonra her parçanın her sayısal özelliği uçlara (kaydırıcı aralığı ya da
  değerin 1/1000'i ve 1000 katı) çekilip devre yeniden çalıştırılır (626 çalıştırma). Aranan:
  istisna, Newton'un yakınsamaması, NaN/∞, "hesaplanamıyor" yazan bilgi kutusu, çalışma anı
  uyarısı, gerçek zamana yetişemeyen kare; örnek başına iş yükü (motor sayaçları: kabul, ret,
  Newton yinelemesi, olay). `TARAMA_HIZLI=1` yalnızca profil, `TARAMA_ORNEK=a,b` seçili örnekler.
- `npm run tarama:site -- <adres> <klasör>` (`scripts/tarama/site-tarama.mjs`): iki sayfa
  masaüstü ve telefonda; 51 örnek oynatılıp her parçası seçilir. Konsol/sayfa hatası, başarısız
  istek, sayfa kayması ve yatay taşma, adsız denetim, telefonda 44 px'ten küçük dokunma alanı,
  bilgi kutusunda NaN/∞/"—"/"hesaplanamıyor", tetiklenmeyen osiloskop, kare hızı.
- `scripts/tarama/kiyas.ts`: optimizasyonun öncesi/sonrası (paketlenip Node'da, tarayıcı yükü
  olmadan; eski sürüm `git worktree` ile).

**Bulunan ve düzeltilen hatalar:** uç değerlerde 21 Newton çöküşü (hepsi ilk adımda). Güç
kaynağının tanh akım sınırlayıcısı CV ile CC arasında döngüye giriyordu (tanh değişimi
yinelemede 0,5 ile sınırlı); op-amp'ın iki tanh katı doyumda ±1600 V'luk ikili döngüye giriyordu
(doğrusallaştırma noktası kısaltılır; ters dönen salınım penceresi rayların ortasında birleşir).
Kalan 2 çöküş gerçekçi olmayan değerlerde (325 kV şebeke, 5 kV buzzer beslemesi). Site
taramasında hata yok (atlama bağlantıları odakta 44 px yapıldı).

**Optimizasyon** (51 örnek, 3 s, kare kare; simülasyon saniyesi başına hesap süresi):

| | önce | sonra |
|---|---|---|
| toplam (51 örnek) | 7220 ms | 4827 ms (−%33) |
| hoparlör | 1405 ms | 62 ms |
| 555 ile ses | 1060 ms | 152 ms |
| buzzer ve sıcaklık | 248 ms | 41 ms |
| çift yönlü kırpıcı | 618 ms | 476 ms |
| gerçek zamana yetişemeyen örnek | 2 | 0 |

- Ses örnek tamponu her adımda baştan kırpılıyordu (O(n²)); toplu kırpma.
- Ret eşiği ve küçültme ngspice gibi (`ckttrunc.c`): öngörülen adım 0,9·h'den küçükse ret,
  reddedilen adım öngörülen boyuta (yarıya değil).
- LU ayrıştırması seyrek (pivot satırının sıfır olmayan sütunları; sonuç aynı).
- Topoloji (asılı düğümler, köprü uçları) iletken grupların imzası değişmedikçe yeniden
  hesaplanmaz (555'in her olayında Tarjan yapılıyordu).
- Arayüzde kare bütçesi adım sayısıyla değil hesap süresiyle (10 ms): küçük adım isteyen devre,
  bilgisayar yetiştirdikçe "yetişemiyor" uyarısı almaz.

### Telefon hızı (2026-11-07)

Kullanılabilirlik taraması: 4 kat yavaşlatılmış işlemcide (iPhone 13 öykünmesi) 81 örneğin 34'ü 20 kare/s'nin
altındaydı; AC kaynaklı föy deneyleri 5–7 kare/s, kare başına 150–300 ms'lik uzun görevler. Neden: süre
sınırı yalnızca adım sayısı sınırı da dolunca uygulanıyordu (`overCount && outOfTime`); yavaş işlemcide
adım sınırına gelinmeden kare uzuyordu.
- Süre sınırı kesin: süre bitince kare kesilir; adım sayısı bütçesi süre kaldıkça en çok 4 katına kadar
  aşılabilir (eskisi gibi).
- Sınırın değeri cihaza göre: gerçek zamana yetişmek için gereken hesap süresi (1 ms'lik simülasyonun
  ölçülen hesap süresiyle, %50 paylı; en az 10, en çok 25 ms): yetişebilen bilgisayarda kare kesilmez,
  masaüstü eskisi gibi. Kare aralığı (yumuşatılmış) 26 ms'yi aşınca sınır kısalır (en az 2 ms): kare hızı
  30/s'nin altına düşmez. Yalnızca sabit 10 ms'lik kesin sınır masaüstünü de yavaşlatıyordu: 144 Hz'lik
  ekranda (karede 6,9 ms simülasyon) ağır kırpıcılar gerçek zamanın %56–86'sında kalıyordu.
  Profil: 4 kat yavaşta karenin yarıdan fazlası çizim (React ≈ %16, tarayıcının stil/boyama işi ≈ %40);
  ağır devrelerde (D flip-flop, adaptör) çizim tek başına 21–27 ms.
- Hesap payı tabanı (2026-11-08): çizim tek başına çok uzunsa (tahmini 50 ms'yi aşınca açılır, 45 ms'nin
  altına inince kapanır) hesabı kısmak kare hızını artırmaz, yalnızca simülasyonu durdurur: hesap payı kare
  süresinin %40'ının altına inmez (8 kat yavaşta frekans bölücü). Çizim tahmini karenin hesap dışındaki bütün
  işidir (kare verisi, React, boyama, GC), 80 ms'de kırpılır ve yavaş yumuşatılır. Eşik bilerek 33 ms'nin
  (30 kare/s) üstünde: 33/38 ms'lik eşikte 4 kat yavaşta çizimi ≈ 30 ms olan lojik devreler gürültüyle tabana
  girip 25 kare/s'ye düşüyordu. Taban her zaman uygulanınca (deneme) iki hedef de tutmuyordu: frekans bölücü
  26,4, yürüyen ışık 25,3 kare/s; baraj sahnesinde de hesap payı zaten ≈ %37 olduğu için su hiç hızlanmadı.
- Sınırda kalan örnek: D flip-flopla frekans bölücü 4 kat yavaşta çizimle sınırlı (hesap en altta, 2 ms; çizim
  ≈ 30–32 ms; osiloskop yolunun yazılması toFixed yerine hızlı yuvarlamayla). 2026-11-07'de 33,7 kare/s üstünde
  ölçülen sürüm (eaac920) 2026-11-08'de aynı makinede art arda 28,7–29,6 veriyor: makinenin durumu ölçümü
  ±%15 oynatıyor; bu örnekte pay yok.
- Baraj sayfası `'progress'` önceliğiyle (useSimulation'ın son parametresi): suyun yükselişi dersin kendisi,
  düzenleme yok; kare hızı korunmaz, hesap gerçek zamana yetişmeye çalışır (en çok 200 ms: 100 ms'lik karenin
  simülasyonu %50 paylı sığsın; süre sınırı yine kesin). 4 kat yavaşta baraj devresi 1 ms simülasyon için
  ≈ 1,15 ms hesap istiyor (gerçek zamana yetişemez): main'de 10 kare/s'de hesap payı ≈ %80, 'smooth' öncelikle
  33 kare/s'de ≈ %37 ve su 8 s'de %57 yerine %37'ye çıkıyordu. Tavan 80 ms iken main'in 2–3 puan gerisindeydi.
  Şimdi main'le aynı ya da önünde (telefonda "Seviye 1" sonrası 9 s'de %47–50, masaüstünde Doldur'dan 8 s
  sonra main %50, dal %56).
- Hesap hızı tahmini (1 ms simülasyonun hesap süresi) artınca hemen, azalınca yavaş izlenir: su dururken
  devre ucuz, doldurma başlayınca ağırlaşır; yumuşatılarak izlenince ilk saniyelerde hesap kısılıyordu
  (telefondaki "Seviye 1" maddesi bir koşuda 9 s'de %27'de kaldı).
- Uyarı metni: "Simülasyon gerçek zamana yetişemiyor: devre bu cihaz için ağır ya da frekans yüksek. Süre
  daha yavaş akar ama sonuçlar doğru kalır. Hızı düşürebilir ya da osiloskopta Oto’ya basabilirsin." Çözüm
  simülasyon zamanında doğru kalır (adımlar hata denetimiyle seçilir, kesilen kare yalnızca kalan süreyi atlar;
  `tests/kare-butcesi.test.ts`). Ölçü aletlerinin ≈ okumaları, kablo değerleri ve görev hedeflerinin ortalaması
  2026-11-09'dan beri simülasyon zamanındaki pencerelerde toplanır (`liveReadout.ts`): pencere DISPLAY_WINDOW ×
  hız simülasyon saniyesi; normal akışta gerçek zamanda yine 0,4 s, geride kalınca okuma geç gelir ama aynı
  simülasyon süresini kapsar (`tests/canli-olcum.test.ts`). Önce gerçek zamanlı 0,4 s'lik pencerelerdi: çok
  geride kalınca bir periyottan kısa simülasyon süresi kapsanıyor, ortalama ve etkin değer yanlış çıkıyordu
  (bu yüzden cümle bir süre çıkarılmıştı). METER_REFRESH (saniyede 4 okuma), osiloskop ölçüm satırlarının
  tutulması ve analiz grafiğinin yenilenmesi gerçek zamanda kalır: yalnızca gösterimin yenilenme hızı, okunan
  değer son tamamlanan pencereden gelir.
- Bedeli: ağır devrede ilk okuma gecikir. 4 kat yavaş masaüstünde BJT yükselteci (kuplajlı) gerçek zamanın
  %0,6'sında ilerliyor (main %26'da ama 3–4 kare/s): VCE'nin oturmuş ortalaması (ikinci pencere, 0,8 s) ≈ 140 s
  sonra gelir. İlk pencere açılıştaki geçici durumu da içerir (normal hızda 6,088 V, sonrakiler 5,990 V).
  ios-kontrol'de okuma bekleyen maddeler gerçek süre yerine simülasyon zamanını bekler (`waitSimTime`).
- Sonuç (4 kat yavaş, 81 örnek): en yavaş örnek ≈ 35 kare/s (önce 34 örnek 20 kare/s'nin altında),
  100 ms'yi aşan görev yok (önce kare başına 150–300 ms). Masaüstünde (144 Hz'lik ekranda, eski ve yeni
  art arda) ağır föy örnekleri eskisi gibi gerçek zamanda (≥ 0,98); yalnızca çift yönlü kırpıcı, makine
  yüklüyken eskisinde de yetişemiyordu (0,95; 16 kare/s, 71 ms'lik görevler), yenisinde 0,87 ve 37 kare/s
  ("yetişemiyor" simgesiyle). Bedeli: yavaş telefonda ağır devreler gerçek zamanın gerisinde kalır
  (yarım dalga 3 s'de ≈ 0,4 s; önce ≈ 1,6 s ama 6 kare/s). Denetimi ios-kontrol'de ("Telefon hızı").
- Çözücüyü Web Worker'a taşımak (değerlendirildi, yapılmadı): ana iş parçacığı yalnızca çizer, çözücü
  kare bütçesine bağlı kalmaz. Altyapı var (Analiz taramaları sweep.worker.ts'te); ama `buildFrame`, ses,
  osiloskop ve iz kaydedicileri, Arduino, basılı düğmeler ve canlı değer değişiklikleri çözücüye
  doğrudan erişiyor: bunların hepsi ileti ve her karede bir anlık görüntüye dönmeli.
- Tam ios-kontrol 4 kat yavaşta (`IOS_CPU=4`; ios-kontrol 4 kat yavaşta "Kur kipi" bölümünde `boundingBox`
  zaman aşımıyla duruyor, main'de de: her üst düzey bölümü try/catch'e saran geçici kopyayla, aynı betik iki
  derlemede art arda). 2026-11-08, 438 madde: dal 11, main 10 KALDI; yalnızca dalda kalan 4 madde (BJT VCE,
  tahmin farkı, OSC1 girişindeki ampermetre, analiz imleci) simülasyon gerçek zamanın gerisindeyken gerçek
  zamanlı pencerelerden ve sabit gerçek süre beklemelerinden. 2026-11-09: pencereler simülasyon zamanında,
  okuma bekleyen maddeler `waitSimTime`le; ampermetre maddesi gösterge metninde SI önekini de kabul eder
  (osiloskop girişindeki akım sıfır; 4 kat yavaşta tam pencerede gürültü salınım sayılmaz, canlı "0,003 pA",
  main'de kısa pencere "≈ 0,000 A"); üretecin ve kablonun ≈ okumalarının "karede zıplamıyor" maddeleri 100 ms'lik
  aralığı gerçek zamanda bekler (IOS_CPU okumaları 3,2 s'ye yayıyor, pencere sayısı artıyordu).

### Arduino Uno (2026-10-27)

learn-arduino-red.vercel.app ve learnarduino.vercel.app/lab incelendi (kaynak kodu yayında değil,
lisanssız; kod alınmadı). İkisinde de devre çözücü yok: her ders için elle yazılmış formüller
(ör. LED akımı (5 − V_f) / R), kod paneli yalnızca satır vurgular. Burada işlemci gerçekten koşar
ve pinleri devre çözümüne bağlıdır.

- **Derleme** (`npm run arduino:derle`, `scripts/arduino/derle.mjs`): `src/arduino/sketches/*.ino`,
  avr-gcc'nin WebAssembly derlemesiyle (`@horang-corp/avr-gcc-wasm`, geliştirme bağımlılığı; GCC
  ve binutils GPL'dir, yalnızca bu makinede çalışır, siteye girmez) Arduino AVR çekirdeği 1.8.7'ye
  karşı `-Os` ile derlenir. Çıktı iki üretilmiş dosya: `src/arduino/programs.gen.ts` (kod metni,
  boyut) ve `src/sim/arduino/firmware.gen.ts` (flash görüntüsü, `delay()`'in adresi ELF'ten).
  Site derlenirken derleyici gerekmez. Kullanıcı şimdilik kod yazamaz (sunucusuz site; ileride
  tarayıcıda ya da Cloudflare'de derleme).
- **İşlemci** (`src/sim/arduino/mcu.ts`): avr8js (Wokwi, MIT): zamanlayıcı 0/1/2, B/C/D portları,
  ADC, USART. Tembel yüklenir (`runtime.ts`): ilk açılışta indirilmez, devrede Arduino varken önceden
  yüklenir (28 KB gzip).
- **Pin modeli** (`src/sim/devices/arduino.ts`, ATmega328P veri sayfası, 5 V): çıkış 0/5 V
  arkasında 25 Ω (20 mA'de 4,5 V), giriş yüksek empedans, INPUT_PULLUP 35 kΩ, Schmitt eşikleri
  2,6 / 2,15 V, ADC 10 bit (referans 5 V), 5V ucu 0,2 Ω (USB), 3V3 ucu 1 Ω; iki GND (kart üstünde
  10 mΩ). Bir pinden 40 mA'den fazla çekilirse uyarı.
- **Eşgüdüm:** işlemci analog çözümün en fazla 50 µs önünde koşar. Bir çıkış değişince durur;
  değişim anı bir kırılma noktasıdır, analog adım tam o ana denk gelir. `analogRead`'de işlemci
  dönüşümün başladığı anda bekler, gerilim o anda okunur. `digitalRead`'in gecikmesi en çok 50 µs.
- **Boşta atlama:** `delay()`'in bekleme döngüsü (yalnızca `micros()` okur), zamanlayıcıların bir
  sonraki olayına (taşma, karşılaştırma: kesme ya da PWM kenarı) ve seri port/ADC olayına kadar
  ileri sarılır (en çok 1000 çevrim, iki `micros()` okuması arasında bir kez). Kesmeler ve PWM
  kenarları tam zamanında kalır; `delay()` en çok 125 µs geç döner (500 ms'de %0,025). İşlemcinin
  hesap payı simülasyon saniyesi başına 450–920 ms'den 70–166 ms'ye indi.
- **Örnekler:** "Arduino" grubunda 11 devre; metinlerdeki sayılar simülasyondan ve testli
  (`tests/arduino.test.ts`): Blink 13 mA, potansiyometre %50 → 511, gece lambası 744/413/154,
  termometre 25,0/59,7/0,7 °C (0 °C'taki fark B denkleminin yaklaşıklığı), PWM süzgeci 1,253 /
  2,512 V, röle sargısı 43,5 mA.

### 3B tezgâh (2026-10-27)

- **Görünüm:** tuvalin sol üstünde (telefonda sol altta) "Şema | 3B". Devre şemada kurulur; 3B
  izlenir ve oynanır. Seçim iki görünümde ortaktır. Görünüm tarayıcıda hatırlanır (dosyaya girmez).
- **Modeller** (`src/bench3d`): three ile kodla üretilir; dış model dosyası yok. Birim 2,54 mm;
  parçalar gerçek ölçülere yakın (direnç 6,3 mm, renk halkaları değerden; LED 5 mm; TO-92; DIP-8
  modül kartında; Arduino 68,6 × 53,3 mm, başlık sırası gerçek kart gibi). Parçanın yeri şemadaki
  yerinin 1,5 katı (yer açılsın diye). Kablolar uçtan uca atlama kablosu; pin olmayan birleşme
  noktasında klemens; ağ başına renk (toprak siyah, besleme kırmızı).
- **Canlı:** LED/lamba ışıması ve parıltı, motor pervanesi, röle modülü LED'i, hoparlör/buzzer
  titreşimi, sigortanın teli, su seviyesi, multimetre/güç kaynağı/üreteç ekranları ve osiloskop
  izleri (tuval dokusu, en çok saniyede 10 kez), Arduino ON/L/TX.
- **Etkileşim:** yörünge kamerası (fareyle sol tuş kaydırır, orta ve sağ tuş döndürür, tekerlek
  yakınlaştırır; dokunmatikte bir parmak döndürür, iki parmak kaydırır ve yakınlaştırır); tıkla seç; Oynat'tayken anahtar ve potansiyometre. Sığdır ve Üstten; kullanıcı
  kamerayı oynatmadıysa alan değişince (cihaz rafı) yeniden sığdırılır.
- **Performans:** yalnızca değişince çizilir; değişmeyen alt nesneler malzemeye göre birleştirilir
  (vitrinde 35 parça türü: 238 çizim çağrısı, 27 700 üçgen, kare 2,7 ms). three yalnızca 3B
  açılınca yüklenir (158 KB gzip). Şema ↔ 3B geçişinde sızıntı yok (geometri ve doku sayısı sabit).
- **iOS:** tuvalde touchstart/touchmove preventDefault (pasif değil), touch-action none; çekmece
  açıkken auto. ios-kontrol'de 3 madde (düğme 44 px ve sol altta, tek parmakla döndürme ve sayfa
  kaymıyor, Şema'ya dönüş).

### 3B laboratuvar cihazları (2026-11-08)

Multimetre, DC güç kaynağı, fonksiyon üreteci ve osiloskop yatık kutulardı (ekran üst yüze basılı, yazılar
yan dönük). Artık laboratuvardaki türde, markasız modeller (`src/bench3d/instruments.ts`; logo, marka ve
model adı yok, belirli bir ürünün kopyası değil; panel yazıları İngilizce standart işaretler):
- **El multimetresi** (multimetre, voltmetre, ampermetre): turuncu kauçuk kılıf, arkadaki ayağıyla 20° geriye
  yaslı; gri LCD (yedi bölmeli 4 hane, eksi, AC/DC ve birim), FUNC/RANGE/MAX/HOLD, döner anahtar (OFF, V⎓,
  V∿, Ω, mA, A, Hz; seçili kipe döner), 10A/COM/VΩmA soketleri. Voltmetre V⎓ (AC kipinde V∿), ampermetre mA;
  kırmızı kablo VΩmA'da, 10A boş.
- **DC güç kaynağı**: krem gövde, iki kanal; kırmızı A ve V göstergeleri (canlı), CURRENT ve VOLTAGE
  düğmeleri (ayarlı akım sınırına ve gerilime göre döner), C.C (akım sınırında) ve C.V lambaları; − GND +
  soketleri; INDEP/SERIES/PARALLEL, POWER ve sabit 5V/3A çıkışı görünür ama işlevsiz.
- **Fonksiyon üreteci**: açık gri, öne katlanmış taşıma kolu; yeşil 5 haneli frekans göstergesi (Hz/kHz/MHz),
  aralık tuşları, lambalı dalga biçimi tuşları (seçili olan yanar), FREQUENCY, DUTY, OFFSET, AMPL düğmeleri
  (ayarlara göre döner), SWEEP ve −20dB (lambası "attenuate"e göre), OUTPUT 50Ω ve TTL BNC'leri, COM.
- **Osiloskop** (dijital masa üstü): renkli ekran (siyah zemin, ızgara, CH1 sarı, CH2 mavi canlı izler; üstte
  RUN/STOP ve zaman/bölme, altta kanalların volt/bölmesi ve bağlaşımı), menü tuşları, VOLTS/DIV ve TIME/DIV
  (1-2-5 adımlarıyla döner), POSITION, TRIGGER LEVEL, sarı CH1 ve mavi CH2 tuşları, kırmızı RUN/STOP, mavi
  AUTO; sarı halkalı CH1 (A), mavi halkalı CH2 (B) BNC, COM; EXT TRIG işlevsiz.
- **Boyut ve yer**: gerçek boyutun %60'ı (tahta okunaklı kalsın; izin verilen en çok küçültme); dik durur, ön
  paneli kameraya bakar; en öndeki düğmesi tahtanın 14 birim (≈ 36 mm) arkasında, yan yana: kabloların ön
  soketten çıkıp masaya sarkacağı kadar yer (2026-11-08'de 30 birimdi, kablolar çok uzundu). Üstten görünüm
  tahtaya odaklanır (cihazların yalnızca soketli ön kısmı sayılır).
- **Cihaz boyutları (2026-11-09, kullanıcı kararı)**: el multimetresi (multimetre, voltmetre, ampermetre) 92 × 182 mm
  çizilmişti; laboratuvardaki tip (PM8233D) kılıfsız 67 × 140 mm, kılıfla yaklaşık 75 × 150 mm (PM8233D+ satış
  sayfası: 148 × 74 × 42 mm): model bütün olarak 150 / 182 oranında küçülür (75,8 × 150 × 41,2 mm; `DMM_FIT`). DC güç
  kaynağı gerçeğin %50'si (`SUPPLY_SCALE`, %60'a göre ≈ %15 küçük); üreteç ve osiloskop %60'ta. Masadaki yerleri
  (`breadboard.ts` → TABLE: güç kaynağı 60 × 57, el multimetresi 19 × 28 birim) küçüldü; kabloların delikleri (`slot`)
  aynı. Tahta payı korunuyor (10 örnek: masaüstü %47, telefon %72, pilli iki örnek %67); kablolar gövdelerden
  geçmiyor, etiketler çakışmıyor (ios-kontrol 3B, Tahtada kur ve Karta aktar bölümleri 128 madde geçti).
- **Varsayılan kadraj (Serbest, 2026-11-09)**: masa üstü cihaz varken bütün nesneleri sığdırmak tahtayı
  küçültüyordu (1N4001 DC'de kadrajın ≈ %25'i, telefonda alttaki düğmelerin arkasında). Artık tahtaya odaklı:
  tahta kadraj genişliğinin masaüstünde %47'si (36°), telefonda %72'si (30°; 3B alanı kısa, alçak açıda tahta
  daha az yer kaplar); tahta ve masadaki alçak parçalar alttaki 3B denetimlerinin ([data-fit-reserve]: düğmeler,
  küçük şema; yalnızca tahtanın sütununda olanlar) üstüne oturur; arkadaki cihazların ön panelleri tahtanın
  üstünde görünür, üstleri ve yanları kırpılabilir (`scene.circuitFrame`, `solveFrame`: perspektifte noktaların
  derinliği ayrı olduğu için sayısal yineleme). Tahta büyükken yalnızca ortadaki cihaz tam görünür (cihaz sırası
  tahtanın 3–6 katı geniş; cihazları uzaklaştırmak kabloları uzatır): bütün paneller için "Cihazlar".
- **Cihazlar görünümü** (kamera menüsü, yalnızca masa üstü cihaz varken): ön paneller alçaktan (12°), kadraja
  sığacak en yakından, denetimlerin üstünde ortalı; devre parçalarının etiketleri (panelleri örterdi) kamera
  oynatılana dek gizli. Telefonda bütün sıra 390 px'e sığınca göstergeler okunmuyordu: tek cihaz (önce osiloskop,
  yoksa ortadaki), Cihazlar yeniden seçilince sağdaki (sona gelince baştan); yanlardakiler kaydırılarak görülür.
- **Cihazlar görünümü, masaüstü (2026-11-09, kullanıcı kararı)**: bütün sıra kadraja sığınca cihazlar ekranın üst
  yarısında küçük kalıyor, alt yarı boş kalıyordu. Artık ön paneller kullanılabilir yüksekliğin (alttaki denetimlerin
  üstü) en az %70'ini dolduracak kadar yakından: sıra sığmıyorsa sığan kadar cihaz (önce osiloskop, yoksa ortadaki),
  Cihazlar yeniden seçilince sağdakiler (sona gelince baştan); yanlardakiler kısmen görünür. Telefonda eskisi gibi
  tek cihaz. BC107 yükselteç: osiloskop görüntünün %57'si (önce üç cihaz %24'ü); BF245A: iki multimetre yan yana
  %75 (önce üç cihaz %42). Parça etiketleri yanlardan kesilmez: noktası görüntüdeyse kenara dayanır, değilse gizlenir.
  ios-kontrol'deki "üç cihaz da kadrajda, sıra genişliğin %85'i" maddesi bu davranışa göre değişti.
- **Telefonda 3B tam ekran (2026-11-09, kullanıcı kararı)**: tam ekranda 3B düğmeleri eski yerinde (alttan
  100 px yukarıda) havada kalıyor, tahtanın üstüne biniyordu; "Şemayı küçült" en altta ayrı duruyordu. Artık bütün
  düğmeler (Etiketler, Kamera, Karta aktar, Tahtada kur, Şemayı küçült) tam ekranda da şema kutusunun alt kenarında
  tek sıra (10 px; alttaki çubuk yoksa kutu ekranın altına dayanır, güvenli alan kadar yukarıda). Tam ekrana girince
  ve çıkınca kamera seçili görünüme yeniden sığar (kullanıcı kamerayı oynatmış olsa da; `BenchView.fitKey`). Yatay
  tutulan telefon da telefon kuralıyla kadrajlanır (`BenchScene.setPhone`; eskiden 640 px'ten geniş tuval masaüstü
  sayılıyor, tahta tam ekranda kadrajın %12'si kalıyordu). Tahta payı tam ekranda dikeyde ve yatayda %72 (1N4001 DC;
  önce dikey %66, yatay %12); cihaz etiketleri yanlardan kesilmez. ios-kontrol: "3B tam ekran (telefon, dikey/yatay)".
  **Gece kararı:** yatay telefonda 3B alanı çok kısa (≈ 276 px): tahtadaki uzun parçaların (elektrolitik
  kondansatör) üstü kırpılabilir (kadrajda kartın 3 birim üstüne kadar sayılır), tahta payı küçülmez; telefonda masadaki
  alçak parçalar (pil) kenara %98,5'e kadar yaklaşabilir (önce %94). 10 örnekte tahta payı: tam ekran dikey %72
  (pilli iki örnek %68), yatay %71–72; tam ekran dışında telefon %72 (pilli %70, önce %67), masaüstü %47.
- **Etiketler**: çakışan (4 px aralı) etiket önce ucun sağına, soluna, bir kat yukarı ya da altına kayar; hiçbiri
  olmazsa gizlenir (eskiden doğrudan gizleniyor, birbirine değen etiketler üst üste görünüyordu). Parça etiketi
  üst kenardan taşmaz. Varsayılan kadrajda cihazın üstü kırpılınca etiketin noktası görüntünün dışında kalır:
  etiket üst kenara, gövdenin görünen kısmının üstüne iner (iki sıra; telefonda sol üstteki Şema | 3B
  `data-label-obstacle` ile atlanır). Gövdenin görünen genişliği etiketin yarısından azsa (cihaz kadrajın
  kenarında) etiket başka cihazın üstüne kaymasın diye gizlenir; o cihaz "Cihazlar" ile görülür. ios-kontrol
  "3B: çalışırken parçaların etiketleri (… ampermetrede akım)" bunu yakaladı (2026-11-09).
- **Kablolar**: modelin `anchorDirs`'i soketin dışa baktığı yön; kablo soketten öne düz çıkar, yatay teğetle
  masaya sarkar, masada tahtaya gider ve deliğe yukarıdan iner (`leadRoute.socketCurve`; doğru + kübik
  Bézier'ler: masanın altına salınmaz). Fiş soketin ekseninde. 2026-11-09'dan beri kablo deliğe girmez, timsah
  kıskaçla biter ve kıskacın kuyruğuna onun ekseni boyunca girer; 2026-11-10'dan beri kıskaç neredeyse yatay
  (en çok 25°), kablo kuyruktan cihaza doğru çıkar ("3B: cihaz kabloları, timsah kıskaç").
- **Tahtada kur (Tepeden)**: cihaz kartları soketlerin çevresi kadar ve tahtanın hemen arkasında yan yana
  sıkışık dizilir (uçlar kartla kayar); gerçek boyutlu sıra kartları çok yayıyor, tahtayı küçültüyordu. 3B'de
  uçlar gerçek yerinde.
- **Tahtadaki delikler değişmedi**: cihaz kablolarının deliği gövdenin yerine göre değil eski küçük modellerin
  genişliğiyle (`TABLE.slot`) seçilir. Gerçek boyutlu sıra tahtadan geniş; gövdeye göre seçince güç kaynağının
  kabloları rayın en uç deliğine gidiyor, + raylarını birleştiren köprü kayıp eğiliyordu (Tahtada kur'un
  hazır kabloları ve görevlerdeki beklenen delikler değişirdi). 81 örneğin tahta yerleşimi (bacaklar, kablolar,
  köprüler) main ile birebir aynı; yalnızca cihazların masadaki yeri değişti.
- **Dokular ve üçgenler**: panel baskısı bir kez çizilen tuval (en çok 1024 px), ekranlar ayrı küçük dokular
  (değer değişince, en çok saniyede 10 kez); kendi ışığı olan göstergeler (LED, osiloskop). Üçgen: osiloskop
  ≈ 3 500, üreteç ≈ 3 000, güç kaynağı ≈ 2 700, el multimetresi ≈ 1 000.
- Eski 3B osiloskop izleri bölmeyle ölçekleniyordu (yol ekran pikseliyle, bölme başına 50): iz ekranın dışına
  taşıyordu; düzeldi.
- **Kare hızı** (iPhone 13 öykünmesi, işlemci 4× yavaş, 3B, örnek çalışırken; 10 örnek: diyot-dc, yarim-dalga,
  voltmetre-yukleme, 555-astabil, diyot-karakteristigi, negatif-kenetleyici, paralel-kirpici,
  jfet-karakteristik, bjt-yukseltec, bjt-anahtar). Çizim tek başına (simülasyon durmuşken) 180 kare/s:
  modeller yük değil. Çalışırken osiloskoplu örneklerde darboğaz simülasyon hesabı: kare bütçesi olmadan
  (telefon-hizi'den önce) 4–8 kare/s. Dal telefon-hizi'nin üzerinde (2026-11-09): 10 örnek 32,1–53,3 kare/s,
  uzun görev yok (eski modellerle aynı ölçüm 33,1–53,6).

### 3B: cihaz kabloları, timsah kıskaç (2026-11-09; yerleşim 2026-11-10)

> Güncelleme (2026-11-12): bu bölümün yerini "3B: okunurluk önce" aldı. Timsah kıskaçlar ve kısa test telleri
> kaldırıldı; kablolar bağlantı direklerine takılır. Aşağısı tarihçe olarak duruyor.

Laboratuvarda cihaz kabloları (güç kaynağı, osiloskop, fonksiyon üreteci, multimetre) muz fiş – kablo – timsah
kıskaçtır; breadboard deliğine doğrudan girmez. Şema ve simülasyon değişmez; yalnızca 3B gösterim.
- **Bir delik tek tel ya da tek bacak alır** (7): Tahtada kur'un yerleşiminde (planBreadboard → buildFromPlan:
  örnek yerleşim ipucu, görevlerin hazır kabloları ve beklenen delikleri) ve görevlerin başlangıç tahtalarında
  hiçbir delikte iki uç yok; 81 örnekte birim testi (`tests/tahta-delik.test.ts`). 3B'de kısa teller ve kenar
  köprüleri de bu kurala uyar (`tests/kiskac-3b.test.ts`).
- **Kıskaç** (8; `src/bench3d/clipPlan.ts` hangi kablolar, `clips.ts` yerleşim, `clipModel.ts` model): cihaz
  kablosunun ucu timsah kıskaç. **2026-11-10'dan beri kıskaç hiçbir zaman parça bacağını tutmaz**: her cihaz
  kablosu için ağın şeridindeki ya da rayındaki ayrı bir boş deliğe kısa dik tel takılır, kıskaç telin soyuk ucunu
  tutar (ağız kartın 9,5 mm üstünde). Aynı ağa giden birden çok kablo varsa her biri aynı ağın iletkeninde ayrı bir
  boş deliğe kendi teliyle takılır (kıskaçlar birbirinden yana açılır). Uygun boş delik yoksa ağın boş bir
  deliğinden kimsenin kullanmadığı yakın bir şeride (en çok 8 birim; alçak ya da aradaki parçaların üstünden kemer)
  **kenar köprüsü** çekilir, tel oraya takılır (yalnızca 3B; akım noktaları köprüden de geçer). Her şerit için en
  kısa iki köprü denenir; eşit boydakilerden parça gövdelerinden uzak olanı önce (gövdenin önündeki delikten çıkan
  köprü onu örter). O da olmazsa **zincir**: kıskaç aynı ağdaki bir kıskacın metal çenesini tutar, en çok 2 kıskaç
  (81 örnekte gerekmiyor; 7 kablo kenar köprüsüyle, 12 kısa tel eğik). Gövdesi deliğin üstünü örten parçanın altındaki delikte tel
  gövdenin altından yatay çıkıp dikilir (eğik tel).
- **Delik seçimi**: parça gövdelerinden uzak, tahtanın cihazlara bakan (arka) kenarına yakın boş delik. Asıl ölçüt
  görünürlük: varsayılan kameranın üç yerinden (Serbest, masa üstü cihaz varken; ölçüldü: tahtanın ortasından
  masaüstünde ≈ 42° / 109 birim, iPhone 13 dikeyde ≈ 31° / 114, yatayda ≈ 31° / 60; kameranın 36°, 24°, 30°'lik
  bakışlarının hedefi tahtanın üstünde ve arkasında, tam boy tahtada uzaklık tahtayla büyür) kıskacın, kablosunun (masadan kuyruğa giden son parçası; kıskaç cihazından yana bakmazsa
  kablo tahtanın üstünden dönüp kuyruğa girer), kısa telin ve köprünün görüntüsü parça gövdelerinin görüntüsüne
  düşmesin (yaklaşık perspektif izdüşüm; görüntüler kesişirse kesişimin ortasından geçen
  ışın hangisine önce giriyorsa o öndedir; `clips.viewModel`). Bir parçanın görüntüsünün en çok %8'i (bulunamazsa
  %16'sı) örtülebilir; gerçek kamerayla ölçülen sınır %20 (ios-kontrol). Önde (alçak kamerada) yükselen kıskaç
  arkadaki alçak parçaları da örter: kıskaçlar arka kenarda toplanır, alt yarıdaki şeritte kalan ağın kıskacı
  boş sütunun üstünden arkaya ya da yana uzanır.
- **Duruş**: kıskaç neredeyse yatay (eğim en çok 25°, tercihen 12°: kablonun ağırlığıyla kuyruğu hafifçe
  kalkık), kuyruğu kendi cihazının soketinden yana (en çok 85° sapma; kablo tahtanın üstünden geri dönmez) ve
  tahtanın ortasından dışa; gövdesi mümkün olduğunca parça alanının (gövdelerin kapladığı dikdörtgen) dışında.
  Kablo kuyruğa kıskacın ekseni boyunca girer (`leadRoute.socketCurve`'ün `end`'i). Kıskaç gerçek boyunda,
  küçültülmez.
- **Seçim** (`clips.layoutClips`): her kablo için adaylar (ağın boş delikleri, sonra kenar köprüleri) ve her adayda
  13 yön × 5 eğim; payı (deliğin tercihi, cihazdan sapma, içe bakma, eğim, parça alanı, 40 × örtme payı) en küçük,
  örtme sınırının altında kalan ve hiçbir şeyle çakışmayan duruş seçilir (dal-sınır: önce adaylar, sonra
  duruşlar). Kablolar sırayla yerleşir (önce çok kablolu ağlar, ağ içinde soldan sağa); bir kablo iyi yer
  bulamazsa (zincir, dik duruş, çakışma) o kablo öne alınarak en çok üç kez yeniden denenir.
- **Neden değişti** (kullanıcı, 2026-11-10): kıskaçlar parçaları kapatıyor ve tahtaya saplanmış gibi görünüyordu
  (1N4001 DC örneğinde R1 ve D1 görünmüyordu). Nedenleri: kıskaç direnç/diyot bacağını kartın 1,4 mm üstünden
  tutuyordu, kıskaçlar 55° dik duruyordu, aynı ağdakiler tek noktada (bacakta) zincirleniyordu. Eski "bir ağda
  tek bağlantı noktası, öbür kablolar zincirlenir" kararı ve "açıkta tutulabilecek bacak: eksenli parçalar" gece
  kararı kaldırıldı (`CLIP_LEGS` yok).
- **Karar:** "Şeritte boş delik yoksa köprü, o da yoksa zincir" kuralında boş delik "uygun boş delik" sayıldı:
  planda her cihaz kablosunun kendi deliği olduğundan ağın iletkeninde her zaman yeterince boş delik var; köprü ve
  zincir, boş deliklerin hepsinde kıskaç bir parçayı örttüğünde ya da çakıştığında kullanılır. Yoksa kural hiç
  devreye girmez, parçalar örtülürdü.
- **Gece kararı → değişti:** planın (planBreadboard) delikleri değişmez: Tahtada kur'un hazır kabloları ve
  görevlerin beklenen delikleri aynı. Kısa tel ağın iletkenindeki en uygun boş deliğe takılır (planın o kablo için
  ayırdığı delik de olabilir); kısa teller ve kenar köprüleri yalnızca şemanın 3B görünümüne eklenir. Akım
  noktaları için cihaz kablosunun deliği kıskacın bağlandığı deliktir, kenar köprüleri planın köprülerinin
  arkasına eklenir (`clippedPlan`). Tahtada kur kurulumunun 3B'sinde (öğrencinin taktığı delikler) her cihaz
  kablosu kendi deliğindeki kısa teli tutar: zincir, köprü ve etiket yok, öğrencinin seçtiği delik görünür kalır;
  duruş kuralları aynı. Tepeden görünümde kablolar eskisi gibi deliğe iner (kıskaç yok). Takılmamış cihaz
  kablosunun kıskacı masada yatar.
- **Ölçüler** (gerçek parçalardan): kıskaç Mueller BU-30C mini timsah kıskacı, 27,69 × 5,08 × 7,87 mm, ağız en çok
  4,8 mm (Mueller BU-30 veri sayfası; DigiKey, Farnell); kılıf kablonun renginde (Mueller BU-2030-A: muz fişten
  yalıtımlı timsah kıskaca test kablosu, kılıf kablo renginde). Kısa tel 22 AWG tek damarlı, yalıtım Ø 1,45 mm,
  iletken Ø 0,643 mm (Alpha Wire 3051/1); soyuk uç 7 mm (Global Specialties WK-1 hazır tel takımı veri sayfası).
  **Gece kararı:** kısa telin yalıtımının tahtanın üstündeki boyu 5 mm (kaynak bulunamadı; telin ucu kıskaca
  yetecek kadar yukarıda, yaklaşık bir parmak boğumu). Muz fiş: pim Ø 4 mm (4 mm muz fiş standardı; Pomona 1325
  4,0–4,2 mm sokete uyar); fişin gövde ölçüsü bulunamadı, soketteki fiş modeli değişmedi.
- **Çakışma yok** (9): kıskaçlar, kısa teller, kenar köprüleri, kıskaçtan çıkan kabloların başı (2,5 birim),
  köprüler (jumper) ve masadaki parçaların dupont fişleri birbirinin içine girmez; kıskaçlar, kısa teller ve kenar
  köprüleri parçaların gövdelerine de (bacaklar ince, sayılmaz). Köprüler: bir telin dik ucu başka bir telin
  altında kalıyorsa üstteki ondan yüksek geçer; aynı sırada iç içe iki telden kısa olanın ortası yana açılır
  (ucundan ≈ 0,7 birim sonra), öbürü onun ucunun üstünden; kalan çakışmada en yakın çakışmasız yükseklik ve yana
  açılma (`clips.jumperShapes`, delikler değişmez). Fiş 0,75 birim (1,9 mm), köprü Ø 1 mm, kısa tel Ø 1,45 mm,
  kablo Ø 1,4 mm: hepsi bir delik aralığından (2,54 mm) dar. Test (`tests/kiskac-3b.test.ts`, 81 örnek): her cihaz
  kablosu kıskaçla bağlı, bacak tutan kıskaç yok, zincir dışındaki her kıskacın kendi kısa teli, zincir en çok 2
  kıskaç, ağız kartın en az 8 mm üstünde, eğim en çok 25°, kuyruk kendi cihazından yana, 3B'de bir delikte tek tel
  ya da bacak, çakışma 0 (önceden köprüler 65, kıskaçların ilk hâli 201 çakışma). Kablolar havada birbirinin
  üstünden geçebilir (masadan kıskaca giden uzun kısımlar sayılmaz).
- **Kafa karıştırmasın** (10): iki ya da daha çok cihaz kablosu aynı ağa gidince küçük etiket: ağın adı ve kablo
  sayısı ("GND · 3 kablo"). **Karar (2026-11-10):** kablolar artık ayrı deliklerde olduğundan etiket ağın
  kıskaçlarının ortasındakinin gövdesinin (kılıfın) üstünde: kıskaçlar arka kenarda toplandığından etiket tahtadaki
  parçalardan uzak kalır, üstüne gelince o ağ vurgulanır; kıskacın ağzı değil gövdesi, çünkü ağız tahtanın
  üstünde, parçalara yakın. Ağın adı analizdeki düğüm adı
  (`nodeName`); toprak "GND"; ölçü aletleri ve osiloskop ad vermez ("V1" yerine "RD 2. uç"). Fare bir kablonun,
  kıskacın, kısa telin ya da köprünün üstüne gelince (telefonda dokununca; yeniden dokununca kalkar) o ağın kabloları
  kendi renginde parlar, tahtadaki bacaklarının üstünde mavi işaret (seçim halkasının rengi), öbür kablolar ve ağa
  dokunmayan parçalar soluklaşır; köşedeki küçük şemada o düğümün kabloları vurgu renginde. Cihaz kablosu soketin
  renginde: COM ve − soketleri siyah (toprak), +, VΩmA kırmızı, osiloskobun CH1 sarı, CH2 mavi (`anchorColors`).
  **Gece kararı:** üretecin OUTPUT ve TTL soketleri renksiz (çelik) BNC: kablo ağın renginde kalır. Güç kaynağının
  2. kanalının + ucu toprağa gidiyorsa da kablo kırmızı (soket rengi; kural "COM, − siyah").
- **Görünürlük ölçümü** (ios-kontrol "3B kıskaçlar parçaları örtmüyor", 2026-11-10): varsayılan kamerada (masaüstü
  1440×900, iPhone 13 dikey 390×844 ve yatay 844×390) nesne kimliği renkli iki çizim: (A) kıskaçlar, kıskaçlı
  kablolar, kısa teller ve kenar köprüleri gizli, her parçanın gövdesi (bacaksız kutusuyla kırpılmış) kendi
  renginde: gövdenin görünen pikselleri; (B) onlar görünür ve sarı: bu piksellerden sarıya düşenler. Sınır: hiçbir
  devre parçasının %20'sinden fazlası örtülmez; ağız ≥ 8 mm, eğim ≤ 25°. **Karar:** ölçü aletleri (güç kaynağı,
  üreteç, osiloskop, multimetreler) sınıra girmez, yalnızca gösterilir: kendi kabloları ön soketlerinden çıkar,
  yatay telefonda üstleri kırpılır ve görünen ince alt şeritleri kablolarla örtülür (trafo örneğinde V1 ≈ %70,
  önce de %68). Örnekler: 1N4001 DC ve cihaz kablosu en çok olan beş örnek (transformator 8 kablo / 6 ağ,
  jfet-karakteristik 8 / 5, fet-yukseltec-kuplajli 7 / 5, bjt-yukseltec-kuplajli 7 / 5, fet-yukseltec 7 / 4; 7
  kablolu yedi örnekte eşitlik önce ağ sayısıyla, sonra tahtadaki parça sayısıyla, sonra örnek sırasıyla bozuldu).
  Önce → sonra en kötü devre parçası (masaüstü / dikey / yatay): 1N4001 DC D1 %54 / %100 / %99 → %0; kuplajlı FET
  RD %26 / %31, J1 %89 → %0; kuplajlı BJT C1 %49 / %64 / %60 → %0; FET yükselteci RD %10 / %9 / %8 → %0; trafo ve
  BF245A önce de %0. Ağız en alçak 1,4 → 9,5 mm, eğim en çok 55–70° → 25°. Elle, 55 kıskaçlı örneğin hepsinde üç
  görünümde: en kötü devre parçası %12,6 (opamp-evirmeyen yatay, R2); ara sürümde bu geniş ölçüm tahminin
  kablonun yolunu ve kameranın gerçek yerini saymadığını gösterdi (mosfet-yukseltec-rs RS %56, opamp-evirmeyen U1
  %37, frekans-bolucu U2 %27; düzeldi).
- **Kare hızı** (iPhone 13 öykünmesi, işlemci 4× yavaş, örnek çalışırken, 10 örnek): kıskaçlar, kısa teller ve yeni
  cihaz boyutlarıyla 34,7–64,6 kare/s, uzun görev yok (öncesi aynı makinede 35,3–60,7). Kıskacın geometrileri bütün
  kıskaçlarda ortak, malzemeleri kablonun rengine göre paylaşılır. Yerleşim (kıskaçlar, köprülerin biçimi) yalnızca
  devre değişince hesaplanır: en ağır örnekte (yürüyen ışık, 30 köprü) ≈ 75 ms, kıskaçlı en ağır örnekte ≈ 70 ms
  (normal hızda, düğümde). 2026-11-10 yerleşimiyle (görünürlük hesabı, kablonun yolu, köprü adayları, yeniden
  deneme) 81 örneğin toplamı ≈ 2 kat (≈ 0,2–0,3 s → ≈ 0,4–0,6 s), en ağır örnek ≈ 45–60 ms (rl-devresi,
  frekans-bolucu; eski en ağır akim-kaynagi-ohm ≈ 70–115 ms; aynı makinede, yük altında).

### Telefonda 3B (2026-11-10)

- **Kamera menüsü alt sayfa**: telefonda 3B'nin kamera menüsü düğmenin üstünde açılıyordu; kısa kutuda (iPhone SE) ve
  yatayda ekranın üstünden taşıyordu. Artık sayfanın altında alt sayfa (body'de; arkası karartılı, dokununca kapanır;
  seçenekler 44 px, 16 px yazı, güvenli alan kadar boşluk). ios-kontrol "Telefon 3B (…): kamera menüsü alt sayfa"
  (iPhone 13, iPhone SE, yatay).
- **Dikeyde 3B alanı büyük**: 3B açıkken şema kutusu ekran yüksekliğinin ≈ %60'ı (iPhone 13'te 270 → 505 px, SE'de
  224 → 399 px; altta defterin en az 120 px'i kalır). İlk açılıştaki "Bir parmak: döndür…" ipucu altta tahtanın
  üstüne geliyordu: telefonda üstte, Şema | 3B düğmesinin altında. Varsayılan kadrajda cihazların üstü kırpılmaz:
  dikey telefonda biraz daha alçaktan (24°) bakılır, ön paneller dikeyde tamamen görünür, tahta yine kadraj
  genişliğinin %72'si. **Karar (kullanıcı, 2026-11-10; gece kararıydı):** kısa alanda (iPhone SE) cihazlar tamamen
  görünürse tahta payı %59'a düşüyor: tahta en az %70 kalır, cihazların üstü kırpılabilir. Yatayda (T2'nin yerleşimi, 523 × 333) 3B alanı
  bozulmuyor, tahta %72. ios-kontrol "Telefon 3B (…): 3B alanı ekranın ≈ %60'ı …".
  ios-kontrol'deki "ipucu sahnenin altında, düğmelerin üstünde" maddesi buna göre değişti (üstte, tahtanın üstünde değil).
- **3B tam ekran düğmesinin adı**: 3B görünümde telefonun tam ekran düğmesi "3B’yi tam ekran aç" / "3B’yi küçült"
  (erişilebilir ad ve ipucu); şemada eskisi gibi "Şemayı tam ekran aç" / "Şemayı küçült". ios-kontrol'ün 3B tam ekran
  ve 3B (telefon) maddeleri yeni adla.
- **Tahtada kur, telefonda tahtanın tamamı**: tepeden görünümde tahta eskiden (T5) yalnızca yüksekliğine sığıyor, yatay
  kayıyordu (delik aralığı ≥ 22 px). Artık tamamı (genişliği de) üst çubuk ile alttaki sayfanın arasına sığar, ortalı;
  sayfa büyüyüp küçülünce yeniden sığar (`BoardMode` sayfanın yüksekliğini kenar boşluğuna katar, `BenchScene.setTop`
  kenarlar değişince yeniden sığdırır). **Gece kararı:** delikler küçüldü (iPhone 13'te yarım sayfada ≈ 9–11 px
  aralık); takarken büyüteç zaten gösteriyor (T5'in öbür maddeleri geçiyor). ios-kontrol "Tahtada kur (telefon): …
  tahta yüksekliğine sığıyor (≥ 22 px, yatay kayar)" maddesi buna göre değişti.

### 3B modeller: gerçek ölçüler (2026-11-12)

> Güncelleme (2026-11-12): ölçek kuralının ("her model gerçek ölçüsünde") yerini "3B: okunurluk önce" aldı. Kılıf
> seçimi, kılıf biçimleri ve veri sayfası kaynakları geçerli; gövdeler artık sade ve küçük çizilir.

Kural: her model gerçek ölçüsünde, 1 birim = 2,54 mm (breadboard'un delik aralığı). Ölçüler tek yerde:
`src/bench3d/dimensions.ts` (mm). Modeller bu sayılardan kurulur; `tests/model-olcek.test.ts` hem sayıları veri
sayfalarındaki aralıklarla hem de kurulan gövdelerin kutularını bu sayılarla karşılaştırır (±0,15 mm). ios-kontrol
"3B model: …" maddeleri aynı ölçüleri sahnede denetler.

**Denetim.** `src/bench3d`'deki bütün parça ve cihaz modelleri gerçek ürünlerle karşılaştırıldı (kılıf tipi, ölçü,
renk, bacak aralığı). En gerçekçi olmayan on model, nedenleri ve yapılan:

| # | Model | Önce | Gerçek ürün | Sonra |
|---|---|---|---|---|
| 1 | BC107 (npn) | Siyah plastik TO-92 | Metal TO-18 kapak (NXP/Philips BC107, SOT18/13) | TO-18: kapak Ø 4,65, flanş Ø 5,4, yükseklik 5,0 mm, emetörün yanında sekme, üç bacak 2,54 mm'lik dairede, yazı kapağın yanında |
| 2 | IRF510 (nmos) | Siyah plastik TO-92 | TO-220AB (Vishay IRF510) | TO-220: 10 × 9,2 × 4,5 mm gövde, delikli metal tırnak (toplam 15,4 mm) |
| 3 | Pil | Ø 9,7 × 24 mm silindir, üstünde "9 V" | 9 V = 6LR61 blok pil (48,5 × 26,5 × 17,5 mm); 1,5 V'luk hücre = AA (Ø 14,5 × 50,5 mm) | 7,5–10,5 V: kopçalı 9 V'luk blok; öbür gerilimler: AA pil yatağı, hücre sayısı gerilim / 1,5 V (en çok 8; 4'ten çoksa iki kat) |
| 4 | Buzzer | Ø 6,1 × 2,5 mm | Same Sky CMI-1295IC-0585T: Ø 12 × 9,5 mm | Ø 12 × 9,5 mm, karta oturur, üstte ses deliği ve + |
| 5 | Röle | 18,3 × 13,7 × 11,7 mm | Omron G2R-1: 29 × 13 × 25,5 mm | 29 × 13 × 25,5 mm; vida terminalleri röle aralarına sığsın diye 3,3 mm dışarıda |
| 6 | Motor | Ø 11,7 × 15 mm | maxon A-max 26 (110937): Ø 26 × 44,7 mm, mil Ø 4 mm | Ø 26 × 44,7 mm; uçlar arka kapaktaki lehim kulaklarında |
| 7 | Hoparlör | Ø 13 mm halka | Visaton FRS 5: sepet Ø 50,5 mm, kulaklarla 68 mm, derinlik 31,5 mm | Gerçek ölçüde: mıknatıs, sepet, zar, iki kulak; uçlar sepetin arkasındaki lehim kulaklarında |
| 8 | Lamba | Vida dişi Ø 5,6 mm, balon Ø 8,6 mm | E10 minyatür lamba: diş Ø 10 mm, balon Ø 11 mm, boy ≈ 24 mm | Diş Ø 10, balon Ø 11, boy 24 mm; duy buna göre |
| 9 | TO-92 gövdesi (BC547B, BF245A, 2N5457, 2N7000, MCR100…) | Yarım silindir: düz yüzden sırta 2,4 mm | D kesit: Ø 4,45–5,2, derinlik 3,18–4,19 mm (onsemi CASE 29) | D kesit: Ø 4,8 × 4,8 mm, derinlik 3,7 mm; bacak Ø 0,46 mm, 1,27 mm aralık; geometri paylaşılır |
| 10 | Kutupsuz kondansatör | Her değerde Ø 5,6 × 1,1 mm turuncu disk | Değere göre farklı kılıf | ≤ 10 nF seramik disk Ø 5 × 2,5 mm; ≤ 1 µF radyal çok katmanlı seramik 4,2 × 3,8 × 2,5 mm; üstü kutu film 7,2 × 6,5 × 2,5 mm |

**Kaynaklar.**

- TO-18: NXP/Philips BC107/BC108/BC109 veri sayfası, kılıf çizimi SOT18/13 (mm, en çok / en az): A 5,31 / 4,74
  (yükseklik), a 2,54 (bacak dairesi), b 0,47 / 0,41 (bacak çapı), D 5,45 / 5,30 (flanş), D1 4,70 / 4,55 (kapak),
  j 1,03 / 0,94 ve k 1,1 / 0,9 (sekme), L 15,0 / 12,7 (bacak boyu), α 45° (sekmenin açısı). Flanşın kalınlığı
  veri sayfasında yok (0,4 mm alındı). Kollektör kapağa bağlıdır.
- TO-92: onsemi CASE 29-11 (JEDEC TO-226AA): çap 4,45–5,20, yükseklik 4,32–5,33, derinlik 3,18–4,19, bacak
  0,407–0,533, aralık 1,27 mm.
- TO-220AB: Vishay IRF510 veri sayfası: E 10,0–10,51, A 4,25–4,65, D 14,85–15,49, ØP 3,54–3,94, e 2,54 mm.
- Buzzer: Same Sky (CUI) CMI-1295IC-0585T veri sayfası: Ø 12 × 9,5 mm. Bacak aralığı 6,5 mm alındı
  (**doğrulanamadı**: veri sayfasının çizimine erişilemedi; tahtada bacaklar 3 delik arayla takılı).
- Röle: Omron G2R veri sayfası, G2R-1: en çok 29 × 13 × 25,5 mm.
- Motor: maxon A-max 26 (110937) katalog sayfası: Ø 26 mm, boy 44,7 mm. Mil Ø 4 mm ve mil boyu 12 mm
  **doğrulanamadı** (katalog çizimine erişilemedi).
- Hoparlör: Visaton FRS 5 (8 Ω, Art. 2231): Ø 50,5 mm (DigiKey), 68 × 31,5 mm (Bürklin: kulaklarla genişlik ve
  derinlik). Mıknatıs ≈ Ø 30 × 11 mm **varsayım**.
- Pil: IEC 60086-2: 6LR61 en çok 48,5 × 26,5 × 17,5 mm, kopça merkezleri 12,7 mm; LR6 (AA) en çok Ø 14,5 × 50,5 mm.
- Lamba: E10 (IEC 60061; diş Ø 10 mm). Balon Ø 11 mm ve boy 24 mm tipik minyatür lamba ölçüsü (**varsayım**:
  belirli bir ürün seçilmedi).
- Kondansatörler: tipik ölçüler (**varsayım**: belirli bir ürün seçilmedi).

**Kararlar.**

- Karar: **pilin görünüşü gerilime göre.** 5 V bir pil gerilimi değil (örneklerde "5 V'luk pil" var): üç AA'lık
  yatak (4,5 V) çizilir, etiketi devredeki değeri gösterir. 12 V ve üstü sekiz AA'lık iki katlı yatak. Etiket
  her zaman devredeki gerilim.
- Karar: **masadaki yer.** Pilin kapladığı alan gerilimine göre (`batteryFootprint`). Öndeki parçaların (motor,
  hoparlör, röle) alanı büyüdü; kabloların tahtadaki delikleri değişmesin diye eski genişlik `slot` olarak kaldı
  (cihazlardaki gibi): plan ve Tahtada kur aynı.
- Karar: **laboratuvar cihazları bu turun dışında.** Fonksiyon üreteci ve osiloskop gerçeğin %60'ı, güç kaynağı
  %50'si, multimetre %60'ı (önceki kararlar: kadrajda tahta en az %70). Gerçek ölçüye alınırlarsa tahta kadrajın
  küçük bir parçası olur; kullanıcıya soruldu.
- Karar: **bacak sırası değişmedi.** Transistörlerin tahtadaki bacak sırası uç sırası (BJT'de C-B-E, FET'te D-G-S).
  BC107 (E-B-C üçgeni) ve BC547/2N7000 buna uyar; IRF510'un gerçek sırası G-D-S, BF245A ve 2N5457'ninki D-S-G.
  Düzeltmek planın deliklerini ve KiCad izini değiştirir; kullanıcıya soruldu.
- KiCad dışa aktarmada BC107 ve IRF510'un izi hâlâ düz sıralı TO-92 izi (delikler aynı); 3B model değişti.
- Lehim rehberi kılıfı modele göre söyler ("TO-18 (metal kılıf; sekme emetörün yanında)", "TO-220").

**Sıradaki adaylar** (bu turda dokunulmadı): PC817 krem rengi (gerçeği siyah), KBP307'nin bacak aralığı (2,84 mm;
gerçeği 3,81 mm), kollu anahtarın gövdesi (4 mm yüksek; gerçek mini anahtar ≈ 9,5 mm), DIP gövde genişliği (5,84 mm;
gerçeği 6,35 mm), transformatör (belirli bir ürün yok; ≈ 2/3 ölçek), direnç ve LED bacak çapı (0,71 mm; gerçeği
0,5–0,6 mm), potansiyometrenin gövdesi (mavi kutu; PTV09A metal çerçeveli).

**Performans.** Geometri paylaşılır (TO-92 gövdesi tek geometri), silindirler 20–28 kenarlı. Telefon öykünmesinde
(iPhone 13, işlemci 4 kat yavaş, 3B her karede yeniden çizilirken) on örnekte önce / sonra kare hızı ölçüm
gürültüsünün içinde; sahnenin üçgen sayısı ±%9 (ör. röle + BC107: 27 618 → 28 800; BC107 yükselteç: 25 524 →
25 122). Birim testinde model başına üçgen sınırı var.

### 3B: okunurluk önce (2026-11-12)

İlke: **gerçekçilik değil okunurluk.** Gerçek bir breadboard'da parçalar sıkışıktır, kablolar üst üste biner; ders
aracında ise her parçanın tek bakışta seçilmesi gerekir. Parçalar sade, tanınır ve birbirine değmeyen biçimde
çizilir. Bu bölüm iki önceki kararın yerini alır: "3B modeller: gerçek ölçüler"in **ölçek kuralı** (kılıf biçimleri
ve veri sayfası kaynakları geçerli kalır) ve "3B: cihaz kabloları, timsah kıskaç" bölümünün **tamamı** (kıskaç ve
kısa test teli kodu silindi: `clips.ts`, `clipPlan.ts`, `clipModel.ts`, `tests/kiskac-3b.test.ts`).

**Ayak izi kuralı.** Tahtadaki her parçanın gövdesi bacak deliklerinin çevresinden her yönde en çok yarım delik
(1,27 mm) taşar; yüksekliği kartın üstünden en çok 4 delik aralığı (10,2 mm), kondansatörde en çok 6 (15,3 mm).
Sabitler `src/bench3d/parts.ts`'te: `OVER = 0,45` (taşma; yarım delikten az, komşu delikteki gövdeye değmez),
`CLEAR = 1,0` (gövdenin altı kartın 2,5 mm üstünde: köprü telleri gövdelerin altından geçer). Kılıf biçimleri
3b-modeller'deki gibidir; ölçüler:

| Parça | 3b-sade'de |
|---|---|
| Direnç, diyot, zener | Ø 2,3 mm; gövde kartın 2,5 mm üstünde |
| Elektrolitik kondansatör | 2 × 1 delik oval kutu; boyu kapasiteyle 1,7–2,6 delik (1 µF–1000 µF), kartın üstünden en çok 3,6 delik |
| Kutupsuz kondansatör | kapasiteye göre disk, damla ya da kutu film (3b-modeller'deki ayrım); hepsi 2,3 mm'den ince |
| LED | 2 × 1 delik oval mercek, boyu 1,6 delik |
| TO-92 (BC547B, BF245A, 2N7000…) | D kesit durur; düz yüzden sırta 2,3 mm |
| TO-18 (BC107) | metal kapak, flanş ve sekme durur; boy × 0,8, en × 0,62, derinlik × 0,42 |
| TO-220 (IRF510, 7805, LM317) | 7,4 mm geniş, 2,2 mm kalın, tırnağın tepesi kartın 4 delik üstünde; delikli metal tırnak durur |
| Buzzer | alçak oval disk (2 × 1 delik) |
| Kollu anahtar (tek ve çift yollu) | gövde 1,6 mm, kol 1,8 mm |
| Potansiyometre | gövde 2 mm, çarkı öne bakar (Ø 3,6 mm) |
| LDR, NTC, sigorta, optokuplör, köprü diyot, basmalı düğme | 1 delik derin gövde |
| DIP entegre, 7 parçalı gösterge | gövde kartın 2,5 mm üstünde; gösterge 4,9 × 6,9 delik |

- Karar: kural kondansatöre 6 delik yükseklik tanır, ama uzun kutu arkasındaki parçayı örttüğü için (gerilim
  katlayıcıda C1, C2'nin %31'ini kapatıyordu) elektrolitik en çok 3,6 delik. Aynı nedenle kollu anahtar, LED ve
  potansiyometre de alçaltıldı.

**Çakışma yok.** Hiçbir iki parçanın gövde kutusu birbirine, direklere ya da plakaya değmez; bir delikte tek şey
vardır; köprüler, direk telleri, fişler ve gövdeler birbirinin içinden geçmez. `tests/tezgah-sade.test.ts` bunu 81
örneğin hepsinde denetler (9 test). Hiçbir örneğin tahta planını değiştirmek gerekmedi.

**Tahta dışı parçalar.** Pil, AC kaynak, akım kaynağı, motor, hoparlör, lamba, röle, transformatör ve su haznesi
tahtanın soluna (kaynaklar) ya da sağına (yükler) dizilir, önüne değil (`breadboard.ts` → `TABLE`, `isSidePart`).
En büyük boyutları yarım boy tahtanın genişliğinin dörtte biri: `SIDE_MAX = 8` delik (20,3 mm). Model 3b-modeller'deki
biçimiyle kurulur, sonra tek katsayıyla küçültülür (`registry.ts` → `fitSide`): oranlar korunur.

- Karar: **röle tahta dışı parça olarak kaldı** (sağda, vida terminalli kartıyla).
- Karar: **Arduino istisna.** Kendi kartıdır, uçları 2,54 mm aralıklıdır; gerçek ölçüsünde solda durur ve atlama
  telleri doğrudan deliklere gider (gerçekte de öyle kurulur).
- Karar: **laboratuvar cihazlarının ölçeği ve "tahta en az %70" kadrajı değişmedi.**

**Bağlantı direkleri.** Tahtanın altında ince bir taban plakası (kalınlık 0,6 mm; yanlardan ve önden 3 mm, arkadan
13,7 mm taşar), plakanın arka kenarında (cihazlara bakan yanda) bir sıra bağlantı direği (`posts.ts`, `postModel.ts`).

- Cihaz bağlanan **her ağa bir direk**; ortak ağ (GND) tek direkte, muz fişler üst üste takılır.
- Direğin üstünde **kısa ağ adı** (en çok 8 karakter, örnek içinde tekil): `GND`, `+12 V` (güç kaynağının ya da
  pilin + ucu), `GİRİŞ` (üretecin çıkışı), `TTL`, `CH1`, `CH2`, `A1 +`, `A1 −`, `PS1 −`, `M1 +`, `K1 NA`, `T1 S1`.
  Ada karar veren uç sırası: güç kaynağı ya da pil +, üreteç, osiloskop, ölçü aleti, kaynağın − ucu, tahta dışı parça.
- Kablolar **yalnızca direklere** takılır: tahtanın üstünden ya da önünden geçmez (`postReport().overBoard` her
  zaman 0). Cihaz kablosu soketten çıkar, masaya sarkar, tahtanın arka kenarının gerisinden düzgün bir kavisle fişe
  arkadan girer; aynı cihazın kabloları soketlerinden masaya yan yana iner, direklerine oradan ayrılır. Timsah kıskaç ve
  kısa test teli yok.
- Karar (istekte yazmıyordu, ilkeden çıkarıldı): **tahta dışı parçaların kabloları da direklere gider.** Pil, motor,
  röle gibi parçaların kalın kabloları tahtanın üstünden deliklere inince parçaları örtüyordu (röle örneğinde bir
  direncin %40–68'i). Kablo parçanın tahtaya bakan yanından masaya iner, plakanın yanından arkaya dolanır, direğe
  arkadan girer.
- **Renkler.** Osiloskop CH1 sarı, CH2 mavi; üreteç çıkışı kırmızı (TTL turuncu); güç kaynağı ve pil + kırmızı;
  toprak ağına giden her kablo siyah; ölçü aletinde + kırmızı, − siyah; rölenin ve transformatörün üçüncü ve sonraki
  uçları yeşil, mor, beyaz. Direk ve tahtaya giden teli, direğe adını veren kablonun rengindedir.
- **Direkten tahtaya tel.** Direkten ağın tahtadaki deliğine (ağın cihaz deliklerinden arka kenara en yakını:
  ray ya da en arkadaki satır) ince (Ø 0,6 mm), kartın 0,8 mm üstünde yatık bir tel gider. Yol dik açılı ve
  kesişmesizdir (baskı devre yolu gibi): tel direğin önünden çıkar, direk sırası ile tahtanın arka kenarı arasındaki
  kanalda kendi izinde yana gider, deliğin sütununun yarım delik yanındaki şeritte (iki sütunun arasında, dolu bir
  deliğin üstünden geçmeden) deliğin hizasına iner. Direkler tellerinin şerit sırasıyla dizildiği için şeritler
  kesişmez; sola giden tellerde sağdaki, sağa gidenlerde soldaki tel tahtaya daha yakın izi alır.
- Direkler tellerinin hizasına, aralarında en az 3 delik (çok direkte en az 2) bırakarak yerleşir (`spread`: hedeften
  sapmaların kareleri toplamı en küçük).
- Planın delikleri değişmez: tel, planın o ağın kablolarına ayırdığı deliklerden birine gider; öbür delikleri 3B'de
  boş kalır (yalnızca onları ağa bağlayan köprüler de çizilmez). **Tahtada kur**'da direkler şemanın planındaki yerde
  durur; öğrencinin deliğe taktığı her kablo için direkten o deliğe bir tel çizilir, takılmamış kablonun direği
  telsizdir. Tepeden görünümde cihaz kartları direk sırasının gerisindedir.
- **Köprü telleri** de inceldi (Ø 0,6 mm) ve alçaldı: kısa köprü kartın 1 mm üstünde, en uzunu (30 delik) 4,6 mm;
  köprü düz gider (yay yalnızca uçlarda). Gövdeler ve direk telleri köprüler için engeldir (`jumpers.ts`).
- Direkler, plaka ve teller **şemaya ve KiCad'e girmez** (yalnızca `src/bench3d` ve `BenchView`).

**Örtülme ölçümü.** Varsayılan kamerada (masaüstü 1440 × 900, iPhone 13 dikey ve yatay) hiçbir tahta parçasının
gövdesinin ekrandaki alanının %10'undan fazlası başka bir parça, kablo, direk, fiş, köprü ya da tel tarafından
örtülmez. Ölçüm ios-kontrol'de ("3B tahta parçaları örtülmüyor"): her tahta parçası için iki çizim; (A) parça tek
başına, (B) bütün sahne; pay = 1 − B/A; pay %5'i geçerse üçüncü çizim örteni söyler. En çok örtülen parça (masaüstü /
dikey / yatay):

| Örnek | 3b-modeller | 3b-sade |
|---|---|---|
| `diyot-dc` | %0 / %0 / %0 | %0 / %0 / %0 |
| `bjt-yukseltec-kuplajli` | RC %8 / %5 / %3 (kablo) | %0 / %0 / %0 |
| `mosfet-yukseltec` | RG %63 / %68 / %50 (IRF510 ve kablo) | %0 / %0 / %0 |
| `yarim-dalga` | RL %55 / %78 / %73 (kondansatör ve kablo) | C2 %7 / %7 / %8 (önündeki anahtar) |
| `dc-motor` | S1 %7 / %13 / %32 (motor kablosu) | %0 / %0 / %0 |
| `hoparlor` | tahtada parça yok | tahtada parça yok |
| `transformator` | %0 / %0 / %0 | %0 / %0 / %0 |
| `jfet-karakteristik` | %0 / %0 / %0 | %0 / %0 / %0 |
| `fet-yukseltec-kuplajli` | %0 / %0 / %1 | %0 / %0 / %1 |

Aynı ölçüm 81 örneğin hepsinde, üç ekranda yapıldı: **68 örnekte** hiçbir tahta parçası %10'u aşmıyor. **13 örnekte**
aşan parça var; örten kablo değil, bir satır önüne takılı komşu parçadır (tek istisna yürüyen ışıkta bir köprü teli):

| Örnek | %10'u aşan parça (en kötü ekran) · örten |
|---|---|
| `yuruyen-isik` | LED1 %44 (köprü teli, LED2), LED5 %26, LED8 %18, LED4 %16 (yanındaki LED) |
| `kopru-diyot` | S1 %31 (C1) |
| `gerilim-katlayici` | C2 %30 (C1) |
| `potansiyometre` | LED1 %28 (P1) |
| `baraj-tek-isik` | C3 %28 (C2) |
| `7805-besleme` | C1 %25 (C2) |
| `opamp-karsilastirici` | LED2 %25 (LED1) |
| `role` | LED1 %24 (LED2); 3b-modeller'de LED1 %57, R2 %40–68, D1 %24 (pil ve röle kabloları) |
| `baraj-cubuk` | C2 %20 (C3) |
| `ard-trafik-isigi` | LED2 %18 (LED1) |
| `motor-h-koprusu` | S1 %18, S4 %14 (S3) |
| `555-astabil` | CV %17 (LED1) |
| `bcd-7-segment` | S2 %15 (S1, S3) |

- Neden: varsayılan kamera 30–36° eğimle bakar; bir satır öndeki 2 delik yüksekliğindeki gövde arkadakinin alt
  yarısını kapatır. Parçayı küçültmek payı az değiştirir (örten de örtülen de küçülür: LED, potansiyometre ve
  elektrolitik alçaltılınca paylar 34 → 25, 36 → 28, 28 → 17 oldu).
- Karar: **bu turda planın delikleri ve kamera değişmedi.** Çözüm ya bu parçaların arasına boş satır bırakan bir plan
  ya da daha dik bir kamera; ikisi de Tahtada kur'u, KiCad izlerini ya da "tahta en az %70" kadrajını etkiler.
  ios-kontrol maddesi istenen dokuz örneği denetler; 13 örnek kullanıcıya soruldu.

**Değişmeyenler.** Simülasyon ve şema kodu değişmedi. KiCad dışa aktarma 81 örneğin hepsinde bayt bayt aynı
(3b-modeller ile karşılaştırıldı); tahtadaki parçaların delikleri de aynı. Değişen plan verisi: tahta dışı parçalar
öne değil yana geçtiği için 14 örnekte bu parçaların kablo delikleri (12'sinde onlara bağlı köprüler de) yer
değiştirdi: `role`, `role-transistor`, `role-muhurleme`, `dc-motor`, `motor-jenerator`, `motor-h-koprusu`,
`lamba-ani-akim`, `hoparlor`, `sigorta`, `555-ses`, `ard-melodi`, `ard-role`, `baraj-cubuk`, `baraj-tek-isik`.

**Performans.** Telefon öykünmesinde (iPhone 13, 3B her karede yeniden çizilirken) on örnekte kare hızı değişmedi:
işlemci 4 kat yavaşken ortalama 144,3 → 143,2 kare/s (ikişer ölçüm; tek ölçümler 136–150 → 138–152, bir ölçümde 112, yinelenince 139), normal hızda
146–152 → 147–152. Sahnenin üçgen sayısı ortalama %14, çizim çağrısı %23 arttı (direkler, fişler, teller, plaka; ör.
röle + BC107: 28 800 → 32 676 üçgen, 188 → 221 çizim). ios-kontrol sınırı: en az 30 kare/s, en çok 40 000 üçgen.

**Denetim.** Birim testleri 2145 / 2145. Tam ios-kontrol normal hızda 508 maddeden 507'si geçti, konsol hatası yok;
kalan madde bilinen kararsız "telefon hızı (4 kat yavaş işlemci)" (şema görünümü; 3B planı o görünümde hesaplanmaz).
Tek başına yinelenince yeni derlemede 4 koşunun 3'ü geçti (en yavaş örnek 29,4 / 37,5 / 35,4 / 34,4 kare/s; sınır 30),
3b-modeller derlemesinde 3 koşunun 3'ü (36,4 / 36,8 / 37,7).

**Açık sorular** (kullanıcıya soruldu; kararlar: "3B: dik kamera, açık adlar, etiketler").

- Tahta dışı parçaların kabloları da direklere gitsin mi (şimdiki), yoksa yalnızca cihazlarınki mi?
- Art arda satırlardaki parçalar (yukarıdaki liste) için: kamera eğimi mi artsın, plan mı seyrekleşsin, böyle mi
  kalsın?
- Direk adlarında tahta dışı parçalar: "M1 +", "K1 NA", "T1 S1" yeterince açık mı?

### 3B: dik kamera, açık adlar, etiketler (2026-11-13)

"3B: okunurluk önce"nin açık sorularına kullanıcının kararları ve dört düzeltme (dal `3b-sade-2`).

**Karar 1: tahta dışı parçaların kabloları direklerde kalır** (pil, motor, röle, lamba, hoparlör, transformatör…;
Arduino'nun atlama telleri doğrudan deliklere).

**Karar 2: varsayılan kamera dikleşti (48°).** İstek: 81 örneğin hepsinde, üç ekranda hiçbir tahta parçasının %10'dan
fazla örtülmediği en küçük eğim, en çok 50°; "tahta en az %70" korunur, gerekirse yalnızca uzaklık ayarlanır; tahta
planına, Tahtada kur'a ve KiCad'e dokunulmaz.

- Tarama: masa üstü cihazı olan örneklerde varsayılan eğim masaüstünde 36°, yatay telefonda 30°, dikey telefonda 24°
  (cihazların üstü sığıyorsa) ya da 30° idi; 36°'den 50°'ye 2°'lik adımlarla her örnek ve her ekranda yeniden
  kadrajlanıp örtülme ölçüldü (`scene.freeElevation` denetim kancası).
- Sonuç: **50°'ye kadar hiçbir eğimde 81 örneğin hepsi geçmiyor.** %10'u aşan örnek sayısı (masaüstü / dikey / yatay):

  | Eğim | Masaüstü | Dikey telefon | Yatay telefon |
  |---|---|---|---|
  | eski varsayılan (36° / 24–30° / 30°) | 13 | 13 | 13 |
  | 36°, 38° | 13 | 13 | 13 |
  | 40° | 12 | 11 | 13 |
  | 42° | 12 | 10 | 13 |
  | 44°, 46° | 10 | 10 | 13 |
  | 48°, 50° | 10 | 10 | 12 |

  Sayılara masa üstü cihazı olmayan (zaten 52°'den bakılan) altı örnek dahildir; eğim onları etkilemez.

- **48°**, üç ekranda da 50° ile aynı örnekleri geçiren en küçük eğim; 50°'de paylar 1–3 puan daha düşük, geçen örnek
  aynı. Masa üstü cihazı olan örneklerde üç ekranın varsayılan eğimi 48° oldu (`FREE_ELEVATION`); tahta payı değişmedi
  (masaüstü %47, telefon %72): yalnızca uzaklık ayarlanır.
- Masa üstü cihazı olmayan örnekler zaten 52°'den bakılıyordu (`ELEVATION.free`); onlara dokunulmadı.
- Sonuç olarak değişen: dikey telefonda arkadaki cihazların üstü artık kadraja sığmaz (24°'lik "cihazların üstü
  kırpılmaz" kadrajı kalktı; kısa ekrandaki eski davranış: üstler kırpılır, tahta %72 kalır). Cihazların tamamı
  Kamera → Cihazlar'da görünür.
- 48°'de (ve 50°'de) hâlâ %10'u aşan örnekler (dokunulmadı; plan ve parça yerleşimi sabit):

  | Örnek | En çok örtülen parça (masaüstü / dikey / yatay) |
  |---|---|
  | `yuruyen-isik` (cihazsız, 52°) | LED1 %43 / %43 / %44 (yanındaki LED ve bir köprü teli) |
  | `kopru-diyot` | S1 %29 / %29 / %30 |
  | `baraj-tek-isik` (cihazsız, 52°) | C3 %28 / %27 / %28 |
  | `opamp-karsilastirici` (cihazsız, 52°) | LED2 %25 / %22 / %25 |
  | `gerilim-katlayici` | C2 %21 / %21 / %23 |
  | `baraj-cubuk` (cihazsız, 52°) | C2 %18 / %20 / %17 |
  | `potansiyometre` | LED1 %18 / %16 / %22 |
  | `ard-trafik-isigi` (cihazsız, 52°) | LED2 %17 / %16 / %17 |
  | `bcd-7-segment` (cihazsız, 52°) | S2 %15 / %14 / %14 |
  | `role` | LED1 %14 / %16 / %22 |
  | `motor-h-koprusu` | geçti / geçti / S1 %18 |
  | `7805-besleme` | geçti / geçti / C1 %13 |

  Düzelenler: `555-astabil` (üç ekran), `7805-besleme` ve `motor-h-koprusu` (masaüstü ve dikey). Kalanlarda örten,
  bir satır önüne takılı komşu parçadır; 50°'de de aşarlar (50°'de paylar: yürüyen ışık %44, köprü diyot %28,
  karşılaştırıcı %26, gerilim katlayıcı %20, potansiyometre %15, röle %13).
- **Tahta payı hiçbir örnekte düşmedi.** Kısa ve geniş kadrajda (yatay telefonda tam ekran: 48°'de pay %72'den %53'e
  iniyordu) ve yanında pil, motor ya da trafo olan dokuz örnekte telefonda (pay zaten %59–64: kadraja yan parçalar da
  sığar) eğim, pay eski değerine dönene kadar 2°'lik adımlarla düşer: dikeyde 38–42°, yatayda 34–36°
  (`transformator`, `adaptor`, `transformator-dc`, `role`, `dc-motor`, `motor-jenerator`, `motor-h-koprusu`,
  `lamba-ani-akim`, `sigorta`). Masaüstünde 55, telefonda 46 cihazlı örnek 48°'dedir.

**Karar 3: direk adları kısa kalır, açık adı dokununca ya da üstüne gelince görünür.** `Post.title` (`posts.ts`,
metinler `tr.bench.posts.long`): cihazın ya da parçanın etiketi, türü ve ucun açık adı.

| Kısa ad | Açık ad |
|---|---|
| `GND` | GND · toprak (ortak uç) |
| `+12 V` | PS1 güç kaynağı · + çıkış (12 V) ya da B1 pil · + uç (12 V) |
| `PS1 −` | PS1 güç kaynağı · − çıkış |
| `GİRİŞ`, `TTL`, `COM` | FG1 fonksiyon üreteci · çıkış (OUT) / TTL çıkışı / ortak uç (COM) |
| `CH1`, `CH2` | OSC1 osiloskop · 1. kanal (CH1) / 2. kanal (CH2) |
| `A1 +`, `V1 −` | A1 ampermetre · + uç, V1 voltmetre · − uç |
| `K1 NA`, `K1 NK`, `K1 C`, `K1 S1` | K1 röle · normalde açık uç / normalde kapalı uç / ortak uç / sargı ucu 1 |
| `T1 P1`, `T1 S1` | T1 trafo · primer 1, T1 trafo · sekonder 1 |
| `M1 +`, `LP1 1`, `HP1 1`, `H1 3` | M1 motor · + uç, LP1 lamba · 1. uç, HP1 hoparlör · 1. uç, H1 su haznesi · 3. seviye probu |

Masaüstünde fare direğin, fişlerinin, kablosunun ya da telinin üstüne gelince; telefonda dokununca ağ vurgulanır ve
direğin etiketi açık adı gösterir (mavi, öncelikli: başka etiketler ona yer açar). Vurgu kalkınca kısa ad geri gelir.

**Düzeltme 4: tahta dışı parçalar ve Arduino hiçbir zaman tahtanın önünde durmaz.** Yan sütun breadboard'ların
ortasına göre diziliyordu; sütun tahtadan uzun olunca (Arduino 27 delik derin; Arduino + pil 33,5) öndeki parça
tahtanın ön kenarını geçiyordu (`ard-role`'de B1 6 delik). Artık sütun ön kenara hizalanır ve arkaya uzar; arkada
cihazların önüne varacak kadar uzunsa kalan parçalar bir dış sütuna geçer (`breadboard.ts`). Parçaların kablo delikleri
değişmedi. `tests/tezgah-sade.test.ts` 81 örnekte hiçbir tahta dışı parçanın ve Arduino'nun gövdesinin ön kenarı
geçmediğini denetler.

**Düzeltme 5: etiketler.** Etiket kutuları zaten kesişmiyordu (çakışan etiket gizleniyordu); ama 4 px arayla yığılıp
parçaların üstüne oturuyor, hangi etiketin hangi parçaya ait olduğu karışıyordu. Kurallar (`scene.ts` →
`positionOverlay`):

- Etiketler ekranda birbirine binmez; aralarında en az 8 px (`LABEL_GAP`). Uç harfleri de yer tutar.
- Yer yoksa etiket kaydırılır: parçanın üstü, sağ üstü, sol üstü, iki kat üstü, altı, çaprazlar, yanlar, üç kat üstü.
- Etiket başka bir parçanın ya da direğin noktasının üstüne oturmaz.
- Hiçbir konum uymuyorsa etiket gizlenir; parçası **seçilince** ya da (masaüstünde) **üstüne gelinince** etiketi
  öncelik alır ve görünür (öbür etiketler ona yer açar).
- ios-kontrol "3B etiketler": yürüyen ışık, 555 astabil ve BCD–7 parçalı örneklerinde, üç ekranda görünen etiket
  kutularından kesişen çift yok, en dar aralık en az 7 px, yanlardan taşan yok; etiketi gizli bir parçanın üstüne
  gelince ya da dokununca etiketi görünüyor.

**Denetim.** Birim testleri 2146 / 2146. Tahta parçalarının ve kabloların delikleri ile KiCad çıktısı 81
örnekte main ile bayt bayt aynı. Tam ios-kontrol normal hızda 512 maddeden 511'i geçti, konsol hatası yok; kalan madde
bilinen kararsız "telefon hızı (4 kat yavaş işlemci)" (şema görünümü; 3B planı o görünümde hesaplanmaz; önceki dalların
tam koşularında da farklı örneklerle kalmıştı). Tek başına yinelenince 3 koşunun 2'si geçti (en yavaş örnek 32,7 /
33,6 / 22,3 kare/s; sınır 30). Değişen ios-kontrol maddeleri: "Telefon 3B (iPhone 13)" artık cihazların üstünün
kırpılmamasını istemez; "3B tahta parçaları örtülmüyor" varsayılan eğimi ve tahta payını da denetler; yeni maddeler
"3B etiketler" (üç ekran), "3B direklerin açık adı", kablo maddesinde `ard-role`.

### 3B: tahta düzeni (tahta şema gibi okunur) (2026-11-14)

Sorun (kullanıcı): 3B tezgâhta devreler elektrik olarak doğruydu ama okunmuyordu. Örnek `diyot-dc`: şemada
PS1+ → D1 → A1 → R1 → GND, V1 dirence paralel. Tahtada D1 üst yarıda, R1 alt yarıdaydı; ampermetre ile voltmetre aynı
direği paylaşıyordu (V1 + "A1 −" direğinde, V1 − GND direğinde): voltmetrenin dirence paralel olduğu görünmüyordu.
Dal `tahta-duzen` (main d2d134c'nin üstünde; istekte adı geçen `hover-vurgu` dalı ne yerelde ne origin'de vardı, üstüne
gelince çıkan açık adlar zaten main'deydi).

**1. Her alet ucunun kendi direği** (`posts.ts`). Direkler ağa göre değil, alet ucuna göre açılır: bağlı her alet ucunun
(laboratuvar cihazları ve tahta dışı parçalar: pil, motor, röle, lamba, hoparlör, transformatör…) kendi direği, kendi
kablosu ve direkten tahtaya kendi teli var. Aynı ağa giden iki alet ucu ayrı direklerde durur; direkte üst üste fiş
yok. Direğin adı alet ucunun adı:

| Alet | Adlar |
|---|---|
| Güç kaynağı | `PS1 +`, `PS1 −`; iki çıkış da bağlıysa `PS1 1+`, `PS1 1−`, `PS1 2+`, `PS1 2−` |
| Pil | `B1 +`, `B1 −` |
| Ampermetre, voltmetre, multimetre | `A1 +`, `A1 −`, `V1 +`, `V1 −`, `MM1 +`, `MM1 −` |
| Fonksiyon üreteci | `FG1 OUT`, `FG1 TTL`, `FG1 COM` (ön paneldeki yazılar) |
| Osiloskop | `CH1`, `CH2`; toprak ucu tek kanal bağlıysa `CH1 toprak`, iki kanal da bağlıysa `CH toprak` (cihazın tek toprak ucu var) |
| Tahta dışı parçalar | öncesi gibi: `K1 NA`, `T1 S1`, `M1 +` … |

Eski adlar (`GND`, `+12 V`, `GİRİŞ`) kalktı. Açık ad (direğe, fişine, kablosuna ya da teline dokununca ya da üstüne
gelince) yalnızca o direkte görünür; aynı ağın öbür direkleri vurgulanır ama kısa adlarıyla kalır. Direkler arası
aralık 3 delik; hedef delikler dar bir alandaysa direkler de sıkışır (en az 2 delik), etiketler iki sıraya dizilir.

**2. Teller ölçülen parçanın yanına iner** (`breadboard.ts` → `seriesHole`). Ölçen uçlar (voltmetre, ampermetre,
multimetre, osiloskop kanalı) şemada bağlı oldukları bacağın şeridine, o bacağa en yakın boş deliğe takılır. İki uçlu
gerilim ölçerin iki ucu, ikisinin ağında da bacağı olan (paralel bağlı olduğu) parçanın iki bacağının yanına gelir;
birden çok aday varsa şemada en yakın olanı. Öbür durumda bacak, şemada uca en yakın olanıdır (uçların şemadaki
konumları arasındaki uzaklık). Köprüler önce yerleşir, alet uçları kalan deliklerden bacağa en yakınını alır.

- **Yorum (istekte iki kural çakışıyordu):** "her alet ucunun teli bacağın şeridine" ile "toprak − rayına, besleme +
  rayına". Uygulanan: kaynakların ve yüklerin uçları (güç kaynağı, pil, üreteç, osiloskobun toprak ucu, motor, röle…)
  toprak ya da besleme ağındaysa raya gider; ölçen uçlar her zaman bacağın yanına (V1 − toprak ağında olsa da direncin
  bacağının şeridine).
- Ağın tahtada hiç bacağı yoksa (iki alet ya da bir aletle bir tahta dışı parça arasında, ör. AC kaynak → ampermetre →
  transformatör): toprak ya da beslemeyse ray, değilse uçların buluştuğu boş bir şerit.
- Arduino'nun atlama telleri eskisi gibi (kendi yanındaki en yakın şeride).

**3. Seri yol şemayı izler** (`breadboard.ts` → zincirler). Zincir: akım taşıyan tam iki ucun buluştuğu ağlarla art
arda bağlı iki bacaklı tahta parçaları ve ampermetreler (voltmetre ve osiloskop uçları sayılmaz; toprak ve besleme
ağları raya gider, zinciri böler). Zincirin parçaları şemadaki sırayla aynı yarıda soldan sağa, ortak bacakları aynı
şeritte dizilir. Yön: kaynağın + yanından toprak yanına; belli değilse şemadaki konum (soldan sağa, yukarıdan aşağıya).
Ampermetrenin girdiği yerde iki parça arasında bir şerit boş kalır: A1 + önceki parçanın çıkış şeridine, A1 − sonraki
parçanın giriş şeridine. Zincirin ucundaki ampermetrenin dış ağının tahtada bacağı yoksa ampermetre ile komşusu boş bir
şeritte buluşur. 81 örneğin 48'inde toplam 64 zincir var.

- **Ortalama:** alet ucu sayısı 6 ve üstü olan devre tahtada ortalanır (Arduino'lu devreler dışında). Solda yığılı
  devrede direklerin telleri tek yönden yelpaze yapıyor, direklerle tahtanın arka kenarı arasındaki kanala sığmıyordu
  (transformatör örneğinde 11 iz; kanal 6 iz alır). Ortalanınca teller iki yana eşit açılır: en çok 5 iz. Az uçlu
  devreler yerinde kalır (Tahtada kur'un Deney 9 kurulumu ve testlerindeki delik adları değişmedi).
- Üç bacaklı parçalar (transistör, potansiyometre) ve entegreler zincire girmez; onların çevresi eski kuralla yerleşir.

**4. Multimetreler %30 küçüldü** (`instruments.ts` → `DMM_SHRINK = 0,7`): ampermetre, voltmetre ve multimetre. Güç
kaynağı, üreteç ve osiloskop aynı.

**Karta aktar eski planında kaldı.** İstek: simülasyon, şema ve KiCad değişmesin. Baskı devre (KiCad, Gerber) ve
delikli plaket rehberi tahta planından üretiliyor; plan değişince onlar da değişirdi. Bu yüzden iki plan var:
`planBreadboard` (3B tezgâh ve Tahtada kur: yeni düzen) ve `planCard` (Karta aktar: önceki yerleşim, değişmedi).
Sonuç: delikli plaket rehberinin yerleşimi 3B tezgâhtakiyle artık aynı değil.

**Tahtada kur** yeni planı kullanır (örnek yerleşim ipucu, görevlerin hazır parçaları, direklerin yeri). Öğrencinin
kayıtlı kurulumları delik adlarıyla saklandığı için etkilenmez; görev bağlantılarındaki "seçili parçalar takılı"
başlangıcı parçaları yeni planın yerine koyar.

**Denetim.** `tests/tahta-duzen.test.ts` (81 örnek): her alet ucuna bir direk ve adları; her alet ucunun teli
bağlı olduğu bacağın şeridinde ve o bacağa en yakın boş delikte (kaynak uçları rayda); voltmetrenin iki teli paralel
bağlı olduğu parçanın iki bacağının yanında; seri komşular ortak şeritte, aynı yarıda, sırayla; ampermetrenin iki
yanındaki bacaklar arasında tam bir boş şerit; tahtadaki bağlantı (şerit, ray, köprü) şemanın ağlarıyla bire bir aynı;
planın yerleşimi Tahtada kur'un Denetle'sinden sorunsuz geçer; KiCad çıktısının 81 örnekteki özeti değişmedi
(`tests/veri/veri-kicad-ozet.json`; baskı devre bilerek değiştirilirse yenilenir). `tests/tezgah-sade.test.ts`:
direk, renk, tel ve çakışma testleri alet ucu başına direğe göre güncellendi; direk tellerinin izleri kanala sığar.
Sonuç: birim testleri 2153 / 2153 (92 dosya); tip denetimi 0 hata; tam ios-kontrol normal hızda 513 maddenin hepsi geçti, konsol
hatası yok. Karta aktar'ın planı, KiCad çıktısı ve plaket rehberi 81 örnekte önceki sürümle bayt bayt aynı (doğrudan
karşılaştırma). Değişen ios-kontrol maddeleri ("3B bağlantı direkleri"): her alet ucuna bir direk (BF245A 8, yarım dalga
5, BC107 kuplajlı 7), adlar alet ucunun adı, açık ad yalnızca üstüne gelinen direkte, tel en çok 110 mm (ön yarıdaki
bacağa inen tel tahtayı boydan geçer; eskiden 80 mm); yeni madde "3B tahta düzeni (1N4001 DC)". Gerçek iPhone'da
denenmedi.

### 3B: üstüne gelince vurgu yok (2026-11-14)

Sorun (kullanıcı): 3B'de fare bir kablonun ya da direğin üstüne gelince ağ vurgulanıyor, geri kalan her şey
soluklaşıyordu. Fare hızlı hareket edince vurgu yanıp sönüyor, hata varmış gibi görünüyordu. Dal `hover-vurgu` (main
d6e8eec'in üstünde).

**1. Üstüne gelmek hiçbir şeyi vurgulamaz ve soluklaştırmaz** (`scene.ts` → `onPointerMove`). Ağ vurgusu
(`highlightNet`) fare hareketinden ve farenin tuvalden çıkmasından kaldırıldı. Aynı ağın öbür direklerinin halkayla
işaretlenmesi de üstüne gelince değil, tıklayınca.

**2. Ağ vurgusu yalnızca tıklayınca ya da dokununca.** Masaüstünde bir kabloya, direğe, fişe, tele ya da köprüye
tıklayınca o ağ vurgulanır (kabloları parlar, öbür kablolar ve ağa dokunmayan parçalar soluklaşır, bacakları
işaretlenir, küçük şemada düğümün kabloları vurgulanır); aynı yere yeniden tıklayınca, boş yere tıklayınca ya da
Esc'e basınca kalkar. Fare çekilince vurgu durur. Telefonda davranış aynı kaldı (kabloya ya da direğe dokununca).

- **Yorum (istek: "parçaya tıklayınca o ağ vurgulansın"; parçanın birden çok ağı var):** fareyle bir parçaya
  tıklayınca tıklanan noktaya en yakın ucunun ağı vurgulanır; parça eskisi gibi seçilir de. Çalışırken anahtara
  tıklamak yalnızca anahtarı çevirir, basmalı düğme ve potansiyometre de vurgulamaz. Telefonda parçaya dokunmak
  yalnızca seçer (bugünkü gibi).
- Tepeden görünümde (Tahtada kur) vurgu yok (eskisi gibi).

**3. Etiket 200 ms durunca açılır** (`hover.ts` → `Dwell`, `HOVER_DELAY = 200`). Fare aynı parçanın ya da direğin
(fişinin, kablosunun, telinin) üstünde 200 ms durunca parçanın gizli etiketi öncelik alır, direğin kısa adının yerine
açık adı görünür. İmleç ayrılınca (başka nesneye geçince, tuvalden çıkınca ya da düğmeye basınca) hemen kapanır; aynı
nesnenin üstünde gezinmek süreyi yeniden başlatmaz. Hızlı geçişte hiçbir şey açılmaz. Tıklanan direğin açık adı vurgu
kalkana kadar görünür.

**4. Telefondaki hareket ipucu hiçbir etiketi örtmez** (`hover.ts` → `floatSpot`; `scene.ts` → `positionOverlay`,
`[data-float]`). Eskiden ipucu sabit bir yerdeydi ve etiketler için bir engeldi: çakışan etiket kaydırılıyor ya da ipucu
kalkana kadar gizleniyordu (yatay telefonda ipucu, 1N4001 DC'nin direk adlarının durduğu yerdeydi). Şimdi etiketler ipucu yokmuş gibi yerleşir;
ipucu onlardan sonra, Şema | 3B düğmesinin altından başlayarak görünen hiçbir etikete ve alttaki düğmelere 4
pikselden fazla yaklaşmayan ilk satıra konur. Sıra: tahtanın üstü (tek satır, sığmazsa iki satır), orada yer yoksa
tahtanın altı (yatay telefonda sol alt köşe, iki satır), o da yoksa tahtanın üstüne biner; hiç yer yoksa
gösterilmez. İlk dokunuşta kalkar (3B alanının herhangi bir yerine; 7 saniyelik süre de duruyor).

**Denetim.** `tests/hover-vurgu.test.ts` (15 test): bekleme (200 ms'den önce açılmaz, hızlı geçişte hiçbir şey
açılmaz, ayrılınca hemen kapanır, aynı nesnede süre yeniden başlamaz) ve ipucunun yeri (etiketlere değmez, dar yerde iki satır,
yatay telefonda tahtanın altı, yer yoksa gösterilmez, rastgele 81 düzen). ios-kontrol ("3B bağlantı direkleri"):

- Değişti: "3B ağ vurgusu (masaüstü, BF245A)": eskiden direğin üstüne gelince vurgu bekleniyordu; şimdi üstünde
  durunca vurgu yok, tıklayınca var, fare çekilince duruyor, boş yere tıklayınca ve Esc ile kalkıyor.
- Değişti: "3B direklerin açık adı (masaüstü)": açık ad 200 ms durunca.
- Yeni: "3B üstüne gelme (masaüstü, 1N4001 DC)": imleç direklerin ve parçaların üstünden üç tur hızla geçerken her
  adımda ölçülür: soluk ya da parlak malzeme, vurgulu ağ, açık ad, öne çıkan etiket yok; parçanın üstünde durunca
  etiketi 200 ms sonra öne çıkar.
- Yeni: "3B ağ vurgusu tıklayınca (masaüstü, 1N4001 DC)": parçaya ve direğe tıklayınca ağ vurgulanır, boş yere
  tıklayınca kalkar.
- Yeni: "3B (telefon): ilk açılıştaki ipucu": dört kadrajda (1N4001 DC kutuda ve tam ekranda, BC107 kuplajlı,
  transformatör) ipucu görünür, hiçbir etikete değmez, ipucu kalkınca görünen etiketler aynıdır, ilk dokunuşta kalkar.

Sonuç: birim testleri 2168 / 2168 (93 dosya); tip denetimi 0 hata; ilgili ios-kontrol bölümleri ("3B bağlantı
direkleri", telefondaki ipucu maddeleri, "Telefonda 3B") normal hızda 97 / 97, konsol hatası yok. Gerçek iPhone'da
denenmedi.

### 3B: ray yalnızca kalabalık ağda (2026-11-14)

Sorun (kullanıcı): `diyot-dc`'de PS1 + ve PS1 − önce + ve − raylarına gidiyor, oradan iki ayrı köprü teliyle diyoda
ve dirence iniyordu. Gereksiz bir dolambaç: labda kimse böyle bağlamaz. Dal `hover-vurgu` (aynı dalda, "üstüne
gelince vurgu yok"un üstünde). "Tahta düzeni"nin (2026-11-14) "kaynaklar raylarda" kuralının yerini alır.

**1. Kaynak uçları da ölçü aleti uçları gibi bağlanır** (`breadboard.ts` → `seriesHole`). Güç kaynağı, pil ve üreteç
uçlarının teli (ve osiloskobun toprak ucu, tahta dışı parçaların uçları), şemada bağlı olduğu bacağın şeridine, o
bacağa en yakın boş deliğe iner. `diyot-dc`: PS1 + diyodun anot şeridinde, PS1 − direncin boştaki ucunun şeridinde;
ray ve köprü yok.

**2. Ray yalnızca kalabalık ağda** (`RAIL_FROM = 3`). Toprak ya da besleme ağına tahtada 3 ya da daha çok parça
bacağı bağlıysa ağ raya alınır: bacakların şeritleri raya kısa köprülerle bağlanır, ölçmeyen uçlar (kaynaklar,
osiloskop toprağı, tahta dışı parçalar) raya gider; ölçen uçlar (voltmetre, ampermetre, multimetre, osiloskop
kanalı) yine bacağın yanına. 2 ya da daha az bacaklı hiçbir ağ raya gitmez.

- **Yorum (istek: "bir ağa 3 ya da daha fazla bacak bağlıysa o ağ raya alınsın"):** ray yalnızca toprak ve besleme
  ağı için. Kalabalık bir sinyal düğümü (ör. kollektörde üç bacak) raya alınmaz: tahtada iki çift ray var, + ve −
  işaretli; oraya sinyal koymak okumayı zorlaştırır. Sinyal düğümünün bacakları eskisi gibi şeritlerde, gerekirse
  köprüyle birleşir.
- **İki bacaklı ağ:** iki bacak da iki uçlu parçadaysa aynı şeritte buluşur (zincir düğümü; ağda ayrıca kaynak ucu
  olabilir, kaynağın teli o şeride iner). Bacaklardan biri transistör ya da entegredeyse yan yana gelebildiğinde
  aynı şerit, gelemediğinde iki şerit arasında tek köprü. 81 örnekte iki bacaklı 26 toprak ve besleme ağının 18'i
  aynı şeritte, 8'i tek köprüyle.
- **Halka (iki paralel kol: R1→D1 ve R2→D2, Schottky ile 1N4001):** her düğümde iki bacak olunca devre baştan sona
  tek sıra dizilemez. Halka, kaynağın bağlı olduğu düğümlerden kırılır: her kol kendi zinciri olur (kaynak yanından
  toprak yanına, biri üst yarıda biri alt yarıda), ortak düğümlerin şeritleri kanalın üstünden kısa birer köprüyle
  birleşir.
- **Köprü kanalın iki yanında:** iki yarıdaki şeritleri birleştiren köprü kanala en yakın satırlara (e ve f)
  takılır; eskiden a ve j satırlarına takılıp tahtayı boydan geçiyordu.
- **Dolu şerit:** bir şeritte beş delik var. Ağın şeritlerinde sıradaki uçlara yer kalmayacaksa son boş delik bir
  köprüye ayrılır; taşan uçlar o köprüyle bağlı yeni bir şeride iner. 81 örnekte yalnızca `opamp-evirmeyen`'de
  (toprakta tek bacak, beş alet ucu) iki uç (V1 −, V2 −) taşıyor.
- Karta aktar (baskı devre, KiCad, delikli plaket rehberi) değişmedi: orada toprak ve besleme eskisi gibi her zaman
  rayda (`planCard`).

Sonuç: 81 örneğin 17'sinde ray kullanılıyor (kalabalık toprak ya da besleme); 30 örnekte hiç köprü yok.

**3. Direk sırası tellerin indiği şeritlerin sırası; teller kesişmez** (`posts.ts` → `lanesOf`). Tel, tahtanın arka
kenarından iki sütunun arasındaki bir şeritte deliğin hizasına kadar ilerler, oradan yana, deliğe girer. İki sütunun
arasında iki şerit var (delikten üçte bir ve üçte iki delik ötede). Aynı sütuna inen tellerde arkadaki delik içteki,
öndeki delik dıştaki şeridi alır: dıştaki telin son adımı, içtekinin bittiği yerin ötesinden geçer. Direkler
şeritlerin soldan sağa sırasıyla dizilir; kanalda sola giden tellerde sağdaki, sağa gidenlerde soldaki tel tahtaya
daha yakın izi alır.

- Eskiden direkler deliklerin sırasındaydı ve tel deliğin yarım delik yanındaki tek şeridi arıyordu; aynı şeride üç
  ya da dört tel inince (artık kaynak uçları da bacağın şeridinde) teller birbirini kesiyor ya da üst üste
  biniyordu (3 örnek).
- Kalabalık şerit (aynı şeride dört tel, `opamp-eviren`): yer bulamayan tel komşu sütunun ötesindeki şeritten gelir
  ve komşularından önce yerleştirilir. 81 örnekte 3 tel böyle; onların direği, deliğinin sütun sırasının bir yanında
  durabilir.
- Kanaldaki izler arası aralık 0,36 delik; çok tel aynı yöne açılınca (transformatör: 14 uç, 8 iz) izler kanala
  sığacak kadar sıkışır (en az 0,26; teller birbirine değmez).

**Tahtada kur** yeni planı kullanır (örnek yerleşim, hazır parçalar, direklerin yeri). Görevin başlangıç tahtası
seçeneği "Güç rayları bağlı", "Güç kaynağı bağlı" oldu: güç kaynağının kabloları planın verdiği delikte hazır gelir
(kalabalık ağda ray, yoksa bağlı olduğu bacağın şeridi); varsa raylar arası kablolar da. Deney 9'da (transistör
anahtar) eskiden PS1 raylarda ve iki ray kablosu hazır geliyordu; şimdi PS1 + 7g'de, PS1 − 4g'de hazır gelir, ray
kablosu yok. Görev bağlantılarındaki ayar adı (`rails`) aynı kaldı. Eski görev bağlantıları içlerindeki eski
başlangıç tahtasıyla açılır (PS1 raylarda, kilitli); oradaki iki ray kablosu artık kilitli sayılmaz ("Tahtayı
boşalt" onları da kaldırır).

**Denetim.** `tests/tahta-ray.test.ts` (81 örnek, 5 test): 2 ya da daha az bacaklı hiçbir ağ rayda değil, raya giden
her ağ toprak ya da besleme ve en az 3 bacaklı, kalabalık ağın her şeridi raya köprülü; iki bacaklı ağda bacaklar
aynı şeritte ya da doğrudan köprüyle bağlı; kaynak uçları bacağın şeridinde (`diyot-dc`'de ray ve köprü yok); direk
sırası şerit sırası ve hiçbir iki direk teli kesişmiyor (yatayda tel çapından yakın geçmiyor); Tahtada kur planın
yerleşimini sorunsuz denetliyor. `tests/tahta-duzen.test.ts`: netlist şemayla bire bir aynı (değişmedi), alet ucu
testi yeni kurala göre (kalabalık ağda ölçmeyen uç rayda, öbür her uç bacağın şeridinde; taşan uç en çok 2),
KiCad özeti aynı. `tests/tezgah-sade.test.ts`: izler kanalın içinde (aralık artık sabit değil). `tests/cableFlow`,
`tests/tahta-gorev`, `tests/tahta-denetle`: raysız yerleşime göre güncellendi.

Sonuç: birim testleri 2174 / 2174 (94 dosya); tip denetimi 0 hata; tam ios-kontrol normal hızda 516 maddenin hepsi
geçti, konsol hatası yok. Bu sonuç üçüncü tam çalıştırmanın: ilkinde Tahtada kur'un kilitli ray köprüsü maddesi
(yeni plana göre güncellendi) ile telefon hızı maddesi, ikincisinde barajın "İçini göster" maddesi kaldı; son ikisi
tek başına yeniden çalıştırılınca geçti (zamanlamaya duyarlı, bu değişiklikle ilgisiz). Karta aktar'ın KiCad özeti 81
örnekte aynı. Değişen ios-kontrol maddeleri: "3B tahta düzeni (1N4001 DC)" (PS1 + diyodun anot şeridinde, PS1 −
direncin boştaki ucunda, ray ve köprü yok, direkler sütun sırasında; eskiden PS1 raylarda bekleniyordu) ve "Tahtada
kur (telefon, T6 öğrenci)" (kilitli güç kaynağı kablosu seçiliyken Çıkar pasif; eskiden kilitli ray köprüsünde Sil).
Gerçek iPhone'da denenmedi.

### Tahta: bacaklar aynı ağın şeridine doğrudan ("tahta sütunu", 2026-11-16)

Hata düzeltmesi (kod dondurma sırasında). Sorun (kullanıcı): FET yükseltecinde RG ve RD transistörün bacak sütununa
doğrudan takılabilecekken köprüyle bağlanıyordu. Neden: tezgâh planında bacak paylaşımı yalnızca iki bacaklıların seri
zincirinde ve bir önceki parçanın son sütununda vardı ("tahta düzeni" sınırı); BF245A'nın gate'i ortadaki bacak
olduğu için RG'ye hep köprü gidiyordu. Dal `tahta-sutun`. Kart planı (Karta aktar, KiCad) değişmedi.

**Kural.** Bir parçanın bacağı başka bir parçanın aynı ağdaki bacağıyla aynı şeride takılır (transistör, trimpot,
entegre dahil). Köprü teli yalnızca şeritte yer kalmayınca ya da iki bacak fiziksel olarak aynı şeride gelemeyince
(ör. kuplajlı FET'te RG gate ile toprak arasında: gate ve source yan yana, direnç en az 3 delik açılır).

**Yerleşim** (`src/bench3d/breadboard.ts`, yalnızca tezgâh planı):

1. Önce şekli sabit çok bacaklılar (entegre, düğme, gösterge), sonra sıralı bacaklılar (transistör, trimpot, köprü
   diyot, TO-220), sonra dik duran iki bacaklılar (LED, kondansatör: bacak aralığı 1–3, seçenekleri az), en sonda
   eksenliler (direnç, diyot); her grup şemadaki soldan sağa sırayla.
2. Her parça, bacaklarından biri ya da birkaçı aynı ağın var olan bir şeridine gelecek en iyi yere takılır
   (`bestSpot`); iki bacaklıda bacak aralığı Tahtada kur'un sınırları içinde denenir (direnç ve diyot 3–8, LED ve
   kondansatör 1–3; önce olağan aralık). Eşitlikte sinyal ağı yeğlenir (RG'nin bacağı gate şeridinde, toprakta değil).
   Seri zincir de ucundaki ağın şeridinden başlar (`placeChain`; önce soldan sağa).
3. İyileştirme turu: her parça (zincirdekiler dahil), şeritlerde buluşan bacak sayısı (şerit başına bacak − 1)
   artacak bir yere taşınabiliyorsa taşınır.
4. Gövdeler: parça satırında ilk bacağından son bacağına kadar delikleri kaplar; buzzer iki komşu satırı, TO-18
   (sekmesi öne bakar) öndeki komşu satırı da; orta kanalın iki yanında bacağı olan parça (entegre, gösterge) aradaki
   satırları. Yeni parça bu deliklere takılmaz. Ampermetrenin girdiği yerdeki boş şerit ayrılır.
   Yüksek parçanın gölgesi (`shadeRows`): kamera önden ve yukarıdan (48°) baktığı için arkasındaki satırlara
   (elektrolitik ve film kondansatör, transistör, TO-220, trimpot iki; disk ve çok katmanlı seramik, LED bir) başka
   parçanın gövdesinin ortası giremez, bacak ucu girer; kollu anahtarın geniş, kısa gövdesi için önündeki satır da
   gölgedir. Kısa açıklıklı eksenli parçada (2 delik) gövdenin tamamı sayılır. Zincirin kendi parçaları da birbirine
   gölge düşürür ("3B tahta parçaları örtülmüyor"; sıkılaşan yerleşimde yarım dalgada D1'in %41'i C2'nin ardında
   kalıyordu, son durumda en çok %9).
5. Şeritte parça bacaklarına en çok 4 delik; ağın alet kabloları için 1 (ağda iki ya da daha çok alet kablosu ya da
   raya inen köprü varsa 2) delik kalır. Bütün yollar (eski "önceki parçanın son sütunu" paylaşımı dahil) aynı sınırı
   kullanır. Bir ağın şeritleri dolu olduğunda köprü ağacı boş deliği çok olan şeritten kurulur (bir şeritten iki
   köprü çıkabilir; eskiden zincirdi ve ortadaki dolu şeritte köprü ucu bir bacağın deliğine düşüyordu).
6. Eski yolda "bir önceki parçanın son sütununu paylaş" seçeneği artık sütunların gerçekten boş olduğuna bakar (parçalar
   araya da yerleştiği için; bakmadığında baraj-çubuk'ta iki ağ kısa devre oluyordu).
7. Arduino'nun kalın fişi alet uçlarından sonra takılır: şeridinde gövde altında olmayan ve önünde (direklerden uzak
   yanında) hiçbir direk telinin inmediği bir deliğe (sıkışık şeritte tel fişin yanından geçmesin); yoksa aynı ağın başka
   bir şeridine, o da yoksa köprüyle bağlanan yeni bir şeride. Köprü uçları da gövde altındaki deliklerden kaçınır.

**Sonuç (81 örnek).** Köprü teli 361 → 238 (şerit–şerit 190 → 97, şerit–ray 144 → 116, ray–ray 27 → 25); 11 örnekte
sıfıra indi, 43'ünde azaldı, hiçbirinde artmadı. FET ve MOSFET yükselteçlerinde ve BJT yükseltecinde köprü yok;
kuplajlı FET'te yukarıdaki zorunlu tek köprü, kuplajlı BJT'de bir. Deney 9 (T1) planı: Q1 2c-3c-4c, R1 7e–3e (bazın
şeridinde), LED1 5d–4d, R2 9c–5c; tek köprü 2a → 5a (eskiden üç): kollektörün şeridinde yer yok (arka satırlar Q1'in
gölgesinde, ön satır TO-18'in sekmesine ayrılı), R2 ile LED1 5. şeritte buluşur.

**Yan etkiler ve gevşeyen kurallar.**

- Seri zincir katlanabilir (öbür bacak başka bir parçanın şeridine doğrudan takıldığında ortak şeridin aynı yanına
  düşer) ya da sağdan sola dizilebilir (zincir bir transistörün şeridinden başlıyorsa). tahta-duzen testi: seri
  komşular yine ortak şeritte ve aynı yarıda; zincirlerin çoğu (%75'ten çoğu) sırayla, seri çiftlerin %80'inden çoğu
  yan yana.
- Kalabalık şerit biraz daha sık: komşu sütunun ötesinden gelen direk teli 81 örnekte 5 (sınır 4 → 6).
- Kablo koridoru (`cableRoutes.ts`): yeni direk sıraları üç durum ortaya çıkardı; düzeltildi. (a) İniş seçilirken
  öndeki şeritte yatan, henüz kurulmamış kabloların direğe çıkışı da engel sayılır. (b) Atlamalı yerleşimde de iniş
  çapraz; atlama, yan kablonun şeridi gerçekte kestiği aralığa göre (köşesi yay). (c) Çapraz inişe yer bulamayan
  (şeridi cihazın önüne çok yakın) kablo bir şerit öne alınıp şeritler yeniden atanır; dikliği 0,97'yi aşan iniş
  aday sayılmaz.
- Tahtada kur fikstürleri (T1, T3, T4, T6) yeni planın delik adlarıyla; senaryolar aynı. "Eksik kablo" artık
  kollektörden R2'ye giden köprü (planda baza giden köprü kalmadı); "başka ağın şeridindeki bacak" R1'in baz ucunun
  emetör şeridinde olması.
- tahta-gorev testinin raylar arası kablo örneği yarım dalga yerine 555 astabil (yarım dalganın toprak bacakları artık
  aynı şeritte buluşuyor, raylar arası kablosu kalmadı).

**Denetim.** `tests/tahta-sutun.test.ts`: 81 örnekte köprü sayısı önce/sonra (hiçbiri artmaz, toplam %30'dan çok
azalır); "aynı şeride takılabilecekken köprüyle bağlanmış bacak yok": planlayıcıdan bağımsız kaba kuvvet arama, her
parçayı tek başına bütün uygun yerlere (gövde, gölge ve şerit sınırlarına uyarak) taşır, şeritlerde buluşan bacak
sayısı artan yer bulursa hata; FET
yükselteçlerinde RG gate, RD drain, RS source şeridinde. Netlistin şemayla aynı olduğu, gövdelerin çakışmadığı ve
Tahtada kur'un planı kabul ettiği kendi testlerinde (tahta-duzen, tezgah-sade, yuvarlak-govde, tahta-denetle).

### 3B: yuvarlak gövdeler ezilmez (2026-11-16)

Hata düzeltmesi (kod dondurma sırasında). Sorun (kullanıcı): LED'ler, elektrolitik kondansatörler ve öbür yuvarlak
gövdeler bütün devrelerde oval görünüyordu (`baraj-cubuk`'ta çok belirgin). Neden: ayak izi kuralına sığsın diye
gövde x'te 0,5 + OVER, z'de OVER ile ölçekleniyordu (`ledModel`, `capacitorModel`…); daire ≈ 2:1 eziliyordu. Dal
`yuvarlak-govde`.

**1. Eşit ölçek.** LED, elektrolitik kondansatör, TO-18 (BC107), NTC boncuğu ve buzzer artık x ve z'de aynı ölçekle
çizilir (`parts.ts`; modele `diameter` verilir). TO-92 gerçekte de D kesitli olduğu için kendi biçiminde kaldı;
daldırma kaplı çok katmanlı seramik kondansatör gerçekte de yassı bir damladır, o da değişmedi. Seramik disk ve LDR
zaten dik duran yassı disklerdi.

**2. Kural gevşedi.** Yuvarlak gövde derinlikte yarım delik kuralını aşabilir; onun kuralı "gövdeler birbirine ve
başka parçaların bacaklarına değmesin". Öbür gövdelerde yarım delik kuralı duruyor (`tests/tezgah-sade.test.ts`).

**3. Çap yerleşime göre** (`src/bench3d/roundBody.ts`, `placement.ts` → `placeBoardParts`). Önce yuvarlak olmayan
parçalar kurulur; her yuvarlak gövde olağan çapından başlar ve komşu gövde kutusuna, başka parçanın bacağına
(deliğine), Arduino kablosunun fişine ve öbür yuvarlak gövdelere 0,04 birimden yakın olmayacak kadar küçülür. İki
yuvarlak gövde yakınsa ikisi eşit küçülür.

| Gövde | Olağan çap | En küçük |
| --- | --- | --- |
| LED (flanş), elektrolitik, TO-18 (flanş) | 1,5 delik | 0,96 |
| NTC boncuğu | 1,0 | 0,8 |
| Buzzer | 2,2 | 1,6 |

- **Yorum (istek: "çap 1,0 deliğe kadar küçült"):** komşu satırdaki iki gövdenin merkezleri tam 1 delik arayla
  durur; çap 1,0'da birbirine teğet kalırlardı. Aralarında boşluk kalsın diye en küçük çap 0,96.
- En küçük çapta da değen gövde `placeBoardParts(...).conflicts`'te bildirilir; tahta planına dokunulmaz. 81 örnekte
  böyle bir çift yok.
- 81 örnekteki çaplar: LED 1,5 (32), 1,37 (12), 1,04 (2); elektrolitik 1,5 (16), 1,37 (2), 1,04 (5); TO-18 1,5 (15);
  NTC 1,0 (3); buzzer 2,2 (1). 1,37: çaprazındaki yuvarlak gövdeyle (√2 delik arayla) paylaşır; 1,04: komşu satırda
  bir direnç ya da anahtar gövdesi var.
- **Buzzer (yorum):** bacakları 3 delik arayla. Bacaklarını örten disk (Ø 3,6) komşu satırlardaki delikleri
  kapatırdı; Tahtada kur'da o deliklere tel takılır. Disk bacaklarının arasında durur (Ø 2,2), bacaklar altından
  çıkıp deliklere açılır. Gerçek buzzer Ø 12 mm (4,7 delik).
- Dar gövdede (çap < 1,3) bacaklar gövdenin altından birbirine yakın çıkar, deliklere açılır.

**Denetim.** `tests/yuvarlak-govde.test.ts` (6 test, 81 örnek): yuvarlak gövdelerin x ve z ölçeği eşit, çapı
yerleşimin seçtiği çap; tahtadaki hiçbir silindir ya da küre eşit olmayan ölçekle ezilmiyor (çok katmanlı seramik
dışında); hiçbir iki gövde kesişmiyor (yuvarlak gövde daire olarak; komşu gövde, yabancı bacak, fiş, TO-18'in flanş
sekmesi). `tezgah-sade` testinde çakışma denetimi yuvarlak gövdeleri daire sayar (eskiden kutu).

### 3B: kablo uçları — soketten çapraz iniş, şeride sırayla katılma (2026-11-15)

Sorun (kullanıcı): `diyot-dc`'de multimetrelerin önünde kablolar hâlâ bozuktu. Kablo soketten masaya inip şeride
döndüğü yerde dik açıyla kırılıyor; aynı şeride giren kablolar (A1 ve V1'inkiler) birleşme yerinde üst üste biniyor
görünüyordu. Önceki denetim "uçlar hariç" dediği için cihazın önü ölçülmemişti. Dal `kablo-uc`.

**Ne bulundu.** Yolun tamamı ölçülünce (uç kırpmadan) 81 örnekte merkez çizgileri hiçbir yerde kablo çapından yakın
değildi: gövdeler çakışmıyordu. Bozuk görünen, biçimdi:

- İniş dikeydi: kablo şeridinin üstüne kadar havada gidip çekül gibi iniyor, sonra şeride dönüyordu. Köşe yayları
  4 çaptı ama düşey düzlemdeydi; üstten (olağan kamera) bakınca iki yay da doğruya iniyor, kablo dik köşe yapıyordu.
- Sıra tersti: aynı cihazın iç soketinin kablosu öndeki şeritteydi. Dış soketin kablosu, onun üstünden aşıp arkadaki
  şeride iniyordu; A1'in kabloları da V1'in şeritlerinin arkasına dikey iniyor, bakışta üstüne biniyordu.

**1. Çapraz iniş** (`cableRoutes.ts` → `build`). Kablo fişin ucundan sonra (cihazın ön yüzünün önüne çıkınca) hem
aşağıya hem şeridinin yönüne döner, masaya çapraz iner ve şeridine teğet yatar. İki köşe de çember yayıdır; yarıçap
yer oldukça büyür (5,2 → 4,2 → 3,3 → 2,7 → 2,3 birim; en az 4 kablo çapı = 2,24). İnişin şerit boyunca uzanışı
şeridin derinliğine göre seçilir (≈ 3,5–8 birim); kablo kısaysa (soketi direğine yakın) kısalır. 81 örnekteki 201
şerit kablosunun tamamı çapraz iner; dikey iniş yalnızca yedek olarak durur (`RouteResult.steep`: kaç kablo dikey
indi; 81 örnekte 0). Geniş yaylarda nokta aralığı en çok 0,7 birim (`cablePath.ts` → `ARC_CHORD`): yakından kırık
görünmez. Üçgen sayısı değişmedi (`diyot-dc` 14 048 → 14 080, `transformator` 23 084 → 22 796, `yarim-dalga`
16 580 → 16 532).

**2. Şeride katılma sırası** (`joins`). Bir kablonun inişinin altında masada yatan kablo ondan önde (direklere yakın
şeritte) olur. Sonuç: şeride sonradan katılan kablo şeridin cihazlara bakan kenarına, öbür kabloların yanına
(bir şerit aralığı, 0,62 birim) yerleşir; iniş hiçbir kablonun üstünden geçmez. Aynı cihazın iki soketinden aynı yöne
giden kablolar iç içe döner (dıştaki önde). `diyot-dc`: V1'in kabloları şerit 1–2'de, önünden geçtikleri A1'in
kabloları 3–4'te.

- Kesişmesi kaçınılmaz kablolar (soket sırası direk sırasının tersi) direğin önünde kesişir: kablo şeridinden dikey
  yükselip ötekilerin üstünden fişine gider (değişmedi).
- Koridor bu sırayla dolmuyorsa sırasız yerleşime dönülür (`RouteResult.joined = false`; 81 örnekte yalnızca 14
  kablolu, çapraz bağlantılı `transformator`). Orada da her kablo çapraz iner: kurulmuş kablolara ve gövdelere
  değmeyen ilk iniş seçilir (uzun çapraz → kısa çapraz → fişten biraz düz gidip sonra dönen).
- Yerleşim sırası: katılma sırasıyla düz → katılma sırasıyla üst üste → sırasız düz → sırasız üst üste → atlamalı.
  `role` ve `jfet-karakteristik` katılma sırasıyla üst üste yerleşir (kablo, kendisini kapsayan kablonun üstüne
  yatar).
- Yollar geriden öne (cihazlara yakın şeritten başlayarak) kurulur; öndeki kablonun inişi gerisindekilerin üstünden
  geçerken onlara değmeyen biçimi seçer. İniş, kendi cihazı dışındaki gövdelerin içinden de geçmez (`hitsBody`).

**3. Tepeden görünüm (Tahtada kur).** Cihaz kabloları kartın soketinden direğe Bézier kavisiydi; kesişen kavisler
kesiştikleri yerde aynı yükseklikte buluşabiliyor, gövdeler birbirine giriyordu (canlı sahnede en yakın 0,03–0,24
birim). Artık her kablo bir kemerdir (`slantArch`): soketin üstünden öne yatık kalkar, düz gider, fişe yatık iner;
her kemer öncekilere değmeyen en alçak yükseklikten geçer (`routeArches`, 24 kat). Kalkış ve iniş dik olsaydı, komşu
direğe (2 birim ötede) alçak açıyla gelen kablo bu kablonun inişinin yarım birim yakınından geçerdi ve hangi
yükseklik seçilirse seçilsin ikisi birbirine girerdi. Kartların yeri saf bir işleve alındı (`compactSockets`; sahne
ve testler aynı işlevi kullanır).

**Denetim.** `tests/kablo-3b-yollar.test.ts` (12 test, 81 örnek):

- Kabloda yolun tamamı ölçülür (`wholeCable`): yol soketteki fişin ucunda başlar; yalnızca direkteki muz fişin içine
  giren son 0,05 birim sayılmaz. Herhangi iki kablonun merkez çizgileri arası ≥ kablo çapı (en yakın 0,60); her köşe
  ≥ 4 kablo çapı. Eski `cableBody` (iki uçtan 0,3 birim kırpan) kaldırıldı; yol bulucu da tam gövdeyi kullanır.
- Hiçbir cihaz kablosu dikey inmez; iniş boyunca kablo hiçbir yerde çekül doğrultusunda değil (|dy| / boy < 0,97).
- `diyot-dc`: katılma sırası (dış soket önde, A1 V1'in arkasında), iniş üstten bakınca yatan hiçbir kablonun
  üstünden geçmiyor.
- Tepeden görünüm: 81 örnekte kemerler arası ≥ kablo çapı, köşeler ≥ 4 çap (eskiden tepeden görünümde ölçülmüyordu).

ios-kontrol: canlı sahnede bütün yol ölçülür (eskiden iki uçtan %2 atlanıyordu); iki yeni madde: "cihaz kabloları
soketten çapraz, kavisle iniyor" (`scene.cableStats`) ve "tepeden görünümde kablolar üst üste binmiyor".

**Yorum.** Tahtanın üstündeki köprü ve direk tellerinde uç payı (delik, 0,35 birim) değişmedi: istek cihaz
kablolarıyla ilgiliydi; tellerin deliğe girdiği yer fiş sayılır. Kısa kablolarda (soketi direğine 5–9 birim) iniş
dikleşir (şeritte yatacak yer azdır); üstten bakınca kavis daralır ama dik köşe olmaz.

### 3B: kablolar üst üste binmez, yumuşak bükülür (2026-11-14)

> 2026-11-15: cihaz kablosunun inişi (dikey → çapraz), şerit sırası, tepeden görünüm ve "uçlar hariç" denetimi
> değişti; bkz. bir üstteki "3B: kablo uçları" bölümü.

Sorun (kullanıcı): 3B'de cihaz kabloları aynı yoldan geçince üst üste aynı yere çiziliyor, titreşiyordu (z-fighting;
`diyot-dc`'de multimetrelerin kırmızı ve siyah kabloları); köşeler keskindi. Dal `son-kontrol`.

**1. Kablo koridoru ve şeritler** (`src/bench3d/cableRoutes.ts`). Cihazlarla direk sırası arasındaki masa bir kablo
koridorudur; koridorda x boyunca şeritler vardır (aralık 0,62 birim: kablo çapı 0,56 + pay). Aynı yöne giden kablolar
şeritlerde yan yana, düz bir bant gibi yatar.

- **Cihaz kablosu:** soketten düz çıkar, şeridinin üstüne kadar havada ilerler, masaya iner, şeridinde direğinin
  hizasına gider, dikey yükselir ve fişine arkadan yatay girer. Başka bir şeridi kesen her kısım havadadır (iniş ve
  çıkış): kesişen kablo ötekinin üstünden geçer.
- **Doğrudan giden kablo:** soketi direğiyle neredeyse aynı hizadaysa (şeritte iki dönüşe yer yok) koridorun
  üstünden, ortası hafifçe sarkarak gider; öbür kablolara değmeyen ilk sarkma seçilir.
- **Tahta dışı parçanın kablosu** (pil, motor, röle…): ucundan çapraz ayrılır, parçanın yanındaki boşlukta arkaya
  yatar (yan şeritler: plakaya bakan uçlar parçayla plaka arasında, öbür uçlar parçanın dış yanında), koridorda
  kendi şeridine döner. Eskiden yan şeritlerin aralığı 0,32 birimdi (kablo çapından az) ve kablo gövdenin üstünden
  aşıyordu. Parçayla plaka arasına dört şerit sığar; boşluk dolunca (üç pilli `opamp-eviren`: altı kablo; Arduino ile
  yanındaki pilin arası: tek şerit) öndeki uçların kabloları, sonradan katılan arkadakilerin üstüne yatar (bir kablo
  çapı yukarıda) ve koridorda hafif bir eğimle masaya iner. Ucu gövdenin üstünde ve kenarından içeride olan parçada
  (AC kaynağın vidaları) kablo önce kenarın üstünden dışarı çıkar; ucu arka yüzde olanda (hoparlör) önce düz arkaya.
- **Gövdeye değme denetimi** (`leadRoute.collisions`, `scene.cableHits`): kablo başka parçaların gövdesine 0,48
  birimden yaklaşmaz (değişmedi). Kendi parçasının yanından ise sıyırarak geçebilir (pay yok; ucun çevresinde 1,6
  birim sayılmaz): kablo artık gövdenin üstünden aşmıyor, yanındaki şeritte yatıyor.
- **Şerit ataması:** kablolar direklere yakın şeritten başlayarak yerleşir; aynı şeritte x aralıkları üst üste
  binmez. Aynı yandaki tahta dışı kablolar iç içe döner; yan şeridin üstünden geçen cihaz kablosu o kablodan geride
  kalır. İnişi başka bir kablonun direğinin hizasına düşen kablonun inişi yana kayar.
- **Koridor dolunca** (14 kablolu `transformator`): kablo, aynı şeritte kendisini bütünüyle kapsayan bir kablonun
  üstüne yatar (kablo demeti; bir kablo çapı yukarıda). O da yetmezse cihaz kablosu yan şeritten gelen kablonun
  önüne geçer ve kesiştiği yerde bir kablo çapı yükselip üstünden atlar (81 örnekte gerekmedi).
- Tepeden görünümde cihazlar tahtanın arkasındaki kartlardır (koridor yok): kablo kısa bir kavistir; kavislerin
  yükseklikleri farklıdır (kesişenler üst üste gelmez). Arduino'nun atlama kabloları yuvarlak köşeli kemerlerdir;
  kısa kablo alçaktan, uzun kablo bir kablo çapı yukarıdan geçer.

**2. Yumuşak bükülme** (`src/bench3d/cablePath.ts` → `roundPath`). Yol dayanak noktalarından kurulur; her köşe iki
komşu doğruya teğet bir çember yayıyla yuvarlanır. Kablolarda yarıçap en az 4 kablo çapı (2,24 birim). Boru geometrisi
yolun kendi noktalarından kurulur (düz kısımda iki halka, yayda her ≈ 12°'de bir): üçgen sayısı arttırmadan azaldı.

- **Yorum (istek: "aynı şey köprü tellerine ve direk tellerine de"):** tahtadaki teller tek damarlı ince teldir ve
  kartın 0,32 birim (≈ 0,8 mm) üstünde yatar. Köşelerinin hedefi yine 4 tel çapıdır (0,96 birim), ama deliğe inen
  köşe telin yüksekliğinden büyük olamaz ve dar basamaklarda yay doğrulara sığacak kadar küçülür: hiçbir köşe bir
  tel çapının (0,25 birim) altına inmez. Teli 4 çaplık yay için kartın 2,4 mm üstüne kaldırmak "köprüler ince ve
  alçak" kararını bozardı.
- Direk teli deliğe yana dik basamakla değil, 0,9 birim geriden çapraz yaklaşır (Arduino fişine değecekse kısalır).
  Şeride 0,4 birime kadar yan basamak iz açmaz (tel direkten hafif çapraz gider); 0,6'dan kısa basamak 0,6'ya
  tamamlanır.
- Köprü teli yuvarlak köşeli U'dur; biçim aranırken teller arasında boşluk aranır (eskiden 0,02 birim iç içe
  girebiliyordu).

**Denetim.** `tests/kablo-3b-yollar.test.ts` (81 örnek): herhangi iki kablonun ya da telin merkez çizgileri arası
uzaklık yarıçaplarının toplamından az değil (uçlar hariç; kablolar arasında en az 0,62); bükülme yarıçapı kablolarda
≥ 4 çap, tellerde ≥ bir tel çapı; koridor taşmıyor; tahta dışı kablolar hiçbir gövdeden geçmiyor (eskiden yalnızca
beş örnekte, ios-kontrol'de bakılıyordu). ios-kontrol'e canlı sahnede kablolar arası uzaklık maddesi eklendi. `tests/tezgah-sade.test.ts` iz denetimi yuvarlak yola göre.
Üçgen sayısı: `diyot-dc` 16 856 → 14 048, `transformator` 29 708 → 22 764, `yarim-dalga` 19 912 → 16 248.

### Son kontrol: sunum öncesi (2026-11-14)

19 Kasım'daki sınıf sunumundan önce yeni özellik eklenmeden yapılan denetim (dal `son-kontrol`).

- **81 örnek taraması** (şema ve 3B, 10 s oynatma): konsol hatası, boş ekran, takılma, NaN ya da "—" kalan ölçüm
  yok.
- **Bulunan ve düzeltilen hata: WebGL bağlamı bırakılmıyordu.** 3B'ye her girişte yeni bir bağlam açılıyor, sahne
  bırakılırken bağlam bırakılmıyordu; 16. girişten sonra tarayıcı "Too many active WebGL contexts. Oldest context will
  be lost" uyarısıyla en eski bağlamı düşürüyordu. Üç sahne de (tezgâh, Karta aktar, baraj) `dispose`'da
  `forceContextLoss` çağırır.
- Yayında gölgelendirici günlüğü okunmaz (`checkShaderErrors` yalnızca geliştirmede): sürücünün zararsız HLSL
  uyarıları (X4122) konsola düşmez.
- **Föy deneyleri:** `tests/son-kontrol-foy.test.ts`, 27 örnekte 88 ölçümü simülasyondan bağımsız aralıklarla
  karşılaştırır (veri sayfası ya da elle hesap). Hepsi aralıkta. Not: 1N4001'in ileri gerilimi föydeki akımlarda
  (0,5–4,4 mA) 0,45–0,56 V'tur; model Vishay veri sayfasının tipik eğrisine uydurulmuştur (10 mA'de 0,60 V, 100 mA'de
  0,72 V). Ders kitabındaki "0,6–0,8 V" 10 mA ve üstü içindir; model değiştirilmedi (föy kartlarındaki bütün sayılar
  bu modele bağlı).
- **Çevrimdışı yedek:** `C:\dev\claude\okul\devre\sunum` (depoda değil): derleme, bağımlılıksız yerel sunucu (`sunucu.mjs`;
  Node yoksa `sunucu.ps1`) ve çift tıklanan `Devre-Simulatoru.bat`. Derlemede dış kaynak çağrısı yok (yazı tipleri
  ve wasm yerel).

### Performans ve hata taraması (2026-10-27)

- `npm run tarama:performans:motor` (`scripts/tarama/performans-motor.tarama.ts`): her örnek,
  arayüz gibi 1/60 s'lik dilimlerle; simülasyon saniyesi başına hesap süresi (3 tekrarın
  ortancası), Arduino'da işlemci payı. Bulgu: bütçenin (500 ms, yani hesap gerçek zamanın yarısı)
  üstü. Bu makinede ölçümler gürültülü: aynı tarama yük altında 2 kat yavaş çıkabiliyor.
- `npm run tarama:performans:site -- <adres>` (`scripts/tarama/performans-site.mjs`): paketler
  (ham, gzip; ilk açılışta indirilen JS; three'nin tembel yüklendiği), şema ve 3B'de kare hızı,
  gerçek zamana yetişme oranı, uzun görevler, 3B çizim çağrısı/üçgen/kare süresi, 35 parçalık
  vitrin, Şema ↔ 3B ×8 bellek sızıntısı, konsol hataları. Rapor: `tarama-performans/performans.md`.

İlk rapor 15 bulgu, son rapor 3 bulgu:

| | önce | sonra |
|---|---|---|
| Arduino örnekleri, hesap / simülasyon saniyesi | 630–1090 ms | 200–450 ms |
| bunun işlemci payı | 450–920 ms | 70–166 ms |
| Arduino'lu örnek, bütçeyi aşan | 11 | 0 |
| ilk açılış JS (gzip) | 305 KB | 277 KB |
| şema ve 3B, ×1'de gerçek zamana yetişme | ölçülmüyordu | %100 (bütün senaryolar) |

Kalan bulgular: ilk açılış JS'i 277 KB (sınır 250 KB; Arduino ve 3B'den önce de tahminen ≈ 263 KB'tı).
Sonraki adım örnek devrelerin (10 KB) ve örnek metinlerinin (24 KB) tembel yüklenmesi. Çift yönlü
kırpıcı (89 000 adım/s) bu işten önce de sınırdaydı (önceki taramada 476 ms).

### Breadboard (2026-10-28)

3B tezgâhta parçalar breadboard'a takılı durur. Yerleşim şemadan otomatik çıkarılır
(`src/bench3d/breadboard.ts`, three'siz saf hesap):

- **Breadboard:** sütunların üst (a–e) ve alt (f–j) yarıları beşer delikli şeritlerdir; üstte ve
  altta + (kırmızı) ve − (mavi) raylar. Devre 28 sütuna sığarsa yarım boy (30 sütun, 400 delik), yoksa
  tam boy (63 sütun, 830 delik); o da yetmezse ikinci bir breadboard.
- **Breadboard'a takılanlar:** direnç, diyot, zener, sigorta, anahtar (iki bacak aynı satırda);
  kondansatör, bobin, LED, LDR, NTC, buzzer (dik); transistörler ve potansiyometre (üç ardışık
  sütun); 741 ve 555 (DIP-8, orta kanalın üstünde, 1. bacak sol altta).
- **Masadakiler:** Arduino, pil ve AC kaynak solda; cihazlar (güç kaynağı, üreteç, osiloskop,
  multimetreler) arkada, jakları breadboard'a dönük; lamba, motor, hoparlör, röle modülü,
  transformatör, hazne önde. Uçlarından breadboard'a dupont uçlu kablolar. Toprak sembolü fiziksel
  bir parça değildir (− rayı).
- **Kabloların yolu** (`src/bench3d/leadRoute.ts`, 2026-10-30): masadaki parçadan gelen kablo uçtan
  dik kalkan alçak bir kavistir; yol masadaki bir parçanın gövdesine (kutusuna, kablo yarıçapı ve pay
  eklenmiş) girerse kavis çarpan tarafta adım adım yükseltilir. Önceden pilin uzak ucundaki (+) uçtan
  çıkan kablo pilin gövdesinin içinden geçiyordu; şimdi üstünden aşar, yakın uçtaki kablo eskisi gibi
  alçak kalır. 62 örneğin hiçbirinde gövdeden geçen kablo yok (`tests/kablo-3b.test.ts`, ios-kontrol).
- **Ağlar:** her ağın bir ya da birkaç şeridi olur, şeritler jumper'larla birleştirilir. Toprak ağı
  − rayına, ana besleme (Arduino 5V, pil +, güç kaynağı +) + rayına bağlanır. Parçalar şemadaki
  soldan sağa sırasıyla yerleşir; ardışık iki parçanın ortak ağı varsa aynı şeridi paylaşır
  (direnç → LED zinciri jumper'sız). Bir şeride en çok 3 bacak; kalan delikler jumper'lara.
- **Doğrulama** (`tests/breadboard.test.ts`, 62 örnek): breadboard'daki şerit, ray ve jumper
  bağlantıları şemayla aynı devreyi kurar: her ağın bütün pinleri tek elektriksel düğümde, iki ağ
  hiçbir yerde birleşmiyor (kısa devre yok), bir deliğe tek bacak. Tek bir jumper silinince 57 örnek
  kalıyor (test bağlantıları gerçekten denetliyor).
- **Kamera:** parçalara, kablolara ve breadboard'un kullanılan bölümüne sığdırılır (yarım boyda
  kartın tamamı).

### Lehim rehberi (2026-10-28)

(Pencere sonra "Karta aktar"ın Delikli plaket sekmesi oldu; aşağıda "Karta aktar". Hesap aynı.)

3B tezgâhta "Lehim rehberi" (`src/bench3d/guide.ts`, `src/editor/SolderGuide.tsx`): breadboard
yerleşimi, breadboard düzenindeki bir delikli plakete (ör. Adafruit Perma-Proto: aynı sütun
numaraları, a–j satırları ve raylar) aktarılır.

- Üstten şema (delikler, parçalar, ağ renkli jumper'lar, dışarı giden tellerin delikleri).
- Malzeme listesi: direnç renk kodu (4 halka), LED rengi, kondansatör türü, transistör modeli,
  DIP-8 soket, jumper teli sayısı.
- Takma sırası: alçaktan yükseğe (jumper, direnç ve diyot, soket, transistör, kondansatör, LED,
  potansiyometre, dışarı giden teller). Yön notları: LED anodu, diyot bandı, elektrolitiğin −
  bacağı, entegrenin çentiği ve 1. bacağı, transistörün soldan sağa bacakları (BC547B, BC557B ve
  2N7000'de düz yüzün yönü; öbürlerinde veri sayfasına bakılması).
- Uyarılar: şebeke (transformatör, AC kaynak) karta bağlanmaz; ölçü aletleri lehimlenmez.
- Yazdırılabilir (yalnızca rehber basılır). Arduino'nun iki GND ucu kartın içinde aynı bakır olduğu
  için yerleşimde tek ağ sayılır.
- Testler: `tests/guide.test.ts` (62 örnekte her parça, jumper ve tel tek adım; delik adları
  geçerli; renk kodu). ios-kontrol'de telefon maddesi (pencere içinde kayar, sayfa kaymaz).

### PCB olarak üretim: KiCad aktarımı (2026-10-28)

Lehim rehberinin sonundaki "PCB olarak üret (KiCad)" bölümü (`src/bench3d/kicad.ts`) devreyi bir
baskı devre tasarımı olarak indirir: `devre-<tarih>-kicad.zip` içinde `.kicad_pro`, `.kicad_pcb`
(KiCad 7 biçimi, sürüm 20221018; KiCad 8 ve 9 açıp yükseltir), `malzeme-listesi.csv` ve Türkçe
`OKU.txt` (yol çizme, tasarım kuralı denetimi, Gerber, gümrük notu).

- Yerleşim breadboard yerleşiminden çıkar: delik ızgarası (2,54 mm) gerçek kılıfların bacak
  aralığıyla aynıdır (direnç 10,16 mm, LED 2,54 mm, DIP-8 sıraları 7,62 mm). Breadboard'da yan
  yana satırlara düşen gövdeler kartta çakışacağından her kılıf, büyükten küçüğe, en yakın boş yere
  (2,54 mm ızgarada) kaydırılır; kılıflar arasında en az 0,8 mm kalır.
- Kılıflar dosyanın içindedir (kitaplığa bağımlı değil); açıklamalarında eşdeğer standart KiCad
  kılıfı yazar. Ped numaraları o kılıfla aynıdır (diyot ve LED'de 1 = katot, entegrede bacak no.),
  kılıf standart olanla değiştirilirse ağlar yerinde kalır.
- Karttan dışarı giden bağlantılar (pil, kaynak, lamba, motor, hoparlör, röle, hazne: 5,08 mm
  vidalı klemens; Arduino, ölçü aletleri, fonksiyon üreteci: 2,54 mm pin başlık) kartın üst
  kenarında, pin adları serigrafide. Ampermetre seri olduğundan ölçüm yokken köprü takılmalıdır
  (OKU.txt'de yazar).
- 555'e (8–1) ve 741'e (7 ve 4 → GND) 100 nF dekuplaj kondansatörü eklenir. Ağ adları GND, VCC ve
  `Net-(R1-Pad2)`; proje dosyasında güç ağları 0,8 mm (IPC-2221'e göre 1 oz bakırda ≈ 2 A),
  öbürleri 0,3 mm yol, 0,25 mm aralık. Dört M3 montaj deliği, kenar payı 6 mm.
- Yollar çizilmez (otomatik yönlendirme yok): KiCad'de elle ya da Freerouting ile.
- Şebekeli devre (transformatör) aktarılmaz.
- Zip yazıcı bağımlılıksız (`src/bench3d/zip.ts`, sıkıştırmasız, CRC-32). Lehim rehberi penceresi
  ve aktarım tembel yüklenir (ilk yüklenen JS büyümez).
- Testler: `tests/kicad.test.ts` (her örnekte dosya küçük bir S-ifadesi okuyucusuyla okunur; ağ
  kodları ardışık; her pinin pedi breadboard yerleşimindeki ağda; dışarı giden her tel bir bağlantı
  pedi; pedler kartın içinde; farklı ağların pedleri arasında ≥ 0,25 mm; gövdeler çakışmaz; zip
  CRC'si doğru, aynı devre aynı bayt). ios-kontrol'de telefonda indirme maddesi.

### PCB: otomatik yollar ve üretim dosyaları (2026-10-28)

(Bu bölüm sonra "Karta aktar"ın Baskı devre sekmesi oldu, `PcbPanel.tsx` kalktı; aşağıda.)

Lehim rehberinin sonundaki bölüm ("Baskı devre (PCB) olarak üret", `src/editor/PcbPanel.tsx`)
kartın üstten görünüşünü (pedler, üst yüz kırmızı, alt yüz mavi yollar, serigrafi) gösterir ve iki
zip verir: üreticiye doğrudan yüklenen **üretim zip'i** (`devre-<tarih>-uretim.zip`) ve yolları
çizilmiş **KiCad projesi**.

- Yol çizici `src/bench3d/router.ts`: 0,635 mm ızgarada A* (45°'lik yollar; üst yüzde yatay, alt
  yüzde dikey tercih; via yalnızca gerektiğinde). THT pedleri iki yüzde de bakır olduğundan yol
  pede bir yüzden girip öbüründen çıkabilir. Ağlar en kısa ağaç (Prim) sırasıyla; önce güç ağları,
  sonra kısadan uzuna; çizilemeyen ağlar öne alınıp hepsi yeniden çizilir (en çok 6 tur). Yollar
  sinyal 0,3 mm, GND/VCC 0,8 mm (sığmazsa 0,5 mm); via 0,8/0,4 mm.
- Tasarım kuralı denetimi (`checkPcb`) kesin geometriyle: farklı ağlar arası ≥ 0,25 mm, kart kenarı
  ve montaj deliği ≥ 0,5 mm, her ağ tek bakır adası. Çizilemeyen bağlantı ya da kural hatası
  varsa üretim zip'i verilmez (KiCad zip'i verilir).
- Üretim dosyaları `src/bench3d/gerber.ts`: Gerber RS-274X (X2 öznitelikleri, 4.6 mm) üst/alt
  bakır, üst/alt lehim maskesi (via'lar kapalı), üst serigrafi (`strokeFont.ts` çizgi yazı tipi,
  1 mm), kart kenarı; Excellon kaplamalı (ped + via) ve kaplamasız (montaj) delik dosyaları. Adlar
  KiCad'in Protel uzantılı adları (`-F_Cu.gtl` …), üreticiler katmanı addan tanır.
- Bağımsız denetim: dosyalar açık kaynak `pcb-stackup` / `whats-that-gerber` ile (projeye eklenmeden)
  okundu; sekiz katman da doğru tanındı, kart iki yüzden doğru çizildi.
- Örneklerin hepsinde (61) bütün bağlantılar çizilir; en büyüğü (baraj tek ışık, 39 bağlantı) ≈ 60 ms.
- Testler: `tests/router.test.ts` (her örnekte çizilemeyen yok, DRC temiz, tek ada, aynı kart aynı
  yollar), `tests/gerber.test.ts` (küçük Gerber/Excellon okuyucusuyla: sözdizimi, açıklıklar, her ped
  ve via bir kez, yollar katmanındaki kadar çizgi, delikler pedlerle aynı yerde ve çapta). ios-kontrol'de
  telefonda Gerber indirme maddesi.

PCB araştırması ve sonraki aşamalar: `docs/pcb/arastirma.md`.

### Karta aktar: delikli plaket ve baskı devre, 3B (2026-10-28)

Tasarım `docs/tasarim-v3/` → "Karta aktar" (K1–K4, L1–L2). Lehim rehberi ve PCB bölümü tek
pencerede iki sekme oldu ("Delikli plaket | Baskı devre (PCB)"), iki sekmede de kart 3B. Hesap kodu
(planBreadboard, buildSolderGuide, designPcb, routePcb, checkPcb, fabricationZip, kicadZip)
değişmedi; değişen arayüz ve görünüm.

- Açılış: 3B'nin sağ altındaki "Lehim rehberi" düğmesi "Karta aktar" oldu (kart simgesi; telefonda
  yalnızca simge, `aria-label`), ayrıca Dosya menüsünde (telefonda dosya sayfasında) "Karta aktar".
  Pencere Simulator düzeyinde, tembel yüklenir. Son seçilen sekme hatırlanır.
- 3B (`src/bench3d/boardScene.ts`, `boardModels.ts`): başlangıç `docs/tasarim-v3/karta-aktar-3b/main.ts`
  idi; kartı ve parçaları kuran kod `src/bench3d/` altına taşındı, parçalar `buildPartModel` ile
  (yeni model yok), bacaklar ped ya da delik konumlarında (tezgâhtaki `placeOnBoard` mantığı). Işık,
  yörünge denetimi (sol tuş kaydırır, orta / sağ döndürür, tekerlek yakınlaştırır) ve koyu tema
  arka planı tezgâhla ortak: `src/bench3d/stage.ts` (tezgâh da bunu kullanıyor). Kart masanın biraz
  üstünde, altında yumuşak gölge; kamera önden sola yukarıdan, kart araç hapının üstünde kalacak
  biçimde sığdırılır. HTML katmanı (eksik bağlantı rozetleri, delik etiketleri, ipucu) her
  çizimden sonra 3B noktaların ekrandaki yerine taşınır. WebGL açılamazsa sahnede bir uyarı.
- Baskı devre (K1–K3): FR-4 kenarlı levha, yeşil maske, maskenin altında yollar, kalaylı pedler,
  serigrafi (ref ve uç adları), montaj delikleri; eklenen dekuplaj, vidalı klemens, pin başlık
  (yüzeyin ayrıntısı aşağıda, "Gerçekçi PCB yüzeyi"). Araç
  hapı: Parçalarla | Yalın kart, Üst yüz | Alt yüz (kart çevrilir), − + Sığdır; sol üstte "70 × 51 mm ·
  2 katman". Parçanın üstüne gelince koyu ipucu (ref · malzeme listesindeki ad, eşdeğer KiCad kılıfı).
  Panel: durum ("Üretime hazır" / "N bağlantı çizilemedi" / tasarım kuralı hatası), "Üretim
  dosyalarını indir" ve "KiCad projesi", SİPARİŞTE SEÇ (altı satır, Kopyala düz metin), KARTA
  EKLENENLER (çipin üstüne gelince kartta mavi çerçeve, yalın kartta pedlerinde halka; tıklayınca
  seçili kalır ve açıklaması yazar), en altta açılan "Gümrük ve üretici seçenekleri". Eksik yolda:
  kartta turuncu kesikli çizgi ve halka, numaralı rozet; EKSİK BAĞLANTILAR listesi (aynı ağdaki en
  yakın ped, hedef ucun adı, uzaklık; satıra basınca kamera oraya yaklaşır), birincil "KiCad
  projesini indir", üretim düğmesi kilitli, 4 KiCad adımı. Kullanıcı kararı: eksik yolda da sipariş
  ayarları ve eklenenler KiCad adımlarının altında görünür. Şebekeli devrede sahnede `tr.pcb.mains`.
- Delikli plaket (L1): breadboard düzeninde altın kaplama delikler, şerit çerçeveleri, kırmızı / mavi
  raylar, sütun numaraları; parçalar, jumper'lar ve dışarı giden teller tezgâhtaki yerleşimle aynı
  deliklerde; alt yüzde lehim noktaları. Kullanıcı kararı (2026-10-29): sekme "Tamamı" ile açılır
  (bütün devre takılı; panelde "25 adım", dolu çubuk, tikli grup çipleri ve birincil "Adım adım başla";
  telefonda aynı düğme altta sabit). "Adım adım başla" ya da Gösterim seçicisi adım adıma geçer;
  düğme 1. adımdan başlatır. Adım adım: o adıma kadar takılanlar görünür, şimdiki adımın
  deliklerinde mavi halka ve delik etiketi ("+ 10c", "− 11c"; transistörde C B E, entegrede 1. bacak;
  bitişik etiketler yana açılıp çizgiyle deliğe bağlanır). Panel: TAKMA SIRASI ve "19 / 25", ilerleme
  çubuğu, grup çipleri (tür başına; bitenler yeşil tikli, şimdiki mavi "1/2"), ŞİMDİ TAK kartı
  (rehberin başlığı, delikleri, kutup / yön notu ve lehim ipucu; ölçü aleti ve şebeke uyarısı ilgili
  dış tel adımının kartında), Önceki ve "Sonraki: CV" (← → tuşları da), SIRADAKİLER, en altta
  Malzemeler, Denetim (panelde açılır) ve Yazdır. Kullanıcı kararı: son adımda düğme "Bitti ·
  Denetle" (Denetim'i açar). Yazdır bugünkü yazdırılabilir rehberi basar (koyu temada da açık).
  2026-10-30 (kullanıcı isteği): dışarı giden teller delikten biraz kalkar, kartın en yakın kenarına
  (`nearestEdge`) kıvrılır, yolundaki parçaların üstünden alçakta geçer ve kenarın dışında aşağı
  sarkarak biter (önceden ön ya da arka kenara havada gidiyor, dimdik yukarı çıkıyormuş gibi
  görünüyordu). Masaüstünde "Tamamı"da "Adım adım başla" ile alttaki bağlantılar arasında malzeme
  listesi (kendi içinde kayar; bağlantılar hep görünür).
- Gerçekçi PCB yüzeyi (2026-10-29, kullanıcı isteği: düz yeşil düzlem değil, gerçek kart fotoğrafı
  gibi; `boardModels.ts` → `buildPcbSurface`): parlak, doygun yeşil lehim maskesi (vernik:
  `clearcoat`); yollar maskenin altında biraz açık renkli ve kabarık, ışık kenarlarında parlar;
  maskede ince "portakal kabuğu". Renk dokusu (maske, yollar, serigrafi) ve normal dokusu
  (kabartılar; yarı çözünürlükte, kutu bulanıklığıyla yumuşatılıp eğiminden) aynı tuval çiziminden
  üretilir; doku başına en çok ~2,6 milyon piksel (milimetrede en çok 28). Delikler levhayı gerçekten
  deler (arkası görünür); kaplamalı deliklerin içi kalaylı, pedler kenarı yuvarlatılmış kubbeli kalay
  (HASL). Via'lar Gerber'deki gibi maskeyle kapalı: maskenin altında halka, ortasında çukur. Gerber'de
  olmayan bir şey (bakır dolgu, yazı) eklenmez. Dokular yalnızca tasarım ya da yollar değişince
  üretilir; Parçalarla / Yalın kart geçişi aynı yüzeyi kullanır (anında). Delikli plaket değişmedi.
- Rehber adımlarının plandaki karşılığı `src/bench3d/boardData.ts` → `stepTargets` (başlıktan: "Jumper
  N", "ETİKET · …", dış telde rehberdekiyle aynı uç adı); eksik bağlantılar, eklenenlerin kısa adı
  (`design.added` satırları kılıflarla eşlenir) ve ipucu da orada.
- Telefon (K4, L2): tam ekran sayfa; başlık ve kapat, tam genişlik sekmeler, 340 px sahne (altta küçük
  araç hapı ve "Tam ekran": sahne bütün ekranı kaplar), altında durum ya da "Şimdi tak" kartı ve
  açılır satırlar (PCB: Siparişte seç, Karta eklenenler, Gümrük ve üretici; plaket: Malzemeler,
  Denetim), en altta sabit birincil düğme. Kullanıcı kararları: telefonda da Üst | Alt yüz ile
  Malzemeler ve Denetim var; çizimdeki 32–40 px'lik düğmeler 44 px'e büyütüldü.
- Metinler: `tr.karta` (pencere), `tr.pcb` ve `tr.solderGuide` (var olanlar). Uzun paragraflar kısa
  parçalara bölündü, bilgi kaybolmadı: `tr.pcb.text` → `about` (Gümrük satırında), `tr.pcb.order` →
  `orderSpecs` (SİPARİŞTE SEÇ) ve `orderNotes`, `tr.solderGuide.intro` → üç cümle (Malzemeler ve
  yazdırılan rehber). KiCad 2. adımı çizimde "Turuncu çizgileri…" idi; KiCad'de eksik bağlantılar
  turuncu değil, "İnce çizgileri (ratsnest) X tuşuyla yola çevir" yazıldı (OKU.txt ile aynı).
- Renkler belirteçlerden: ipucu `console` (iki temada koyu), rozet `pin` (turuncu), not simgesi
  `paused`, sahne `bench`. 3B malzemelerin renkleri (maske, bakır, kalay) temadan bağımsız.
- Esc kapatır. Şemada Esc'ye önce simülatör tepki verip sayfayı yeniden çizdiğinden, olay sürerken
  yeniden kaydedilen dinleyici onu kaçırıyordu: pencerenin Esc ve ← → dinleyicileri bir kez
  kaydedilir, güncel değerleri ref'ten okur.
- `tsconfig.json`: `docs/` tür denetiminden çıkarıldı (tasarım betikleri, ör. `karta-aktar-3b/main.ts`,
  uygulamanın parçası değil; `astro check` onlarda hata veriyordu).
- Testler: `tests/boardData.test.ts` (62 örnekte rehberin her adımı plandaki bir jumper'a, parçaya ya
  da dış tele karşılık gelir, her adımın delik etiketi var, grupların toplamı adım sayısı; 555'te
  gruplar ve "+ / −" etiketleri; eklenen parçaların kısa adları; eksik bağlantının uçları ve
  uzaklığı). ios-kontrol'de Lehim rehberi ve PCB maddeleri yeni düzene göre: masaüstünde Dosya
  menüsünden açılış, 368 px panel, delik etiketleri, ← → ile adım, Malzemeler / Denetim, yazdırma
  ortamında rehberin açık zeminle basılması, PCB durumu, kopyalama, eklenen parça çipi, Gümrük
  satırı, Esc; telefonda iki sekme, 44 px hedefler, parmakla kartı döndürme, KiCad ve Gerber
  indirme, Kapat ve son sekmenin hatırlanması (175 madde).


### Arayüz v3: "Defter" düzeni (2026-10-28)

Brif ve çizimler `docs/tasarim-v3/` (önerilen sıradaki 9 adım; motor, model, örnekler ve 3B
modellerin görünüşü değişmez). Yapılanlar ve kararlar:

1. **Defter** (`src/editor/Notebook.tsx`, `notebookOrder.ts`): sağdaki panelde her parça bir kart;
   açık kart seçimle aynı şey. Sıra: önce laboratuvar cihazları ve Arduino, sonra etiket sırası;
   aynı türden 3+ parça tek satırda. 20'den fazla parçalı devrelerde de aynı kural (açık soruya
   karar: yeni başlık ya da arama kutusu eklenmez; gruplama listeyi kısaltır, kapalı başlar).
   Kapalı kartların ölçümleri ölçü aletlerinin okumasıyla birlikte (0,25 s'de bir ve duraklatınca)
   güncellenir. İzleme (salınan değerlerin kararlı
   gösterimi) pahalıdır: bütün parçalar izlenince 3B baraj örneği 115 → 26 fps. Bu yüzden zamanla
   değişen kaynağı olan devrede yalnızca kaynaklar, LED'ler, ölçü aletleri ve seçim izlenir (öbür
   kapalı kartlar değerini gösterir); DC devrede kapalı kartlar anlık değeri izlemeden gösterir.
2. **Masaüstü kabuğu**: 60 px üst çubuk (`DeskTopBar`: devrenin adı ▾ Dosya, Örnekler; Geri al,
   Kur kipinde İleri al ve kayıt durumu, Yardım, Ayarlar; çalışırken durum ve süre, Hız; Oynat ya da
   Duraklat + Durdur). Alt simülasyon çubuğu ve ipucu şeridi kalktı; elektron akışı Ayarlar'da.
   Tuvalin sağ altında uzaklaştır, yakınlaştır, sığdır ve 3B (`CanvasControls.tsx`); tam ekran
   düğmesi üst çubukta Ayarlar'ın yanında (çizimlerde yok; kullanıcı kararı).
   Kablo aracı düğmesi kalktı (W kısayolu ve uçtan sürükleme duruyor); sürüklerken bırakılacak uç
   vurgulanıp adıyla etiketlenir, sol altta "Uca bırak: bağla · Esc vazgeç". Parça kütüphanesi ve
   cihaz rafı, yerlerini alan adımlara (4: parça ekleme satırı, 5: cihaz kartları) kadar durur.
3. **Uyarı ve örnek kartları**: masaüstünde İncele / Örnek / Mesajlar sekmeleri kalktı; sağ panel
   yalnızca defter. En üstte hata (kesintisiz kırmızı çerçeve, dolu daire) ve uyarı (kesikli amber
   çerçeve, üçgen) kartları; metinler mevcut mesajlar; "D4’ü göster" mesajı şemada vurgular ve
   parçanın kartını açar; düzeltme düğmeleri (Onar, "R1’i … yap") kartta. En çok 3 sorun kartı,
   fazlası "N sorun daha". Kur kipinde boşta uç uyarıları kart olmaz (kartta "1 uç boşta" rozeti
   var). Bilgi mesajları uyarıların altında sade, katlı kartlar. Altında katlı örnek kartı
   ("Örnek · grup" ve kısa cümle; `tr.examples.cues`, 61 örneğe yeni yazıldı, mevcut metinlere
   dokunulmadı); açılınca açıklama, "Ne işe yarar?", "Günlük hayatta", önceki / sonraki. Alt+1…3
   masaüstünde deftere geçer (parçalar · örnek · sorunlar). Kullanıcı kararları: önce uyarılar,
   sonra örnek kartı; bilgi mesajları sade kart.
4. **Parça ekleme** (`src/editor/NotebookAdd.tsx`): sol kütüphane kalktı (`Library.tsx` silindi).
   Defterin sonunda "Parça ekle" satırı: yazınca adı eşleşen parçalar ve o parçayı içeren örnekler;
   oklar seçer, Enter ekler, Esc temizler. Açık kartın boştaki ucu varsa parça o uca bağlı eklenir
   (zincirle ekle, telefondaki `chainPlacement`); yoksa şemanın görünen alanında boş bir yere, 3B
   görünümde devrenin sağına. "Bütün parçalara göz at (35)" kategorili ızgara penceresini açar.
   Tur, Yardım ve boş tuval metinleri buna göre.
5. **Cihaz kartları** (`src/editor/DeviceCards.tsx`): alttaki cihaz rafı ve Ölç düzeni kalktı
   (`DeviceRack.tsx`, `InstrumentFaces.tsx` silindi); osiloskop, fonksiyon üreteci, DC güç kaynağı ve
   su haznesi defterin kartları. Osiloskop kartı (D2): kart genişliğinde ekran (10 × 8 bölme yatayda
   esner; sıfır üçgenleri ve harfler gerçek boyutta HTML katmanında), ölçüm satırları, Kanal A,
   Kanal B (V/b, AC / GND / DC), Zaman (s/b, kip); konum, B ters, tetik ve Oto, giriş, şebeke
   toprağı ve jaklar "Gelişmiş" altında; başlıkta tetik durumu. Üreteç, güç kaynağı ve hazne
   telefondaki denetimleri sıkı boyutta kullanır. Kapalı kartta ayar özeti ("Sinüs · 1 kHz · 10 Vpp",
   osiloskopta çalışırken A'nın tepe-tepesi).
6. **Arduino kartı** (`ArduinoCardBody`, D3): program seçimi (açılır liste); kullanılan pinlerin
   canlı değerleri (5V / 3V3 besleme, şemada bağlı D ve A pinleri: kip, gerilim, çıkışta akım), öbür
   pinler "Diğer pinler · N pin" altında; seri ekran (koyu zemin, eş genişlikli yazı, son satır
   parlak, en alta kayar, kodda `Serial.begin` varsa baud, Temizle); "Kod · salt okunur, önceden
   derlendi" satırı renklendirilmiş kodu açar. Dokunmatikte pin kutuları iki sütun (DP4).
7. **Telefon düzeni ve kablo bağlama** (`src/editor/PhoneShell.tsx`, DP1–DP4): 56 px üst çubuk
   (logo; devrenin adı ve altında durum satırı "Kur · kaydedildi" / "Çalışıyor · 2,58 s"; Kur
   kipinde Geri al; ⋯). Altında yaklaşık 270 px şema kutusu (kısa ekranda alanın % 42'si, en az
   132 px); sağ altında "Kablo bağla" (Kur kipinde, devrede parça varken) ve tam ekran. Altında
   dokunmatik defter (ekleme satırı yok); iki yüzen düğme: sol altta "Parça ekle" (alt sayfada
   arama, kategoriler, zincirle ekle; çalışırken gizli), sağ altta 64 px Oynat / Duraklat.
   Defterden bir kart açılınca şema 64 px'lik şeride küçülür ("Şema · 8 parça · 1 uyarı · Aç";
   küçük şema çizimi devrenin kendisinden), kart kapanınca ya da şeride dokununca geri gelir;
   şemada dokunulan parçanın kartı açılır ama şema yerinde kalır. Sorun kartları telefonda tek
   satır ("Toprak tuzağı: … Oku"); yeni bir çalışma uyarısı açık gelir. Kablo bağla (ya da Kur
   kipinde bir uca dokunmak) tam ekran bağlama görünümünü açar (DP2): "← Kablo bağla · Bitti",
   adım numaralı mavi durum satırı ("R1’in 1. ucu seçildi. Şimdi bağlanacak uca dokun…"), etiketli
   44 px uç hedefleri (başlangıç ucunun adı üstünde), altta Geri al ve Seçimi bırak; tuvalin Bağla
   kipi olduğu gibi kullanılır. Osiloskop kartı dokunmatikte satır satır (DP3: ad, adımlayıcı,
   dokundukça değişen kuplaj / kip düğmesi; "Gelişmiş ayarlar"); çalışırken açık kartın başlığında
   döndür ve sil yok (yapı kilitli). Açık sorulara kullanıcı kararları: Durdur ve Hız durum
   satırına dokununca açılan "Simülasyon" sayfasında; Dosya ve Örnekler ⋯ menüsünde (Örnekler,
   Dosya, Paylaş, Sığdır). Yatay telefon dikeyle aynı düzeni kullanır (şema kutusu kısalır); tablet
   masaüstünün defter düzenini dokunmatik boyutta kullanır (44 px üst çubuk ve tuval düğmeleri,
   400 / 500 px defter, tuvalin sağ altında Kablo bağla; bağlarken Geri al, Seçimi bırak, Bitti).
   Parça ekle sayfası şema kutusunun üstüne binmez (sayfa büyüdükçe kutu kısalır; WebKit'in
   touch-action kuralı). Eski telefon ve tablet arayüzü kalktı: üst şerit, alt çubuk, Cihazlar /
   Ölçümler / Mesajlar sayfaları, araç şeridi, İnceleme paneli (`PhoneTopStrip.tsx`, `PhoneBar.tsx`,
   `TabletChrome.tsx`, `Inspector.tsx` silindi; `InspectTab`, `MessagesTab`, `ExampleTab`,
   `PhoneSheets`, `PhoneDevices`, `SimBar`, `HintStrip` yalnızca defterin kullandığı parçalara
   indi). ios-kontrol'ün telefon ve tablet bölümleri yeni düzene göre yazıldı (155 madde).

8. **3B eklemeleri** (E1, E3; `BenchView.tsx`, `bench3d/scene.ts`, `bench3d/cableFlow.ts`). Kullanıcı
   kararı (çizimlerin yerine): masaüstünde ve tablette 3B'ye geçince Şema | 3B düğmesi sol üste
   sıçramaz; şemadaki sağ alt kutunun tarzında 3B'de sağ altta "− + Sığdır | Şema", üstünde
   Etiketler, Akım, Kamera ve Lehim rehberi. Telefonda Şema | 3B şema kutusunun sol üstünde kalır,
   3B seçenekleri (Etiketler, Kamera, Lehim rehberi; 44 px simge) tam ekran düğmesinin solunda.
   - Etiketler: HTML katmanında, gövdenin üstüne bağlı (sahne her çizimden sonra konumlar; çakışan
     etiketlerden önceliği düşük olan gizlenir: seçili > ölçü aleti > öbürleri). Ad · değer;
     çalışırken defterin kapalı kartındaki ölçüm (ölçü aletinde büyük); 250 ms'de bir güncellenir.
     Seçili parçanınki mavi. Telefonda yalnızca seçili parçanın ve ölçü aletlerinin etiketi.
     "Etiketler" düğmesi bu tarayıcıda hatırlanır.
   - Seçim: mevcut mavi seçim halkası. Seçili transistörde uçların harfleri (C B E, D G S), bacaklar
     ekranda çok yakınsa en az 28 px arayla açılır.
   - Küçük şema: sol altta 230 px (alan en az 820 × 420 px iken), aynı devre, seçili parça vurgulu;
     tıklayınca Şema'ya döner. Telefonda yok.
   - Akım noktaları: çalışırken kabloların ve jumper'ların üstünde akım yönünde (elektron yönü
     ayarına uyar), duraklatılınca durur; "Akım" düğmesi şemadaki Akım noktaları ayarıdır. Kablo
     akımları breadboard gruplarında (şerit yarısı, ray) Kirchhoff akım kuralıyla bulunur
     (`cableFlow.ts`; `tests/cableFlow.test.ts` üç örnekte her grubun dengesini denetler); karede
     artık uç akımları da var (`SimFrame.pinFlows`).
   - Kablolar daha alçak kavisle kalkar (en çok 6 birim). Renk kuralı aynı.
   - Kamera menüsü: Serbest, Üstten, Önden, Seçiliye yaklaş; elle oynatınca Serbest'e döner. Açık
     kartın başlığında "3B’de yaklaş" (3B görünümdeyken; telefonda şema kutusu açılır).
   - Ölçü aletlerinin değeri etiketlerinde. Hareket ipucu tuvalden kalktı, Yardım'a taşındı (fare ve
     dokunma sekmesi, telefonda ⋯ → Yardım → 3B tezgâhta); telefonda 3B ilk açıldığında bir kez tek
     satır: sahnenin altında, sağ alttaki düğmelerin üstünde (2026-10-30: üstteki parça etiketinin
     üstüne biniyordu). Etiket katmanında engeldir (`data-obstacle`): çakışan etiket ipucu kalkana
     kadar gizlenir.
   - Kutup işaretleri: elektrolitik − şeridi, diyot ve zener bandı zaten vardı. LED'e taban halkasının
     katot tarafında düz kenar ve anot bacağında fazla uzunluğu gösteren küçük kıvrım eklendi (mevcut
     malzemelerle); başka modele dokunulmadı.
   - Baraj örneğinde (20 etiket, 75 akım noktası) 3B ekran yenileme hızında (çizim ≈ 2 ms).
   ios-kontrol'de 8 yeni 3B maddesi (168 madde).
9. **Erişilebilirlik**: defterde kartların başları (`data-nav`: kapalı kartın düğmesi, açık kart,
   grup satırı, örnek, sorun ve bilgi kartları) arasında ↑ ↓, Home / End; kartın içindeki ayarlara
   Tab. Kart defterden açılınca (tıklama ya da Enter) odak açık karta geçer, kartın Esc ile ya da
   küçült düğmesiyle kapanınca kartın düğmesine döner; şemadan ya da 3B'den seçilince odak tuvalde
   kalır. Alt+1…3 kartların başlarına gider. Yardım → Klavye kısayolları'nda "Defter" bölümü.
   Bütün arayüzde adı olmayan düğme ve alan taraması (masaüstü kartlar, 3B, telefon, ⋯ menüsü): simge
   düğmelerinin hepsinin görünmez etiketi (aria-label) vardı; ios-kontrol'de bu tarama ve klavye
   gezinmesi için 3 madde (171 madde).

### Renk teması: açık ve koyu (2026-10-28)

Kullanıcı isteği; 8. adım (3B eklemeleri) bunun için bekletildi. Kararlar: seçim **Sistem / Açık /
Koyu** (varsayılan Sistem: cihazın ayarına uyar, değişince izler); masaüstünde ve tablette üst
çubukta Ayarlar'ın yanında güneş / ay / yarım daire düğmesi (açılan menüde üç seçenek), telefonda
⋯ → Tema; baraj sayfasında da aynı düğme (telefonda ⋯ menüsünde, dokundukça sırayla). Kapsam her
yer: arayüz, defter, şema kâğıdı, 3B tezgâhın arka planı ve kesim altlığı (modeller ve ışık aynı),
baraj sayfasının panelleri (sahne çizimi şimdilik gündüz; baraj sayfası B1–B6 ile yenilenecek).

- Seçim `settings.ts` → `theme` (bu tarayıcıda saklanır). `theme.ts` → `useTheme` sonucu
  `<html data-theme>` ile uygular; açılışta yanıp sönmesin diye `BaseLayout.astro`'daki küçük betik
  aynı kararı React'ten önce verir; tarayıcı çubuğunun rengi (`theme-color`) de değişir.
- Renkler `global.css`'teki `@theme` belirteçlerinin koyu karşılıkları (`:root[data-theme='dark']`);
  yeni anlamlı renk yok. Dolgular (accent, ok, danger) beyaz yazıyla en az 4,3:1, yazı tonları koyu
  panelde en az 6:1. Ters zemin (`bg-ink`: Duraklat, bildirim, seçili çip) koyu temada açılır;
  üstündeki yazı `text-on-ink`. Yeni rol belirteçleri: `on-ink`, `on-ink-accent`, `scrim`
  (karartma), `console` ve `console-ink` (Arduino seri ekranı her iki temada koyu), `bench` (3B arka
  planı). Cihaz ekranları (osiloskop, LCD) iki temada da koyu.
- Kablo gerilimi renkleri (`colors.ts`) koyu kâğıtta daha açık (aynı tonlar; doygunluk %60, açıklık
  %56 / %62; renk körlüğü ölçeğinde açık duraklar); açıklama degradesi de buna göre.
- Yazdırırken (lehim rehberi) her zaman açık tema: koyu belirteçler `@media screen` içinde.
- ios-kontrol'de 5 tema maddesi (sistem koyuyken koyu açılış, elle Açık seçimi yeniden açılışta
  kalıyor, Koyu ve tarayıcı çubuğu rengi, baraj sayfası aynı ayar, telefonda ⋯ → Tema 44 px).
  Baraj maddesinde odağı bırakmak için üst çubukta sabit bir noktaya tıklanıyordu; o nokta "Tek ışık"
  düğmesine denk gelebildiği için başlığa tıklanacak biçimde düzeltildi (160 madde).

### Analiz katmanı (2026-10-30)

Tasarım: `docs/tasarim-v3` → "Analiz katmanı (N1–N9)". Simülasyon motoruna dokunulmadı; analiz yalnızca
`CircuitSimulator`'ın var olan arabirimini kullanır (`advance`, `runUntil`, `measure`, `voltageAt`,
`status`, `watch`). Grafikler elle çizilen SVG'dir: grafik kütüphanesi eklenmedi.

- **Çekmece (N1, N9):** üst çubukta Örnekler'in yanında "Analiz" (basılıyken `aria-pressed`). Tezgâhın
  (şema ya da 3B) altında 380 px; üstteki tutamaktan (fare ya da ↑ ↓) boyu değişir, Büyüt ve Kapat.
  Sekmeler Grafik | Tablo | Eğri izleyici | Bode. Telefonda ⋯ → Analiz alt sayfası: tam genişlik
  sekmeler, başlıkta Oynat / Duraklat (sağ alttaki Oynat düğmesi sayfa açıkken gizli), altta sabit
  "Tabloya ekle" ve "CSV paylaş".
- **Grafik (A1):** "İz ekle", sonra şemada tıklama: parça → akımı (pin 0'dan pin 1'e), düğüm (kablo ya
  da uç) → toprağa göre gerilimi; ilk düğümden sonra ikinci düğüm fark gerilimi, "Toprağa göre ekle"
  tek düğüm (Esc vazgeçer; 3B'deyken şemaya geçilir). Adlar `V(C1)` (öbür ucu toprakta olan iki uçlu
  parça), `I(R1)`, `V(C1, R1 1)`; şemada her iz kendi renginde etiketle (`--color-tr-1…6`, iki temada).
  Yalnız seçili izler kaydedilir (`analysis/recorder.ts`). Örnekler sabit aralıkta: kare başına ≈ 3
  örnek (×1'de 5 ms); AC kaynağı olmayan devrede karenin ilerlemesi örnek anlarında bölünür ve izlenen
  istatistikler parçalar boyunca birleştirilir. AC kaynaklı devrede bölmek karenin ortalamalarını
  (kablo rengi, LED parlaklığı) son parçaya indirirdi: orada karede bir örnek alınır ve bu yazılır.
  Bellek 20 000 örnekte dolar; her ikinci örnek atılır, aralık iki katına çıkar. Solda gerilim, sağda
  akım ekseni (yazıları izin renginde); sürüklenebilir imleç (klavyeyle ← → Home End), değer kutusu ve
  "Tabloya ekle". PNG (tema renkleri yazılır) ve CSV (noktalı virgül, ondalık virgül, BOM); telefonda
  CSV `navigator.share` ile, yoksa indirilir.
- **Tablo (A2, N2):** Büyüklük (adı ve altında formül, ikisi de yazılabilir), Teorik (öğrenci yazar:
  "100 ms", "6,32 V", "3,68m"), Ölçülen (simülasyon; altında kaynağı: "imleç 100 ms", "doğru uydurma,
  R² = 1,0000"), % Hata = |Ölçülen − Teorik| / Teorik × 100 (%5'in altı yeşil). "Laboratuvar
  sütunu" gerçek ölçüm için boş bir sütun ekler. "Satır ekle" boş satır açar; ölçüleni imleçteki iz
  değerlerinden ya da uydurmanın sonucundan seçilir. Sağda (telefonda altta) "Doğru uydur": y (isteğe
  bağlı ln(a − y); a, y'nin en büyük değerinin iki anlamlı basamağa yukarı yuvarlanmışı, 9,99 V → 10)
  ve x (t ya da başka bir iz), x aralığı ("İmleçten" kısa yolu: dolmanın başladığı andan sonrası);
  noktalar ve doğru çizilir, eğim, kesişim, τ = −1 / eğim (x = t ve ln dönüşümünde) ve R²; "τ'yu
  tabloya ekle". ln'in içi a'nın %1'inin altına inen noktalar atılır. Kopyala panoya sekmeyle ayrılmış
  tablo verir (Excel / Word'e yapıştırılır). CSV menüsü: ayırıcı noktalı virgül (Türkçe Excel; ondalık
  virgül) ya da virgül (uluslararası; ondalık nokta), bu tarayıcıda hatırlanır; iki dosya: tablo ve
  grafik verisi. Telefonda tablo kartlar hâlinde, girdiler 44 px ve 16 px yazı (iOS yakınlaştırmaz).
- **Eğri izleyici (A3, N3):** seçili parça (yoksa ilk taranabilen) devreden ayrı, ideal kaynaklı bir
  test devresinde DC taranır (`analysis/sweep.ts`): diyot, zener, LED'de I–V; JFET ve MOSFET'te çıkış
  ailesi (V_DS taranır, basamak V_GS) ya da transfer (V_GS taranır, basamak V_DS); BJT'de çıkış ailesi
  (V_CE taranır, basamak I_B: 100 V'luk pil ve (100 − 0,7) / I_B'lik dirençle verilir, gerçek I_B
  ölçülüp eğrinin adına yazılır). P tipi parçalarda gerilim ve akımlar ters işaretli taranır,
  büyüklükleri (−V_DS, −I_D) çizilir. Her nokta bir öncekinin çözümünden başlar (motorun `update()`'i
  durumu korur); eklem kapasitesi olan modelde nokta 1 ms oturtulur; akım 0,5 A'i aşınca eğri biter.
  Aralık ve adım yazılır; basamaklar renkli çipler (+ ile eklenir, en çok 6). Eğri adları sağ uçta,
  imleç değerleri eğrilerin altında tek satırda. Yük doğrusu ve Q noktası yalnız devrede yük direnci
  varsa (taranan parçanın drain / kollektör düğümünde direnç; source / emetörde toprağa direnç varsa
  eklenir): Q, AC kaynakların genliği sıfırlanıp devre en çok 1 s oturtularak bulunur; yoksa anahtar
  soluk ve "Devrede R_D yok". Şemada taranan parça kesikli halka ve "Taranan parça: J1" etiketiyle.
  Tarama Web Worker'da (`sweep.worker.ts`, Vite `worker.format: 'es'`; ≈ 120 kB, yalnız tarama
  başlayınca yüklenir): arayüz donmaz, İptal iş parçacığını sonlandırır; parametre değişince
  kendiliğinden yeniden taranır. CSV: x ve her basamağın akımı.
- **Ölçülen Bode (A4, N4):** giriş (fonksiyon üretecinin OUT − COM'u ya da AC kaynak) ve çıkış
  (osiloskop kanalı; önce B, laboratuvar düzeninde A giriş, B çıkış; ya da Grafik'teki bir gerilim izi)
  seçilir; frekans aralığı ve nokta sayısı (logaritmik; "20", "1k", "2M" yazılabilir). Laboratuvardaki
  gibi tek bir simülatörde üretecin frekansı adım adım değiştirilir (`update()`; çalışma noktası oturmuş
  kalır). Önce kaynağın genliği sıfırken devre DC'de oturtulur (en çok 10 Hz'te: motorun en büyük adımı
  kaynağın periyoduna bağlı). Her frekansta aynı oturma ölçütü: son üç periyodun genliğinden kalan hata
  geometrik olarak tahmin edilir (Aitken), genliğin binde birinden ve faz değişimi 0,1°'den azsa
  oturmuş sayılır (ardışık iki periyodu karşılaştırmak yavaş kaymayı kaçırıyordu: 1 kHz'te %12 hata;
  yüksek frekansta eğride basamak çıkardı). Sonra 2 periyot `runUntil` ile tam anlarda (periyot başına
  128 örnek) ölçülür; genlik ve faz ayrık Fourier katsayısıyla (sinüs uydurması). Faz açılır (eviren
  yükselteçte ≈ −180°'den başlar). Kazanç (dB) ve faz alt alta, aynı log frekans ekseninde; orta bant
  (kazancı en büyüğün 1 dB yakınındaki noktaların logaritmik ortasına en yakın ölçüm) ve −3 dB noktaları
  (f_H, f_L: iki ölçüm noktası arasında dB – log f doğrusal ara değeri; ipucunda yazılı) kendiliğinden.
  Tabloya aktar: orta bant kazancı (kat ve dB), f_H, f_L. Ölçüm Web Worker'da; noktalar geldikçe çizilir.
  BC107 örneğinde 16 nokta ≈ 1,5 s: orta bant 205,8 kat (46,3 dB), 1 kHz'te 205,8 kat ve −179,9°
  (tasarımın referansı 205,5 kat), f_H ≈ 1,08 MHz.
  2 MHz üstü (kullanıcı isteğiyle denetlendi): fonksiyon üreteci ve AC kaynak en çok 2 MHz verir
  (`FUNCGEN_LIMITS`, `AC_MAX_FREQUENCY`); daha yüksek istenince motor frekansı 2 MHz'e kırpar, ölçüm ise
  istenen frekansta uydurma yaptığı için giriş genliği anlamsız çıkar (3 / 4,5 / 6,7 MHz'te 3,5 / 1,1 /
  3,0 mV, hiçbiri oturmuyor). Tasarımın verisindeki 5 MHz tutarsızlığı da bundandır. Aralık artık
  kaynağın sınırında kalır ve bu yazılır. Ayrıca periyot başına 64 örnekte 2 MHz kazancı geçmişe göre
  %3 oynuyordu (101,6 / 104,6 kat); 128 örnekte 105,5 kat (256'da 106,1). Tasarımın 2 MHz değeri
  (91,3 kat) ve ondan çıkan f_H ≈ 0,82 MHz büyük olasılıkla kaba örneklemedendir.
- **Teori eğrisi (A5, küçük sinyal AC, 2026-10-31):** Bode'da ölçülen eğrinin üstünde kesikli "Teori"
  (aynı renk, ince); "Teori (küçük sinyal)" çipinde orta bant ve f<sub>H</sub>, imleç satırında teori
  değeri, gösterge satırında "Teori" düğmesi (`aria-pressed`) eğriyi gizler; CSV'ye teori kazanç ve faz
  sütunları. Tablo'nun "Teorik (sen gir)" sütununa yazılmaz: o sütun öğrencinin kendi hesabı içindir.
  Hesap: motorun salt okunur `linearize()`'ı (kullanıcı onayıyla motora eklendi; geçici çözümü
  değiştirmez, testle denetlenir) bileşenlerin Newton katkılarını çalışma noktasında geri Euler'le üç
  adım boyunda (1, 2, 4 µs) kurar: yük depolayan her öğe A(h) = G + C/h biçimindedir; iki h'den G ve C
  ayrılır, üçüncüsü biçimi doğrular. Her frekansta (G + jωC)·x = b karmaşık yoğun LU ile çözülür
  (`src/sim/ac.ts`); b, giriş kaynağının satırında 1 V. Parça modelleri ölçülenle aynıdır (BC107
  Gummel-Poon ve eklem yükleri, osiloskobun girişi, üretecin 50 Ω'u). Teori, ölçülen Bode'un DC'de
  oturttuğu simülatörden hesaplanır (`measureBode` → `onSettled`): ek süre yok, iki eğri aynı çalışma
  noktasında. Osiloskobun AC kuplajı matrisin dışında bir durumdur ve saniyelerce oturur; oturmadan
  doğrusallaştırmak orta bandı %0,1 kaydırıyordu.
  Çalışma noktası (`atOperatingPoint`, SPICE'taki .op gibi): kondansatörler çıkarılır, bobinler kısa
  devre yapılır, devre oturtulur ve her kondansatör o gerilimle başlatılır. Ölçülen Bode da artık buradan
  başlar: yalnız çıkışa bakan oturtma, büyük zaman sabitli devrede (10 µF kuplaj ve 2,2 MΩ baz direnci,
  τ = 22 s) transistör henüz kesimdeyken çıkışı sabit görüp duruyordu (kazanç ≈ 0 çıkıyordu).
  Doğrulama: RC alçak geçirende analitik 1 / (1 + jωRC) ile aynı; ngspice `.ac` ile BC107 ortak
  emetörlü yükselteçte 1 kHz kazancı %0,006, faz 0,0°, f<sub>H</sub> (18,15 MHz) %0,001 içinde (test
  yardımcısının BJT kartına CJE, VJE, MJE, TF, CJC, VJC, MJC, FC eklendi). Föy örneğinde (BC107, 20 mVpp)
  teori orta bant 209,8 kat (46,4 dB), f<sub>H</sub> ≈ 1,16 MHz. Ölçülen orta bant 205,8 kat: %2 düşük,
  çünkü 20 mVpp'de transistör doğrusal değil (büyük sinyal); üreteç 2 mVpp'ye indirilince ölçülen 209,8
  kat olur. Bu, Teori eğrisinin bulduğu iki şeyi de gösterir: ölçülen noktalar teoriden %0,6'ya kadar
  sapar (oturma ölçütünün payı; 200 Hz'te 211,0 / 209,8 kat) ve ölçülenin f<sub>H</sub>'si (1,08 MHz) 16
  noktalı ara değerdir; teori sık örneklendiği için 1,16 MHz daha doğrudur.
- **Görev (C1, N5 öğrenci, N6 hoca):** Dosya (telefonda ⋯ → Dosya) → "Görev oluştur". Başlangıç şu
  anki devredir. Alanlar: görev adı, yönerge (`V_{CE}` yazılırsa kartta alt indisle görünür),
  değiştirilebilir parçalar (çipler), "Yeni parça eklenebilir" ve hedefler (büyüklük, ± / ≥ / ≤, değer,
  tolerans). Hedef büyüklükleri dört grup: DC çalışma noktası (transistörün V<sub>CE</sub> / I<sub>C</sub>,
  V<sub>DS</sub> / I<sub>D</sub>'si; pencerenin ortalaması), Bode (orta bant kazancı kat ya da dB,
  f<sub>H</sub>), düğüm gerilimi (her düğüm toprağa göre; iki düğüm arası için Grafik'teki fark izi)
  ve parça ölçümleri (canlı gerilim, akım, güç). Bağlantı ve dosya ikisi birden: bağlantı adreste
  sıkıştırılmış JSON (`#g=`, lz-string; paylaşım bağlantısının `#d=`'si gibi), "Görev dosyası (.json)"
  aynı içeriği indirir ve Dosya → JSON dosyası içe aktar ile açılır. Bağlantı 8 KB'ı geçerse pencere
  bunu söyler ve dosyayı önerir. Uyarı kutusu: hedefler bağlantıda, öğrenci görebilir; notlu sınav için
  değil. Öğrenci: defterin en üstünde görev kartı; hedefler canlı denetlenir (tutunca yeşil tik ve
  ölçülen değer), ölçülemeyende kısa yol ("Oynat", "Bode ile ölç": Analiz → Bode'u açar, ölçüm
  kendiliğinden başlar). Kilitli parçanın değeri, yeri ve uçları değişmez (değişiklik uygulanmaz,
  "Bu parça görevde kilitli" bildirimi); anahtar, potansiyometre, LDR, NTC gibi kullanma denetimleri
  ve ölçü aletlerinin ayarı serbesttir. Yeni parça kapalıyken kablolar da değişmez; telefonda Kablo
  bağla ve Parça ekle gizlenir. Şemada kilitli parçalarda kilit rozeti, değiştirilebilenlerde mavi
  çerçeve; defterde kilit ve kalem simgesi; tuvalin sol üstünde "Görev kipi · yalnızca RB ve RC
  değişir". "Teslim dosyası (.json)": devre, analiz ve `teslim` alanında hedeflerin ölçülen değerleri.
  Kart not vermediğini yazar. Görev bu tarayıcıda devreyle birlikte hatırlanır; "Görevden çık" kaldırır.
- **Önce tahmin (B1, göreve bağlı, 2026-10-31):** kullanıcı kararı: tahmin görevin bir adımıdır,
  örnek kartlarına soru geri dönmez (17 Ekim'de kaldırılmıştı). Hoca "Görev oluştur"da "Öğrenci önce
  tahmin etsin" anahtarını açar (görevin bütün hedefleri için; bağlantıda `predict`, eski bağlantılarda
  kapalı). Öğrencinin kartı "Önce tahmin et" diye açılır: her hedefe tahmin alanı ("6 V", "5,9",
  "500k"; birim hedefinki), ölçülenler ve kısa yollar gizli. Tahminler kaydedilene kadar Oynat (üst
  çubuk, telefon düğmesi, P kısayolu, Analiz) çalışmaz ve Analiz'de Eğri izleyici ile Bode ölçmez,
  eylem düğmeleri de gizli; ikisi de "Önce görev kartında tahminlerini yaz ve kaydet." der. "Tahminleri
  kaydet" bütün hedefler yazılınca etkinleşir; sonra tahminler değişmez. Satırda ölçülenin yanında
  "Tahmin 180 · fark %13" (fark ölçülene göre). Tahminler görevle birlikte bu tarayıcıda hatırlanır
  (`devre-simulatoru:gorev-tahmin`); yeni görev ya da "Görevden çık" sıfırlar. Teslim dosyasında her
  hedefin `tahmin`'i de olur. Not: devre görünür olduğu için öğrenci elle hesaplayabilir; amaç da budur.
- **Gömme (C4, C5, C8; N7, N8):** Dosya → "Paylaş…" (telefonda ⋯ → Dosya → Sayfaya göm) iki sekmeli
  pencere açar: "Bağlantı | Sayfaya göm". Gömme ayarları: Sade (ince üst şerit ve yalnız tezgâh) ya da
  Tam uygulama; Salt okunur (varsayılan açık), Oynat ve Başa al, Defter paneli, Tam ekranda aç
  bağlantısı; yükseklik (320–1200 px). Kod kutusu `/embed/?ornek=rc-dolma&salt-okunur=1` adresli iframe
  verir (değişmemiş örnek adıyla; değiştirilmiş ya da kendi devre `#d=…`'de sıkıştırılmış), "Kodu
  kopyala"; ayarlar bu tarayıcıda hatırlanır. Altında Moodle'a ekleme adımları (5 madde), "Ayrıntılı
  tarif" (`docs/hoca/moodle-gomme.md`) ve gizlilik notu. `/embed/` sayfası (`src/model/embed.ts`):
  adresten devreyi okur; otomatik kayda, göreve ve hoş geldin penceresine dokunmaz (aynı sitedeki asıl
  devre bozulmasın), adresi silmez. Salt okunur kural görevdeki kilitle aynı: anahtar, potansiyometre
  gibi kullanma denetimleri ve ölçü aletleri serbest, değişiklik denemesinde "Salt okunur" bildirimi.
  Sade görünümün şeridi (N8): simge, devrenin adı, "Salt okunur", Başa al (durdurur ve devreyi ilk
  hâline döndürür), Oynat / Duraklat, "Simülatörde aç" (o anki devre, yeni sekmede). Dar çerçevede
  (telefon genişliği) defter tezgâhın altına iner, dokunmatikte hedefler 44 px. Canlı sitenin çerçeve
  içinde gösterilmesini engelleyen başlığı yok (`X-Frame-Options`, CSP denetlendi).
- **Kayıt:** izler ve tablo devreyle birlikte kaydedilir (otomatik kayıt ve indirilen dosyada
  `analysis` alanı); devrenin yapı anahtarına ve geri alma geçmişine girmez, tablo yazarken simülasyon
  yeniden kurulmaz. Paylaşım bağlantısına girmez.
- Testler `tests/analiz-grafik.test.ts`: RC dolmada kayıt tasarımın referans verisiyle
  (`tests/veri/veri-rc-dolma.json`) %0,1 içinde; `tests/analiz-tablo.test.ts`: teorik değer okuma,
  % hata, RC'de ln uydurmasından τ ≈ 100 ms (R² > 0,9999), CSV; `tests/analiz-egri.test.ts`: BF245A
  çıkış ailesi referansla (`tests/veri/veri-bf245a.json`) bütün eğri boyunca %1 içinde (V_DS = 10 V'ta
  4,14 / 3,25 / 2,46 / 1,78 mA), transfer, diyot akım sınırı, BJT β, yük doğrusu (BC107: R_C, 12 V, Q
  doğrunun üstünde); `tests/analiz-bode.test.ts`: sinüs uydurması, BC107'de 1 kHz kazancı 205,5 kat
  ± %2 ve faz ≈ −180°, referans veriden orta bant ve f_H; `tests/kucuk-sinyal.test.ts`: RC'de analitik
  teori, `linearize`'ın yalnızca okuduğu, BC107'de küçük genlikte ölçülenle teorinin örtüşmesi, ölçülen
  Bode içinden ve bağımsız hesaplanan teorinin aynılığı; `tests/spice` (npm run test:spice): ngspice .ac
  karşılaştırması; `tests/gorev.test.ts`: bağlantı ve dosya,
  hedef değerlendirme, hedef seçenekleri, kilit kuralları; `tests/gomme.test.ts`: gömme adresi ve
  iframe kodu, adres ayarları, salt okunur kural; ios-kontrol "Analiz", "Bode", "görev" ve "gömme"
  maddeleri.

### Tahtada kur (2026-11-02)

Şemadaki devre, tepeden görünen breadboard'a öğrencinin kendisi tarafından kurulur; Denetle kurulumu
şemayla karşılaştırır, Oynat tahtadaki bağlantılarla çalışır (yanlış kurulum yanlış çalışır). Tasarım:
`docs/tasarim-v3/README.md` → "Tahtada kur (T1–T6)".

- **Kod:** kip `src/editor/tahta/BoardMode.tsx` (masaüstü), `PhoneBoard.tsx` (telefon), `BoardTop.tsx`;
  kurulum kaydı `src/model/build.ts` (devre dosyasının `build` alanı; şemayı değiştirmez, geri al ve
  yinele onu da kapsar); takma kuralları `src/tahta/rules.ts`, kablolar `wiring.ts`, Denetle `check.ts`,
  sorun metinleri `explain.ts`, oturum ve ipuçları `session.ts`, görev `task.ts`, rapor `report.ts`,
  kurulumdan netlist `circuit.ts`, 3B yerleşim `plan.ts`; şemanın yerleşim planı
  `src/bench3d/breadboard.ts` (`planBreadboard`).
- **Kullanıcı kararları:**
  - Tepeden görünüm 3B sahnenin dik (ortografik) kamerasıdır; masadaki cihazlar bu görünümde ön
    panelleri ve uçları görünen düz kartlardır. 3B'de yalnızca bakılır.
  - Yalnızca tek breadboard'a sığan devrelerde açılır (sığmayanda düğme kapalı, açıklamalı).
  - Oynat'ın sıfır düğümü, şemada topraklı uçların çoğunun bulunduğu tahta düğümüdür.
  - Denetle: iki ayrı düğümü birleştiren ara kablo kendisi sorundur; potansiyometrenin uçlarının,
    çift yollu anahtarın A / B uçlarının ve alet kablolarının yer değiştirmesi ters takılmış sayılır.
  - Görevde hazır gelen parça ve kablolar kilitlidir (taşınmaz, döndürülmez, silinmez; Tahtayı boşalt
    yalnızca öğrencininkileri kaldırır). "Güç rayları bağlı": güç kaynaklarının raylara giden
    kabloları ve raylar arası kablolar takılı gelir.

### Telefon arayüzü taraması (2026-11-09)

Telefon arayüzü taramasından (iPhone 13 390 × 844, iPhone SE 375 × 667, Pixel 5 393 × 851, yatay
iPhone 13 844 × 390, koyu tema) çıkan maddeler. Denetim: ios-kontrol "Telefon arayüzü taraması" bölümü.

- **Yeni devrede Analiz kapalı (madde 4):** Analiz telefonda ekranı kaplayan bir sayfa. Açık
  bırakıldıysa sonradan açılan devre (örnek, aynı sekmede açılan paylaşım bağlantısı, dosya, yeni devre)
  onun arkasında kalıyordu; `loadDoc` telefonda Analiz'i kapatır. Masaüstünde Analiz şemanın yanında bir
  çekmece olduğu için açık kalır.
- Gece kararı: **turun 4. adımı boş devrede (madde 7).** İncele adımı devrede parça yokken "Devrede
  henüz parça yok. Önce … bir parça ekle; sonra parçaya dokun" der (`tr.tour.inspectEmpty`) ve vurgu
  çerçevesi İncele'nin hedefi (defter) yerine Parça ekle'yi gösterir (yapılacak iş orada). Adımlar
  "İleri" ile atlanabildiği için boş devrede 4. adıma gelinebiliyor.
- Gece kararı: **koyu temada mavi dolgu (madde 7).** Hoş geldin penceresindeki "Örnekle başla" simge
  kutusu (beyaz simge, `bg-accent`) koyu temada 4,37:1'di. Koyu `--color-accent` #2a74ec → #2670e6
  (beyazla 4,62:1). Belirteç koyu temada yalnızca dolgu, kenarlık ve halka olarak kullanılıyor (mavi
  yazı `accent-ink`); koyu panelde kenarlık ve halka 3,7:1 (≥ 3:1). Açık temaya dokunulmadı (#1f6feb,
  beyazla 4,78:1). Yalnızca simgenin rengini değiştirmek yerine belirteç koyulaştırıldı: aynı beyaz-mavi
  çift turun İleri düğmesinde ve 30'dan fazla yerde daha var.
- Gece kararı: **bildirim telefonda akışta (madde 7).** "Paylaşılan devre açıldı · Geri al" gibi
  bildirimler alttaki çubuğun 88 px üstünde yüzüyor, defterin son satırlarını örtüyordu (SE'de R2 ve V1,
  yatayda B1 ve GND1). Telefonun olağan düzeninde bildirim defterin sütununun altında, alttaki çubuğun
  hemen üstünde akışta durur (`<Toast inline>`): görünürken defter kısalır, içerik kaymaz ve örtülmez.
  Şema kutusunun boyu değişmez (tuval yeniden sığdırılmaz). Tam ekran şemada, kablo bağlarken ve Parça
  ekle / Analiz açıkken bildirim eskisi gibi yüzer (orada altta defter yok).
- Karar (kullanıcı, 2026-11-10): **alttan açılan sayfa açıkken bildirim sayfanın üst kenarının hemen üstünde.**
  Daha fazla → Son devreler gibi bir sayfa açıkken "Örnek yüklendi · Geri al" bildirimi sayfanın yazısının
  üstüne biniyordu (akıştaki bildirim de karartının arkasında kalıyordu). Alttan açılan sayfalar `data-sheet`
  ile işaretli (BottomSheet: Parça ekle ve Tahtada kur; PhoneModals: Daha fazla, dosya, durum ve Ölç'te
  düzenleme sayfası; 3B kamera menüsü; Analiz'in bilgi notu). Bildirim görünürken (`Toast` → `useSheetTop`, 100
  ms'de bir; sayfa yokken yerleşim hesaplatılmaz) açık sayfa varsa bildirim sayfanın üst kenarının 12 px
  üstünde, karartının ve sayfanın üstünde (z 60) yüzer; sayfa kayarak gelirken onunla yükselir. Sayfa yokken
  eskisi gibi (akışta ya da alttan uzaklıkla). ios-kontrol "bildirim alt sayfanın üstünde" (375 × 667, 390 × 844).
- Gece kararı: **okunur şema (madde 3).** Telefonda okunur yakınlık %90 (`PHONE_READABLE_SCALE`):
  parçaların ad ve değer yazıları (11 px) ekranda 9,9 px. Değerlerin gizlendiği eşik %100'den %90'a indi
  (yazılar okunurken değerler de görünsün; iki ayrı eşik olmasın). %100 seçilseydi küçük kutuda devreler
  daha çok taşacaktı.
- Kendiliğinden yapılan sığdırmalar (sayfa açılışı, örnek, paylaşım bağlantısı, dosya, yeni devre, tam
  ekrana giriş ve çıkış) okunur yakınlığın altına inmez (`fit('readable')`, `view.ts → readableFit`):
  sığmayan devre ortalanır ve kaydırılabilir kalır. Devre o yakınlıkta sığıyor ama ortada sağ alttaki
  gerilim çipine ve tam ekran düğmesine değiyorsa yukarı, sola ya da sol üste yaslanır (`legendFit.ts →
  readableAvoiding`). Sığdır (şemanın sağ üstündeki düğme ve Daha fazla → Sığdır) bütün devreyi
  gösterir; değerler gizli olabilir. Devrenin bir kısmı tuvalin dışındayken Sığdır düğmesi görünür (önce
  yalnızca kullanıcı kaydırınca). Tuvalin boyu değişince son sığdırmanın türüyle yeniden sığar.
- Tam ekrana girerken ve çıkarken devre her zaman yeni alana sığar: önce yalnızca görünüm
  "sığdırılmış"ken sığıyordu; kullanıcı şemayı kaydırmış ya da yakınlaştırmışsa yakınlık eski kutudaki
  gibi kalıyordu (%43, %65).
- Ölçüler (LED ve ön direnç, açılış): iPhone 13 %65 → %90, iPhone SE %49 → %90, Pixel 5 %65 → %90;
  yazılar 7,2 / 5,4 px → 9,9 px. Kaydırıp tam ekrana geçince iPhone 13 %65'te kalıyordu → %92. SE'de
  devre kutudan taşar, kaydırılır.
- ios-kontrol'de davranışı bilerek değişen iki madde güncellendi: "arıza (telefon)" (açılışta çipte
  yalnızca "Arıza bulma"; "değerler gizli" Sığdır'dan sonra) ve "arayüz v4 düzeltmeleri"nin gerilim çipi
  maddesi (beş örnekte Daha fazla → Sığdır'dan sonra ölçer). Okunur yakınlıkta köşeye değmeyen bir yer
  yoksa (Gerilim bölücü, LED ve ön direnç 390 × 270 px'te) çalışırken gerilim çipi çizimin bir kısmının
  üstüne binebilir; okunurluk öncelikli, Sığdır köşeyi yine dışarıda bırakır.
- Gece kararı: **dar ekranda cihaz kartları (madde 6).** Taramadaki kesilme öykünmede 375 px'te 1 V/b
  ile görünmedi; kartın içi ≈ 330 px'in altına inince ("500 mV/b", "B (ters)" gibi uzun yazılarda ya da
  kaydırma çubuğuyla) osiloskobun adımlayıcısında değer kesiliyor, ölçüm satırı taşıyordu. Düzen ekranın
  değil kartın genişliğine göre (container query): osiloskobun kanal satırlarında ad kartın içi 332
  px'in altında üstte, adımlayıcı ve düğme altında (SE'de alt alta, iPhone 13 ve Pixel 5'te yan yana);
  ölçüm satırları ölçümlerin arasından alt satıra iner (sonraki satır kanal harfinden sonra başlar);
  gelişmiş ayarlardaki konum adımlayıcıları 334 px'in altında tek sütun; üreteçte Kayma / Simetri, güç
  kaynağında göstergeler ve adımlayıcılar 310 px'in altında alt alta. Aynı kurallar yatay telefonun yan
  sütununda da işler.
- Not: parça kartlarındaki canlı ölçüm kareleri (Gerilim, Akım, Güç) hızla değişen değerde "≈ −1,537 V"
  gibi uzun yazıyı … ile kısaltıyor (D1, 375 ve 390 px). Cihaz kartı olmadığı için bu turda dokunulmadı.
- Gece kararı: **yatay telefon (madde 5).** Yatayda (yükseklik < 500 px) şema solda, üst çubuğun
  altındaki bütün yükseklikte; sağda `clamp(300px, 38%, 360px)` genişliğinde bir sütun: defter ve en
  altında alttaki çubuk. 844 × 390'da şema 844 × 119 → 523 × 333 px (ekranın %30'u → %53'ü), defter 844
  × 156 → 320 × 276 px. Karta odaklanınca şema şeride küçülmez (yan yana sığıyor). Tam ekran düğmesi
  şemayı bütün genişliğe açar, defter gizlenir ("parça listesi gizlenebilir"). Sütun %38'den geniş
  olsaydı şema ekranın yarısının altına düşecekti; 300 px'ten dar olsaydı defterin kartları sıkışacaktı
  (dar kart kuralları için bkz. madde 6).
- Parça ekle yatayda alttan açılmaz; sağdaki sütunda defterin yerine açılır, şema solda görünür kalır
  (basılı tutup şemaya sürükleme çalışır). Sıkı görünüm (`PartsSheetBody compact`): başlık satırı yok
  (aria-label "Parça ekle"; kapat düğmesi aramanın yanında, 44 px), parça düğmeleri 84 → 68 px, alt not
  yok. Tamamı görünen parça sırası 0 → 3 (zincirle ekle şeridi açıkken en az 2). Daha fazla, devre
  sayfası ve Simülasyon sayfası yatayda zaten en az iki satır gösteriyordu; değişmedi.
- 3B aynı yuvayı kullanır: yatayda 3B alanı 844 × 120 → 523 × 333 px. 3B'nin kendi iç düzenine
  dokunulmadı.
- Yatayda şema ekranın altına kadar iner; ana ekran çubuğu için `env(safe-area-inset-bottom)` kadar pay
  bırakır (alttaki çubuk sağdaki sütunda kendi güvenli alan payını ekler).
- ios-kontrol'ün "Yatay telefon" bölümündeki iki madde yeni düzene göre güncellendi: şema solda bütün
  yükseklikte, defter ve alttaki çubuk sağda; osiloskop ekranı sütunun genişliğinde (eskiden defter tam
  genişlikti, ekran > 600 px).
- Gece kararı: **dalların birleşmesi.** telefon-arayuz'un 3B dışı maddeleri (3, 4, 5, 6, 7a, 7d, 7e)
  önce main'in üstünde yapılıp push edildi. teshis-ve-3b'nin üstüne yeniden kurulan (rebase) hâli dalın
  geçmişini değiştirdiği için zorla push edilemedi (otomatik kip izin vermedi). Bu yüzden teshis-ve-3b
  dala bir birleştirme commit'iyle alındı (d8637d1); içeriği rebase edilmiş hâlle aynı. Tek çakışma
  `Simulator.tsx`'teki şema düğmelerindeydi: ikisi birlikte kaldı (tam ekrana girip çıkarken yeniden
  sığdırma ve alt kenar payı `phoneEdge`). Telefondaki 3B maddeleri (1, 2, 7b, 7c) ayrı bir çalışma
  dalında yapıldı. O dal da push edilemediği için commit'leri aynı sırayla telefon-arayuz'a alındı
  (cherry-pick); içerik o dalla aynı. Geçmiş düz değil ama main'e alma sırası değişmez: önce
  teshis-ve-3b, sonra telefon-arayuz.

### Lojik entegreler (Dalga 2, 2026-11-05)

Yeni parçalar ("Parça ekle → Lojik entegreler"): 7400 (4 × NAND), 7402 (4 × NOR), 7404 (6 × DEĞİL),
7408 (4 × VE), 7432 (4 × VEYA), 7486 (4 × ÖZEL VEYA), 7474 (2 × D flip-flop), her birinde model
seçimi 74HC ya da 74LS; CD4017B (onluk sayıcı), CD4511B (BCD → 7 segment kod çözücü) ve ortak katotlu
7 segment gösterge (Kingbright SC56-11EWA). Bacak tabloları `src/model/logicChips.ts`, çözücü
`src/sim/devices/logic.ts` ve `display7.ts`, sembol `src/editor/logicSymbols.tsx`, defter kartı
`src/editor/LogicCard.tsx`, 3B `src/bench3d/logicModels.ts`.

- **Şema:** entegre tek parça, veri sayfasının bacak sırasıyla bir DIP kutusu (çentik üstte; sol yanda
  yukarıdan aşağı 1…n/2, sağ yanda aşağıdan yukarı); bacak numaraları kutunun içinde, adları dışında
  (etkin düşükler üstü çizgili), VCC ve GND açık bacak. Kapılar kutunun içinde ANSI şekilleriyle ve
  bacaklarına giden kısa çizgilerle; 7474'te iki flip-flop bloğu (D, saat üçgeni, Q, Q̅, PR̅E̅ ve C̅L̅R̅'de
  değil dairesi), CD4017'de "÷10" bloğu ve sayaç, CD4511'de "BCD → 7" bloğu ve küçük bir hane.
  Simülasyonda 1 olan bacağın ucunda turuncu nokta. Göstergede segmentler akımla yanar (yanmış segment
  kesikli).
- **Defter kartı:** bacak tablosu (her bacağın durumu 1 / 0 / belirsiz / boşta / sürülmüyor ve GND'ye
  göre gerilimi); kapı entegrelerinde seçilen kapının doğruluk tablosu, o anki satır vurgulu; 7474'te
  1Q ve 2Q, CD4017'de sayaç, CD4511'de gösterilen rakam (ya da lamba testi / karartma / 9'dan büyük
  kod); göstergede segment başına akım ve durum.
- **Tahtada kur, 3B, PCB:** DIP-14/16 orta kanalın üstüne oturur (1. bacak f satırının solunda);
  3B'de çentik, 1. bacak noktası ve üstte model yazısı (ör. 74HC08). Gösterge d ve h satırlarında
  (sıralar arası 15,24 mm). PCB'de DIP-14/16 ayak izi (KiCad eşdeğeri `Package_DIP:DIP-14_W7.62mm_Socket`)
  ve 100 nF dekuplaj; gösterge için 10 pedli iz (eşdeğeri `Display_7Segment:7SegmentLED_LTS6760_LTS6780`,
  aynı yerleşim). Optokuplör de artık DIP-4 izinde (önce yanlışlıkla TO-92'ydi).
- **Kullanılmayan bacaklar:** entegrenin kullanılmayan çıkışları "uç boşta" sayılmaz; boştaki girişi
  entegrenin kendi uyarısı söyler. Göstergenin kullanılmayan segmentleri (DP) normaldir.

**Çözücü modeli** (555'teki olay tabanlı yapı):

- Girişler veri sayfasındaki V_IL / V_IH'e göre 0 ya da 1 (beslemeye göre tablodaki noktalar arasında
  doğrusal ara değer). Arası "belirsiz": sayısal durum kararlı kalsın diye ortadaki eşik %5'lik
  histerezisle kullanılır, kart belirsiz gösterir ve uyarır ("Giriş gerilimi belirsiz bölgede").
- 74HC ve CD4000B girişi akım çekmez. Girişin düğümünün entegrenin beslemesine iletken yolu yoksa (bağlı
  değil ya da açık anahtarın arkasında) "CMOS giriş boşta: durumu belirsiz" uyarısı; motorun gmin'i
  girişi 0 V'a çeker. (Motor, gmin gruplamasını `drivenPins` ile bileşenlere bildirir.)
- 74LS girişi veri sayfasının giriş akımlarıyla: I_IL = −0,4 mA (0,4 V) ve I_IH = 20 µA (2,7 V)
  noktalarından geçen doğru (2,59 V arkasında 5,48 kΩ), 2,7 V'un üstünde 7 V'taki I_I = 0,1 mA'e giden
  doğru. Boştaki giriş 2,59 V'ta kalır ve 1 okunur. 74LS86A'nın girişleri ve 74LS74A'nın PR̅E̅ ve C̅L̅R̅'si
  iki birim yük (I_IL −0,8 mA, I_IH 40 µA).
- Çıkış: 1'de V_CC'den, 0'da GND'den, veri sayfasındaki V_OH / V_OL – akım noktalarından geçen parça parça
  doğrusal eğriyle (noktalar arasında doğru, son noktanın ötesinde son doğrunun uzantısı; beslemeye
  göre tablolar arasında ara değer). Kısa devrede ve aşırı yükte çıkış gerilimi bu eğriye göre düşer;
  74HC'de 25 mA, CD4511B'de 25 mA aşılınca uyarı. 0 A'de sıfırdan farklı başlayan eğrilerde (74LS, CD4511B'nin
  npn çıkışı) çıkış ters yönde akım vermez (o bölgede motorun gmin'i kadar iletkenlik).
- Besleme: VCC ya da GND bağlı değilse ya da besleme önerilen en küçük değerin altındaysa çıkışlar
  sürmez ("Entegre beslenmiyor"); önerilen aralığın dışı uyarı; mutlak en büyük değerin üstünde entegre
  yanar (Onar ile düzelir).
- Yayılma gecikmesi: giriş eşiği geçtikten (olay, 10 ns çözünürlükle) t_pd sonra çıkış değişir
  (kırılma noktası); t_pd'den kısa darbe çıkışa geçmez (eylemsiz gecikme). Aynı anda vadesi gelen
  değişimlerden önce en küçük indeksli uygulanır, öbürleri 2 ps ertelenip yeni çözümde yeniden
  denetlenir: NAND mandalı gibi iki kapının birbirini aynı anda değiştirmek istediği durumda devre
  sonsuza dek salınmaz, kararlı durumlardan birine düşer. Doğru akım çözümünde (gecikmesiz) çıkışlar
  art arda ikiden çok değişirse her seferinde yalnızca ilk farklı çıkış değişir (aynı amaç).
- Kenar tetiklemeli: 7474 Q'yu saatin yükselen kenarında D'nin kenardan önceki seviyesiyle alır;
  PR̅E̅ ve C̅L̅R̅ saatten bağımsız, ikisi 0 iken Q ve Q̅ ikisi de 1. CD4017 CLK · INH̅'in yükselen kenarında
  sayar (CLK'ın yükselen kenarı ya da CLK 1 iken INH'in düşen kenarı), RESET 1 iken 0'da kalır; CO 0–4'te 1.
  CD4511: L̅T̅ = 0 → bütün segmentler; değilse B̅L̅ = 0 → karartma; LE = 0 iken mandal girişi izler, 1
  iken tutar; 9'dan büyük kodda karartma. Açılışta 7474'ün Q'su, sayaç ve mandal 0 (veri sayfaları
  açılış durumunu vermez).

**Veri sayfası değerleri** (TA = 25 °C; tipik değer varsa tipik):

| Aile / parça | Kaynak | Değerler |
|---|---|---|
| 74HC00/02/04/08/32/86/74 | TI SCLS181H, SCLS076G, SCLS078H, SCLS081J, SCLS200F, SCLS100F, SCLS094F | V_CC 2–6 V, mutlak en çok 7 V; V_IH 1,5 / 3,15 / 4,2 V, V_IL 0,5 / 1,35 / 1,8 V (2 / 4,5 / 6 V); V_OH 1,998 V (2 V, −20 µA), 4,3 V (4,5 V, −4 mA), 5,8 V (6 V, −5,2 mA); V_OL 0,002 V (2 V, 20 µA), 0,17 V (4,5 V, 4 mA), 0,15 V (6 V, 5,2 mA); I_O en çok ±25 mA |
| 74HC t_pd | aynı | 2 / 4,5 / 6 V: HC00, HC02, HC04 45 / 9 / 8 ns; HC08, HC32 50 / 10 / 8 ns; HC86 40 / 12 / 10 ns; HC74 CLK, PR̅E̅, C̅L̅R̅ → Q 70 / 20 / 15 ns |
| 74LS00/02/04/08/32/86A/74A | TI SDLS025D, SDLS027, SDLS029C, SDLS033, SDLS100, SDLS124, SDLS119 | V_CC 4,75–5,25 V, mutlak en çok 7 V; V_IH 2 V, V_IL 0,8 V; V_OH 3,4 V (V_CC 4,75 V, −0,4 mA); I_OS −20 … −100 mA; V_OL 0,25 V (4 mA), 0,35 V (8 mA); LS04: 0,25 V (8 mA); I_IL −0,4 mA (0,4 V), I_IH 20 µA (2,7 V), I_I 0,1 mA (7 V) |
| 74LS t_PLH / t_PHL | aynı (R_L 2 kΩ, C_L 15 pF) | LS00 9 / 10, LS02 10 / 10, LS04 9 / 10, LS08 8 / 10, LS32 14 / 14 ns; LS86A öbür giriş 0 iken 12 / 10, 1 iken 20 / 13 ns; LS74A 13 / 25 ns |
| 74LS besleme akımı | aynı (5,25 V) | I_CCH / I_CCL: LS00 0,8 / 2,4, LS02 1,6 / 2,8, LS04 1,2 / 3,6, LS08 2,4 / 4,4, LS32 3,1 / 4,9 mA; LS86A 6,1 mA; LS74A 4 mA |
| CD4017B | TI SCHS027C | V_DD 3–18 V, mutlak en çok 20 V; V_IL 1,5 / 3 / 4 V, V_IH 3,5 / 7 / 11 V (5 / 10 / 15 V); I_OH −1 mA (4,6 V) ve −3,2 mA (2,5 V) (5 V), −2,6 mA (9,5 V, 10 V), −6,8 mA (13,5 V, 15 V); I_OL 1 mA (0,4 V, 5 V), 2,6 mA (0,5 V, 10 V), 6,8 mA (1,5 V, 15 V); CLOCK → Q 325 / 135 / 85 ns, → CO 300 / 125 / 80 ns, RESET → çıkış 265 / 115 / 85 ns; CO dağılımı Şekil 2'den |
| CD4511B | TI SCHS072B | V_DD 3–18 V, mutlak en çok 20 V; eşikler CD4017B ile aynı; segment çıkışı V_OH (0 / 5 / 10 / 15 / 20 / 25 mA): 5 V'ta 4,55 / 4,25 / 4,10 / 3,95 / 3,75 / 3,55 V, 10 V'ta 9,55 / 9,25 / 9,15 / 9,05 / 8,90 / 8,75 V, 15 V'ta 14,55 / 14,30 / 14,20 / 14,10 / 13,95 / 13,80 V; en çok 25 mA; I_OL CD4017B ile aynı; veri → çıkış t_PHL 520 / 210 / 150, t_PLH 660 / 260 / 180 ns; B̅L̅ 350 / 175 / 125, 400 / 175 / 150 ns; L̅T̅ 250 / 125 / 85, 150 / 75 / 50 ns; doğruluk tablosu (6 ve 9 kuyruksuz) |
| SC56-11EWA | Kingbright DSAP6671 V.1A | V_F 10 mA'de tipik 1,9 V (en çok 2,3 V); I_F en çok 30 mA; V_R 5 V; bacaklar a 7, b 6, c 4, d 2, e 1, f 9, g 10, DP 5, ortak katot 3 ve 8; eğrinin (s. 3) 15 noktasından N 2,76, R_s 8,8 Ω |
| DIP (N) | TI 4040049/E | bacak aralığı 2,54 mm, sıralar arası 7,62 mm (14 ve 16 bacak) |

**Yaklaştırmalar ve modellenmeyenler:**

- 74HC'nin 2 V'taki çıkış direnci yalnızca −20 µA noktasından (1,998 V, 1 mV'luk basılı değer).
- 74LS'nin 1 çıkışı: V_OH tipiği V_CC = 4,75 V'ta, kısa devre akımı V_CC = 5,25 V'ta verilir ve
  tipiği yoktur: aralığın ortası (−60 mA) alındı.
- 74LS'nin 0 çıkışında 0 A'deki gerilim (0,15 V) iki tipik noktadan uzatma; 74LS04'te yalnız 8 mA
  noktası olduğu için eğim kardeşlerininki (25 Ω).
- CD4017B'nin 10 V ve 15 V'taki kaynak eğrisi tek noktadan (tek doğru); ara beslemelerde tablolar
  arasında ara değer.
- CD4511B'nin LE → çıkış gecikmesi veri sayfasında yok: verinin gecikmesi kullanılır.
- Çıkışın yükselme ve düşme süresi, kurulum ve tutma süreleri (ör. 74HC74 4,5 V'ta t_su 20 ns),
  en büyük saat frekansı, giriş kapasitesi, giriş kenetleme diyotları, CMOS'un durgun akımı (µA),
  sıcaklık etkisi modellenmez. 74LS besleme akımı V_CC–GND arasında bir iletkenlik (5,25 V'taki
  değerden).
- Gösterge: tepe akımı (160 mA, 1/10 görev) modellenmez; 30 mA'i aşan segment yanar (LED gibi).
  Parlaklık 10 mA'e göre normalleştirilir.

**Örnekler** ("Lojik devreler"): VE kapısının doğruluk tablosu (74HC08; 74LS08'e geçince 10 kΩ'luk
aşağı çekmenin girişi ancak 1,67 V'a indirebildiği, boştaki LS girişinin 1 okunduğu), NAND ile DEĞİL
ve VE, yarım toplayıcı (74HC86 + 74HC08), NAND ile SR mandal, D flip-flopla frekans bölücü (555 →
74HC74, osiloskopta f ve f/2), yürüyen ışık (555 + CD4017 + 10 LED), BCD'den 7 segmente (çift yollu
anahtarlar → CD4511 → gösterge; aşağı çekme dirençleri olmadan devre tek tahtaya sığar). Metinlerdeki
sayılar `tests/examples-lojik.test.ts`'te simülasyonda ölçülür.

**Testler:** `tests/lojik.test.ts` (her kapı entegresinin doğruluk tablosu HC ve LS'de, eşikler,
yük altında V_OH / V_OL, kısa devre, boştaki giriş ve uyarısı, beslemesiz ve yanan entegre, yayılma
gecikmesi, 7474'ün kenarı ve PR̅E̅ / C̅L̅R̅'si, frekans bölücü, CD4017'nin sayması, RESET ve INH'i,
CD4511'in 0–15 kodları ve karartması, göstergenin ileri gerilimi ve aşırı akımda yanması); ios-kontrol
"Lojik entegreler" maddeleri (şema, kart, LS'de belirsiz giriş, Tahtada kur, gösterge, telefon).

**Ek (2026-11-06):**

- **Parça notu:** her parçanın isteğe bağlı kısa notu (en çok 24 karakter; `Part.note`, devre dosyasında
  `"note"`, notsuz eski devreler aynen açılır). Şemada adın altında küçük ve soluk; kartta, 3B'de ve
  Tahtada kur'da etiketin yanında ("S4 · D (8)"); kartta Diğer ayarlar → Not. KiCad referansı, PCB
  yazısı ve ağ adları yalnızca etiketi kullanır. Örneklerde: BCD anahtarları D (8), C (4), B (2), A (1);
  yarım toplayıcıda Toplam ve Elde; yürüyen ışıkta Q0 … Q9.
- **Örnek şemaları:** parçaların yazıları (ad, not, değer) birbirine ve başka parçaların gövdesine
  binmez, kablolar yazıların üstünden geçmez (`tests/examples-sema.test.ts`, istisna yok). Bunun için
  yürüyen ışık, frekans bölücü, VE / NAND / yarım toplayıcı / SR mandal, beş Arduino örneği ve
  transistör anahtar düzenlendi (bağlantılar aynı). 7 segment göstergenin adı ve model yazısı sağda:
  ortak katot ucu altta olduğu için alttaki yazının üstünden kablosu geçerdi.
- **BCD → 7 segment şeması:** anahtarlar solda tek sütunda yukarıdan aşağı D, C, B, A (B uçları x = 8'deki
  besleme hattına, A uçları x = 6'daki toprak hattına); segment dirençleri CD4511 ile gösterge arasında
  6 birim arayla tek dikey sırada, değer yazıları altta. Kesişmeler (12) testte gerekçesiyle izinli:
  CD4511'in giriş sırası (B C L̅T̅ B̅L̅ LE D A) anahtarların sırasından farklı, f ve g göstergenin
  çevresinden dolaşır. Tahtada kur yine tek tahtada.

### 555 zamanlaması (motor-555, 2026-11-06)

**Bulgu:** 555'in frekansı motorun adım boyuna bağlıydı. 1 kHz'lik astabilde (frekans bölücünün 555'i)
`advance` parçası 2 µs iken 969,9 Hz, 100 µs iken 996,6 Hz; 555-ses'te 991,0 ve 1029,8 Hz. Uygulama motoru
büyük parçalarla ilerlettiği için frekans bölücüde osiloskop 989 Hz gösteriyordu, metin (küçük adımla
ölçülen) 970 Hz diyordu.

**Önerilen iki yol denendi:** zamanlama kondansatörünün (THR / TRIG düğümüne bağlı durum değişkenleri) LTE
toleransı 50 kata kadar daraltıldı: adım sayısı ve frekans değişmedi. Hata integrasyondan gelmiyordu: 50 µs'lik
en büyük adımda RC eğrisinin integrasyon hatası mikrovolt düzeyinde. Adımı RC'ye göre sınırlamak hatayı adımla
orantılı olarak küçültürdü ama kaynağını gidermezdi (ve %0,5 için adımı çok küçültmek gerekirdi).

**Kök neden:** bir eşik adımın sonunda (olay çözünürlüğü, 10 ns içinde) geçilince motor `switchState`'i çağırıp
adımı yeni durumla aynı başlangıçtan yeniden çözüyordu. LED ya da röle gibi durumu o anki gerilimin sonucu olan
bileşenlerde doğru; ama 555'in flip-flopunda yeni durum (deşarj transistörü, çıkış) böylece geçişten önceki
aralığa da, yani adımın tamamına (en çok 50 µs) uygulanıyordu. Her geçiş yeni yarım periyodu adım kadar erken
başlatıyordu.

**Düzeltme:** `Device.latchesAtEvent` (yalnızca 555): eşik adımın sonunda geçildiyse adım eski durumla kabul
edilir, durum adımdan sonra değişir. Ardından bir kez 2 ns'lik bir oturma adımı atılır (`LATCH_SETTLE_STEP`):
çıkışın ani değişimi orada olur ve ona bağlı eşikler (ör. 7474'ün saat girişi) adımı defalarca bölmeden geçilir;
sonra olağan adım boyuna dönülür. Öbür bileşenlerin (LED, röle, tristör, lojik entegreler) davranışı aynı.

| Ölçüm | Önce | Sonra |
|---|---|---|
| Frekans bölücü, 2 µs / 100 µs parça | 969,9 / 996,6 Hz | 967,9 / 968,2 Hz |
| 555-ses, 2 µs / 100 µs parça | 991,0 / 1029,8 Hz | 989,5 / 989,8 Hz |
| Uygulamadaki osiloskop, frekans bölücü (saat / Q) | 989 / 495 Hz | 968 / 484 Hz |

Metinlerdeki sayılar yeniden ölçüldü: frekans bölücüde saat 970 → 968 Hz, Q 485 → 484 Hz (periyot yine
1,03 ms). 555-astabil (ilk yüksek 0,76 s, sonra 0,48 / 0,49 s), 555-monostabil (5,16 s), 555-ses (≈ 990 Hz) ve
yürüyen ışık (213 ms, 4,69 Hz) gösterilen hassasiyette değişmedi.

**Performans** (`npm run tarama:performans:motor`, simülasyon saniyesi başına; adım sayısı güvenilir ölçü,
süreler makinenin yüküyle dalgalanır: aynı taramada 555'siz örneklerde adım sayısı aynıyken süre iki katına kadar
oynadı):

| Örnek | Adım | Süre (ms / sim. s) |
|---|---|---|
| frekans-bolucu | 42 609 → 43 374 | 541 → 486 |
| 555-ses | 38 782 → 51 808 | 229 → 238 |
| 555-astabil | 20 017 → 20 019 | 56 → 51 |
| 555-monostabil | 20 015 → 20 015 | 49 → 44 |
| yuruyen-isik | 20 095 → 20 110 | 305 → 291 |

555-ses'teki ek adımlar, çıkış değişince hoparlörden geçen akımın hızlı değişiminden: eskiden bu değişim hata
denetimi atlanan (yeni durumla yeniden çözülen) adımın içinde kayboluyordu; şimdi hata denetimiyle çözülüyor.

**Testler:** `tests/timer555.test.ts`: 555-ses ve frekans bölücüde 100 µs'lik parçalarla (uygulamadaki gibi)
ve 2 µs'lik adımla ölçülen frekans %0,5 içinde; `tests/examples-lojik.test.ts`: 968 / 484 Hz; ios-kontrol:
frekans bölücüde uygulamanın osiloskobu 968 / 484 Hz'i %0,5 içinde gösteriyor.

### Teşhis ve metinler (2026-11-09)

**1. Kısa devre teşhisi** (`src/editor/messages.ts`, `tests/messages.test.ts`, ios-kontrol "Teşhis: kısa devre edilen parça").

- **Kısa devre edilen parça:** iki uçlu bir parçanın iki ucu aynı kablo ağındaysa ya da ikisi de topraktaysa (toprak
  sembolleri ve topraklı cihazların COM uçları derlemede tek düğümdür) uyarı: başlık "R1 kısa devre edildi", metin
  "R1 direncinin iki ucu aynı noktaya bağlı: akım R1’i atlayıp kablodan geçer, R1 devrede iş görmez." ve türe göre
  sonuç (LED ışık vermez; ampermetre 0 gösterir; anahtarın konumu bir şey değiştirmez; sigorta koruyamaz) ile
  çözüm. Kartta "R1’i göster" parçayı vurgular ve kartını açar; kablo ağıyla kısa devrede ağın kabloları da
  vurgulanır. Simülasyon durmuşken de görünür (uyarı kartı; tuval rozeti çalışırken).
- Kapsam: direnç, kondansatör, bobin, diyotlar, LED, LDR, NTC, lamba, hoparlör, buzzer, sigorta, motor, anahtar,
  basmalı düğme, ampermetre ve A kipindeki multimetre. Dışarıda kalanlar ve nedeni: kaynakların kendi mesajları var
  (ideal pilde "Direnç içermeyen döngü", iç dirençli pilde ve AC kaynakta çalışırken "Kısa devre"); akım kaynağının
  kısa devresi zararsız; voltmetre ve V / Ω kipindeki multimetre iki ucu aynı noktadayken yalnızca 0 okur (bir
  kablonun iki ucunu ölçmek süreklilik denemesidir); üç ve daha çok uçlu parçalarda iki ucun birleşmesi çoğu
  zaman bilerek yapılır (potansiyometrenin sürgüsü bir uca, 555'in TRIG–THR'si, işlemsel yükseltecin izleyicisi).
- **Toprak tuzağıyla ilişki:** topraklı cihazın (osiloskop, üreteç) COM'u yüzünden kısa devre olan parça yalnızca
  "Toprak tuzağı" mesajında anlatılır (tek mesaj). Topraklı cihaz yokken (iki toprak sembolü arasında bir parça)
  eskiden tuzak mesajı cihaz adı boş çıkıyordu ("  şebeke toprağıyla birleşiyor"); artık tuzak değil, "kısa devre
  edildi" uyarısıdır (`findEarthTrap` en az bir topraklı cihaz ister).
- **Fonksiyon üretecinin çıkışı:** OUT ucu COM ile aynı kablo ağındaysa ya da ikisi de topraktaysa (topraklı
  üretecin OUT'u bir toprak sembolüne bağlıysa) uyarı "FG1 çıkışı kısa devre": gerilim 50 Ω'luk iç dirence düşer,
  devreye sinyal ulaşmaz. Topraksız üretecin OUT'u toprağa bağlıysa kısa devre değildir.
- Karar (kullanıcı, 2026-11-10; gece yalnızca OUT uyarı alıyordu): **TTL çıkışı da OUT gibi uyarı alır.** TTL
  ucu COM ile aynı kablo ağındaysa ya da ikisi de topraktaysa "FG1 TTL çıkışı kısa devre": darbenin 5 V'u 50 Ω'luk
  iç dirence düşer, TTL ucundan darbe alınamaz (`findShortedGenerators` her iki çıkışa bakar; `output: 'ttl'`,
  anahtar `generator-shorted|FG1|ttl`). İkisi birden kısa devreyse iki ayrı uyarı. ios-kontrol "teşhis: … TTL’si
  COM’a kısa devreyken …".
- **Arıza bulmada** bu iki uyarı yok: gizli "kısa devre" arızasını ele verirdi.
- **LED mesajı bağlama göre:** yanan LED'in kartı (ve 4. maddedeki aşırı akım uyarısı) önerisini devreden alır
  (`ledAdvice`): LED'e seri tek bir direnç varsa "R1 ön direnci bu gerilim için küçük: R1’i büyüt …" (düzeltme
  düğmesi "R1’i … Ω yap" eskisi gibi); seri direnç bulunamaz ama devrede kısa devre edilmiş bir direnç varsa
  (önce LED'in uçlarından seri ampermetreler üzerinden ulaşılan ağlarda) "Akımı sınırlaması gereken R1 kısa devre
  edilmiş … kabloyu kaldır"; hiçbiri yoksa eskisi gibi "Seri bir ön direnç ekle". LED'in kendisi kısa devre
  edilmişse yanamaz (akım kablodan geçer); onu "LED1 kısa devre edildi" uyarısı "LED ışık vermez" diye anlatır.
- Örneklerin hiçbirinde yeni uyarı çıkmıyor (toprak tuzağı örneğinde D4 tuzak mesajında kalıyor; birim testi).

**2. Son devreler** (`src/editor/recentCircuits.ts`, `RecentDialog.tsx`, `tests/son-devreler.test.ts`, ios-kontrol
"Son devreler").

- Örnek açmak, Yeni devre, dosyadan ya da bağlantıdan açmak, arıza görevi ve Son devrelerden geri yüklemek kurulu
  devrenin yerine geçer (eskisi gibi onay sorulmaz, bildirimde Geri al). Artık yerine geçmeden önce kurulu devre
  (analiz bölümüyle) bu tarayıcıda `devre-simulatoru:son-devreler` anahtarında en çok 5 kayıtlık listeye yazılır:
  adı (örneğin başlığı, görevin adı ya da "Devrem"), parça sayısı ve zamanı. Gömülü görünümde kayıt yok.
- Açmak: masaüstünde Daha fazla → "Son devreler…" (penceresi) ve Örnekler penceresinin yan listesinin altındaki
  "Son devreler N"; telefonda Daha fazla sayfasındaki "Son devreler" satırı (alt görünüm) ve Örnekler'in ana
  ekranının altındaki satır. Bir kayda basınca devre geri gelir; o sırada kurulu devre de listeye girer.
- Gece kararı: boş devre ve hiç değiştirilmemiş örnek kaydedilmez (örneğin kendisi her zaman Örnekler'de); aynı
  devre (analiz dahil aynı yazım) iki kez girmez, yenisi başa geçer. Değiştirilmemiş dosya, paylaşım bağlantısı ve
  arıza görevi kaydedilir: kullanıcının elinde başka kopyası olmayabilir.

**3. Föy metinleri ve Oto** (`src/i18n/foy.ts`, `src/editor/DeviceCards.tsx`, `tests/foy-cihaz-metinleri.test.ts`,
ios-kontrol "Föy metinleri").

- Cihaz rafı arayüz v3'te kalktı (5. adım): osiloskop, fonksiyon üreteci, DC güç kaynağı ve su haznesi defterin
  kartlarıdır (masaüstünde ve tablette sağdaki Defter, telefonda şemanın altındaki defter; kartın satırına basınca
  açılır). Föy kartlarındaki "cihaz rafında" geçen 12 adım metni (7'si küçük harfle, ilk adımların "Devre kurulu: …
  Oynat’a bas; cihaz rafında …" cümlesinde; 5'i "Cihaz rafında …" diye başlayan adım metni) buna göre yazıldı:
  ilk adımlarda "defterdeki FG1 kartında (masaüstünde sağdaki Defter, telefonda şemanın altı)" ya da "defterde
  PS1’in kartını aç (…)", öbür adımlarda "Defterdeki FG1 kartında …". Ayarın adı kartdakiyle aynı (dalga biçimi
  Kare, frekans, tepe-tepe, 1. çıkış).
- Gece kararı: kullanıcının "(cihaz nerede ve nasıl eklenir)" notu için metinler cihazın nerede durduğunu ve
  ayarına nasıl ulaşılacağını söyler; cihaz ekleme (Parça ekle → Laboratuvar cihazları) yazılmadı, çünkü föy
  devreleri kurulu gelir ve cihazlar zaten devrededir.
- Föy dışında kalan "cihaz rafı" izleri (değiştirilmedi): `Canvas.tsx` (Highlight yorumu), `DeviceCards.tsx` (dosya
  başı yorumu), `InspectTab.tsx` (`RACK_DEVICES` yorumu); `tr.rack.title` ("Cihaz rafı") ve `tr.rack.settingsInRack`
  hiçbir yerde kullanılmıyor (eski metinler).
- **Oto:** osiloskop kartındaki Oto düğmesi "Gelişmiş"in içindeydi; föyün iki yerinde ("her seferinde Oto’ya bas")
  bulunması zordu. Artık kanal ve zaman ayarlarının altında, Gelişmiş'in hemen üstünde, her zaman görünür; yanında
  "Volt/bölme ve zaman/bölmeyi sinyale göre seçer" açıklaması (düğmenin `aria-describedby`'ı; adı yine "Oto",
  föydeki gibi). Telefonda 44 px. Föydeki iki yer "OSC1 kartındaki Oto’ya bas" diye adresi verir. Gelişmiş'te
  konum, B ters, tetik, giriş, şebeke toprağı ve jaklar kaldı.

**4a. LED'in kademeli yanması** (`src/sim/devices/led.ts`, `engine.ts` → `elapseDevices`, `tests/led-yanma.test.ts`,
`tests/examples.test.ts`, ios-kontrol "LED kademeli yanma").

- Eskiden akım 30 mA'i (yeşilde 25 mA) bir adımda bile aşınca LED hemen yanıyordu (5 V, 100 Ω'da 31 mA ile).
  Artık üç kademe, sınırlar veri sayfasından:
  1. **Uyarı:** akım (AC'de periyot tepesi) sürekli sınırı I_F'yi aşınca "LED aşırı akımda" uyarısı (çalışırken
     rozet ve kart): akım, eklem sıcaklığı ve bu güçte varacağı sıcaklık; o sıcaklık sınırı aşmıyorsa "bu akımda
     yanmaz ama ışığı zayıflar ve ömrü kısalır" (veri sayfasının notu: "Excess driving current and / or operating
     temperature higher than recommended conditions may result in severe light degradation or premature
     failure"), aşıyorsa "bu akımda kalırsa eklem sınırı aşar ve LED yanar". Öneri cümlesi bağlama göre (1. madde).
  2. **Uzun süre aşırı akım:** eklemin sıcaklığı T_j = 25 °C + ΔT, dΔT/dt = (R_th JA · P − ΔT) / τ (P = V · I
     LED'in harcadığı güç); T_j veri sayfasındaki en yüksek değeri aşınca LED yanar ("ısınarak yandı").
  3. **Çok yüksek akım:** akım tepe ileri akımını I_FP'yi aşarsa LED hemen yanar ("hemen yandı").
- Değerler (Kingbright 5 mm T-1 3/4; L-53 serisinin ABD adlandırması WP7113, aynı yongalar):

  | Renk | Veri sayfası | I_F | I_FP (1/10 görev, 0,1 ms) | T_j en çok | R_th JA |
  |---|---|---:|---:|---:|---:|
  | Kırmızı | WP7113SRD/D (Super Bright Red, GaAlAs), DSAF2433 V.9A, 08/05/2020 | 30 mA | 155 mA | 115 °C | 580 °C/W |
  | Sarı | WP7113YD (GaAsP/GaP), DSAF2448 V.11B, 01/08/2026 | 30 mA | 140 mA | 110 °C | 560 °C/W |
  | Yeşil | WP7113GD (GaP), DSAE9335 V.12B, 04/02/2019 | 25 mA | 140 mA | 110 °C | 600 °C/W |
  | Mavi | WP7113QBC/D (InGaN), DSAG3481 V.18B, 03/26/2025 | 30 mA | 150 mA | 115 °C | 610 °C/W |

  (Eski L-53SRD-C veri sayfası, DSAA5833 V.5, 2007: 30 mA, 155 mA, 75 mW; aynı.) Ortam 25 °C (sınırların verildiği
  sıcaklık). Ters gerilim sınırı (5 V) değişmedi.
- Sonuç (kırmızı, 5 V, `led-on-direnc`): 100 Ω'da 31 mA, uyarı, eklem ≈ 59 °C'ye çıkar, yanmaz; 47 Ω'da 63 mA,
  ≈ 99 °C, yanmaz; 39 Ω'da 75 mA, ≈ 114 °C, yanmaz; 33 Ω'da 88 mA ≈ 19 s'de, 22 Ω'da 127 mA ≈ 8 s'de ısınarak yanar;
  15 Ω'da 178 mA, hemen. Örneğin metni buna göre yazıldı ("100 Ω'a düşür: … uyarı çıkar, LED ısınır ama yanmaz.
  22 Ω'da … ≈ 8 s'de … ısınarak yanar. 15 Ω'da … hemen yanar."). Örneklerin hiçbiri ilk 1,5 s'de yeni LED uyarısı
  vermiyor (tarandı).
- DC (zamandan bağımsız) devrede motor adım atmaz: süre geçerken bileşenlerin zamanla değişen durumu için
  `Device.elapse(x, dt)` eklendi (yalnızca LED kullanır); ardından `checkLimits` sorulur, LED yandıysa devre yeniden
  çözülür. Zamana bağlı devrede ısınma her kabul edilen adımda (`accept`). İki yolda yanma anı aynı (test).
- Onarılan LED soğuktur (yeni LED); değer değişikliğinde (devre yeniden derlenince) sıcaklık korunur.
- **Varsayım:** ısıl zaman sabiti τ = 10 s, veri sayfalarında yok (gece kararıydı; kullanıcı 2026-11-10: 10 s kalır,
  varsayım olarak işaretli durur). Tek zaman sabiti, gerçek bir 5 mm LED'in
  yongası, bacakları ve kılıfı ayrı hızlarla ısınır; 10 s, aşırı akımda yanmanın saniyeler içinde görünmesi için
  seçildi. Karar (kullanıcı, 2026-11-10; gece kararıydı): sürekli sınırla eklem sınırı arasındaki akımlarda
  (kırmızıda ≈ 30–75 mA) LED şimdiki gibi yalnızca uyarı verir, yanmaz: veri sayfasının ısıl sınırı aşılmıyor; süreye
  bağlı ek bir yanma kuralı (veri sayfasında dayanağı yok) eklenmedi. Gece kararı: kart üzerindeki LED balonu yanma nedenini ayırmıyor
  ("Üzerinden ≈ … geçti; en fazla 30 mA’e dayanır."); ayrıntı hata kartında. 7 segment göstergenin segmentleri ve
  optokuplörün LED'i değişmedi (istek dışı): segment 30 mA'de hemen yanar.

**4b. Ölçü aletinde hesabın kalıntıları 0** (`src/editor/readouts.ts` → `METER_RESOLUTION`, `meterRound`;
`tests/readouts.test.ts`, ios-kontrol "Ölçü aletinin çözünürlüğü").

- Ampermetre boşta uçla ya da akım geçmeyen dalda "0,003 pA", voltmetre "pV" gösteriyordu: gmin ve yuvarlamanın
  kalıntısı (eski eşik 10⁻¹⁵). Ölçü aletinin ekranı otomatik ölçekli, 4 anlamlı basamak ve en ince aralığı µV / µA
  ("Ölçü aleti ekranı"); bu aralıkta son basamak 0,001 µ = 1 nV / 1 nA. Gece kararı: çözünürlük 1 nV / 1 nA; altı
  "0,000 V" / "0,000 A". Kapsam: ölçü aletinin ekranı (şema göstergesi, defter kartı, 3B etiketi ve ekranı aynı
  okumayı kullanır), kartındaki "Anlık", "Devreden çektiği akım" / "Gerilim düşümü" satırları ve iç direnç notu.
  1 nA ve üstü eskisi gibi ("450,0 nA").
- Gece kararı: öbür parçaların kartlarındaki canlı ölçümler (direncin akımı vb.) değişmedi: JFET'in kapı akımı
  (≈ 11 pA, föyün 3. adımının cevabında) gerçek bir değerdir ve kartta görünmeye devam eder; yalnızca ölçü aletinin
  ekranı gerçek bir aletin çözünürlüğüyle sınırlı.

**4c. Akım noktaları 1 µA'in altında neredeyse durur** (`src/editor/useSimulation.ts` → `dotSpeed`,
`tests/readouts.test.ts`, ios-kontrol "Akım noktaları 1 µA'in altında").

- Eskiden en düşük hız 4 piksel/s idi; voltmetrenin içinden geçen µA altı akımda (10 MΩ, 5 V: 0,5 µA) noktalar
  belirgin hareket ediyordu (eski kullanıcı kararı: "voltmetrenin çektiği µA düzeyindeki akım gösterilir"; bu istekle
  değişti). Yeni eğri: 1 µA ve üstünde 1 + (73/3)·log₁₀(I / 1 µA) piksel/s (1 µA ≈ 1, 1 mA ≈ 74 eskisi gibi, 1 A ≈ 147,
  en çok 150); 1 µA'in altında I / 1 µA piksel/s (0,5 µA → 0,5; noktalar 16 piksel arayla, biri ötekinin yerine
  ≈ 30 s'de gelir); 10 nA'in altında hareketsiz. Eğri 1 µA'de süreklidir. 3B'deki noktalar aynı eğrinin onda biri.
- Gece kararı: "neredeyse dursun" için 1 µA'de 1 piksel/s seçildi (16 piksellik aralığı 16 s'de geçer); 1 mA'deki
  hız korunduğu için µA–mA arası biraz yavaşladı (10 µA: 30 → 25, 100 µA: 52 → 50 piksel/s).

**5. Beklenmeyen bağlantı bildiriminin Geri al'ı** (`src/editor/Simulator.tsx` → `warnUnexpectedLink`,
`unexpectedWatch`; `Toast.tsx`; ios-kontrol "Beklenmeyen bağlantı bildirimi").

- Bildirimdeki Geri al genel geri almaydı: bildirim açıkken (5 s) başka bir değişiklik yapılırsa Geri al kablo yerine
  o değişikliği geri alıyordu. Artık bildirim, kablodan sonraki ilk değişiklikte (belge kablonun eklendiği hâlden
  ayrılınca: değer, taşıma, silme, Ctrl+Z…) kapanır ve kablonun yanıp sönmesi durur; Geri al yalnızca belge hâlâ
  kablonun eklendiği hâldeyken çalışır, yani yalnızca o kabloyu kaldırır.
- Gece kararı: "Geri al yalnızca o kabloyu kaldırsın ya da başka değişiklikte bildirim kapansın" seçeneklerinden
  ikincisi (ve onunla birlikte birincisi) uygulandı; kabloyu kimliğiyle silmek, kablo eklenirken bölünen öbür
  kabloları (T bağlantısı) geri getirmezdi. Öbür Geri al'lı bildirimler (silme, örnek / dosya açma) değişmedi
  (istek dışı); onlar da aynı biçimde genel geri almadır.
- `useToast`'un göster işlevi bildirimin kimliğini döndürür; kapat işlevi kimlik verilirse yalnızca o bildirimi kapatır.

**6. Ctrl+O, 4 kat yavaşta ara sıra dosya seçici yok** (ios-kontrol "Arayüz v4", kısayollar maddesi).

- Ölçüm (yerel önizleme, IOS_CPU = 4, maddenin önceki adımları aynen; sayfaya baştan eklenen dinleyicilerle):
  uygulamanın Ctrl+O işleyicisi her koşuda tuştan 1–2 ms sonra `input.click()`'i çağırdı, o anda kullanıcı etkinliği
  vardı (`navigator.userActivation.isActive`), açık pencere yoktu ve odak tuvaldeydi. Koşuların 2 / 5'inde
  Playwright'ın `filechooser` olayı 60 s beklense de hiç gelmedi; gelen koşularda 17–24 ms'de geldi. Yani sorun
  sabit 4 s bekleme değil (olay ya hemen geliyor ya hiç gelmiyor) ve uygulama değil: Playwright dosya seçiciyi
  yakalamayı (CDP `Page.setInterceptFileChooserDialog`) `waitForEvent` çağrılınca açıyor; tuş aynı anda
  gönderildiği için yavaş işlemcide tuş bazen yakalama açılmadan işleniyor, seçici yakalanmadan (başsız tarayıcıda
  hemen kapanarak) açılıyordu. Doğrulama: yakalama tuştan önce açılıp bir gidiş-dönüş beklenince (`page.on(
  'filechooser')` + `page.evaluate`) 6 / 6 koşuda olay 12–15 ms'de geldi.
- Düzeltme betikte: yakalama baştan açılır, bir gidiş-dönüş beklenir; bekleme süresi de (kullanıcının istediği gibi)
  IOS_CPU ile ölçeklenir (4000 × IOS_CPU ms). Uygulamada değişiklik yok. Düzeltilmiş madde 4 kat yavaşta 6 / 6
  koşuda geçti (seçici 10–16 ms'de), normal hızda 2 / 2 (6–7 ms).
