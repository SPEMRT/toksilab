# MY ToksiLab: çalışma notları

Toksikoloji laboratuvarı eğitim simülatörü. Derleme yok: düz HTML/JS, GitHub Pages'te
`main` dalından yayınlanır (https://spemrt.github.io/toksilab/). Arayüz ve metinler Türkçe.

## Önemli dosyalar
- `index.html`: ana sayfa ve eğitim kataloğu
- `lab_giris.html`: 3B laboratuvar; `?mod=tani` = "Laboratuvarı Tanı" turu
- `*_pilot.html`: cihaz simülatörleri (terazi, pipet, vorteks, santrifüj, ultra, su, SPE, gaz, HS-GC-MS…)
- `cihaz_ders.js`: 8 cihazın ve pH şeridinin rehberli dersleri (terazi, pipet, vorteks, santrifüj, ultra, su, gaz tüp odası, SPE, pH).
  Her adımda `halka` öğrenciye sarı halkayla nereye tıklayacağını gösterir.
- `anamenu.js`, `egitim_cubugu.js`: sayfalar arası ortak menü ve eğitim çubuğu
- `maskot.js`: rehber maskotları (Uzm. MY fotoğraflı rehber kartlarının yerine). Her sayfanın `<head>`inde
  yüklenir; sayfa adına göre karakter seçer (`SAYFA`): Toksi (damla, lider; varsayılan: ana sayfa, lab turu,
  SPE, su, ultra, vorteks, santrifüj, gaz tüp odası), Vivi (HS viali: hsgcms_pilot, egitim), Pipo (pipet ucu:
  pipet_pilot), Molli (molekül: kalibrasyon, terazi, örnek hazırlama, pH şeridi). Eski `img#av`/`.mentor img` ve "UZM. MY"
  etiketlerini kendisi değiştirir; `#say`/`#sayT` yazısına göre sevinir/düşünür. Derslerde `MASKOT.kart(durum, metin)`
  (durum: bekle, dogru, yanlis, bak); `cihaz_ders.js` ve `hs_ders.js` paneline `ruh(a)` ile eklenir.
  Ana sayfada "ToksiLab ekibi" kartı. Uzm. MY videoları, lab turundaki personel kartı ve eğitim belgesindeki
  "Eğitici · Uzm. MY" imzası bilinçli olarak değişmedi.
- `index.html` üst menüde "Hakkında" paneli (`panelAc('hakkinda')`, adresle `#hakkinda`): kullanıcının kendi yazdığı
  "MY ToksiLab’ın çıkış hikâyesi" ve imzası (Uzman Biyolog Murat Yayla, Toksikoloji Laboratuvarı Analisti). Metni
  kullanıcı onaylamadan değiştirme.
- HS-GC-MS derslerinde (`hs_ders.js`) animasyonlar (kolon, inlet) sahnede solda, yanında bilgi paneli `#anYan`
  ("Ne görüyorsun?" = adımın `animNot`u; dar ekranda altta); ders panelinde artık "İzlerken şunlara bakın" yok.
  `gctani` kolon adımında (`deney:1`) Vivi ile sıcaklık deneyi: SOP izle → sabit 60 °C → sabit 120 °C → SOP'a dön;
  açıklamalar `colAnim`ın `W._ca.rt()` hesapladığı alıkonma süreleriyle yazılır. Amaç: uçucu/kaynama noktası düşük
  maddelerde fırın düşük sıcaklıkta başlatılır. Testte adıma gitmek için `window.__hsDers` (git, bul, tamam).
- HS ve GC-MS dersleri tek ders: `?ders=hsgc` "HS-GC-MS sistemi", 8 bölüm (numunenin yolculuğu sırasıyla):
  sistani (hstani + gctani adımları çalışma anında birleşir), hsyukle, hstus, gctus, pctani, pcsekans, hsbaslat,
  hsgctest (her dersin ilk sorusu). Eski `?ders=hs` / `?ders=gc` buraya açılır; hstani+gctani bitmişse sistani ✓.
  Veri analizi (`?ders=da`) ve metot geliştirme (`?mod=metot`) ayrı.
- Serbest kullanım kaldırıldı (kullanıcı isteği; yerine **Kendini Dene**). Arayüzde "Serbest kullanım" yazmaz. Cihaz
  sayfalarında eski `?serbest=1`/`?gorev=free` adresi Kendini Dene listesini açar (kilitliyse kilit mesajı). Sayfaların içindeki
  eski serbest kullanım kodu (sessiz kayıt, rapor) yerinde duruyor; santrifüjde Kendini Dene görevi o düzeni kullanıyor
  (`SERB`, `kontrolEk`). HS-GC-MS `hs_serbest.js`: parametresiz ya da `?serbest=` ile açılınca `?ders=hsgc` listesine gider;
  yalnız başka sayfaların görünüm bağlantıları (`hsgcms_pilot.html#prep`) eski sekmeli düzende açılır. SOP ekranı (16 adım)
  yalnızca "Kanda etanol" modülü aktifken (localStorage `toksilab_egitim_v1`.aktif) ya da `?gorev=`/`?mod=`/`?egitim=`/`?sop=` ile.
  `araclar/model_cikar.js` sayfaları `?serbest=1` ile açıyor: artık ders listesi açılır; modeli yeniden çıkarırken sahneyi kontrol et.
- **Kendini Dene** (`kendini_dene.js` ekranlar + `kendini_dene_veri.js` veri): bir cihazın bütün dersleri bitince açılır.
  Kurgusal makale ("ToksiLab Training Papers", yazarlar ToksiLab ekibi, her makalede iki dilde kurgusallık notu; gerçek
  dergi/yayıncı logosu kullanılmaz), fosforlu kalemle işaretli adım tezgâhta ipucusuz uygulanır, ✅ Değerlendir ile rapor:
  📄 makaleye uyum (rotor, hız, süre, sıcaklık) ve 🎓 laboratuvar uygulama bilgisi iki ayrı puan; hatalarda "dersi tekrarla"
  kısayolu; sonuç görüntüsü. Kritik hata (dengesizlik, gevşek kapak/gazı alınmamış tüp sızıntısı, rotor, hız sınırı) varsa
  görev "tamamlandı" sayılmaz. Cihaz kritik hatada gerçekteki gibi tepki verir (durur, Err, sızıntı) ama maskot ipucu vermez.
  Akış: cihaz sayfasında sol menüde sarı **📝 Kendini Dene** düğmesi (dersler bitmeden 🔒 + "3/5"; görevi olmayan cihazda
  "Yakında") ve bölüm listesinin altında kart → makale listesi (`KD.liste`) → makale paneli (`KD.makale`, referans tasarım,
  Türkçe/İngilizce) → "Görevi başlat" = `<cihaz>_pilot.html?kd=TL-01` → rapor (`KD.rapor`: Tekrar dene, Sonraki makale,
  Makale listesi, Yazdır). Son ders bitince tebrik penceresi bir kez (`KD.tebrik`; kaçırılırsa sonraki girişte). Ana sayfada
  Eğitimler ile Adli Vakalar arasında kart → cihaz seçimi (`KD.cihazlar`, adresle `index.html#kendini`): kilitli cihaz derse
  götürür, görevi olmayan "Yakında". İlerleme: localStorage `toksilab_kendini_dene_v1` (en iyi puan, tamamlandı, tebrik).
  Makaleler (`KD_VERI.makaleler`) santrifüj, pipet, terazi ve SPE'de ORTAK (TL-04 yalnız SPE); görev `makale:'TL-01'` ile bağlanır, yöntem parçasındaki
  `hl:'santrifuj'|'pipet'|'terazi'` o cihazın görevinde vurgulanan cümledir (aynı makale, farklı adım). Santrifüj görevleri: TL-01
  atık su (15 mL tüp, 3.500 rpm, kovalı), TL-02 plazma protein çöktürme (13.000 rpm, mikrotüp rotoru, 3 tüp 120°), TL-03
  MTBE ile LLE (3.000 rpm, kovalı, gaz alma + kapağı yeniden sıkma); hız makalelerde **rpm** (kullanıcı kararı). Pipet
  görevleri: TL-01-P iç standart 50 µL (P200, ters, her tüpe yeni uç, çökeltiye değme), TL-02-P 200 µL plazma (P200, aynı
  etiketli tüpe) + 600 µL ACN (P1000, ters), TL-03-P 500 µL plazma (P1000) + 100 µL NaOH (P200, ileri) + 2 × 1000 µL MTBE
  (P1000, ters); sıra denetlenir, köprü (santrifüje geçiş) yok. Yeni görev = `kendini_dene_veri.js`'e veri; yeni cihaz için
  o cihaz sayfasına `window.KD_CIHAZ` = {kur, degerlenir, degerlendir, tup, kapakSik, kapakGevset, durum, kosuSay,
  bekleMetni?} değerlendiricisi gerekir (santrifüj ve pipetteki örneklere bak); cihaz kaydına `makaleOlcut`, `dersOlcut`,
  `gorevMetni` yazılır.
- Pipet Kendini Dene (`pipet_pilot.html`, `kdKur`…): tek kaynak/hedef yerine **raf** (`S.kap`: numune, hedef, reaktif
  şişesi; 3B `kdSahne`/`kdCiz`, Kontroller'de kap düğmeleri `#kdRaf`). Pipet bir kabın üstüne gelince rolü uca göre:
  uç boşsa ya da sıvı o kaptan çekildiyse `src`, başka kaptan sıvı varsa `dst`; `S.src` görevde kabı gösteren sayılmayan
  erişimci (geri al kopyasına girmez). Kapaklar kapalı başlar (tıkla ya da paneldeki düğme). Aktarımlar `S.akt` (geri
  alınabilir), hatalar `KDL.hata` (kalır): uçsuz sıvıya girme ve aralık dışı hacim (kritik), yanlış tüpe aktarma ve
  örnekler arası aynı uç (kritik), reaktifte aynı uç (küçük), çökeltiye değme, uç atığın dışına (küçük), teknik bayrakları
  (durak, hızlı bırakma, kaynakta dibe kadar daldırma, piston uç sıvıdayken bırakma). Aktarım, boşaltılan sıvı için uç
  tüpten çıkarken, piston bırakılırken ya da pipet başka yere giderken kaydedilir (`kdAktar`; aynı çekimin parçaları
  birleşir). Tüpler beyaz **tüp rafında** (etiketler rafın önünde), şişeler yanında; sıvı yüzeyi çizgisi görünür. Görev
  pipet **standda** başlar; eller boşken (pipet standda ya da tezgâhta) tüpe tıklamak kapağı açar/kapatır, pipet eldeyken
  pipeti o kaba götürür. Kullanıcı kararıyla pipeti tezgâha bırakma **kaldırıldı** (düğme yok; boş yere sürüklenen pipet
  olduğu yerde kalır; `kdTezgah`/`kdAl` ve tezgah hataları kodda duruyor ama çağrılmıyor). Kullanıcı kararları: pipeti havada yatırma
  değerlendirilmez, reaktifte uç değiştirmeme küçük hata, uç atık dışına küçük hata, Kendini Dene'de uçucu çözücü
  **damlamaz** (öğrenci heyecan yapmasın; derslerdeki DCM damlaması duruyor). Görevde terazi göstergesi gizli.
  Son düzenlemeler: raf alçak (gövde 1,4 birim; tüp yuvaları y ≈ 1,41), şişeler sağda 3,6 birim aralıklı, raf soldan
  (`kdKur` içindeki `xs`), uç atığı görevde biraz sağda (`kdSahne`); pipet penceresinde ayarlı hacmin yanında "µL" birimi
  (pipet modeli, `dtxt`). Bir kabın üstüne bırakılınca `kdYakin`/`kdBirak` en yakın kabı ve daldırmayı seçer.
- Terazi Kendini Dene (`terazi_pilot.html`, `kdKur`… "KENDİNİ DENE" bölümü; görev kimliği `S.task='kd'`, görev listesinde gizli):
  görevler TL-02-T (zorluk 1: MDMB 1,00 mg; tuzak: kefede eski kayık, sağ kapı açık), TL-03-T (2: AMI HCl 1,13 mg + NOR HCl
  1,14 mg; seviye bozuk, birim g, benzer etiketler), TL-01-T (3: BE, METH, MDMA 1,00 mg; seviye, kalibrasyon yok, g, iki kapı
  açık, tuzak kokain 1 mg/mL ampulü). Yalnız tartım: tartıp balon jojeye aktarmak (çizgisine tamamlama yok). Makalelerde
  vurgulanan cümle yeni "Kimyasallar ve standart çözeltiler" alt bölümünde (`on:[{sub,method}]`, `hl:'terazi'`). Tezgâh:
  standart şişeleri (eller boşken tıklama kapağı açar/kapatır, spatula eldeyken madde alır), etiketli balon jojeler (`kdBalon`),
  kullanılmış spatula kabı (`item('kir')`); kirli spatula temiz kaba konursa kap kirlenir (`S.kd.kavanoz`). Görevde spatula
  az ekler (bol 0,25–0,55 mg, az 0,02–0,08 mg). Kaydet kapı açıkken/kararsızken bekler, kapı kapanıp değer oturunca kaydeder
  ama hata sayılır. Kritik: dara yok, kayıksız döküm, aynı kayıkta iki madde, kirli spatulayla başka standart, yanlış balon,
  ±0,10 mg dışı (kullanıcı kararı: dersteki tolerans, tek kademe), madde aktarılmadı. Küçük: eski kayık, plastik kayık
  (kullanıcı kararı), seviye, kalibrasyon, birim, kapı açık, kararsız kayıt, şişe açık, ampule spatula. Rapor `ekHtml`:
  laboratuvar defteri tablosu (kaydedilen mg, sapma, balon, gerçek stok derişimi; TL-03'te serbest baz) ve bilgi kutuları.
  Tezgâh yerleşimi (kullanıcı isteği, `K.kdSahne`): terazinin SOLUNDA arkada temiz ve kullanılmış spatula kapları, önde
  alüminyum ve plastik kayık yığınları (aralıklı); SAĞINDA önde standart şişeleri (etiket öne dönük, `ON`/`YAY`), arkada
  balon jojeler (adı önündeki büyük etikette). Tezgâh etiketleri dik ve büyük. Görevde kamera daha geniş (`camGoal`, `KDG`).
  Terazinin ayaklarının önüne nesne konmaz: tıklama alanı ayağı örterse ayak çevrilemez (eski yerleşimde sağ ayak çalışmıyordu).
- SPE Kendini Dene (`spe_pilot.html`, "KENDİNİ DENE" bölümü `kdKur`, `kdAnaliz`, `kdDegerlendir`): kullanıcı kararıyla iki aşama.
  Aşama 1: TL-01-S (HLB, atık su; makale TL-01'e eklenen 2.3 SPE alt bölümü, `son:[{sub,method}]` ana bölümün arkasında
  gösterilir; bölüm "pH kâğıdıyla kontrol, gerekirse %4 fosforik asitle 6–7" cümlesiyle başlar). Örnekler bazik: CUM pH 9, CMT pH 8,
  PAZ pH 9 (`asitEtki: 2` → gerçek pH = başlangıç − 2 × asit mL, tam sayı, en az 2). `hedef.asit: {liq:'h3po4', porsiyon:0.5, ph:[6,7]}`:
  pipetle tüpe her tıklama 0,5 mL (sınır yok). Denetimler: `phKontrol` (son asit eklemesinden sonra, yüklemeden önce ölçüldü mü),
  `phHedef` (yüklemedeki gerçek pH 6–7; < 6 fazla asit, > 7 eksik), `phDogru` (±1), `serit`; hepsi küçük. Yükleme hacmi = örneğin
  tamamı (10 mL + eklenen asit; pipet hep 3 mL çektiği için, kullanıcı kararı). Raporda pH tablosu (ilk okunan, eklenen asit, son
  okunan, yüklemedeki gerçek pH). HLB bilgi kutusu ve HLB–MCX tablosunda örnek pH'ı "nötre yakın (6–7), gerekirse ayarlanır".
  Kullanıcı kararları (gerçekçilik): **%2 formik asit** de örneğin pH'ını düşürür (fosforik asidin yarısı kadar etki: etkin asit =
  H₃PO₄ + formik/2; TL-01'de tıklama başına 0,5 mL, TL-04'te 1 mL), makaledeki reaktif olmadığı için küçük hata `yanlisAsit`
  (makale). TL-01 tezgâhında **0,1 M NaOH** (`naoh`, şişe amo3 ile aynı yerde; ikisi hiçbir görevde birlikte yok): fazla asit
  verilince pH'ı geri yükseltir (0,5 mL → ~+1, pH 2–12), küçük hata `bazDuzeltme` (ders); yüklemedeki pH 6–7 ise `phHedef` geçer.
  Öteki reaktifler örneğe eklenirse eskisi gibi kritik `yanlisReaktif`, pH değişmez. pH ölçümü eşleştirmesi örneğe eklenen
  toplamla (`kdEkTop`, kayıtta `ek`): son ekleme (asit, formik, NaOH) sonrası ölçülmemişse `phKontrol` hatası. Raporda pH tablosunun
  "Eklenenler" sütunu (H₃PO₄ + formik + NaOH) ve "(NaOH ile düzeltildi)" notu. Aşama 2: TL-04-S (MCX, idrarda opioidler; TL-04 makalesi yalnız SPE'de): VAKA/BLANK/QC 2 mL (pH 5); asit örnek
  tüpüne pipetle eklenir (`kdTupeEkle`, tüp başına makaledeki 1 mL'den fazlası verilemez; başka reaktif = yanlış reaktif, kritik);
  gerçek pH `kdPhGercek` (asit 0 → 5, ~0,5 → 3, ≥ 1 → 2); elüsyon 2 × 1,5 mL (`hedef.elu.porsiyon`: bir seferde en fazla 1,5 mL);
  `amo3` 3 gün önce hazırlanmış amonyaklı metanol (tuzak, küçük hata); denetimler: asit, pH kontrolü (asitten sonra, yüklemeden
  önce), pH okuma (±1), pH hedefteyken yükleme, şerit atıldı mı, bazik elüsyon (kritik), taze. Raporda pH tablosu, MCX ve BLANK/QC
  bilgi kutuları. "🧪 pH ölç" penceresi (`phKur`, `phCiz`; her SPE görevinde açılır, iki görevde de değerlendirilir): kutudan şerit al →
  tüpe/şişeye daldır (~2 sn) → karşılaştır (ortak panel) → kaydet (geri bildirim yok) → at; okumalar `S.kdPh.kayit`; atılmadan
  yeni şerit alınırsa eskisi tezgâhta kalır; pH dersi bitmediyse Molli notu. Kullanıcı isteğiyle: listede yalnız örnek tüpleri;
  şerit alınınca pencere küçülür (`.kucuk`) ve kamera örnek tüplerine yaklaşır (`phKamera`), elde 3B şerit (`phSerit3D`)
  görünür; tezgâhta örnek tüpüne tıklamak şeridi o tüpe daldırır ve şerit tüpe iner (elde pipet yokken; ya da elde boş pipet ve
  yeni şerit varken: önceden asitten sonra pipet eldeyken tıklama şeridi daldırmıyordu, pH "değişmiyor" görünüyordu; pipette sıvı
  varsa tıklama tüpe eklemedir); atınca kamera geri döner. Okumada asit miktarı daldırma anındaki değerdir. Pencere kapatılınca
  (`phKapat`: ✕ `#phX` ya da 🧪 düğmesi) daldırma sürüyorsa kapanmaz; kullanılmamış şerit kutuya döner, kullanılmış şerit tezgâhta
  kalır (`tezgah`, küçük hata); el boşalır, kamera genel görünüme döner. Ortak pH dosyası `ph_serit.js` (`PHS`: SKALA, YUZ,
  karşılaştırma paneli `kur`/`ciz`, kimlikler `#cmpT-on`, `#cmpC-<pH>`, `#cmpKaydet`); pH dersi (`ph_pilot.html`) de bunu
  kullanır. Raporda başka sayfadaki derse kısayol: `KD_VERI.dersSayfa` (pH dersleri → ph_pilot.html).
  Elüsyon tüpleri (kullanıcı isteği, görevde): toplama rafındaki tüpler kendiliğinden gelmez; tezgâhta cihazın sağında
  "Temiz tüpler" rafı (`ETR`, etiketli 3 tüp; eski sağ panel düğmeleri kalktı): tüpe tıkla (elde `{type:'etup', j}`) → toplama
  rafında bir deliğe (`collHoleAt`) ya da kolon rafındaki kartuşa tıkla → `kdTupYerlestir` (`S.kdTup[delik] = örnek no`; kafa
  yukarıdayken); toplama rafındaki boş tüpe boş elle tıklanınca tüp ele döner (`kdTezgahTik`). `kdTupKoy(k, j)` testler için duruyor.
  **Vorteks** (kullanıcı isteği, gerçekçilik; `VTX`, temiz tüp rafının arkasında): asit/formik asit/NaOH eklenince örnek karışmamış
  olur (`q.kdKar = false`); boş elle örnek tüpüne tıkla (elde `{type:'ntup'}`), vortekse tıkla → ~2 sn karışır, tüp standına döner
  (`kdVorteks`, `S.kdVtx`). Karışmamış örnekte pH şeridi üstteki kısmı okur: gerçekten 2 birim düşük (NaOH son eklendiyse yüksek);
  `phDogru` şeridin gösterdiğine göre. Denetim `vorteks` (makale, küçük; TL-01-S ve TL-04-S): eklemeden sonra vortekslenmeden
  yükleme ya da yüklemeden önceki son ölçümü vortekslenmeden yapma. Makalelere "vortekslendikten sonra pH yeniden kontrol" eklendi.
  **✋ Yerleşim** (kullanıcı isteği; yalnız Kendini Dene'de, derslerde yok çünkü halka sabit yerleri gösterir): üst çubukta `#btnYer`;
  açıkken malzemeler fareyle sürüklenir (`LAY`, `layKur`, `layAc`; kamera dönmez, tıklamalar iş yapmaz, üstte "Varsayılana dön /
  Bitti" bandı). Taşınanlar: kartuş kutuları, bekleme standı, şişeler, numune standı, uç kutusu, pipet standı, uç atığı (pipet
  istasyonu `PIPG` artık üç alt grup `PIP_PARCA`), temiz tüp rafı, vorteks. Cihaz ve raflar taşınmaz. Sınır `LAY_SINIR` (arka sınır
  z −1,3: cihazın arkasına gidilmez), engeller `LAY_ENGEL` (cihaz, önündeki raf çıkış yolu, rafların park yerleri); çakışırsa en yakın
  boş yere oturur. MLZ çerçeve/yazıları nesneyle kayar; pipet parçaları ayrılınca ortak "Pipet ve uçlar" çerçevesi gizlenir.
  Kayıt: localStorage `toksilab_spe_yerlesim_v1` {kimlik: [x, z]}; puanı etkilemez. Test: `node tests/yerlesim.js`.
  **Görev ekranı yerleşimi** (kullanıcının tasarım teslimi `design_handoff_spe_kendini_dene`; yalnız Kendini Dene, `kdArayuz`, gövde
  sınıfı `kdSpe`): üst barın altında adım çubuğu `#kdAdim` (görev verisinde `adimCubugu`: TL-01-S pH ayarı · Şartlandırma · Yükleme ·
  Yıkama · Kurutma · Elüsyon; TL-04-S ilk adım Asitlendirme; `kdAsama` öğrencinin yaptıklarından o anki aşamayı çıkarır, geri gitmez,
  doğru/yanlış söylemez, tıklanmaz); sağ panel tam boy 340 px: en üstte 🧪 pH ölç, altında varsayılan kapalı "Kontrol paneli"
  (`#kpBas`/`#kpGovde`: önce Cihaz, sonra Kartuş bölümü; mevcut düğmeler aynen taşındı), en altta sabit görev parçası (`#sbEk`: Bu
  adımı bitir, zincir şeridi); "Makaleyi göster" sahnenin sağ üstünde (`#kdMakS`, kutu `#kdMakK`: makalenin `hl:'spe'` bölümü
  numaralı cümleler + "Makalenin tamamı ›" eski makale paneli). Kaldırılanlar: 🧰 Tezgâh çipleri, kamera düğmeleri, "Numune
  tüpleri · 3 mL çek" bölümü, Yeni deneme; onay mesajları (`toast(msg, true)` görevde gösterilmez, engel mesajları kalır). Alt
  kartlarda ayrıca "Örnek tüpü x mL · Kartuş y / 3 mL"; akış ve kuruma bilgisi duruyor (üst göstergeler gizli).
  Tüpler kartuştan bağımsız görünür (etiketli). Tüp yoksa toplama rafındaki akış rafa gider (`e.kayip`), başka örneğin tüpüyse
  `e.yanlisTup`; ikisi de "toplama" kritik hatası. Kartuş şeritlerinde kurutma süresi ve ortalama basınç ("kuruyor 04:30 · 19,8 psi"). Kullanıcı kararları: makale protokolü aynen (ders protokolü farklı:
  1×3 mL, 15 dk; görev makaleye göre), 3 örnek / 3 kartuş. Görevde: HLB ve MCX kutuları (`CB2`, `takeCart(tip)`), kartuş etiketi
  örnek adı + tür, görev şişeleri ve çeldiriciler (`SRC` içinde `kd:1`, `MLZ` `kd`; görev dışında yerleri `mlzYer` ile gizli),
  görevde dispenser yok: çözeltiler de örnekler gibi P5000 ile hep 3 mL çekilir (kullanıcı kararı), kartuşa boş yer kadar verilir
  (taşma yok), artan şişesine/tüpüne geri bırakılır; bir adımda makaledeki toplamdan fazlası verilemez (kullanıcı kararı `kdSinir`:
  örnekten önce şartlandırma, sonra yıkama, toplama rafındayken elüsyon hedefi); alttaki kartuş şeridinde "bu adımda MeOH 6 mL"
  (`kdSonGrup`); aynı çözücüde aynı uç, farklı çözücüye geçerken uç değiştirmemek küçük hata (`kdUc`, kullanıcı kararı), aynı
  uçla başka örneğe girmek örnek karışması (kritik). Görevde uç, içinde sıvı varken de uyarısız atılır (kullanıcı kararı;
  örnekte uçta kalan kaybolur, eksik yükleme raporda görünür; derslerde uyarı sürer). Pipet ucundaki sıvı her yerde belirgin
  (koyu ton, ucun önünde çizilir). Görevde üst çubuktaki göstergeler (basınç, gaz, saat, atık) ve "Kartuşun içi"
  düğmesi gizli (kullanıcı kararı; derslerde duruyor), marka satırı yalnız "SPE". ADJ 15 psi tuzağı (kartuş geçirgenliği `C=0.5`: 15 psi'de yükleme ≈ 3,5 mL/dk,
  5 psi'de ≈ 1,4). PROTO denetimi ve `log()` görevde kapalı; her ekleme `c.kdEk` (sıvı, hacim, taşan, raf, akan hacim/süre,
  atığa/toplamaya), kurutma `c.kdKuru[ekleme no]`. Gruplama: ardışık aynı sıvı bir adım; araya > 1 dk kurutma ya da raf değişimi
  girerse yeni adım. Örnekten öncekiler şartlandırma, son grup elüsyon, aradakiler yıkama. Rapor: kartuş başına SPE akış özeti,
  bilgi kutusu, HLB–MCX tablosu, toplama tüpleri görüntüsü.
- **Zincir (tam protokol) Kendini Dene** (`kendini_dene.js` "ZİNCİR" bölümü, veri `KD_VERI.zincirler`): bir makalenin cihaz
  adımları sırayla, aynı örneklerle. İlk zincir TL-01: santrifüj (TL-01) → pipet, iç standart (TL-01-P) → SPE (TL-01-S); örnekler
  CUM, CMT, PAZ (kullanıcı kararıyla tek cihazlı TL-01 santrifüj ve TL-01-P görevleri de bu üç örneğe indirildi; ÇAR ve PER yok).
  **Tek cihaz görevleri gizli** (kullanıcı kararı, `KD_VERI.tekGizli: true`; veri ve kod duruyor): Kendini Dene yalnız TL-01 tam
  protokolü; cihaz seçimi ekranında yalnız zincir kartları; cihaz sayfasındaki Kendini Dene düğmesi/kartı zincir paneline gider
  (zinciri olmayan cihaz "Yakında"); eski `?kd=TL-02` adresleri listeye (zincir paneline) gider; tek görev `&tek=1` ile açılır
  (testler). Açılış (tekGizli): zincirdeki cihazların bütün dersleri bitince; tebrik zincir başına bir kez (`tebrik['z:TL-01']`).
  tekGizli false olursa eski kural: zincirdeki tek cihaz görevlerinin hepsi en az bir kez "tamamlandı". Giriş: Kendini Dene cihaz seçimi ekranının altında
  "🔗 Tam protokol" kartı → zincir paneli (`KD.zincir`: kilitliyse eksik görevler; "Makaleyi oku ve başla", "Devam et: adım n",
  "Baştan başla") → makale (bütün zincir adımlarının cümleleri işaretli) → "Zinciri başlat". Adım adresi
  `<sayfa>?kd=<görev>&zincir=TL-01` (`cihaz_ders.js` `ZQ`): yalnız sıradaki adım açılır (değilse zincir paneli); panelde yol
  haritası (`KD.zincirSerit`), düğme "✅ Bu adımı bitir" → onay → `KD.zincirAdimBitti` (puan gösterilmez, geçiş ekranı: "Daha sonra
  devam et" / "Sıradaki ›"); son adımdan sonra birleşik rapor (`KD.zincirRapor`): yol haritası, 🛠 Uygulama puanı (bütün adımların
  📄+🎓 toplamı), 🎯 Sonuç doğruluğu (güvenilir örnek sayısı), "Örneklerin yolculuğu" tablosu, adım adım değerlendirme (hatalar +
  "dersi tekrarla"). Kullanıcı kararları: kritik hatada zincir durmaz (örnek bozulur, sonda görülür), adımlar arasında geri bildirim
  yok, biten adım kaydedilir (yarıda bırakılan adım baştan başlar), geri al yalnız adımın içinde, ilk sürüm "stoklar hazır" (terazi
  ve sayısal "analiz sonucu" ikinci aşamada). Zincir defteri: localStorage `toksilab_zincir_v1` {z:{'TL-01':{adim, t0, adimlar, ornek:
  {CUM:{ml, olay:[{a: adım no, d:'uyari'|'gecersiz', m}], …}}, bitti}}, en:{…}}. Örnek taşıma: sayfa `KD_CIHAZ.zincirCikti()` ile
  örneklerin çıkış hâlini verir (alanlar + olaylar), sonraki sayfa görevi `KD.zincirGorev` ile alır (`g.zincir.ornek`). Örnek sonucu:
  bir ✗ olay → ❌ Geçersiz, bir ⚠ olay → ⚠ Şüpheli, yoksa ✅ Güvenilir; takibi olmayan adım tabloda "izlenmedi". Santrifüj çıktısı
  (`kdZincirCikti`): sızıntı (~1 mL kayıp), ayrım (ok/mid/bad/yok → bulanık süpernatan), 4 °C'de tutulmama (kokain bozunması).
  Pipet (`pipet_pilot.html` `kdZincirCikti`): girişte tüp hacmi defterden, bulanık örnek `atiksuB` (koyu), ayrım yok/kötüyse çökelti
  yok; çıkışta her örneğe eklenen iç standart (`is` µL: yoksa ❌, ±%10 dışıysa ⚠ "derişim %x yüksek/düşük çıkar"), örnekler
  arası karışma (❌), aynı uçla başka örneğe girme ve kirletilmiş IS şişesi (⚠), çökeltiye değme (⚠, `tikanma`). SPE (`spe_pilot.html`
  `kdZincirCikti`): girişte hacim defterden (yükleme hacmi beklentisi de buna göre), `tikanma` olan örnek kartuşa ilk yüklenince
  geçirgenlik ×0,45 (akış yarıya iner); çıkışta yanlış kartuşa yükleme/karışma, yanlış kartuş türü, yüklenmedi/elüe edilmedi,
  güçlü yıkama, elüat rafa/atığa/yanlış tüpe (❌), elüsyon çözücüsü farklı, kurutmasız elüsyon, yüklenmeyen örnek, hızlı yükleme
  (> 2 mL/dk), yüklemede pH hedef dışı (⚠). TL-01 zincirinde artık "izlenmedi" kalmadı. Test: `node tests/zincir.js` (santrifüjde
  CMT sızar, pipette PAZ'a iç standart eklenmez, SPE gerçek yapılır: CUM güvenilir, CMT şüpheli, PAZ geçersiz; ~10 dk). SPE test
  yardımcıları ortak dosyada: `tests/spe_yardim.js`; pipet ve terazi yardımcıları `tests/yardim.js`.
  **TL-02 zinciri şimdilik gizli** (kullanıcı isteği; makale kalibrasyon/hesap adımlarıyla genişletilecek, taslak konuşuldu, onay bekliyor):
  veride `gizli:true`, `kendini_dene.js` `zListe()` gizli zincirleri listelemez; localStorage `toksilab_gizliGoster='1'` gösterir
  (`tests/zincir.js` bunu koyar). Terazinin zinciri kalmadığı için terazi sayfasında Kendini Dene "Yakında".
  **TL-02 zinciri** ("Plazmada sentetik kannabinoid"): Terazi TL-02-T (stok tartımı) → Pipet TL-02-P (plazma + ACN) → Santrifüj TL-02
  (vorteks + santrifüj); örnekler HASTA, QCL, QCH (ekranda `ornekAd`: QC-L, QC-H; `zOad`), adım açıklamaları adımın `is` alanında.
  Terazi `kdZincirCikti`: balon jojedeki gerçek madde hedeften ≤ %2 sapar sorun yok, %2–10 ⚠ ("sonuçlar ~%x düşük/yüksek çıkar":
  stok derişikse sonuçlar düşük), > %10 ❌; dara yok, yanlış balon, aynı kayıkta iki madde, aktarılmamış ❌; olay bütün örneklere yazılır
  (`stok` alanı). Pipet çıktısı genel: hedef tüplerdeki her bileşen (`bilesen.etki`: 'ters' iç standart taşıyan → sonuç hacimle ters,
  'dogru' örneğin kendisi), eksik ❌, ±%10 dışı ⚠; `ml` = tüpteki toplam sıvı (santrifüjde tüp kütlesi/denge buna göre). Santrifüjde
  **vorteks** (`hedef.vorteks`, yalnız TL-02; rafın sağında `K.vtx`): tüpe tıkla → vortekse tıkla (~1,6 sn, `S.vtx`, `t.kar`);
  kapağı açıkken vortekslenirse sıçrar (`vtxSiz`); TL-02 santrifüj görevine `vorteks` denetimi (makale, küçük); zincirde
  vortekssiz tüp ⚠ "proteinler tam çökmedi". Sızıntı kaybı tüp hacminin %10'u; 4 °C notu `hedef.sicakNot`. Kilit (tekGizli): terazi,
  pipet ve santrifüj dersleri. Not (kullanıcıya söylendi): terazi görevi ±0,10 mg'ı doğru sayar, zincirde ise %2 üstü ⚠.
- Terazi dersi (`ter10` vb.), Chrome'daki Claude'un öğrenci testi bulgularıyla (Aralık 2026): ter10 artık 22 adım (sonda kefe boşken **→0← Sıfırla**, ikinci test isteği): birim mg (Ayarlar →
  mg), şişe kapağını aç (boş elle şişeye tıkla: `S.viKapali`, derste kapalı başlar), temiz spatula, ekleme, **Az adımı ekrandaki
  kararlı değerle geçer** (kapı kapalı, `stable()`, 9,900–10,100; gizli "gerçek kütle" panelde gösterilmez), kullanılmış spatula
  **kirli spatula kabına** (`item:kir`, `S.kirN`), şişeyi kapat, Kaydet, balon jojeye aktar (stok derişimi kaydedilen kütleyle),
  boş kayığı **atık** kutusuna (`item:atik`, `S.atikN`; aktarımdan sonra boş kayık elde kalır, `S.heldKul`), kapıyı kapat.
  Kontrollü hatalar (yalnız derste; hata adımı geçirmez, halka **↶ Geri al**'ı gösterir): plastik kayık kefede değeri kaydırır,
  KARARLI gelmez (`statikVar`, `S.stat`; yalnız w10 görevi, Kendini Dene etkilenmez); kapı açıkken Kaydet kırmızı kayıt
  (`S.res.acik`); kullanılmış spatula temiz kaba → kap kırmızı (`S.temizKirli`). Eğik terazi hatası derste yok (ter10 düz başlar).
  **Azalan ipucu** (`cihaz_ders.js`, adımda `azIpucu:1`; ter10 Kayıt/Aktarım/Toparlama): halka başta yok, `IPUCU_GECIKME_SN` (15) sn
  işlem yapılmazsa, `IPUCU_YANLIS` (2) yanlış tıklamada ya da "💡 İpucu göster" ile çıkar. Seviye adımı: ipucu ve tek ayak halkası
  2 çevirmeden sonra (`S.levTik`), önce iki ayakta halka; kural ("kabarcık yüksek tarafa kaçar") önceki adımda anlatılır.
  **Sıra sende** (her cihazın son dersi; santrifüj `sensira`, terazi `tersira`, pipet `pipsira`): adımda
  `sira:{adim:[{ad,ipucu,ok(s),halka}],kritik:[{id,m,ders,kotu,kosul(s)}],kucuk:[...],bitti?(s)}`. Panelde yalnız hedef +
  ARAÇLAR + 💡 İpucu (1. basış yazı, 2. basış sarı halka); geçerli alt hedef = `ok`'u yanlış olan ilki, bu yüzden `ok`'lar birikimli
  yazılır (`||s.f.started`). Kritik hata "Dur!" + ↶ Geri al; neden kendiliğinden söylenmez, "💡 Neden durdum?" düğmesi (`#dNeden`, kullanıcı isteği) kritiğin
  `kotu` metnini gösterir ve ipucu sayılır (`SR.neden`, `SR.ipucu`); küçük hatalar karnede. Karne: ⭐⭐⭐ ipucusuz ve
  hatasız, ⭐⭐ ipucu, ⭐ hata; en iyi yıldız `toksilab_ders_v1`'de. Arada Devam yok, iş bitince karne açılır. Terazi `ws` görevi
  (5,00 mg, `gizli`): seviye bozuk {x:2,y:0} başlar (x+y çift olmalı, yoksa kabarcık ortalanamaz). Robot sira adımında araç
  düğmelerine basmaz; halka yoksa 💡 İpucu'na basar.
  Ayrıca: fare nesnenin üstüne gelince adı yazar (`adTipAt`, `#adTip`; derste/görevde sensör fareyle açılmaz, `window.__izin`
  varken), parça tanımada sensör/kapı tıklanınca kapı açılır ve yakın ekran kutusu görünür, "−0,000" yazılmaz (`fmt`), seviye
  bozukken KARARLI işareti soluk, alüminyum kayık açık gri, plastik kayık mavi saydam, toz sarımsı, Az = 0,10–0,20 mg, Fazlayı al 0,05–0,10 mg (kullanıcı kararı; kabul aralığı 0,20 mg genişliğinde, vuruş aralığın üstünden atlamaz), tıklama toleransı 10 piksel. Terazi Kendini Dene "Yakında": TL-02 zinciri `gizli:true` (kullanıcı isteği).
  Dolu kayık kefeden alınınca ekranın −(kayık) göstermesi doğru: dara sonrası +madde varken kayık+madde kalkar (ikinci test
  raporu −(kayık+madde) bekliyordu; değiştirilmedi). İkinci test (Aralık 2026) düzeltmeleri: plastik kayık statik kayması 0,05 mg/sn,
  en çok 0,5 mg (kullanıcı kararı), kayık koyu mavi; ekran değeri saniyede 4 kez güncellenir (`dIc`/`dGos`, `tick`): 3B ekran, yakın
  ekran ve ders paneli aynı sayıyı gösterir; kapı açıkken Kaydet yakın ekranda kırmızı "KAYIT ⚠" (`#dKay`); tanıma dersinin
  malzemeler adımında kirli spatula kabı ve atık kutusu da (`INFO.kir/atik`, `AD`, `ADI`). Ortak: açıklaması olmayan adımda kart
  boş kalır (`aciklama`; "undefined" yazmaz); adımda `geriTam(s)` varsa tek Geri al kontrollü hatanın bütün izlerini geri alır
  (plastik kayık: elden ve kefeden); azalan ipucunda halka çıkınca panel yeniden çizilir, maskot "Sarı halka…" der; adım
  değişince `#tupTip`, `#adTip`, `#kpop` kapanır.
- Pipet dersi (`pipdcm` vb.), öğrenci testi bulguları (skill `toksilab-pipet-duzeltme`, 5 parça; Aralık 2026). **Parça 1 (hatalar):**
  DCM'de "uçta 55 µL / −53 %" hatasının nedeni hacim kutusuydu: adım geçince açık kalıyor, − / + izin sormuyordu; hızlı tıklamaların
  fazlası hacmi 100'den 55'e indiriyordu. Şimdi − / + `tekrarDugme` (her basış sayılır, basılı tutunca hızlanır, tekrar aralık sınırında
  durur; sınırı zorlamak yalnız tek basışla), derste yalnız hacim adımında (`izin('ring')`); adım geçince/değişince kutu kapanır
  (`cihaz_ders.js` `git`/`tamam` → sayfanın `window.__adimDegisti`). DCM damlaması: sayaç yalnız uç havadayken ve açıklama kartı
  okunmuyorken işler (`window.__dersOkuma`); ön ıslatılmamış uç 3 sn, ön ıslatılmış uç `DAMLAMA_GECIKME_SN` (8) sn sonra damlar.
  PİSTON paneli elde pipet yokken (`S.loc==='rest'`) `—` ve soluk (`#loupe.bos`). Sonuç ±2 % dışındaysa adım `kotu(s)`: panel turuncu
  (`.ask.kotu`), maskot nedeni söyler (`S.res.neden`), "↺ Aktarımı yeniden yap" (`kotuGeri`: geri al yığınıyla uç takıldıktan sonraki
  adıma döner; ortak motor). Ters pipetajda hedefte 1. durak adımı ucu çıkarınca geçer (2. durağa basılırsa uyarı + halka ↶ Geri al);
  ileri pipetajda "ucu çıkarın" adımı açıklama kartı gösterir. Derste hedef tüp hacmi `S.dst`'ye uyar (geri alınca tüp de döner).
  **Parça 2 (metin ve quiz):** pipet seçimi açıklaması bölüme göre (`aktarim` `o.secim`); tanıtımda 5 pipet (P10, P20, P200, P1000,
  P5000; standdaki P100 Parça 5'te kalkacak); P10 bölümünde daldırma 1–2 mm (`o.derin`) ve uç notu "MeOH/EtOH da uçucu" (`o.ucNot`).
  Terazi **mg** gösterir (`LIQ.ro`: su 0,998, kan 1,06, ara stok 0,79, DCM 1,33; `window.__mg`); sonuç kartında "133,0 mg ÷ 1,33 mg/µL =
  100,0 µL" ve kabul sınırı; doğru işlem **tam** hacmi verir (kullanıcı kararı: rastgele sapma kaldırıldı;
  eskiden sapma sonradan eklendiği için terazi piston bırakılınca kendiliğinden atlıyordu); terazi aktarımdan sonra değişmez; sonuçtaki hacim terazinin gösterdiği yuvarlanmış mg'dan hesaplanır (`evaluate`). Bitirmede yeni adım: standa asmadan önce hacim
  en üst değere (`MX`; kanda zaten 200 µL → yalnız açıklama). Quizler: kan "uçla birlikte tıbbi atığa", P10 sorusunda P20 seçeneği,
  piptani 3. soru "Sıvı çekmeden önce pistona nerede basılır?", seçenekler benzer uzunlukta (doğru yanıt en uzun seçenek değil).
  **Parça 3 (kontrollü hatalar):** hata adımı geçirmez, panel turuncu (ortak motorda `kH`: hata metninde "↶ Geri al" varsa), maskot
  "sık yapılan hata… Geri al ile düzelt" der, halka ↶ Geri al'ı gösterir (`GERIH`). C1 yanlış pipet (pipsu, `o.secimHata`; hacim kutusu
  kırmızı, `#vpN` "Sınırda takıldı"), C2 kaynakta havada bırakma (`t.hava`), C3 hedefte piston uç sıvıdayken bırakma (`t.geri`), C4
  terste yalnız 1. durakla daldırma, C5/C7 sıvıda pistona basma → kabarcık (`S.kab`, 3B `K.kabM` + köpük `K.kopuk`; ters 2. durak
  hedefte de), C6 ön ıslatmada pistonu uç dışarıdayken bırakma. Havada durak adımlarında `geriTam` kabarcığı ve daldırmayı birlikte
  geri alır. Bitirmeye kaynak tüp kapağını kapatma adımı (`srckapak`, `S.srcKapali`; kapalı tüpe girilmez). pipstok ve pipdcm'de
  azalan ipucu (`azIpucu`); `tests/dersler.js` gerekirse "💡 İpucu göster"e basar. Ön ıslatılmamış DCM ucu 1 sn'de damlar.
  Kullanıcı kararları: pipet derslerinde sonuç kartı yok (`sonucKarti` kapalı; sonuç ders panelinde), uç yakın görünüm sağ altta
  (sağ üstte piston paneli; boyu genişliğe göre, uç atığını örtmez), çeker ocak gösterilmez ve metinlerde geçmez, terazi ve
  piston panelindeki TARTI yalnız hedef tüpteki sıvıyı gösterir (`tartiV`). DCM uçtan saniyede bir damlar; hedefin üstündeyse
  damla tüpe düşer ve terazi artar. Derste damlama aktarımı durdurur (`dur` alanı + `damlaDur`, "Aktarımı yeniden yap").
  **Parça 4 (görünüş):** ortak sıvı dolgusu `dolguYap`/`siviDolgu` (uç, kaynak, hedef tüp; LatheGeometry, seviye ~0,7 sn'de yumuşak
  değişir, üstte menisküs halkası, uçta koyu kontur); belirgin renkler `ucRenk` (su mavi, ara stok lila, DCM sarımsı, kan kendi rengi).
  Hedef mikrotüpün gri tutucusu alçaltıldı (eskiden konik dibi ve sıvıyı örtüyordu; seviye `dstH`). Sağ üstte "🔍 Uç yakın görünüm"
  (`yakinCiz`, ikinci kamera, scissor; uç takılı pipet elde iken). DCM/ara stokta kaynağa geri verince ucun yanında "Ön ıslatma n/2"
  (`#onIs`, 2,6 sn). Fare 3B nesnenin üstüne gelince adı (`#adTip`, `adMetin`; derste de). DCM bölümünde çeker ocak (`K.ocak`, yalnız
  `T().liq==='dcm'`). Derste pipet seçilmeden uç kutusu bölümün pipetinin renginde (`tipKutuPip`). Hazır duruş uç kutusunun hemen
  üstünde (y 7,6). Tanıma dersi: pipet tezgâhın önünde dik ve uçsuz (`pose` parts), uç konisi tanınınca (`S.seen.sleeve`, `partsUc`) uç
  takılı görünür; kamera standı da görür; PİSTON paneli solda soluk görünür; hacim halkasına tıklayınca hacim kutusu açılır (parts'ta
  adım geçince kapanmaz). Stand düzeni (üst üste binme) Parça 5'te (dönen stand).
  **Parça 5 (dönen stand, öğrenci seçimi):** stand 5 yuvalı (`SLOTS` P10, P20, P200, P1000, P5000; P100 kalktı), 72° (`SA`), yarıçap
  4,2; pipetler yüzü dışa dönük, parmak dayanağı yanda; önde duran yuva (`S.standOn`, geri al kopyasında) 0,8 öne çıkar. Standın önünde
  ◀ ▶ okları (`stand:sol`, `stand:sag`), boş elle tabana tıklamak da çevirir (`standDon`); pipet eldeyken tabana tıklamak pipeti asar.
  Pipet alınınca yuvası öne gelir. Derste halka istenen pipet önde değilse önce oku gösterir (`window.__standHalka(P)`). Ara stok ve DCM
  bölümlerinde (`aktarim` `serbest:true`) görev yalnız hacmi söyler, pipeti öğrenci seçer; yanlış seçim C1 (aralığın altında kalan hacim
  için "en az … µL" mesajı); uç kutusu seçime kadar nötr gri (`SECIM_SERBEST`, cevabı vermesin).
  **Sıra sende** (`pipsira`, 6. bölüm; sayfada gizli görev `sira`: 500 µL tam kan, P1000, ters): stand önünde P200 başlar
  (`kur`: `standOn=2`), pipet seçimi ve teknik öğrencide; 15 alt hedef (pipet seç → hacim 500 → uç → havada 2. durak → daldır →
  bırak → çıkar → hedefte duvar → 1. durak → çıkar → bırak → uç atığa → kan tüpü kapağı → hacim 1000 → standa as). Kritik:
  kaynakta kabarcık (`S.kab` src), uç hava çekti (`tip.hava`), hedefte 2. durak (`S.kab` dst), piston uç sıvıdayken bırakıldı
  (`tip.geri`), sonuç ±2 % dışında (`res.ok` yanlış; karnede `res.neden`; yeni uçla aktarım baştan yapılınca da düzelir). Küçük
  (sayfa `S.ev` izleri, yalnız `sira` görevinde): `yanlisPip` (önce yanlış pipet alındı), `ucAyar` (hacim uç takılıyken
  değişti), `ucDisari` (uç atık dışına). Kendini Dene kilidine eklendi (`KD_VERI` pipet `dersler`).
  Kullanıcı isteğiyle tüp düzeltilebilir (sayfada `SIRA()`): hedef tüp birikimli (yeni çekiş tüpü sıfırlamaz, `S.ev.ekleme`), boş uçla
  havada basıp hedef sıvıda bırakınca hedeften çekilir (`t.hedeften`, `S.ev.geriCek`; sonuç hemen yeniden hesaplanır); sonuç tüpteki
  toplam ±2 % (teknik bayraklar işi durdurmaz, `S.ev.teknik` karnede not). `sonuc` kritiği `duzelir:1`: düzeltilince karnede küçük
  hataya döner ("Sonra düzeltildi"; ortak motor `siraTik`). Yanlış pipet notu yalnız ilk aktarım bitmeden. Doğru aktarım tam hacim verir
  (rastgele sapma yok, kullanıcı kararı).
- **Performans modu hep açık** (kullanıcı kararı, Aralık 2026; 11 sayfa: ana sayfa, lab turu, bütün cihaz sayfaları): `toksilab_perf`
  okunmaz, `PERF.on` true başlar (gölgeler kapalı, çözünürlük/kare hızı düşük); ⚡ Performans düğmeleri (`#mPerf`, SPE `#btnPerf`, ana
  sayfa `#perf`) `display:none`, kodları duruyor. "Nasıl kullanılır?" ipucu ve SSS buna göre yazıldı ("hafif mod"). Pipet "Uç yakın
  görünüm" sahneyi saniyede ~10 kez bir render target'a çizer, her karede yalnız o görüntüyü kopyalar (`yakRT`, `yakQ`).
- Vorteks, ultrasonik banyo ve ultra saf su Kendini Dene'de yok (kullanıcı kararı; ileride zincir görevlerin adımı): cihaz
  listesinden çıkarıldı, bu yüzden sayfalarında Kendini Dene düğmesi/kartı da çıkmaz.
- Kendini Dene genel kullanıcı kararları: makalesi olmayan cihazlarda kart "Yakında" kilitli, dersler bitince
  bütün makaleler birden açılır, "tamamlandı" = kritik hata yok (puan şartı yok), rapor yazdırılabilir, Geri al görevde
  çalışır ama yapılan hatalar rapordan silinmez, "tüpleri sarsmadan çıkarma" değerlendirilmez.
- Santrifüj (`santrifuj_pilot.html`): sıcaklık ayarı (Kontroller'de "Sıcaklık" satırı; cihazda SELECT hız → süre → sıcaklık)
  ve **ön soğutma** (FAST TEMP, `onSogutma`; kapak kapalıyken; hazne `S.temp` ayara `S.tset` iner, başlarken `S.t0`). Tüp
  kapağı `t.cap` (gevşekse kapak 3B'de yukarıda ve eğik; ipucunda "kapak gevşek"), `kapakSik`/`kapakGevset`; gevşek kapaklı
  ya da gazı alınmamış tüp dönünce sızar (`t.leak`, haznede birikinti `S.spill`). Yeni ders `sensic` "Sıcaklık, ön soğutma ve
  kapak kontrolü" (5. ders; kilit için gerekli). Atık su tüpü türü `ww`.
  Chrome'daki Claude'un öğrenci testi bulgularıyla (Aralık 2026) düzeltilenler: kullanımda (ders ve görev) fare bir tüpün
  üstüne gelince ad/içerik/kapak durumu, açık rotorda bir yuvanın üstüne gelince "Yuva n · karşısı yuva m" yazar (`tupTipAt`,
  `#tupTip`; derste `#tip` bilerek gizli, parça tanıma onu okur). Parça tanıma dersinde PROG, SELECT ve ayar düğmesi gerçekten
  çalışır (`AYARLI`; START yalnız kullanımda). "Kovalara tıkla" halkası arka kovada (`onKova`; öndeki kova hazne duvarının
  arkasında). Gevşek kapak adımında halka bütün tüplerde (cevabı vermez), kapak sıkılınca seçim temizlenir; "rotorda bir
  yuvaya dokun" yazısı yalnız kapak açıkken. Eppendorf P2 adımı "✓ Ekranı okudum" onayı ister. Gaz alma düğmeleri ✓ gösterir
  (ders düğmesi yazısı işlev olabilir: `d[0](S)`). Bekleme adımlarında maskot "Biraz bekle" der. Sınav seçenekleri eşit
  uzunlukta. Tıklama toleransı 10 piksel. Kullanıcı kararıyla: kan denge tüpü seçenekleri 3,5/4,0/4,2/4,5 mL, doğru
  4,2 mL (4,0 mL kan ≈ 4,24 g; sınırın altında kalan başka hacim de "aynı ağırlık değil" uyarısı alır); kapak açıkken tüp
  seçilince kamera dik üstten bakar (`camGoal` `ust`; ön yuvalar duvarın arkasında kalmaz); gaz alınca kapak dönerek kalkıp
  iner (`ANIM`, durumda tutulmaz). İkinci test düzeltmeleri: rotor değişince somun gevşek gelir (`S.somunGevsek`, somun yukarıda);
  öğrenci somuna tıklar (`somunSik`, `part:hub`), somun dönerek iner; sıkılmadan START çalışmaz (Err). Derste yeni adım (senepp,
  halka `somun.mic`; kullanıcı kararı). Tıklamadan sonra tüp/yuva ipucu yeni durumu yazar; kapak, ekran, tuşlar, rotor
  üstünde de ad etiketi (`tupTipAt`, derste parça tanımada da). RCF tuşu 2,5 sn g değerini gösterir (`rcfT`, `rcfDeger`, rotor
  yarıçapı `ROTORS.r`). Hazne tıklaması yalnız iç duvar ve taban (`part:bowl`); gövde dışı `part:kasa` (işlemsiz), halka `hazneArka`.
- Ana sayfa "Eğitimler" paneli (`index.html` → `egitimCiz`): ilk açılışta 5 kategori 1→5 öğrenme yolu (renkli kartlar,
  ilerleme çubuğu, Toksi + "Devam et ›" sıradaki konuyu açar); kategoriye dokununca kartlar üstte numaralı şeride
  küçülür, konular kare kartlar (✓ bitti, SIRADAKİ, kısmi %); karta dokununca ayrıntı penceresi (`#ekDt`, bölümler +
  Başla). İlerleme `IZ` tablosuyla: cihaz/HS dersleri `toksilab_ders_v1` (ders kimlikleri), kalibrasyon
  `toksilab_kalibrasyon_v1` (8 bölüm), analiz modülü `TLE`. Yeni ders eklenince `IZ`'ye kimlikleriyle ekle.
- Ana sayfa (`index.html`): karşılama "Bir laboratuvar. Sınırsız deneme. Gerçek bir deneyim." (anahtar kelimeler
  turkuaz) ve bento kartlar (Laboratuvarı Tanı büyük; sağda alt alta Eğitimler ve Kendini Dene küçük ve yatay; **Adli Vakalar kartı şimdilik gizli**, kullanıcı isteği: `hidden` + `display:none`, `egitimler.html` menüsündeki bağlantı da kaldırıldı; `vakalar.html` duruyor); 1366×768 ekrana sığacak kadar
  sade. Kullanıcı isteğiyle kaldırılanlar: büyük Toksi ve balonu, sayaçlar, "ToksiLab ekibi" bölümü, üst menüdeki
  "Hakkında" ve "Eğitimler" (Hakkında paneli `#hakkinda` adresiyle hâlâ açılır). İlerleme varsa "Kaldığın yer ·
  Devam et" şeridi (`anaCiz`). İlerleme yalnızca tarayıcıda (localStorage); hesap/sunucu yok.
- **Yönetici araçları** (`index.html` → `yoneticiCiz`, `YON`; yalnız adresle `index.html#yonetici`, menüde düğmesi yok; kullanıcı
  isteği): Bütün dersleri tamamla (`IZ`'deki ders kimlikleri + hstani, gctani; kalibrasyonun 8 bölümü `KAL_BOLUM`; analiz modülü
  adımları `TLE.tamamla`), Bütün Kendini Dene görevlerini tamamla (tek cihaz görevleri + tebrikler; zincir açılır), Zinciri sıfırla,
  Bütün ilerlemeyi sil (`toksilab_` ile başlayan bütün kayıtlar; "Emin misin?" sorulur). Yalnız o tarayıcıyı etkiler. Yeni ders ya da
  kalibrasyon bölümü eklenince bu listeler de güncellenmeli (`IZ` zaten güncelleniyor; kalibrasyon bölüm adları `KAL_BOLUM`).
- Videolar şimdilik kapalı (kullanıcı isteği; dosyalar depoda): `index.html` ve `lab_giris.html`'de
  `VIDEO_KAPALI=true`; `false` yapınca hoş geldiniz ve lab turu tanıtım videoları geri gelir.
- "Nasıl kullanılır?" paneli (`nasilCiz`, adresle `#nasil`): üç büyük renkli sekme (Başlarken: 4 adım + 3 ipucu ·
  Ekrandaki işaretler: sarı halka, formül çerçevesi, ✓, SIRADAKİ, maskot yüzleri, düğmeler · Sık sorulanlar: 7 soru).
  Site değişince (yeni işaret, yeni özellik) bu içerikleri de güncelle.
- SPE yükleme dersi (`speyuk`, koç adımı t=2; `spe_pilot.html` → `speKoc`): kartuş tamamen boşalmadan da yer açıldıkça
  (≥ 0,5 mL) numune eklenebilir; akarken ≥ 1,5 mL yer açılınca Toksi "İstersen şimdi ekle…" der (isteğe bağlı, halka
  yok); pipette artan numune kendi tüpüne geri bırakılır. Koç adımlarında (`koc`, `kocT`) sıradaki işi maskot söyler
  (`ruh`/`canli` canlı günceller), panelde yalnız ilerleme (`yukDurum`: K1 ← N1 x / 10 mL). Test için sayfa işlevleri
  `window.__speTest` (aspirate, dispense, togglePull, pipetAl, ucTak, ucAt, setReg). `tests/dersler.js` speyuk bu
  makinede koç adımında takılıyor (değişiklikten önce de; 3B yavaşlığı).
- **SPE'de dispenser kaldırıldı** (kullanıcı isteği; derslerde de Kendini Dene'deki gibi): çözeltiler (MeOH, su, su:MeOH 4:1,
  elüsyon MeOH) P5000 ile alınır: pipet al → uç tak → şişeye tıkla (3 mL çeker) → kartuşa tıkla (sığan kadarı verilir) → artan
  şişesine. Dispenser başlıkları gizli (`dg.visible = false`), `aspirate`'teki dispenser yolu kalktı; şişe etiketi "… şişesi: pipetle
  3 mL çekmek için tıkla". Derste uç kuralı: aynı çözeltide aynı uç, başka çözeltiye geçerken yeni uç (`h.uc.kaynak`; derste
  `uyar` ile engellenir, serbestte kayıt). Her SPE dersinde pipet tezgâhta (`mlzKur` listeleri). Koç (`speKoc`) çözeltide
  pipet → uç → şişe → kartuş → uç atığa/pipet standa yönlendirir. `spetani` "Çözelti şişeleri" ve pipet anlatımı; `spesart` MeOH
  adımları (pipet al, uç tak, MeOH çek, K1, yeniden çek K2, elleri boşalt). Eski `S.dispVol`/`#dvol` kodu duruyor ama kullanılmıyor.
- SPE pipet görünüşü (kullanıcı isteği; ders ve görev): elde pipet 1,6 kat büyük; uç ince, çizgisiz, açık mavi saydam, üstünde
  mavi bilezik (`tipGeoP`; kullanıcı isteği: kalın ve çizgili uç kaba duruyor, sıvıyı örtüyordu); uç yokken gri metal burun (`pipBurun`); uçtaki sıvı her sıvıda ayrı canlı renk (`UC_RENK`: MeOH mor, su mavi, 4:1
  turkuaz, elüsyon pembe-mor, numune kahve, asit sarı, formik turuncu, NH₃ pembe, NaOH yeşil) ve hacimle ucu doldurur; derste
  pipetin yanında ekran boyutunda yazı "3,0 mL MeOH" (`pipEtk`; Kendini Dene'de yok).
  Test notu: `tests/dersler.js` `speelu` 2. adımda (koç, su yıkaması) takılıyor; değişiklikten önceki `main` de aynı (karşılaştırıldı).
  Koçun pipetle yıkamayı doğru yönlendirdiği elle (speKoc adımları izlenerek) doğrulandı.
- SPE yanlış numune: derste `uyar()` ile engellenir (yanlış kartuşa ekleme, pipetteki numuneyi başka tüpe boşaltma,
  kullanılmış uçla başka tüpe girme); Toksi kırmızı "⛔ Dur!" der (`log` kaydında `ciddi`). Serbest kullanımda izin
  verilir, kaydedilir ve puandan düşülür (numuneler karıştı −30, numune tüpü kontamine −30).
- SPE kartuş takma (kullanıcı isteği, derslerde ve görevde): kartuşlar **yalnız ön sıraya** (delik 0–11) takılır. Elde kartuş varken
  (raf önde, kafa yukarıda) ön sıradaki boş deliklerde yeşil halka ve yarı saydam yeşil "kartuş yeri" belirir (`HALKA`, `halkaCiz`;
  hafif yanıp söner); fare üstüne gelince parlar (`halkaUst`), imleç parmak, ipucu "Boş delik…". Tıklama alanı kartuş boyunda
  (eylem `rackTop`, `userData.hole`); plakaya biraz ıska tıklanırsa en yakın boş ön sıra deliği (`onYakin`, ≤ 1,5 delik). Elde
  kartuş varken rafın ön yüzü rafı geri itmez (uyarı). Tıklama toleransı 10 piksel (önceden 5; titreyen tıklama kamera sürüklemesi
  sayılıyordu). Neden: öğrenciler deliğin ortasına tıklıyordu, orası boşluk olduğu için tıklama alttaki işlevsiz plakaya gidiyordu
  (beyaz açık el imleci). `spesart` ders metinleri yeşil halkaları anlatır. Not: `tests/dersler.js` spesart 15. adımda (su ekleme)
  takılıyor; değişiklikten önce de aynı (3B yavaşlığı); 3. ve 6. adımda "halka ekranın dışında" uyarısı da öncesinden var.
- SPE modeli: kolon rafının üst plakası y = 0,79'da; kartuş başı (flanş) plakaya oturur, kafa inince arada boşluk
  kalmaz. Kartuşun üstü açık (açık uçlu gövde, halka baş), sorbent açık bej (`SORB0`), fritler gri.
- SPE akış hızı kuralı (kullanıcının laboratuvar pratiği): istenen hızda akan kartuş rafta varken tıkanan kartuş için
  basınç ARTIRILMAZ; koç "Basıncı artırma… önce K1 bitsin, standa al" der. Basınç yalnız tıkanan kartuş rafta tek
  kalınca artırılır; sonraki adımda kartuşlar rafa dönünce koç ADJ'yi `S.adj0` değerine (derste 5 psi) indirtir.
  Numune ya da elüsyon > 3 mL/dk akarsa kayıt "çok hızlı akıyor" (kartuş başına bir kez; serbestte −10).
- SPE MAX düğmesi açılışta 0 psi (yanlışlıkla MAX'a alınırsa sıvı fırlamaz); kurutma adımında öğrenci 20 psi yapar
  (halka önce MAX düğmesi, sonra mod seçici). Mod seçicide ortada ölü bölge: gaz kapalıyken ortaya tıklama bir şey
  açmaz; ADJ sol (x < −0,02), MAX sağ (x > 0,04). Sıvı adımında MAX seçilirse koç "MAX yalnız kurutmada" der.
  Dispenserle adımın toplamından fazla verilmesi engellenmez (gerçekçi); "fazla hacim" kaydı ve Toksi uyarısı yeter. "Nasıl kullanılır?" panelinden "Analiz modülleri" kartı kullanıcı isteğiyle kaldırıldı.
- Geri al (`geri_al.js`, ortak motor): derslerde "↶ Geri al" son işlemi tek tek geri alır; adımda işlem kalmayınca
  "‹ Geri" önceki ekrana döner (Devam'a basılan an); geri alınan adımın görevi yeniden istenir. Yöntem: dokunuştan hemen
  önce (`pointerdown`, yakalama evresi) cihaz durumunun kopyası alınır; dokunuş işlem yaptıysa (sayfa `__izin` ile izin verdi,
  bir düğmeye basıldı ya da dersin yeri değişti) ve durum değiştiyse yığına konur (en çok 300). Sahneler `S`'ten çizildiği
  için geri yükleme görüntüyü de düzeltir. `cihaz_ders.js` (8 cihaz + Kendini Dene görevinde sol menüde `#mGeri`), `hs_ders.js`
  (HS-GC-MS; durum: S, PLAN, IC, METH, açık ekran ve menüler; programda pencere açıkken yapılanlar pencereyle birlikte tek
  işlem; cihaz çalışırken kapalı), `kalibrasyon_pilot.html` (`geriAl`: önce verilen yanıt silinir, sonra önceki adım).
  Hareket sürerken (`S.busy`, `S.anim`, SPE tween) geri alınmaz. Ctrl+Z da çalışır. Sayfanın `S` dışında durumu varsa
  `window.__geriAdaptor` = {al, koy, ayni, mesgul} verir (SPE: kartuşlar, şişe/tüp hacimleri, döküntüler, `S.hand.src` kimlikle).
  Kendi kendine değişen değerler karşılaştırmada sayılmaz (`YOKSAY`: terazi `disp`, gaz basınçları, santrifüj `lidA`…).
  Yeni bir cihaz sayfasında durum `S` dışında tutuluyorsa adaptör ekle; test: `GERI=1 node tests/dersler.js <sayfa>`.
- pH indikatör şeridi dersi (`ph_pilot.html`, `cihaz_ders.js` → `ph()`; maskot Molli; ana sayfada Temel beceriler'de otomatik
  pipetten sonra; ilerleme `toksilab_ders_v1`: phtani, pholc, phuyg). Model kullanıcının `toksilab_ph_kagidi_modeli.md` dosyasından:
  4 pedli şerit, pH 0–14, kutunun ön yüzü 0–7, arka yüzü 7–14; renkler kesin (`SKALA`, sayfa `window.PH_SKALA` verir; ped 1 = üst,
  ped 4 = uç); örnek pH'ı tam sayıya yuvarlanır, ara ton yok. Marka adı/logosu kullanılmaz. Akış: kutuya tıkla (şerit al) →
  behere tıkla (~2 sn daldırma, `S.dip`) → renkler 0,8 sn'de oturur → kutuya tıkla: HTML karşılaştırma paneli `#cmp` (Ön/Arka
  sekmeleri `#cmpT-on|arka`, sütunlar `#cmpC-<pH>`, şerit seçilen sütunun yanında, `#cmpKaydet`) → atık kabına at. Kullanılmış
  şerit tekrar daldırılamaz; metanollü sıvı (`ph:null`) daldırılmaz, uyarı verir. Bölümler: phtani (tanıma, Kutuyu çevir düğmesi,
  ped okuma ipucu), pholc (hidrolize idrar pH 5; kutu ters başlar → doğru yüzü seçme adımı; MeOH/NH₃ denemesi), phuyg (A pH 2,
  B pH 7, C pH 11; halka sütunu göstermez, robot için `tests/dersler.js` COZUM). Çözeltiler `SIVI` (ileride SPE TL-04-S'de
  asitlendirme 5 → 3 → 2 için kullanılacak). Kendini Dene'de yok.
  Kutu, kullanıcının gönderdiği gerçek kutu fotoğraflarına göre: ince şeffaf kutu, üst yarıda sık dizili şeritler, altta iki yüzü
  baskılı kart (`yuzTex`: ön yüzde yazılar, arka yüzde 3 talimat çizimi; altta skala, ilk sütunda şerit biçiminde çerçeve).
  Marka adı/logosu ve renkli marka bandı bilerek yok. Kutunun dönüşü süreye bağlı (`faceA`, durumda tutulmaz; geri al etkilenmez).
- `modeller/*.glb`: lab turundaki (Örnek Hazırlama odası) cihaz modelleri; cihaz sayfalarından
  `node araclar/model_cikar.js [cihaz]` ile çıkarılır. Bir cihaz sayfasında 3B model değişirse bu aracı
  o cihaz için yeniden çalıştır ve lab turunu kontrol et.

## Değişiklikten sonra test (zorunlu)
Testler `tests/` klasöründe; ayrıntı `tests/README.md`. İlk kullanımda bir kez: `cd tests && npm install`.

| Ne değişti | Çalıştır |
|---|---|
| Her değişiklik | `node tests/smoke.js` (sayfalar hatasız açılıyor mu, ~1 dk) |
| Bir cihazın dersi/sayfası | `node tests/dersler.js <cihaz>_pilot.html` |
| `lab_giris.html` veya `gaz_pilot.html` | `node tests/labtur.js` |
| `cihaz_ders.js` ortak kısmı, `anamenu.js`, `egitim_cubugu.js` | `node tests/dersler.js` (hepsi, uzun sürer: arka planda çalıştır) |
| Geri al (`geri_al.js`, ders dosyalarındaki geri al kısmı, bir sayfanın durumu) | `GERI=1 node tests/dersler.js <sayfa>` · HS-GC-MS: `node tests/hs_geri.js` |
| Zincir (tam protokol: `kendini_dene.js` ZİNCİR, `zincirCikti`, `cihaz_ders.js` `ZQ`) | `node tests/zincir.js [TL-01\|TL-02]` (ana sayfadan başlatır, adımları gerçekten yapar, örneklerin taşınmasını ve raporu denetler; TL-01 ~10 dk, TL-02 ~6 dk; arka planda) |
| SPE Kendini Dene yerleşimi (`LAY`, `PIP_PARCA`) | `node tests/yerlesim.js` |
| Kendini Dene (`kendini_dene*.js`, santrifüj/pipet/terazi/SPE görev kısmı) | `node tests/kendini_dene.js [TL-02-T …]` (tek görevleri `&tek=1` ile açar; 11 görev, doğru + hatalı yol; `YOL=dogru\|hatali`; SPE görevi ~3 dk; TL-01-S hatalı yol pH penceresini kapatma kurallarını da denetler) |

- Kapsam (kullanıcı kararı): yalnız tek bir sayfa değiştiyse smoke testi yalnız o sayfada (`node tests/smoke.js <sayfa>.html`);
  ortak dosya değiştiyse (`cihaz_ders.js`, `maskot.js`, `anamenu.js`, `egitim_cubugu.js`, `geri_al.js`, `kendini_dene*.js`, `ph_serit.js`)
  bütün sayfalarda. Ders testlerinde yalnız değişen ya da etkilenen dersler (`node tests/dersler.js "<sayfa>?ders=<id>"`); bütün dersler
  kullanıcı isteyince ya da büyük bir ortak değişiklikte.
- Sonucu kullanıcıya bildir; başarısız test varsa nedenini incele (simülasyon hatası mı, test robotunun eksiği mi) ve açıkça söyle.
- Yeni bir derste halkanın göstermediği, öğrencinin karar verdiği bir adım varsa robot takılabilir:
  `tests/dersler.js` içindeki `COZUM` listesine o adım için kısa bir tarif ekle.
- Bulut makinesinde ekran kartı yoktur; 3B sayfalar yavaştır. SPE'nin uzun dersleri (şartlandırma,
  yükleme, elüsyon) burada bitmeyebilir; bunu kullanıcıya söyle.
- `⚠ Halkanın ortası tutmadı` uyarıları çok tıklama gerektiren adımlarda çoğu zaman yanlış alarmdır;
  `⚠ Halka ekranın dışında` ise gerçek bir sorundur.

## Çalışma şekli
- Mesajlaşma düzeni (kullanıcı isteği, her işte): başta kısaca ne anlaşıldığı ve yapılacaklar listesi; çalışırken yalnız kısa
  yüzdelik ilerleme notları (ör. "%30: kod tamam, test sürüyor"), uzun açıklama yok; iş bitince çekme isteği açılır ve tek mesajda
  özet (ne değişti, testler, sorunlar). Önemli değişikliklerde taslak onayı yine önce istenir. Kullanıcıyla sade Türkçe.
- Değişiklikler ayrı dalda yapılır, kullanıcı GitHub'da çekme isteğini onaylayarak `main`'e alır.
- Birleştirmeden önce önizleme: `https://raw.githack.com/SPEMRT/toksilab/<dal>/<sayfa>.html`
  (sayfalar arası geçişler canlı siteye gider; o kısımlar ancak birleştirince denenebilir).

## Yapılanlar ve sıradaki işler (kullanıcıyla konuşulanlar)
**Yapıldı:**
- Lab turu, Örnek Hazırlama odası: tezgâhtaki 7 cihaz eğitim sayfalarındaki modellerle değiştirildi
  (`modeller/*.glb`). Ultra saf su, terazi ve santrifüjün görünümü laboratuvardaki gerçek cihaza göre
  düzenlendi (yalnız lab turunda; `araclar/model_cikar.js` içindeki `duzelt`/`uzat`); eğitim sayfaları aynı.
- Bilgi kartlarında gerçek cihaz fotoğrafı: ELGA, terazi, santrifüj (`gorseller/*.jpg`; kurum
  etiketleri bulanık, ≈ 20–30 KB). Fotoğraflarda kurum adı, sözleşme no, demirbaş etiketleri varsa
  siteye koymadan önce bulanıklaştır.
- `kalibrasyon_pilot.html`: adım adım rehberli ders (fentanil ng/mL zinciri, birimlerin sadeleşmesi,
  etanol 2 g/L ara stoktan 0,05–0,5 g/L, HS vialinde 2 mL, su ile; hesap satırı; test).
- Kalibrasyon dersine "Mix" bölümü (fentanil ile etanol arasında): 5 madde (fentanil, morfin, kokain,
  MDMA, amfetamin), her ana stok 1 mg/mL → Mix AS-1/2/3 → aynı 0,05–5 ng/mL kalibratörler. Her madde kendi
  C₁V₁=C₂V₂ hesabı; 5'e bölme/5 ile çarpma hatalarına özel ipucu (`s.ip`); farklı stok örneği (MDMA
  0,1 mg/mL → 100 µL); etiket/uyum/tuz-baz notları; teste 2 mix sorusu. Kullanıcı dosyaları şimdilik
  GitHub'a elle yüklüyor (bu oturumda yazma izni yoktu).
- Kalibrasyon dersinin etanol bölümü etanol + metanol mix oldu: saf sıvılardan 25 mL balonda 2 g/L mix
  ara stok (m = C×V → saflığa böl → V = m/ρ; etanol %99,8, ρ 0,789 → 63,5 µL; metanol %99,9, ρ 0,792 →
  63,2 µL), su ile; kalibratörler aynı (0,05/0,1/0,5 g/L, HS vialinde 2 mL). Soru başına tolerans `s.tol`,
  ipucu başına tolerans `s.ip[[oran, metin, tol]]`.
- Kalibrasyon dersi bölüm listesiyle açılır (cihaz derslerindeki gibi): 8 bölüm, biten ✓, "Kaldığın yerden
  devam et", panelde "☰ Bölümler", üstteki bölüm çubuğu tıklanabilir. Ortadan bir bölüme atlanınca önceki
  bölümlerin plan satırları dolu gelir (`atla`). İlerleme tarayıcıda: localStorage `toksilab_kalibrasyon_v1`.
- Soru adımlarında kullanılacak formül sarı halkayla işaretlenir ("● BU FORMÜL"; telefonda formüle kaydırılır):
  formül kutularında `data-f` (c = C₁V₁, m = kütle, saf = saflık, v = hacim); adımda `g.f`, yoksa `g.formul` → c.
  Yoğunluk kutusunda üç formül ayrı kartlarda, oklarla, birimler parantez içinde.

**Sıradaki (öncelik kullanıcıda; önce sor):**
1. Kalibrasyon dersine eklemeler (kullanıcı anlatacak).
2. Kalan cihazların (vorteks, pipet, ultrasonik banyo, SPE) fotoğraflarını bilgi kartlarına eklemek.
3. "Sanal eğitmen": derslerde hata/doğru anında kullanıcının HeyGen videosu (önceden kaydedilmiş kısa
   klipler, her kullanımda ücret yok). Önce SPE (ör. elüsyonda su seçmek) ve kalibrasyon için klip listesi
   ve konuşma metinleri; serbest kullanım "sessiz sınav" olduğu için orada klipler sonda raporda oynasın.
4. Lab turunda cihaz kartlarına "▶ Uzm. MY anlatıyor" videosu (kullanıcı önlükle cihaz yanında fotoğraf
   çekip HeyGen'de seslendirecek; 20–40 sn, alt yazılı, kendiliğinden açılmasın).
5. Siteyi Cloudflare Pages'te şifreli yayınlamak (kullanıcı adı + şifre ya da Cloudflare Access).
6. `lab_giris.html`'de `viewport` etiketi yok; telefonda tur küçük görünüyor (kullanıcıya sorulmadı).
7. **Zincir (tam protokol) Kendini Dene**: TL-01 ve TL-02 zincirleri tamam. Sırada (kullanıcıya sorulacak): TL-03, TL-04 ya da
   TL-01'in başına tartım. TL-02 planı (yapıldı): Terazi (MDMB 1,00 mg stok) → Pipet (200 µL plazma + 600 µL ACN/IS; HASTA, QC-L, QC-H) → Santrifüj (mikrotüp rotoru,
   13.000 rpm, 10 dk, 4 °C); santrifüj tezgâhına vorteks (vortekslenmeden santrifüj → ⚠ protein çöktürme eksik); tartım sapması
   stoku ve bütün sonuçları kaydırır: ≤ %2 sorun yok, %2–10 ⚠, > %10 ❌ (dara yok / yanlış balon → hepsi ❌). Eski not: Tek makalede (önce TL-01)
   baştan sona örnek hazırlama: terazi (stok) → pipet (örnek) → santrifüj → pipet (iç standart) → SPE → ileride uçurma/vorteks.
   Tek cihaz Kendini Dene antrenman olarak kalır; zincir hepsi bitince açılır. Örnek sayfalar arasında taşınır (localStorage
   "zincir defteri": hacim, iç standart, sızıntı, pH, karışma); hatalar sonraki adımlara yansır. Sonda adım adım 📄/🎓 + yeni
   "analiz sonucu" ekranı (geri kazanım, iç standart sinyali, hesaplanan/gerçek derişim) ve neden-sonuç açıklaması. Önerilen
   başlangıç: TL-01 için santrifüj → pipet (iç standart) → SPE. Kullanıcıyla netleştirilecek (cevaplanmadı): kritik hatada zincir
   durur mu (öneri: devam, sonda göster; örnek karışmasında durabilir), adımlar arası geri bildirim (öneri: yok), kaldığı adımdan
   devam, bütün cihazlarda aynı örnek adları (şu an pipet/santrifüj görevlerinde farklı), stoklar hazır mı / tartımdan mı
   başlansın, puanlama (uygulama puanı ve sonuç doğruluğu ayrı). Taslak onaylanmadan kod yazma.
8. Claude in Chrome ile Kendini Dene'yi "gerçek kullanıcı gibi" yaptırma denemesi (SPE TL-01-S) başarısız oldu; kullanıcı ileride
   önce dersleri yaptırıp sonra denemeyi düşünüyor. Öğrenilenler: 3B nesneler yalnız fareyle tıklanır ve alt şerit büyüyünce
   kayar (her tıklamadan önce `#tip` etiketi doğrulanmalı); kafa için iki anahtar 0,9 sn içinde gerekir (klavyede A+L birlikte
   çalışır, iki düğme tıklaması yetişmez); ADJ kaydırıcısı tıklanınca atlar, ön paneldeki regülatör düğmesinin −/+ kutusu güvenli;
   görev kartuşlarında akış (mL/dk) 2 psi: MeOH 1,0 · su 0,6 · örnek 0,5; 3 psi: MeOH 1,9 · su 1,1 · örnek 1,0; boş kartuştan
   gaz geçerken kartta "kuruyor" yazar (1 dk'yı geçerse adım bölünür), bu yüzden sıvı geçirirken 1× hız gerekir. Kullanıcının
   istediği yöntem: her pipet kullanımında yeni uç, basınca 1 psi'den başlayıp akışı 0,6–1,3 mL/dk'ya getirmek.
