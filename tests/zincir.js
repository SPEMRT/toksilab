// Zincir (tam protokol) testi: TL-01 zincirini ana sayfadan başlatır, adımları sırayla yapar ve örneklerin
// bir adımdan ötekine taşındığını, sondaki birleşik raporu denetler.
// Santrifüjde CMT'nin kapağı gevşek bırakılır: CMT sızar (~1 mL kayıp) → raporda "Şüpheli".
// Pipette PAZ'a iç standart eklenmez → "Geçersiz". CUM her adımda doğru → "Güvenilir". SPE adımı gerçekten yapılır (~3 dk).
// Kullanım: node tests/zincir.js
const { chromium } = require('playwright');
const { sunucuAc, tarayiciAc, yonlendir } = require('./ortak.js');
const { SPEYARD } = require('./spe_yardim.js');

const DERSLER = ['sentani', 'senkan', 'senlle', 'senepp', 'sensic', 'piptani', 'pipsu', 'pipkan', 'pipstok', 'pipdcm', 'spetani', 'spesart', 'speyuk', 'speelu'];
const PIPYARD = `
window.__u = ms => new Promise(r => setTimeout(r, ms));
window.__bekle = async f => { for (let i = 0; i < 400 && !f(); i++) await __u(50) };
window.__ucTak = async () => { go('tips'); await __bekle(() => S.tip && !S.anim) };
window.__ucAt = async () => { go('waste'); eject(); await __bekle(() => !S.tip) };
window.__birak = async () => { slowRelease(); await __bekle(() => S.depth <= 0.001) };
window.__aktar = async (kay, hed, mod) => {
  kdGit(kay); setDepth(mod === 'ters' ? 1.2 : 1); immerse('sh'); await __birak();
  if (mod === 'ters') for (let k = 0; k < 2; k++) { setDepth(1.2); await __birak(); }
  withdraw();
  kdGit(hed); immerse('sh'); setDepth(1); if (mod !== 'ters') setDepth(1.2); withdraw(); await __birak();
};`;

(async () => {
  const { sunucu, port } = await sunucuAc();
  const tarayici = await tarayiciAc(chromium);
  const s = await tarayici.newPage({ viewport: { width: 1366, height: 768 } });
  const hatalar = [], sorun = [];
  const adim = m => console.log('· ' + m);
  s.on('pageerror', e => hatalar.push(e.message));
  await yonlendir(s);
  // dersler bitmiş, zincirin tek cihaz görevleri tamamlanmış; zincir defteri sayfalar arasında korunur
  await s.addInitScript(d => { if (localStorage.getItem('toksilab_zincir_test')) return; localStorage.setItem('toksilab_zincir_test', '1');
    const o = {}; d.forEach(k => o[k] = { bitti: 1 }); localStorage.setItem('toksilab_ders_v1', JSON.stringify(o));
    const g = {}; ['TL-01', 'TL-01-P', 'TL-01-S'].forEach(k => g[k] = { tamam: true }); localStorage.setItem('toksilab_kendini_dene_v1', JSON.stringify({ g, tebrik: { santrifuj: 1, pipet: 1, spe: 1 } })) }, DERSLER);
  const tikla = async sel => { await s.waitForSelector(sel, { timeout: 60000 }); await s.click(sel) };
  try {
    // 1) ana sayfa → Kendini Dene → Tam protokol → makale → başlat
    await s.goto(`http://localhost:${port}/index.html#kendini`, { waitUntil: 'load' });
    await tikla('#kdO [data-z="TL-01"]');
    await tikla('#kdO [data-mk]');
    const isaret = await s.$$eval('#kdO .kdM mark', L => L.length);
    if (isaret < 3) sorun.push('zincir makalesinde ' + isaret + ' işaretli cümle var (en az 3 olmalı)');
    await Promise.all([s.waitForURL(/santrifuj_pilot\.html\?kd=TL-01&zincir=TL-01/, { timeout: 60000 }), s.click('#kdO [data-bas]')]);
    adim('zincir başladı: santrifüj');

    // 2) santrifüj: doğru yapılır ama CMT'nin kapağı gevşek kalır
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.set === 'kd' && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
    await s.evaluate(() => setInterval(() => { if (S.phase === 'run' && S.left > 2) { S.elapsed += S.left - 1; S.left = 1 } }, 300));
    await s.evaluate(() => { toggleLid(); let n = 0; while (S.rotor !== 'buc' && n++ < 3) changeRotor(); for (let i = 0; i < 16; i++) spinStep('c', -1); toggleLid(); onSogutma() });
    await s.waitForTimeout(3000);
    await s.evaluate(() => { S.temp = S.tset + .3; toggleLid(); kapakGevset('CMT'); [['CUM', 0], ['CMT', 8], ['PAZ', 1], ['D1', 9]].forEach(([t, k]) => { pickTube(t); slot(k) }); toggleLid(); setRpm(3500); S.sec = 600; render(); start() });
    await s.waitForFunction(() => S.phase === 'idle' && KD_CIHAZ.degerlenir(), null, { timeout: 300000, polling: 500 });
    await s.waitForFunction(() => { const b = document.querySelector('#kdDegB'); return b && !b.disabled && /adımı bitir/.test(b.textContent) }, null, { timeout: 10000 });
    await s.click('#kdDegB'); await tikla('#kdO [data-e]');
    await s.waitForSelector('#kdO .kdT .zS', { timeout: 10000 });
    await Promise.all([s.waitForURL(/pipet_pilot\.html\?kd=TL-01-P&zincir=TL-01/, { timeout: 60000 }), s.click('#kdO [data-e]')]);
    let def = await s.evaluate(() => JSON.parse(localStorage.getItem('toksilab_zincir_v1')).z['TL-01']);
    if (def.adim !== 1) sorun.push('santrifüjden sonra defterde adım ' + def.adim);
    if (!(def.ornek.CMT.ml < 10 && def.ornek.CMT.sizinti)) sorun.push('CMT sızıntısı deftere geçmedi: ' + JSON.stringify(def.ornek.CMT));
    if (def.ornek.CUM.olay.length) sorun.push('CUM için beklenmeyen olay: ' + JSON.stringify(def.ornek.CUM.olay));
    adim('santrifüj bitti · CMT ' + def.ornek.CMT.ml + ' mL · pipet açıldı');

    // 3) pipet: CUM ve CMT'ye 50 µL iç standart (P200, ters, her tüpe yeni uç); PAZ unutulur
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && S.kap && document.querySelector('#sbSes .zS'), null, { timeout: 120000 });
    await s.evaluate(PIPYARD);
    await s.evaluate(`(async () => { choosePip('P200'); setVol(50); ['CUM','CMT','PAZ','IS'].forEach(kdKapak);
      for (const t of ['CUM','CMT']) { await __ucTak(); await __aktar('IS', t, 'ters'); await __ucAt(); }
      ['CUM','CMT','PAZ','IS'].forEach(kdKapak); })()`);
    await s.waitForFunction(() => { const b = document.querySelector('#kdDegB'); return b && !b.disabled }, null, { timeout: 10000 });
    await s.click('#kdDegB'); await tikla('#kdO [data-e]');
    await s.waitForSelector('#kdO .kdT .zS', { timeout: 10000 });
    await Promise.all([s.waitForURL(/spe_pilot\.html\?kd=TL-01-S&zincir=TL-01/, { timeout: 60000 }), s.click('#kdO [data-e]')]);
    def = await s.evaluate(() => JSON.parse(localStorage.getItem('toksilab_zincir_v1')).z['TL-01']);
    if (!(def.ornek.CUM.is > 40 && def.ornek.CUM.is < 60)) sorun.push('CUM iç standart miktarı deftere geçmedi: ' + JSON.stringify(def.ornek.CUM));
    if (!def.ornek.PAZ.olay.some(o => o.d === 'gecersiz')) sorun.push('PAZ iç standartsız ama geçersiz sayılmadı: ' + JSON.stringify(def.ornek.PAZ));
    adim('pipet bitti · CUM ' + def.ornek.CUM.is + ' µL · PAZ iç standartsız · SPE açıldı');

    // 4) SPE: gerçek protokol (pH 9/8/9 → 0,5 mL'lik eklemeler → vorteks → ölç → şartlandır → yükle → yıka → kurut → elüe et)
    await s.waitForFunction(() => window.KD_CIHAZ && window.S && window.__speKD && S.nCart === 3 && document.querySelector('#sbSes .zS'), null, { timeout: 180000 });
    const cmtMl = await s.evaluate(() => __speKD.srcById.n2.vol);
    if (Math.abs(cmtMl - 9) > 0.05) sorun.push('SPE\'de CMT hacmi sızıntıyı yansıtmıyor: ' + cmtMl);
    await s.evaluate(SPEYARD);
    await s.evaluate(`(async () => { await __kartus('hlb'); T.setReg('adj', 5); await __ph(); await __asitP([2, 1, 2]); await __vtx(); await __ph();
      await __tur('meoh', 3, 3); await __tur('water', 3, 3); await __yukle();
      await __tur('water', 3, 3); await __tur('mix', 1.5, 1); await __kurut(20, 10); __etup(); await K.swapRacks(); T.setReg('adj', 3); await __tur('meoh', 3, 1); })()`);
    await s.waitForFunction(() => { const b = document.querySelector('#kdDegB'); return b && !b.disabled }, null, { timeout: 10000 });
    await s.click('#kdDegB'); await tikla('#kdO [data-e]');
    await s.waitForSelector('#kdO .kdR', { timeout: 20000 });
    const rap = await s.evaluate(() => ({ sat: [...document.querySelectorAll('#kdO .r-def tbody tr')].map(t => t.textContent), sk: [...document.querySelectorAll('#kdO .r-sk b')].map(b => b.textContent) }));
    const sat = n => rap.sat.find(t => t.startsWith(n)) || '';
    if (!/Güvenilir/.test(sat('CUM'))) sorun.push('raporda CUM güvenilir değil: ' + sat('CUM'));
    if (!/Şüpheli/.test(sat('CMT')) || !/sızdı/.test(sat('CMT'))) sorun.push('raporda CMT şüpheli/sızdı değil: ' + sat('CMT'));
    if (!/Geçersiz/.test(sat('PAZ')) || !/İç standart eklenmedi/.test(sat('PAZ'))) sorun.push('raporda PAZ geçersiz/iç standartsız değil: ' + sat('PAZ'));
    if (rap.sat.some(t => /izlenmedi/.test(t))) sorun.push('raporda hâlâ "izlenmedi" var');
    if (rap.sk[1] !== '1/3') sorun.push('sonuç doğruluğu 1/3 değil: ' + rap.sk[1]);
    def = await s.evaluate(() => JSON.parse(localStorage.getItem('toksilab_zincir_v1')));
    if (!def.z['TL-01'].bitti || !def.en['TL-01']) sorun.push('zincir bitti/en iyi kaydı yok');
    adim('rapor: uygulama ' + rap.sk[0] + ' · sonuç ' + rap.sk[1]);
  } catch (e) { sorun.push(String(e.message || e).split('\n')[0]) }
  if (hatalar.length) sorun.push('sayfa hatası: ' + hatalar[0]);
  await tarayici.close(); sunucu.close();
  if (sorun.length) { console.log('✗ TL-01 zinciri'); sorun.forEach(m => console.log('    ' + m)); process.exit(1) }
  console.log('✓ TL-01 zinciri beklendiği gibi.');
})();
