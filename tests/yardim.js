// Pipet ve terazi Kendini Dene sayfalarında çalışan test yardımcıları (tests/kendini_dene.js ve tests/zincir.js ortak kullanır).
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

module.exports = { PIPYARD, TERYARD };
