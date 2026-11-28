// Kendini Dene testi: santrifüj görevlerini (TL-01, TL-02, TL-03) önce doğru, sonra hatalı yapar; değerlendirmeyi denetler.
// Bu makinede 3B yavaş olduğu için ön soğutma ve santrifüj süresi testte hızlandırılır (fizik değil, değerlendirme sınanır).
// Kullanım: node tests/kendini_dene.js            (hepsi)
//           node tests/kendini_dene.js TL-02      (tek görev)
const { chromium } = require('playwright');
const { sunucuAc, tarayiciAc, yonlendir } = require('./ortak.js');

const DERSLER = ['sentani', 'senkan', 'senlle', 'senepp', 'sensic'];
/* her görev için doğru ve hatalı yapılış (sayfa işlevleriyle) */
const YOL = {
  'TL-01': {
    rotor: 'buc', rpm: 3500,
    dogru: () => { kapakSik('CAR'); [['CAR', 0], ['PER', 8], ['CUM', 1], ['CMT', 9], ['PAZ', 2], ['D1', 10]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
    // hacmi farklı denge tüpü (6 mL): dengesizlik, cihaz durur → kritik
    hatali: () => { [['CAR', 0], ['PER', 8], ['CUM', 1], ['CMT', 9], ['PAZ', 2], ['D2', 10]].forEach(([t, k]) => { pickTube(t); slot(k) }) },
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
};

async function gorevYap(tarayici, port, gid, dogru) {
  const y = YOL[gid];
  const s = await tarayici.newPage({ viewport: { width: 1366, height: 768 } });
  const hatalar = [];
  s.on('pageerror', e => hatalar.push(e.message));
  await yonlendir(s);
  await s.addInitScript(d => { const o = {}; d.forEach(k => o[k] = { bitti: 1 }); localStorage.setItem('toksilab_ders_v1', JSON.stringify(o)); localStorage.setItem('toksilab_kendini_dene_v1', JSON.stringify({ g: {}, tebrik: { santrifuj: 1 } })) }, DERSLER);
  await s.goto(`http://localhost:${port}/santrifuj_pilot.html?kd=${gid}`, { waitUntil: 'load' });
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
  const r = await s.evaluate(g => { const r = KD_CIHAZ.degerlendir(); KD.rapor(g, r); return { m: r.makale, d: r.ders, kritik: r.kritik, yanlis: r.satir.filter(x => !x.ok).map(x => x.id), kayit: KD.kayit().g[g] } }, gid);
  const raporVar = await s.evaluate(() => !!document.querySelector('#kdO .kdR'));
  await s.close();
  const sorun = [];
  if (hatalar.length) sorun.push('sayfa hatası: ' + hatalar[0]);
  if (!raporVar) sorun.push('rapor açılmadı');
  if (dogru) {
    if (r.kritik || r.m.ok !== r.m.top || r.d.ok !== r.d.top) sorun.push('doğru yapıldığı hâlde eksik puan: ' + r.yanlis.join(', '));
    if (!r.kayit || !r.kayit.tamam) sorun.push('tamamlandı kaydı yok');
  } else {
    if (!r.kritik) sorun.push('kritik hata bekleniyordu');
    y.beklenen.forEach(id => { if (r.yanlis.indexOf(id) < 0) sorun.push('“' + id + '” hatası bulunmadı') });
    if (r.kayit && r.kayit.tamam) sorun.push('kritik hatalı görev tamamlandı sayıldı');
  }
  return { gid, dogru, r, sorun };
}

(async () => {
  const sec = process.argv.slice(2).filter(x => YOL[x]);
  const liste = sec.length ? sec : Object.keys(YOL);
  const { sunucu, port } = await sunucuAc();
  const tarayici = await tarayiciAc(chromium);
  let kotu = 0;
  for (const gid of liste) for (const dogru of [true, false]) {
    const t0 = Date.now();
    let x;
    try { x = await gorevYap(tarayici, port, gid, dogru) } catch (e) { x = { gid, dogru, sorun: [String(e.message || e).split('\n')[0]] } }
    const sn = Math.round((Date.now() - t0) / 1000);
    if (x.sorun.length) { kotu++; console.log(`✗ ${gid} ${dogru ? 'doğru' : 'hatalı'} yol  (${sn} sn)`); x.sorun.forEach(m => console.log('    ' + m)) }
    else console.log(`✓ ${gid} ${dogru ? 'doğru' : 'hatalı'} yol  (${sn} sn)  · 📄 ${x.r.m.ok}/${x.r.m.top} · 🎓 ${x.r.d.ok}/${x.r.d.top}${x.r.yanlis.length ? ' · hatalar: ' + x.r.yanlis.join(', ') : ''}`);
  }
  await tarayici.close(); sunucu.close();
  console.log(`\n${liste.length * 2 - kotu}/${liste.length * 2} senaryo beklendiği gibi.`);
  process.exit(kotu ? 1 : 0);
})();
