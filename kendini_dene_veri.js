/* MY ToksiLab · Kendini Dene: cihazlar, makaleler ve görevler (yalnız veri)
   Yeni görev eklemek için buraya veri eklemek yeter: makale (iki dil), tezgâhın başlangıç durumu, hedefler ve kontroller.
   Kontrol kimlikleri cihaz sayfasındaki değerlendiricide tanımlıdır (santrifüj: rotor, hiz, sure, sicaklik, onsogutma,
   kapak, gaz, denge, numune). kaynak: 'makale' (📄 makaleye uyum) | 'ders' (🎓 laboratuvar uygulama bilgisi);
   tur: 'kritik' | 'kucuk'; ders: hatada "dersi tekrarla" kısayolunun açacağı ders.
   İleride çok cihazlı görevler için görev, adımların listesi (adimlar) olarak tutulabilir; şimdilik her görev tek cihazlı. */
(function(){
var YAZAR=['S. Mercan','M. Kuloğlu Genç','M. Yayla','S. Zengin','M.D. Kılınç','E. Akarcan','A. Ortaoğlan'];
var KURUM='ToksiLab Araştırma Grubu, ToksiLab Toksikoloji Simülasyon Laboratuvarı';

window.KD_VERI={
 yazarlar:YAZAR,kurum:KURUM,
 /* gorevler boşsa cihaz "Yakında" görünür */
 cihazlar:[
  {id:'santrifuj',ad:'Santrifüj',ic:'🌀',sayfa:'santrifuj_pilot.html',dersler:['sentani','senkan','senlle','senepp','sensic'],gorevler:['TL-01','TL-02','TL-03']},
  {id:'terazi',ad:'Analitik terazi',ic:'⚖️',sayfa:'terazi_pilot.html',dersler:['terani','terkal','ter10'],gorevler:[]},
  {id:'pipet',ad:'Otomatik pipet',ic:'💧',sayfa:'pipet_pilot.html',dersler:['piptani','pipsu','pipkan','pipstok','pipdcm'],gorevler:[]},
  {id:'vorteks',ad:'Vorteks',ic:'🌪️',sayfa:'vorteks_pilot.html',dersler:['vortani','vorkul','vorlle'],gorevler:[]},
  {id:'ultra',ad:'Ultrasonik banyo',ic:'〰️',sayfa:'ultra_pilot.html',dersler:['ulttani','ultdeg'],gorevler:[]},
  {id:'su',ad:'Ultra saf su',ic:'🚰',sayfa:'su_pilot.html',dersler:['sutani','sudol','susiz'],gorevler:[]},
  {id:'gaz',ad:'Gaz tüp odası',ic:'🧯',sayfa:'gaz_pilot.html',dersler:['gaztani','gazoku','gazhe','gazar'],gorevler:[]},
  {id:'spe',ad:'Katı faz ekstraksiyonu (SPE)',ic:'🧪',sayfa:'spe_pilot.html',dersler:['spetani','spesart','speyuk','speelu'],gorevler:[]},
  {id:'hsgcms',ad:'HS-GC-MS',ic:'📈',sayfa:'hsgcms_pilot.html',dersler:['sistani','hsyukle','hstus','gctus','pctani','pcsekans','hsbaslat','hsgctest'],gorevler:[]}],

 gorevler:{
 'TL-01':{id:'TL-01',cihaz:'santrifuj',zorluk:1,ad:'Atık suda partikül ayırma',
  makale:{kod:'TL-2026-001',sayi:'Cilt 1 · Sayı 1 · 2026',alan:'Atık su epidemiyolojisi',ust:'RESEARCH ARTICLE',tur:'Araştırma makalesi',
   en:{title:'Monitoring Illicit Drug Use in a Metropolitan Area Through Wastewater-Based Epidemiology: An LC-MS/MS Study of Influent Samples',
    dates:['Received 4 November 2025','Accepted 15 January 2026','Available online 2 February 2026'],
    hlLabel:'HIGHLIGHTS',highlights:['24-h composite influent samples were analyzed over five consecutive days.','Six illicit drug biomarkers were quantified by SPE–LC-MS/MS.','Methamphetamine and benzoylecgonine loads increased during the weekend.'],
    absTitle:'Abstract',abstract:'Wastewater-based epidemiology (WBE) provides objective, near real-time estimates of drug use in a community. In this study, 24-h composite influent samples were collected over five consecutive days (Wednesday–Sunday) from a municipal wastewater treatment plant. Cocaine, benzoylecgonine, amphetamine, methamphetamine, MDMA and THC-COOH were determined by LC-MS/MS following solid-phase extraction. Methamphetamine and benzoylecgonine showed the highest population-normalized loads, with a marked increase during the weekend.',
    kwLabel:'Keywords',keywords:['Wastewater-based epidemiology','Illicit drugs','LC-MS/MS','Methamphetamine','Benzoylecgonine'],
    section:'2. Materials and methods',sub:'2.2. Sample collection and pretreatment',
    method:[{text:'Flow-proportional 24-h composite influent samples were collected at the inlet of the treatment plant, transported to the laboratory in cooler boxes and kept at 4 °C. Upon arrival, 10 mL of each sample was transferred into a 15 mL polypropylene conical tube. '},
     {text:'To remove suspended particulate matter, the tubes were centrifuged at 3,500 rpm for 10 min at 4 °C using a swing-out rotor.',hl:true},
     {text:' The supernatant was spiked with deuterated internal standards and subjected to solid-phase extraction (SPE) prior to LC-MS/MS analysis.'}]},
   tr:{title:'Atık Su Temelli Epidemiyoloji ile Bir Büyükşehirde Yasa Dışı Madde Kullanımının İzlenmesi: Giriş Atık Suyu Örneklerinde LC-MS/MS Çalışması',
    dates:['Geliş: 4 Kasım 2025','Kabul: 15 Ocak 2026','Çevrimiçi: 2 Şubat 2026'],
    hlLabel:'ÖNE ÇIKANLAR',highlights:['Ardışık beş gün boyunca 24 saatlik kompozit giriş atık suyu örnekleri analiz edildi.','Altı yasa dışı madde biyobelirteci SPE–LC-MS/MS ile ölçüldü.','Metamfetamin ve benzoilekgonin yükleri hafta sonunda arttı.'],
    absTitle:'Özet',abstract:'Atık su temelli epidemiyoloji (WBE), bir toplumdaki madde kullanımına ilişkin nesnel ve neredeyse gerçek zamanlı tahminler sunar. Bu çalışmada bir belediye atık su arıtma tesisinden ardışık beş gün boyunca (Çarşamba–Pazar) 24 saatlik kompozit giriş atık suyu örnekleri toplanmıştır. Kokain, benzoilekgonin, amfetamin, metamfetamin, MDMA ve THC-COOH, katı faz ekstraksiyonu sonrası LC-MS/MS ile tayin edilmiştir. Nüfusa göre normalize edilmiş en yüksek yükler metamfetamin ve benzoilekgonin için bulunmuş, hafta sonunda belirgin bir artış gözlenmiştir.',
    kwLabel:'Anahtar kelimeler',keywords:['Atık su temelli epidemiyoloji','Yasa dışı maddeler','LC-MS/MS','Metamfetamin','Benzoilekgonin'],
    section:'2. Gereç ve yöntem',sub:'2.2. Örnek toplama ve ön işlem',
    method:[{text:'Akışla orantılı 24 saatlik kompozit giriş atık suyu örnekleri arıtma tesisinin girişinden toplanmış, soğutucu kutularda laboratuvara taşınmış ve 4 °C’de saklanmıştır. Laboratuvara ulaşan her örnekten 10 mL, 15 mL’lik polipropilen konik tüpe aktarılmıştır. '},
     {text:'Askıdaki partikül maddeleri uzaklaştırmak için tüpler, dönen (swing-out) rotor kullanılarak 4 °C’de 3.500 rpm’de 10 dakika santrifüj edilmiştir.',hl:true},
     {text:' Süpernatanta döteryumlu iç standartlar eklenmiş ve LC-MS/MS analizi öncesinde katı faz ekstraksiyonu (SPE) uygulanmıştır.'}]}},
  /* tezgâh: 5 atık su tüpü (tek sayı), rafta 10 mL ve 6 mL su dolu denge tüpleri (tuzak: hacmi farklı olan); mikrotüp rotoru takılı, cihaz soğutulmamış */
  baslangic:{rotor:'mic',temp:22,tset:20,
   tupler:[{id:'CAR',lab:'ÇAR',ad:'ÇAR · atık su',kind:'ww',ml:10},{id:'PER',lab:'PER',ad:'PER · atık su',kind:'ww',ml:10},{id:'CUM',lab:'CUM',ad:'CUM · atık su',kind:'ww',ml:10},{id:'CMT',lab:'CMT',ad:'CMT · atık su',kind:'ww',ml:10},{id:'PAZ',lab:'PAZ',ad:'PAZ · atık su',kind:'ww',ml:10},
    {id:'D1',lab:'D',ad:'Denge · su',kind:'wf',ml:10},{id:'D2',lab:'D',ad:'Denge · su',kind:'wf',ml:6}]},
  hedef:{rotor:'buc',rpm:3500,dk:10,c:4},
  kontroller:[
   {id:'rotor',kaynak:'makale',tur:'kritik',iyi:'Dönen (swing-out) rotor kullanıldı',kotu:'Makalede dönen (swing-out) rotor yazıyor; santrifüj başka bir rotorla yapıldı.',ders:'senepp'},
   {id:'hiz',kaynak:'makale',tur:'kucuk',iyi:'Hız makaledeki gibi: 3.500 rpm',kotu:'Ayarlanan hız makaledekiyle uyuşmuyor. Partiküller tam çökmemiş olabilir.',ders:'senkan'},
   {id:'sure',kaynak:'makale',tur:'kucuk',iyi:'Süre makaledeki gibi: 10 dakika',kotu:'Süre makaledekiyle uyuşmuyor.',ders:'senkan'},
   {id:'sicaklik',kaynak:'makale',tur:'kucuk',iyi:'Sıcaklık makaledeki gibi: 4 °C',kotu:'Makalede santrifüj 4 °C’de yapılmış.',ders:'sensic'},
   {id:'onsogutma',kaynak:'ders',tur:'kucuk',iyi:'Cihaz önceden 4 °C’ye soğutuldu',kotu:'Cihaz soğumadan başlatıldı. Örnekler 4 °C’nin üzerine çıktı; analitler (ör. kokain) bozunmuş olabilir.',ders:'sensic'},
   {id:'kapak',kaynak:'ders',tur:'kritik',iyi:'Tüp kapakları sıkıydı, sızıntı olmadı',kotu:'Bir tüpün kapağı açık! Atık su sızdı; biyolojik tehlike ve kontaminasyon riski.',ders:'sensic'},
   {id:'denge',kaynak:'ders',tur:'kritik',iyi:'Rotor dengeliydi: aynı hacimde (10 mL) denge tüpü, simetrik yerleşim',kotu:'Rotor dengesiz! Santrifüj durduruldu. Denge tüpünün hacmini ve yerleşimi kontrol edin.',ders:'senkan'},
   {id:'numune',kaynak:'ders',tur:'kucuk',iyi:'Beş numunenin hepsi santrifüjlendi',kotu:'Numunelerin hepsi santrifüjlenmedi.',ders:'senkan'}]},

 'TL-02':{id:'TL-02',cihaz:'santrifuj',zorluk:2,ad:'Akut zehirlenme olgusu: plazmada protein çöktürme',
  makale:{kod:'TL-2026-002',sayi:'Cilt 1 · Sayı 2 · 2026',alan:'Klinik / adli toksikoloji',ust:'CASE REPORT',tur:'Olgu sunumu',
   en:{title:'Acute Intoxication with the Synthetic Cannabinoid MDMB-4en-PINACA: A Case Report with Plasma Confirmation by LC-MS/MS',
    dates:['Received 12 January 2026','Accepted 3 March 2026','Available online 20 March 2026'],
    hlLabel:'HIGHLIGHTS',highlights:['Acute synthetic cannabinoid intoxication in a young adult.','Plasma confirmation of MDMB-4en-PINACA and its metabolite by LC-MS/MS.','Full recovery with supportive treatment.'],
    absTitle:'Abstract',abstract:'Synthetic cannabinoids are among the new psychoactive substances most frequently encountered in emergency departments. We report the case of a 19-year-old male who presented with agitation, tachycardia and impaired consciousness after smoking a herbal product. MDMB-4en-PINACA and its ester hydrolysis metabolite were identified in plasma by LC-MS/MS. The patient recovered with supportive care within 24 hours.',
    kwLabel:'Keywords',keywords:['Synthetic cannabinoids','MDMB-4en-PINACA','LC-MS/MS','Acute intoxication','Case report'],
    section:'3. Materials and methods',sub:'3.2. Sample preparation',
    method:[{text:'A plasma sample obtained on admission was stored at −20 °C until analysis. An aliquot of 200 µL plasma was transferred into a 1.5 mL microcentrifuge tube, and 600 µL of ice-cold acetonitrile containing the deuterated internal standard was added. The mixture was vortexed for 1 min. Low and high quality control samples (QC-L, QC-H) were prepared in the same way. '},
     {text:'Tubes were centrifuged at 13,000 rpm for 10 min at 4 °C using a rotor for 1.5 mL microcentrifuge tubes.',hl:true},
     {text:' The supernatant was evaporated to dryness under nitrogen, reconstituted in 100 µL of mobile phase and injected into the LC-MS/MS system.'}]},
   tr:{title:'Sentetik Kannabinoid MDMB-4en-PINACA ile Akut Zehirlenme: Plazmada LC-MS/MS ile Doğrulanmış Bir Olgu Sunumu',
    dates:['Geliş: 12 Ocak 2026','Kabul: 3 Mart 2026','Çevrimiçi: 20 Mart 2026'],
    hlLabel:'ÖNE ÇIKANLAR',highlights:['Genç bir erişkinde akut sentetik kannabinoid zehirlenmesi.','MDMB-4en-PINACA ve metabolitinin plazmada LC-MS/MS ile doğrulanması.','Destek tedavisiyle tam iyileşme.'],
    absTitle:'Özet',abstract:'Sentetik kannabinoidler, acil servislerde en sık karşılaşılan yeni psikoaktif maddeler arasındadır. Bu çalışmada bitkisel bir ürünü içtikten sonra ajitasyon, taşikardi ve bilinç bulanıklığı ile başvuran 19 yaşında bir erkek olgu sunulmaktadır. Plazmada MDMB-4en-PINACA ve ester hidroliz metaboliti LC-MS/MS ile tanımlanmıştır. Hasta destek tedavisiyle 24 saat içinde iyileşmiştir.',
    kwLabel:'Anahtar kelimeler',keywords:['Sentetik kannabinoidler','MDMB-4en-PINACA','LC-MS/MS','Akut zehirlenme','Olgu sunumu'],
    section:'3. Gereç ve yöntem',sub:'3.2. Örnek hazırlama',
    method:[{text:'Başvuru sırasında alınan plazma örneği analize kadar −20 °C’de saklanmıştır. 200 µL plazma 1,5 mL’lik mikrosantrifüj tüpüne aktarılmış ve üzerine döteryumlu iç standart içeren 600 µL soğuk asetonitril eklenmiştir. Karışım 1 dakika vortekslenmiştir. Düşük ve yüksek kalite kontrol örnekleri (QC-L, QC-H) aynı şekilde hazırlanmıştır. '},
     {text:'Tüpler, 1,5 mL mikrosantrifüj tüplerine uygun rotor kullanılarak 4 °C’de 13.000 rpm’de 10 dakika santrifüj edilmiştir.',hl:true},
     {text:' Süpernatant azot altında kuruluğa kadar uçurulmuş, 100 µL mobil fazda çözülmüş ve LC-MS/MS sistemine enjekte edilmiştir.'}]}},
  /* tezgâh: 3 mikrotüp (tek sayı: 120° yerleşim ya da denge tüpü), rafta 0,8 mL ve 0,5 mL su dolu denge mikrotüpleri; kovalı rotor takılı, soğutulmamış; QC-H’nin kapağı tam kapanmamış */
  baslangic:{rotor:'buc',temp:22,tset:20,
   tupler:[{id:'HASTA',lab:'H',ad:'HASTA · plazma + ACN',kind:'epp',ml:.8,yog:.86},{id:'QCL',lab:'L',ad:'QC-L · plazma + ACN',kind:'epp',ml:.8,yog:.86},{id:'QCH',lab:'Q',ad:'QC-H · plazma + ACN',kind:'epp',ml:.8,yog:.86,cap:false},
    {id:'D1',lab:'D',ad:'Denge mikrotüpü · su',kind:'wm',ml:.8},{id:'D2',lab:'D',ad:'Denge mikrotüpü · su',kind:'wm',ml:.5}]},
  hedef:{rotor:'mic',rpm:13000,dk:10,c:4},
  kontroller:[
   {id:'rotor',kaynak:'makale',tur:'kritik',iyi:'1,5 mL mikrotüplere uygun rotor (mikrotüp rotoru) kullanıldı',kotu:'1,5 mL tüpler bu rotora uygun değil; makalede mikrotüp rotoru yazıyor.',ders:'senepp'},
   {id:'hiz',kaynak:'makale',tur:'kucuk',iyi:'Hız makaledeki gibi: 13.000 rpm',kotu:'Ayarlanan hız makaledekiyle uyuşmuyor. Proteinler tam çökmemiş olabilir.',ders:'senepp'},
   {id:'sure',kaynak:'makale',tur:'kucuk',iyi:'Süre makaledeki gibi: 10 dakika',kotu:'Süre makaledekiyle uyuşmuyor.',ders:'senepp'},
   {id:'sicaklik',kaynak:'makale',tur:'kucuk',iyi:'Sıcaklık makaledeki gibi: 4 °C',kotu:'Makalede santrifüj 4 °C’de yapılmış.',ders:'sensic'},
   {id:'onsogutma',kaynak:'ders',tur:'kucuk',iyi:'Cihaz tüpler konmadan önce 4 °C’ye soğutuldu',kotu:'Cihaz soğumadan başlatıldı. Örnek sıcaklığı 4 °C’nin üzerine çıkmış olabilir.',ders:'sensic'},
   {id:'kapak',kaynak:'ders',tur:'kritik',iyi:'Bütün mikrotüp kapakları sıkıca kapalıydı',kotu:'Bir tüpün kapağı açık! Asetonitril buharlaştı ya da sızdı. Olgu örneği kaybedildi.',ders:'sensic'},
   {id:'denge',kaynak:'ders',tur:'kritik',iyi:'Rotor dengeliydi (120° yerleşim ya da aynı hacimde denge tüpü)',kotu:'Rotor dengesiz! Santrifüj durduruldu.',ders:'senepp'},
   {id:'numune',kaynak:'ders',tur:'kucuk',iyi:'Hasta ve iki kalite kontrol örneğinin hepsi santrifüjlendi',kotu:'Örneklerin hepsi santrifüjlenmedi: hasta örneği kalite kontrol örnekleriyle birlikte çalışılır.',ders:'senepp'}]},

 'TL-03':{id:'TL-03',cihaz:'santrifuj',zorluk:3,ad:'Sıvı-sıvı ekstraksiyon: faz ayırma',
  makale:{kod:'TL-2026-003',sayi:'Cilt 1 · Sayı 3 · 2026',alan:'Klinik / adli toksikoloji',ust:'RESEARCH ARTICLE',tur:'Araştırma makalesi',
   en:{title:'GC-MS Analysis of Amitriptyline and Nortriptyline in Plasma Following Overdose: A Liquid–Liquid Extraction Approach',
    dates:['Received 20 February 2026','Accepted 28 April 2026','Available online 15 May 2026'],
    hlLabel:'HIGHLIGHTS',highlights:['Alkaline liquid–liquid extraction of tricyclic antidepressants with MTBE.','GC-MS determination of amitriptyline and nortriptyline.','Recoveries exceeded 85% for both analytes.'],
    absTitle:'Abstract',abstract:'Tricyclic antidepressant overdose remains a major cause of drug-related cardiotoxicity. We describe an alkaline liquid–liquid extraction method using methyl tert-butyl ether (MTBE) for GC-MS determination of amitriptyline and its metabolite nortriptyline. Recoveries exceeded 85% for both analytes.',
    kwLabel:'Keywords',keywords:['Amitriptyline','GC-MS','Liquid–liquid extraction','Overdose'],
    section:'2. Materials and methods',sub:'2.3. Extraction procedure',
    method:[{text:'Plasma (500 µL) was alkalinized with 100 µL of 0.1 M NaOH in a screw-cap tube, and 2 mL of MTBE was added. Tubes were vortexed for 5 min. '},
     {text:'Phase separation was achieved by centrifugation at 3,000 rpm for 10 min at 4 °C using a swing-out rotor.',hl:true},
     {text:' The upper organic layer was transferred to a clean tube and evaporated under a gentle nitrogen stream.'}]},
   tr:{title:'Aşırı Doz Sonrası Plazmada Amitriptilin ve Nortriptilinin GC-MS ile Analizi: Sıvı-Sıvı Ekstraksiyon Yaklaşımı',
    dates:['Geliş: 20 Şubat 2026','Kabul: 28 Nisan 2026','Çevrimiçi: 15 Mayıs 2026'],
    hlLabel:'ÖNE ÇIKANLAR',highlights:['Trisiklik antidepresanların MTBE ile alkali sıvı-sıvı ekstraksiyonu.','Amitriptilin ve nortriptilinin GC-MS ile tayini.','Her iki analit için geri kazanım %85’in üzerinde.'],
    absTitle:'Özet',abstract:'Trisiklik antidepresan aşırı dozu, ilaca bağlı kardiyotoksisitenin önemli nedenlerinden biri olmaya devam etmektedir. Bu çalışmada amitriptilin ve metaboliti nortriptilinin GC-MS ile tayini için metil tert-bütil eter (MTBE) kullanılan alkali bir sıvı-sıvı ekstraksiyon yöntemi tanımlanmıştır. Her iki analit için geri kazanım %85’in üzerinde bulunmuştur.',
    kwLabel:'Anahtar kelimeler',keywords:['Amitriptilin','GC-MS','Sıvı-sıvı ekstraksiyon','Aşırı doz'],
    section:'2. Gereç ve yöntem',sub:'2.3. Ekstraksiyon işlemi',
    method:[{text:'500 µL plazma, vidalı kapaklı bir tüpte 100 µL 0,1 M NaOH ile alkali hale getirilmiş ve üzerine 2 mL MTBE eklenmiştir. Tüpler 5 dakika vortekslenmiştir. '},
     {text:'Fazların ayrılması, dönen (swing-out) rotor kullanılarak 4 °C’de 3.000 rpm’de 10 dakika santrifüj ile sağlanmıştır.',hl:true},
     {text:' Üstteki organik faz temiz bir tüpe aktarılmış ve hafif azot akımı altında uçurulmuştur.'}]}},
  /* tezgâh: 4 vidalı kapaklı tüp, MTBE buharı yüzünden basınç birikmiş (görsel ipucu yok); mikrotüp rotoru takılı, soğutulmamış */
  baslangic:{rotor:'mic',temp:22,tset:20,
   tupler:[{id:'P1',lab:'P1',ad:'P1 · plazma + MTBE',kind:'ea',tur:'Vidalı kapaklı tüp (plazma + NaOH + MTBE)',ml:2.6,kutle:6.5+.6*1.03+2*.74,gaz:true},{id:'P2',lab:'P2',ad:'P2 · plazma + MTBE',kind:'ea',tur:'Vidalı kapaklı tüp (plazma + NaOH + MTBE)',ml:2.6,kutle:6.5+.6*1.03+2*.74,gaz:true},
    {id:'P3',lab:'P3',ad:'P3 · plazma + MTBE',kind:'ea',tur:'Vidalı kapaklı tüp (plazma + NaOH + MTBE)',ml:2.6,kutle:6.5+.6*1.03+2*.74,gaz:true},{id:'P4',lab:'P4',ad:'P4 · plazma + MTBE',kind:'ea',tur:'Vidalı kapaklı tüp (plazma + NaOH + MTBE)',ml:2.6,kutle:6.5+.6*1.03+2*.74,gaz:true}]},
  hedef:{rotor:'buc',rpm:3000,dk:10,c:4},
  kontroller:[
   {id:'rotor',kaynak:'makale',tur:'kritik',iyi:'Dönen (swing-out) rotor kullanıldı',kotu:'Makalede dönen (swing-out) rotor yazıyor; tüpler başka bir rotorda santrifüjlendi.',ders:'senlle'},
   {id:'hiz',kaynak:'makale',tur:'kucuk',iyi:'Hız makaledeki gibi: 3.000 rpm',kotu:'Ayarlanan hız makaledekiyle uyuşmuyor.',ders:'senlle'},
   {id:'sure',kaynak:'makale',tur:'kucuk',iyi:'Süre makaledeki gibi: 10 dakika',kotu:'Süre yetersiz ya da makaledekiyle uyuşmuyor; emülsiyon tam ayrılmamış olabilir.',ders:'senlle'},
   {id:'sicaklik',kaynak:'makale',tur:'kucuk',iyi:'Sıcaklık makaledeki gibi: 4 °C',kotu:'Makalede santrifüj 4 °C’de yapılmış.',ders:'sensic'},
   {id:'gaz',kaynak:'ders',tur:'kritik',iyi:'Kapaklar gevşetilip gaz basıncı boşaltıldı',kotu:'Tüpte basınç birikti! Santrifüj sırasında kapak gevşedi ve MTBE sızdı. Numune kaybedildi.',ders:'senlle'},
   {id:'kapak',kaynak:'ders',tur:'kritik',iyi:'Gaz alındıktan sonra kapaklar yeniden sıkıldı',kotu:'Kapak gevşek kaldı; santrifüj sırasında sızıntı oluştu.',ders:'sensic'},
   {id:'onsogutma',kaynak:'ders',tur:'kucuk',iyi:'Cihaz önceden 4 °C’ye soğutuldu',kotu:'Cihaz soğumadan başlatıldı. Uçucu çözücü buharlaşmış olabilir.',ders:'sensic'},
   {id:'denge',kaynak:'ders',tur:'kritik',iyi:'Dört tüp karşılıklı yerleştirildi, rotor dengeliydi',kotu:'Rotor dengesiz! Santrifüj durduruldu.',ders:'senlle'},
   {id:'numune',kaynak:'ders',tur:'kucuk',iyi:'Dört tüpün hepsi santrifüjlendi',kotu:'Tüplerin hepsi santrifüjlenmedi.',ders:'senlle'}]}
 },
 /* ilgili derslerin adları (rapordaki kısayollar için) */
 dersAd:{senkan:'Kan: plazma ayırma',senlle:'Sıvı-sıvı ekstraksiyon',senepp:'Eppendorf: protein çöktürme',sensic:'Sıcaklık, ön soğutma ve kapak kontrolü',sentani:'Cihazı tanıma'}
};
})();
