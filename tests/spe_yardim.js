// SPE Kendini Dene sayfasında çalışan test yardımcıları (tests/kendini_dene.js ve tests/zincir.js ortak kullanır).
// Süre 60× hızlıdır; akış ve kurutma simülasyon zamanıyla ölçülür.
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
module.exports = { SPEYARD };
