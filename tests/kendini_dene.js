// Kendini Dene testi: santrifüj (TL-01…03), pipet (TL-0x-P) ve terazi (TL-0x-T) görevlerini önce doğru, sonra hatalı yapar;
// değerlendirmeyi denetler.
// Bu makinede 3B yavaş olduğu için ön soğutma ve santrifüj süresi testte hızlandırılır (fizik değil, değerlendirme sınanır).
// Kullanım: node tests/kendini_dene.js            (hepsi)
//           node tests/kendini_dene.js TL-02      (tek görev)
const { chromium } = require('playwright');
const { sunucuAc, tarayiciAc, yonlendir } = require('./ortak.js');

const DERSLER = ['sentani', 'senkan', 'senlle', 'senepp', 'sensic', 'piptani', 'pipsu', 'pipkan', 'pipstok', 'pipdcm', 'terani', 'terkal', 'ter10', 'spetani', 'spesart', 'speyuk', 'speelu'];
/* pipet: sayfa içinde çalışan yardımcılar (uç tak, çek, boşalt, at). mod: 'ileri' | 'ters' */
const PIPYARD = `
window.__u = ms => new Promise(r => setTimeout(r, ms));
window.__bekle = async f => { for (let i = 0; i < 400 && !f(); i++) await __u(50) };
window.__ucTak = async () => { go('tips'); await __bekle(() => S.tip && !S.anim) };
window.__ucAt = async () => { go('waste'); eject(); await __bekle(() => !S.tip) };
window.__birak = async () => { slowRelease(); await __bekle(() => S.depth <= 0.001) };
window.__aktar = async (kay, hed, mod) => {
  kdGit(kay); setDepth(mod === 'ters' ? 1.2 : 1); immerse('sh'); await __birak();
  if (mod === 'ters') for (let k = 0; k < 2; k++) { setDepth(1.2); await __birak(); } /* uçucu çözücü: 2 kez ön ıslatma */
  withdraw();
  kdGit(hed); immerse('sh'); setDepth(1); if (mod !== 'ters') setDepth(1.2); withdraw(); await __birak();
};`;

/* terazi: sayfa içinde çalışan yardımcılar. Kararlı değer için kapılar kapalı ve 2,2 sn dokunulmamış olmalı (gerçek süre). */
const TERYARD = `
window.__u = ms => new Promise(r => setTimeout(r, ms));
window.__bekle = async (f, n = 600) => { for (let i = 0; i < n && !f(); i++) await __u(50) };
window.__kapiAc = async () => { if (!S.tR) sensor('R'); await __bekle(() => S.doorR > .9) };
window.__kapiKapat = async () => { if (S.tL) sensor('L'); if (S.tR) sensor('R'); await __bekle(() => S.doorL < .05 && S.doorR < .05); await __bekle(() => stable()) };
window.__duzle = async () => { for (let i = 0; i < 30 && !levelOk(); i++) { const g = sugg(); foot(g[0], g[1]) } };
window.__kalibre = async () => { await __kapiKapat(); calibrate(); await __bekle(() => !S.calRun && S.cal, 200) };
window.__kaydet = async () => { const n = S.kayit.length; key('s'); await __bekle(() => S.kayit.length > n) };
/* bir maddeyi tart: kayık koy, dara, spatulayla hedefe yaklaş, kaydet, kayığı al, balon jojeye boşalt */
window.__tart = async (std, hedef, balon, o = {}) => {
  if (!o.ayniKayik) { await __kapiAc(); item(o.kayik || 'al'); panTap(); await __kapiKapat(); if (!o.daraYok) { key('t'); await __bekle(() => tareOk()) } }
  if (!o.ayniSpatula) item('sh'); kdSise(std); await __kapiAc();
  const hd = S.powder + hedef; while (S.powder < hd - .05) { S.sp = hd - S.powder > .6 ? 'bol' : 'az'; panTap() }
  if (!o.spatulaKalsin) item('kir');
  if (o.acikKaydet) { const n = S.kayit.length; key('s'); await __kapiKapat(); await __bekle(() => S.kayit.length > n) } else { await __kapiKapat(); await __kaydet() }
  if (o.aktarma) return; await __kapiAc(); panTap(); kdBalon(balon);
};`;

/* SPE: sayfa içinde çalışan yardımcılar. Süre 60× hızlıdır; akış ve kurutma simülasyon zamanıyla ölçülür. */
const SPEYARD = `
window.__u = ms => new Promise(r => setTimeout(r, ms));
window.__bekle = async (f, n = 2400) => { for (let i = 0; i < n && !f(); i++) await __u(50) };
window.T = window.__speTest; window.K = window.__speKD;
window.__one = async on => { if (S.pulled !== on) { await __bekle(() => !S.busy && S.headT <= 0.001); T.togglePull(); await __bekle(() => !S.busy) } };
/* kafayı indir, verilen modda geçir, kartuşlar boşalınca gazı kapat ve kafayı kaldır */
window.__gecir = async (mod = 'adj') => { await __one(false); if (!S.headDown) ikiAnahtar(); await __bekle(() => S.headT >= 1); setMode(mod);
  await __bekle(() => K.carts.slice(0, S.nCart).every(c => c.where !== 'rack' || cartVol(c) < 0.002)); setMode('off'); ikiAnahtar(); await __bekle(() => S.headT <= 0.001); await __one(true) };
/* görevde çözeltiler de P5000 ile (3 mL): aynı çözücüde aynı uç, farklısında yeni uç; kartuşa boş yer ve makaledeki kalan
   miktar kadar verilir, pipette kalan şişesine geri bırakılır (v yalnız okunurluk için: sınırı sayfa uygular) */
window.__ver = async (id, v) => { await __one(true); if (!(S.hand && S.hand.type === 'pip')) { S.hand = null; T.pipetAl() }
  if (!S.hand.uc) T.ucTak(); else if (S.hand.uc.kim && S.hand.uc.kim !== 's:' + id) { T.ucAt(); T.ucTak() }
  for (let k = 0; k < S.nCart; k++) { if (S.hand.vol < 0.01) T.aspirate(id); T.dispense(k) } if (S.hand.vol > 0.005) T.aspirate(id) };
window.__tur = async (id, v, n, mod) => { for (let i = 0; i < n; i++) { await __ver(id, v); await __gecir(mod) } };
/* örneği pipetle kendi kartuşuna (her örnekte yeni uç), 3 + 3 + 3 + 1 mL */
window.__yukle = async (mod, n) => { if (S.hand && S.hand.type === 'pip') { if (S.hand.uc) T.ucAt() } else { S.hand = null; T.pipetAl() } for (let p = 0; p < (n || 4); p++) { await __one(true); for (let k = 0; k < S.nCart; k++) { if (S.hand.uc) T.ucAt(); T.ucTak(); T.aspirate('n' + (k + 1)); T.dispense(k) } await __gecir(mod) } if (S.hand.uc) T.ucAt(); T.pipetAl() };
window.__kurut = async (psi, dk) => { if (S.hand && S.hand.type === 'pip' && S.hand.uc) T.ucAt(); await __one(false); ikiAnahtar(); await __bekle(() => S.headT >= 1); T.setReg('max', psi); setMode('max'); const t0 = S.time; await __bekle(() => S.time - t0 >= dk * 60); setMode('off'); ikiAnahtar(); await __bekle(() => S.headT <= 0.001); await __one(true) };
/* MCX: her örnek tüpüne 1 mL %4 H₃PO₄ (pipetle; tüp başına sınır sayfada), sonra pH ölç penceresiyle her örneği oku ve şeridi at */
window.__asit = async () => { await __one(true); if (!(S.hand && S.hand.type === 'pip')) { S.hand = null; T.pipetAl() } if (S.hand.uc) T.ucAt(); T.ucTak();
  for (let k = 0; k < S.nCart; k++) { if (S.hand.vol < 0.01) T.aspirate('h3po4'); T.aspirate('n' + (k + 1)) } if (S.hand.vol > 0.005) T.aspirate('h3po4'); T.ucAt() };
/* örnek tüplerine pipetle reaktif (sise: h3po4, fa, naoh); n = her örnek için tıklama sayısı (TL-01: 0,5 mL, TL-04: 1 mL) */
window.__katki = async (sise, n) => { await __one(true); if (!(S.hand && S.hand.type === 'pip')) { S.hand = null; T.pipetAl() } if (S.hand.uc) T.ucAt(); T.ucTak();
  for (let k = 0; k < S.nCart; k++) for (let i = 0; i < n[k]; i++) { if (S.hand.vol < 0.01) T.aspirate(sise); T.aspirate('n' + (k + 1)) } if (S.hand.vol > 0.005) T.aspirate(sise); T.ucAt() };
window.__asitP = n => __katki('h3po4', n);
/* vorteks: her örnek tüpünü al, vortekse tıkla, karışmasını bekle (asit/baz eklendikten sonra pH ölçmeden ve yüklemeden önce) */
window.__vtx = async () => { if (S.hand && S.hand.type === 'pip' && !S.hand.uc && S.hand.vol < 0.005) S.hand = null;
  for (let k = 0; k < S.nCart; k++) { K.kdNtupAl(K.srcById['n' + (k + 1)]); K.kdVorteks(); await __bekle(() => !S.kdVtx && !S.hand); if (K.srcById['n' + (k + 1)].kdKar === false) throw new Error('vorteks: örnek karışmadı') } };
/* temiz elüsyon tüplerini tezgâhtaki raftan alıp kartuşların altına (toplama rafı) koy */
window.__etup = () => { for (let k = 0; k < S.nCart; k++) { S.hand = { type: 'etup', j: k }; K.kdTupYerlestir(K.carts[k].hole, k); if (S.kdTup[K.carts[k].hole] !== k) throw new Error('tüp toplama rafına konmadı') } };
window.__phB = beklenen => { const p = [1, 2, 3].map(k => K.kdPhGercek(K.srcById['n' + k])).join(); if (p !== beklenen) throw new Error('pH beklenen ' + beklenen + ' değil: ' + p) };
/* pH ölç: şerit al, tezgâhta örnek tüpüne tıkla (elde boş pipet olsa da şerit daldırılır), oku, kaydet, at */
window.__ph = async () => { for (let k = 0; k < S.nCart; k++) { K.phSeritAl(); T.aspirate('n' + (k + 1)); if (!S.kdPh.dip) throw new Error('pH: tüpe tıklayınca şerit daldırılmadı');
  await __bekle(() => S.kdPh.serit && S.kdPh.serit.st === 'islak');
  S.kdPh.yuz = S.kdPh.serit.ph <= 7 ? 'on' : 'arka'; S.kdPh.sec = S.kdPh.serit.ph; K.phKaydet(); K.phAt() } };
window.__kartus = async tip => { setSpeed(60); await __one(true); for (let k = 0; k < S.nCart; k++) { K.takeCart(tip); K.placeNext() } };`;

/* her görev için doğru ve hatalı yapılış (sayfa işlevleriyle) */
const YOL = {
  'TL-01': {
    rotor: 'buc', rpm: 3500,
    dogru: () => { [['CUM', 0], ['CMT', 8], ['PAZ', 1], ['D1', 9]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    // hacmi farklı denge tüpü (6 mL): dengesizlik, cihaz durur → kritik
    hatali: () => { [['CUM', 0], ['CMT', 8], ['PAZ', 1], ['D2', 9]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    beklenen: ['denge'],
  },
  'TL-02': {
    rotor: 'mic', rpm: 13000,
    dogru: () => { kapakSik('QCH'); [['HASTA', 0], ['QCL', 8], ['QCH', 16]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    // QC-H'nin kapağı gevşek kalır: sızıntı → kritik
    hatali: () => { [['HASTA', 0], ['QCL', 8], ['QCH', 16]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    beklenen: ['kapak'],
  },
  'TL-03': {
    rotor: 'buc', rpm: 3000,
    dogru: () => { ['P1', 'P2', 'P3', 'P4'].forEach(t => { kapakGevset(t); kapakSik(t) }); [['P1', 0], ['P2', 8], ['P3', 4], ['P4', 12]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    // gaz basıncı boşaltılmaz: sızıntı → kritik
    hatali: () => { [['P1', 0], ['P2', 8], ['P3', 4], ['P4', 12]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    beklenen: ['gaz'],
  },
  /* ---- pipet ---- */
  'TL-01-P': {
    pipet: true,
    dogru: `choosePip('P200'); setVol(50); ['CUM','CMT','PAZ','IS'].forEach(kdKapak);
      for (const t of ['CUM','CMT','PAZ']) { await __ucTak(); await __aktar('IS', t, 'ters'); await __ucAt(); }
      ['CUM','CMT','PAZ','IS'].forEach(kdKapak);`,
    // P1000 ile 50 µL'ye zorlama (aralık dışı) + PAZ'a ekleme yok + aynı uç
    hatali: `choosePip('P1000'); setVol(50); ['CUM','CMT','IS'].forEach(kdKapak); await __ucTak();
      for (const t of ['CUM','CMT']) await __aktar('IS', t, 'ileri'); await __ucAt();`,
    beklenen: ['aralik', 'eksiksiz', 'ucReaktif', 'teknik:is', 'kapak'],
  },
  'TL-02-P': {
    pipet: true,
    dogru: `['HASTA','QCL','QCH','T-HASTA','T-QCL','T-QCH','ACN'].forEach(kdKapak); choosePip('P200'); setVol(200);
      for (const [a, b] of [['HASTA','T-HASTA'],['QCL','T-QCL'],['QCH','T-QCH']]) { await __ucTak(); await __aktar(a, b, 'ileri'); await __ucAt(); }
      choosePip('P1000'); setVol(600);
      for (const b of ['T-HASTA','T-QCL','T-QCH']) { await __ucTak(); await __aktar('ACN', b, 'ters'); await __ucAt(); }
      ['T-HASTA','T-QCL','T-QCH'].forEach(kdKapak);`,
    // HASTA ile QC-L yer değiştirir, aynı uçla iki örnek
    hatali: `['HASTA','QCL','QCH','T-HASTA','T-QCL','T-QCH','ACN'].forEach(kdKapak); choosePip('P200'); setVol(200);
      await __ucTak(); await __aktar('HASTA','T-QCL','ileri'); await __aktar('QCL','T-HASTA','ileri'); await __ucAt();
      await __ucTak(); await __aktar('QCH','T-QCH','ileri'); await __ucAt();
      choosePip('P1000'); setVol(600);
      for (const b of ['T-HASTA','T-QCL','T-QCH']) { await __ucTak(); await __aktar('ACN', b, 'ters'); await __ucAt(); }
      ['T-HASTA','T-QCL','T-QCH'].forEach(kdKapak);`,
    beklenen: ['dogruTup', 'ucNumune'],
  },
  'TL-03-P': {
    pipet: true,
    dogru: `['P1','P2','P3','P4','T-P1','T-P2','T-P3','T-P4','NAOH','MTBE'].forEach(kdKapak); choosePip('P1000'); setVol(500);
      for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('P'+n, 'T-P'+n, 'ileri'); await __ucAt(); }
      choosePip('P200'); setVol(100);
      for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('NAOH', 'T-P'+n, 'ileri'); await __ucAt(); }
      choosePip('P1000'); setVol(1000);
      for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('MTBE', 'T-P'+n, 'ters'); await __ucAt(); await __ucTak(); await __aktar('MTBE', 'T-P'+n, 'ters'); await __ucAt(); }
      ['T-P1','T-P2','T-P3','T-P4'].forEach(kdKapak);`,
    // MTBE tek seferde 1000 µL (toplam 1 mL) ve ileri pipetaj; MTBE plazmadan önce
    hatali: `['P1','P2','P3','P4','T-P1','T-P2','T-P3','T-P4','NAOH','MTBE'].forEach(kdKapak); choosePip('P1000'); setVol(1000);
      for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('MTBE', 'T-P'+n, 'ileri'); await __ucAt(); }
      setVol(500); for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('P'+n, 'T-P'+n, 'ileri'); await __ucAt(); }
      choosePip('P200'); setVol(100); for (const n of ['1','2','3','4']) { await __ucTak(); await __aktar('NAOH', 'T-P'+n, 'ileri'); await __ucAt(); }
      ['T-P1','T-P2','T-P3','T-P4'].forEach(kdKapak);`,
    beklenen: ['hacim:mtbe', 'teknik:mtbe', 'sira'], kritikYok: true, /* bu hataların hepsi küçük hata */
  },
  /* ---- SPE ---- */
  'TL-01-S': {
    spe: true,
    // pH ölç (9, 8, 9) → 0,5 mL'lik eklemelerle 6–7'ye (CUM 1 mL, CMT 0,5 mL, PAZ 1 mL) → tekrar ölç → devam
    dogru: `await __kartus('hlb'); T.setReg('adj', 5); await __ph(); await __asitP([2, 1, 2]); await __vtx(); await __ph();
      const p = [1, 2, 3].map(k => K.kdPhGercek(K.srcById['n' + k])); if (p.join() !== '7,7,7') throw new Error('pH 0,5 mL eklemelerle beklenen 7,7,7 değil: ' + p.join());
      await __tur('meoh', 3, 3); await __tur('water', 3, 3); await __yukle();
      await __tur('water', 3, 3); await __tur('mix', 1.5, 1); await __kurut(20, 10); __etup(); await K.swapRacks(); T.setReg('adj', 3); await __tur('meoh', 3, 1);`,
    // ADJ 15 psi'de kalır (yükleme > 3 mL/dk), yıkamada 4:1 yerine metanol, toplama rafına geçilmez
    // pH paneli kapatma: yeni şerit kutuya döner; daldırma sürerken kapanmaz; kullanılmış şerit tezgâhta kalır (serit hatası).
    // pH ölçülmeden ve asit eklenmeden (pH 9/8/9) yüklenir
    hatali: `await __kartus('hlb'); const X = () => document.querySelector('#phX').click(), P = S.kdPh;
      P.ac = true; render(); K.phSeritAl(); X(); if (P.ac || P.serit || P.tezgah) throw new Error('kapatma: yeni şerit kutuya dönmedi');
      P.ac = true; render(); K.phSeritAl(); K.phDaldir('n1'); X(); if (!P.ac || !P.dip) throw new Error('kapatma: daldırma sürerken pencere kapandı');
      await __bekle(() => P.serit && P.serit.st === 'islak'); X(); if (P.ac || P.serit || P.tezgah !== 1) throw new Error('kapatma: kullanılmış şerit tezgâha kalmadı');
      // formik asit yarı etkiyle düşürür (CUM 1 mL: 9 → 8); CMT'ye fazla H₃PO₄ (2 mL: 8 → 4), 0,1 M NaOH ile geri (1 mL: → 6)
      await __katki('fa', [2, 0, 0]); await __katki('h3po4', [0, 4, 0]); __phB('8,4,9'); await __katki('naoh', [0, 2, 0]); __phB('8,6,9');
      await __tur('meoh', 3, 3); await __tur('water', 3, 3); await __yukle();
      await __tur('water', 3, 3); await __tur('meoh', 1.5, 1); await __kurut(20, 10); await __tur('meoh', 3, 1);`,
    beklenen: ['kacak', 'yukAkis', 'zayifYikama', 'toplama', 'yikama', 'phKontrol', 'phHedef', 'serit', 'yanlisAsit', 'bazDuzeltme', 'vorteks'],
  },
  'TL-04-S': {
    spe: true,
    dogru: `await __kartus('mcx'); T.setReg('adj', 5); await __asit(); await __vtx(); await __ph(); await __tur('meoh', 3, 1); await __tur('water', 3, 1); await __yukle(undefined, 1);
      await __tur('fa', 3, 1); await __tur('meoh', 3, 1); await __kurut(20, 10); for (let k = 0; k < S.nCart; k++) K.kdTupKoy(k, k); await K.swapRacks(); T.setReg('adj', 3); await __tur('amo', 1.5, 2);`,
    // fosforik asit ve pH kontrolü yok, ikinci yıkamada (eski) amonyaklı metanol, elüsyonda 3 gün önce hazırlanmış şişe
    // VAKA'ya fosforik yerine 1 mL %2 formik asit: pH 5 → 3 (formik asit de düşürür, küçük hata)
    hatali: `await __kartus('mcx'); T.setReg('adj', 5); await __katki('fa', [1, 0, 0]); __phB('3,5,5'); await __tur('meoh', 3, 1); await __tur('water', 3, 1); await __yukle(undefined, 1);
      await __tur('fa', 3, 1); await __tur('amo3', 3, 1); await __kurut(20, 10); for (let k = 0; k < S.nCart; k++) K.kdTupKoy(k, k); await K.swapRacks(); T.setReg('adj', 3); await __tur('amo3', 1.5, 2);`,
    beklenen: ['asit', 'phKontrol', 'zayifYikama', 'taze', 'yanlisAsit', 'vorteks'],
  },
  /* ---- terazi ---- */
  'TL-02-T': {
    terazi: true,
    // eski kayığı kaldır (yığına geri koy), yeni alüminyum kayıkla 1,00 mg
    dogru: `await __kapiAc(); panTap(); item('al'); kdSise('MDMB'); await __tart('MDMB', 1.00, 'F-MDMB'); kdSise('MDMB'); await __kapiKapat();`,
    // eski kayıkta darasız tartım, kapı açıkken kayıt, şişe açık kalır
    hatali: `kdSise('MDMB'); await __tart('MDMB', 1.00, 'F-MDMB', { ayniKayik: true, acikKaydet: true });`,
    beklenen: ['kefe', 'dara', 'kapi', 'sise'],
  },
  'TL-03-T': {
    terazi: true,
    dogru: `await __duzle(); await __kalibre(); setUnit('mg'); kdSise('AMI'); kdSise('NOR');
      await __tart('AMI', 1.13, 'F-AMI'); await __tart('NOR', 1.14, 'F-NOR'); kdSise('AMI'); kdSise('NOR');`,
    // seviye, kalibrasyon ve birim yok; aynı spatula; AMI NOR balonuna, NOR AMI balonuna
    hatali: `kdSise('AMI'); kdSise('NOR'); await __tart('AMI', 1.13, 'F-NOR', { spatulaKalsin: true }); await __tart('NOR', 1.14, 'F-AMI', { ayniSpatula: true }); kdSise('AMI'); kdSise('NOR');`,
    beklenen: ['seviye', 'birim', 'spatula', 'balon'], /* seviyeye hiç dokunulmadığı için kalibrasyon bozulmaz */
  },
  'TL-01-T': {
    terazi: true,
    dogru: `await __kapiKapat(); await __duzle(); await __kalibre(); setUnit('mg'); ['BE','METH','MDMA'].forEach(kdSise);
      await __tart('BE', 1.00, 'F-BE'); await __tart('METH', 1.00, 'F-METH'); await __tart('MDMA', 1.00, 'F-MDMA'); ['BE','METH','MDMA'].forEach(kdSise);`,
    // plastik kayık, kokain ampulüne spatula, BE ile METH aynı kayıkta, MDMA hiç tartılmaz
    hatali: `await __kapiKapat(); await __duzle(); await __kalibre(); setUnit('mg'); ['BE','METH'].forEach(kdSise); item('sh'); kdSise('COC'); item('kir');
      await __tart('BE', 1.00, 'F-BE', { kayik: 'pl', aktarma: true }); await __tart('METH', 1.00, 'F-METH', { ayniKayik: true }); ['BE','METH'].forEach(kdSise);`,
    beklenen: ['ampul', 'kayikTur', 'kayikYeni', 'aktarim'],
  },
};

async function gorevYap(tarayici, port, gid, dogru) {
  const y = YOL[gid];
  const s = await tarayici.newPage({ viewport: { width: 1366, height: 768 } });
  const hatalar = [];
  s.on('pageerror', e => hatalar.push(e.message));
  await yonlendir(s);
  await s.addInitScript(d => { const o = {}; d.forEach(k => o[k] = { bitti: 1 }); localStorage.setItem('toksilab_ders_v1', JSON.stringify(o)); localStorage.setItem('toksilab_kendini_dene_v1', JSON.stringify({ g: {}, tebrik: { santrifuj: 1 } })) }, DERSLER);
  if (y.spe) {
    await s.goto(`http://localhost:${port}/spe_pilot.html?kd=${gid}&tek=1`, { waitUntil: 'load' });
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && window.__speKD && S.nCart === 3 && window.KD_CIHAZ.durum(), null, { timeout: 120000 });
    await s.evaluate(SPEYARD);
    await s.evaluate(`(async () => { ${dogru ? y.dogru : y.hatali} })()`);
    return sonuclandir(s, gid, dogru, y, hatalar);
  }
  if (y.terazi) {
    await s.goto(`http://localhost:${port}/terazi_pilot.html?kd=${gid}&tek=1`, { waitUntil: 'load' });
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.task === 'kd' && S.kd, null, { timeout: 120000 });
    await s.evaluate(TERYARD);
    await s.evaluate(`(async () => { ${dogru ? y.dogru : y.hatali} })()`);
    return sonuclandir(s, gid, dogru, y, hatalar);
  }
  if (y.pipet) {
    await s.goto(`http://localhost:${port}/pipet_pilot.html?kd=${gid}&tek=1`, { waitUntil: 'load' });
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.kap, null, { timeout: 120000 });
    await s.evaluate(PIPYARD);
    await s.evaluate(`(async () => { ${dogru ? y.dogru : y.hatali} })()`);
    return sonuclandir(s, gid, dogru, y, hatalar);
  }
  await s.goto(`http://localhost:${port}/santrifuj_pilot.html?kd=${gid}&tek=1`, { waitUntil: 'load' });
  await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.set === 'kd', null, { timeout: 120000 });
  // yavaş makine: santrifüj süresi atlanır
  await s.evaluate(() => setInterval(() => { if (S.phase === 'run' && S.left > 2) { S.elapsed += S.left - 1; S.left = 1 } }, 300));
  const bekle = (f, ms = 300000) => s.waitForFunction(f, null, { timeout: ms, polling: 500 });
  // ortak hazırlık: kapak aç, doğru rotoru tak, 4 °C, (doğruda) ön soğutma
  await s.evaluate(([rot, dg]) => { toggleLid(); let n = 0; while (S.rotor !== rot && n++ < 3) changeRotor(); for (let i = 0; i < 16; i++) spinStep('c', -1); if (dg) { toggleLid(); onSogutma() } }, [y.rotor, dogru]);
  if (dogru) { await s.waitForTimeout(3000); await s.evaluate(() => { S.temp = S.tset + .3; toggleLid() }) }
  await s.evaluate(`(${(dogru ? y.dogru : y.hatali).toString()})()`);
  await s.evaluate(r => { if (S.lid === 'open') toggleLid(); setRpm(r); S.sec = 600; render(); start() }, y.rpm);
  // hatalı yolda cihaz dengesizlikten durabilir: o zaman denge tüpü düzeltilip yeniden çalıştırılır
  await bekle(() => S.phase === 'idle' && KD_CIHAZ.kosuSay() >= 1);
  if (!(await s.evaluate(() => KD_CIHAZ.degerlenir()))) {
    await s.evaluate(() => { toggleLid(); const d = S.tray.find(t => t.id === 'D2' && t.where != null); if (d) { const k = d.where; slot(k); pickTube('D1'); slot(k) } toggleLid(); start() });
    await bekle(() => S.phase === 'idle' && KD_CIHAZ.degerlenir());
  }
  return sonuclandir(s, gid, dogru, y, hatalar);
}
async function sonuclandir(s, gid, dogru, y, hatalar) {
  const r = await s.evaluate(g => { const r = KD_CIHAZ.degerlendir(); KD.rapor(g, r); return { m: r.makale, d: r.ders, kritik: r.kritik, yanlis: r.satir.filter(x => !x.ok).map(x => x.id), ayr: r.satir.filter(x => !x.ok && x.ayrinti).map(x => x.id + ': ' + x.ayrinti), kayit: KD.kayit().g[g] } }, gid);
  const raporVar = await s.evaluate(() => !!document.querySelector('#kdO .kdR'));
  await s.close();
  const sorun = [];
  if (hatalar.length) sorun.push('sayfa hatası: ' + hatalar[0]);
  if (!raporVar) sorun.push('rapor açılmadı');
  if (dogru) {
    if (r.kritik || r.m.ok !== r.m.top || r.d.ok !== r.d.top) sorun.push('doğru yapıldığı hâlde eksik puan: ' + r.yanlis.join(', ') + (r.ayr.length ? ' (' + r.ayr.join(' | ') + ')' : ''));
    if (!r.kayit || !r.kayit.tamam) sorun.push('tamamlandı kaydı yok');
  } else {
    if (!r.kritik && !y.kritikYok) sorun.push('kritik hata bekleniyordu');
    if (r.kritik && y.kritikYok) sorun.push('kritik hata beklenmiyordu');
    y.beklenen.forEach(id => { if (r.yanlis.indexOf(id) < 0) sorun.push('“' + id + '” hatası bulunmadı') });
    if (r.kayit && r.kayit.tamam && !y.kritikYok) sorun.push('kritik hatalı görev tamamlandı sayıldı');
  }
  return { gid, dogru, r, sorun };
}

(async () => {
  const sec = process.argv.slice(2).filter(x => YOL[x]);
  const liste = sec.length ? sec : Object.keys(YOL);
  const { sunucu, port } = await sunucuAc();
  const tarayici = await tarayiciAc(chromium);
  let kotu = 0;
  const yollar = process.env.YOL === 'hatali' ? [false] : process.env.YOL === 'dogru' ? [true] : [true, false];
  for (const gid of liste) for (const dogru of yollar) {
    const t0 = Date.now();
    let x;
    try { x = await gorevYap(tarayici, port, gid, dogru) } catch (e) { x = { gid, dogru, sorun: [String(e.message || e).split('\n')[0]] } }
    const sn = Math.round((Date.now() - t0) / 1000);
    if (x.sorun.length) { kotu++; console.log(`✗ ${gid} ${dogru ? 'doğru' : 'hatalı'} yol  (${sn} sn)`); x.sorun.forEach(m => console.log('    ' + m)) }
    else console.log(`✓ ${gid} ${dogru ? 'doğru' : 'hatalı'} yol  (${sn} sn)  · 📄 ${x.r.m.ok}/${x.r.m.top} · 🎓 ${x.r.d.ok}/${x.r.d.top}${x.r.yanlis.length ? ' · hatalar: ' + x.r.yanlis.join(', ') : ''}`);
  }
  await tarayici.close(); sunucu.close();
  console.log(`\n${liste.length * yollar.length - kotu}/${liste.length * yollar.length} senaryo beklendiği gibi.`);
  process.exit(kotu ? 1 : 0);
})();
