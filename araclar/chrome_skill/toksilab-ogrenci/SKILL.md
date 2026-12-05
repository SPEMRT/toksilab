---
name: toksilab-ogrenci
description: MY ToksiLab toksikoloji laboratuvarı simülatörünü (spemrt.github.io/toksilab) bir öğrenci gibi kullanmak, dersleri ve Kendini Dene görevlerini tarayıcıda yapmak, takılınan yerleri raporlamak. Kullanıcı "ToksiLab'ı dene", "dersi yap", "Kendini Dene'yi öğrenci gibi yap", "simülasyonu kullan" dediğinde kullan.
---

# ToksiLab'ı öğrenci gibi kullanma

Site: https://spemrt.github.io/toksilab/ (Türkçe). Toksikoloji laboratuvarı eğitim simülatörü.
Amacın: bir öğrenci gibi dersleri ve görevleri yapmak, sonra **nerede zorlandığını** raporlamak.
Siteyi düzeltmeye çalışma, kod okuyup kestirme yol arama: öğrencinin gördüğünü gör, yaptığını yap.

## 1. Genel kurallar (her sayfada)

1. **Her işlemden sonra ekran görüntüsü al.** 3B sahne değişir; eski görüntüye göre tıklama.
2. **3B nesnelere yalnız fareyle tıklanır.** Klavyeyle seçilmez. Tıklamadan önce fareyi nesnenin üstüne getir
   (hover) ve **alttaki ipucu yazısını** (`#tip` etiketi; ör. "MeOH şişesi: pipetle 3 mL çekmek için tıkla")
   oku. Yazı istediğin nesneyi söylemiyorsa tıklama; fareyi biraz kaydırıp yeniden dene.
3. **Ekran düzeni kayar.** Alttaki şerit/panel büyüyünce 3B nesnelerin ekrandaki yeri değişir. Bir paneli
   açıp kapattıktan sonra koordinatları yeniden ölç.
4. **Tıklama kısa ve sabit olmalı.** Fareyi basılıyken 10 pikselden fazla oynatırsan kamera döner, tıklama
   sayılmaz. Sürükleme yalnız kamerayı çevirmek içindir.
5. **Hareket bitmeden yeni işlem yapma.** Pipet, kafa, raf, kartuş hareket ederken 1–2 sn bekle, sonra
   görüntü al.
6. **Sayfanın yazılarını oku:** maskotun (Toksi, Molli, Pipo, Vivi) balonu ve ders panelindeki görev metni
   bir sonraki işi söyler. Kırmızı "⛔ Dur!" ya da uyarı çıkarsa nedenini rapora yaz.
7. Tarayıcı penceresini büyük tut (en az 1366×768). Sayfayı yakınlaştırma/uzaklaştırma.

## 2. Dersler (rehberli)

- Ana sayfa → **Eğitimler** → kategori → konu kartı → **Başla**. Ya da doğrudan cihaz sayfası
  (ör. `santrifuj_pilot.html`, `pipet_pilot.html`, `terazi_pilot.html`, `spe_pilot.html`, `ph_pilot.html`).
- Cihaz sayfası bölüm listesiyle açılır; sıradaki bölümü seç ya da "Kaldığın yerden devam et".
- **Sarı halka** tıklanacak yeri gösterir (yanıp söner). Halkanın **ortasına** tıkla. Halka bir düğmeyi
  ya da açılan kutudaki +/− tuşunu da gösterebilir.
- Adım doğru yapılınca açıklama çıkar; oku, sonra panelde **Devam**'a bas.
- Yanlış yaptıysan: **↶ Geri al** son işlemi geri alır (Ctrl+Z da çalışır). Adımda işlem kalmayınca
  düğme "‹ Geri" olur ve önceki ekrana döner.
- Halkanın göstermediği, karar gerektiren adımlar var (ör. pH şeridini kutudaki doğru renk sütunuyla
  eşleştirmek). Orada ekrana bakıp kendin karar ver.
- Soru adımlarında (kalibrasyon) hesabı kendin yap; formül kutusunda sarı "● BU FORMÜL" işareti olur.

## 3. Kendini Dene (ipucusuz görev)

- Bir cihazın bütün dersleri bitince açılır. Şu an yalnız **tam protokol zincirleri** görünür:
  TL-01 (santrifüj → pipet iç standart → SPE) ve TL-02 (terazi → pipet → santrifüj).
- Ana sayfa → **Kendini Dene** kartı → "🔗 Tam protokol" → **Makaleyi oku ve başla**.
- **Makaleyi dikkatle oku.** Fosforlu kalemle işaretli cümleler yapacağın işi söyler (rpm, süre, sıcaklık,
  hacim, kartuş türü, pH aralığı). Değerleri not al; görevde ipucu yok, maskot yardım etmez.
- Görevde sahnenin sağ üstünde "Makaleyi göster" vardır (SPE); unuttuğunda aç.
- Adım bitince **✅ Bu adımı bitir** → onay → geçiş ekranı → **Sıradaki ›**. Son adımdan sonra birleşik
  rapor çıkar: uygulama puanı, sonuç doğruluğu, örneklerin yolculuğu. Raporu oku ve özetle.
- Tuzaklar bilerek konmuştur: eski/bayat reaktif, benzer etiketler, açık kapı, yanlış birim, seviye bozuk
  terazi, 15 psi'de bırakılmış basınç. Her şeyi başlamadan kontrol et.

## 4. Cihaza özel bilgiler

### Santrifüj
- Tüpleri rotorda **karşılıklı/dengeli** yerleştir (3 tüp → 120° aralık). Kapakları sık (gevşek kapak sızar).
- Hız, süre, sıcaklık: cihazda SELECT ile hız → süre → sıcaklık. Soğuk santrifüj gerekiyorsa önce
  **FAST TEMP** (ön soğutma), kapak kapalıyken.
- MTBE gibi uçucu çözücülü tüpte önce **gaz al**, sonra kapağı yeniden sık.
- TL-02'de santrifüjden önce her tüpü **vortekse** götür (tüpe tıkla → vortekse tıkla), kapak kapalıyken.

### Pipet
- Görev pipet **standda** başlar. Eller boşken tüpe tıklamak **kapağı açar/kapatır**; pipet eldeyken
  tüpe tıklamak pipeti o tüpe götürür. Kapaklar kapalı başlar.
- Hacmi ayarla (pipet penceresinde µL), uç tak, çek, hedefe bırak, ucu **uç atığına** at.
- **Her örneğe yeni uç.** Uçsuz sıvıya girme. Çökeltiye değme. Organik çözücüde (ACN, MTBE) ters pipetleme.
- Doğru pipeti seç: P200 ≤ 200 µL, P1000 ≤ 1000 µL.

### Terazi
- Kapılar kapalıyken: seviye (su terazisi; ayakları çevir) → iç kalibrasyon → birim **mg** →
  **alüminyum** kayık kefeye → kapı kapat → KARARLI → **Dara**.
- Temiz spatula al → standart şişesini aç → madde al → kapıyı aç, kayığa ekle (az az) → spatula kirli kaba →
  kapı kapat → KARARLI → **Kaydet** → kayığı **doğru etiketli balon jojeye** boşalt.
- Her madde için yeni kayık ve temiz spatula. Tolerans ±0,10 mg.

### SPE (en zor sayfa)
- **Kafa (manifold başlığı) inip kalkması için iki tuşa 0,9 sn içinde basılmalı.** Klavyede **A ve L
  tuşlarına birlikte** bas (iki ekran düğmesine ayrı ayrı tıklamak yetişmez).
- **Basınç:** ADJ kaydırıcısına tıklama (değer atlar). Ön paneldeki regülatör düğmesine tıkla, açılan
  kutudaki **− / +** tuşlarıyla ayarla. **1 psi'den başla**, akışı **0,6–1,3 mL/dk**'ya getirene kadar
  birer birer artır. Görev başında ADJ 15 psi'de bırakılmış olabilir: önce düşür.
  Yaklaşık akış: 2 psi → MeOH 1,0 · su 0,6 · örnek 0,5 mL/dk; 3 psi → MeOH 1,9 · su 1,1 · örnek 1,0 mL/dk.
- **MAX** yalnız kurutmada (20 psi). Mod seçicide ADJ solda, MAX sağda; ortaya tıklama işe yaramaz.
- **Hız:** sıvı akarken simülasyon hızını **1×** tut (üstteki hız düğmeleri). Boş kartuştan gaz geçerken
  kartta "kuruyor" yazar; 1 dakikayı geçerse adım bölünmüş sayılır.
- **Kartuş takma:** kartuş kutusundan al (HLB/MCX doğru türü seç) → raf önde, kafa yukarıdayken **yalnız
  ön sıradaki** yeşil halkalı deliklere takılır. Halka görünmüyorsa "Rafı öne çek" düğmesine bas.
- **Pipet (P5000):** pipet al → uç tak → şişeye tıkla (her zaman 3 mL çeker) → kartuşa tıkla (sığan kadarı
  verilir) → artanı **kendi şişesine/tüpüne** geri bırak. **Her yeni çözeltide ve her örnekte yeni uç**
  (kullanıcının yöntemi: her pipet kullanımında yeni uç). Aynı uçla başka örneğe girmek kritik hatadır.
- **pH (TL-01-S, TL-04-S):** "🧪 pH ölç" → şerit al → örnek tüpüne tıkla (daldırma ~2 sn) → karşılaştırma
  panelinde doğru yüz (0–7 / 7–14) ve renk sütununu seç → Kaydet → şeridi **at**. Asit ekledikten sonra
  tüpü **vortekse** götür (boş elle tüpe tıkla → vortekse tıkla), **sonra** pH'ı yeniden ölç; hedefteyse yükle.
- **Elüsyon tüpleri:** sağdaki "Temiz tüpler" rafından tüpü al → toplama rafına ya da kolondaki kartuşa
  tıkla. Elüsyondan önce rafı **toplama rafına** geçir ("Toplama rafına geç"), tüpler yerinde mi bak.
- Adımlar: (pH ayarı) → şartlandırma → yükleme → yıkama → kurutma → elüsyon. Üstteki adım çubuğu
  nerede olduğunu gösterir, doğru/yanlış söylemez.
- Bu sayfa yavaştır; her tıklamadan sonra görüntü al ve bekle.

## 5. Takılırsan

- Aynı işlemi 3 kez deneyip olmuyorsa: dur, ekran görüntüsünü ve ne denediğini rapora yaz, mümkünse
  ↶ Geri al ile geri dön ya da sıradaki adıma geç. Saatlerce aynı yerde dönme.
- Sayfayı yenileme (ilerleme kaybolabilir) — yalnız sayfa donduysa.
- Ayarlar, kod, konsol, localStorage ile oynama; öğrencinin yapamayacağı hiçbir şeyi yapma.

## 6. Rapor (iş bitince kullanıcıya)

Kısa ve Türkçe yaz:
1. **Ne yapıldı:** hangi ders/görev, tamamlandı mı, puan/sonuç.
2. **Takıldığım yerler:** adım adı → ne oldu → kaç deneme → nasıl çözüldü (ya da çözülmedi).
3. **Anlaşılmayan yazılar / yanıltıcı ekranlar:** öğrenciyi şaşırtabilecek yerler.
4. **Olası hatalar (bug):** beklenmeyen davranış, donma, yanlış uyarı; ekran görüntüsüyle.
5. **Öneriler:** öğrenci için neyi kolaylaştırırdın.
