# Durum ve giriş notu (yeni oturum buradan başlasın)

Son güncelleme: 22 Aralık 2026, main `5aa3437` (canlıda).

Bu dosya, depoyu baştan okumadan çalışmaya devam etmek içindir. Ayrıntı gerekince aşağıdaki "Nereye bakılır" tablosundaki dosyanın yalnızca ilgili bölümünü okuyun. `docs/KARARLAR.md` yaklaşık 3.900 satırdır, bütünüyle okumayın; `grep -n "^## \|^### "` ile başlıklarını bulun.

## Proje

- **Ne:** Türkçe, tarayıcıda çalışan eğitsel devre simülatörü. Akdeniz Üniversitesi Fizik Bölümü 2. sınıf Elektronik Laboratuvarı föyünün 9 deneyi için yapıldı.
- **Canlı adres:** https://yigitkasap.github.io/devre-simulatoru/
- **Depo:** `yigitkasap/devre-simulatoru` (herkese açık). Yerel klon: `C:\dev\devre-modeller`.
- **Yığın:** Astro 6, React 19, TypeScript, Tailwind, three.js (3B tezgâh), avr8js (Arduino), vitest.
  - Çözücü kendi MNA motorudur (`src/sim`): yamuk kuralı, uyarlanır adım, Newton.
  - Modeller ngspice ile karşılaştırılmıştır.

## Çalıştırma ve yayın

| İş | Komut |
| --- | --- |
| Geliştirme | `npm run dev` |
| Derleme (astro check dahil) | `npm run build` |
| Birim testleri | `npm test` (yaklaşık 2.230 test, 30 sn) |
| Dokunmatik ve iOS kontrol listesi | `npm run ios-kontrol -- http://localhost:PORT/devre-simulatoru/` |

- `ios-kontrol` yaklaşık 535 maddedir, Edge'i playwright-core ile sürer. playwright-core `C:/dev/claude/thejarrus-site/node_modules` içinden alınır; o klasörü silmeyin. Betikteki varsayılan yol eskiyse `PLAYWRIGHT_CORE=C:/dev/claude/thejarrus-site/node_modules/playwright-core/index.mjs` ile verin.
- **Yayın:** main'e push edilince GitHub Actions (`.github/workflows/deploy.yml`) siteyi Pages'e yükler. `gh run list --branch main` ile izlenir.

## Çalışma kuralları (kullanıcının kararları)

**Git ve yayın**
- İş her zaman ayrı bir dalda yapılır. main'e yalnızca kullanıcı açıkça "main'e al" deyince push edilir; yayın da bununla başlar.
- Force push, `git stash` ve prettier kullanılmaz.
- `deploy.yml` değiştirilmez.
- Durum yazmadan önce `git fetch` ile `origin/main` kontrol edilir; kullanıcı dalları main'e kendisi de alır.

**Kod ve bağımlılıklar**
- Yeni npm bağımlılığı eklemeden önce kullanıcıya sorulur.
- Föyün PDF'i depoya eklenmez.
- Renkler token'lardan gelir.

**Telefon ve iOS**
- Dokunma alanı en az 44 px, giriş yazısı en az 16 px olmalı; sayfa hiç kaymamalı.
- Ayrıntılar `docs/KARARLAR.md` içindeki "Dokunmatik ekran ve iOS Safari" bölümünde.

**Ağır koşular** (tam ios-kontrol, hız ölçümü)
- Bilgisayar prizde olmalı (`Win32_Battery.BatteryStatus` = 2) ve hoi4 çalışmıyor olmalı.
- Aynı anda tek ağır iş koşar.
- Telefon hızı maddesi zaman zaman 30 kare/s sınırının altına düşer; yeniden ölçülür.

## Nereye bakılır

| Konu | Dosya |
| --- | --- |
| Örnekler, gruplar, Akdeniz klasörü | `src/examples/index.ts` |
| Föy deney kartları (amaç, adımlar, sorular) | `src/i18n/foy.ts` |
| Bütün arayüz metinleri | `src/i18n/tr.ts` |
| Şema tuvali, sürükleme, kablo | `src/editor/Canvas.tsx` |
| Kablo düzenleme (parça silme, uç taşıma, birleştirme) | `src/model/wireEdit.ts` |
| Simülasyon motoru | `src/sim/` |
| 3B tezgâh | `src/bench3d/` |
| Tahtada kur | `src/tahta/` |
| Baraj sayfası | `src/baraj/` |
| Arıza bulma görevleri | `src/examples/faultScenarios.ts` |
| Tasarım kararları ve geçmişi | `docs/KARARLAR.md` (yalnızca ilgili başlık) |
| Moodle'a gömme notu (hoca için) | `docs/hoca/moodle-gomme.md` |

## Yardımcı araçlar: `scripts/araclar/`

Bu araçlar oturumların geçici klasörlerinden kurtarıldı. Depoya bağımlılık eklemezler.

- **`ios-bolum.py`:** ios-kontrol'ün yalnızca başlığında verilen sözcükler geçen bölümlerini koşan, dayanıklı bir kopyasını üretir.
  - Üret: `python -I scripts/araclar/ios-bolum.py C:/dev/devre-modeller <çıktı>.mjs "sözcük"`
  - Çıktıyı depo köküne kopyalayıp `node zz.mjs http://localhost:PORT/devre-simulatoru/` ile koşun; bitince silin.
  - `IOS_CPU=4` ile 4 kat yavaş koşar.
- **`bolum-denet.py`:** Seçilen bölümlerin bütün satırları kopyada var mı, denetler.
- **`sunucu.mjs`:** Bağımlılıksız yerel sunucu.
  - Kullanım: `npm run build` sonrası `SITE_DIR=../../dist node scripts/araclar/sunucu.mjs 4367`. `SITE_DIR`, betiğin klasörüne göre çözülür. Siteyi `/devre-simulatoru/` altında sunar, çevrimdışı çalışır.
  - Sınıfta yedek olarak da kullanıldı.
- **`cevrimdisi.mjs`:** İnterneti keserek sitenin çevrimdışı açıldığını denetler.
- **`cek.mjs`:** Sunum turunun (`?tur=sunum`) her adımının ekran görüntüsünü alır.
- **`tanitim-videosu.mjs`:** Canlı sitede tanıtım videosu kaydeder (CDP kareleri, sonra ffmpeg ile 30 fps H.264). jarrus.ai'nin c81 gönderisi için yazıldı.

## Son durum (30 Kasım 2026)

**Canlı olan son işler**
- `prova-kontrol` (5aa3437, 22 Aralık 2026): Gömülü "Kur ve kontrol et" modu (`/embed/?kur=<örnek>`), Elektronik Lab sınav provası sayfası için.
  - `src/model/devreKarsilastir.ts`: kurulan devreyi örnekle düğüm yapısıyla karşılaştırır; ters kutuplu eleman, eksik/yanlış değerli eleman, yanlış düğüm, osiloskop CH1/CH2 ucu ve toprak klipsi için Türkçe ileti. `degerler=0` değerleri denetlemez.
  - Sonuç üst pencereye yalnız `https://yigitkasap.github.io` kökenine gönderilir; komutlar (`kontrol-et`, `temizle`) yalnız bu kökenden kabul edilir.
  - `tema=elektronik`: gömülü görünümde Elektronik Lab teması; Alegreya Sans yerelden (OFL), dış istek yok. Kayıtlı tema ayarına dokunmaz.
  - Parametresiz kullanım değişmedi. Testler: 2420 geçti (17 prova devresi × 4 durum dahil); ios-kontrol 528/528. Gerçek iPhone'da denenmedi (kullanıcı kararıyla atlandı).
- `foy-disi` (d3e0956): Akdeniz klasöründe yalnızca föydeki 19 devre ve 4 arıza görevi var.
  - Föyde olmayan 6 örnek ana listede "Diyot ve transistör devreleri" grubunda.
  - Baraj projesi ana listenin sonunda.
- `kablo-duzen` (249852f): Tıklanan kablo parçası silinir. Kablonun ucu sürüklenip bir bacağa, başka bir kablonun ucuna ya da ortasına bağlanır. Ucu ucuna değen kablolar birleşir. Her işlem tek adımda geri alınır.
- `sunum-turu` ve `tablo-birim` de main'de.

**Dalda bekleyen (main'e alınmadı)**
- `telefon-menu-osiloskop` (7 Aralık): telefonda devrenin adının yanına menü oku eklendi; ada dokununca açılan devre sayfası (yeni, aç, indir, şemayı indir, paylaş, görev, karta aktar) artık fark ediliyor. ios-kontrol'e bir madde eklendi.
  - Föy denetimi: Deney 8'de osiloskop var (2. adım) ve örnekte şemada da 3B'de de zaten duruyor. Deney 9'da föy osiloskop istemiyor (yalnızca sinyal jeneratörü ve LED); eklenmedi.

**Açık konular**
- Kablo düzenleme gerçek bir iPhone'da denenmedi.
- Kablo birleşince kablo kimliği değişir; analizde o kabloya bağlı iz kaybolabilir. Bu durum denenmedi.
- Tam ios-kontrol'de baraj klavye maddeleri ara sıra zamanlama yüzünden kalıyor (su %95 yerine %96).
- Sunum (19 Kasım) geçti, kod dondurma bitti.
  - Çevrimdışı yedekler `C:\dev\devre-sunum` (911718d) ve `C:\dev\devre-sunum-eski` (be97340); bu klasörlere dokunulmaz.

**Fikir listesi:** Sırada ne eklenebileceğine dair araştırma raporu depoda değil, kullanıcının bilgisayarında: `~/reports/Devre simülatörü için yeni özellikler.md`. Föy PDF'i de aynı klasörde.

## 20 Aralık 2026: lisans değişikliği (lisans-agpl dalı)
- Kod MIT → GNU AGPL-3.0 (LICENSE, package.json "AGPL-3.0-or-later"); kod dışı kendi içerik CC BY-SA 4.0 (LICENSE-icerik.md). README, README.en ve NOTICE güncellendi. Önceden MIT ile alınmış kopyalar MIT kalır.
- Kullanıcı kararı: değiştirip dağıtan ya da sitede çalıştıran kaynağı açmak zorunda olsun. Kullanıcı "main e al" dedi, 20 Aralık 2026da main e alındı.
