// Zincir (tam protokol) testi: zincirleri ana sayfadan başlatır, adımları sırayla gerçekten yapar; örneklerin bir adımdan
// ötekine taşındığını ve sondaki birleşik raporu denetler.
// TL-01 (santrifüj → pipet → SPE, ~10 dk): santrifüjde CMT'nin kapağı gevşek → CMT sızar (Şüpheli); pipette PAZ'a iç standart
//   eklenmez (Geçersiz); CUM her adımda doğru (Güvenilir).
// TL-02 (terazi → pipet → santrifüj, ~6 dk): tartım doğru yapılır (stok sapması ≤ %2 ise HASTA Güvenilir, değilse Şüpheli);
//   QC-H'ye 600 yerine 500 µL ACN (Şüpheli: derişim %20 yüksek); QC-L vortekslenmez (Şüpheli).
// Kullanım: node tests/zincir.js            (ikisi)
//           node tests/zincir.js TL-02      (tek zincir)
const { chromium } = require('playwright');
const { sunucuAc, tarayiciAc, yonlendir } = require('./ortak.js');
const { SPEYARD } = require('./spe_yardim.js');
const { PIPYARD, TERYARD } = require('./yardim.js');

const DERSLER = ['sentani', 'senkan', 'senlle', 'senepp', 'sensic', 'sensira', 'piptani', 'pipsu', 'pipkan', 'pipstok', 'pipdcm', 'pipsira', 'spetani', 'spesart', 'speyuk', 'speelu', 'terani', 'terkal', 'ter10', 'tersira'];
const defter = (s, zid) => s.evaluate(z => JSON.parse(localStorage.getItem('toksilab_zincir_v1')).z[z], zid);

async function sahne(tarayici, port, zid, govde) {
  const s = await tarayici.newPage({ viewport: { width: 1366, height: 768 } });
  const hatalar = [], sorun = [];
  s.on('pageerror', e => hatalar.push(e.message));
  await yonlendir(s);
  // dersler bitmiş; zincir defteri sayfalar arasında korunur
  await s.addInitScript(d => { if (localStorage.getItem('toksilab_zincir_test')) return; localStorage.setItem('toksilab_zincir_test', '1'); localStorage.setItem('toksilab_gizliGoster', '1');
    const o = {}; d.forEach(k => o[k] = { bitti: 1 }); localStorage.setItem('toksilab_ders_v1', JSON.stringify(o)) }, DERSLER);
  const tikla = async sel => { await s.waitForSelector(sel, { timeout: 60000 }); await s.click(sel) };
  const ctx = {
    s, sorun, tikla,
    adim: m => console.log(`· ${zid} · ${m}`),
    /* "✅ Bu adımı bitir" → onay → geçiş kartı → sıradaki sayfa */
    bitir: async sonraki => {
      await s.waitForFunction(() => { const b = document.querySelector('#kdDegB'); return b && !b.disabled && /adımı bitir/.test(b.textContent) }, null, { timeout: 10000 });
      await s.click('#kdDegB'); await tikla('#kdO [data-e]');
      if (!sonraki) return;
      await s.waitForSelector('#kdO .kdT .zS', { timeout: 10000 });
      await Promise.all([s.waitForURL(sonraki, { timeout: 60000 }), s.click('#kdO [data-e]')]);
    },
    rapor: async () => {
      await s.waitForSelector('#kdO .kdR', { timeout: 20000 });
      return s.evaluate(() => ({ sat: [...document.querySelectorAll('#kdO .r-def tbody tr')].map(t => t.textContent), sk: [...document.querySelectorAll('#kdO .r-sk b')].map(b => b.textContent) }));
    },
  };
  try {
    // ana sayfa → Kendini Dene → Tam protokol → makale → başlat
    await s.goto(`http://localhost:${port}/index.html#kendini`, { waitUntil: 'load' });
    await tikla(`#kdO [data-z="${zid}"]`);
    await tikla('#kdO [data-mk]');
    const isaret = await s.$$eval('#kdO .kdM mark', L => L.length);
    if (isaret < 3) sorun.push('zincir makalesinde ' + isaret + ' işaretli cümle var (en az 3 olmalı)');
    await govde(ctx);
    const def = await s.evaluate(() => JSON.parse(localStorage.getItem('toksilab_zincir_v1')));
    if (!def.z[zid].bitti || !def.en[zid]) sorun.push('zincir bitti/en iyi kaydı yok');
  } catch (e) { sorun.push(String(e.message || e).split('\n')[0]) }
  if (hatalar.length) sorun.push('sayfa hatası: ' + hatalar[0]);
  await s.close();
  return sorun;
}

/* santrifüj sayfasında: hızlandırılmış süre, doğru rotor, 4 °C, ön soğutma */
async function santrifujHazirla(s, rotor) {
  await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.set === 'kd' && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
  await s.evaluate(() => setInterval(() => { if (S.phase === 'run' && S.left > 2) { S.elapsed += S.left - 1; S.left = 1 } }, 300));
  await s.evaluate(r => { toggleLid(); let n = 0; while (S.rotor !== r && n++ < 3) changeRotor(); if (window.somunSik) somunSik(); for (let i = 0; i < 16; i++) spinStep('c', -1); toggleLid(); onSogutma() }, rotor);
  await s.waitForTimeout(3000);
  await s.evaluate(() => { S.temp = S.tset + .3; toggleLid() });
}

const ZINCIR = {
  'TL-01': async ({ s, sorun, adim, bitir, rapor }) => {
    await Promise.all([s.waitForURL(/santrifuj_pilot\.html\?kd=TL-01&zincir=TL-01/, { timeout: 60000 }), s.click('#kdO [data-bas]')]);
    // santrifüj: doğru yapılır ama CMT'nin kapağı gevşek kalır
    await santrifujHazirla(s, 'buc');
    await s.evaluate(() => { kapakGevset('CMT'); [['CUM', 0], ['CMT', 8], ['PAZ', 1], ['D1', 9]].forEach(([t, k]) => { pickTube(t); slot(k) }); toggleLid(); setRpm(3500); S.sec = 600; render(); start() });
    await s.waitForFunction(() => S.phase === 'idle' && KD_CIHAZ.degerlenir(), null, { timeout: 300000, polling: 500 });
    await bitir(/pipet_pilot\.html\?kd=TL-01-P&zincir=TL-01/);
    let def = await defter(s, 'TL-01');
    if (def.adim !== 1) sorun.push('santrifüjden sonra defterde adım ' + def.adim);
    if (!(def.ornek.CMT.ml < 10 && def.ornek.CMT.sizinti)) sorun.push('CMT sızıntısı deftere geçmedi: ' + JSON.stringify(def.ornek.CMT));
    if (def.ornek.CUM.olay.length) sorun.push('CUM için beklenmeyen olay: ' + JSON.stringify(def.ornek.CUM.olay));
    adim('santrifüj bitti · CMT ' + def.ornek.CMT.ml + ' mL');
    // pipet: CUM ve CMT'ye 50 µL iç standart (P200, ters, her tüpe yeni uç); PAZ unutulur
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.kap && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
    await s.evaluate(PIPYARD);
    await s.evaluate(`(async () => { choosePip('P200'); setVol(50); ['CUM','CMT','PAZ','IS'].forEach(kdKapak);
      for (const t of ['CUM','CMT']) { await __ucTak(); await __aktar('IS', t, 'ters'); await __ucAt(); }
      ['CUM','CMT','PAZ','IS'].forEach(kdKapak); })()`);
    await bitir(/spe_pilot\.html\?kd=TL-01-S&zincir=TL-01/);
    def = await defter(s, 'TL-01');
    if (!(def.ornek.CUM.is > 40 && def.ornek.CUM.is < 60)) sorun.push('CUM iç standart miktarı deftere geçmedi: ' + JSON.stringify(def.ornek.CUM));
    if (!def.ornek.PAZ.olay.some(o => o.d === 'gecersiz')) sorun.push('PAZ iç standartsız ama geçersiz sayılmadı: ' + JSON.stringify(def.ornek.PAZ));
    adim('pipet bitti · CUM ' + def.ornek.CUM.is + ' µL · PAZ iç standartsız');
    // SPE: gerçek protokol
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && window.__speKD && S.nCart === 3 && document.querySelector('#sbSes .zS'), null, { timeout: 180000 });
    const cmtMl = await s.evaluate(() => __speKD.srcById.n2.vol);
    if (cmtMl < 8.9 || cmtMl > 9.11) sorun.push('SPE\'de CMT hacmi sızıntıyı yansıtmıyor: ' + cmtMl);
    await s.evaluate(SPEYARD);
    await s.evaluate(`(async () => { await __kartus('hlb'); T.setReg('adj', 5); await __ph(); await __asitP([2, 1, 2]); await __vtx(); await __ph();
      await __tur('meoh', 3, 3); await __tur('water', 3, 3); await __yukle();
      await __tur('water', 3, 3); await __tur('mix', 1.5, 1); await __kurut(20, 10); __etup(); await K.swapRacks(); T.setReg('adj', 3); await __tur('meoh', 3, 1); })()`);
    await bitir(null);
    const rap = await rapor(), sat = n => rap.sat.find(t => t.startsWith(n)) || '';
    if (!/Güvenilir/.test(sat('CUM'))) sorun.push('raporda CUM güvenilir değil: ' + sat('CUM'));
    if (!/Şüpheli/.test(sat('CMT')) || !/sızdı/.test(sat('CMT'))) sorun.push('raporda CMT şüpheli/sızdı değil: ' + sat('CMT'));
    if (!/Geçersiz/.test(sat('PAZ')) || !/İç standart.*eklenmedi/i.test(sat('PAZ'))) sorun.push('raporda PAZ geçersiz/iç standartsız değil: ' + sat('PAZ'));
    if (rap.sat.some(t => /izlenmedi/.test(t))) sorun.push('raporda hâlâ "izlenmedi" var');
    if (rap.sk[1] !== '1/3') sorun.push('sonuç doğruluğu 1/3 değil: ' + rap.sk[1]);
    adim('rapor: uygulama ' + rap.sk[0] + ' · sonuç ' + rap.sk[1]);
  },
  'TL-02': async ({ s, sorun, adim, bitir, rapor }) => {
    await Promise.all([s.waitForURL(/terazi_pilot\.html\?kd=TL-02-T&zincir=TL-02/, { timeout: 60000 }), s.click('#kdO [data-bas]')]);
    // terazi: eski kayığı kaldır, yeni alüminyum kayıkla 1,00 mg
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.task === 'kd' && S.kd && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
    await s.evaluate(TERYARD);
    await s.evaluate(`(async () => { await __kapiAc(); panTap(); item('al'); kdSise('MDMB'); await __tart('MDMB', 1.00, 'F-MDMB'); kdSise('MDMB'); await __kapiKapat(); })()`);
    await bitir(/pipet_pilot\.html\?kd=TL-02-P&zincir=TL-02/);
    let def = await defter(s, 'TL-02');
    const sap = def.ornek.HASTA.stok && def.ornek.HASTA.stok.MDMB ? def.ornek.HASTA.stok.MDMB.sap : null;
    if (sap == null) sorun.push('stok sapması deftere geçmedi: ' + JSON.stringify(def.ornek.HASTA));
    const stokUyari = Math.abs(sap) > 2;
    if (stokUyari !== def.ornek.HASTA.olay.some(o => /Stok/.test(o.m))) sorun.push('stok sapması (%' + sap + ') ile uyarı uyuşmuyor');
    adim('terazi bitti · stok sapması %' + sap);
    // pipet: 200 µL plazma (P200) her tüpe, 600 µL ACN (P1000, ters); QC-H'ye 500 µL ACN
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.kap && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
    await s.evaluate(PIPYARD);
    await s.evaluate(`(async () => { ['HASTA','QCL','QCH','T-HASTA','T-QCL','T-QCH','ACN'].forEach(kdKapak); choosePip('P200'); setVol(200);
      for (const [a, b] of [['HASTA','T-HASTA'],['QCL','T-QCL'],['QCH','T-QCH']]) { await __ucTak(); await __aktar(a, b, 'ileri'); await __ucAt(); }
      choosePip('P1000');
      for (const [b, v] of [['T-HASTA', 600], ['T-QCL', 600], ['T-QCH', 500]]) { setVol(v); await __ucTak(); await __aktar('ACN', b, 'ters'); await __ucAt(); }
      ['T-HASTA','T-QCL','T-QCH'].forEach(kdKapak); })()`);
    await bitir(/santrifuj_pilot\.html\?kd=TL-02&zincir=TL-02/);
    def = await defter(s, 'TL-02');
    if (!(Math.abs(def.ornek.HASTA.ml - 0.8) < 0.02)) sorun.push('HASTA tüp hacmi 0,8 mL değil: ' + def.ornek.HASTA.ml);
    if (!def.ornek.QCH.olay.some(o => /ACN|asetonitril/i.test(o.m) && o.d === 'uyari')) sorun.push('QC-H ACN eksikliği uyarı olmadı: ' + JSON.stringify(def.ornek.QCH.olay));
    adim('pipet bitti · QC-H ' + def.ornek.QCH.ml + ' mL');
    // santrifüj: mikrotüp rotoru, QC-H kapağını sık, HASTA ve QC-H vorteks (QC-L değil), 120° yerleşim, 13.000 rpm
    await santrifujHazirla(s, 'mic');
    const qchMl = await s.evaluate(() => parseFloat(S.tray.find(t => t.id === 'QCH').info.replace(',', '.')));
    if (Math.abs(qchMl - 0.7) > 0.02) sorun.push('santrifüjde QC-H hacmi pipetten gelmedi: ' + qchMl);
    await s.evaluate(() => { kapakSik('QCH'); ['HASTA', 'QCH'].forEach(id => { pickTube(id); __kdVtx(); __kdVtxBitti() });
      [['HASTA', 0], ['QCL', 8], ['QCH', 16]].forEach(([t, k]) => { pickTube(t); slot(k) }); toggleLid(); setRpm(13000); S.sec = 600; render(); start() });
    await s.waitForFunction(() => S.phase === 'idle' && KD_CIHAZ.kosuSay() >= 1, null, { timeout: 300000, polling: 500 });
    if (!(await s.evaluate(() => KD_CIHAZ.degerlenir()))) sorun.push('santrifüj çalıştırması tamamlanmadı (dengesizlik?)');
    await bitir(null);
    const rap = await rapor(), sat = n => rap.sat.find(t => t.startsWith(n)) || '';
    if (stokUyari ? !/Şüpheli/.test(sat('HASTA')) : !/Güvenilir/.test(sat('HASTA'))) sorun.push('raporda HASTA beklenen sonuçta değil: ' + sat('HASTA'));
    if (!/Şüpheli/.test(sat('QC-L')) || !/Vortekslenmeden/.test(sat('QC-L'))) sorun.push('raporda QC-L vortekssiz/şüpheli değil: ' + sat('QC-L'));
    if (!/Şüpheli/.test(sat('QC-H')) || !/%20/.test(sat('QC-H'))) sorun.push('raporda QC-H ACN %20 uyarısı yok: ' + sat('QC-H'));
    if (rap.sat.some(t => /izlenmedi/.test(t))) sorun.push('raporda "izlenmedi" var');
    const bek = stokUyari ? '0/3' : '1/3';
    if (rap.sk[1] !== bek) sorun.push('sonuç doğruluğu ' + bek + ' değil: ' + rap.sk[1]);
    adim('rapor: uygulama ' + rap.sk[0] + ' · sonuç ' + rap.sk[1]);
  },
};

(async () => {
  const sec = process.argv.slice(2).filter(x => ZINCIR[x]);
  const liste = sec.length ? sec : Object.keys(ZINCIR);
  const { sunucu, port } = await sunucuAc();
  const tarayici = await tarayiciAc(chromium);
  let kotu = 0;
  for (const zid of liste) {
    const sorun = await sahne(tarayici, port, zid, ZINCIR[zid]);
    if (sorun.length) { kotu++; console.log(`✗ ${zid} zinciri`); sorun.forEach(m => console.log('    ' + m)) }
    else console.log(`✓ ${zid} zinciri beklendiği gibi.`);
  }
  await tarayici.close(); sunucu.close();
  process.exit(kotu ? 1 : 0);
})();
