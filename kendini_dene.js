/* MY ToksiLab · Kendini Dene (ekranlar ve ilerleme)
   Cihaz dersleri bitince açılır: gerçek gibi kurgusal bir makalede fosforlu kalemle işaretli adım tezgâhta uygulanır.
   Ekranlar tek bir katmanda (#kdO) açılır: cihaz seçimi (ana sayfa), makale listesi, makale paneli, rapor, tebrik.
   Veri: kendini_dene_veri.js (window.KD_VERI). Görev tezgâhta: <cihaz>_pilot.html?kd=TL-01 (cihaz_ders.js kurar,
   sayfanın window.KD_CIHAZ değerlendiricisi puanlar). İlerleme tarayıcıda: localStorage toksilab_kendini_dene_v1
   {g:{'TL-01':{tamam, en:{a,aT,l,lT}, son, t}}, tebrik:{santrifuj:1}}. Ders kaydı: toksilab_ders_v1.
   Rapor: r = {makale, ders, kritik, satir, ozet, svg, gorunum, sure, ekHtml?}; ekHtml sayfanın kendi hazırladığı ek bölüm
   (ör. terazide laboratuvar defteri tablosu), sonuç görüntüsünün önüne konur. */
(function(){
if(window.KD)return;
var V=window.KD_VERI;if(!V){console.warn('KD_VERI yok');return}
var LS='toksilab_kendini_dene_v1',LD='toksilab_ders_v1';
var BASLIK='Kendini Dene',ALT='Gerçek bir makaledeki adımı tezgâhta uygula';
var NOT_EN='This article is a fictional study prepared for educational purposes in the ToksiLab simulation.',
 NOT_TR='Bu makale ToksiLab simülasyonu için eğitim amaçlı hazırlanmış kurgusal bir çalışmadır. Yöntemler, toksikoloji laboratuvarlarında yaygın kullanılan standart protokollere dayanmaktadır.';
function oku(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}}
function yaz(k,o){try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
function kd(){var o=oku(LS);o.g=o.g||{};o.tebrik=o.tebrik||{};return o}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cihaz(id){return V.cihazlar.filter(function(c){return c.id===id})[0]||null}
function sayfaCihaz(s){s=s||(location.pathname.split('/').pop()||'');return V.cihazlar.filter(function(c){return c.sayfa===s})[0]||null}
function gorev(id){return V.gorevler[id]||null}
/* görevin makalesi (makaleler iki cihazda ortak; eski veride makale görevin içinde olabilir) */
function mak(x){return typeof x.makale==='string'?V.makaleler[x.makale]:x.makale}
function dersBitti(id,o){if(id==='sistani'&&!(o.sistani&&o.sistani.bitti))return !!(o.hstani&&o.hstani.bitti&&o.gctani&&o.gctani.bitti);return !!(o[id]&&o[id].bitti)}
function durum(c){var o=oku(LD),b=c.dersler.filter(function(d){return dersBitti(d,o)}).length,g=kd().g;
 return {yakinda:!c.gorevler.length,acik:b===c.dersler.length&&!!c.gorevler.length,biten:b,toplam:c.dersler.length,
  gBiten:c.gorevler.filter(function(x){return g[x]&&g[x].tamam}).length,gToplam:c.gorevler.length}}
/* sayfalar arası adres: GitHub Pages'te göreli, yerelde de göreli */
function adres(c,q){return c.sayfa+(q?'?'+q:'')}

/* ---------- görünüm ---------- */
var CSS=
'#kdO{position:fixed;inset:0;z-index:80;overflow:auto;background:rgba(8,14,17,.86);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);font-family:Inter,"Source Sans 3",system-ui,sans-serif;color:#E8EEF0}#kdO[hidden]{display:none}'+
'#kdO *{box-sizing:border-box}#kdO h1,#kdO h2,#kdO h3{text-transform:none}#kdO button{font-family:inherit;cursor:pointer}'+
'.kdK{max-width:980px;margin:24px auto;padding:0 16px}'+
'.kdUst{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}.kdUst .bos{flex:1}'+
'.kdGeri{border:1px solid #46525A;background:#1B2529;color:#E8EEF0;border-radius:10px;min-height:40px;padding:0 14px;font-weight:600;font-size:14px}.kdGeri:hover{background:#25333A}'+
'.kdBas{background:#14202A;border:1px solid #2B3B42;border-radius:16px;padding:18px 20px;display:grid;gap:6px;margin-bottom:14px}'+
'.kdBas .kk{font:600 12px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.12em;color:#F2C230}'+
'.kdBas h2{margin:0;font:700 30px "Source Serif 4",Georgia,serif;color:#fff}.kdBas .alt{font:italic 500 16px "Source Serif 4",Georgia,serif;color:#FFE45C}'+
'.kdTanit{display:grid;grid-template-columns:76px 1fr;gap:14px;align-items:center;background:#FFF8DB;color:#3A3220;border:1px solid #EBD98A;border-radius:14px;padding:14px 16px;margin-bottom:16px;font-size:15.5px;line-height:1.5}'+
'.kdTanit .msk{width:76px;height:76px}.kdTanit p{margin:0}.kdTanit p+p{margin-top:6px}.kdTanit b{color:#3A2A00}'+
'.kdListe{display:grid;gap:10px}'+
'.kdKart{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;text-align:left;width:100%;background:#1B2529;border:1.5px solid #2E3D44;border-left:6px solid #F2C230;border-radius:14px;padding:14px 16px;color:#E8EEF0}'+
'.kdKart:hover{background:#22303A;border-color:#F2C230}.kdKart .kod{font:700 13px "IBM Plex Mono",monospace;background:#F2C230;color:#1E1A0A;border-radius:8px;padding:6px 8px;white-space:nowrap}'+
'.kdKart b{display:block;font:600 17px "Source Serif 4",Georgia,serif;line-height:1.3;color:#fff}.kdKart small{display:block;color:#A9BCC2;font-size:13.5px;margin-top:3px}'+
'.kdKart .et{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px;align-items:center}.kdKart .et span{font-size:12px;border:1px solid #3B4C53;border-radius:999px;padding:2px 9px;color:#CFE0E4}'+
'.kdKart .zr{letter-spacing:2px;color:#F2C230;font-size:13px}.kdKart .dr{font:600 12.5px "IBM Plex Mono",monospace;text-align:right;color:#9BB0B6;white-space:nowrap}.kdKart .dr.ok{color:#7EE2A0}'+
'.kdCihazlar{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}'+
'.kdCh{display:grid;gap:6px;text-align:left;background:#1B2529;border:1.5px solid #2E3D44;border-radius:14px;padding:14px;color:#E8EEF0;min-height:120px}'+
'.kdCh .ic{font-size:28px}.kdCh b{font:700 18px "Barlow Condensed","Source Sans 3",sans-serif;letter-spacing:.02em}.kdCh span{font-size:13.5px;color:#A9BCC2}'+
'.kdCh.acik{border-color:#F2C230;border-left:6px solid #F2C230}.kdCh.acik:hover{background:#22303A}.kdCh.acik span{color:#FFE45C}'+
'.kdCh.kilit{background:#1A2226;color:#C9D6DA}.kdCh.kilit .ic{filter:grayscale(.6)}.kdCh.kilit:hover{background:#202B30}.kdCh.yakinda{background:#161D20;color:#7F9399;cursor:default}.kdCh.yakinda b{color:#9BB0B6}.kdCh.yakinda .ic{filter:grayscale(1);opacity:.55}.kdCh .rz{justify-self:start;font:600 11px "IBM Plex Mono",monospace;border-radius:999px;padding:3px 9px;background:#33444C;color:#CFE0E4}.kdCh.acik .rz{background:#F2C230;color:#1E1A0A}'+
/* makale paneli (referans tasarım: makale_arayuzu_referans.html) */
'.kdM{--band:#0F3D4C;--band-text:#fff;--band-muted:#C9DDE3;--band-border:#6E9AA7;--mark:#FFE45C;--mark-text:#12191C;--paper:#F7F6F2;--card:#fff;--text:#1D2327;--title:#12191C;--muted:#55646A;--line:#DDDAD2;--link:#0F5C70;--info-bg:#EEF4F5;--info-border:#CFE0E4;--task-bg:#FFF8DB;--task-border:#EBD98A;--task-text:#3A3220;--task-title:#6B5300;--btn-border:#B9C4C8;'+
' --serif:"Source Serif 4",Georgia,"Times New Roman",serif;--sans:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--paper);color:var(--text);font-family:var(--sans);border-radius:14px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.5)}'+
'@media (prefers-color-scheme:dark){.kdM{--band:#0B2C37;--paper:#15191B;--card:#1E2427;--text:#E3E7E8;--title:#F2F4F4;--muted:#A3B0B5;--line:#343C40;--link:#7CC3D6;--info-bg:#1B2B30;--info-border:#2F474E;--task-bg:#2D2715;--task-border:#5A4B1C;--task-text:#EADFC0;--task-title:#F2C230;--btn-border:#46525A}}'+
'.kdM header{background:var(--band);color:var(--band-text)}.kdM .m-w{padding:0 32px}'+
'.kdM .m-bi{padding:20px 0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}.kdM .m-br{display:flex;align-items:center;gap:14px}'+
'.kdM .m-bn{display:flex;flex-direction:column;gap:2px}.kdM .m-bn b{font:700 24px var(--serif)}.kdM .m-bn span{font-size:11px;font-weight:600;letter-spacing:3px;color:var(--band-muted)}'+
'.kdM .m-bm{display:flex;flex-wrap:wrap;align-items:center;gap:16px;font-size:13px;color:var(--band-muted)}.kdM .m-pill{border:1px solid var(--band-border);border-radius:999px;padding:4px 12px;color:var(--band-text)}'+
'.kdM main{padding:36px 0 48px;display:flex;flex-direction:column;gap:26px}.kdM .m-kicker{font-size:12px;font-weight:600;letter-spacing:1.5px;color:var(--link)}'+
'.kdM h1{margin:0;font:600 34px/1.2 var(--serif);color:var(--title);max-width:900px}.kdM .m-head{display:flex;flex-direction:column;gap:14px}.kdM .m-authors{font-size:15px}'+
'.kdM .m-affil,.kdM .m-dates{font-size:13px;color:var(--muted)}.kdM .m-dates{display:flex;flex-wrap:wrap;gap:6px 20px}'+
'.kdM .m-actions{display:flex;flex-wrap:wrap;gap:10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0}'+
'.kdM .m-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:6px;border:1px solid var(--btn-border);background:var(--card);color:var(--text);font:500 14px var(--sans)}'+
'.kdM .m-btn.m-primary{background:var(--link);border-color:var(--link);color:#fff}.kdM .m-btn.m-lang{margin-left:auto}'+
'.kdM .m-cols{display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start}'+
'.kdM article{flex:999 1 520px;min-width:0;display:flex;flex-direction:column;gap:26px;font-family:var(--serif);font-size:17px;line-height:1.65}'+
'.kdM .m-hl{background:var(--info-bg);border:1px solid var(--info-border);border-radius:8px;padding:20px 24px}'+
'.kdM .m-label{margin:0 0 10px;font:600 13px var(--sans);letter-spacing:1.5px;color:var(--link)}.kdM .m-hl ul{margin:0;padding-left:20px;font-size:16px;line-height:1.6}'+
'.kdM article h2{margin:0 0 8px;font-size:22px;font-weight:600}.kdM article h3{margin:12px 0 8px;font-size:18px;font-weight:600}.kdM article p{margin:0}.kdM article h3+p{margin-bottom:8px}'+
'.kdM mark{background:linear-gradient(100deg,rgba(255,228,92,0) .6%,var(--mark) 2.2%,var(--mark) 97%,rgba(255,228,92,.2) 99.4%);color:var(--mark-text);padding:2px 4px;border-radius:3px 9px 4px 10px;-webkit-box-decoration-break:clone;box-decoration-break:clone;background-size:0% 100%;background-repeat:no-repeat;animation:kdKalem .9s .35s ease-out forwards}'+
'@keyframes kdKalem{to{background-size:100% 100%}}@media (prefers-reduced-motion:reduce){.kdM mark{animation:none;background-size:100% 100%}}'+
'.kdM .m-kw{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font:13px var(--sans)}.kdM .m-kw strong{margin-right:4px}.kdM .m-kw span{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 12px}'+
'.kdM aside{flex:1 1 250px;min-width:0;display:flex;flex-direction:column;gap:20px;font-size:14px}'+
'.kdM .m-card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:20px}.kdM .m-card dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 14px}.kdM .m-card dt{color:var(--muted)}.kdM .m-card dd{margin:0}'+
'.kdM .m-task{background:var(--task-bg);border:1px solid var(--task-border);border-radius:8px;padding:20px;display:flex;flex-direction:column;gap:12px}'+
'.kdM .m-task .m-label{color:var(--task-title);margin:0}.kdM .m-task p{margin:0;line-height:1.55;color:var(--task-text)}'+
'.kdM .m-task button{min-height:44px;border-radius:6px;border:none;background:#0F3D4C;color:#fff;font:600 14px var(--sans)}.kdM .m-task button:hover{background:#155468}'+
'.kdM footer{border-top:1px solid var(--line);padding-top:16px;font-size:12px;line-height:1.6;color:var(--muted);display:flex;flex-direction:column;gap:4px}'+
'@media (max-width:640px){.kdM h1{font-size:26px}.kdM .m-btn.m-lang{margin-left:0}.kdM .m-w{padding:0 16px}.kdK{margin:12px auto;padding:0 10px}.kdKart{grid-template-columns:1fr}.kdKart .dr{text-align:left}.kdBas h2{font-size:24px}.kdTanit{grid-template-columns:52px 1fr}.kdTanit .msk{width:52px;height:52px}}'+
/* rapor */
'.kdR{background:#F7F6F2;color:#1D2327;border-radius:14px;padding:22px 24px;display:grid;gap:16px;box-shadow:0 24px 60px rgba(0,0,0,.5)}'+
'.kdR .r-rk{font:600 12px "IBM Plex Mono",monospace;letter-spacing:.1em;color:#0F5C70}.kdR h2{margin:0;font:600 24px/1.25 "Source Serif 4",Georgia,serif;color:#12191C}.kdR .r-tr{font-size:13px;color:#55646A}'+
'.kdR .r-skor{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}'+
'.kdR .r-sk{background:#fff;border:1px solid #DDDAD2;border-radius:12px;padding:14px 16px;display:grid;gap:4px}.kdR .r-sk span{font-size:13.5px;color:#55646A}.kdR .r-sk b{font:700 34px "IBM Plex Mono",monospace;color:#0F3D4C}.kdR .r-sk b small{font-size:18px;color:#55646A}'+
'.kdR .r-oz{background:#FFF8DB;border:1px solid #EBD98A;border-radius:12px;padding:14px 16px;font:500 16px/1.55 "Source Serif 4",Georgia,serif;color:#3A3220}'+
'.kdR .r-kr{display:inline-block;font:700 12px "IBM Plex Mono",monospace;border-radius:6px;padding:3px 8px;margin-bottom:6px}.kdR .r-kr.ok{background:#DDF3E4;color:#1F7A3A}.kdR .r-kr.no{background:#FBE3E1;color:#B3261E}'+
'.kdR h3{margin:4px 0 0;font:700 15px Inter,system-ui,sans-serif;color:#12191C}'+
'.kdR ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}.kdR li{display:grid;grid-template-columns:24px 1fr;gap:8px;align-items:start;background:#fff;border:1px solid #DDDAD2;border-radius:10px;padding:10px 12px;font-size:14.5px;line-height:1.45}'+
'.kdR li i{font-style:normal;font-weight:700;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px}.kdR li.ok i{background:#2DBE5B;color:#fff}.kdR li.no i{background:#C62828;color:#fff}'+
'.kdR li .r-ay{display:block;font:500 12.5px "IBM Plex Mono",monospace;color:#55646A;margin-top:3px}'+
'.kdR .r-et{display:inline-block;font:600 11px "IBM Plex Mono",monospace;border-radius:999px;padding:1px 8px;margin-right:6px;vertical-align:1px}.kdR .r-et.k{background:#C62828;color:#fff}.kdR .r-et.c{background:#E9DFC0;color:#5A4B1C}.kdR .r-et.s{background:#E3EEF1;color:#0F5C70}'+
'.kdR a.r-ders{display:inline-block;margin-top:6px;font-weight:600;font-size:13.5px;color:#0F5C70;text-decoration:none;border-bottom:1px dashed #0F5C70}'+
'.kdR .r-gor{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:#fff;border:1px solid #DDDAD2;border-radius:12px;padding:12px 14px}.kdR .r-gor svg{height:150px;max-width:100%}.kdR .r-gor p{margin:0;font-size:14.5px}'+
'.kdR .r-bt{display:flex;flex-wrap:wrap;gap:8px}.kdR .r-bt button{min-height:44px;border-radius:8px;border:1px solid #B9C4C8;background:#fff;color:#1D2327;padding:0 16px;font:600 14px Inter,system-ui,sans-serif}.kdR .r-bt button.p{background:#0F3D4C;border-color:#0F3D4C;color:#fff}.kdR .r-bt button.y{background:#F2C230;border-color:#F2C230;color:#1E1A0A}'+
/* laboratuvar defteri tablosu ve bilgi kutusu (terazi raporu: r.ekHtml) */
'.kdR .r-def{overflow-x:auto;background:#FFFDF6;border:1px solid #DDDAD2;border-radius:12px;padding:10px 12px}.kdR .r-def table{border-collapse:collapse;width:100%;min-width:560px;font:500 13.5px "IBM Plex Mono",monospace}'+
'.kdR .r-def th{font:600 12px Inter,system-ui,sans-serif;color:#55646A;text-align:left;border-bottom:2px solid #0F3D4C;padding:6px 8px}.kdR .r-def td{border-bottom:1px solid #E6E1D4;padding:6px 8px}.kdR .r-def td.no{color:#B3261E;font-weight:700}.kdR .r-def td.ok{color:#1F7A3A}'+
'.kdR .r-def caption{caption-side:bottom;text-align:left;font:500 12px Inter,system-ui,sans-serif;color:#55646A;padding-top:8px}'+
'.kdR .r-bilgi{background:#EEF4F5;border:1px solid #CFE0E4;border-radius:12px;padding:12px 14px;font-size:14.5px;line-height:1.5;color:#1D2327}.kdR .r-bilgi b{color:#0F3D4C}'+
'@media (max-width:640px){.kdR{padding:16px}.kdR .r-gor{grid-template-columns:1fr}}'+
/* tebrik, onay ve kilit mesajı */
'.kdT{max-width:520px;margin:10vh auto 0;background:#F7F6F2;color:#1D2327;border-radius:18px;padding:24px;display:grid;gap:14px;justify-items:center;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.55);position:relative;overflow:hidden}'+
'.kdT .msk{width:120px;height:120px}.kdT h2{margin:0;font:700 26px "Source Serif 4",Georgia,serif;color:#0F3D4C}.kdT p{margin:0;font-size:16px;line-height:1.55}'+
'.kdT .r-bt{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.kdT .r-bt button{min-height:46px;border-radius:10px;border:1px solid #B9C4C8;background:#fff;color:#1D2327;padding:0 18px;font:600 15px Inter,system-ui,sans-serif}.kdT .r-bt button.y{background:#F2C230;border-color:#F2C230;color:#1E1A0A}'+
'.kdKonf{position:absolute;inset:0;pointer-events:none}.kdKonf i{position:absolute;top:-12px;width:8px;height:14px;border-radius:2px;animation:kdDus 2.6s ease-in forwards}@keyframes kdDus{to{transform:translateY(560px) rotate(540deg);opacity:0}}'+
'@media (prefers-reduced-motion:reduce){.kdKonf{display:none}}'+
'#kdBalon{position:fixed;z-index:85;max-width:300px;display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:center;background:#FFF8DB;color:#3A3220;border:1px solid #EBD98A;border-radius:14px;padding:10px 12px;box-shadow:0 12px 30px rgba(0,0,0,.4);font:500 14px/1.45 Inter,system-ui,sans-serif}#kdBalon[hidden]{display:none}#kdBalon .msk{width:44px;height:44px}'+
'@media print{body.kdYaz>*:not(#kdO){display:none!important}body.kdYaz #kdO{position:static;background:none;backdrop-filter:none;overflow:visible}body.kdYaz .kdR{box-shadow:none}body.kdYaz .kdR .r-bt,body.kdYaz .kdUst{display:none}}';
function stil(){if(document.getElementById('kdCss'))return;var s=document.createElement('style');s.id='kdCss';s.textContent=CSS;document.head.appendChild(s);
 if(!document.getElementById('kdFont')){var l=document.createElement('link');l.id='kdFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,500&family=Inter:wght@400;500;600;700&display=swap';document.head.appendChild(l)}}
function kat(){stil();var o=document.getElementById('kdO');if(!o){o=document.createElement('div');o.id='kdO';o.hidden=true;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
 o.addEventListener('click',function(e){if(e.target===o&&o.dataset.disKapat)kapat()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!o.hidden&&o.dataset.disKapat)kapat()})}return o}
function goster(h,disKapat){var o=kat();o.innerHTML=h;o.hidden=false;o.scrollTop=0;if(disKapat)o.dataset.disKapat=1;else delete o.dataset.disKapat;document.body.classList.add('kdAcik');return o}
function kapat(){var o=document.getElementById('kdO');if(o){o.hidden=true;o.innerHTML=''}document.body.classList.remove('kdAcik')}
function maskot(d){return window.MASKOT?window.MASKOT.span(d||'bekle','','toksi'):''}
var LOGO='<svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true"><polygon points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/><path d="M24 14 C24 14 16 23 16 28.5 A8 8 0 0 0 32 28.5 C32 23 24 14 24 14 Z" fill="#F2C230"/></svg>';
function zorluk(n){return '<span class="zr" title="Zorluk '+n+' / 3">'+'●●●'.slice(0,n)+'<span style="opacity:.3">'+'●●●'.slice(0,3-n)+'</span></span>'}
function enIyi(e){return e?'📄 '+e.a+'/'+e.aT+' · 🎓 '+e.l+'/'+e.lT:''}

/* ---------- cihaz seçimi (ana sayfa) ---------- */
function cihazlar(){
 var h='<div class="kdK"><div class="kdUst"><button class="kdGeri" data-x>✕ Kapat</button></div>'+
  '<div class="kdBas"><span class="kk">ÖĞREN → UYGULA</span><h2>'+BASLIK+'</h2><div class="alt">'+ALT+'</div></div>'+
  '<div class="kdTanit">'+maskot('bekle')+'<div><p>Bir cihazın derslerini bitirdiysen sıra sende: toksikoloji makalelerindeki örnek hazırlama adımlarını tezgâhta <b>bir araştırmacı gibi</b> kendin uygula. Önce bir cihaz seç.</p></div></div><div class="kdCihazlar">';
 V.cihazlar.forEach(function(c){var d=durum(c),cl=d.yakinda?'yakinda':d.acik?'acik':'kilit';
  h+='<button class="kdCh '+cl+'" data-c="'+c.id+'"'+(d.yakinda?' aria-disabled="true"':'')+'><span class="ic">'+c.ic+'</span><b>'+esc(c.ad)+'</b>'+
   (d.yakinda?'<span>Makale görevleri hazırlanıyor.</span><em class="rz">YAKINDA</em>':d.acik?'<span>'+c.ad+' · '+d.gBiten+'/'+d.gToplam+' makale tamamlandı</span><em class="rz">AÇIK ›</em>':'<span>🔒 Önce '+esc(c.ad.toLocaleLowerCase('tr-TR'))+' eğitimini tamamla ('+d.biten+'/'+d.toplam+')</span><em class="rz">DERSE GİT ›</em>')+'</button>'});
 var o=goster(h+'</div></div>',true);
 o.querySelector('[data-x]').onclick=kapat;
 o.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var c=cihaz(b.dataset.c),d=durum(c);if(d.yakinda)return;if(d.acik)liste(c.id,{geri:cihazlar});else location.href=adres(c,'')}})}

/* ---------- makale listesi ---------- */
function liste(cid,op){op=op||{};var c=cihaz(cid);if(!c)return;var d=durum(c);
 if(!d.acik){kilitMesaj(cid);return}
 var g=kd().g,L=c.gorevler.map(gorev).filter(Boolean).sort(function(a,b){return a.zorluk-b.zorluk});
 var h='<div class="kdK"><div class="kdUst">'+(op.geri?'<button class="kdGeri" data-g>‹ Cihazlar</button>':'')+'<span class="bos"></span><button class="kdGeri" data-x>✕ Kapat</button></div>'+
  '<div class="kdBas"><span class="kk">KENDİNİ DENE · '+esc(c.ad.toLocaleUpperCase('tr-TR'))+'</span><h2>'+BASLIK+' · '+esc(c.ad)+'</h2><div class="alt">'+ALT+'</div></div>'+
  '<div class="kdTanit">'+maskot('dogru')+'<div><p>Bu bölümde gerçek bir <b>akademik çalışmanın</b> içindesin. Makaleyi oku; öğrendiğin cihazla ilgili, <b>fosforlu kalemle işaretli</b> adımı tezgâhta sen uygula.</p>'+
  '<p>Bu aşamada seni uyarmayacağım: her şey senin ellerinde, <b>numunenin kaderi de</b> 🙂 İşin bitince <b>✅ Değerlendir</b>’e bas; puan raporun açılsın.</p></div></div><div class="kdListe">';
 L.forEach(function(x){var k=g[x.id],m=mak(x);
  h+='<button class="kdKart" data-gid="'+x.id+'"><span class="kod">'+x.id+'</span><span><b>'+esc(m.en.title)+'</b><small>'+esc(m.tr.title)+'</small><span class="et"><span>'+esc(m.alan)+'</span><span>'+esc(m.tur)+'</span>'+zorluk(x.zorluk)+'</span></span>'+
   '<span class="dr'+(k&&k.tamam?' ok':'')+'">'+(k&&k.tamam?'✓ Tamamlandı<br>'+enIyi(k.en):k?'Denendi<br>'+enIyi(k.en):'Başlanmadı')+'</span></button>'});
 var o=goster(h+'</div></div>',true);
 o.querySelector('[data-x]').onclick=kapat;var gb=o.querySelector('[data-g]');if(gb)gb.onclick=op.geri;
 o.querySelectorAll('[data-gid]').forEach(function(b){b.onclick=function(){makale(b.dataset.gid,{geri:function(){liste(cid,op)}})}})}

/* ---------- makale paneli ---------- */
function makale(gid,op){op=op||{};var x=gorev(gid);if(!x)return;var c=cihaz(x.cihaz),m=mak(x),dil=op.dil||'en',t=m[dil];
 /* yöntem: ana alt bölümün önünde (t.on) ve arkasında (t.son) ek alt bölümler olabilir: [{sub, method}] */
 var hl=function(L){return L.map(function(p){return (p.hl===true||p.hl===x.cihaz)?'<mark>'+esc(p.text)+'</mark>':esc(p.text)}).join('')};
 var met=(t.on||[]).concat([{sub:t.sub,method:t.method}],t.son||[]).map(function(b){return '<h3>'+esc(b.sub)+'</h3><p>'+hl(b.method)+'</p>'}).join('');
 var gorevde=!!op.gorevde;
 var h='<div class="kdK"><div class="kdUst">'+(op.geri?'<button class="kdGeri" data-g>‹ Makale listesi</button>':'')+'<span class="bos"></span><button class="kdGeri" data-x>'+(gorevde?'Tezgâha dön ›':'✕ Kapat')+'</button></div>'+
  '<div class="kdM" lang="'+dil+'"><header><div class="m-w m-bi"><div class="m-br">'+LOGO+'<div class="m-bn"><b>ToksiLab</b><span>TRAINING PAPERS</span></div></div><div class="m-bm"><span>'+esc(m.sayi)+'</span><span class="m-pill">Eğitim amaçlı kurgusal yayın</span></div></div></header>'+
  '<main class="m-w"><div class="m-head"><span class="m-kicker">'+esc(m.ust)+' · '+(typeof x.makale==='string'?x.makale:x.id)+'</span><h1>'+esc(t.title)+'</h1>'+
  '<div class="m-authors">'+V.yazarlar.map(function(a){return esc(a)+'<sup>a</sup>'}).join(', ')+'</div><div class="m-affil"><sup>a</sup> '+esc(V.kurum)+'</div>'+
  '<div class="m-dates">'+t.dates.map(function(d){return '<span>'+esc(d)+'</span>'}).join('')+'</div></div>'+
  '<div class="m-actions"><button type="button" class="m-btn m-primary" title="Görsel düğme (eğitim amaçlı)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>PDF indir</button>'+
  '<button type="button" class="m-btn" title="Görsel düğme (eğitim amaçlı)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h4v4c0 3-2 5-4 6"/><path d="M14 7h4v4c0 3-2 5-4 6"/></svg>Atıf</button>'+
  '<button type="button" class="m-btn m-lang" data-dil><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h9"/><path d="M8.5 3v2"/><path d="M6 5c1 4 4 7 7 8"/><path d="M11 5c-1 4-4 7-7 8"/><path d="M13 21l4-9 4 9"/><path d="M14.5 18h5"/></svg>'+(dil==='en'?'Türkçe göster':'Show in English')+'</button></div>'+
  '<div class="m-cols"><article><section class="m-hl"><h2 class="m-label">'+esc(t.hlLabel)+'</h2><ul>'+t.highlights.map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul></section>'+
  '<section><h2>'+esc(t.absTitle)+'</h2><p>'+esc(t.abstract)+'</p></section>'+
  '<div class="m-kw"><strong>'+esc(t.kwLabel)+'</strong>'+t.keywords.map(function(k){return '<span>'+esc(k)+'</span>'}).join('')+'</div>'+
  '<section><h2>'+esc(t.section)+'</h2>'+met+'</section></article>'+
  '<aside><section class="m-card"><h2 class="m-label">MAKALE BİLGİSİ</h2><dl><dt>Kod</dt><dd>'+esc(m.kod)+'</dd><dt>Tür</dt><dd>'+esc(m.tur)+'</dd><dt>Alan</dt><dd>'+esc(m.alan)+'</dd><dt>Cihaz</dt><dd>'+esc(c.ad)+'</dd></dl></section>'+
  '<section class="m-task"><h2 class="m-label">SİMÜLASYON GÖREVİ</h2><p>'+esc(c.gorevMetni||('Makalede fosforlu kalemle işaretlenen '+c.ad.toLocaleLowerCase('tr-TR')+' adımını laboratuvar tezgâhında uygulayın. Örnekleriniz hazırlanmış durumda.'))+'</p>'+
  '<button type="button" data-bas>'+(gorevde?'Tezgâha dön':'Görevi başlat')+'</button></section></aside></div>'+
  '<footer><span>'+NOT_EN+'</span><span>'+NOT_TR+'</span></footer></main></div></div>';
 var o=goster(h,true);
 o.querySelector('[data-x]').onclick=kapat;var gb=o.querySelector('[data-g]');if(gb)gb.onclick=op.geri;
 o.querySelector('[data-dil]').onclick=function(){op.dil=dil==='en'?'tr':'en';makale(gid,op);var mm=document.querySelector('#kdO .kdM');if(mm)mm.scrollIntoView({block:'start'})};
 o.querySelector('[data-bas]').onclick=function(){if(gorevde){kapat();return}location.href=adres(c,'kd='+encodeURIComponent(gid))}}

/* ---------- rapor ---------- */
function kaydet(gid,r){var o=kd(),k=o.g[gid]||{},e=k.en,yeni={a:r.makale.ok,aT:r.makale.top,l:r.ders.ok,lT:r.ders.top,kritik:r.kritik};
 /* en iyi: önce kritik hatasız olan, sonra toplam doğru */
 var iyi=!e||(e.kritik&&!yeni.kritik)||(!!e.kritik===!!yeni.kritik&&yeni.a+yeni.l>e.a+e.l);
 o.g[gid]={tamam:!!(k.tamam||!r.kritik),en:iyi?yeni:e,son:yeni,t:Date.now(),deneme:(k.deneme||0)+1};yaz(LS,o)}
function rapor(gid,r){var x=gorev(gid);if(!x||!r)return;kaydet(gid,r);var c=cihaz(x.cihaz),m=mak(x);
 /* ders başka bir sayfadaysa (ör. SPE raporunda pH şeridi dersi) V.dersSayfa o sayfayı söyler */
 var dk=function(s){var d=V.dersAd[s.ders],sf=(V.dersSayfa||{})[s.ders];return s.ders&&d?'<a class="r-ders" href="'+(sf?sf+'?ders='+s.ders:adres(c,'ders='+s.ders))+'">↺ '+esc(d)+' dersini tekrarla</a>':''};
 var et=function(s){return '<span class="r-et '+(s.tur==='kritik'?'k':'c')+'">'+(s.tur==='kritik'?'KRİTİK':'KÜÇÜK')+'</span><span class="r-et s">'+(s.kaynak==='makale'?'📄 Makale':'🎓 Uygulama')+'</span>'};
 var iyi=r.satir.filter(function(s){return s.ok}),kot=r.satir.filter(function(s){return !s.ok});
 var L=c.gorevler.map(gorev).filter(Boolean).sort(function(a,b){return a.zorluk-b.zorluk}),ix=L.map(function(a){return a.id}).indexOf(gid),sonraki=L[ix+1];
 var h='<div class="kdK"><div class="kdUst"><span class="bos"></span><button class="kdGeri" data-x>Tezgâha dön ›</button></div><div class="kdR">'+
  '<div><div class="r-rk">KULLANIM RAPORU · '+x.id+' · '+esc(m.kod)+'</div><h2>'+esc(m.en.title)+'</h2><div class="r-tr">'+esc(m.tr.title)+' · '+new Date().toLocaleString('tr-TR')+(r.sure!=null?' · süre '+r.sure+' dk':'')+'</div></div>'+
  '<div><span class="r-kr '+(r.kritik?'no':'ok')+'">'+(r.kritik?'✗ Kritik hata var: görev tamamlanmadı':'✓ Görev tamamlandı')+'</span>'+
  '<div class="r-skor"><div class="r-sk"><span>📄 Makaleye uyum</span><b>'+r.makale.ok+'<small>/'+r.makale.top+'</small></b><span>'+esc(c.makaleOlcut||'')+'</span></div>'+
  '<div class="r-sk"><span>🎓 Laboratuvar uygulama bilgisi</span><b>'+r.ders.ok+'<small>/'+r.ders.top+'</small></b><span>'+esc(c.dersOlcut||'')+'</span></div></div></div>'+
  '<div class="r-oz">'+esc(r.ozet)+'</div>'+
  (kot.length?'<h3>Eksik ya da hatalı adımlar</h3><ul>'+kot.map(function(s){return '<li class="no"><i>✗</i><span>'+et(s)+esc(s.metin)+(s.ayrinti?'<span class="r-ay">'+esc(s.ayrinti)+'</span>':'')+dk(s)+'</span></li>'}).join('')+'</ul>':'')+
  (iyi.length?'<h3>Doğru yapılanlar</h3><ul>'+iyi.map(function(s){return '<li class="ok"><i>✓</i><span>'+esc(s.metin)+(s.ayrinti?'<span class="r-ay">'+esc(s.ayrinti)+'</span>':'')+'</span></li>'}).join('')+'</ul>':'')+
  (r.ekHtml||'')+
  '<h3>Sonuç görüntüsü</h3><div class="r-gor">'+(r.svg||'')+'<p>'+esc(r.gorunum||'')+'</p></div>'+
  '<div class="r-bt"><button class="y" data-t>↺ Tekrar dene</button>'+(sonraki?'<button class="p" data-s>Sonraki makale: '+sonraki.id+' ›</button>':'')+'<button data-l>Makale listesine dön</button><button data-y>🖨 Yazdır</button></div></div></div>';
 var o=goster(h,false);
 o.querySelector('[data-x]').onclick=kapat;
 o.querySelector('[data-t]').onclick=function(){location.href=adres(c,'kd='+encodeURIComponent(gid))};
 var s=o.querySelector('[data-s]');if(s)s.onclick=function(){makale(sonraki.id,{geri:function(){liste(c.id)}})};
 o.querySelector('[data-l]').onclick=function(){liste(c.id)};
 o.querySelector('[data-y]').onclick=function(){document.body.classList.add('kdYaz');window.print();setTimeout(function(){document.body.classList.remove('kdYaz')},500)}}
function onay(soru,evet,fn){var h='<div class="kdT">'+maskot('bak')+'<h2>'+esc(soru)+'</h2><p>Değerlendirme son tamamlanan çalıştırmana göre yapılır. Sonra istersen tekrar deneyebilirsin.</p><div class="r-bt"><button data-h>Vazgeç</button><button class="y" data-e>'+esc(evet)+'</button></div></div>';
 var o=goster(h,true);o.querySelector('[data-h]').onclick=kapat;o.querySelector('[data-e]').onclick=function(){kapat();fn()}}

/* ---------- tebrik (son ders bitince bir kez) ---------- */
function tebrikGerek(cid){var c=cihaz(cid);if(!c)return false;var d=durum(c);return d.acik&&!kd().tebrik[cid]}
function tebrik(cid){var c=cihaz(cid);if(!c)return;var o0=kd();o0.tebrik[cid]=1;yaz(LS,o0);
 var renk=['#F2C230','#2BD9C0','#FF6B7A','#5B9BFF','#7EE2A0'],k='';for(var i=0;i<36;i++)k+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+renk[i%5]+';animation-delay:'+(Math.random()*.9).toFixed(2)+'s"></i>';
 var h='<div class="kdT"><div class="kdKonf">'+k+'</div>'+maskot('dogru')+'<h2>Tebrikler! 🎉</h2><p><b>'+esc(c.ad)+'</b> eğitimini başarıyla tamamladın! Şimdi <b>kendini deneme</b> zamanı. Bakalım ne kadar öğrenmişsin?</p>'+
  '<p>Senin için toksikoloji makalelerinden örnek hazırlama adımları seçtim. Bu sefer ipucu yok: makaleyi oku ve bir araştırmacı gibi uygula.</p>'+
  '<div class="r-bt"><button data-h>Daha sonra</button><button class="y" data-e>Kendini Dene’ye git ›</button></div></div>';
 var o=goster(h,true);o.querySelector('[data-h]').onclick=kapat;o.querySelector('[data-e]').onclick=function(){liste(cid)}}

/* ---------- kilitli / yakında mesajı ---------- */
function kilitMesaj(cid,el){var c=cihaz(cid);if(!c)return;var d=durum(c);stil();var b=document.getElementById('kdBalon');
 if(!b){b=document.createElement('div');b.id='kdBalon';b.hidden=true;b.setAttribute('role','status');document.body.appendChild(b);b.onclick=function(){b.hidden=true}}
 b.innerHTML=maskot(d.yakinda?'bak':'bekle')+'<div>'+(d.yakinda?'<b>'+esc(c.ad)+'</b> için makale görevleri hazırlanıyor. <b>Yakında</b> burada olacak!':'Bu bölüm, eğitimi tamamlayınca açılacak. <b>Az kaldı!</b> ('+d.biten+'/'+d.toplam+' ders)')+'</div>';
 b.hidden=false;var r=el&&el.getBoundingClientRect?el.getBoundingClientRect():null;
 if(r&&r.width){b.style.left=Math.min(innerWidth-310,r.right+10)+'px';b.style.top=Math.max(8,Math.min(innerHeight-120,r.top))+'px';b.style.right='auto';b.style.bottom='auto'}
 else{b.style.left='50%';b.style.top='auto';b.style.bottom='24px';b.style.transform='translateX(-50%)'}
 clearTimeout(b._t);b._t=setTimeout(function(){b.hidden=true},6000)}

window.KD={veri:V,cihaz:cihaz,sayfaCihaz:sayfaCihaz,gorev:gorev,durum:durum,kayit:function(){return kd()},
 cihazlar:cihazlar,liste:liste,makale:makale,rapor:rapor,onay:onay,tebrik:tebrik,tebrikGerek:tebrikGerek,kilitMesaj:kilitMesaj,kapat:kapat,
 BASLIK:BASLIK,ALT:ALT};
})();
