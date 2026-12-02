// SPE Kendini Dene "✋ Yerleşim" testi: malzemeyi fareyle sürükler; kaydı, yeniden açılışı, cihazın içine bırakmayı
// (en yakın boş yere oturmalı) ve "Varsayılana dön"ü denetler.
// Kullanım: node tests/yerlesim.js
const { chromium } = require('playwright');
const { sunucuAc, tarayiciAc, yonlendir } = require('./ortak.js');
(async () => {
  const { sunucu, port } = await sunucuAc();
  const t = await tarayiciAc(chromium);
  const s = await t.newPage({ viewport: { width: 1366, height: 768 } });
  const hata = [], sorun = [];
  s.on('pageerror', e => hata.push(e.message));
  await yonlendir(s);
  await s.addInitScript(() => { const o = {}; ['spetani', 'spesart', 'speyuk', 'speelu'].forEach(k => o[k] = { bitti: 1 }); localStorage.setItem('toksilab_ders_v1', JSON.stringify(o)) });
  const ac = async () => { await s.goto(`http://localhost:${port}/spe_pilot.html?kd=TL-01-S&tek=1`); await s.waitForFunction(() => window.__speKD && S.nCart === 3 && __speKD.LAY.U, null, { timeout: 180000 }); await s.waitForTimeout(1500) };
  const K = f => s.evaluate(f);
  const surukle = async (id, dx, dy) => { const a = await K(`__speKD.layEkran('${id}')`); await s.mouse.move(a.x, a.y); await s.mouse.down();
    for (let i = 1; i <= 8; i++) await s.mouse.move(a.x + dx * i / 8, a.y + dy * i / 8); await s.mouse.up(); await s.waitForTimeout(300); return [a.xz, (await K(`__speKD.layEkran('${id}')`)).xz] };
  const icinde = ([x, z]) => Math.abs(x) < 1.95 && z > -1.55 && z < 1.75;
  try {
    await ac();
    await s.click('#btnYer');
    if (!(await K('__speKD.LAY.on'))) sorun.push('yerleşim açılmadı');
    const [m0, m1] = await surukle('sise:meoh', 0, 120);
    if (Math.hypot(m1[0] - m0[0], m1[1] - m0[1]) < 0.5) sorun.push('MeOH şişesi taşınmadı');
    const [, n1] = await surukle('num', -260, -60);
    if (icinde(n1)) sorun.push('numune standı cihazın içine bırakılabildi: ' + n1);
    if (n1[1] < -1.3) sorun.push('numune standı tezgâhın arkasına (görünmeyen yere) gitti: ' + n1);
    await s.click('#layBit');
    if (await K('__speKD.LAY.on')) sorun.push('yerleşim kapanmadı');
    const kayit = JSON.parse(await K(`localStorage.getItem('toksilab_spe_yerlesim_v1')`) || '{}');
    if (!kayit['sise:meoh'] || !kayit.num) sorun.push('yerleşim kaydedilmedi: ' + JSON.stringify(kayit));
    await ac();
    const y = (await K(`__speKD.layEkran('sise:meoh')`)).xz;
    if (Math.hypot(y[0] - m1[0], y[1] - m1[1]) > 0.01) sorun.push('yeniden açılışta yerleşim gelmedi');
    await s.click('#btnYer'); await s.click('#layVar'); await s.click('#layBit');
    const v = (await K(`__speKD.layEkran('sise:meoh')`)).xz;
    if (Math.hypot(v[0] - m0[0], v[1] - m0[1]) > 0.01) sorun.push('varsayılana dönmedi');
  } catch (e) { sorun.push(String(e.message || e).split('\n')[0]) }
  if (hata.length) sorun.push('sayfa hatası: ' + hata[0]);
  await t.close(); sunucu.close();
  if (sorun.length) { console.log('✗ yerleşim'); sorun.forEach(m => console.log('    ' + m)); process.exit(1) }
  console.log('✓ yerleşim beklendiği gibi.');
})();
