/* MY ToksiLab · Rehberli dersler: 3B cihaz sayfaları
   Sayfa doğrudan rehberli açılır; ?ders= yoksa bölüm listesi gösterilir.
   Serbest kullanım aynı sayfada açılır (?serbest=1): görev yok, solda yalnız ⚙ Kontroller eklenir, sağ panel küçültülebilir.
   santrifuj_pilot.html?ders=sentani | senkan | senlle | senepp | sensic | sensira  (tanıma · kandan plazma · faz ayırma · protein çöktürme · soğutma ve kapak · sıra sende)
   vorteks_pilot.html?ders=vortani | vorkul | vorlle   (tanıma · HS viali · ekstraksiyon)
   terazi_pilot.html?ders=terani | terkal | ter10      (tanıma · seviye ve kalibrasyon · 10 mg tartım)
   ultra_pilot.html?ders=ulttani | ultdeg              (tanıma · mobil faz degazlama)
   pipet_pilot.html?ders=piptani | pipsu | pipkan | pipstok | pipdcm | pipsira  (tanıma · ileri · ters · 5 µL · DCM ön ıslatma · sıra sende)
   su_pilot.html?ders=sutani | sudol | susiz            (tanıma · 500 mL şişe · kartuş sızıntısı)
   spe_pilot.html?ders=spetani | spesart | speyuk | speelu  (tanıma · şartlandırma · yükleme · yıkama, kurutma, elüsyon)
   gaz_pilot.html?ders=gaztani | gazoku | gazhe | gazar  (tanıma · göstergeler · helyum ayarı · argon tüpü değişimi)
   ph_pilot.html?ders=phtani | pholc | phuyg  (pH şeridini tanıma · ölçüm adımları · üç çözelti)
   Sayfanın 3B sahnesini ve kendi işlevlerini kullanır; sahneye ve fiziğe dokunmaz. */
(function(){
'use strict';
var Q=null;try{Q=new URLSearchParams(location.search)}catch(e){}
if(!Q)return;
/* geri al motoru (geri_al.js): sayfaya bir kez eklenir; basla() yüklenmesini bekler */
if(!window.GERIAL&&!document.getElementById('geriAlJs')){var gj=document.createElement('script');gj.id='geriAlJs';gj.charset='utf-8';gj.src='geri_al.js?v='+Math.floor(Date.now()/3e5);(document.head||document.documentElement).appendChild(gj)}
/* Kendini Dene (kendini_dene_veri.js, kendini_dene.js): sırayla bir kez eklenir; basla() yüklenmesini bekler */
if(!window.KD&&!document.getElementById('kdJs')){var kv=document.createElement('script');kv.id='kdVeriJs';kv.charset='utf-8';kv.src='kendini_dene_veri.js?v='+Math.floor(Date.now()/3e5);
 kv.onload=function(){var ku=document.createElement('script');ku.id='kdJs';ku.charset='utf-8';ku.src='kendini_dene.js?v='+Math.floor(Date.now()/3e5);(document.head||document.documentElement).appendChild(ku)};(document.head||document.documentElement).appendChild(kv)}
/* ?kd=TL-01: Kendini Dene görevi (sessiz, ipucusuz); ?kd=liste: makale listesi açılır. Eski serbest kullanım adresleri listeye gider. */
var KDQ=Q.get('kd')||'';if(!KDQ&&(Q.get('serbest')==='1'||Q.get('gorev')==='free'))KDQ='liste';
/* &zincir=TL-01: görev bir tam protokolün (zincir) adımı; bitince puan gösterilmez, sıradaki adıma geçilir (kendini_dene.js ZİNCİR) */
var ZQ=Q.get('zincir')||'';
var SERB=false,KDG=null,KDC=null,KDB=0,NOT='';
/* maskot (maskot.js): rehber kartı; yoksa hiçbir şey eklenmez */
var MK=window.MASKOT,MAD=MK?MK.AD:'UZM. MY';function mkart(d,t){return MK?'<div class="mskYer">'+MK.kart(d,t)+'</div>':''}
var SAYFA=location.pathname.split('/').pop()||'';
var LS='toksilab_ders_v1';
var GIRIS=0,P,i=0,UST=0,ustG=false,gecti=false,uyari='',puan=0,sn=0,cevap=null,hataM='',SONP=null,kH=false;
function S(){return window.S}
function adres(d){var q=new URLSearchParams(location.search);q.delete('gorev');q.delete('serbest');if(d)q.set('ders',d);else q.delete('ders');var s=q.toString();return location.pathname+(s?'?'+s:'')}
function ac(d){location.href=adres(d==='liste'?'':d)}
function oku(){try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return {}}}

/* ---------- vorteks ---------- */
function vorteks(){
var AD={'Karıştırma başlığı (kauçuk kap)':'cup','Anahtar: O / ON / TOUCH':'sw','Hız ayar düğmesi':'knob','Güç ışığı':'led','Kaymaz (vantuz) ayaklar':'feet','Gövde ve motor':'body','HS viali (20 mL, krimpli)':'hs','Falkon tüpü 15 mL':'fal','Eppendorf tüpü 1,5 mL':'ep','Tüp rafı':'rack'};
var ADI={cup:'karıştırma başlığı',sw:'anahtar',knob:'hız düğmesi',led:'güç ışığı',feet:'ayaklar',body:'gövde',hs:'HS viali',fal:'Falkon tüpü',ep:'Eppendorf tüpü',rack:'tüp rafı'};
var TUP={hs:'HS viali',fal:'Falkon tüpü',ep:'Eppendorf tüpü'};
/* yanlış tüp alınırsa rafa geri konur */
/* hız kutusu açıksa halka hedefe götüren + / − düğmesine geçer */
function kademeHalka(h){return function(s){var k=document.getElementById('kpop');return k&&!k.hidden?['#'+(s.lvl<h?'kpP':'kpM'),0,0]:['knob',0,54]}}
function yanlisTup(dogru){return function(){var s=S();if(s.held&&s.held!==dogru){var k=s.held;window.toRack();return 'Aldığınız '+TUP[k]+' idi; rafa geri kondu. Yanıp sönen halkanın gösterdiği tüpe tıklayın.'}return ''}}
var DERS={
vortani:{ad:'Cihazı tanıma',ozet:'Vorteks ne işe yarar; başlık, anahtar, hız düğmesi ve tüpler.',baslik:'VORTEKS · CİHAZI TANIMA',mod:'parts',
 adim:[
 {bolum:'Giriş',b:'Vorteks ne işe yarar?',
  html:'<p>Vorteks, bir tüpün içindeki sıvıyı saniyeler içinde karıştıran küçük bir cihazdır. Üstündeki başlık hızla küçük daireler çizer; tüpün dibini başlığa bastırdığınızda sıvının içinde bir <b>girdap</b> oluşur ve içindekiler karışır.</p><p>Laboratuvarda iki iş için kullanılır:</p><ul><li>Kan ile iç standardı karıştırıp <b>tek tip</b> (homojen) hâle getirmek.</li><li>Ekstraksiyonda iki ayrı sıvıyı birbirine iyice temas ettirmek.</li></ul><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.</p>'},
 {bolum:'Parçalar',ask:'Cihazın üstündeki siyah <b>karıştırma başlığına</b> tıklayın.',parca:['cup'],halka:['cup',0,62],
  b:'Karıştırma başlığı',ne:'Kauçuktan yapılmış, çukur bir kaptır. Tüpün dibi buraya oturur.',neden:'Motor başlığı küçük bir daire üzerinde döndürür. Bu hareket tüpteki sıvıya geçer ve girdabı oluşturur.',yanlis:'Tüp başlığa <b>dik ve sıkıca</b> bastırılır. Gevşek tutulan tüp elden kayar.'},
 {bolum:'Parçalar',ask:'Ön yüzdeki <b>anahtara</b> tıklayın.',parca:['sw'],halka:['sw',0,54],
  b:'Anahtar: O / ON / TOUCH',ne:'Cihazın üç konumlu çalışma anahtarıdır.',neden:'<b>O:</b> kapalı. <b>ON:</b> başlık sürekli döner. <b>TOUCH:</b> başlık yalnızca tüp bastırıldığında döner, bırakınca durur.',yanlis:'Kısa karıştırmalarda TOUCH, uzun karıştırmalarda ON kullanılır. İş bitince anahtar O’ya alınır.'},
 {bolum:'Parçalar',ask:'Anahtarın yanındaki yuvarlak <b>hız düğmesine</b> tıklayın.',parca:['knob'],halka:['knob',0,54],
  b:'Hız ayar düğmesi',ne:'Başlığın dönme hızını ayarlar: 0–10 kademe, yaklaşık 0–3000 devir/dakika (rpm).',neden:'Hız, tüpe ve yapılan işe göre seçilir. Küçük hacimde orta hız yeter; ekstraksiyonda yüksek hız gerekir.',yanlis:'<b>Her zaman düşük hızla başlanır</b>, sonra artırılır. Yüksek hızla başlanırsa sıvı kapağa sıçrar.'},
 {bolum:'Parçalar',ask:'Ön yüzdeki küçük <b>güç ışığına</b> tıklayın.',parca:['led'],halka:['led',0,40],
  b:'Güç ışığı',ne:'Anahtar ON ya da TOUCH konumundayken yeşil yanar.',neden:'Cihazın açık olduğunu bir bakışta gösterir.',yanlis:'Işık yanıyorsa cihaz çalışmaya hazırdır; TOUCH modunda başlığa dokunan her şey onu döndürür.'},
 {bolum:'Parçalar',ask:'Cihazın altındaki <b>ayaklardan birine</b> tıklayın.',parca:['feet'],halka:['foot',0,44],
  b:'Kaymaz ayaklar',ne:'Vantuz biçiminde kauçuk ayaklardır.',neden:'Yüksek hızda cihazın titreşimle tezgâh üzerinde yürümesini önler.',yanlis:'Tezgâh kuru ve düz olmalıdır. Islak tezgâhta vantuzlar tutmaz.'},
 {bolum:'Parçalar',ask:'Cihazın <b>gövdesine</b> tıklayın.',parca:['body'],halka:['body',-78,84],
  b:'Gövde ve motor',ne:'İçinde başlığı döndüren motor bulunur.',neden:'Ağır gövde, cihazı çalışırken yerinde tutar.',yanlis:'Üstüne sıvı dökülürse cihaz kapatılır, fişi çekilir ve temizlenir. Sıvı motora ulaşmamalıdır.'},
 {bolum:'Tüpler',ask:'Sağdaki <b>tüp rafına</b> ya da tüplerden birine tıklayın.',parca:['rack','hs','fal','ep'],halka:['rack',-34,120],
  b:'Tüpler ve raf',html:'<p>Rafta üç ayrı tüp duruyor; derslerde bunları kullanacaksınız:</p><ul><li><b>HS viali</b> (kısa, cam, metal kapaklı): kanda alkol analizi için. Kapağı preslenmiştir, açılmaz.</li><li><b>Falkon tüpü</b> (uzun, mavi vidalı kapaklı): ekstraksiyon için.</li><li><b>Eppendorf tüpü</b> (küçük): az hacimli örnekler için.</li></ul><p>Kullanılmayan tüp her zaman rafta, dik durur.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['TOUCH konumunda başlık ne zaman döner?',['Anahtar açıldığı anda, sürekli','Yalnızca tüp başlığa bastırıldığında','Hiç dönmez'],1,'Tüp bırakılınca başlık durur.'],
 ['Hız nasıl ayarlanmalıdır?',['Düşük hızla başlanır, sonra artırılır','Her zaman en yüksek hız seçilir','Hız önemli değildir'],0,'Yüksek hızla başlanırsa sıvı kapağa sıçrar.'],
 ['Kaymaz ayakların görevi nedir?',['Cihazı ısıtmak','Tüpü tutmak','Cihazın tezgâhta yürümesini önlemek'],2,'Bu yüzden tezgâh kuru ve düz olmalıdır.']],
 bitti:function(){S().done.parts=1}},

vorkul:{ad:'İlk karıştırma: HS viali',ozet:'TOUCH modu, hız ayarı, viali başlığa bastırma ve homojenlik.',baslik:'VORTEKS · İLK KARIŞTIRMA',mod:'use',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Kanda alkol analizi için hazırlanmış bir HS vialini karıştıracaksınız. Vialde kan dipte, su ve iç standart üstte duruyor: iki ayrı tabaka.</p><p>Vial bu hâliyle analiz edilirse sonuç yanlış çıkar. Birkaç saniyelik bir karıştırma yeter; bunun için <b>TOUCH</b> modu kullanılır.</p>'},
 {bolum:'Ayar',ask:'<b>Anahtara</b> tıklayın. Her tıklamada konum değişir: O → ON → TOUCH. <b>TOUCH</b> olana kadar tıklayın.',halka:['sw',0,54],izin:['sw'],ok:function(s){return s.sw==='touch'},
  b:'Anahtar TOUCH konumunda',html:'<p>Güç ışığı yandı; sağ üstteki göstergede <b>TOUCH</b> yazıyor. Başlık şu an dönmüyor: TOUCH modunda yalnızca tüp bastırıldığında döner.</p><p>Kısa karıştırmalar için en güvenli moddur; tüpü kaldırdığınız anda cihaz durur.</p>'},
 {bolum:'Ayar',ask:'<b>Hız düğmesine</b> tıklayın ve açılan kutudaki <b>+</b> ile hızı <b>5</b>. kademeye getirin.',halka:kademeHalka(5),izin:['knob'],ok:function(s){return s.lvl===5},hata:function(){var s=S();return s.lvl>5?'Hız '+s.lvl+'. kademede. <b>−</b> ile 5’e indirin.':''},
  b:'Hız: 5. kademe',html:'<p>5. kademe yaklaşık <b>1500 rpm</b>’dir. Küçük bir vial için orta hız yeterlidir:</p><ul><li>Çok düşük hızda girdap oluşmaz, sıvı karışmaz.</li><li>Çok yüksek hızda vial elden kayabilir.</li></ul>'},
 {bolum:'Karıştırma',ask:'Raftaki <b>HS vialine</b> (kısa, koyu kırmızı sıvılı) tıklayarak viali alın.',halka:['tubes.hs',-38,70],izin:['tube:hs'],ok:function(s){return s.held==='hs'||s.cupT==='hs'},hata:yanlisTup('hs'),
  b:'Vial elinizde',html:'<p>Viale bakın: altta koyu kırmızı <b>kan</b>, üstte berrak sıvı (su ve iç standart). İki tabaka henüz karışmamış.</p><p>Vorteksten önce her zaman kapağa bakılır. HS vialinin kapağı preslenmiştir ve sızdırmaz.</p>'},
 {bolum:'Karıştırma',ask:'Viali yerleştirin: <b>karıştırma başlığına</b> tıklayın.',oto:1,halka:['cup',0,62],izin:['cup'],ok:function(s){return s.cupT==='hs'}},
 {bolum:'Karıştırma',ask:'Vialin (ya da başlığın) üstüne <b>basılı tutun</b>. Sıvı tek renk olana kadar bırakmayın.',tut:1,izin:['cup','tube:hs'],canli:function(s){return 'Homojenlik: %'+Math.round(s.mix.hs*100)+(s.press?' · '+Math.round(s.rpm/10)*10+' rpm':' · bekliyor')},halka:['cup',-6,92],ok:function(s){return s.mix.hs>=1},
  hata:function(){var s=S();return s.cupT!=='hs'?'Vial başlıkta değil. Viali alıp başlığa tıklayın.':s.sw!=='touch'?'Anahtar TOUCH konumunda olmalı.':s.lvl<3?'Hız çok düşük; düğmeden 5. kademeye getirin.':''},
  b:'Vial homojen',html:'<p>Bastırdığınızda başlık döndü, bıraktığınızda durdu: TOUCH modu böyle çalışır.</p><p>Sıvı artık <b>tek renk</b>: kan, su ve iç standart tamamen karıştı. Yaklaşık 10 saniye yetti.</p><p>Karışmamış bir vialde cihaz gaz fazından eksik örnek alır ve sonuç düşük çıkar.</p>'},
 {bolum:'Bitirme',ask:'Viali kaldırın: <b>başlığa</b> bir kez, kısaca tıklayın (basılı tutmayın).',oto:1,dugme:['Viali kaldır',function(){if(S().cupT)window.cupTap()}],halka:['cup',-6,92],izin:['cup','tube:hs'],ok:function(s){return s.held==='hs'&&!s.cupT}},
 {bolum:'Bitirme',ask:'Viali yerine koyun: <b>tüp rafına</b> tıklayın.',oto:1,halka:['rack',-34,120],izin:['rack','tube:hs'],ok:function(s){return !s.held&&!s.cupT}},
 {bolum:'Bitirme',ask:'Cihazı kapatın: <b>anahtara</b> tıklayarak <b>O</b> konumuna getirin.',halka:['sw',0,54],izin:['sw'],ok:function(s){return s.sw==='off'},
  b:'İş bitti',html:'<p>Sırayı aklınızda tutun:</p><ul><li>Anahtar <b>TOUCH</b>, hız orta.</li><li>Kapağı kontrol et, viali başlığa koy.</li><li>Sıvı tek renk olana kadar <b>bastır</b>.</li><li>Viali rafa koy, anahtarı <b>O</b> yap.</li></ul><p>Vial artık headspace cihazına yüklenebilir.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['HS viali neden karıştırılır?',['Isınması için','Kan, su ve iç standardın tek tip hâle gelmesi için','Kapağı sıkılaşsın diye'],1,'Karışmamış vialde sonuç düşük çıkar.'],
 ['Kısa bir karıştırma için hangi konum seçilir?',['TOUCH','ON','O'],0,'TOUCH’ta tüp kaldırılınca cihaz kendiliğinden durur.'],
 ['Karıştırmanın yeterli olduğu nasıl anlaşılır?',['Cihaz ses verir','Vial ısınır','Sıvı tek renk olur, tabaka kalmaz'],2,'İki tabaka görünüyorsa karıştırma sürdürülür.']],
 bitti:function(){S().done.hs=1}},

vorlle:{ad:'Sıvı-sıvı ekstraksiyon: Falkon tüpü',ozet:'Kapak kontrolü, düşük hızla başlama, ON modu ve 30 saniye yüksek hız.',baslik:'VORTEKS · EKSTRAKSİYON',mod:'use',kur:function(){var s=S();s.caps.fal=false},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Falkon tüpünde iki sıvı var: altta <b>plazma</b>, üstte <b>organik çözücü</b>. Bu ikisi su ile yağ gibi birbirine karışmaz.</p><p>Aradığımız madde plazmadan çözücüye geçsin diye iki sıvının çok güçlü ve uzun süre karıştırılması gerekir: <b>yüksek hızda 30 saniye</b>. Bunun için <b>ON</b> (sürekli) modu kullanılır.</p><p>Çözücü tüpe yeni eklendi; <b>kapak henüz açık</b>.</p>'},
 {bolum:'Hazırlık',ask:'Raftaki <b>Falkon tüpüne</b> (uzun olan) tıklayarak tüpü alın.',oto:1,halka:['tubes.fal',-60,80],izin:['tube:fal'],ok:function(s){return s.held==='fal'},hata:yanlisTup('fal')},
 {bolum:'Hazırlık',ask:'Tüpün kapağı açık, tezgâhta duruyor. Aşağıdaki düğmeyle kapağı kapatın.',izin:[],dugme:['Kapağı sıkıca kapat',function(){if(!S().caps.fal)window.capToggle()}],ok:function(s){return s.caps.fal},
  hata:function(){var s=S();if(s.cupT==='fal'&&!s.caps.fal){window.cupTap();return 'Kapağı açık tüp başlığa konmaz; tüp elinize geri alındı. Önce kapağı kapatın.'}return ''},
  b:'Önce kapak',html:'<p>Vorteksten önce bakılacak ilk şey kapaktır. Açık ya da gevşek kapakla karıştırılırsa:</p><ul><li>Sıvı dışarı sıçrar; <b>numune kaybolur</b>.</li><li>Tezgâh, cihaz ve eldiven kirlenir (<b>bulaşma</b>).</li><li>Çözücü buharı solunur.</li></ul><p>Vidalı kapak sonuna kadar çevrilerek kapatılır.</p>'},
 {bolum:'Hazırlık',ask:'<b>Hız düğmesine</b> tıklayın ve hızı <b>3</b>. kademeye getirin.',halka:kademeHalka(3),izin:['knob'],ok:function(s){return s.lvl===3},hata:function(){var s=S();return s.lvl>3?'Hız '+s.lvl+'. kademede. <b>−</b> ile 3’e indirin.':''},
  b:'Düşük hızla başlayın',html:'<p>Sonunda yüksek hıza çıkacaksınız, ama <b>başlangıç her zaman düşük hızdadır</b>.</p><p>Yüksek hızla başlanırsa sıvı bir anda kapağa sıçrar. Kapağa yapışan sıvı karışmaya katılmaz ve tüp elinizden kayabilir.</p>'},
 {bolum:'Karıştırma',ask:'Tüpü yerleştirin: <b>karıştırma başlığına</b> tıklayın.',oto:1,halka:['cup',0,62],izin:['cup'],ok:function(s){return s.cupT==='fal'},hata:yanlisTup('fal')},
 {bolum:'Karıştırma',ask:'Tüpü elinizle başlığa <b>bastırarak tutun</b>. Çalıştırmadan önce tutulur.',izin:[],dugme:['✋ Tüpü bastırarak tut',function(){if(!S().hold)window.holdToggle()}],ok:function(s){return s.hold||s.press},
  b:'Tüp her zaman elle tutulur',html:'<p>ON modunda başlık siz durdurana kadar döner, ama tüp başlığın üstünde <b>kendi kendine durmaz</b>: elle bastırılmazsa karışmaz, hız artınca başlıktan <b>fırlar</b> ve tezgâha düşer.</p><p>Bu yüzden önce tüp başlığa bastırılarak tutulur, sonra anahtar açılır; iş bitince önce anahtar kapatılır, sonra tüp bırakılır.</p>'},
 {bolum:'Karıştırma',ask:'<b>Anahtara</b> bir kez tıklayarak <b>ON</b> konumuna getirin.',halka:['sw',0,54],izin:['sw'],ok:function(s){return s.sw==='on'},hata:function(){return S().sw==='touch'?'Anahtar TOUCH konumuna geçti. ON olana kadar yeniden tıklayın.':''},
  b:'ON: sürekli çalışma',html:'<p>Başlık dönmeye başladı ve siz durdurana kadar dönecek. Uzun karıştırmalarda elinizle bastırmanız gerekmez; yine de tüp <b>sıkıca tutulur</b>.</p><p>Şu an hız düşük: sıvı yavaşça dönüyor, ama iki tabaka hâlâ ayrı.</p>'},
 {bolum:'Karıştırma',ask:'Şimdi hızı yükseltin: <b>hız düğmesine</b> tıklayın ve <b>8</b>. kademeye çıkarın.',oto:1,halka:kademeHalka(8),izin:['knob'],ok:function(s){return s.lvl>=7&&s.cupT==='fal'}},
 {bolum:'Karıştırma',ask:'<b>30 saniye</b> yüksek hızda karıştırın. Tüpü ve göstergeyi izleyin…',bekle:1,izin:[],canli:function(s){return 'Yüksek hızda geçen süre: '+Math.min(30,Math.floor(s.tHigh))+' / 30 sn · ekstraksiyon %'+Math.round(s.mix.fal*100)},ok:function(s){return s.mix.fal>=1},
  dugme:['✋ Tüpü bastırarak tut',function(){if(!S().hold)window.holdToggle()}],
  hata:function(){var s=S();return s.cupT!=='fal'?'Tüp başlıkta değil. Tüpü başlığa geri koyun.':!(s.hold||s.press)?'Tüpü bastırarak tutmuyorsunuz: karışmıyor. Aşağıdaki düğmeyle yeniden tutun.':s.sw!=='on'?'Anahtar ON konumunda olmalı.':s.lvl<7?'Hız düştü. En az 7. kademe olmalı.':''},
  b:'Ekstraksiyon tamam',html:'<p>Tüpe bakın: iki tabaka kayboldu, sıvı <b>bulanık</b> ve tek renk. Buna <b>emülsiyon</b> denir: iki sıvı çok küçük damlacıklar hâlinde birbirine karıştı ve aradığımız madde çözücüye geçti.</p><p>Süre kısa tutulursa ya da hız düşük kalırsa maddenin bir kısmı plazmada kalır; sonuç düşük çıkar.</p>'},
 {bolum:'Bitirme',ask:'Tüpü kaldırın: <b>başlığa</b> bir kez, kısaca tıklayın (basılı tutmayın).',oto:1,dugme:['Tüpü kaldır',function(){if(S().cupT)window.cupTap()}],halka:['cup',-6,92],izin:['cup','tube:fal'],ok:function(s){return s.held==='fal'&&!s.cupT}},
 {bolum:'Bitirme',ask:'Cihazı kapatın: <b>anahtara</b> tıklayarak <b>O</b> konumuna getirin.',oto:1,halka:['sw',0,54],izin:['sw'],ok:function(s){return s.sw==='off'}},
 {bolum:'Bitirme',ask:'Tüpü yerine koyun: <b>tüp rafına</b> tıklayın.',halka:['rack',-34,120],izin:['rack','tube:fal'],ok:function(s){return !s.held&&!s.cupT},
  b:'Sıradaki adım: santrifüj',html:'<p>Emülsiyon bu hâliyle kullanılamaz; iki sıvının yeniden ayrılması gerekir. Bunun için tüp <b>santrifüje</b> konur (4000 rpm, 5 dakika). Ardından üstteki çözücü tabakası alınır.</p><p>Aklınızda kalsın:</p><ul><li>Önce <b>kapak</b>.</li><li><b>Düşük</b> hızla başla, sonra yükselt.</li><li>Yüksek hızda <b>30 saniye</b>.</li><li>Tüpü kaldır, cihazı <b>kapat</b>.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Vorteksten önce ilk olarak neye bakılır?',['Tüpün rengine','Kapağın sıkıca kapalı olduğuna','Tezgâhın sıcaklığına'],1,'Açık kapak numune kaybına ve bulaşmaya yol açar.'],
 ['Ekstraksiyonda neden yüksek hız ve 30 saniye gerekir?',['İki sıvının iyice temas etmesi ve maddenin çözücüye geçmesi için','Tüpün ısınması için','Kapağın sıkışması için'],0,'Kısa ya da zayıf karıştırmada madde plazmada kalır.'],
 ['Karıştırma bitti; tüp bulanık. Sıradaki adım nedir?',['Hemen analiz edilir','Bir kez daha vortekslenir','Santrifüjle iki sıvı yeniden ayrılır'],2,'Santrifüjden sonra üstteki çözücü tabakası alınır.']],
 bitti:function(){S().done.lle=1}}
};
return {sayfa:'vorteks_pilot.html',hazir:'__vor',ad:'VORTEKS',model:'MY-Vorteks VX-3000',adTam:'Vorteksin',
 acl:'Cihazı üç kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 3–5 dakika sürer.',
 GM:{parts:'vortani',hs:'vorkul',lle:'vorlle'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['vortani','vorkul','vorlle'],
 senkron:function(s,o){if(o.vortani&&o.vortani.bitti)s.done.parts=1;if(o.vorkul&&o.vorkul.bitti)s.done.hs=1;if(o.vorlle&&o.vorlle.bitti)s.done.lle=1}};
}

/* ---------- analitik terazi ---------- */
function terazi(){
var AD={'Dokunmatik ekran (terminal)':'scr','Sensörler (eller serbest kapı)':'sens','Sol yan kapı':'dl','Sağ yan kapı':'dr','Üst cam':'top','Tartım kefesi (ızgara)':'pan','Seviye göstergesi':'lvl','Ayarlanabilir ayaklar':'feet',
 '→0← Sıfırla':'kz','→T← Dara':'kt','Kaydet':'ks','Ayarlar':'kc','Alüminyum tartım kayığı':'al','Plastik tartım kayığı':'pl','Temiz spatula kabı':'sh','Referans standart':'vi','Erlen':'erl','Balon joje (10 mL, A sınıfı)':'vol','Kirli spatula kabı':'kir','Atık kutusu':'atik'};
var ADI={scr:'ekran',sens:'sensör',dl:'sol kapı',dr:'sağ kapı',top:'üst cam',pan:'tartım kefesi',lvl:'seviye göstergesi',feet:'ayaklar',kz:'Sıfırla tuşu',kt:'Dara tuşu',ks:'Kaydet tuşu',kc:'Ayarlar tuşu',al:'alüminyum kayık',pl:'plastik kayık',sh:'spatula kabı',vi:'referans standart',erl:'erlen',vol:'balon joje',kir:'kirli spatula kabı',atik:'atık kutusu'};
function mg(v){return (v<0?'−':'')+Math.abs(v).toFixed(3).replace('.',',')+' mg'}
function acik(s){return s.tL||s.tR}
function kararli(s){return s.doorL<.05&&s.doorR<.05&&s.hand<=0&&!s.calRun&&performance.now()-s.lastDist>2200}
/* kapı kapalıysa halka sensörü, açıksa hedefi gösterir */
function kapiYaHedef(h){return function(s){return acik(s)?h:['sensR',0,44]}}
function kapiUyari(){return acik(S())?'':'Kapı kapalı; kefeye ulaşamazsınız. Önce <b>sağ sensöre</b> tıklayın.'}
function ekran(s){return 'Ekran: '+mg(s.disp)+(kararli(s)?' · ● KARARLI':' · bekleniyor…')}
var HEDEF=10,TOL=.1;
var DERS={
terani:{ad:'Cihazı tanıma',ozet:'Mikroterazi neden kapalı bir kutudur; ekran, sensörler, kefe, seviye ve tezgâhtaki malzemeler.',baslik:'TERAZİ · CİHAZI TANIMA',mod:'parts',
 adim:[
 {bolum:'Giriş',b:'Analitik terazi ne işe yarar?',
  html:'<p>Bu bir <b>mikroterazidir</b>: 0,000001 g’a, yani <b>1 mikrograma (µg)</b> kadar okur. Bir toz zerresinin bile ağırlığını gösterir.</p><p>Laboratuvarda referans standartlar (saf madde) bununla tartılır. Kalibrasyon çözeltilerinin doğruluğu bu tartıma bağlıdır: burada yapılan hata, analizin sonuna kadar taşınır.</p><p>Bu kadar hassas olduğu için terazi <b>camdan bir kutunun</b> içindedir. Hava akımı, titreşim, eldeki sıcaklık bile okunan değeri değiştirir.</p><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.</p>'},
 {bolum:'Parçalar',ask:'Öndeki <b>dokunmatik ekrana</b> tıklayın.',parca:['scr','kz','kt','ks','kc'],halka:['term',0,70],
  b:'Dokunmatik ekran',ne:'Tartım değerini ve tuşları gösteren terminaldir. Altı ondalık basamak gösterir: 0,000001 g = 1 µg.',neden:'Dört tuş kullanacaksınız: <b>→0← Sıfırla</b> (boş kefe), <b>→T← Dara</b> (kabın ağırlığını düşer), <b>Kaydet</b> (değeri kayda geçirir), <b>Ayarlar</b> (kalibrasyon ve birim).',yanlis:'Değer ancak ekranda <b>● KARARLI</b> yazınca okunur ya da kaydedilir. Oynayan değer kaydedilmez.'},
 {bolum:'Parçalar',ask:'Ekranın üst köşelerindeki küçük <b>sensörlerden</b> birine tıklayın.',parca:['sens'],halka:['sensR',0,44],
  b:'Sensörler (eller serbest)',ne:'Kızılötesi sensörlerdir. Elinizi yaklaştırınca ilgili yan kapı açılır ya da kapanır.',neden:'Kapıya elle dokunmadan çalışırsınız: cam titremez, parmak izi kalmaz, eldiven kirlenmez.',yanlis:'Simülasyonda sensöre tıklamak, elinizi yaklaştırmak demektir.'},
 {bolum:'Parçalar',ask:'Camdan <b>yan kapılardan</b> birine tıklayın.',parca:['dl','dr'],halka:['doorR',0,70],
  b:'Yan kapılar',ne:'Geriye doğru kayarak açılan cam kapılardır. Kayık ve madde kefeye yandan konur.',neden:'Kapalı kutu, hava akımını keser. Kapı kapalıyken değer durulur.',yanlis:'Açık kapıyla okunan değer oynar ve yanlıştır. Değer <b>her zaman kapılar kapalıyken</b> okunur.'},
 {bolum:'Parçalar',ask:'İçerideki yuvarlak <b>tartım kefesine</b> tıklayın.',parca:['pan'],halka:['panHot',0,60],
  b:'Tartım kefesi',ne:'Tartılacak kabın konduğu ızgara biçimli tabladır.',neden:'Izgara yapısı, hava akımının kefeye çarpma etkisini azaltır.',yanlis:'Madde <b>hiçbir zaman doğrudan kefeye</b> konmaz. Önce kefeye bir tartım kayığı konur, madde kayığa eklenir.'},
 {bolum:'Parçalar',ask:'Ekranın köşesindeki <b>seviye göstergesine</b> (su terazisi) tıklayın.',parca:['lvl'],halka:['lvl',0,44],
  b:'Seviye göstergesi',ne:'Ekrana yerleştirilmiş küçük bir su terazisidir.',neden:'Kabarcık ortadaysa terazi düz duruyordur. Eğik terazi yanlış tartar.',yanlis:'Terazinin yeri değişince, tezgâha çarpılınca ve her gün işe başlarken kabarcığa bakılır.'},
 {bolum:'Parçalar',ask:'Terazinin öndeki <b>ayaklarından</b> birine tıklayın.',parca:['feet'],halka:['footR',0,44],
  b:'Ayarlanabilir ayaklar',ne:'Çevrilerek yükseltilip alçaltılan vida ayaklardır.',neden:'Kabarcık ortada değilse ayaklar çevrilerek terazi düzlenir.',yanlis:'Kabarcık her zaman <b>yüksek tarafa</b> kaçar. Ayak, kabarcık ortalanana kadar küçük adımlarla çevrilir.'},
 {bolum:'Malzemeler',ask:'Tezgâhtaki malzemelerden birine tıklayın: <b>tartım kayığı</b>, temiz ya da kirli spatula kabı, referans standart, balon joje ya da atık kutusu.',parca:['al','pl','sh','vi','erl','vol','kir','atik'],halka:['ital',-14,60],
  b:'Tezgâhtaki malzemeler',html:'<p>Tartımda kullanacağınız malzemeler:</p><ul><li><b>Tartım kayığı</b> (alüminyum ya da plastik): maddenin konduğu küçük kap.</li><li><b>Temiz spatula kabı</b>: her madde için yeni, temiz bir spatula alınır.</li><li><b>Kirli spatula kabı</b>: kullanılmış spatula buraya bırakılır; temiz kaba geri konmaz.</li><li><b>Referans standart</b>: sertifikalı saf madde. Fazla alınan madde <b>asla şişeye geri konmaz</b>.</li><li><b>Balon joje</b>: tartılan madde içine aktarılır ve çözücüyle çizgisine tamamlanır.</li><li><b>Atık kutusu</b>: kullanılmış kayık ve fazla alınan madde buraya atılır.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Terazi neden camdan bir kutunun içindedir?',['Toz ve kir kefeye düşmesin diye','Hava akımı ve titreşim değeri değiştirir','Ekran ışıktan etkilenmesin diye'],1,'Bu yüzden değer kapılar kapalıyken okunur.'],
 ['Madde nereye konur?',['Doğrudan kefenin ortasına','Kefedeki tartım kayığına','Önce erlene, sonra kefeye'],1,'Kefeye dökülen madde hem kaybolur hem kefeyi kirletir.'],
 ['Fazla alınan referans standart ne yapılır?',['Standart şişesine geri konur','Atığa atılır, şişeye konmaz','Sonraki tartım için saklanır'],1,'Şişeye geri konan madde stok standardı kirletebilir.']],
 bitti:function(){S().done.parts=1}},

terkal:{ad:'Seviye ve iç kalibrasyon',ozet:'Kabarcığı ayaklarla ortalama ve terazinin kendini referans ağırlıkla ayarlaması.',baslik:'TERAZİ · SEVİYE VE KALİBRASYON',mod:'use',gorev:'level',
 once:function(s){s.lev={x:3,y:-1};s.cal=false;s.levTik=0},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Her gün tartıma başlamadan önce iki şey yapılır:</p><ul><li><b>Seviye:</b> Terazi düz mü? Su terazisindeki kabarcık ortada olmalı.</li><li><b>İç kalibrasyon:</b> Terazi, içindeki bilinen bir ağırlıkla kendini ayarlar.</li></ul><p>Sağ üstteki kutu ekranın yakından görünüşüdür. Kabarcığa bakın: <b>kırmızı ve kenarda</b>. Terazi şu an eğik.</p>'},
 {bolum:'Seviye',ask:'Yanıp sönen halkanın gösterdiği <b>ayağa</b> tıklayın.',halka:function(){var g=window.sugg();return [g&&g[0]==='L'?'footL':'footR',0,44]},ok:function(){var f=document.getElementById('fpop');return f&&!f.hidden},
  b:'Ayak seçildi',html:'<p>Ayağın üstünde iki düğme açıldı:</p><ul><li><b>↻</b> saat yönünde çevirir.</li><li><b>↺</b> saat yönünün tersine çevirir.</li></ul><p>Her çevirmede ayak biraz yükselir ya da alçalır; kabarcık yer değiştirir.</p><p><b>Kural:</b> kabarcık her zaman <b>yüksek tarafa</b> kaçar. Bir kez çevirip kabarcığa bakın: merkeze yaklaşıyorsa aynı yöne devam edin, uzaklaşıyorsa öbür yöne çevirin. Gerekirse öbür ayağa geçin.</p>'},
 {bolum:'Seviye',ask:'Kabarcığı ortalayın: <b>↻</b> ya da <b>↺</b> ile ayağı çevirin, kabarcığın nereye gittiğine bakın; gerekirse öbür ayağa geçin.',canli:function(s){var g=window.sugg();return window.levelOk()?'Kabarcık ortada ✓':(s.levTik||0)<2?'Kabarcığa bakın: yüksek tarafa kaçar. Çevirip izleyin.':g?'İpucu: '+(g[0]==='L'?'sol':'sağ')+' ayağı '+(g[1]>0?'↻':'↺')+' çevirin':'…'},
  halka:function(s){var g=window.sugg(),a=g&&g[0]==='L'?'footL':'footR',b=a==='footL'?'footR':'footL';return (s.levTik||0)<2?[[a,0,44],[b,0,44]]:[a,0,44]},ok:function(){return window.levelOk()},
  b:'Terazi düz',html:'<p>Kabarcık ortada ve <b>yeşil</b>. Terazi artık düz duruyor.</p><p>Kural: kabarcık her zaman <b>yüksek tarafa</b> kaçar. Hangi taraf yüksekse o taraftaki ayak alçaltılır.</p><p>Eğik bir terazide kefeye gelen yük doğru ölçülmez; sonuç her tartımda biraz sapar.</p>'},
 {bolum:'Kalibrasyon',ask:'Ekrandaki <b>Ayarlar</b> tuşuna tıklayın.',halka:['keyc',0,40],ok:function(s){return s.menu||s.calRun>0||s.cal},
  b:'Ayarlar menüsü',html:'<p>Menüde iki seçenek var: <b>iç kalibrasyon</b> ve tartım birimi (g / mg).</p><p>Kalibrasyondan önce iki koşul aranır: <b>kapılar kapalı</b> ve <b>kefe boş</b>. Şu an ikisi de sağlanıyor.</p>'},
 {bolum:'Kalibrasyon',ask:'Açılan menüde <b>⚖ İç kalibrasyon</b> düğmesine tıklayın.',oto:1,halka:function(s){return s.menu?['#smCal',0,0]:['keyc',0,40]},ok:function(s){return s.calRun>0||s.cal}},
 {bolum:'Kalibrasyon',ask:'Kalibrasyon sürüyor. Bu sırada kapılara ve kefeye dokunmayın…',bekle:1,canli:function(s){return s.cal?'Kalibrasyon tamam ✓':'Kalibrasyon sürüyor… '+Math.max(0,Math.ceil(s.calRun))+' sn'},ok:function(s){return s.cal&&!s.calRun},
  b:'İç kalibrasyon tamam',html:'<p>Terazinin içinde motorla inip kalkan, ağırlığı tam bilinen bir <b>referans ağırlık</b> vardır. Terazi bu ağırlığı tartar ve gördüğü değeri gerçek değerle eşleştirerek kendini ayarlar.</p><p>İç kalibrasyon yapılır:</p><ul><li>Her gün işe başlarken,</li><li>Oda sıcaklığı değişince,</li><li>Terazi yerinden oynatılıp yeniden düzlenince.</li></ul><p>Terazi şimdi tartıma hazır.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Kabarcık sağa kaçmışsa terazinin hangi tarafı yüksektir?',['Sağ taraf','Sol taraf','Kabarcık yükseklikle ilgili değildir'],0,'Kabarcık her zaman yüksek tarafa kaçar.'],
 ['İç kalibrasyondan önce hangi koşullar sağlanmalıdır?',['Kefede boş bir kayık bulunmalı','Kapılar kapalı, kefe boş, terazi düz','Bir kapı açık, kefe boş olmalı'],1,'Aksi hâlde terazi kendini yanlış ayarlar.'],
 ['İç kalibrasyon ne zaman yapılır?',['Yalnızca terazi ilk alındığında','Her gün başlarken, sıcaklık değişince','Yalnızca terazi hata verdiğinde'],1,'Terazi yerinden oynatılınca da yinelenir.']],
 bitti:function(){S().done.level=1}},

ter10:{ad:'10,00 mg referans standart tartımı',ozet:'Birim, kayık, dara, spatulayla ekleme, kararlı değeri kaydetme, balon jojeye aktarma ve toparlama.',baslik:'TERAZİ · 10 mg TARTIM',mod:'use',gorev:'w10',
 once:function(s){s.lev={x:0,y:0};s.cal=true;s.unit='g'},kur:function(){var s=S();s.viKapali=true;s.unit='g'},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Bir referans standarttan <b>10,00 mg</b> tartacaksınız. Kabul edilen aralık <b>± 0,10 mg</b>: 9,90 ile 10,10 mg arası.</p><p>Bu madde bir balon jojeye aktarılıp çözülecek ve kalibrasyon çözeltisi olacak. Tartımdaki her hata, o çözeltiyle yapılan bütün ölçümlere geçer.</p><p>Terazi düzlendi ve kalibre edildi. Ekran şu an <b>gram</b> gösteriyor; miligram tartımda önce birimi <b>mg</b> yapacaksınız.</p>'},
 {bolum:'Birim',ask:'Ekrandaki <b>Ayarlar</b> tuşuna tıklayın.',oto:1,halka:['keyc',0,40],izin:['key:c'],ok:function(s){return s.menu||s.unit==='mg'}},
 {bolum:'Birim',ask:'Açılan menüde birimi <b>mg</b> yapın.',oto:1,halka:function(s){return s.menu?['#smMg',0,0]:['keyc',0,40]},izin:['key:c'],ok:function(s){return s.unit==='mg'},
  b:'Birim: mg',html:'<p>Ekran artık miligram gösteriyor: <b>0,000 mg</b>. Miligram tartımda değer bu birimde okunur ve kaydedilir; gram ile miligram karıştırılırsa sonuç 1000 kat sapar.</p>'},
 {bolum:'Kayık',ask:'Sağ yan kapıyı açın: ekranın sağ üstündeki <b>sensöre</b> tıklayın.',halka:['sensR',0,44],izin:['sens'],ok:function(s){return acik(s)},
  b:'Kapı açıldı',html:'<p>Sağ üstteki ekran kutusuna bakın: kapı açılınca değer <b>oynamaya</b> başladı. Bu, içeri giren hava akımıdır.</p><p>Kapı açıkken okunan hiçbir değere güvenilmez.</p>'},
 {bolum:'Kayık',ask:'Tezgâhtaki <b>alüminyum tartım kayığına</b> tıklayarak kayığı alın.',halka:function(s){return s.boat==='pl'?['#dGeri',0,0]:['ital',-14,60]},izin:['item:al','item:pl','pan','sens'],ok:function(s){return s.held==='al'||s.boat==='al'},geriTam:function(s){return s.held==='pl'||s.boat==='pl'},
  hata:function(){var s=S();if(s.boat==='pl')return 'Plastik kayık <b>statik yük</b> tutar: ekrandaki değer yavaşça kayıyor ve <b>KARARLI</b> gelmiyor. <b>↶ Geri al</b> ile geri alıp alüminyum kayığı seçin.';if(s.held==='pl')return 'Bu <b>plastik</b> kayık. İsterseniz kefeye koyup ne olduğunu görün; sonra <b>↶ Geri al</b> ile geri alıp alüminyum kayığı seçin.';if(s.held==='sp'){window.item('sh');return 'Spatulayı aldınız; yerine kondu. Önce kayık alınır.'}return ''},
  b:'Alüminyum kayık',html:'<p>Alüminyum kayık hafiftir ve <b>statik elektrik</b> tutmaz. Plastik kaplar statik yüklenebilir; toz tanecikleri kenarlara yapışır ve değer kayar.</p>'},
 {bolum:'Kayık',ask:'Kayığı yerleştirin: içerideki <b>tartım kefesine</b> tıklayın.',halka:kapiYaHedef(['panHot',0,60]),ok:function(s){return s.boat==='al'},hata:kapiUyari,
  b:'Kayık kefede',html:'<p>Kayık kefenin <b>ortasına</b> kondu. Kenara konan yük, bazı terazilerde küçük bir sapma yaratır.</p><p>Değer durulunca ekran kayığın kendi ağırlığını gösterir (yaklaşık 148,6 mg). Bu ağırlığı birazdan dara ile düşeceksiniz.</p>'},
 {bolum:'Dara',ask:'Kapıyı kapatın: <b>sağ sensöre</b> yeniden tıklayın.',oto:1,halka:['sensR',0,44],ok:function(s){return !acik(s)}},
 {bolum:'Dara',ask:'Değer durulunca ekranda <b>● KARARLI</b> yazar. Sonra <b>→T← Dara</b> tuşuna tıklayın.',canli:ekran,halka:function(s){return acik(s)?[s.tR?'sensR':'sensL',0,44]:['keyt',0,40]},ok:function(s){return s.ev.tare&&s.boat==='al'},hata:function(){var s=S();return acik(s)?'Kapı açık. Dara kapılar kapalıyken alınır.':s.pendingTare?'Terazi değerin durulmasını bekliyor; durulunca dara kendiliğinden alınacak.':''},
  b:'Dara alındı',html:'<p>Ekran <b>sıfır</b> oldu. Kayığın ağırlığı artık hesaba katılmıyor; bundan sonra ekran yalnızca <b>eklediğiniz maddeyi</b> gösterir.</p><p>Dara, kefede bir kap varken kullanılır. Boş kefe için <b>Sıfırla</b> tuşu vardır.</p>'},
 {bolum:'Ekleme',ask:'<b>Referans standart</b> şişesinin kapağını açın: boş elle şişeye tıklayın.',halka:['itvi',0,60],izin:['item:vi'],ok:function(s){return !s.viKapali},
  b:'Şişe açık',html:'<p>Standart şişesi yalnız madde alınırken açık tutulur. İş bitince hemen kapatılır: açık şişede madde nem çeker ve kirlenebilir.</p>'},
 {bolum:'Ekleme',ask:'Tezgâhtaki <b>temiz spatula kabına</b> tıklayarak bir spatula alın.',halka:['itsh',0,60],izin:['item:sh'],ok:function(s){return s.held==='sp'},
  b:'Temiz spatula',html:'<p>Her standart için <b>yeni ve temiz</b> bir spatula kullanılır. Başka bir maddeye değmiş spatula, standarda o maddeyi bulaştırır (<b>çapraz bulaşma</b>).</p><p>İşi biten spatula temiz kaba değil, sağdaki <b>kirli spatula kabına</b> bırakılır.</p>'},
 {bolum:'Ekleme',ask:'<b>Referans standart</b> şişesine tıklayarak spatulaya biraz madde alın.',oto:1,halka:['itvi',0,60],izin:['item:vi'],ok:function(s){return s.spLoad}},
 {bolum:'Ekleme',ask:'Kapıyı açın (<b>sağ sensör</b>), sonra <b>kayığa</b> (kefeye) tıklayarak madde ekleyin. Ekran 8,5 mg’ı geçene kadar birkaç kez ekleyin.',canli:function(s){return 'Ekran: '+mg(s.disp)+(acik(s)?' · kapı açık: değer oynar':'')+' · hedef 10,00 mg'},halka:kapiYaHedef(['panHot',0,60]),
  ok:function(s){return s.powder>=8.5},
  b:'Hedefe yaklaştınız',html:function(){return (S().powder>HEDEF+TOL?'<p><b>Hedef aşıldı</b>. Sıradaki adımda fazlalığı alacaksınız.</p>':'')+'<p>Spatuladan her seferinde 1–4 mg kadar madde düştü. Hedefe çok yaklaşınca bu kadar büyük adımlarla devam edilmez: hedef kolayca aşılır.</p><p>Son miligramlar için spatulaya <b>hafifçe vurarak</b> birkaç tanecik düşürülür.</p>'}},
 {bolum:'Ekleme',ask:'<b>Az (hafif vur)</b> ile kayığa ekleyin. Kontrol için kapıyı kapatın ve <b>● KARARLI</b> olunca ekranı okuyun: <b>9,900–10,100 mg</b> arasındaysa adım geçer. Değilse kapıyı açıp düzeltin (aştıysanız <b>Fazlayı al</b>).',canli:function(s){return 'Ekran: '+mg(s.disp)+' · '+(acik(s)?'kapı açık: değer oynar':window.stable()?'● KARARLI':'bekleniyor…')+' · mod: '+(s.sp==='az'?'Az':'Bol')},
  dugme:[['Az (hafif vur)',function(){S().sp='az';window.render()}],['Fazlayı al',function(){window.removeExcess()}]],halka:function(s){return acik(s)?['panHot',0,60]:Math.abs(s.disp-HEDEF)<=TOL&&!window.stable()?null:['sensR',0,44]},
  ok:function(s){return !acik(s)&&window.stable()&&Math.abs(s.disp-HEDEF)<=TOL},hata:function(){var s=S();if(acik(s)||!window.stable())return '';var d=s.disp-HEDEF;return d>TOL?'Ekran '+mg(s.disp)+': hedef aşıldı. Kapıyı açıp <b>Fazlayı al</b> düğmesine basın. Alınan madde şişeye değil, atığa gider.':d<-TOL?'Ekran '+mg(s.disp)+': '+mg(-d)+' eksik. Kapıyı açıp <b>Az</b> ile biraz daha ekleyin.':''},
  b:'Aralıktasınız',html:function(){return '<p>Kapılar kapalı, değer kararlı: <b>'+mg(S().disp)+'</b>. Aralıktasınız.</p><p>Kapı açıkken ekrandaki değer hava akımıyla oynar; aralık kararı her zaman kapı kapalı ve <b>● KARARLI</b> değerle verilir.</p><p>Hedef aşılırsa fazlalık spatulayla alınır ve <b>atığa</b> atılır. Stok şişesine geri konmaz.</p>'}},
 {bolum:'Kayıt',azIpucu:1,ask:'Spatulayı bırakın: kullanılmış spatula <b>kirli spatula kabına</b> gider.',halka:function(s){return s.temizKirli?['#dGeri',0,0]:['itkir',0,60]},izin:['item:kir','item:sh'],ok:function(s){return s.held!=='sp'&&!s.temizKirli},
  hata:function(){return S().temizKirli?'Kullanılmış spatula <b>temiz</b> kaba konmaz: kaptaki temiz spatulalar kirlendi (çapraz bulaşma). <b>↶ Geri al</b> ile geri alıp kirli spatula kabına bırakın.':''},
  b:'Spatula kirli kapta',html:'<p>Kullanılmış spatula yıkamaya gider. Temiz kaba konan bir spatula, sıradaki tartımda başka bir standarda bu maddeyi taşır.</p>'},
 {bolum:'Kayıt',azIpucu:1,ask:'Standart şişesinin <b>kapağını kapatın</b>: boş elle şişeye tıklayın.',halka:['itvi',0,60],izin:['item:vi'],ok:function(s){return s.viKapali},oto:1},
 {bolum:'Kayıt',azIpucu:1,ask:'<b>● KARARLI</b> yazısını bekleyin, sonra ekrandaki <b>Kaydet</b> tuşuna tıklayın.',canli:ekran,halka:function(s){return s.res&&s.res.acik?['#dGeri',0,0]:['keys',0,40]},izin:['key:s','sens'],ok:function(s){return s.res&&s.res.ok},
  hata:function(){var s=S();return s.res&&s.res.acik?'Kapı açıkken kaydettiniz: değer güvenilmez. Yakın ekranda kırmızı <b>KAYIT ⚠</b> işareti çıktı. <b>↶ Geri al</b> ile geri alın, kapıyı kapatıp <b>● KARARLI</b> olunca kaydedin.':s.res&&!s.res.ok?'Kayıt kabul edilmedi: değer aralık dışında. Kapıyı açıp Az ya da Fazlayı al ile düzeltin, sonra yeniden kaydedin.':''},
  b:function(){return 'Kaydedildi: '+mg(S().res.v)},html:'<p>Değer kapılar kapalı ve <b>kararlıyken</b> kaydedildi. Kayıt tarih, saat, terazi numarası ve kullanıcı adıyla laboratuvarın kayıt sistemine (LIMS) geçer.</p><p>Ekran miligram biriminde: 10,000 mg = 0,010000 g.</p><p>Kâğıda elle yazılan değerlerde okuma ve yazım hatası olabilir; bu yüzden değer terazinin kendi kaydından alınır.</p>'},
 {bolum:'Aktarım',azIpucu:1,ask:'Kapıyı açın (<b>sağ sensör</b>), sonra <b>kefeye</b> tıklayarak dolu kayığı alın.',oto:1,halka:kapiYaHedef(['panHot',0,60]),izin:['sens','pan'],ok:function(s){return (s.held==='al'&&s.heldPow>0)||s.ev.transfer}},
 {bolum:'Aktarım',azIpucu:1,ask:'Tezgâhtaki <b>balon jojeye</b> tıklayarak maddeyi aktarın.',halka:['volMid',0,80],izin:['item:vol','sens'],ok:function(s){return s.ev.transfer&&s.fl.vol>0},hata:function(){var s=S();if(s.fl.erl>0)return 'Madde erlene boşaltıldı. Kalibrasyon çözeltisi kesin hacim ister; balon joje kullanılır. Bölümü yeniden deneyin.';return ''},
  b:'Madde balon jojede',html:function(){var s=S(),v=s.res&&s.res.v||s.fl.vol,c=(v/10).toFixed(3).replace('.',',');return '<p>Kayıktaki madde <b>10 mL’lik balon jojeye</b> aktarıldı. Ardından:</p><ul><li>Kayık az miktar çözücüyle (ör. metanol) jojenin içine <b>durulanır</b>; kayıkta tanecik kalmaz.</li><li>Madde çözülür, joje çözücüyle <b>çizgisine</b> tamamlanır.</li></ul><p>Stok derişimi <b>kaydedilen kütleyle</b> hesaplanır: '+mg(v)+' / 10 mL = <b>'+c+' mg/mL</b> (yaklaşık 1 mg/mL). Etikete ve hesaba bu gerçek değer yazılır.</p>'}},
 {bolum:'Toparlama',azIpucu:1,ask:'Boş kayık elinizde: <b>atık</b> kutusuna tıklayarak atın.',halka:['itatik',0,60],izin:['item:atik','sens'],ok:function(s){return !s.held&&(s.atikN||0)>0},
  b:'Kayık atıldı',html:'<p>Tartım kayığı tek kullanımlıktır. Kullanılmış kayık yığına geri konmaz: üzerinde madde kalıntısı vardır.</p>'},
 {bolum:'Toparlama',azIpucu:1,ask:'Terazinin <b>kapısını kapatın</b> (sağ sensör).',halka:['sensR',0,44],izin:['sens'],ok:function(s){return !acik(s)},
  b:'Kapı kapalı',html:'<p>Terazi kapısı kapalı bırakılır: içeri toz girmez.</p><p>Ekran şimdi <b>eksi</b> bir değer gösteriyor: dara kayıkla alınmıştı, kayık kalkınca terazi kayığın ağırlığını eksik görüyor.</p>'},
 {bolum:'Toparlama',azIpucu:1,ask:'Kefe boş: ekranı <b>→0← Sıfırla</b> tuşuyla sıfırlayın.',halka:['keyz',0,40],izin:['key:z'],ok:function(s){return !s.boat&&!s.tare&&Math.abs(s.disp)<.05},
  b:'Tartım tamam',html:'<p>Ekran <b>0,000 mg</b>. Terazi sıradaki kullanıcı için hazır: kapı kapalı, ekran sıfırda, standart şişesi kapalı, spatula kirli kapta, kayık atıkta.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Dara tuşu ne yapar?',['Boş kefede ekranı sıfırlar','Kabın ağırlığını düşer, ekran sıfır olur','Değeri LIMS kaydına gönderir'],1,'Böylece ekran yalnızca eklenen maddeyi gösterir.'],
 ['Değer ne zaman kaydedilir?',['Kapı açıkken, madde eklenir eklenmez','Kapılar kapalı, ● KARARLI yazarken','Ekrandaki değer en yükseğe çıkınca'],1,'Açık kapıda değer hava akımıyla oynar.'],
 ['±0,10 mg aralığı aşıldı (ekranda 10,25 mg). Ne yaparsınız?',['Fazlayı spatulayla alıp atığa atarım','Fazlayı standart şişesine geri koyarım','Değeri 10,00 mg olarak kaydederim'],0,'Şişeye geri konan madde stoku kirletir; kaydedilen değer her zaman ekrandaki gerçek değerdir.'],
 ['Hedefe yaklaşınca nasıl eklenir?',['Spatulaya hafifçe vurarak, az az','Bol miktarda, tek seferde, hızlıca','Kayığı sallayarak, tozu yayarak'],0,'Büyük adımlarla hedef kolayca aşılır.']],
 bitti:function(){S().done.w10=1}},

/* Sıra sende: komutsuz 5,00 mg tartım (ortak motor: sira:{…}); seviye biraz bozuk gelir */
tersira:{ad:'Sıra sende: 5,00 mg tart',ozet:'Komut yok: yeni bir standarttan 5,00 mg’ı kendin tart, balon jojeye aktar ve toparla. Takılırsan 💡 İpucu.',baslik:'TERAZİ · SIRA SENDE',mod:'use',gorev:'ws',
 once:function(s){s.lev={x:2,y:0};s.cal=true;s.unit='g'},kur:function(){var s=S();s.viKapali=true;s.unit='g';s.sp='bol'},
 adim:[
 {bolum:'Giriş',b:'Sıra sende!',html:'<p>Yeni bir referans standarttan <b>5,00 mg</b> tartıp <b>balon jojeye</b> aktaracaksın. Kabul aralığı <b>± 0,10 mg</b> (4,90–5,10 mg).</p><p><b>Bu bölümde adım adım komut yok.</b> Ne yapacağını önceki derslerden biliyorsun: işe başlamadan önceki kontrollerden toparlamaya kadar kendin karar ver, kendin uygula.</p><ul><li>Takılırsan sağdaki <b>💡 İpucu</b> düğmesine bas: ilk basışta ne yapman gerektiği <b>yazar</b>, ikinci basışta <b>sarı halka</b> nereye tıklayacağını gösterir.</li><li>Ciddi bir hata yaparsan durdurulursun; ne olduğuna bak, <b>↶ Geri al</b> ile düzelt.</li><li>Spatulanın ekleme biçimi (bol / az) ve fazlayı alma düğmesi panelde <b>Araçlar</b> altında.</li><li>Sonunda bir karne alırsın: ipucusuz ve hatasız bitirirsen ⭐⭐⭐.</li></ul><p>Hazırsan <b>Devam</b>’a bas.</p>'},
 {bolum:'Uygulama',ask:'Yeni referans standarttan <b>5,00 mg</b> (± 0,10 mg) tart, kaydet, <b>balon jojeye</b> aktar ve tezgâhı toparla.',
  /* terazinin cevabı (kayıt kabul / ret ve nedeni) görünsün: sayfanın kendi yazısı derste gizli */
  canli:function(s){var L=[ekran(s)+(acik(s)?' · kapı açık':'')],y=(document.getElementById('say')||{}).textContent||'';
   if(!s.res&&/kararsız/i.test(y))L.push('⏳ Kaydet: değer kararsız; ● KARARLI olunca yeniden bas');
   if(s.res){var v=mg(s.res.v),n=s.unit!=='mg'?'birim mg değil':Math.abs(s.res.v-5)>.1?'aralık dışı (4,900–5,100 mg)':!(window.levelOk()&&s.cal)?'terazi düz ya da kalibre değil':!s.ev.tare?'dara alınmamış':'bir hazırlık eksik';
    L.push(s.res.acik?'Son kayıt: '+v+' · ⚠ kırmızı (kapı açıktı)':s.res.ok?'Son kayıt: '+v+' · ✓ kabul edildi':'Son kayıt: '+v+' · ✗ kabul edilmedi: '+n)}
   return L.join('\n')},
  dugme:[[function(s){return (s.sp==='bol'?'✓ ':'')+'Bol (normal ekleme)'},function(){S().sp='bol';window.render()}],[function(s){return (s.sp==='az'?'✓ ':'')+'Az (hafif vur)'},function(){S().sp='az';window.render()}],['Fazlayı al',function(){window.removeExcess()}]],
  sira:{
   adim:[
    {ad:'Seviyeyi kontrol edip teraziyi düzlemek',ipucu:'İşe başlamadan önce sağ üstteki ekranda <b>su terazisine</b> bak: kabarcık ortada mı? Değilse öndeki <b>ayaklara</b> tıklayıp çevir; kabarcık her zaman yüksek tarafa kaçar.',ok:function(s){return window.levelOk()||!!s.res},halka:function(){var f=document.getElementById('fpop'),g=window.sugg(),L=g&&g[0]==='L';if(g&&f&&!f.hidden&&document.getElementById('fpT').textContent.indexOf(L?'Sol':'Sağ')===0)return ['#'+(g[1]>0?'fpCW':'fpCCW'),0,0];return [L?'footL':'footR',0,44]}},
    {ad:'İç kalibrasyonu yapmak',ipucu:'Terazi düzlenince (ayak çevrilince) kalibrasyon bozulur. Kapılar kapalı, kefe boşken <b>Ayarlar → ⚖ İç kalibrasyon</b>.',ok:function(s){return (s.cal&&!s.calRun)||!!s.res},halka:function(s){return s.calRun?null:acik(s)?[s.tR?'sensR':'sensL',0,44]:s.menu?['#smCal',0,0]:['keyc',0,40]}},
    {ad:'Birimi mg yapmak',ipucu:'Ekran <b>gram</b> gösteriyor. Miligram tartımda önce birimi <b>mg</b> yap: <b>Ayarlar</b> → mg.',ok:function(s){return s.unit==='mg'},halka:function(s){return s.menu?['#smMg',0,0]:['keyc',0,40]}},
    {ad:'Doğru tartım kayığını almak',ipucu:'Tezgâhtan bir <b>tartım kayığı</b> al. Hangisi statik yük tutmaz?',ok:function(s){return s.held==='al'||s.boat==='al'||!!s.ev.transfer},halka:['ital',-14,60]},
    {ad:'Kayığı kefeye koymak',ipucu:'Kapıyı aç (<b>sağ sensör</b>) ve kayığı <b>tartım kefesine</b> koy.',ok:function(s){return s.boat==='al'||(s.held==='al'&&s.heldPow>0)||!!s.ev.transfer},halka:kapiYaHedef(['panHot',0,60])},
    {ad:'Darayı almak',ipucu:'Kapıyı kapat, değer <b>● KARARLI</b> olunca <b>→T← Dara</b>.',ok:function(s){return !!s.ev.tare&&(s.boat==='al'||s.heldPow>0||!!s.ev.transfer)},halka:function(s){return acik(s)?[s.tR?'sensR':'sensL',0,44]:['keyt',0,40]}},
    {ad:'Standart şişesini açmak',ipucu:'<b>Referans standart</b> şişesinin kapağını aç: boş elle şişeye tıkla.',ok:function(s){return !s.viKapali||(s.powder>0||s.heldPow>0)||!!s.ev.transfer},halka:['itvi',0,60]},
    {ad:'Temiz spatula almak',ipucu:'<b>Temiz spatula kabından</b> bir spatula al.',ok:function(s){return s.held==='sp'||(s.powder>0||s.heldPow>0)||!!s.ev.transfer},halka:['itsh',0,60]},
    {ad:'Spatulaya madde almak',ipucu:'Spatula elindeyken <b>standart şişesine</b> tıkla: spatulaya madde alırsın.',ok:function(s){return s.spLoad||(s.powder>0||s.heldPow>0)||!!s.ev.transfer},halka:['itvi',0,60]},
    {ad:'Hedefe (4,90–5,10 mg) ulaşmak',ipucu:'Kapıyı açıp <b>kayığa</b> tıklayarak madde ekle. Hedefe yaklaşınca Araçlar’dan <b>Az (hafif vur)</b> seç; aşarsan <b>Fazlayı al</b>. Kapıyı kapatıp <b>● KARARLI</b> değeri oku: 4,900–5,100 mg.',ok:function(s){return Math.abs(s.powder-5)<=.1||!!(s.res&&s.res.ok)||!!s.ev.transfer},
     halka:function(s){if(!acik(s))return ['sensR',0,44];if(s.powder>5.1)return ['#dersP [data-dg="2"]',0,0];if(s.powder>3.6&&s.sp==='bol')return ['#dersP [data-dg="1"]',0,0];if(!s.spLoad&&s.held==='sp')return ['itvi',0,60];return ['panHot',0,60]}},
    {ad:'Kullanılmış spatulayı kirli kaba bırakmak',ipucu:'İşi biten spatula yıkamaya gider: hangi kaba?',ok:function(s){return (s.kirN||0)>0},halka:['itkir',0,60]},
    {ad:'Standart şişesini kapatmak',ipucu:'Standart şişesi açık kaldı: boş elle şişeye tıklayıp <b>kapat</b>.',ok:function(s){return s.viKapali&&((s.powder>0||s.heldPow>0)||!!s.ev.transfer)},halka:['itvi',0,60]},
    {ad:'Kararlı değeri kaydetmek',ipucu:'Kapılar kapalı ve <b>● KARARLI</b> yazarken ekrandaki <b>Kaydet</b> tuşuna bas.',ok:function(s){return !!(s.res&&s.res.ok)},halka:function(s){return acik(s)?[s.tR?'sensR':'sensL',0,44]:['keys',0,40]}},
    {ad:'Dolu kayığı kefeden almak',ipucu:'Kapıyı aç ve <b>kefeye</b> tıklayarak dolu kayığı al.',ok:function(s){return (s.held==='al'&&s.heldPow>0)||!!s.ev.transfer},halka:kapiYaHedef(['panHot',0,60])},
    {ad:'Maddeyi balon jojeye aktarmak',ipucu:'Kalibrasyon çözeltisi kesin hacim ister: maddeyi <b>balon jojeye</b> aktar.',ok:function(s){return !!s.ev.transfer&&s.fl.vol>0},halka:['volMid',0,80]},
    {ad:'Boş kayığı atmak',ipucu:'Kayık tek kullanımlık: boş kayığı <b>atık kutusuna</b> at.',ok:function(s){return (s.atikN||0)>0},halka:['itatik',0,60]},
    {ad:'Kapıyı kapatmak',ipucu:'Terazinin <b>kapısını kapat</b> (sağ sensör).',ok:function(s){return !acik(s)},halka:['sensR',0,44]},
    {ad:'Boş kefede ekranı sıfırlamak',ipucu:'Ekran eksi gösteriyor: kefe boşken <b>→0← Sıfırla</b>.',ok:function(s){return !s.boat&&!s.tare&&Math.abs(s.disp)<.05},halka:['keyz',0,40]}],
   kritik:[
    {id:'seviye',m:'Su terazisine bak: kabarcık <b>kırmızı</b>, ortada değil.',ders:'terkal',kotu:'Terazi düzlenmeden tartıma başlandı: eğik terazi yanlış tartar.',kosul:function(s){return s.powder>0&&!window.levelOk()}},
    {id:'kal',m:'Tartıma başladın ama terazi bu yerinde, bu hâliyle <b>kalibre edilmedi</b>.',ders:'terkal',kotu:'Terazi düzlendikten sonra iç kalibrasyon yapılmadan tartıldı.',kosul:function(s){return s.powder>0&&!s.cal}},
    {id:'plastik',m:'Ekrandaki değer yavaşça <b>kayıyor</b>; ● KARARLI gelmiyor.',ders:'ter10',kotu:'Plastik kayık kullanıldı: statik yük değeri kaydırır. Alüminyum kayık seçilir.',kosul:function(s){return s.boat==='pl'}},
    {id:'dara',m:'Madde eklendi; ekran kayığın ağırlığını da tartıyor.',ders:'ter10',kotu:'Darası alınmadan madde eklendi: ekran kayık + madde gösterir.',kosul:function(s){return s.powder>0&&!!s.boat&&!s.ev.tare}},
    {id:'dokme',m:'Madde <b>kefeye</b> döküldü.',ders:'ter10',kotu:'Madde kayık olmadan döküldü: kayıp ve kefe kirlendi.',kosul:function(s){return s.spill>0}},
    {id:'temiz',m:'Temiz spatula kabı <b>kırmızıya</b> döndü.',ders:'ter10',kotu:'Kullanılmış spatula temiz kaba kondu: çapraz bulaşma.',kosul:function(s){return !!s.temizKirli}},
    {id:'acik',m:'Kayıt <b>kırmızı</b> işaretlendi (KAYIT ⚠).',ders:'ter10',kotu:'Kapı açıkken kaydedildi: değer hava akımıyla oynuyordu.',kosul:function(s){return !!(s.res&&s.res.acik)}},
    {id:'erlen',m:'Madde <b>erlene</b> boşaltıldı.',ders:'ter10',kotu:'Madde erlene aktarıldı: kalibrasyon çözeltisi kesin hacim ister, balon joje kullanılır.',kosul:function(s){return s.fl.erl>0}}],
   kucuk:[
    {id:'birim',ders:'ter10',kotu:'Tartıma gram biriminde başlandı: miligram tartımda birim önce mg yapılır.',kosul:function(s){return s.powder>0&&s.unit!=='mg'}},
    {id:'kayitRed',ders:'ter10',kotu:'Kayıt bir kez kabul edilmedi (değer aralık dışındaydı ya da bir hazırlık eksikti).',kosul:function(s){return !!(s.res&&!s.res.ok&&!s.res.acik)}}]}}],
 soru:[],
 bitti:function(){S().done.w10=1}}
};
/* rehberli derste her adımda yalnız yönlendirilen parça etkileşimli (adım metnine göre) */
['terkal','ter10'].forEach(function(id){DERS[id].adim.forEach(function(a){if(!a.ask||a.izin)return;var t=a.ask;
 var M=[['ayağa','foot'],['Kabarcığı ortalayın','foot'],['<b>Ayarlar</b>','key:c'],['İç kalibrasyon','key:c'],['Kalibrasyon sürüyor',''],
  ['tartım kayığına','item:al item:pl'],['tartım kefesine','sens pan'],['Dara</b>','sens key:t'],['spatula kabına','item:sh'],['Referans standart','item:vi'],
  ['<b>kayığa</b>','sens pan'],['Az (hafif vur)','sens pan'],['Kaydet</b>','key:s'],['dolu kayığı','sens pan'],['balon jojeye','item:vol'],['sensör','sens']];
 for(var k=0;k<M.length;k++)if(t.indexOf(M[k][0])>=0){a.izin=M[k][1]?M[k][1].split(' '):[];return}})});
return {sayfa:'terazi_pilot.html',hazir:'__bal',ad:'ANALİTİK TERAZİ',model:'MY-Terazi µ6',adTam:'Analitik terazinin',
 acl:'Teraziyi üç kısa bölümde, adım adım öğrenin; sonunda <b>Sıra sende</b> bölümünde komutsuz kendin uygula. Sırayla ilerlemeniz önerilir; her bölüm 3–6 dakika sürer.',
 GM:{parts:'terani',level:'terkal',w10:'ter10',w5:'ter10'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['terani','terkal','ter10','tersira'],
 senkron:function(s,o){if(o.terani&&o.terani.bitti)s.done.parts=1;if(o.terkal&&o.terkal.bitti)s.done.level=1;if(o.ter10&&o.ter10.bitti)s.done.w10=1},
 /* derste ve görevde fareyle sensörün üstünde durmak kapıyı açmaz (sayfa window.__izin varken bekler); fare nesnenin adını gösterir */
 kur:function(){}};
}
/* ---------- ultrasonik banyo ---------- */
function ultra(){
var AD={'Paslanmaz çelik hazne (3 L)':'tank','Su seviyesi işareti (2/3)':'mark','“Kuru çalıştırma” uyarısı':'dry','Süre göstergesi (Min · Sec)':'tmin','Sıcaklık göstergesi (Set · Actual °C)':'ttmp','Tuşlar':'bt','Ultrasonic ve Heating ışıkları':'led','Tutamaklar':'hdl','Paslanmaz sepet':'basket','Su kabı':'jug','Mobil faz şişesi (1 L)':'bottle','Kuru ekstrakt tüpleri (yüzer spor)':'rack'};
var ADI={tank:'hazne',mark:'su seviyesi işareti',dry:'kuru çalıştırma uyarısı',tmin:'süre göstergesi',ttmp:'sıcaklık göstergesi',bt:'tuşlar',led:'ışıklar',hdl:'tutamaklar',basket:'sepet',jug:'su kabı',bottle:'mobil faz şişesi',rack:'tüp sporu'};
function L1(v){return v.toFixed(1).replace('.',',')+' L'}
function popAcik(){var b=document.getElementById('bpop');return b&&!b.hidden}
function pop(sec,yedek){return function(){return popAcik()&&document.querySelector(sec)?[sec,0,0]:yedek}}
var DERS={
ulttani:{ad:'Cihazı tanıma',ozet:'Ultrason nasıl çalışır; hazne, 2/3 çizgisi, panel, sepet ve su kabı.',baslik:'ULTRASONİK BANYO · TANIMA',mod:'parts',gorev:'parts',
 adim:[
 {bolum:'Giriş',b:'Ultrasonik banyo ne işe yarar?',
  html:'<p>Ultrasonik banyo, su dolu çelik bir haznedir. Tabanındaki parçalar suya insan kulağının duyamayacağı kadar yüksek frekansta (40 kHz) <b>ses dalgası</b> verir.</p><p>Bu dalgalar suda milyonlarca minik kabarcık oluşturur ve bu kabarcıklar hemen patlar. Buna <b>kavitasyon</b> denir.</p><p>Laboratuvarda iki iş için kullanılır:</p><ul><li><b>Degazlama:</b> LC-MS/MS mobil fazındaki çözünmüş havayı çıkarmak.</li><li><b>Çözme:</b> tüp duvarına yapışmış kuru kalıntıyı çözücüde çözmek.</li></ul><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.</p>'},
 {bolum:'Parçalar',ask:'Çelik <b>hazneye</b> tıklayın.',parca:['tank'],halka:['part:tank',0,80],
  b:'Hazne',ne:'Yaklaşık 3 litrelik paslanmaz çelik kaptır. Ses dalgasını veren parçalar tabanına yapıştırılmıştır.',neden:'Ses dalgası suyla numuneye geçer. Numune doğrudan değil, <b>suyun içinden</b> etkilenir.',yanlis:'Hazneye numune çözeltisi dökülmez; içinde yalnızca su olur. Numune kendi kabında suya konur.'},
 {bolum:'Parçalar',ask:'Haznenin iç duvarındaki <b>su seviyesi işaretine</b> tıklayın.',parca:['mark','tank'],halka:['part:mark',0,56],
  b:'2/3 çizgisi',ne:'Haznenin yaklaşık üçte ikisini gösteren çizgidir.',neden:'Numune kabı içindeyken su bu çizgide olmalıdır. Ses dalgası en iyi bu seviyede iletilir.',yanlis:'Az su: ses enerjisi metalde kalır, parçalar ısınıp bozulur. Fazla su: numune konunca taşar.'},
 {bolum:'Parçalar',ask:'Ön paneldeki çarpı işaretli <b>“kuru çalıştırma” uyarısına</b> tıklayın.',parca:['dry'],halka:['part:dry',0,44],
  b:'Kuru çalıştırma uyarısı',ne:'“Susuz çalıştırmayın” anlamına gelen simgedir.',neden:'Susuz çalışan banyo birkaç saniyede bozulur.',yanlis:'Banyo <b>hiçbir zaman</b> boşken açılıp çalıştırılmaz.'},
 {bolum:'Parçalar',ask:'Paneldeki <b>süre göstergesine</b>, sıcaklık göstergesine ya da tuşlardan birine tıklayın.',parca:['tmin','ttmp','bt','led'],halka:['part:tmin',0,56],
  b:'Kontrol paneli',html:'<ul><li><b>Süre (Min):</b> 1–99 dakika ayarlanır. Süre bitince cihaz durur ve öter.</li><li><b>Sıcaklık (°C):</b> solda ayar, sağda suyun gerçek sıcaklığı.</li><li><b>Tuşlar:</b> süre ▲▼, sıcaklık ▲▼, ortada sarı <b>▶❚❚</b> (başlat / duraklat), altta kırmızı <b>⏻</b> (aç / kapat).</li><li><b>Işıklar:</b> Ultrasonic = ultrason çalışıyor; Heating = ısıtıcı çalışıyor.</li></ul><p>Ultrason suyu kendiliğinden de yavaşça ısıtır.</p>'},
 {bolum:'Parçalar',ask:'Haznenin içindeki <b>paslanmaz sepete</b> tıklayın.',parca:['basket','tank'],halka:['part:basket',0,64],
  b:'Sepet',ne:'Haznenin içine oturan delikli çelik sepettir.',neden:'Numune kabı sepete konur. Sepet titreşimi eşit dağıtır ve cam şişeyi tabana çarpmaktan korur.',yanlis:'Şişe haznenin tabanına doğrudan konmaz.'},
 {bolum:'Malzemeler',ask:'Tezgâhtaki <b>su kabına</b> ya da <b>mobil faz şişesine</b> tıklayın.',parca:['jug','bottle','rack'],halka:['part:jug',0,60],
  b:'Su kabı ve mobil faz şişesi',html:'<ul><li><b>Su kabı:</b> hazne bununla doldurulur. Su kirlenince değiştirilir.</li><li><b>Mobil faz şişesi (1 L):</b> LC-MS/MS’in kullandığı sıvı (su + %0,1 formik asit). Bir sonraki bölümde bunu degaze edeceksiniz.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Ultrasonik banyoda numuneyi etkileyen nedir?',['Sıcak hava','Sudaki ses dalgalarının oluşturduğu minik kabarcıklar (kavitasyon)','Mıknatıs'],1,'Ses dalgası suyun içinden numune kabına geçer.'],
 ['Hazne ne kadar doldurulur?',['Yaklaşık 2/3’üne kadar','Ağzına kadar','Birkaç santim, az su yeter'],0,'Az su cihazı bozar, fazla su taşar.'],
 ['Banyo susuz çalıştırılırsa ne olur?',['Hiçbir şey olmaz','Daha hızlı çalışır','Ses dalgasını veren parçalar ısınıp bozulur'],2,'Paneldeki çarpı işaretli simge bunu hatırlatır.']],
 bitti:function(){S().done.parts=1}},

ultdeg:{ad:'Mobil fazı degaze etme',ozet:'Hazneyi doldurma, kapağı gevşetme, 10 dakika ısıtmasız ultrason ve kapatma.',baslik:'ULTRASONİK BANYO · DEGAZLAMA',mod:'use',gorev:'degas',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>LC-MS/MS’in <b>mobil fazı</b> (1 L su + %0,1 formik asit) içinde çözünmüş hava vardır. Bu hava cihazın pompasında kabarcık yapar:</p><ul><li>Basınç dalgalanır,</li><li>Maddelerin çıkış zamanı kayar,</li><li>Sonuçlar tutarsız olur.</li></ul><p>Bu yüzden şişe kullanılmadan önce ultrasonik banyoda <b>degaze edilir</b>: çözünmüş hava kabarcık hâlinde dışarı atılır.</p>'},
 {bolum:'Hazırlık',ask:'Tezgâhtaki <b>su kabına</b> tıklayın; açılan kutudan <b>+0,5 L</b> ile hazneye su ekleyin. Haznede 1,5–2,0 L olunca durun.',canli:function(s){return 'Haznedeki su: '+L1(s.water)+' · hedef 1,5–2,0 L (şişe konunca +0,45 L)'},
  halka:pop('#w1',['part:jug',0,60]),izin:['part:jug','bath','part:tank','part:mark','part:basket'],ok:function(s){return s.water>=1.5&&s.water<=2.05},hata:function(){return S().water>2.05?'Su fazla. Kutudaki <b>Banyoyu boşalt</b> ile boşaltıp yeniden doldurun.':''},
  b:'Su hazır',html:'<p>Haznede yeterince su var. Şişe konunca su yükselecek ve <b>2/3 çizgisine</b> gelecek.</p><p>Su seviyesi şişeyle birlikte hesaplanır: önce boş haznede çizgiye kadar doldurursanız, şişeyi koyunca taşar.</p>'},
 {bolum:'Hazırlık',ask:'Cihazı açın: paneldeki kırmızı <b>⏻</b> tuşuna tıklayın.',halka:['key:pw',0,40],izin:['key:pw'],ok:function(s){return s.pow},
  b:'Cihaz açık',html:'<p>Ekranda ayarlı süre (dakika) ve sıcaklık görünüyor.</p><p>Degazlamada <b>ısıtma yapılmaz</b>. Isınan mobil fazdan çözücü buharlaşır ve bileşimi değişir. Sıcaklık ayarı oda sıcaklığında kalır.</p>'},
 {bolum:'Şişe',ask:'<b>Mobil faz şişesine</b> tıklayın ve açılan kutudan <b>Kapağı yarım tur gevşet</b>’i seçin.',halka:pop('#b1',['bottle',0,64]),izin:['bottle'],ok:function(s){return s.bot.cap==='loose'},
  b:'Kapak gevşek',html:'<p>Kapak yarım tur gevşetildi, ama şişenin üstünde duruyor.</p><ul><li>Kapak <b>sıkı</b> kalırsa çıkan gaz kaçamaz; degazlama olmaz, şişede basınç birikir.</li><li>Kapak <b>tamamen açılırsa</b> şişeye toz ve banyo suyu girebilir.</li></ul>'},
 {bolum:'Şişe',ask:'Şişeye yeniden tıklayın ve <b>Şişeyi banyoya (sepete) koy</b>’u seçin.',halka:pop('#b2',['bottle',0,64]),izin:['bottle'],ok:function(s){return s.bot.in},
  b:'Şişe sepette',html:function(){var s=S(),lv=s.water+.45;return '<p>Şişe sepete kondu; su yükseldi: haznede şimdi <b>'+L1(lv)+'</b>.</p><p>Su seviyesi şişedeki sıvının seviyesine yakın olmalı. Böylece ses dalgası şişedeki sıvının tamamına ulaşır.</p>'}},
 {bolum:'Çalıştırma',ask:'Süreyi <b>10 dakikaya</b> getirin: süre göstergesinin altındaki <b>▲</b> tuşuna tıklayın.',canli:function(s){return 'Ayarlı süre: '+s.tmin+' dk · hedef 10 dk'},halka:function(s){return [s.tmin>10?'key:tDn':'key:tUp',0,36]},izin:['key:tUp','key:tDn'],ok:function(s){return s.tmin===10},
  hata:function(){return S().tmin>10?'Süre 10 dakikayı geçti. <b>▼</b> ile azaltın.':''},
  b:'Süre: 10 dakika',html:'<p>Mobil faz degazlaması için <b>10–15 dakika</b> yeterlidir. Daha uzun süre bir yarar sağlamaz; su ısınır ve çözücü buharlaşır.</p>'},
 {bolum:'Çalıştırma',ask:'Ortadaki sarı <b>▶❚❚</b> tuşuna tıklayarak ultrasonu başlatın.',oto:1,halka:['key:go',0,40],izin:['key:go'],ok:function(s){return s.ev.start}},
 {bolum:'Çalıştırma',ask:'Ultrason çalışıyor. Şişeyi izleyin… (Simülasyonda 1 saniye = 1 dakika.)',bekle:1,izin:[],canli:function(s){var r=Math.max(0,Math.ceil(s.rem));return (s.ev.fin?'Süre bitti ✓':'Kalan: '+Math.floor(r/60)+' dk '+(r%60)+' sn')+' · çözünmüş gaz %'+Math.round(s.bot.gas)},ok:function(s){return s.ev.fin},
  b:'Degazlama tamam',html:function(){return '<p>Çalışırken şişenin içinden <b>kabarcıklar</b> yükseldi: bu, sıvıdan çıkan çözünmüş havadır. Çözünmüş gaz %100’den <b>%'+Math.round(S().bot.gas)+'</b>’e indi.</p><p>Süre bitince cihaz öttü ve kendiliğinden durdu.</p>'}},
 {bolum:'Bitirme',ask:'Şişeye tıklayın ve <b>Şişeyi banyodan çıkar</b>’ı seçin.',oto:1,halka:pop('#b2',['bottle',0,64]),izin:['bottle'],ok:function(s){return !s.bot.in}},
 {bolum:'Bitirme',ask:'Şişeye yeniden tıklayın ve <b>Kapağı sıkıca kapat</b>’ı seçin.',oto:1,halka:pop('#b1',['bottle',0,64]),izin:['bottle'],ok:function(s){return s.bot.cap==='tight'}},
 {bolum:'Bitirme',ask:'Cihazı kapatın: kırmızı <b>⏻</b> tuşuna tıklayın.',halka:['key:pw',0,40],izin:['key:pw'],ok:function(s){return !s.pow},
  b:'Mobil faz hazır',html:'<p>Şişenin dışı kuru bir kâğıtla silinir, üzerine tarih ve hazırlayanın adı yazılır, sonra LC-MS/MS’e bağlanır. Cihazda pompa bir süre yeni sıvıyla yıkanır (<b>purge</b>).</p><p>Aklınızda kalsın:</p><ul><li>Su <b>2/3</b> çizgisine (şişeyle birlikte).</li><li>Kapak <b>gevşek</b>, ısıtma <b>yok</b>.</li><li><b>10 dakika</b> ultrason.</li><li>Şişeyi çıkar, kapağı <b>sık</b>, cihazı <b>kapat</b>.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Mobil faz neden degaze edilir?',['Rengi açılsın diye','Çözünmüş hava pompada kabarcık yapıp basıncı dalgalandırmasın diye','Soğusun diye'],1,'Kabarcıklar çıkış zamanlarını kaydırır, sonuçlar tutarsız olur.'],
 ['Degazlamada şişenin kapağı nasıl olmalıdır?',['Sıkıca kapalı','Tamamen açık','Yarım tur gevşek'],2,'Gaz kaçabilir, ama toz ve su girmez.'],
 ['Degazlama sırasında banyo ısıtılır mı?',['Hayır; ısınan mobil fazın bileşimi buharlaşmayla değişir','Evet, 60 °C’ye','Evet, kaynayana kadar'],0,'Ultrason suyu zaten biraz ısıtır.']],
 bitti:function(){S().done.degas=1}}
};
return {sayfa:'ultra_pilot.html',hazir:'__ult',ad:'ULTRASONİK BANYO',model:'3 L · 40 kHz',adTam:'Ultrasonik banyonun',
 acl:'Cihazı iki kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 3–5 dakika sürer.',
 GM:{parts:'ulttani',degas:'ultdeg'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['ulttani','ultdeg'],
 senkron:function(s,o){if(o.ulttani&&o.ulttani.bitti)s.done.parts=1;if(o.ultdeg&&o.ultdeg.bitti)s.done.degas=1}};
}

/* ---------- santrifüj ---------- */
function santrifuj(){
var AD={'Kapak (kilitli)':'lid','Ekran':'lcd','PROG tuşu':'k_prog','RCF tuşu':'k_rcf','SELECT tuşu':'k_select','START/STOP tuşu':'k_start','Ayar düğmesi':'knob','Rotor':'rotor','Rotor somunu (mil)':'hub','Rotor haznesi':'bowl','Tüp rafı (tepsi)':'rack'};
var ADI={lid:'kapak',lcd:'ekran',k_prog:'PROG tuşu',k_rcf:'RCF tuşu',k_select:'SELECT tuşu',k_start:'START/STOP tuşu',knob:'ayar düğmesi',rotor:'rotor',hub:'rotor somunu',bowl:'rotor haznesi',rack:'tüp rafı',tube:'tüp'};
for(var i=1;i<=5;i++)AD['Kan '+i]='tube';
function tup(id){return S().tray.filter(function(t){return t.id===id})[0]}
function g2(v){return v.toFixed(2).replace('.',',')}
function rpm(v){return Math.round(v).toLocaleString('tr-TR')}
function mmss(sn){sn=Math.max(0,Math.round(sn));return Math.floor(sn/60)+':'+('0'+sn%60).slice(-2)}
function tol(s){return {buc:.5,mic:.15,ang:.5}[s.rotor]||.5}
function denge(s){var v=window.imb(),n=s.slots.filter(Boolean).length,t=tol(s);return 'Rotorda '+n+' tüp · dengesizlik '+g2(v.m)+' g (sınır '+g2(t)+' g)'+(n&&v.m>t?' ✗':n?' ✓':'')}
function ekran(s){return 'Ekran: P'+(s.prog||'–')+' · '+rpm(s.rpm)+' rpm · '+mmss(s.sec)+' · '+Math.round(s.tset)+' °C · ayar alanı: '+({v:'hız',t:'süre',c:'sıcaklık'}[s.sel2]||'hız')}
function sicak(s){return 'Hazne '+s.temp.toFixed(1).replace('.',',')+' °C · ayar '+Math.round(s.tset)+' °C · '+(s.cool?(s.temp>s.tset+.5?'ön soğutma sürüyor…':'soğutuldu ✓'):'soğutma kapalı')}
function calisma(s){return {idle:'Hazır',accel:'Hızlanıyor',run:'Çalışıyor',decel:'Yavaşlıyor',error:'DENGESİZLİK, duruyor'}[s.phase]+' · '+rpm(Math.round(s.cur/10)*10)+' rpm · kalan '+mmss(s.phase==='idle'?0:s.left)}
/* kapak açıkken ön kenar ekranın üstüne çıkar; halka kapağın görünen alt bandına (menteşe tarafı) konur */
var KAPAK=function(s){return s&&s.lid==='open'?['lid',0,70]:['lidH',-10,80]};
/* raftaki yerleşmemiş tüplerin hepsine sarı halka; tüp seçiliyse önerilen karşı yuvaya da */
function tupHalka(tur,yk){return function(s){var L=s.tray.filter(function(t){return (tur?tur.indexOf(t.kind)>=0:true)&&t.where==null}).map(function(t){return ['tubes.'+t.id,yk||-46,56]});
 var N=s.slots.length;if(s.sel){for(var k=0;k<N;k++){if(s.slots[k]&&!s.slots[(k+N/2)%N]){L.unshift(['slotHot.'+s.rotor+'.'+((k+N/2)%N)+'.hs',0,46]);break}}}return L.length?L:null}}
/* ayar düğmesi açılır kutusu açıksa halka sağ/sol düğmede */
/* seçili tüp için yuva: karşısı boş kalmış tüpün karşısı, yoksa karşısıyla birlikte boş ilk yuva */
/* hepsi yerleşti ama karşısı boş tüp var: o tüpü göster (tıklayınca rotordan alınır, yeniden yerleştirilir) */
function karsisizHalka(s){var N=s.slots.length;for(var k=0;k<N;k++){if(s.slots[k]&&!s.slots[(k+N/2)%N])return ['slotHot.'+s.rotor+'.'+k+'.hs',0,46]}return null}
function yuvaHalka(s){var N=s.slots.length,h=N/2,k;for(k=0;k<N;k++){if(s.slots[k]&&!s.slots[(k+h)%N])return ['slotHot.'+s.rotor+'.'+((k+h)%N)+'.hs',0,46]}for(k=0;k<h;k++){if(!s.slots[k]&&!s.slots[k+h])return ['slotHot.'+s.rotor+'.'+k+'.hs',0,46]}return null}
function dugmeHalka(yon){return function(){var k=document.getElementById('kpop');return k&&!k.hidden?['#'+(yon<0?'kL':'kR'),0,0]:['keys.knob',0,54]}}
function ac_(){return {bolum:'Hazırlık',ask:'<b>Kapağa</b> tıklayarak kapağı açın.',oto:1,halka:KAPAK,izin:['lid'],ok:function(s){return s.lid==='open'}}}
function kapat_(){return {bolum:'Çalıştırma',ask:'<b>Kapağa</b> tıklayarak (sarı halkanın gösterdiği yere) <b>kapağı kapatın</b>.',halka:KAPAK,izin:['lid'],ok:function(s){return s.lid==='closed'&&s.f.closed},
  hata:function(){var s=S();return s.lid==='closed'&&!s.f.placed?'Yerleşim tamamlanmadan kapak kapandı. Kapağı yeniden açıp tüpleri dengeli yerleştirin.':''},
  b:'Kapak kapalı',html:'<p>Kapak kapandı. Çalışma sırasında kapak <b>kilitlenir</b>: rotor tamamen durmadan açılamaz. Dönen bir rotora el değmesi ciddi yaralanmaya yol açar; kapağı zorlamayın.</p>'}}
function start_(){return {bolum:'Çalıştırma',ask:'Kırmızı <b>START/STOP</b> tuşuna basın.',halka:['keys.start',0,40],izin:['key:start'],ok:function(s){return s.phase!=='idle'||!!s.result},
  hata:function(){var s=S();return s.msg==='Err'?'Cihaz başlamadı: hız, takılı rotorun sınırının üstünde. Hızı düşürün.':s.msg==='LId'?'Kapak açık; cihaz çalışmaz. Önce kapağı kapatın.':''},
  b:'Santrifüj hızlanıyor',html:'<p>Rotor birkaç saniyede ayarlanan hıza çıkar; o sırada cihaz dengesizliği de ölçer. Dengesizlik sınırı aşılırsa kendini durdurur.</p><p>Süre, rotor <b>ayarlanan hıza ulaştığında</b> saymaya başlar. Simülasyonda süre hızlandırılmıştır.</p>'}}
function bekle_(){return {bolum:'Çalıştırma',ask:'Santrifüj çalışıyor. Kapaktaki <b>pencereden</b> rotoru izleyin; rotor <b>tamamen durana</b> kadar bekleyin.',bekle:1,izin:[],canli:calisma,ok:function(s){return s.phase==='idle'&&!!s.result},
  b:'Rotor durdu',html:'<p>Süre doldu, rotor yavaşladı ve durdu; ekranda <b>End</b> yazıyor. Kapak kilidi ancak şimdi açılır.</p><p>Bitince tüpler <b>sarsılmadan</b> alınır: ayrılan tabakalar yeniden karışmasın.</p>'}}
function sonuc_(ok,kotu){return {bolum:'Sonuç',ask:'<b>Kapağı açın</b> ve tüplere bakın.',halka:KAPAK,izin:['lid'],ok:function(s){return s.f.done},
  b:function(){var k=S().tray.filter(function(t){return t.st}).map(function(t){return t.st}),w=k.indexOf('bad')>=0?'bad':k.indexOf('mid')>=0?'mid':'ok';return w==='ok'?'Ayrım tamam ✓':'Ayrım yetersiz'},
  html:function(){var r=S().result,k=S().tray.filter(function(t){return t.st}).map(function(t){return t.st}),w=k.indexOf('bad')>=0?'bad':k.indexOf('mid')>=0?'mid':'ok';
   return '<p>'+rpm(r.rpm)+' rpm · '+(r.min).toFixed(1).replace('.',',')+' dakika.</p>'+(w==='ok'?ok:kotu)}}}
var KOVA='<p>Takılı rotor <b>kovalı (swing-out) rotor</b>: dört kolun ucunda dört kova, her kovada turuncu adaptörde 4 yuva (toplam 16). En fazla <b>4500 rpm</b>. Rotor dönerken kovalar dışa doğru yatay açılır; tüpler dönme sırasında yatay durur, çöken madde tüpün tam dibinde toplanır.</p><p>Yuvalar numaralıdır: <b>1–4</b> birinci kova, <b>5–8</b> ikinci, <b>9–12</b> üçüncü, <b>13–16</b> dördüncü. Karşılıklı kovalar <b>1. ↔ 3.</b> ve <b>2. ↔ 4.</b>; bir yuvanın tam karşısı <b>8 yuva ötesidir</b> (1 ↔ 9, 5 ↔ 13).</p>';
/* rotorun arka kovası (ekranda en üstte): öndeki kova hazne duvarının arkasında kalır; halkanın ortası görünen kovaya düşer */
function onKova(){var en=null,y=1e9;for(var k=0;k<16;k++){try{var p=window.scrOf('slotHot.buc.'+k+'.hs');if(p[1]<y){y=p[1];en=k}}catch(e){}}return en==null?['rotorG.buc',0,170]:['slotHot.buc.'+en+'.hs',0,70]}
var KUR=function(rot){return function(){var s=S();if(s.rotor!==rot){s.rotor=rot;s.slots=Array({buc:16,mic:24,ang:12}[rot]).fill(null);s.tray.forEach(function(t){t.where=null})}var k=document.getElementById('kpop');if(k)k.hidden=true}};

var DERS={
sentani:{ad:'Cihazı tanıma',ozet:'Santrifüj ne yapar; kapak, ekran, tuşlar tek tek, ayar düğmesi, rotor ve denge.',baslik:'SANTRİFÜJ · CİHAZI TANIMA',mod:'parts',gorev:'parts',kur:function(){KUR('buc')();S().lid='closed'},
 adim:[
 {bolum:'Giriş',b:'Santrifüj ne işe yarar?',
  html:'<p>Santrifüj tüpleri çok hızlı döndürür. Dönme, tüpteki her şeyi dışa, yani tüpün <b>dibine</b> doğru iten güçlü bir kuvvet yaratır. Bu kuvvet yerçekiminin binlerce katıdır.</p><p>Sonuçta <b>ağır olan dibe</b> iner, hafif olan üstte kalır. Laboratuvarda üç iş için kullanılır:</p><ul><li><b>Kan:</b> hücreleri dibe indirip üstte berrak plazmayı ayırmak.</li><li><b>Sıvı-sıvı ekstraksiyon:</b> vorteksten sonra karışan iki sıvıyı yeniden ayırmak.</li><li><b>Protein çöktürme:</b> çöken proteinleri mikrotüpün dibinde sıkı bir pelet hâline getirmek.</li></ul><p>Bu kadar hızlı dönen bir cihazda en önemli kural <b>dengedir</b>; bunu bölümler boyunca göreceksiniz.</p>'},
 {bolum:'Ön panel',ask:'Cihazın üstündeki beyaz <b>kapağa</b> tıklayın.',parca:['lid'],halka:KAPAK,
  b:'Kapak (kilitli)',ne:'Rotor haznesini kapatan, menteşeli kapaktır.',neden:'Çalışma sırasında kilitlenir: rotor tamamen durmadan açılmaz. Kapak açıkken de cihaz çalışmaz.',yanlis:'Kapak hiçbir zaman zorlanmaz. Çalışırken açılmaya çalışılan kapak hem kilidi bozar hem de dönen rotora el değebilir.'},
 {bolum:'Ön panel',ask:'Ön paneldeki turuncu <b>ekrana</b> tıklayın.',parca:['lcd'],halka:['lcd',0,110],
  b:'Ekran',ne:'Soldan sağa: <b>P</b> program numarası, <b>rpm</b> hız, <b>dk:sn</b> süre.',neden:'Durgunken ayarları, çalışırken anlık hızı ve kalan süreyi gösterir. Altı çizili alan, ayar düğmesinin değiştireceği alandır.',yanlis:'Başlatmadan önce ekrandaki hız ve süre <b>her seferinde</b> okunur. Önceki kullanıcıdan kalan program numunenize uygun olmayabilir.'},
 {bolum:'Ön panel',ask:'Ekranın altındaki ilk tuşa, <b>PROG</b> tuşuna tıklayın.',parca:['k_prog'],halka:['keys.prog',0,40],
  b:'PROG tuşu',ne:'Kayıtlı hazır programları sırayla yükler: P1, P2, P3.',neden:'Sık kullanılan hız-süre ikilileri hazır durur; her basışta sıradaki program ekrana gelir.',yanlis:'Program yalnız bir başlangıçtır. Yüklenen hızın takılı rotorun sınırı içinde ve numuneye uygun olduğu her seferinde kontrol edilir.'},
 {bolum:'Ön panel',ask:'Yanındaki <b>RCF</b> tuşuna tıklayın.',parca:['k_rcf'],halka:['keys.rcf',0,40],
  b:'RCF tuşu',ne:'Hızı g kuvveti olarak gösterir (RCF: yerçekiminin kaç katı).',neden:'Aynı rpm, büyük rotorda daha büyük kuvvet yaratır; yayınlarda bu yüzden g kuvveti verilir.',yanlis:'Bu laboratuvarda ayarlar <b>rpm</b> ile yapılır; RCF tuşunu kullanmanız gerekmez.'},
 {bolum:'Ön panel',ask:'<b>SELECT</b> tuşuna tıklayın.',parca:['k_select'],halka:['keys.select',0,40],
  b:'SELECT tuşu',ne:'Ayar alanını sırayla değiştirir: <b>hız → süre → sıcaklık</b>.',neden:'Ekranda seçili alanın altı çizilidir. Ayar düğmesi yalnız seçili alanı değiştirir.',yanlis:'Değer girmeden önce altı çizili alana bakın: hızı değiştirmek isterken süreyi değiştirmek sık yapılan bir hatadır.'},
 {bolum:'Ön panel',ask:'Kırmızı <b>START/STOP</b> tuşuna tıklayın.',parca:['k_start'],halka:['keys.start',0,40],
  b:'START/STOP tuşu',ne:'Çalıştırmayı başlatır; çalışırken basılırsa durdurur.',neden:'Durdurulduğunda rotor yavaşlar; kapak ancak rotor tamamen durunca açılır.',yanlis:'Acil durumda da STOP kullanılır; kapak zorlanmaz, rotorun durması beklenir.'},
 {bolum:'Ön panel',ask:'Sağdaki büyük yuvarlak <b>ayar düğmesine</b> tıklayın.',parca:['knob'],halka:['keys.knob',0,54],
  b:'Ayar düğmesi',ne:'SELECT ile seçilen alanı (hız, süre ya da sıcaklık) değiştirir.',neden:'<b>Sağa çevirince artar, sola çevirince azalır.</b> Hız 100 rpm, süre 30 saniye adımlarla değişir. Simülasyonda düğmeye tıklayınca açılan kutudaki ↻ (sağa) ve ↺ (sola) ile çevirirsiniz; basılı tutunca hızlı değişir.',yanlis:'Değeri değiştirdikten sonra ekranı yeniden okuyun.'},
 {bolum:'İç parçalar',ask:'İçini görmek için kapağı açın.',dugme:['Kapağı aç',function(){S().lid='open'}],ok:function(s){return s.lidA>.9},
  b:'Rotor haznesi açıldı',html:KOVA},
 {bolum:'İç parçalar',ask:'Kovalardan birine ya da rotorun koluna tıklayın.',parca:['rotor'],halka:onKova,
  b:'Rotor',ne:'Tüpleri taşıyan, motorla dönen parçadır. Bu cihazın iki rotoru var; yuvalar turuncu halkalı ve numaralıdır.',neden:'<b>Kovalı rotor</b> 4 kova × 4 yuva, en fazla <b>4500 rpm</b> (kan, ekstraksiyon ve Falkon tüpleri). <b>Mikrotüp rotoru</b> 24 × 1,5/2 mL, en fazla <b>14000 rpm</b>. Tüp tipine göre rotor seçilir.',yanlis:'Her rotorun bir <b>en yüksek hızı</b> vardır ve aşılmaz. Kovalı rotorda dört kova her zaman takılı olur; boş kova bile çıkarılmaz.'},
 {bolum:'İç parçalar',ask:'Rotorun ortasındaki <b>somuna</b> tıklayın.',parca:['hub'],halka:['rotorG.buc',-26,50],
  b:'Rotor somunu (mil)',ne:'Rotoru motor miline sabitler.',neden:'Rotor takıldıktan sonra somunun sıkıldığından emin olunur; gevşek rotor dönerken yerinden çıkabilir.',yanlis:'Rotor değiştirirken somun iyice sıkılır; çalışmadan önce rotoru elle hafifçe çevirip yerine oturduğu kontrol edilir.'},
 {bolum:'İç parçalar',ask:'Rotorun çevresindeki <b>hazneye</b> tıklayın.',parca:['bowl'],halka:['hazneArka',0,60],
  b:'Rotor haznesi',ne:'Rotorun içinde döndüğü hazne.',neden:'Bir tüp kırılır ya da sızdırırsa sıvıyı tutar.',yanlis:'Hazne temiz ve kuru tutulur. Kırık tüp olursa cihaz durunca temizlenir; kan dökülmüşse dezenfekte edilir.'},
 {bolum:'İç parçalar',ask:'Sağdaki <b>tüp rafına</b> ya da raftaki bir tüpe tıklayın.',parca:['rack','tube'],halka:['rack',-30,140],
  b:'Tüpler ve denge',html:'<p>Rafta 5 kan tüpü duruyor. Santrifüjde en önemli kural: <b>tüpler rotora karşılıklı ve eşit ağırlıkta</b> dizilir.</p><p>Dengesiz bir rotor dönerken şiddetle titrer, cihazı tezgâhta yürütür, yatakları ve rotoru bozar. Bu cihaz dengesizliği algılayınca kendini durdurur.</p><p>Tek sayıda tüp varsa karşısına aynı ağırlıkta <b>su dolu bir denge tüpü</b> konur.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Santrifüjde tüpler nasıl dizilir?',['Aynı tarafa, yan yana ve sıkı','Karşılıklı ve eşit ağırlıkta','Ağır olanlar iç yuvalara'],1,'Dengesiz rotor titrer ve cihaz durur; rotor ve yataklar zarar görür.'],
 ['Hızı ya da süreyi azaltmak için ne yapılır?',['Ayar düğmesi sola çevrilir','PROG tuşuna bir kez basılır','RCF tuşu basılı tutulur'],0,'Sağa çevirince artar, sola çevirince azalır; SELECT hangi alanın değişeceğini seçer.'],
 ['Kapak ne zaman açılabilir?',['Rotor tamamen durduktan sonra','Ekrandaki süre bitince hemen','Rotor yavaşlamaya başlayınca'],0,'Çalışma sırasında kapak kilitlidir; zorlanmaz.']],
 bitti:function(){S().done.parts=1;S().lid='closed'}},

senkan:{ad:'Kan: plazma ayırma',ozet:'Kovalı rotor, karşılıklı dizme, denge tüpü, 4000 rpm 10 dakika.',baslik:'SANTRİFÜJ · KANDAN PLAZMA',mod:'use',gorev:'kan',kur:KUR('buc'),
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Rafta <b>5 kan tüpü</b> var (her biri 4,0 mL). Hücreleri dibe indirip üstte berrak <b>plazmayı</b> ayıracaksınız.</p><p>Sıra hep aynıdır:</p><ul><li>Kapağı aç, doğru rotoru kontrol et.</li><li>Tüpleri <b>karşılıklı</b> diz; gerekiyorsa denge tüpü koy.</li><li>Kapağı kapat, hız ve süreyi ayarla, başlat.</li><li>Rotor durunca kapağı aç, tüpleri sarsmadan al.</li></ul><p>Her adımda yalnız o adımın parçasıyla çalışılır; açıklamayı okuyup <b>Devam</b>’a basın.</p>'},
 ac_(),
 {bolum:'Hazırlık',b:'Doğru rotor mu?',html:KOVA+'<p>Kan tüpleri kovadaki adaptörlere dik oturur; kovalı rotor kan için doğru rotordur.</p>'},
 {bolum:'Yerleştirme',ask:'Raftaki <b>5 kan tüpünü</b> rotora yerleştirin: tüpe tıklayın, sonra bir yuvaya. Her tüpün <b>karşısına</b> (8 yuva ötesi) bir tüp gelsin.',canli:denge,izin:['tube','slot','rack'],
  halka:tupHalka(['blood']),
  ok:function(s){return s.tray.filter(function(t){return t.kind==='blood'}).every(function(t){return t.where!=null})},
  b:function(){return S().f.placed?'Dengeli yerleştirdiniz':'Bir tüp karşısız kaldı'},
  html:function(){return S().f.placed?'<p>Beş tüpü dengeli dizdiniz. Yine de en güvenli ve en kolay yol, tek kalan tüpün karşısına <b>denge tüpü</b> koymaktır.</p>':'<p>Beş tek sayıdır: iki çift karşılıklı, ama biri <b>karşısız</b>. Göstergede dengesizlik sınırın üstünde; cihaz bu hâliyle çalıştırılırsa titreşip durur.</p><p>Çözüm: karşısına aynı ağırlıkta <b>su dolu denge tüpü</b> koymak.</p>'}},
 {bolum:'Yerleştirme',ask:'Denge tüpü hazırlayın: kan tüpü 4,0 mL kan içeriyor (kan sudan biraz ağırdır). Aşağıdan su hacmini seçin, sonra hazırlanan tüpü <b>karşısız tüpün karşısına</b> koyun.',canli:denge,izin:['tube','slot'],
  dugme:[['3,5 mL',function(){window.makeBalance(3.5)}],['4,0 mL',function(){window.makeBalance(4)}],['4,2 mL',function(){window.makeBalance(4.2)}],['4,5 mL',function(){window.makeBalance(4.5)}]],
  halka:function(s){var d=s.tray.filter(function(t){return t.kind==='water'})[0];if(!d||d.where!=null)return null;var N=s.slots.length;for(var k=0;k<N;k++){if(s.slots[k]&&!s.slots[(k+N/2)%N])return ['slotHot.'+s.rotor+'.'+((k+N/2)%N)+'.hs',0,46]}return null},
  ok:function(s){var d=s.tray.filter(function(t){return t.kind==='water'})[0];return s.f.placed&&!!d&&/^4,2/.test(d.info)},
  hata:function(){var s=S(),d=s.tray.filter(function(t){return t.kind==='water'})[0];if(d&&d.where!=null&&s.f.placed&&!/^4,2/.test(d.info))return 'Rotor sınırın altında ama denge tüpü numuneyle <b>aynı ağırlıkta</b> değil ('+g2(window.imb().m)+' g fark). Kanın yoğunluğunu (≈ 1,06 g/mL) düşünerek 4,0 mL kanla aynı ağırlıkta su hacmini seçin; yeni hacim seçince tüp rafa döner.';if(!d||d.where==null)return '';return 'Hâlâ dengesiz ('+g2(window.imb().m)+' g). Denge tüpü doğru yuvada mı, hacmi kan tüpüne yakın mı? Tüpe tıklayarak geri alabilir, başka hacim seçebilirsiniz.'},
  b:'Rotor dengeli',html:'<p>Denge tüpü, karşısındaki numuneyle <b>aynı ağırlıkta</b> olmalıdır. Kan sudan yoğundur (≈ 1,06 g/mL): 4,0 mL kan ≈ <b>4,24 g</b>, aynı ağırlık için ≈ <b>4,2 mL su</b> gerekir (fark ≈ 0,04 g).</p><p>4,0 mL su da sınırın (0,50 g) altında kalırdı, ama fark 0,24 g olurdu: aynı hacim aynı ağırlık değildir. Sınırın altında kalmak yetmez; fark ne kadar küçükse rotor o kadar az zorlanır.</p><p>Gerçekte denge tüpü terazide tartılarak hazırlanır.</p>'},
 kapat_(),
 {bolum:'Ayar',b:'Ekrana bakın',html:function(){var s=S();return '<p>Ekranda <b>P'+s.prog+' · '+rpm(s.rpm)+' rpm · '+mmss(s.sec)+'</b> yazıyor. Bu, mikrotüpler için kayıtlı program.</p><p>Takılı kovalı rotor en fazla <b>4500 rpm</b> çıkar. Bu ayarla START’a basılırsa cihaz çalışmaz ya da gerçek hayatta rotor zarar görür. Önceki kullanıcıdan kalan programa güvenilmez; her seferinde okunur.</p>'}},
 {bolum:'Ayar',ask:'<b>PROG</b> tuşuna basarak <b>P1</b>’i yükleyin.',halka:['keys.prog',0,40],izin:['key:prog'],canli:ekran,ok:function(s){return s.prog===1},
  b:'P1: 3000 rpm · 5:00',html:'<p>P1 rotorun sınırı içinde, ama kandan berrak plazma almak için <b>yetersiz</b>: 3000 rpm’de 5 dakikada hücreler tam çökmez, plazma bulanık kalır.</p><p>Plazma için bu laboratuvarda <b>4000 rpm, 10 dakika</b> kullanılır. Hızı ve süreyi ayar düğmesiyle değiştireceksiniz.</p>'},
 {bolum:'Ayar',ask:'Ayar alanı <b>hız</b> (ekranda rpm’in altı çizili). <b>Ayar düğmesine</b> tıklayın; açılan kutuda <b>↻ sağa</b> çevirerek hızı <b>4000 rpm</b>’e çıkarın. Fazla çıkarsa <b>↺ sola</b> çevirin.',halka:dugmeHalka(1),izin:['key:knob','key:select'],canli:ekran,ok:function(s){return s.rpm>=4000&&s.rpm<=4500&&s.sel2!=='t'},
  hata:function(){var s=S();return s.sel2==='t'?'Ayar alanı süreye geçmiş. <b>SELECT</b> ile hıza dönün.':s.rpm>4500?'Kovalı rotorun sınırı 4500 rpm. Düğmeyi <b>sola</b> çevirerek düşürün.':''},
  b:'Hız: 4000 rpm',html:'<p>Düğme sağa çevrildikçe hız 100 rpm artar, sola çevrildikçe azalır. Kuvvet <b>hızın karesiyle</b> artar: 4000 rpm, 3000 rpm’e göre yaklaşık 1,8 kat daha güçlü çöktürür.</p>'},
 {bolum:'Ayar',ask:'<b>SELECT</b> ile süre alanına geçin, sonra ayar düğmesini <b>sağa</b> çevirerek süreyi <b>10:00</b>’a getirin.',halka:function(s){return s.sel2==='t'?dugmeHalka(1)():['keys.select',0,40]},izin:['key:knob','key:select'],canli:ekran,ok:function(s){return s.sec>=600&&s.sec<=900&&s.rpm>=4000&&s.rpm<=4500},
  hata:function(){var s=S();return s.sec>900?'Süre fazla uzun. Düğmeyi <b>sola</b> çevirerek 10:00’a indirin.':''},
  b:'Ayar tamam: 4000 rpm · 10:00',html:'<p>Başlatmadan önce son kez ekrana bakılır: hız rotorun sınırı içinde mi, süre doğru mu?</p>'},
 start_(),bekle_(),
 sonuc_('<p>Tüplerde altta koyu kırmızı <b>hücreler</b>, üstte berrak sarı <b>plazma</b>. Plazma, hücre tabakasına dokunulmadan pipetle alınır.</p><p>Aklınızda kalsın:</p><ul><li>Tüpler <b>karşılıklı</b>; tek kalan için <b>denge tüpü</b>.</li><li>Ekranı oku: hız rotorun <b>sınırı içinde</b> mi?</li><li>Kan için <b>4000 rpm, 10 dakika</b>.</li><li>Kapak ancak rotor <b>durunca</b> açılır.</li></ul>','<p>Plazma bulanık; hücreler tam çökmemiş. Kan için daha yüksek hız ya da daha uzun süre gerekir. Bölümü baştan deneyin.</p>'),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['5 kan tüpü santrifüjlenecek. Ne yapılır?',['Beş tüp tek kovaya yan yana dizilir','Tek kalanın karşısına eş ağırlıkta su tüpü konur','Bir tüp dışarıda bırakılır, sonra ayrıca döndürülür'],1,'Denge tüpü numuneyle aynı ağırlıkta olmalıdır.'],
 ['Ekranda 13000 rpm yazıyor, kovalı rotor takılı (en fazla 4500 rpm). Ne yapılır?',['Ekranda yazdığı gibi başlatılır','Hız, rotorun sınırı içine düşürülür','Hız kalır, süre yarıya indirilir'],1,'Rotorun en yüksek hızı aşılmaz.'],
 ['Denge tüpüne neden kanla aynı hacimde değil, aynı ağırlıkta su konur?',['Kan sudan yoğundur; eşit hacim eşit ağırlık değildir','Su zamanla buharlaşır; hacmi azalır, ağırlığı değişmez','Kan tüpünün kapağı su tüpününkinden daha ağırdır'],0,'Kan ≈ 1,06 g/mL; denge ağırlığa göre kurulur.']],
 bitti:function(){S().done.kan=1}},

senlle:{ad:'Ekstraksiyon tüplerinde faz ayırma',ozet:'Kovalı rotor, gaz alma, farklı yoğunluklu çözücüler, karşılıklı dizme.',baslik:'SANTRİFÜJ · FAZ AYIRMA',mod:'use',gorev:'lle',kur:KUR('buc'),
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Rafta 4 ekstraksiyon tüpü var. Vorteksten sonra içlerindeki iki sıvı (sulu faz ve organik çözücü) bulanık bir emülsiyon hâlinde. Santrifüj iki sıvıyı yeniden ayıracak.</p><ul><li><b>E1, E2</b>: etil asetat (≈ 0,90 g/mL, sudan hafif: üstte kalır)</li><li><b>D1, D2</b>: diklorometan, DCM (≈ 1,33 g/mL, sudan ağır: alta iner)</li></ul><p>İki önemli nokta: organik çözücü tüpte <b>basınç</b> yapar ve iki çözücünün tüpleri <b>aynı ağırlıkta değildir</b>.</p>'},
 ac_(),
 {bolum:'Hazırlık',b:'Kovalı rotor',html:KOVA},
 {bolum:'Hazırlık',ask:'Her tüpün kapağını çeker ocakta yavaşça açıp <b>gazını alın</b>, sonra sıkıca kapatın.',izin:[],canli:function(s){var n=s.tray.filter(function(t){return (t.kind==='ea'||t.kind==='dcm')&&t.vent}).length;return 'Gazı alınan tüp: '+n+' / 4'+(n?' ('+s.tray.filter(function(t){return t.vent}).map(function(t){return t.id}).join(', ')+')':'')},
  dugme:['E1','E2','D1','D2'].map(function(id){return [function(s){var t=s.tray.filter(function(x){return x.id===id})[0];return t&&t.vent?'✓ '+id+' gazı alındı':'💨 '+id+' gazını al'},function(){window.vent(id)}]}),
  ok:function(s){return s.tray.filter(function(t){return t.kind==='ea'||t.kind==='dcm'}).every(function(t){return t.vent})},
  b:'Basınç alındı',html:'<p>Uçucu çözücü vorteks sırasında ısınıp buharlaşır ve tüpte basınç yapar. Gazı alınmadan santrifüje konan tüp <b>sızdırabilir</b> ya da kapağı fırlayabilir; çözücü buharı haznede yayılır.</p><p>Gaz alma her zaman <b>çeker ocakta</b> yapılır.</p>'},
 {bolum:'Yerleştirme',ask:'Dört tüpü yerleştirin: her tüpün karşısına (8 yuva ötesi) <b>aynı çözücüyü</b> taşıyan tüpü koyun (E1 ↔ E2, D1 ↔ D2).',canli:denge,izin:['tube','slot','rack'],
  halka:tupHalka(['ea','dcm']),
  ok:function(s){return s.f.placed},
  hata:function(){var s=S();if(!s.tray.every(function(t){return t.where!=null}))return '';return 'Dört tüp de rotorda ama rotor dengesiz ('+g2(window.imb().m)+' g). Etil asetatlı tüp DCM’li tüpün karşısına konmuş olabilir; tüpe tıklayıp yerini değiştirin.'},
  b:'Dengeli',html:'<p>Etil asetatlı tüpler DCM’li tüplerden <b>daha hafiftir</b> (aynı hacimde DCM yaklaşık %50 daha ağır). Bu yüzden etil asetat tüpü DCM tüpünün karşısına konursa rotor dengesiz olur; karşılıklı tüpler aynı içerikte olmalıdır.</p>'},
 kapat_(),
 {bolum:'Ayar',ask:'<b>PROG</b> tuşuyla <b>P1</b>’i yükleyin (3000 rpm · 5:00).',halka:['keys.prog',0,40],izin:['key:prog'],canli:ekran,ok:function(s){return s.prog===1},
  b:'P1 faz ayırma için uygun',html:'<p>İki sıvıyı ayırmak, kanı ayırmaktan kolaydır: <b>3000 rpm, 5 dakika</b> emülsiyonu kırmaya yeter ve kovalı rotorun sınırı içindedir.</p><p>Gerekenden çok yüksek hız ekstraksiyonda yarar sağlamaz; tüpü zorlar.</p>'},
 start_(),bekle_(),
 sonuc_('<p>Fazlar net ayrıldı: etil asetat tüplerinde organik faz <b>üstte</b>, DCM tüplerinde <b>altta</b>. Ara yüzde emülsiyon yok.</p><p>Organik faz pipetle alınırken ara yüze dokunulmaz. DCM altta olduğu için pipet sulu fazın içinden geçirilir; bu yüzden DCM’li ekstraksiyonda dikkatli olunur.</p>','<p>Ara yüzde emülsiyon kaldı. Hızı ya da süreyi artırıp yeniden santrifüjleyin.</p>'),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Organik çözücülü tüp santrifüjden önce neden gazı alınır?',['Çözücü buharı basınç yapar; tüp sızdırabilir','Tüp soğusun ve fazlar daha iyi ayrılsın diye','Kapak sıkıysa gaz almaya gerek yoktur'],0,'Gaz alma çeker ocakta yapılır.'],
 ['Etil asetat tüpünün karşısına ne konur?',['Aynı hacimde DCM içeren tüp','Aynı hacimde etil asetat tüpü','Aynı hacimde su dolu denge tüpü'],1,'DCM daha yoğundur; karşılıklı tüpler aynı ağırlıkta olmalı.'],
 ['DCM ile ekstraksiyonda organik faz nerededir?',['Üstte, sulu fazın üzerinde','Altta, sulu fazın altında','Ortada, emülsiyon tabakasında'],1,'DCM sudan ağırdır (1,33 g/mL).']],
 bitti:function(){S().done.lle=1}},

senepp:{ad:'Eppendorf: protein çöktürme',ozet:'Rotor değişimi, 7 mikrotüp + denge tüpü, 13000 rpm.',baslik:'SANTRİFÜJ · PROTEİN ÇÖKTÜRME',mod:'use',gorev:'epp',kur:KUR('buc'),
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Rafta <b>7 Eppendorf mikrotüpü</b> var: her birinde 0,3 mL kan ve 0,7 mL asetonitril. Asetonitril kandaki proteinleri çöktürdü; tüpler bulanık.</p><p>Çöken proteinleri dibe sıkı bir <b>pelet</b> hâlinde indirip üstteki berrak sıvıyı (süpernatan) almak için <b>yüksek hız</b> gerekir: 10000 rpm’in üstü.</p><p>Takılı kovalı rotor ise en fazla 4500 rpm çıkar ve mikrotüp yuvası yoktur.</p>'},
 ac_(),
 {bolum:'Rotor',ask:'Mikrotüpler kovalı rotora uymaz. Aşağıdaki düğmeyle <b>mikrotüp rotorunu</b> takın.',izin:[],dugme:['Rotoru değiştir',function(){window.changeRotor()}],oto:1,ok:function(s){return s.rotor==='mic'},
  hata:function(){var s=S();return s.slots.some(Boolean)?'Rotorda tüp var; önce tüpleri çıkarın.':''}},
 {bolum:'Rotor',ask:'Rotor mile oturtuldu ama <b>somun gevşek</b>: rotorun ortasındaki <b>somuna</b> tıklayıp sıkın.',halka:['somun.mic',0,44],izin:['part:hub'],ok:function(s){return s.rotor==='mic'&&!s.somunGevsek},
  b:'Mikrotüp rotoru takıldı',html:'<p><b>24 × 1,5/2 mL</b>, en fazla <b>14000 rpm</b>. Rotor değiştirirken:</p><ul><li>Cihaz durmuş ve kapak açık olmalı; rotor boş olmalı.</li><li>Rotor mile tam oturtulur, <b>somun sıkılır</b>: gevşek rotor dönerken milden çıkabilir; somun sıkılmadan cihaz çalışmaz.</li><li>Mikrotüp kapakları kapatılır; açık kapak dönerken kopabilir.</li></ul><p>Yanlış rotorda mikrotüp boşta kalır ve kırılır.</p>'},
 {bolum:'Yerleştirme',ask:'Raftaki <b>7 mikrotüpü</b> rotora yerleştirin; mümkün olduğunca karşılıklı dizin (24 yuvalı rotorda karşı yuva 12 yuva ötesi).',canli:denge,izin:['tube','slot','rack'],
  halka:tupHalka(['epp'],-30),
  ok:function(s){return s.tray.filter(function(t){return t.kind==='epp'}).every(function(t){return t.where!=null})},
  b:'Yedi tüp: biri karşısız',html:'<p>Yedi tek sayıdır; bir tüp karşısız kalır. Mikrotüp rotorunda dengesizlik sınırı daha dardır (0,15 g): tüpler küçük, ama hız çok yüksek.</p>'},
 {bolum:'Yerleştirme',ask:'Denge mikrotüpü hazırlayın (mikrotüpte 1,0 mL sıvı var) ve <b>karşısız tüpün karşısına</b> koyun.',canli:denge,izin:['tube','slot'],
  dugme:[['0,8 mL su',function(){window.makeBalance(.8)}],['1,0 mL',function(){window.makeBalance(1)}],['1,2 mL',function(){window.makeBalance(1.2)}]],
  halka:function(s){var d=s.tray.filter(function(t){return t.kind==='wm'})[0];if(!d||d.where!=null)return null;for(var k=0;k<24;k++){var t=s.slots[k];if(t&&!s.slots[(k+12)%24])return ['slotHot.mic.'+((k+12)%24)+'.hs',0,36]}return null},
  ok:function(s){return s.f.placed},
  hata:function(){var s=S(),d=s.tray.filter(function(t){return t.kind==='wm'})[0];if(!d||d.where==null)return '';return 'Hâlâ dengesiz ('+g2(window.imb().m)+' g). Denge tüpünü karşısız tüpün tam karşısına koyun.'},
  b:'Rotor dengeli',html:'<p>Sekiz tüp, dört karşılıklı çift. Yüksek hızda küçük bir ağırlık farkı bile büyük kuvvet yaratır; bu yüzden mikrotüp rotorunun sınırı daha dardır.</p>'},
 kapat_(),
 {bolum:'Ayar',ask:'Ekrandaki programı okuyun. Gerekirse <b>PROG</b> ile <b>P2</b>’yi yükleyin (13000 rpm · 10:00). Ekranda doğru ayar varsa aşağıdaki düğmeyle <b>onaylayın</b>.',halka:function(s){var u=s.prog===2||(s.rpm>=10000&&s.rpm<=14000&&s.sec>=300);return u?['#dersP [data-dg="0"]',0,0]:['keys.prog',0,40]},izin:['key:prog'],canli:ekran,
  dugme:['✓ Ekranı okudum: ayar uygun',function(){var s=S();s.okundu=(s.prog===2||(s.rpm>=10000&&s.rpm<=14000&&s.sec>=300))?1:-1}],
  ok:function(s){return s.okundu===1&&(s.prog===2||(s.rpm>=10000&&s.rpm<=14000&&s.sec>=300))},
  hata:function(){var s=S();return s.okundu===-1?'Ekrandaki ayar protein çöktürme için uygun değil. <b>PROG</b> ile <b>P2</b>’yi (13000 rpm · 10:00) yükleyip yeniden onaylayın.':''},
  b:'P2: 13000 rpm · 10:00',html:'<p>13000 rpm mikrotüp rotorunun sınırı (14000) içinde ve protein peletini sıkılaştırmaya yeter. Kovalı rotorla bu hız <b>asla</b> kullanılmaz.</p>'},
 start_(),bekle_(),
 sonuc_('<p>Dipte sıkı bir <b>protein peleti</b>, üstte berrak <b>süpernatan</b>. Süpernatan, pelete dokunulmadan pipetle alınıp analize (ör. LC-MS/MS) verilir.</p><p>Aklınızda kalsın: mikrotüp → <b>mikrotüp rotoru</b>; karşılıklı diz, tek kalana <b>denge tüpü</b>; yüksek hız ama <b>rotorun sınırı içinde</b>.</p>','<p>Pelet gevşek ya da süpernatan bulanık. Daha yüksek hız (≥ 10000 rpm) gerekir.</p>'),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Mikrotüpler kovalı rotora konabilir mi?',['Evet, kovadaki adaptörlere oturur','Hayır; mikrotüp rotoru takılır','Yalnız 3000 rpm’in altında konur'],1,'Mikrotüp için mikrotüp rotoru takılır; diğer rotorlarda boşta kalır ve kırılabilir.'],
 ['Rotor değiştirmeden önce ne kontrol edilir?',['Cihaz durmuş, kapak açık ve rotor boş mu','Soğutma açık ve hazne 4 °C’de mi','Ekranda P1 programı yüklü mü'],0,'Takılan rotorun somunu da sıkılır.'],
 ['Protein çöktürmede neden yüksek hız gerekir?',['Tüp ısınsın, proteinler yeniden çözünsün diye','Küçük protein parçacıkları sıkı pelet olsun diye','Kovalar yatay açılsın, fazlar ayrılsın diye'],1,'Bu laboratuvarda mikrotüp için 13000 rpm, 10 dakika.']],
 bitti:function(){S().done.epp=1}},
sensic:{ad:'Sıcaklık, ön soğutma ve kapak kontrolü',ozet:'Sıcaklığı 4 °C’ye ayarla, cihazı önceden soğut (FAST TEMP), tüplerin kapaklarını kontrol et.',baslik:'SANTRİFÜJ · SOĞUTMA VE KAPAK',mod:'use',gorev:'fal',
 kur:function(){KUR('buc')();var s=S();s.lid='closed';s.tset=20;s.temp=22;s.cool=false;s.sel2='v';s.tray.forEach(function(t){t.cap=t.id!=='F3'})},
 adim:[
 {bolum:'Giriş',b:'Neden soğuk santrifüj?',
  html:'<p>Toksikolojide birçok analit (ör. kokain) oda sıcaklığında bozunur; asetonitril, MTBE gibi uçucu çözücüler ısınınca buharlaşır. Bu yüzden yöntemlerde çoğu kez “<b>4 °C’de santrifüj edildi</b>” yazar.</p><p>Bu santrifüjün soğutucusu var. Ama hazne oda sıcaklığındadır (~22 °C) ve 4 °C’ye inmesi dakikalar sürer. Soğumamış cihaza tüp koyup başlatırsanız numune ilk dakikalarda ısınır.</p><p>Çözüm: <b>ön soğutma</b> (FAST TEMP). Tüpleri koymadan önce, kapak kapalıyken hazne soğutulur.</p>'},
 {bolum:'Sıcaklık',ask:'<b>SELECT</b> tuşuna basarak ayar alanını <b>sıcaklığa</b> getirin (ekranda °C görünene kadar basın).',halka:['keys.select',0,40],izin:['key:select'],canli:ekran,ok:function(s){return s.sel2==='c'},
  b:'Sıcaklık alanı seçildi',html:'<p>SELECT ayar alanını sırayla değiştirir: <b>hız → süre → sıcaklık</b>. Ekranda seçili alanın altı çizilidir; ayar düğmesi o alanı değiştirir.</p>'},
 {bolum:'Sıcaklık',ask:'<b>Ayar düğmesine</b> tıklayın; açılan kutuda <b>↺ sola</b> çevirerek sıcaklığı <b>4 °C</b>’ye indirin.',halka:dugmeHalka(-1),izin:['key:knob','key:select'],canli:ekran,ok:function(s){return s.tset===4},
  hata:function(){var s=S();return s.tset<4?'4 °C’nin altına indiniz; <b>↻ sağa</b> çevirerek 4 °C’ye getirin.':s.sel2!=='c'?'Ayar alanı sıcaklık değil; SELECT ile sıcaklığa geçin.':''},
  b:'Ayar: 4 °C',html:'<p>Ayar sıcaklığı, santrifüj çalışırken haznenin tutulacağı sıcaklıktır. Ama hazne hâlâ <b>22 °C</b>: ayarı değiştirmek haznenin soğuduğu anlamına gelmez.</p>'},
 {bolum:'Ön soğutma',ask:'Kapak kapalı ve rotor boş. Aşağıdaki düğmeyle <b>ön soğutmayı</b> başlatın. (Kendini Dene’de bu düğme sağdaki <b>⚙ Kontroller</b> panelindedir.)',izin:[],dugme:['❄ Ön soğutma (FAST TEMP)',function(){window.onSogutma()}],canli:sicak,ok:function(s){return s.cool},
  b:'Ön soğutma başladı',html:'<p>Soğutucu haznedeki havayı ayar sıcaklığına indirir. Kapak <b>kapalı</b> olmalı: açık haznede soğuk hava kaçar. Rotor da hazneyle birlikte soğur; bu yüzden ön soğutma <b>rotor takılıyken</b> yapılır.</p>'},
 {bolum:'Ön soğutma',ask:'Hazne <b>4 °C</b>’ye inene kadar bekleyin (süre hızlandırılmıştır).',bekle:1,izin:[],canli:sicak,ok:function(s){return s.cool&&s.temp<=s.tset+.5},
  b:'Hazne soğudu',html:'<p>Gerçekte 22 °C’den 4 °C’ye inmek <b>10 dakika</b> kadar sürer. Bu yüzden ön soğutma, numuneler hazırlanırken baştan başlatılır.</p><p>Hazne soğuyunca kapak kısa süre açılır, tüpler hızlıca yerleştirilir ve kapak kapatılır. Kapak uzun süre açık kalırsa hazne yeniden ısınır.</p>'},
 {bolum:'Kapaklar',ask:'Raftaki tüplerden birinin <b>kapağı gevşek</b>. Tüplere yakından bakın: gevşek kapak biraz <b>yukarıda ve eğik</b> durur. Fareyi bir tüpün üzerine getirince kapak durumu da yazar. Kapağı gevşek olan tüpe <b>tıklayın</b>.',halka:tupHalka(null),izin:['tube','rack'],ok:function(s){return s.sel==='F3'},
  hata:function(){var s=S();return s.sel&&s.sel!=='F3'?'Bu tüpün kapağı sıkı. Kapağı biraz yukarıda ve eğik duran tüpü bulun.':''},
  b:'Gevşek kapak bulundu',html:'<p>Gevşek kapak dönme sırasında açılabilir: tüp <b>sızdırır</b>, numune kaybolur, hazne kirlenir. Biyolojik numunelerde bu bir <b>enfeksiyon riskidir</b>; organik çözücülerde buhar yayılır.</p>'},
 {bolum:'Kapaklar',ask:'Aşağıdaki düğmeyle seçili tüpün <b>kapağını sıkın</b>.',izin:[],dugme:['🔒 Kapağı sık',function(){window.kapakSik('F3');S().sel=null;window.render()}],ok:function(s){var t=s.tray.filter(function(x){return x.id==='F3'})[0];return t&&t.cap!==false},
  b:'Bütün kapaklar sıkı',html:'<p>Santrifüjden önce her tüpün kapağı tek tek kontrol edilir. Mikrotüplerde kapak “klik” sesiyle tam kapanana kadar bastırılır.</p><p><b>Gazı alınan tüplerde dikkat:</b> organik çözücülü vidalı tüpün kapağı basıncı almak için gevşetilir; ardından kapak <b>yeniden sıkıca kapatılır</b>. Gevşek bırakılırsa santrifüjde sızdırır.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Yöntemde “4 °C’de santrifüj edildi” yazıyorsa ne yapılır?',['Sıcaklık 4 °C’ye ayarlanır, hemen başlatılır','Ayar 4 °C; tüpler konmadan önce ön soğutma yapılır','Tüpler buzdolabında bekler, cihaz oda sıcaklığında çalışır'],1,'Soğumamış haznede numune ilk dakikalarda ısınır; analitler bozunabilir.'],
 ['Ön soğutma sırasında kapak nasıl olmalı?',['Açık','Kapalı'],1,'Açık haznede soğuk hava kaçar, hazne soğumaz.'],
 ['Kapağı gevşek bir tüp santrifüjlenirse ne olur?',['Bir şey olmaz; hazne kapağı tüpü bastırır','Kapak açılabilir; tüp sızdırır, hazne kirlenir','Tüp daha hızlı soğur, numune iyi korunur'],1,'Her tüpün kapağı santrifüjden önce kontrol edilir.'],
 ['Organik çözücülü tüpün gazı alındıktan sonra ne yapılır?',['Kapak gevşek bırakılır','Kapak yeniden sıkıca kapatılır'],1,'Gevşek kalan kapak santrifüjde sızdırır.']]},

/* Sıra sende: komutsuz uygulama (ortak motor: adımda sira:{…}); ipucu yalnız istenince */
sensira:{ad:'Sıra sende: kan tüplerini santrifüjle',ozet:'Komut yok: 5 kan tüpünü 4000 rpm, 10 dakika, 4 °C’de kendin santrifüjle. Takılırsan 💡 İpucu.',baslik:'SANTRİFÜJ · SIRA SENDE',mod:'use',gorev:'kan',
 kur:function(){KUR('buc')();var s=S();s.lid='closed';s.tset=20;s.temp=22;s.cool=false;s.sel2='v';s.tray.forEach(function(t){t.cap=t.id!=='K3'})},
 adim:[
 {bolum:'Giriş',b:'Sıra sende!',html:'<p>Laboratuvara <b>5 kan tüpü</b> geldi (her biri 4,0 mL). Plazmayı ayırmak için onları <b>4000 rpm, 10 dakika, 4 °C</b>’de santrifüjle.</p><p><b>Bu bölümde adım adım komut yok.</b> Ne yapacağını önceki derslerden biliyorsun: kendin karar ver, kendin uygula.</p><ul><li>Takılırsan sağdaki <b>💡 İpucu</b> düğmesine bas: ilk basışta ne yapman gerektiği <b>yazar</b>, ikinci basışta <b>sarı halka</b> nereye tıklayacağını gösterir.</li><li>Ciddi bir hata yaparsan durdurulursun; ne olduğuna bak, <b>↶ Geri al</b> ile düzelt.</li><li>Denge tüpü, ön soğutma ve tüp kapağı için gereken düğmeler panelde <b>Araçlar</b> altında.</li><li>Sonunda bir karne alırsın: ipucusuz ve hatasız bitirirsen ⭐⭐⭐.</li></ul><p>Hazırsan <b>Devam</b>’a bas.</p>'},
 {bolum:'Uygulama',ask:'Laboratuvara gelen <b>5 kan tüpünü</b> (4,0 mL) <b>4000 rpm · 10 dakika · 4 °C</b>’de santrifüjle ve sonuca bak.',canli:function(s){return ekran(s)+'\n'+sicak(s)},
  dugme:[['❄ Ön soğutma (FAST TEMP)',function(){window.onSogutma()}],
   ['Denge: 3,5 mL su',function(){window.makeBalance(3.5)}],['Denge: 4,0 mL su',function(){window.makeBalance(4)}],['Denge: 4,2 mL su',function(){window.makeBalance(4.2)}],['Denge: 4,5 mL su',function(){window.makeBalance(4.5)}],
   [function(s){var t=s.sel&&tup(s.sel);return t?'🔒 '+t.n+': kapağı sık':'🔒 Seçili tüpün kapağını sık'},function(){var s=S();if(!s.sel){var y=document.getElementById('say');if(y)y.innerHTML='Önce rafta bir tüpe tıklayıp seç.';return}window.kapakSik(s.sel);s.sel=null;window.render()}]],
  sira:{
   adim:[
    {ad:'Sıcaklığı 4 °C’ye ayarlamak',ipucu:'Önce sıcaklığı ayarla: <b>SELECT</b> ile ayar alanını sıcaklığa getir (ekranda °C), sonra ayar düğmesiyle <b>4 °C</b> yap.',ok:function(s){return s.tset===4||s.f.started},halka:function(s){return s.sel2==='c'?dugmeHalka(s.tset>4?-1:1)():['keys.select',0,40]}},
    {ad:'Ön soğutmayı başlatmak',ipucu:'Kapak kapalıyken <b>❄ Ön soğutma</b>yı başlat: tüpler soğuk hazneye girsin.',ok:function(s){return s.cool||s.f.started||s.temp<=s.tset+.5},halka:function(s){return s.lid==='open'?KAPAK(s):['#dersP [data-dg="0"]',0,0]}},
    {ad:'Haznenin soğumasını beklemek',ipucu:'Hazne <b>4 °C</b>’ye inene kadar bekle; panelde hazne sıcaklığını izle.',ok:function(s){return s.temp<=s.tset+.5||s.f.started},halka:null},
    {ad:'Kapağı açmak',ipucu:'Hazne soğudu. <b>Kapağı aç</b>.',ok:function(s){return s.f.opened},halka:KAPAK},
    {ad:'Gevşek kapaklı tüpü bulup sıkmak',ipucu:'Santrifüjden önce her tüpün kapağı kontrol edilir: <b>biri gevşek</b> (kapağı biraz yukarıda ve eğik). O tüpe tıklayıp seç, sonra Araçlar’da <b>🔒 kapağı sık</b>.',ok:function(s){return s.tray.every(function(t){return t.cap!==false})},halka:function(s){return s.sel==='K3'?['#dersP [data-dg="5"]',0,0]:['tubes.K3',-46,56]}},
    {ad:'Kan tüplerini rotora dizmek',ipucu:'Kan tüplerini rotora yerleştir: tüpe tıkla, sonra bir yuvaya. Her tüpün <b>karşısına</b> (8 yuva ötesi) bir tüp gelsin.',ok:function(s){return s.tray.filter(function(t){return t.kind==='blood'}).every(function(t){return t.where!=null})},halka:function(s){var t=s.sel&&tup(s.sel);return t&&t.kind==='blood'&&t.where==null?yuvaHalka(s):tupHalka(['blood'])(s)}},
    {ad:'Denge tüpüyle rotoru dengelemek',ipucu:function(s){var d=s.tray.filter(function(t){return t.kind==='water'})[0];return d&&d.where!=null&&karsisizHalka(s)?'Bir tüpün <b>karşısı boş</b>: rotor dengesiz. O tüpe tıklayıp rotordan al, sonra karşısına (8 yuva ötesi) bir tüp gelecek biçimde yeniden yerleştir.':'5 tek sayı: bir tüp karşısız kaldı. Araçlar’dan kanla <b>aynı ağırlıkta</b> su dolu denge tüpü hazırla (kan ≈ 1,06 g/mL) ve karşısız tüpün karşısına koy.'},ok:function(s){return s.f.placed},
     halka:function(s){var d=s.tray.filter(function(t){return t.kind==='water'})[0];if(!d)return ['#dersP [data-dg="3"]',0,0];if(d.where==null){if(s.sel!==d.id)return ['tubes.'+d.id,-46,56];var N=s.slots.length;for(var k=0;k<N;k++){if(s.slots[k]&&!s.slots[(k+N/2)%N])return ['slotHot.'+s.rotor+'.'+((k+N/2)%N)+'.hs',0,46]}}return karsisizHalka(s)}},
    {ad:'Kapağı kapatmak',ipucu:'Rotor dengeli. <b>Kapağı kapat</b>.',ok:function(s){return s.f.closed||s.f.started},halka:KAPAK},
    {ad:'Hızı 4000 rpm’e ayarlamak',ipucu:'Ekrana bak: önceki kullanıcıdan kalan program duruyor. Ayar alanı <b>hız</b>dayken ayar düğmesiyle <b>4000 rpm</b> yap (kovalı rotor en fazla 4500 rpm).',ok:function(s){return (s.rpm>=4000&&s.rpm<=4500)||s.f.started},halka:function(s){return s.sel2==='v'?dugmeHalka(s.rpm>4500?-1:1)():['keys.select',0,40]}},
    {ad:'Süreyi 10 dakikaya ayarlamak',ipucu:'<b>SELECT</b> ile süre alanına geç; süreyi <b>10:00</b> yap.',ok:function(s){return (s.sec>=600&&s.sec<=900)||s.f.started},halka:function(s){return s.sel2==='t'?dugmeHalka(s.sec>900?-1:1)():['keys.select',0,40]}},
    {ad:'Başlatmak',ipucu:'Ayarlar tamam. Kırmızı <b>START/STOP</b> tuşuna bas.',ok:function(s){return s.phase!=='idle'||!!s.result},halka:['keys.start',0,40]},
    {ad:'Rotorun durmasını beklemek',ipucu:'Santrifüj çalışıyor. Rotor <b>tamamen durana</b> kadar bekle; kapak ancak o zaman açılır.',ok:function(s){return !!s.result},halka:null},
    {ad:'Kapağı açıp sonuca bakmak',ipucu:'Rotor durdu. <b>Kapağı aç</b> ve tüplere bak.',ok:function(s){return s.f.done},halka:KAPAK}],
   kritik:[
    {id:'imb',m:'Cihaz titreyip <b>durdu</b>; ekranda <b>Imb</b> yazıyor.',ders:'senkan',kotu:'Rotor dengesizken çalıştırıldı: cihaz titreyip durdu. Tüpler karşılıklı ve eşit ağırlıkta olmalı.',kosul:function(s){return s.phase==='error'||s.msg==='Imb'}},
    {id:'hiz',m:'Cihaz <b>başlamadı</b>; ekranda <b>Err</b> yazıyor.',ders:'senkan',kotu:'Takılı rotorun sınırının (4500 rpm) üstünde bir hızla başlatma denendi.',kosul:function(s){return s.msg==='Err'&&s.rpm>4500}},
    {id:'sizinti',m:'Haznede <b>sıvı</b> var: bir tüp sızdırmış.',ders:'sensic',kotu:'Kapağı gevşek tüp santrifüjlendi ve sızdırdı: numune kaybı, biyolojik tehlike.',kosul:function(s){return !!s.spill}},
    {id:'ayrim',m:'Tüplere bak: plazma <b>bulanık</b>, hücreler tam çökmemiş.',ders:'senkan',kotu:'Hız ya da süre yetersizdi: plazma ayrılmadı.',kosul:function(s){return s.f.done&&s.tray.some(function(t){return t.kind==='blood'&&t.st&&t.st!=='ok'})}}],
   kucuk:[
    {id:'soguk',ders:'sensic',kotu:'Hazne soğumadan başlatıldı: numune ilk dakikalarda ısındı. Önce ön soğutma, hazne 4 °C olunca tüpler.',kosul:function(s){return s.f.started&&s.t0>s.tset+1}},
    {id:'sicaklik',ders:'sensic',kotu:'Sıcaklık 4 °C’ye ayarlanmadan çalıştırıldı.',kosul:function(s){return s.f.started&&s.tset!==4}},
    {id:'denge',ders:'senkan',kotu:'Denge tüpü kanla aynı ağırlıkta değildi: 4,0 mL kan ≈ 4,24 g, aynı ağırlık için ≈ 4,2 mL su.',kosul:function(s){var d=s.tray.filter(function(t){return t.kind==='water'})[0];return s.f.started&&!!d&&d.where!=null&&!/^4,2/.test(d.info)}}],
   bitti:function(s){return !!s.result&&s.f.done}}}],
 soru:[],
 bitti:function(){S().done.kan=1}}

};
return {sayfa:'santrifuj_pilot.html',hazir:'__cen',sonucKarti:true,ad:'SANTRİFÜJ',model:'MY-Centri 320',adTam:'Santrifüjün',
 acl:'Cihazı beş kısa bölümde, adım adım öğrenin; sonunda <b>Sıra sende</b> bölümünde komutsuz kendin uygula. Sırayla ilerlemeniz önerilir; her bölüm 4–6 dakika sürer.',
 GM:{parts:'sentani',kan:'senkan',lle:'senlle',epp:'senepp'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['sentani','senkan','senlle','senepp','sensic','sensira'],
 senkron:function(s,o){['sentani:parts','senkan:kan','senlle:lle','senepp:epp'].forEach(function(x){x=x.split(':');if(o[x[0]]&&o[x[0]].bitti)s.done[x[1]]=1})},
 /* serbest kullanım sessiz sınavdır: uyarı ve sonuç kartı yok; her çalıştırma kaydedilir, ✅ İşi bitirdim ile rapor */
 serbest:{yerlesim:'kontrol',sessiz:true,
  kur:function(){if(window.serbestKur)window.serbestKur()},
  ses:function(s){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0;return n?'<b>'+n+' çalıştırma</b> kaydedildi. Bitirince <b>✅ İşi bitirdim</b>: değerlendirme raporun açılır. Raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Serbest kullanım: uyarı yok, kendi bildiğin gibi çalış. <b>🧪 Numune seç</b> ile tüpleri rafa al, santrifüjle. Her çalıştırma kaydedilir. Bitirince <b>✅ İşi bitirdim</b>’e bas: değerlendirme raporun açılır.'},
  numune:[['kan','Kan · 5 tüp'],['lle','Ekstraksiyon · 4 tüp'],['epp','Eppendorf · 7 mikrotüp'],['fal','Falkon 15 mL · 6 tüp']],
  numuneSec:function(id){var s=S();if(s.phase!=='idle'){return 'Santrifüj çalışırken numune değiştirilmez.'}s.slots.fill(null);window.reset(id);S().mode='use';if(window.autoBalance)window.autoBalance();window.render();return ''},
  ek:'<button class="bt sbVent" id="sbVent" hidden>💨 Gazını al (çeker ocakta)</button><button class="bt sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',
  ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()};d.querySelector('#sbVent').onclick=function(){var s=S(),t=s.tray.filter(function(x){return (x.kind==='ea'||x.kind==='dcm')&&!x.vent}),sel=t.filter(function(x){return x.id===s.sel})[0];(sel?[sel]:t).forEach(function(x){window.vent(x.id)})}},
  ekYenile:function(d,s){var b=d.querySelector('#sbVent');if(!b)return;var t=s.tray.filter(function(x){return (x.kind==='ea'||x.kind==='dcm')&&!x.vent}),sel=t.filter(function(x){return x.id===s.sel})[0];b.hidden=!t.length;b.textContent=sel?'💨 '+sel.id+' tüpünün gazını al':'💨 Gazını al: '+t.length+' tüp (çeker ocakta)'}}};
}


/* ---------- otomatik pipet ---------- */
function pipet(){
var AD={'Kontrol düğmesi (piston)':'cap','Hacim ayar halkası':'ring','Uç atma (ejektör) düğmesi':'ej','Parmak dayanağı':'hook','Hacim göstergesi':'disp','Kalibrasyon / ayar açıklığı':'cal','Ejektör kovanı ve uç konisi':'sleeve','Tek kullanımlık uç':'tip','Pipet gövdesi':'body'};
var ADI={cap:'kontrol düğmesi (piston)',ring:'hacim ayar halkası',ej:'ejektör düğmesi',hook:'parmak dayanağı',disp:'hacim göstergesi',cal:'kalibrasyon açıklığı',sleeve:'ejektör kovanı',tip:'uç',body:'pipet gövdesi'};
function H(id,dy,r){return ['hot:'+id,dy||0,r||46]}
function lupHalka(){return ['#lsv',0,0]}
function birakHalka(){return ['#lrel',0,0]}
function hacimHalka(){var v=document.getElementById('vpop');return v&&!v.hidden?['#vpop',0,0]:H('ring',0,50)}
function derinlik(s){return 'Piston: '+(s.depth<.05?'yukarıda (0)':s.depth<1.1?'1. durakta':'2. durakta')+' · uçta '+(s.tip&&s.tip.liq>0?Math.round(s.tip.liq)+' µL':'sıvı yok')}
function teraziC(s){return 'Terazi (hedef tüp): '+(window.__mg?window.__mg(s.dst):(s.dst).toFixed(1).replace('.',',')+' µL')}
/* kontrollü hatalar (yalnız derste; Geri al ile düzeltilir, iletisi "↶ Geri al" içerir: panel turuncu, halka hemen Geri al'ı gösterir) */
var GERIH=['#dGeri',0,0];
function kabMesaj(ters){return '<b>Kabarcık oluştu.</b> Piston sıvının içinde basıldı; uçtaki hava sıvıya üflendi. Kabarcıklar sıvıya karışır, köpük oluşur ve sonraki çekişte uç hava çeker: hacim eksik olur. Kan ve protein çözeltilerinde köpük örneği bozar.'+(ters?' Kanda köpük, hemolize ve hacim hatasına yol açar.':'')+' Doğrusu: pistonu 1. durağa <b>havada</b> basın, sonra ucu daldırın. <b>↶ Geri al</b> ile düzeltin.'}
var HAVA_M='<b>Uç hava çekti.</b> Piston, uç sıvıya girmeden havada bırakıldı; uçta sıvı yok. Doğrusu: önce 1. durak, sonra daldır, sonra bırak. <b>↶ Geri al</b> ile düzeltin.';
var GERI_M='<b>Sıvı uca geri çekildi.</b> Piston, uç hedef tüpteyken bırakıldı: verilen sıvının bir kısmı uca geri döndü, terazideki değer düştü. Doğrusu: piston basılıyken ucu çıkarın, sonra bırakın. <b>↶ Geri al</b> ile düzeltin.';
function kaynakHata(s,ters){if(s.kab&&s.kab.loc==='src')return kabMesaj(ters);if(s.tip&&s.tip.hava)return HAVA_M;return ''}
/* ileri ve ters pipetaj derslerinin ortak adımları */
function aktarim(o){var P=o.pip,V=o.vol,ters=o.ters,hac=V+' µL',MX={P10:10,P20:20,P200:200,P1000:1000}[P];
 function durakOk(s){return ters?s.depth>=1.15:s.depth>=.95&&s.depth<1.15}
 function durakHata(s){return !ters&&s.depth>=1.15?'Piston 2. durağa indi. <b>⬆ BIRAK</b> ile bırakın, sonra pistona havada yalnız <b>bir kez</b> tıklayın.':''}
 var A=[
 {bolum:'Hazırlık',ask:o.serbest?'Görev: <b>'+hac+'</b> aktarmak. Bu hacim için <b>uygun pipeti</b> standdan seçip alın. Standı çevirmek için <b>◀ ▶</b> oklarına ya da standın tabanına tıklayın.':'Standdaki <b>'+P+'</b> pipetine ('+o.renk+' düğmeli) tıklayarak alın. Pipet önde değilse standı <b>◀ ▶</b> oklarıyla çevirin.',
  halka:function(s){if(o.secimHata&&s.loc!=='rest'&&s.pip!==P)return GERIH;var h=window.__standHalka?window.__standHalka(P):'body:'+P;return H(h,0,h.indexOf('body')===0?60:44)},izin:o.secimHata?['body','stand']:['body:'+P,'stand'],ok:function(s){return s.pip===P&&s.loc!=='rest'},
  /* C1: yanlış aralıktaki pipet: hacim kutusu kırmızı açılır, halka sınırda takılır */
  hata:function(){var s=S();if(!o.secimHata||s.loc==='rest'||s.pip===P)return '';var R={P10:[.5,10],P200:[20,200],P1000:[100,1000]}[s.pip]||[0,0];
   return (V>R[1]?'<b>'+s.pip+' en fazla '+R[1]+' µL çeker:</b> hacim halkası '+R[1]+' µL’de takılır, '+hac+'’ye çıkmaz.':V<R[0]?'<b>'+s.pip+' en az '+R[0]+' µL çeker:</b> hacim halkası '+R[0]+' µL’de takılır, '+hac+'’ye inmez.':'<b>'+hac+' '+s.pip+'’nin aralığının en altında</b> ('+R[0]+'–'+R[1]+' µL): pipet bu hacmi çeker ama hata büyür.')+' Hacmi ölçebilen en küçük pipet seçilir. <b>↶ Geri al</b> ile pipeti standa geri koyun, <b>'+P+'</b>’ü seçin.'},
  b:P+' seçildi',html:'<p>Pipet elinizde, <b>uç kutusunun üstünde</b> duruyor. Hacmi burada ayarlayıp sonra uç takacaksınız.</p><p>'+o.secim+'</p><p>Kural: hacmi ölçebilen <b>en küçük</b> pipet seçilir. Pipetin doğruluğu aralığın üst kısmında en iyi, alt ucunda en kötüdür.</p>'},
 o.hacimAyar?{bolum:'Hazırlık',ask:'Pipetin üstündeki <b>hacim ayar halkasına</b> tıklayın. Açılan kutuda <b>−</b> ile hacmi <b>'+hac+'</b>’ye indirin.',halka:hacimHalka,izin:['ring'],canli:function(s){return 'Göstergede: '+(s.pip==='P10'?s.vol.toFixed(1).replace('.',','):Math.round(s.vol))+' µL · hedef '+hac},ok:function(s){return Math.abs(s.vol-V)<1e-6},
  hata:function(){var s=S();return s.vol<V?'Hacim '+(s.pip==='P10'?s.vol.toFixed(1).replace('.',','):Math.round(s.vol))+' µL oldu; <b>+</b> ile '+hac+'’ye çıkarın.':''},
  b:'Hacim: '+hac,html:'<p>Göstergedeki değeri <b>karşıdan</b> bakarak okuyun; yandan bakınca rakam kayar.</p><p>Halka yalnız pipetin aralığında döner. Aralığın dışına zorlamak mekanizmayı bozar ve kalibrasyonu kaydırır.</p>'}
 :{bolum:'Hazırlık',b:'Hacim: '+hac,html:'<p>'+P+' pipetinin göstergesinde zaten <b>'+hac+'</b> yazıyor; ayarlamaya gerek yok. Yine de her işten önce göstergeyi <b>karşıdan</b> okuyarak kontrol edin.</p>'},
 {bolum:'Hazırlık',ask:'<b>Uç kutusuna</b> tıklayın: pipet aşağı inip uca bastırılır ve uç takılır.',halka:H('loc:tips',0,70),izin:['loc:tips'],ok:function(s){return !!s.tip&&!s.anim},
  b:'Uç takıldı',html:'<p>Sıvı yalnız <b>uca</b> girer, pipetin gövdesine asla girmez. Her numune ve her çözelti için <b>yeni uç</b> takılır.</p><p>'+P+' için '+o.uc+' uçlar kullanılır.</p>'+(o.ucNot||'')},
 ters?
 /* C4: ters pipetajda yalnız 1. durakla sıvıya girilirse; C7: uç sıvıdayken pistona basılırsa kabarcık */
 {bolum:'Çekme',ask:'PİSTON panelinde pistona havada <b>iki kez tıklayın</b>: önce 1., sonra <b>2. durağa</b> iner.',halka:function(s){return kaynakHata(s,1)||(s.imm&&s.depth>=.95&&s.depth<1.15)?GERIH:lupHalka()},izin:['piston','loc:src'],canli:derinlik,ok:function(s){return s.depth>=1.15&&!s.imm&&!s.kab},
  geriTam:function(s){return !!(s.kab||s.imm)},
  hata:function(){var s=S(),k=kaynakHata(s,1);if(k)return k;if(s.imm&&s.depth>=.95&&s.depth<1.15)return '<b>Piston yalnız 1. durakta:</b> bu ileri pipetaj olur. Kan uç duvarında film bırakır; ileri pipetajla hedefe eksik gider. Ters pipetajda havada <b>2. durağa</b> basılır. <b>↶ Geri al</b> ile ucu çıkarın, havada 2. durağa basın.';
   if(s.imm&&s.depth<.05)return 'Uç sıvıda ama piston basılmadı. Şimdi basarsanız sıvıya hava üflersiniz. Ucu çıkarın (kaynak tüpe tıklayın), pistona <b>havada</b> basın.';return ''},
  b:'Ters pipetaj: havada 2. durak',html:'<p>Kan gibi <b>viskoz</b> (koyu) sıvılar uç duvarında ince bir film bırakır. İleri pipetajla verilirse bu film hedefe gitmez ve hacim eksik kalır.</p><p><b>Ters pipetajda</b> havada 2. durağa basılır; böylece ayarlanandan biraz <b>fazla</b> çekilir. Hedefte yalnız 1. durağa basılır: tam ayarlanan hacim verilir, fazlası uçta kalır.</p>'}
 :{bolum:'Çekme',ask:'PİSTON panelinde pistona havada <b>bir kez tıklayın</b>: piston <b>1. durağa</b> iner ve orada kalır.',halka:function(s){return kaynakHata(s)?GERIH:lupHalka()},izin:['piston','loc:src'],canli:derinlik,ok:function(s){return s.depth>=.95&&s.depth<1.15&&!s.imm&&!s.kab},
  geriTam:function(s){return !!(s.kab||s.imm)},
  hata:function(){var s=S(),k=kaynakHata(s);if(k)return k;if(s.imm&&s.depth<.05)return 'Uç sıvıda ama piston basılmadı. Şimdi basarsanız sıvıya hava üflersiniz. Ucu çıkarın (kaynak tüpe tıklayın), pistona <b>havada</b> basın.';
   return s.depth>=1.15?'Piston 2. durağa indi. <b>⬆ BIRAK</b> ile bırakın, sonra pistona yalnız <b>bir kez</b> tıklayın.':''},
  b:'İleri pipetaj: havada 1. durak',html:'<p>Pistonda iki durak vardır:</p><ul><li><b>1. durak:</b> hafif bir dirençle durulan yer. Ayarlanan hacim kadar hava çıkar.</li><li><b>2. durak (boşaltma):</b> biraz daha bastırınca inilen en alt nokta. Uçta kalan son damlayı üflemek içindir.</li></ul><p>Pistona <b>daldırmadan önce, havada</b> basılır. Uç sıvıdayken basılırsa numuneye hava üflenir.</p>'},
 /* C2: piston havada bırakılırsa uç hava çeker */
 {bolum:'Çekme',ask:'<b>Kaynak tüpe</b> tıklayın: pipet tüpün üstüne gelir.',oto:1,halka:function(s){return kaynakHata(s,ters)?GERIH:H('loc:src',0,60)},izin:['loc:src','piston'],ok:function(s){return s.loc==='src'&&durakOk(s)&&!kaynakHata(s)},
  geriTam:function(s){return !!(s.kab||s.imm)},hata:function(){return kaynakHata(S(),ters)||durakHata(S())}},
 {bolum:'Çekme',ask:'Kaynak tüpe <b>yeniden tıklayın</b>: uç sıvının '+(o.derin||'2–3 mm')+' altına girer.',halka:function(s){return kaynakHata(s,ters)?GERIH:H('loc:src',0,60)},izin:['loc:src','piston'],ok:function(s){return s.imm==='sh'&&durakOk(s)&&!kaynakHata(s)},
  geriTam:function(s){return !!s.kab},hata:function(){return kaynakHata(S(),ters)||durakHata(S())},
  b:'Uç sıvıda',html:'<p>Uç yüzeyin yalnız <b>'+(o.derin||'2–3 mm')+'</b> altına daldırılır'+(o.derin?' (küçük hacimde daha sığ)':'')+':</p><ul><li>Fazla derin: ucun dışına sıvı yapışır ve hedefe fazladan gider.</li><li>Fazla sığ: piston bırakılınca uç hava çeker.</li></ul><p>Pipet dik tutulur.</p>'},
 {bolum:'Çekme',ask:'PİSTON panelindeki <b>⬆ BIRAK</b> düğmesine basın: piston yavaşça bırakılır, sıvı uca çekilir.',halka:birakHalka,izin:['piston'],canli:derinlik,ok:function(s){return s.tip&&s.tip.liq>0&&s.depth<.05},
  b:'Sıvı uçta',html:'<p>Piston <b>yavaşça</b> bırakıldı. Hızlı bırakılırsa sıvı uca sıçrar, içeride hava kabarcığı kalır ve hacim eksik olur.</p>'+(ters?'<p>Ters pipetajda ayarlanandan biraz fazla çekildi; bu normaldir.</p>':'<p>Uç sıvıdan çıkarılmadan önce bir saniye beklenir; sıvı uçta yerine oturur.</p>')},
 {bolum:'Çekme',ask:'Kaynak tüpe tıklayarak <b>ucu sıvıdan çıkarın</b>.',oto:1,halka:H('loc:src',0,60),izin:['loc:src'],ok:function(s){return !s.imm}},
 {bolum:'Boşaltma',ask:'<b>Hedef tüpe</b> tıklayın (terazinin üstündeki tüp).',oto:1,halka:H('loc:dst',0,60),izin:['loc:dst'],ok:function(s){return s.loc==='dst'}},
 {bolum:'Boşaltma',ask:'Hedef tüpe <b>yeniden tıklayın</b>: uç tüpün iç duvarına değer.',halka:H('loc:dst',0,60),izin:['loc:dst'],ok:function(s){return !!s.imm},
  b:'Uç duvarda',html:'<p>Uç tüpün <b>iç duvarına</b>, hafif eğik değdirilir. Sıvı duvardan aşağı süzülür, son damla duvarda kalmaz.</p>'},
 ters?
 /* ters: 1. duraktan sonra adım kendiliğinden geçmez; öğrenci ucu çıkarınca geçer (2. durağa basma hatası yapılabilsin) */
 {bolum:'Boşaltma',ask:'Pistona <b>bir kez tıklayın</b>: yalnız <b>1. durağa</b> iner. Sonra piston basılıyken hedef tüpe tıklayarak <b>ucu çıkarın</b>.',halka:function(s){return (s.depth>=1.15&&s.tip&&s.tip.del>0)||(s.tip&&s.tip.geri)?GERIH:s.tip&&s.tip.del>0&&s.depth>=.95?H('loc:dst',0,60):lupHalka()},izin:['piston','loc:dst'],canli:teraziC,ok:function(s){return s.tip&&s.tip.del>0&&s.depth>=.95&&s.depth<1.15&&!s.imm&&!s.tip.geri},
  hata:function(){var s=S();if(s.tip&&s.tip.geri)return GERI_M;return s.depth>=1.15&&s.tip&&s.tip.del>0?'<b>Fazla kan da hedefe gitti.</b> Piston 2. durağa indi: uçta kalması gereken fazlalık da verildi, hacim ≈ %5 fazla; tüpte köpük ve kabarcık oluştu. Ters pipetajda kalan fazla sıvı hedefe verilmez. <b>↶ Geri al</b> ile geri alın, sonra yalnız <b>1. durağa</b> basın.':''},
  b:'Ayarlanan hacim verildi',html:'<p>1. durakta tam <b>'+hac+'</b> verildi; fazlası uçta kaldı. Ters pipetajda 2. durağa <b>basılmaz</b>: basılırsa fazlalık da hedefe gider.</p><p>Uçta kalan kan, uçla birlikte atılır.</p>'}
 :{bolum:'Boşaltma',ask:'Pistona <b>iki kez tıklayın</b>: önce 1. durak (sıvı verilir), sonra 2. durak (son damla üflenir).',halka:lupHalka,izin:['piston'],canli:teraziC,ok:function(s){return s.tip&&s.tip.del>0&&s.depth>=1.15},
  hata:function(){var s=S();return s.depth>=.95&&s.depth<1.15?'Piston 1. durakta. Pistona <b>bir kez daha</b> tıklayın: 2. durağa insin.':''},
  b:'Sıvı verildi',html:'<p>1. durakta sıvının büyük kısmı verildi; 2. durakta uçta kalan <b>son damla</b> da üflendi.</p><p>Şimdi piston <b>basılı kalırken</b> uç sıvıdan çıkarılacak. Piston uç sıvıdayken bırakılırsa sıvı uca geri çekilir.</p>'},
 ters?{bolum:'Boşaltma',ask:'Piston basılıyken hedef tüpe tıklayarak <b>ucu çıkarın</b>.',oto:1,halka:H('loc:dst',0,60),izin:['loc:dst'],ok:function(s){return !s.imm}}
 :{bolum:'Boşaltma',ask:'Piston basılıyken hedef tüpe tıklayarak <b>ucu çıkarın</b>.',halka:function(s){return s.tip&&s.tip.geri?GERIH:H('loc:dst',0,60)},izin:['loc:dst','piston'],ok:function(s){return !s.imm&&!(s.tip&&s.tip.geri)},
  hata:function(){var s=S();return s.tip&&s.tip.geri?GERI_M:''},
  b:'Uç çıktı',html:'<p>Uç, piston <b>basılı</b> kalırken sıvıdan çıkarıldı. Piston uç sıvıdayken bırakılsaydı, verilen sıvının bir kısmı uca geri çekilirdi.</p>'},
 /* sonuç kabul sınırı dışındaysa (kotu): panel turuncu, maskot nedeni söyler, "Aktarımı yeniden yap" uç takıldıktan sonraki adıma döner */
 {bolum:'Boşaltma',ask:'Şimdi pistonu bırakın: <b>⬆ BIRAK</b> düğmesine basın.',halka:birakHalka,izin:['piston'],ok:function(s){return !!s.res},
  kotu:function(s){var r=s.res;return r&&!r.ok?'Sonuç kabul sınırının dışında. '+r.neden:''},
  kotuGeri:['Aktarımı yeniden yap',function(A){for(var k=0;k<A.length;k++)if(A[k].b==='Uç takıldı')return k+1;return 0}],
  b:'Sonuç',html:function(){var r=S().res;return r?'<p>Hedef tüp terazinin üstünde: teslim edilen hacim ölçüldü. Hedef tüpte <b>'+window.__mg(r.D)+'</b> var.</p><p>Hata <b>'+(r.err>0?'+':'')+r.err.toFixed(1).replace('.',',')+' %</b> · kabul sınırı <b>±2 %</b>.</p>':''}},
 {bolum:'Bitirme',ask:'<b>Uç atığına</b> (kırmızı kap) tıklayın.',oto:1,halka:H('loc:waste',0,70),izin:['loc:waste'],ok:function(s){return s.loc==='waste'}},
 {bolum:'Bitirme',ask:'<b>Ejektöre</b> basın: piston panelindeki turuncu <b>EJEKTÖR</b> düğmesi (ya da pipetteki turuncu düğme).',halka:['#lej',0,0],izin:['ej'],ok:function(s){return !s.tip&&!s.ej},
  b:'Uç atıldı',html:'<p>Uç ele dokunmadan, ejektörle doğrudan atığa atıldı. '+(o.pip&&V===200?'Kanlı uç <b>tıbbi atık</b> kabına gider.':'Kullanılmış uç bir daha kullanılmaz.')+'</p>'},
 {bolum:'Bitirme',ask:'Kaynak tüpün <b>kapağını kapatın</b>: tüpün yanındaki mavi kapağa tıklayın.',halka:H('srckapak',0,50),izin:['srckapak'],ok:function(s){return !!s.srcKapali},
  b:'Tüp kapandı',html:o.kapakNot||'<p>Açık bırakılan tüpte sıvı buharlaşır, derişim değişir; toz ve kir girer. İş biter bitmez kaynak tüp kapatılır.</p>'},
 /* saklama: standa asmadan önce hacim en üst değere (yay gevşek kalır); hacim zaten en üstteyse yalnız açıklama */
 V<MX?{bolum:'Bitirme',ask:'Asmadan önce <b>hacim ayar halkasına</b> tıklayın; hacmi <b>'+MX+' µL</b>’ye (en üst değer) getirin.',halka:hacimHalka,izin:['ring'],canli:function(s){return 'Göstergede: '+(s.pip==='P10'?s.vol.toFixed(1).replace('.',','):Math.round(s.vol))+' µL · en üst '+MX+' µL'},ok:function(s){return Math.abs(s.vol-MX)<1e-6},
  b:'Hacim en üstte',html:'<p>Pipet <b>en üst hacimde</b> saklanır: içindeki yay gevşek kalır, kalibrasyon korunur. En alt hacimde bırakılan pipetin yayı sürekli sıkışık durur.</p>'}
 :{bolum:'Bitirme',b:'Hacim en üstte',html:'<p>Göstergede zaten <b>'+MX+' µL</b> yazıyor: '+P+'’nin en üst değeri. Pipet en üst hacimde saklanır; yay gevşek kalır, kalibrasyon korunur.</p>'},
 {bolum:'Bitirme',ask:'Pipeti yerine asın: <b>pipet standına</b> tıklayın.',halka:H('stand',0,70),izin:['stand','body:'+P,'stand:'+P],ok:function(s){return s.loc==='rest'},
  b:'İş bitti',html:'<p>Kullanılmayan pipet standda <b>dik</b> durur. Yatırılırsa uçta kalan sıvı pipetin içine akar ve pistonu bozar.</p><p>Sırayı aklınızda tutun:</p><ul>'+o.ozet+'</ul>'},
 {bolum:'Kontrol',test:1}];
 /* uçucu çözücü: çektikten sonra uç 2 kez ön ıslatılır (sıvı kaynağa verilip yeniden çekilir) */
var YENIDEN=['Aktarımı yeniden yap',function(A){for(var k=0;k<A.length;k++)if(A[k].b==='Uç takıldı')return k+1;return 0}];
function damlaDur(s){var t=s.tip;if(!t||!t.dripped||t.del>0)return '';
 return '<b>Dur: DCM damladı!</b> Uç havada fazla bekledi; uçtaki hava ısınıp genleşti ve çözücüyü uçtan itti.'+(s.loc==='dst'?' Damlalar <b>hedef tüpe</b> düştü: terazideki değer her damlada arttı.':'')+
  ' Uçta artık ayarlanan hacim yok, bu aktarım <b>geçersiz</b>. Gerçek çalışmada da damlayan aktarım baştan yapılır. Yeniden yaparken ucu çıkardıktan sonra <b>oyalanmadan</b> hedef tüpe geç ve ucu hemen tüpün duvarına değdir.'}
function onC6(s){return !!(s.tip&&!s.imm&&s.tip.liq>0&&(s.tip.pw||0)<2)}
 if(o.onIslat){var k=0;while(k<A.length&&A[k].b!=='Sıvı uçta')k++;
  A.splice(k+1,0,{bolum:'Çekme',ask:'Ucu <b>2 kez ön ıslatın</b>: pistona <b>bir kez tıklayın</b> (DCM kaynağa geri verilir), sonra <b>⬆ BIRAK</b> (yeniden çekilir). Bunu iki kez yapın.',
   halka:function(s){return onC6(s)?GERIH:s.depth<.05?lupHalka():birakHalka()},izin:['piston','loc:src'],canli:function(s){return 'Ön ıslatma '+Math.min(2,(s.tip&&s.tip.pw)||0)+' / 2 · '+derinlik(s)},
   ok:function(s){return s.tip&&(s.tip.pw||0)>=2&&s.tip.liq>0&&s.depth<.05},
   /* C6: ön ıslatmadan ucu çıkarmak: DCM damlar */
   hata:function(){var s=S();if(onC6(s))return '<b>Uçtan damlıyor.</b> Ön ıslatma yapılmadan uç çıkarıldı: uçtaki hava DCM buharıyla doymadı; çözücü buharlaşıp havayı genişletiyor ve sıvıyı uçtan itiyor. Ön ıslatma uçtaki havayı buharla doyurur. <b>↶ Geri al</b> ile ucu sıvıya geri sokun ve 2 kez ön ıslatın.';
    return s.depth>=1.15?'Piston 2. durağa indi. Ön ıslatmada yalnız <b>1. durağa</b> basılır; <b>⬆ BIRAK</b> ile bırakın.':''},
   b:'Uç ön ıslatıldı',html:'<p>DCM gibi organik çözücüler <b>uçucudur</b> ve yüzey gerilimleri düşüktür. Uçtaki hava çözücü buharıyla doymamışsa, çözücü buharlaşır, hava genleşir ve sıvıyı uçtan <b>damlatır</b>.</p><p>Ön ıslatmada uç 2–3 kez aynı sıvıyla doldurulup boşaltılır; uçtaki hava buharla doyar ve damlama durur.</p><p>Yine de oyalanmayın: ucu çıkarıp <b>hızla</b> hedefe geçin.</p>'})}
 /* uçucu çözücü: uç havadayken damlarsa aktarım geçersiz; ders durur, neden anlatılır, "Aktarımı yeniden yap" uç takıldıktan sonrasına döner */
 if(o.onIslat){var d0=0,d1=0;while(d0<A.length&&A[d0].b!=='Uç ön ıslatıldı')d0++;d1=d0;while(d1<A.length&&A[d1].b!=='Uç duvarda')d1++;
  for(var j=d0+1;j<=d1&&j<A.length;j++)(function(a){var ok0=a.ok,h0=a.halka;
   a.dur=damlaDur;a.kotuGeri=YENIDEN;a.ok=function(s){return !damlaDur(s)&&ok0(s)};
   a.halka=function(s){return damlaDur(s)?['#dKotu',0,0]:typeof h0==='function'?h0(s):h0}})(A[j])}
 /* Bölüm 4–5: azalan ipucu (halka 15 sn sonra, 2 yanlış tıklamada ya da 💡 ile) */
 if(o.azIpucu)A.forEach(function(a){if(a.ask)a.azIpucu=1});
 return A}
var DERS={
piptani:{ad:'Cihazı tanıma',ozet:'Pipet nedir; piston ve iki durağı, hacim halkası, ejektör, uç ve pipet çeşitleri.',baslik:'PİPET · CİHAZI TANIMA',mod:'parts',gorev:'parts',
 adim:[
 {bolum:'Giriş',b:'Otomatik pipet ne işe yarar?',
  html:'<p>Otomatik pipet, mikrolitre (µL) düzeyindeki küçük hacimleri doğru ölçüp aktarır. 1000 µL = 1 mL’dir.</p><p>Laboratuvarda kan, idrar, iç standart, çözücü… hemen her şey pipetle aktarılır. <b>Pipetleme hatası, sonucun hatası olur.</b></p><p>Sıvı pipetin içine girmez: ucuna takılan <b>tek kullanımlık uca</b> çekilir.</p><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.</p>'},
 {bolum:'Parçalar',ask:'Pipetin en üstündeki <b>kontrol düğmesine (piston)</b> tıklayın.',parca:['cap'],halka:H('cap',0,44),
  b:'Kontrol düğmesi (piston)',ne:'Başparmakla basılan düğmedir; rengi pipetin hacim aralığını gösterir.',neden:'Bastıkça içerideki piston hava iter. Bırakınca hava, dolayısıyla sıvı geri çekilir.',yanlis:'Piston her zaman <b>yavaşça</b> bırakılır. Hızlı bırakılırsa sıvı sıçrar, uca hava girer.'},
 {bolum:'Parçalar',b:'Pistonun iki durağı',
  html:'<p>Pistona bastığınızda iki ayrı yerde durur:</p><ul><li><b>1. durak:</b> hafif bir dirençle hissedilir. Ayarlanan hacim burada ölçülür.</li><li><b>2. durak (boşaltma):</b> direnci aşıp biraz daha bastırınca inilen en alt nokta. Uçta kalan son damlayı üfler.</li></ul><p>Simülasyonda pistonu <b>PİSTON</b> panelinden kullanacaksınız:</p><ul><li>Pistona <b>bir kez tıklamak</b> 1. durağa indirir, <b>bir kez daha</b> tıklamak 2. durağa.</li><li><b>⬆ BIRAK</b> düğmesi pistonu yavaşça bırakır.</li><li>Panelin üstündeki <b>⠿ PİSTON</b> yazısından tutup paneli istediğiniz yere taşıyabilirsiniz.</li></ul>'},
 {bolum:'Parçalar',ask:'Pistonun altındaki <b>hacim ayar halkasına</b> tıklayın.',parca:['ring'],halka:H('ring',0,46),
  b:'Hacim ayar halkası',ne:'Çevirerek hacim ayarlanır.',neden:'Halka pistonun ne kadar yol alacağını, yani çekilecek hacmi belirler.',yanlis:'Pipetin aralığının dışına <b>zorlanmaz</b>: mekanizma bozulur, kalibrasyon kayar.'},
 {bolum:'Parçalar',ask:'Gövdedeki <b>hacim göstergesine</b> (rakamlı pencere) tıklayın.',parca:['disp'],halka:H('part:disp',0,44),
  b:'Hacim göstergesi',ne:'Ayarlanan hacmi µL olarak gösterir.',neden:'Her işten önce bakılır: yanlış hacimle çalışmak en sık yapılan hatadır.',yanlis:'Gösterge <b>karşıdan</b> okunur; yandan bakınca rakam kayar.'},
 {bolum:'Parçalar',ask:'Pistonun yanındaki turuncu <b>ejektör düğmesine</b> tıklayın.',parca:['ej'],halka:H('ej',0,40),
  b:'Ejektör (uç atma) düğmesi',ne:'Pistonun yanındaki turuncu düğmedir. Basınca alttaki kovan aşağı iner ve ucu iter.',neden:'Uç ele dokunmadan atılır; kanlı uç doğrudan tıbbi atığa gider.',yanlis:'Uç her zaman <b>atık kabının üstünde</b> atılır; tüpe ya da tezgâha düşmemelidir.'},
 {bolum:'Parçalar',ask:'Gövdenin yanındaki turkuaz <b>parmak dayanağına</b> tıklayın.',parca:['hook'],halka:H('part:hook',0,44),
  b:'Parmak dayanağı',ne:'Gövdedeki turkuaz çıkıntıdır; işaret parmağı buraya dayanır.',neden:'Pipet elde rahat durur, el yorulmaz.',yanlis:'Pipet avuçta sıkılmaz: elin sıcaklığı içerideki havayı ısıtır, hacim kayar.'},
 {bolum:'Parçalar',ask:'Alttaki <b>ejektör kovanı ve uç konisine</b> tıklayın.',parca:['sleeve','tip'],halka:H('part:sleeve',0,44),
  b:'Uç konisi',ne:'Ucun takıldığı konik uçtur; üstündeki kovan ejektörle aşağı iner.',neden:'Uç koniye bastırılarak sıkıca takılır; gevşek uç hava kaçırır.',yanlis:'Uç elle takılmaz: pipet uç kutusundaki uca bastırılır.'},
 {bolum:'Parçalar',ask:'En alttaki <b>tek kullanımlık uca</b> tıklayın.',parca:['tip'],halka:H('part:tip',0,44),
  b:'Tek kullanımlık uç',ne:'Plastik uçtur; sıvı yalnız buraya girer.',neden:'Her numune için yeni uç: bir numunenin kalıntısı ötekine geçmez (kontaminasyon).',yanlis:'Kullanılmış uçla kaynağa girilmez. Uç takılıyken pipet yatırılmaz.'},
 {bolum:'Çeşitler',b:'Hangi pipet, hangi hacim?',
  html:'<p>Laboratuvarda farklı aralıklarda pipetler vardır; düğme renkleri aralığı gösterir:</p><ul><li><b>P10</b> (gri): 0,5–10 µL</li><li><b>P20</b> (açık gri): 2–20 µL</li><li><b>P200</b> (sarı): 20–200 µL</li><li><b>P1000</b> (mavi): 100–1000 µL</li><li><b>P5000</b> (mor): 1000–5000 µL (1–5 mL)</li></ul><p>Kural: hacmi ölçebilen <b>en küçük</b> pipet seçilir. Pipet aralığının üst kısmında en doğru, alt ucunda en hatalıdır.</p><p>Arkadaki döner standda pipetler kullanılmadığında <b>dik</b> asılı durur.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['150 µL için hangi pipet seçilir?',['P1000','P200','P10'],1,'150 µL, P200’ün aralığında ve üst kısmına yakın; doğruluk en iyi orada.'],
 ['Pistonun 2. durağı ne içindir?',['Uçta kalan son damlayı üflemek','Ayarlanan hacmi tam olarak ölçmek','Kullanılmış ucu koniden itip atmak'],0,'Ayarlanan hacim 1. durakta ölçülür; uç ejektörle atılır.'],
 ['Sıvı çekmeden önce pistona nerede basılır?',['Uç sıvının içine girdikten hemen sonra','Uç sıvıya girmeden önce, havada','Uç tüpün dibine tam değdiği anda'],1,'Uç sıvıdayken basılırsa numuneye hava üflenir.']],
 bitti:function(){S().done.parts=1}},
pipsu:{ad:'İleri pipetaj: 150 µL su',ozet:'Pipet seçimi, hacim ayarı, uç takma, 1. ve 2. durak, ucu atma.',baslik:'PİPET · İLERİ PİPETAJ',mod:'use',gorev:'su',
 adim:[{bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Kaynak tüpteki <b>Tip I su</b>dan <b>150 µL</b>’yi hedef tüpe aktaracaksınız. Hedef tüp bir terazinin üstünde: verdiğiniz hacim ölçülecek, tüpteki sıvı µL olarak görünür.</p><p>Su gibi akışkan sıvılar <b>ileri pipetajla</b> aktarılır: havada 1. durağa basılır, sıvıya girilir, piston yavaşça bırakılır; hedefte önce 1., sonra 2. durağa basılır.</p>'}].concat(aktarim({pip:'P200',vol:150,renk:'sarı',aralik:'20–200 µL',uc:'sarı',hacimAyar:true,ters:false,secimHata:true,
  secim:'150 µL, P200’ün aralığında (20–200 µL) ve üst kısmına yakın; doğruluk en iyi orada. P1000 ile de çekilir, ama 150 µL P1000’in aralığının en altında kalır ve hata büyür.',
  ozet:'<li>Uygun pipet, doğru hacim, yeni uç.</li><li>Havada <b>1. durak</b>, 2–3 mm daldır, <b>yavaş</b> bırak.</li><li>Hedefte duvara değdir: 1. sonra 2. durak.</li><li>Piston basılıyken ucu çıkar, sonra bırak.</li><li>Ucu atığa at, kaynak tüpü kapat.</li><li>Hacmi en üste getir, pipeti standa as.</li>'})),
 soru:[
 ['İleri pipetajda havada pistona nereye kadar basılır?',['1. durağa','2. durağa','Hiç basılmaz'],0,'2. durak hedefte, son damlayı üflemek için kullanılır.'],
 ['Hedefte boşalttıktan sonra doğru sıra hangisi?',['Pistonu bırak, sonra ucu çıkar','Piston basılıyken ucu çıkar, sonra bırak','Ucu sıvıda bırak'],1,'Uç sıvıdayken piston bırakılırsa sıvı uca geri çekilir.'],
 ['Piston neden yavaşça bırakılır?',['Göstergedeki hacim kaymasın diye','Sıvı sıçramasın, hava girmesin diye','Aktarım daha hızlı bitsin diye'],1,'Hızlı bırakmak hava kabarcığına ve eksik hacme yol açar.']],
 bitti:function(){S().done.su=1}},
pipkan:{ad:'Ters pipetaj: 200 µL kan',ozet:'Viskoz numune: havada 2. durak, hedefte yalnız 1. durak.',baslik:'PİPET · TERS PİPETAJ',mod:'use',gorev:'kan',
 adim:[{bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Kaynak tüpteki <b>tam kan</b>dan <b>200 µL</b>’yi hedef tüpe aktaracaksınız.</p><p>Kan <b>viskozdur</b> (koyu, ağır akar) ve uç duvarında ince bir film bırakır. İleri pipetajla bu film hedefe gitmez, hacim eksik kalır.</p><p>Bu yüzden <b>ters pipetaj</b> kullanılır: havada <b>2. durağa</b> basılır, hedefte yalnız <b>1. durağa</b>.</p>'}].concat(aktarim({pip:'P200',vol:200,renk:'sarı',aralik:'20–200 µL',uc:'sarı',hacimAyar:false,ters:true,
  kapakNot:'<p>Kan tüpü açık bırakılmaz: kan biyolojik tehlikelidir, açık tüpten sıçrama ve bulaş olur; numune de kurur. Kapak iş biter bitmez kapatılır.</p>',
  secim:'200 µL, P200’ün üst sınırı; pipet bu hacimde en doğru çalışır. P1000 ile 200 µL aralığın en altına yakın kalır ve hata büyür.',
  ozet:'<li>Havada <b>2. durak</b>, 2–3 mm daldır, yavaş bırak.</li><li>Hedefte yalnız <b>1. durak</b>; fazlası uçta kalır.</li><li>Piston basılıyken ucu çıkar, sonra bırak.</li><li>Kanlı ucu tıbbi atığa at, kan tüpünü kapat.</li><li>Pipeti en üst hacimde standa as.</li>'})),
 soru:[
 ['Kan neden ters pipetajla aktarılır?',['Ters pipetaj ileri pipetajdan daha hızlı olduğu için','Uç duvarında kalan film hacmi azalttığı için','Kan uçta pıhtılaşıp ucu tıkamasın diye'],1,'Ters pipetajda fazla çekilir, hedefe tam ayarlanan hacim verilir.'],
 ['Ters pipetajda hedefte pistona nereye kadar basılır?',['Yalnız 1. durağa','2. durağa','Hiç basılmaz'],0,'2. durağa basılırsa fazlalık da hedefe gider.'],
 ['Uçta kalan fazla kan ne olur?',['Uçla birlikte tıbbi atığa atılır','Hedef tüpe eklenip karıştırılır','Kaynak tüpe geri boşaltılır'],0,'Kan kaynağa geri verilmez; kaynak kirlenebilir. Uç, kalan kanla birlikte tıbbi atığa atılır.']],
 bitti:function(){S().done.kan=1}},
pipstok:{ad:'Küçük hacim: 5 µL ara stok (P10)',ozet:'P10 seçimi, 0,5’lik adımlarla hacim ayarı, şeffaf uç, ileri pipetaj.',baslik:'PİPET · KÜÇÜK HACİM',mod:'use',gorev:'stok',
 adim:[{bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Kaynak tüpteki <b>ara stok</b> çözeltisinden (etanol + metanol, 2 g/L) <b>5 µL</b>’yi hedef tüpe aktaracaksınız. Bu hacim, kalibratör hazırlarken sık kullanılır.</p><p>5 µL çok küçüktür: yarım damladan az. Küçük bir hata yüzde olarak büyür; 0,1 µL’lik sapma bile <b>%2</b> eder.</p><p>Bu yüzden hacmi ölçebilen <b>en küçük</b> pipet seçilir ve ileri pipetaj yapılır. Hangi pipet olduğuna bu kez <b>siz</b> karar vereceksiniz.</p>'}].concat(aktarim({pip:'P10',vol:5,serbest:true,secimHata:true,renk:'gri',aralik:'0,5–10 µL',uc:'küçük, şeffaf',hacimAyar:true,ters:false,derin:'1–2 mm',azIpucu:true,
  kapakNot:'<p>Ara stok etanol ve metanol içerir; açık tüpte çözücü buharlaşır ve stokun derişimi artar. Kalibratörler yanlış hazırlanır. Tüp iş biter bitmez kapatılır.</p>',
  secim:'5 µL, P10’un aralığının (0,5–10 µL) ortasında. P200’ün alt sınırı 20 µL’dir; 5 µL’yi ölçemez. P20 de 5 µL çeker, ama 5 µL P20’nin alt kısmında kalır; P10 daha doğrudur.',
  ucNot:'<p>Metanol ve etanol de <b>uçucudur</b>; ön ıslatma önerilir. Ayrıntısı Bölüm 5’te.</p>',
  ozet:'<li>5 µL için <b>P10</b>: aralığın ortasında, doğruluk yüksek.</li><li>Hacmi göstergeden karşıdan okuyarak ayarla.</li><li>Havada 1. durak, <b>1–2 mm</b> daldır, yavaş bırak.</li><li>Hedefte uç duvara değsin: 1. sonra 2. durak.</li><li>Ucu at, stok tüpünü kapat.</li><li>Hacmi en üste getir, pipeti standa as.</li>'})),
 soru:[
 ['5 µL için hangi pipet seçilir?',['P10','P20','P200'],0,'P20 de 5 µL çeker, ama 5 µL P20’nin alt kısmında kalır; P10 daha doğrudur. P200’ün alt sınırı 20 µL’dir.'],
 ['5 µL’de 0,1 µL’lik sapma yüzde kaç hata eder?',['%0,1','%2','%20'],1,'Küçük hacimde küçük sapma büyük yüzde hata demektir.'],
 ['Küçük hacimde uç sıvıya nasıl daldırılır?',['Olabildiğince derine, dibe kadar','Yalnız 1–2 mm, dik tutarak','Hiç daldırmadan, yüzeyden'],1,'Derin daldırmada ucun dışına yapışan sıvı hedefe fazladan gider.']],
 bitti:function(){S().done.stok=1}},
pipdcm:{ad:'Organik çözücü: 100 µL DCM, ön ıslatma',ozet:'Uçucu çözücü: ucu 2 kez ön ıslatma, hızlı çalışma.',baslik:'PİPET · ORGANİK ÇÖZÜCÜ',mod:'use',gorev:'dcm',
 adim:[{bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Kaynak tüpteki <b>diklorometan</b>dan (DCM) <b>100 µL</b>’yi hedef tüpe aktaracaksınız. DCM ekstraksiyonda sık kullanılan bir organik çözücüdür.</p><p>DCM <b>uçucudur</b>: çabuk buharlaşır.</p><p>Uçucu çözücüler uçta beklerken <b>damlar</b>. Bunu önlemek için uç, çektikten sonra <b>2 kez ön ıslatılır</b>: sıvı kaynağa verilip yeniden çekilir. Sonra hızlı çalışılır.</p>'}].concat(aktarim({pip:'P200',vol:100,serbest:true,secimHata:true,renk:'sarı',aralik:'20–200 µL',uc:'sarı',hacimAyar:true,ters:false,onIslat:true,azIpucu:true,
  kapakNot:'<p>DCM çok uçucudur: açık tüpten buharlaşır, buharı solunur ve tüpteki hacim azalır. Tüp hemen kapatılır.</p>',
  secim:'100 µL, P200’ün aralığında (20–200 µL). P1000 ile 100 µL aralığın en altında kalır ve hata büyür.',
  ozet:'<li>Çektikten sonra ucu <b>2 kez ön ıslat</b>.</li><li>Ucu çıkar, <b>oyalanmadan</b> hedefe geç.</li><li>Hedefte 1. sonra 2. durak; ucu at, DCM tüpünü kapat.</li><li>Hacmi en üste getir, pipeti standa as.</li>'})),
 soru:[
 ['DCM neden uçtan damlar?',['Viskozitesi çok yüksektir; uç duvarına yapışıp akar','Uçucudur: buharlaşan çözücü uçtaki havayı genişletir','Uç plastiğini çözer ve ucun ağzında delik açar'],1,'Ön ıslatma uçtaki havayı buharla doyurur.'],
 ['Ön ıslatma nasıl yapılır?',['Ucu önce suyla yıkayıp iyice kurutarak','Aynı sıvıyı 2–3 kez çekip kaynağa vererek','Ucu bir süre avuçta tutup ısıtarak'],1,'Sonra hacim yeniden çekilir ve hızlıca hedefe verilir.'],
 ['Ön ıslatılmış uçtan DCM hedefe giderken damlarsa ne yapılır?',['Kalan sıvı verilir, sonuç kabul edilir','Aktarım baştan yapılır: hacim artık doğru değil','Terazideki değerden damlalar çıkarılır'],1,'Damlayan aktarım geçersizdir; ucu çıkarınca oyalanmadan hedefe geçilir.']],
 bitti:function(){S().done.dcm=1}},

/* Sıra sende: komutsuz 500 µL kan aktarımı (ortak motor: sira:{…}); P1000 önde değil, pipet seçimi ve teknik öğrencide */
pipsira:{ad:'Sıra sende: 500 µL tam kan',ozet:'Komut yok: 500 µL kanı uygun pipet ve teknikle kendin aktar, sonra toparla. Takılırsan 💡 İpucu.',baslik:'PİPET · SIRA SENDE',mod:'use',gorev:'sira',
 kur:function(){var s=S();s.standOn=2;s.srcKapali=false},/* stand önünde P200 (SLOTS: P10, P20, P200, P1000, P5000) */
 adim:[
 {bolum:'Giriş',b:'Sıra sende!',html:'<p>Kaynak tüpte <b>tam kan</b> var. Bunun <b>500 µL</b>’sini terazinin üstündeki hedef tüpe aktaracaksın. Kabul sınırı <b>± 2 %</b>.</p><p><b>Bu bölümde adım adım komut yok.</b> Ne yapacağını önceki derslerden biliyorsun: hangi pipeti alacağına, hangi tekniği kullanacağına ve işi nasıl toparlayacağına kendin karar ver.</p><ul><li>Takılırsan sağdaki <b>💡 İpucu</b> düğmesine bas: ilk basışta ne yapman gerektiği <b>yazar</b>, ikinci basışta <b>sarı halka</b> nereye tıklayacağını gösterir.</li><li>Ciddi bir hata yaparsan durdurulursun; ne olduğuna bak, <b>↶ Geri al</b> ile düzelt.</li><li>Sonunda bir karne alırsın: ipucusuz ve hatasız bitirirsen ⭐⭐⭐.</li></ul><p>Hazırsan <b>Devam</b>’a bas.</p>'},
 {bolum:'Uygulama',ask:'Kaynak tüpteki <b>tam kandan 500 µL</b>’yi (± 2 %) hedef tüpe aktar, sonra işi toparla.',canli:function(s){return derinlik(s)+'\n'+teraziC(s)},
  sira:(function(){var PS='P1000',V=500;
   function F(s){return !!(s.res&&s.res.ok)}
   function uc(s){return !!s.tip&&!s.anim}
   function cekti(s){return !!(s.tip&&s.tip.liq>0)}
   function verdi(s){return !!(s.tip&&s.tip.del>0)}
   function topla(s){return F(s)&&!s.tip}
   /* piston sıvıda yavaşça bırakılırken (S.press sürer) önceki alt hedefler geri dönmesin */
   function birakiyor(s,m){return !!(s.press&&s.press.max>=m&&s.loc==='src'&&s.imm==='sh'&&!s.kab)}
   function hacimH(hedef){return function(s){if(s.loc==='rest')return H(window.__standHalka?window.__standHalka(PS):'body:'+PS,0,60);var v=document.getElementById('vpop');return v&&!v.hidden?['#'+(s.vol>hedef?'vpM':'vpP'),0,0]:H('ring',0,50)}}
   function atikH(s){return s.loc!=='waste'?H('loc:waste',0,70):['#lej',0,0]}
   return {
   adim:[
    {ad:'Uygun pipeti seçmek',ipucu:'500 µL için standdaki pipetlerden hangisi? Hacmi ölçebilen <b>en küçük</b> pipeti al. Standı <b>◀ ▶</b> oklarıyla ya da tabanına tıklayarak çevirebilirsin.',ok:function(s){return (s.pip===PS&&s.loc!=='rest')||F(s)},
     halka:function(s){if(s.loc!=='rest'&&s.pip!==PS)return s.tip?atikH(s):H('stand',0,70);var h=window.__standHalka?window.__standHalka(PS):'body:'+PS;return H(h,0,h.indexOf('body')===0?60:44)}},
    {ad:'Hacmi 500 µL’ye ayarlamak',ipucu:'Göstergede ne yazıyor? <b>Hacim ayar halkasına</b> tıkla ve hacmi <b>500 µL</b> yap. Hacim, uç takılmadan önce ayarlanır.',ok:function(s){return (s.pip===PS&&Math.abs(s.vol-V)<1e-6)||F(s)},halka:hacimH(V)},
    {ad:'Uç takmak',ipucu:'<b>Uç kutusuna</b> tıklayarak pipete uç tak.',ok:function(s){return uc(s)||F(s)},halka:H('loc:tips',0,70)},
    {ad:'Pistona havada 2. durağa kadar basmak (ters pipetaj)',ipucu:'Kan <b>viskozdur</b>: hangi teknik? Ters pipetajda pistona sıvıya girmeden, <b>havada</b>, <b>2. durağa</b> kadar basılır (PİSTON paneline iki kez tıkla).',ok:function(s){return cekti(s)||verdi(s)||(uc(s)&&s.depth>=1.15&&!s.kab)||birakiyor(s,1.15)||F(s)},
     halka:function(s){return s.imm?H('loc:'+s.loc,0,60):lupHalka()}},
    {ad:'Ucu kandaki sıvıya daldırmak',ipucu:'Piston basılıyken <b>kaynak tüpe</b> tıkla (pipet tüpün üstüne gelir), sonra <b>yeniden tıkla</b>: uç sıvının 2–3 mm altına girer.',ok:function(s){return (s.loc==='src'&&s.imm==='sh'&&s.depth>=.95)||birakiyor(s,.95)||cekti(s)||verdi(s)||F(s)},halka:H('loc:src',0,60)},
    {ad:'Pistonu yavaşça bırakmak',ipucu:'Uç sıvıda. PİSTON panelindeki <b>⬆ BIRAK</b> ile pistonu yavaşça bırak: kan uca çekilir.',ok:function(s){return (cekti(s)&&s.depth<.05)||verdi(s)||F(s)},halka:birakHalka},
    {ad:'Ucu sıvıdan çıkarmak',ipucu:'Kaynak tüpe tıklayarak <b>ucu sıvıdan çıkar</b>.',ok:function(s){return (cekti(s)&&!(s.loc==='src'&&s.imm))||verdi(s)||F(s)},halka:H('loc:src',0,60)},
    {ad:'Ucu hedef tüpün duvarına değdirmek',ipucu:'<b>Hedef tüpe</b> tıkla (terazinin üstündeki tüp), sonra <b>yeniden tıkla</b>: uç tüpün iç duvarına değer.',ok:function(s){return (s.loc==='dst'&&!!s.imm&&cekti(s))||verdi(s)||F(s)},halka:H('loc:dst',0,60)},
    {ad:'Hedefte yalnız 1. durağa basmak',ipucu:'Ters pipetajda hedefte pistona <b>yalnız bir kez</b> tıklanır: <b>1. durak</b>. Fazlası uçta kalır.',ok:function(s){return verdi(s)||F(s)},halka:lupHalka},
    {ad:'Piston basılıyken ucu çıkarmak',ipucu:'Pistonu bırakma! Önce hedef tüpe tıklayarak <b>ucu çıkar</b>.',ok:function(s){return (verdi(s)&&!s.imm&&s.loc==='dst')||F(s)},halka:H('loc:dst',0,60)},
    {ad:'Pistonu bırakmak',ipucu:'Uç dışarıda. Şimdi <b>⬆ BIRAK</b> ile pistonu bırak.',ok:F,halka:birakHalka},
    {ad:'Ucu atığa atmak',ipucu:'Kanlı uç tekrar kullanılmaz: <b>uç atığının</b> (kırmızı kap) üstüne git ve <b>ejektöre</b> bas.',ok:topla,halka:atikH},
    {ad:'Kan tüpünün kapağını kapatmak',ipucu:'Kan tüpü açık kaldı: tüpün yanındaki mavi <b>kapağa</b> tıkla.',ok:function(s){return topla(s)&&!!s.srcKapali},halka:H('srckapak',0,50)},
    {ad:'Hacmi en üst değere getirmek',ipucu:'Pipet en üst hacimde saklanır: hacmi <b>1000 µL</b> yap.',ok:function(s){return topla(s)&&s.pip===PS&&Math.abs(s.vol-1000)<1e-6},halka:hacimH(1000)},
    {ad:'Pipeti standa asmak',ipucu:'Pipeti yerine as: <b>pipet standına</b> tıkla.',ok:function(s){return topla(s)&&s.loc==='rest'},halka:H('stand',0,70)}],
   kritik:[
    {id:'kab',m:'Kaynak tüpteki kanda <b>kabarcık</b> ve köpük var.',ders:'pipkan',kotu:'Uç kanın içindeyken pistona basıldı: kana hava üflendi, köpük oluştu. Pistona daldırmadan önce, havada basılır.',kosul:function(s){return !!(s.kab&&s.kab.loc==='src')}},
    {id:'hava',m:'Piston bırakıldı ama uçta <b>sıvı yok</b>.',ders:'pipsu',kotu:'Piston, uç sıvıya girmeden havada bırakıldı: uç hava çekti. Önce havada bas, sonra daldır, sonra bırak.',kosul:function(s){return !!(s.tip&&s.tip.hava)}},
    {id:'durak2',m:'Hedef tüpte <b>köpük</b> var; uçta hiç kan kalmadı.',ders:'pipkan',kotu:'Ters pipetajda hedefte 2. durağa basıldı: fazladan çekilen kan da verildi. Hedefte yalnız 1. durağa basılır.',kosul:function(s){return !!(s.kab&&s.kab.loc==='dst')}},
    {id:'geri',m:'Hedef tüpe verilen kanın bir kısmı <b>uca geri çekildi</b>.',ders:'pipsu',kotu:'Piston, uç hedefteki sıvının içindeyken bırakıldı. Önce ucu çıkar, sonra pistonu bırak.',kosul:function(s){return !!(s.tip&&s.tip.geri)}},
    {id:'sonuc',duzelir:1,m:'Terazideki değer tutmuyor: hedef tüpteki hacim <b>500 µL değil</b>. (İstersen tüpü düzeltebilirsin: eksikse ekle, fazlaysa bir pipetle hedef tüpten geri çek.)',ders:'pipkan',kotu:'Hedef tüpteki hacim kabul sınırının (± 2 %) dışındaydı.',
     kosul:function(s){if(!(s.res&&!s.res.ok))return false;this.kotu='Hedef tüpteki hacim kabul sınırının (± 2 %) dışındaydı ('+(s.res.err>0?'+':'')+s.res.err.toFixed(1).replace('.',',')+' %). '+(s.res.neden||'');this.kotu=this.kotu.replace(/ ?Teslim edilen hacim kabul sınırının \(±2 %\) dışında\./,'');return true}}],
   kucuk:[
    {id:'pipet',ders:'pipstok',kotu:'Önce yanlış pipet alındı. 500 µL için hacmi ölçebilen en küçük pipet <b>P1000</b>’dir (100–1000 µL); P200 en fazla 200 µL çeker.',kosul:function(s){return !!s.ev.yanlisPip}},
    {id:'ucAyar',ders:'pipsu',kotu:'Hacim, uç takılıyken değiştirildi. Hacim uç takılmadan önce ayarlanır.',kosul:function(s){return !!s.ev.ucAyar}},
    {id:'ucDisari',ders:'pipsu',kotu:'Uç atık kabının dışına atıldı. Ejektöre yalnız uç atığının üstündeyken basılır.',kosul:function(s){return !!s.ev.ucDisari}},
    /* tüpü düzeltme (sayfa: tüp birikimli, hedeften geri çekilebilir); teknik hatalar iş durmadan not düşülür */
    {id:'kapakAcik',ders:'pipkan',kotu:'Pipet asıldığında kan tüpünün kapağı açıktı. İş biter bitmez kaynak tüp kapatılır.',kosul:function(s){return topla(s)&&s.loc==='rest'&&!s.srcKapali}},
    {id:'hacimUst',ders:'pipsu',kotu:'Pipet en üst hacme (1000 µL) getirilmeden asıldı. Pipet en üst hacimde saklanır: yay gevşek kalır.',kosul:function(s){return topla(s)&&s.loc==='rest'&&!(s.pip===PS&&Math.abs(s.vol-1000)<1e-6)}},
    {id:'geriCek',ders:'pipkan',kotu:'Fazla verildi, fazlası hedef tüpten geri çekildi. Gerçekte kan gibi numunelerde fazla geri çekilmez: ilk aktarım doğru yapılır, olmazsa baştan yapılır.',kosul:function(s){return !!s.ev.geriCek}},
    {id:'ekleme',ders:'pipkan',kotu:'Eksik verildi, ikinci bir aktarımla tamamlandı. Hacim tek aktarımda doğru verilir.',kosul:function(s){return !!s.ev.ekleme}},
    {id:'teknik',ders:'pipkan',kotu:'Teknik hata.',kosul:function(s){var L=s.ev.teknik;if(!(L&&L.length))return false;this.kotu='Teknik hata: '+L.join(' ');return true}}],
   /* iş biter: hacim doğru, uç atıldı, pipet standda (kapak ve hacim unutulursa karnede not; karne yine açılır) */
   bitti:function(s){return topla(s)&&s.loc==='rest'}}})()}],
 soru:[],
 bitti:function(){S().done.sira=1}}
};
return {sayfa:'pipet_pilot.html',hazir:'__pip',ad:'OTOMATİK PİPET',model:'MY-Pipet P10 · P200 · P1000',adTam:'Otomatik pipetin',
 acl:'Pipeti beş kısa bölümde, adım adım öğrenin; sonunda <b>Sıra sende</b> bölümünde komutsuz kendin uygula. Sırayla ilerlemeniz önerilir; her bölüm 4–6 dakika sürer.',
 GM:{parts:'piptani',su:'pipsu',kan:'pipkan',stok:'pipstok',dcm:'pipdcm',sira:'pipsira'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['piptani','pipsu','pipkan','pipstok','pipdcm','pipsira'],
 senkron:function(s,o){if(o.piptani&&o.piptani.bitti)s.done.parts=1;if(o.pipsu&&o.pipsu.bitti)s.done.su=1;if(o.pipkan&&o.pipkan.bitti)s.done.kan=1;if(o.pipstok&&o.pipstok.bitti)s.done.stok=1;if(o.pipdcm&&o.pipdcm.bitti)s.done.dcm=1;if(o.pipsira&&o.pipsira.bitti)s.done.sira=1},
 /* serbest kullanım sessiz sınavdır: iş seçilir, her aktarım kaydedilir, ✅ İşi bitirdim ile rapor */
 serbest:{yerlesim:'kontrol',sessiz:true,kur:function(){if(window.serbestKur)window.serbestKur()},
  numune:[['su','150 µL Tip I su'],['kan','200 µL tam kan'],['stok','5 µL ara stok'],['dcm','100 µL diklorometan (DCM)']],
  numuneSec:function(id){return window.serbestIs?window.serbestIs(id):''},
  ek:'<button class="bt sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()}},
  ses:function(s){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0,is=window.serbestRapor&&window.serbestRapor.is();
   return '<b>İş:</b> '+(is||'—')+' aktar (kaynak tüp → terazideki hedef tüp). İşi <b>🧪 Numune seç</b> ile değiştirebilirsin.<br>'+(n?'<b>'+n+' aktarım</b> kaydedildi. Bitirince <b>✅ İşi bitirdim</b>; raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Uyarı yok, kendi bildiğin gibi çalış. Her aktarım kaydedilir. Bitirince <b>✅ İşi bitirdim</b>’e bas.')}}};
}


/* ---------- ultra saf su cihazı ---------- */
function su(){
var AD={'Dağıtım tabancası (el ünitesi)':'hand','Dağıtım tuşu (üstteki siyah tuş)':'trig','Ekran':'scr','Dağıtım düğmesi (kolba simgesi)':'btn','Yukarı / aşağı ve onay (↵) tuşları':'nav','Esnek kol':'arm','Son kullanım filtresi (POU, LC134)':'pou','Hijyen kapağı':'hyg','Kartuş kapakları (sağ ve sol yan)':'cart','Besleme ve atık hattı':'feed'};
var ADI={hand:'dağıtım tabancası',trig:'dağıtım tuşu',scr:'ekran',btn:'kolba simgesi',nav:'yukarı / aşağı tuşları',arm:'esnek kol',pou:'son kullanım filtresi',hyg:'hijyen kapağı',cart:'kartuş kapakları',feed:'besleme ve atık hattı'};
function H(id,dy,r){return ['hot:'+id,dy||0,r||46]}
function popAcik(){var b=document.getElementById('bpop');return b&&!b.hidden}
function pop(sec,yedek){return function(){return popAcik()&&document.querySelector(sec)?[sec,0,0]:yedek}}
function f1(v){return v.toFixed(1).replace('.',',')}
var EL=['part:hand','part:pou','part:scr','part:arm','sink'];
function sise(s){return 'Şişede '+Math.round(s.bot.v)+' mL · direnç '+f1(s.R)+' MΩ·cm'}
var DERS={
sutani:{ad:'Cihazı tanıma',ozet:'Ultra saf su nedir; tabanca, dağıtım tuşu, ekran, filtre, hijyen kapağı, kartuşlar.',baslik:'ULTRA SAF SU · TANIMA',mod:'parts',gorev:'parts',
 adim:[
 {bolum:'Giriş',b:'Ultra saf su cihazı ne işe yarar?',
  html:'<p>Musluk suyunda iyonlar, organik maddeler, partiküller ve bakteriler vardır. Bu cihaz suyu kartuşlardan (iyon değiştirici reçine, aktif karbon) ve filtrelerden geçirerek <b>ultra saf su</b> (Tip I) üretir.</p><p>Suyun saflığı <b>direnç</b> ile ölçülür: içinde iyon kalmamış suyun direnci <b>18,2 MΩ·cm</b>’dir (25 °C). Değer bunun altındaysa su ultra saf değildir.</p><p>Laboratuvarda çözelti, kalibratör ve LC-MS/MS mobil fazı hep bu suyla hazırlanır.</p><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.</p>'},
 {bolum:'Parçalar',ask:'Suyu veren <b>dağıtım tabancasına</b> (el ünitesi) tıklayın.',parca:['hand'],halka:H('part:hand',0,60),
  b:'Dağıtım tabancası',ne:'Suyu verdiğiniz el ünitesidir; esnek bir kolla cihaza bağlıdır.',neden:'Tabanca lavaboya ya da şişenin ağzına götürülür; kol onu bırakılan yerde tutar.',yanlis:'Kullanılmadığında yerine (yuvasına) konur.'},
 {bolum:'Parçalar',ask:'Tabancanın üstündeki <b>siyah dağıtım tuşuna</b> tıklayın.',parca:['trig'],halka:H('trig',0,40),
  b:'Dağıtım tuşu',ne:'Bir kez basınca su akar, yeniden basınca durur.',neden:'Az miktar su almak ve bekleyen ilk suyu lavaboya atmak için kullanılır.',yanlis:'Tabancanın altında lavabo ya da açık şişe yoksa su verilmez.'},
 {bolum:'Parçalar',ask:'Tabancadaki <b>ekrana</b> tıklayın.',parca:['scr'],halka:H('part:scr',0,44),
  b:'Ekran',ne:'Suyun direncini (MΩ·cm) ve sıcaklığını gösterir.',neden:'Su alınmadan önce bakılır: direnç <b>18,2</b> olmadan su ultra saf değildir.',yanlis:'Cihaz bir süre beklemişse ilk su ultra saf değildir; önce lavaboya akıtılır.'},
 {bolum:'Parçalar',ask:'Tabancadaki <b>kolba simgesine</b> (dağıtım düğmesi) tıklayın.',parca:['btn','nav'],halka:H('btn',0,40),
  b:'Kolba simgesi',ne:'Belirli bir hacmi otomatik vermek için kullanılır.',neden:'Menüden hacim seçilir (ör. 500 mL), ▶ Başlat’a basılır; cihaz o hacmi verince kendiliğinden durur.',yanlis:'Dağıtım sürerken şişenin başından ayrılınmaz.'},
 {bolum:'Parçalar',ask:'Tabancanın ucundaki <b>son kullanım filtresine</b> tıklayın.',parca:['pou','hyg'],halka:H('part:pou',0,44),
  b:'Son kullanım filtresi',ne:'0,2 µm’lik membran filtredir.',neden:'Suya karışabilecek partikül ve bakterileri son anda tutar.',yanlis:'Ucuna elle dokunulmaz. Son kullanma tarihi geçince değiştirilir.'},
 {bolum:'Parçalar',ask:'Filtrenin ucundaki <b>hijyen kapağına</b> tıklayın.',parca:['hyg'],halka:H('part:hyg',0,40),
  b:'Hijyen kapağı',ne:'Filtrenin ucunu kapatan küçük kapaktır.',neden:'Kullanılmadığında filtre ucunu toza ve bakteriye karşı korur.',yanlis:'Su vermeden önce çıkarılır, iş bitince <b>hemen</b> geri takılır. Takılıyken su verilirse kapak dolar, su taşar.'},
 {bolum:'Parçalar',ask:'Cihazın yanındaki <b>kartuş kapağına</b> tıklayın.',parca:['cart'],halka:H('door:R',0,60),
  b:'Kartuş kapakları',ne:'İki yandaki kapakların arkasında saflaştırma kartuşları durur.',neden:'Kartuşlar suyu iyonlardan ve organik maddeden arındırır. Direnç düşmeye başlayınca kartuş değiştirilir.',yanlis:'Kartuş yuvasına tam oturmazsa conta sızdırır; cihaz alarm verip dağıtımı durdurur.'},
 {bolum:'Parçalar',ask:'Arkadaki <b>besleme ve atık hortumlarına</b> tıklayın.',parca:['feed'],halka:H('part:feed',0,50),
  b:'Besleme ve atık hattı',ne:'Sarı hortum ön arıtılmış suyu getirir; şeffaf hortum fazla suyu lavaboya boşaltır.',neden:'Cihaz ön arıtılmış (RO) suyu son kez saflaştırır.',yanlis:'Hortumlar bükülmez, ezilmez.'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Ultra saf suyun direnci ne olmalıdır?',['1,8 MΩ·cm','18,2 MΩ·cm','182 MΩ·cm'],1,'Direnç bunun altındaysa suda iyon kalmış demektir.'],
 ['Cihaz bir süre beklemişse ilk su ne yapılır?',['Doğrudan şişeye alınır','Direnç 18,2 olana kadar lavaboya akıtılır','Kaynatılır'],1,'Borularda bekleyen su ultra saf değildir.'],
 ['Hijyen kapağı ne zaman takılır?',['Hiç takılmaz','Yalnız akşamları','İş biter bitmez, hemen'],2,'Filtre ucu açıkta kalırsa toz ve bakteri bulaşır.']],
 bitti:function(){S().done.parts=1}},
sudol:{ad:'500 mL şişeye ultra saf su',ozet:'Hijyen kapağı, ilk suyu atma, şişeyi 3 kez çalkalama, 500 mL otomatik dağıtım.',baslik:'ULTRA SAF SU · ŞİŞE DOLDURMA',mod:'use',gorev:'man',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Temiz bir cam şişeye <b>500 mL</b> ultra saf su alacaksınız.</p><p>Cihaz bir süredir bekliyor: ekrandaki direnç <b>18,2’nin altında</b>. Borularda bekleyen su ultra saf değildir; önce lavaboya akıtılır.</p><p>Sıra: hijyen kapağı → ilk suyu at → şişeyi 3 kez çalkala → 500 mL al → kapat ve topla.</p>'},
 {bolum:'Hazırlık',ask:'Tabancanın ucundaki <b>hijyen kapağına</b> tıklayın: kapak çıkarılır.',halka:H('part:hyg',0,40),izin:['part:hyg'],ok:function(s){return !s.hyg},
  b:'Hijyen kapağı çıktı',html:'<p>Filtrenin ucu artık açık. Ucuna <b>dokunmayın</b>: elinizin değmesi suyu kirletir.</p>'},
 {bolum:'İlk su',ask:'<b>Tabancaya</b> tıklayın: tabanca lavabonun üstüne gelir.',oto:1,halka:H('part:hand',0,60),izin:EL,ok:function(s){return s.hand==='sink'}},
 {bolum:'İlk su',ask:'Tabancanın üstündeki <b>siyah tuşa</b> bir kez tıklayın: su lavaboya akar. Ekranda direnç <b>18,2</b> olana kadar bekleyin.',halka:H('trig',0,40),izin:['trig'],canli:function(s){return 'Direnç '+f1(s.R)+' MΩ·cm · lavaboya '+Math.round(s.toSink)+' mL'},ok:function(s){return !!s.ev.flushed},
  b:'Su ultra saf',html:'<p>Direnç <b>18,2 MΩ·cm</b>’ye ulaştı: borularda bekleyen su atıldı, gelen su artık ultra saf.</p><p>Bekleyen su havadan CO₂ ve borudan iyon alır; bu suyla hazırlanan çözeltiler kirli olur.</p>'},
 {bolum:'İlk su',ask:'Siyah tuşa <b>yeniden tıklayın</b>: akış durur.',oto:1,halka:H('trig',0,40),izin:['trig'],ok:function(s){return !s.flowing}},
 {bolum:'Çalkalama',ask:'<b>Cam şişeye</b> tıklayın ve açılan kutudan <b>Kapağı aç</b>’ı seçin.',oto:1,halka:pop('#pp1',H('bottle',0,70)),izin:['bottle'],ok:function(s){return !s.bot.cap}},
 {bolum:'Çalkalama',ask:'Şişeye yeniden tıklayın ve <b>Tabancayı şişeye götür</b>’ü seçin.',oto:1,halka:pop('#pp2',H('bottle',0,70)),izin:['bottle'],ok:function(s){return s.hand==='bottle'}},
 {bolum:'Çalkalama',ask:'Siyah tuşa tıklayın, şişeye <b>30–50 mL</b> su alın, sonra yeniden tıklayıp durdurun.',halka:H('trig',0,40),izin:['trig'],canli:sise,ok:function(s){return s.bot.v>=15&&!s.flowing}},
 {bolum:'Çalkalama',ask:'Şişeye tıklayın ve <b>Çalkala ve lavaboya dök</b>’ü seçin.',halka:pop('#pp3',H('bottle',0,70)),izin:['bottle'],ok:function(s){return s.bot.rinse>=1},
  b:'Şişe çalkalandı (1/3)',html:'<p>Şişenin iç yüzeyinde toz, eski çözelti ya da deterjan kalıntısı olabilir. Aynı ultra saf suyla <b>3 kez</b> çalkalanırsa şişe bu suya “şartlanır”.</p><p>Çalkalama suyu lavaboya dökülür.</p>'},
 {bolum:'Çalkalama',ask:'Çalkalamayı <b>2 kez daha</b> yapın: şişe → <b>Kapağı aç</b>, siyah tuşla biraz su al ve durdur, şişe → <b>Çalkala ve lavaboya dök</b>.',
  halka:function(s){return s.bot.cap?pop('#pp1',H('bottle',0,70))():(s.bot.v<15||s.flowing)?H('trig',0,40):pop('#pp3',H('bottle',0,70))()},izin:['bottle','trig'],canli:function(s){return 'Çalkalama '+Math.min(3,s.bot.rinse)+' / 3 · '+sise(s)},ok:function(s){return s.bot.rinse>=3},
  hata:function(){var s=S();return s.flowing&&s.bot.cap?'Şişenin kapağı kapalı: su tezgâha akıyor! Siyah tuşla durdurun, önce kapağı açın.':''},
  b:'Şişe şartlandı',html:'<p>Şişe 3 kez çalkalandı. Artık doldurulabilir.</p>'},
 {bolum:'Doldurma',ask:'Şişeye tıklayın ve <b>Kapağı aç</b>’ı seçin.',oto:1,halka:pop('#pp1',H('bottle',0,70)),izin:['bottle'],ok:function(s){return !s.bot.cap}},
 {bolum:'Doldurma',ask:'Tabancadaki <b>kolba simgesine</b> tıklayın. Menüde <b>500 mL</b> seçili; <b>▶ Başlat</b>’a basın.',halka:pop('#np3',H('btn',0,40)),izin:['btn','nav'],ok:function(s){return !!s.ev.volStart},
  hata:function(){var s=S();return s.volSet!==500?'Menüde '+s.volSet+' mL seçili; <b>500</b>’ü seçin.':''},
  b:'Otomatik dağıtım',html:'<p>Cihaz 500 mL’yi ölçerek verir ve kendiliğinden durur. Bu sırada şişenin başında kalınır.</p>'},
 {bolum:'Doldurma',ask:'Cihaz 500 mL verince kendiliğinden durur. Bekleyin…',bekle:1,izin:[],canli:sise,ok:function(s){return !s.volMode&&s.bot.v>=480},
  b:'Şişe doldu',html:'<p>Şişede 500 mL ultra saf su var. Ultra saf su havayla temas ettikçe CO₂ ve toz alır; kapak hemen kapatılır.</p>'},
 {bolum:'Bitirme',ask:'Şişeye tıklayın ve <b>Kapağı kapat</b>’ı seçin.',oto:1,halka:pop('#pp1',H('bottle',0,70)),izin:['bottle'],ok:function(s){return s.bot.cap}},
 {bolum:'Bitirme',ask:'<b>Tabancaya</b> tıklayın: yerine (yuvasına) döner.',oto:1,halka:H('part:hand',0,60),izin:EL,ok:function(s){return s.hand==='dock'}},
 {bolum:'Bitirme',ask:'<b>Hijyen kapağına</b> tıklayın: filtrenin ucuna takılır.',halka:H('part:hyg',0,40),izin:['part:hyg'],ok:function(s){return !!s.res},
  b:'Ultra saf su hazır',html:'<p>Sol üstteki kartta sonucu görüyorsunuz.</p><p>Şişe etiketlenir (tarih, paraf). Ultra saf su uzun süre bekletilmez; aynı gün kullanılır.</p><p>Sırayı aklınızda tutun:</p><ul><li>Hijyen kapağını çıkar.</li><li>İlk suyu lavaboya at: direnç <b>18,2</b> olana kadar.</li><li>Şişeyi <b>3 kez</b> çalkala.</li><li>Hacmi kolba menüsünden ver.</li><li>Şişeyi kapat, tabancayı yerine koy, hijyen kapağını <b>tak</b>.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Şişeye su almadan önce ekranda ne görülmelidir?',['Direnç 18,2 MΩ·cm','Sıcaklık 40 °C','Hacim 0 mL'],0,'Direnç 18,2’nin altındaysa su ultra saf değildir.'],
 ['Şişe neden 3 kez çalkalanır?',['Soğusun diye','Şişe aynı suyla şartlansın, kalıntı kalmasın diye','Su hızlı aksın diye'],1,'Çalkalama suyu lavaboya dökülür.'],
 ['İş bitince en son ne yapılır?',['Hijyen kapağı takılır','Cihaz fişten çekilir','Kartuş kapağı açılır'],0,'Filtre ucu açıkta kalmamalıdır.']],
 bitti:function(){S().done.man=1}},
susiz:{ad:'Kartuş sızıntısı',ozet:'Sızıntı alarmı: tarafı bul, kartuşu yerine bastır, kapağı kapat, tezgâhı kurula.',baslik:'ULTRA SAF SU · SIZINTI',mod:'use',gorev:'leak',
 adim:[
 {bolum:'Giriş',b:'Ne oldu?',html:'<p>Cihazın yanından tezgâha <b>su sızıyor</b>. Ekranda sızıntı alarmı var ve cihaz dağıtımı <b>kilitledi</b>.</p><p>En sık neden: kartuş değiştirildikten sonra yuvasına tam oturmamıştır; conta sızdırır.</p><p>Tezgâhtaki suyun hangi taraftan geldiğine bakın.</p>'},
 {bolum:'Sızıntı',ask:'Suyun geldiği taraftaki <b>kartuş kapağına</b> tıklayarak açın.',halka:function(s){return H('door:'+s.leak.side,0,60)},izin:['door:L','door:R'],ok:function(s){return !!s.door[s.leak.side]},
  hata:function(){var s=S(),o=s.leak.side==='L'?'R':'L';return s.door[o]?'Bu taraftaki kartuş yerinde. Sızıntı <b>diğer taraftan</b> geliyor.':''},
  b:'Kartuş yuvasından çıkmış',html:'<p>Kartuş yuvasına tam oturmamış; alt taraftaki conta sızdırıyor.</p>'},
 {bolum:'Sızıntı',ask:'Yuvasından çıkmış <b>kartuşa</b> tıklayarak yerine bastırın.',halka:function(s){return H('cart:'+s.leak.side,0,60)},izin:['cart:L','cart:R'],ok:function(s){return s.leak.seated},
  b:'Klik!',html:'<p>Kartuş yuvasına oturdu; sızıntı durdu, alarm söndü.</p><p>Kartuş değiştirildikten sonra her zaman <b>klik</b> sesi gelene kadar bastırılır.</p>'},
 {bolum:'Toparlama',ask:'Kartuş kapağına tıklayarak <b>kapatın</b>.',oto:1,halka:function(s){return H('door:'+s.leak.side,0,60)},izin:['door:L','door:R'],ok:function(s){return !s.door.L&&!s.door.R}},
 {bolum:'Toparlama',ask:'Tezgâhtaki <b>suya</b> tıklayın: kâğıt havluyla kurulayın.',halka:H('leakP',0,70),izin:['leakP'],ok:function(s){return !!s.res},
  b:'Sızıntı giderildi',html:'<p>Kartuş yerine oturduktan sonra cihaz birkaç dakika çalıştırılır, ilk su lavaboya atılır ve direncin yeniden <b>18,2 MΩ·cm</b>’ye çıktığı görülür.</p><p>Sızıntı sürerse conta ya da kartuş değiştirilir.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Sızıntı alarmında cihaz ne yapar?',['Dağıtımı kilitler','Daha hızlı çalışır','Hiçbir şey'],0,'Sızıntı giderilmeden su verilmez.'],
 ['Kartuş sızdırıyorsa en sık neden nedir?',['Su çok soğuk','Kartuş yuvasına tam oturmamış','Ekran bozuk'],1,'Kartuş klik sesi gelene kadar bastırılır.'],
 ['Sızıntı giderildikten sonra ne kontrol edilir?',['Direncin yeniden 18,2 MΩ·cm’ye çıktığı','Şişenin rengi','Hortumun uzunluğu'],0,'Önce ilk su lavaboya atılır.']],
 bitti:function(){S().done.leak=1}}
};
return {sayfa:'su_pilot.html',hazir:'__su',sonucKarti:true,ad:'ULTRA SAF SU CİHAZI',model:'ELGA PURELAB flex',adTam:'Ultra saf su cihazının',
 acl:'Cihazı üç kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 3–6 dakika sürer.',
 GM:{parts:'sutani',man:'sudol',leak:'susiz'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['sutani','sudol','susiz'],
 senkron:function(s,o){if(o.sutani&&o.sutani.bitti)s.done.parts=1;if(o.sudol&&o.sudol.bitti)s.done.man=1;if(o.susiz&&o.susiz.bitti)s.done.leak=1},
 /* serbest kullanım sessiz sınavdır: iş seçilir, her şişe kaydedilir, ✅ İşi bitirdim ile rapor */
 serbest:{yerlesim:'kontrol',sessiz:true,kur:function(){if(window.serbestKur)window.serbestKur()},
  numune:[['man','500 mL şişeye ultra saf su'],['vol','1000 mL mobil faz suyu']],
  numuneSec:function(id){return window.serbestIs?window.serbestIs(id):''},
  ek:'<button class="bt sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()}},
  ses:function(s){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0,is=window.serbestRapor&&window.serbestRapor.is();
   return '<b>İş:</b> '+(is||'—')+'. İşi <b>🧪 Numune seç</b> ile değiştirebilirsin.<br>'+(n?'<b>'+n+' şişe</b> kaydedildi. Bitirince <b>✅ İşi bitirdim</b>; raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Uyarı yok, kendi bildiğin gibi çalış. Bitirince <b>✅ İşi bitirdim</b>’e bas.')}}};
}

/* ---------- katı faz ekstraksiyonu (SPE · CEREX 48) ---------- */
function spe(){
var AD={'Oasis HLB 3 cc kartuş kutusu: tıkla, bir kartuş al':'box','Kolon rafı: elindeki kartuşu bir deliğe yerleştir':'rack','48 pozisyonlu kolon rafı':'rack','Raf ön yüzü: tıkla, rafı öne çek / geri it':'rack',
 'Atık rafı ve beyaz atık teknesi':'waste','Atık sıvı':'waste','Toplama rafı (12 × 75 mm tüpler)':'coll','Toplama tüpü':'coll','Toplanan eluat':'coll',
 'Basınç kafası: indirmek için iki anahtara aynı anda bas':'platen','Silikon conta (kartuş üstlerine oturur)':'platen','Sıkıştırma bloğu':'platen','Kelebek civata':'platen','Gaz hortumu bağlantısı':'platen',
 'Sol baskı anahtarı: sağ anahtarla birlikte bas':'two','Sağ baskı anahtarı: sol anahtarla birlikte bas':'two','Mod seçici: sol ADJ · orta OFF · sağ MAX':'mode',
 'Ayarlanabilir akış manometresi (0–15 psi)':'adj','Ayarlanabilir akış regülatörü: tıkla ve + / − ile ayarla':'adj','Maksimum akış manometresi (0–60 psi)':'max','Maksimum akış regülatörü: tıkla ve + / − ile ayarla':'max',
 'Akış ölçer (rotametre)':'rm','Rotametre iğneli vanası':'rm','Kılavuz kolon':'post','Kılavuz burcu':'post','Mavi gaz hortumu':'gas','Arka gaz bağlantısı (hortum)':'gas','Arka gaz girişi (azot hattı)':'gas',
 'Bekleme standı: biten kartuşu buraya koy':'stand','Peçete kutusu: tıkla, peçete al':'tissue','Çöp kutusu: kullanılmış kartuşu ya da ıslak peçeteyi at':'bin','Ön kontrol paneli':'panel','Paslanmaz çelik gövde':'body'};
['MeOH','Su','Su:MeOH 4:1','Elüsyon MeOH'].forEach(function(t){AD[t+' şişesi: pipetle 3 mL çekmek için tıkla']='erlen'});
AD['Uç kutusu (5 mL pipet uçları): tıkla, pipete yeni uç tak']='tipbox';AD['Otomatik pipet (P5000, 3 mL): tıkla, pipeti al ya da standa koy']='pip';AD['Uç atık kutusu: kullanılmış ucu at']='tipwaste';
for(var j=1;j<=5;j++){AD['N'+j+' numune tüpü: tıkla, pipetle al']='tube';AD['Y'+j+': N'+j+' için yedek numune, tıkla, pipetle al']='tube'}
var ADI={disp:'şişe başı dispenser',pip:'otomatik pipet',tipbox:'uç kutusu',tipwaste:'uç atık kutusu',box:'kartuş kutusu',rack:'kolon rafı',waste:'atık rafı ve teknesi',coll:'toplama rafı',platen:'basınç kafası',two:'baskı anahtarı',mode:'mod seçici',adj:'ADJ (ayarlanabilir akış) regülatörü ve manometresi',max:'MAX (maksimum akış) regülatörü ve manometresi',rm:'rotametre (akış ölçer)',post:'kılavuz kolon',gas:'azot hattı',stand:'bekleme standı',erlen:'çözelti erleni',tube:'numune tüpü',tissue:'peçete kutusu',bin:'çöp kutusu',panel:'ön panel',body:'cihaz gövdesi'};
function H(n,r){return [n,0,r||46]}
var DG=['#dersP [data-dg="0"]',0,0],ODAK_SON=null;
function E(){return window.carts||[]}
function vol(c){return window.cartVol(c)}
function f1(v){return v.toFixed(1).replace('.',',')}
function rafta(){return E().filter(function(c){return c.k<2&&c.where==='rack'})}
function akis(s){var r=rafta();return 'Basınç '+f1(s.p)+' psi · '+(r.length?r.map(function(c){return 'K'+(c.k+1)+' '+f1(vol(c))+' mL, '+f1(c.flow)+' mL/dk'}).join(' · '):'rafta kartuş yok')}
var KAFA=['✋✋ İki anahtara birlikte bas',function(){window.ikiAnahtar()}];
/* öğrencinin son protokol sapması derste hemen gösterilir */
/* ciddi hata (yanlış numune) yalnız maskotta, kırmızı yazılır; panelde ikinci kez gösterilmez */
function sapma(){var s=S(),x=s.log[0];return x&&!x.info&&!x.ciddi&&s.time-x.t<150?'⚠ '+x.msg:''}
/* koç adımları: sıradaki işi maskot söyler (ruh/canli), panelde yalnız ilerleme görünür */
function yukDurum(){return E().filter(function(c){return c.k<2}).map(function(c){return 'K'+(c.k+1)+' ← N'+(c.k+1)+': '+f1(Math.min(10,c.yuk))+' / 10 mL yüklendi · kartuşta '+f1(vol(c))+' mL'}).join('\n')+'\nBasınç '+f1(S().p)+' psi'}
function koc(t,ask,b,kaynak,html){return {bolum:{0:'Şartlandırma',1:'Şartlandırma',2:'Yükleme',3:'Yıkama',4:'Yıkama',6:'Elüsyon'}[t],ask:ask,dugme:KAFA,kocT:t,
 izin:kaynak.concat(['cart','stand','twoL','twoR','mode','knob','pull','pipstand','tipbox','tipwaste']),canli:function(s){return t===2?yukDurum():akis(s)},halka:function(){return window.speKoc(t).h},
 ok:function(){return !!window.speKoc(t).bitti},hata:sapma,b:b,html:html}}
var DERS={
spetani:{ad:'Cihazı tanıma',ozet:'SPE nedir; kartuş, kolon rafı, atık ve toplama rafı, basınç kafası, anahtarlar, mod seçici, ADJ / MAX, rotametre.',baslik:'SPE · TANIMA',mod:'parts',gorev:'parts',
 adim:[
 {bolum:'Giriş',b:'Katı faz ekstraksiyonu (SPE) nedir?',
  html:'<p>Bir numunede aradığımız maddeler (<b>analitler</b>) çoğu zaman çok azdır ve başka pek çok maddeyle karışıktır; bu hâliyle cihaza verilemez.</p><p><b>SPE</b> bu maddeleri numuneden ayırır, temizler ve derişik hâle getirir:</p><ul><li>Numune, içi dolgu maddesiyle (<b>sorbent</b>) dolu küçük bir <b>kartuştan</b> geçirilir.</li><li>Aradığımız maddeler sorbente tutunur, geri kalanı akıp gider.</li><li>Sonra az miktar çözücüyle tutunan maddeler geri alınır.</li></ul><p><b>CEREX 48</b> sıvıları kartuşlardan azotla iterek geçirir; aynı anda 48 kartuş çalışabilir.</p><p>Sahneyi sürükleyerek döndürebilir, tekerlekle yakınlaştırabilirsiniz.'},
 {bolum:'Giriş',b:'SPE adım adım: kartuşun içi',html:'<p>Şimdi kartuşun içine bakalım. Açılan pencerede beş adımı tek tek ya da baştan sona oynatabilirsiniz.</p><ul><li>Her adımda farklı çözücü ve numune seçip sonucu görün.</li><li>Yanlış seçimleri de deneyin: analitlerin nasıl kaybolduğunu görün. Hatalı adımdan sonra ilerlenmez.</li><li>İleri seviye: <b>Oasis MCX</b> kartuşunda aynı işlemin nasıl farklı sonuç verdiğini karşılaştırın.</li></ul><button class="p" style="width:100%" onclick="window.speAnim&&window.speAnim()">▶ Kartuşun içini aç</button><p style="font-size:13.5px;color:#9BB0B6">Canlandırmayı istediğiniz an üst çubuktaki <b>🔬 Kartuşun içi</b> düğmesiyle yeniden açabilirsiniz.</p>'},
 {bolum:'Kartuş',ask:'<b>Kartuş kutusuna</b> tıklayın.',parca:['box'],halka:H('box',60),
  b:'Oasis HLB 3 cc kartuş',ne:'İçinde 60 mg polimer sorbent bulunan 3 mL’lik plastik kartuştur. Sorbent hem suyu seven hem yağı seven gruplar taşır (HLB: hidrofilik-lipofilik denge).',neden:'Farklı yapıdaki pek çok maddeyi aynı anda tutabilir.',yanlis:'Kartuşun alt ucuna elle dokunulmaz. Kullanılmış kartuş yeniden kullanılmaz.'},
 {bolum:'Raflar',ask:'Kartuşların takıldığı <b>kolon rafına</b> tıklayın.',parca:['rack'],halka:H('rack',70),
  b:'Kolon rafı',ne:'48 delikli rafdır; kartuşlar bu deliklere takılır.',neden:'Kartuşları basınç kafasının tam altında, düz ve sabit tutar.',yanlis:'Kartuşlar sırayla ve numune numarasıyla eşleşecek şekilde takılır (K1 ← N1). Karışırsa sonuç başka numuneye yazılır.'},
 {bolum:'Raflar',ask:'Kolon rafının altındaki <b>atık rafına</b> (beyaz tekne) tıklayın.',parca:['waste'],halka:H('waste',60),
  b:'Atık rafı ve teknesi',ne:'Kartuşlardan süzülen sıvıların toplandığı beyaz teknedir.',neden:'Şartlandırma, yükleme ve yıkama sıvıları atıktır; buraya akar.',yanlis:'Elüsyondan önce atık rafı <b>toplama rafıyla</b> değiştirilir; yoksa analitler atığa gider.'},
 {bolum:'Raflar',ask:'Yanda bekleyen <b>toplama rafına</b> tıklayın.',parca:['coll'],halka:H('coll',70),
  b:'Toplama rafı',ne:'Her kartuşun altına bir cam tüp (12 × 75 mm) getiren raftır.',neden:'Elüsyonda analitleri taşıyan çözücü (<b>eluat</b>) bu tüplerde toplanır.',yanlis:'Toplama rafına geçmeden önce basınç kafası kaldırılır.'},
 {bolum:'Basınç',ask:'Üstteki siyah <b>basınç kafasına</b> tıklayın.',parca:['platen','post'],halka:H('platen',70),
  b:'Basınç kafası',ne:'Kılavuz kolonlar üzerinde inip kalkan kafadır. Altındaki silikon conta her kartuşun ağzına oturur.',neden:'Azot her kartuşa ayrı ayrı verilir; sıvı kartuştan aşağı itilir.',yanlis:'Kartuş takarken ya da çözelti eklerken kafa yukarıda olmalıdır.'},
 {bolum:'Basınç',ask:'Ön paneldeki <b>baskı anahtarlarından</b> birine tıklayın.',parca:['two'],halka:[H('two:L',40),H('two:R',40)],
  b:'İki baskı anahtarı',ne:'Panelin iki yanındaki anahtarlardır. Kafa, ikisine <b>birlikte</b> basınca iner ya da kalkar.',neden:'İki el de anahtardayken kafa hareket eder: el kafanın altında kalıp sıkışmaz.',yanlis:'Raf öne çekiliyken kafa indirilmez.'},
 {bolum:'Basınç',ask:'Panelin altındaki <b>mod seçiciye</b> tıklayın.',parca:['mode'],halka:H('mode',40),
  b:'Mod seçici',ne:'Üç konumlu koldur: solda <b>ADJ</b>, ortada <b>OFF</b>, sağda <b>MAX</b>.',neden:'ADJ ile sıvılar ayarlı düşük basınçla geçirilir; MAX ile kartuşlar yüksek basınçla kurutulur. OFF gazı keser.',yanlis:'Kartuşlar boşalınca gaz hemen OFF’a alınır.'},
 {bolum:'Basınç',ask:'Soldaki <b>ADJ manometresine</b> ya da altındaki düğmeye tıklayın.',parca:['adj'],halka:H('gauge:adj',44),
  b:'ADJ: ayarlanabilir akış',ne:'0–15 psi arası düşük basınç verir. Düğmesiyle ayarlanır, manometresi basıncı gösterir.',neden:'Sıvıların kartuştan damla damla (yaklaşık 1–2 mL/dk) geçmesi için kullanılır.',yanlis:'Basınç yavaş yavaş artırılır. Hızlı akış analitlerin sorbente tutunmasına zaman bırakmaz.'},
 {bolum:'Basınç',ask:'Sağdaki <b>MAX manometresine</b> ya da altındaki düğmeye tıklayın.',parca:['max'],halka:H('gauge:max',44),
  b:'MAX: maksimum akış',ne:'0–60 psi arası yüksek basınç verir.',neden:'Yıkamadan sonra kartuşları azotla <b>kurutmak</b> için kullanılır (20 psi, 15 dk).',yanlis:'Sıvı geçirirken MAX kullanılmaz: akış çok hızlanır.'},
 {bolum:'Basınç',ask:'Paneldeki cam tüplü <b>rotametreye</b> (akış ölçer) tıklayın.',parca:['rm'],halka:H('rm',50),
  b:'Rotametre',ne:'İçindeki bilye gaz akışıyla yükselir; L/dk okunur.',neden:'Gazın gerçekten aktığını gösterir. Kartuşlar boşaldıkça akış artar.',yanlis:'Kafa kapalıyken bilye çok yükseliyorsa gaz boşalan kartuşlardan kaçıyordur.'},
 {bolum:'Tezgâh',ask:'Arkadaki <b>çözelti şişelerinden</b> birine tıklayın.',parca:['erlen'],halka:H('src:water',44),
  b:'Çözelti şişeleri',html:'<p>Çözelti şişeleri: <b>MeOH</b> (şartlandırma), <b>su</b> (şartlandırma ve yıkama), <b>su:MeOH 4:1</b> (yıkama), <b>elüsyon MeOH</b>.</p><p>Çözeltiler de numuneler gibi <b>otomatik pipetle</b> (P5000) alınır: şişeye tıklayınca pipet <b>3 mL</b> çeker, kartuşa tıklayınca kartuşta ne kadar yer varsa o kadarını verir. Artan, kendi şişesine geri bırakılır.</p><ul><li>Aynı çözeltide aynı uç kullanılabilir.</li><li>Başka çözeltiye geçerken uç atılır, <b>yeni uç</b> takılır: şişeler birbirini kirletmez.</li></ul>'},
 {bolum:'Tezgâh',ask:'Numune rafının arkasındaki <b>otomatik pipete</b> tıklayın.',parca:['pip','tipbox','tipwaste'],halka:H('pipstand',50),
  b:'Otomatik pipet ve uçlar',html:'<p>Çözeltiler ve numuneler (<b>N1–N5</b>, 10’ar mL) <b>otomatik pipetle</b> (P5000, 3 mL’ye ayarlı) alınır. Uç takılıyken pipetin ucunda <b>mavi tonlu uç</b> görünür; uç yokken gri metal burun görünür. Uçtaki sıvının rengi ve yanındaki yazı ne çektiğinizi gösterir.</p><ul><li>Pipete uç kutusundan <b>yeni uç</b> takılır.</li><li>Aynı numunenin sonraki porsiyonları aynı uçla alınabilir.</li><li>Numune değişince uç <b>mutlaka</b> uç atık kutusuna atılır ve yeni uç takılır.</li></ul><p>Bir numunenin ucuyla başka numunenin tüpüne girilirse <b>çapraz kontaminasyon</b> olur: sonuç yanlış kişiye ait bir maddeyi gösterebilir.</p>'},
 {bolum:'Tezgâh',ask:'<b>Bekleme standına</b> tıklayın.',parca:['stand'],halka:H('stand',60),
  b:'Bekleme standı',ne:'Kartuş kutusunun yanındaki küçük standdır; adımını erken bitiren kartuşlar buraya konur.',neden:'Biten kartuş rafta kalırsa diğerleri akarken basınç altında boş kalır ve sorbent kurur. Kafa kaldırılıp biten kartuş standa alınır, hepsi bitince rafa geri takılır.',yanlis:'Şartlandırmadan yükleme sonuna kadar sorbent kurutulmaz.'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['SPE’de adımların doğru sırası hangisidir?',['Yükleme → şartlandırma → elüsyon → yıkama','Şartlandırma → yükleme → yıkama → kurutma → elüsyon','Elüsyon → yükleme → kurutma'],1,'Önce sorbent hazırlanır, sonra numune yüklenir, kirlilikler yıkanır, kurutulur ve analitler alınır.'],
 ['Kafa neden iki anahtara birlikte basınca iner?',['Daha hızlı insin diye','İki el de anahtardayken el kafanın altında sıkışmasın diye','Gaz tasarrufu için'],1,'Bu bir iş güvenliği önlemidir.'],
 ['Kartuşları kurutmak için hangi mod kullanılır?',['ADJ, 5 psi','OFF','MAX, 20 psi'],2,'ADJ en fazla 15 psi verir; kurutma için MAX ile 20 psi gerekir.']],
 bitti:function(){S().done.parts=1}},
spesart:{ad:'Kartuş takma ve şartlandırma',ozet:'İki kartuşu rafa tak; 3 mL MeOH ve 3 mL su ile şartlandır; kafa, ADJ basıncı, mod seçici.',baslik:'SPE · ŞARTLANDIRMA',mod:'use',gorev:'bos',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>İki Oasis HLB kartuşunu rafa takıp <b>şartlandıracaksınız</b>: önce 3 mL metanol (MeOH), sonra 3 mL su.</p><p>Kuru sorbent sudaki analitleri iyi tutamaz. Metanol sorbenti ıslatıp gözeneklerini açar; su da metanolü uzaklaştırıp sorbenti sulu numuneye hazırlar.</p>'},
 {bolum:'Kartuş',ask:'Kolon rafının <b>ön yüzüne</b> tıklayın: raf öne gelir.',halka:H('pull',50),izin:['pull'],ok:function(s){return s.pulled&&s.pullT>=.999},
  b:'Raf öne çekildi',html:'<p>Kartuş takarken ve kartuşlara çözelti eklerken raf <b>öne çekilir</b>; kafanın altında çalışılmaz.</p><p>Basınç vermeden önce raf yeniden kafanın altına itilir.</p><p><b>İpucu:</b> Elinizde kartuş varken rafın <b>ön sırasındaki</b> boş deliklerde yeşil halkalar belirir. Kartuşlar yalnız ön sıraya takılır; hangi halkaya tıklarsanız kartuş o deliğe oturur.</p>'},
 {bolum:'Kartuş',ask:'<b>Kartuş kutusuna</b> tıklayın: bir kartuş alın. Kartuşlar aldığınız sırayla K1, K2 diye numaralanır.',oto:1,halka:H('box',60),izin:['box'],ok:function(s){return s.hand&&s.hand.type==='cart'}},
 {bolum:'Kartuş',ask:'Kartuş elinizde: rafın <b>ön sırasındaki</b> boş deliklerde <b>yeşil halkalar</b> belirdi. Fareyi bir halkanın üstüne getirin (halka parlar, imleç parmağa döner) ve <b>sarı halkanın gösterdiği</b> yeşil halkaya tıklayın: kartuş o deliğe oturur. Sol üstteki <b>Rafa yerleştir</b> de olur.',oto:1,halka:function(s){return s.hand&&s.hand.type==='cart'?[H('hole:2',36),['#btnHPlace',0,0]]:H('box',60)},izin:['rackTop','box'],ok:function(){return rafta().length>=1}},
 {bolum:'Kartuş',ask:'İkinci kartuşu da alın (kutuya tıklayın) ve yanındaki <b>yeşil halkaya</b> tıklayarak takın.',oto:1,halka:function(s){return s.hand&&s.hand.type==='cart'?[H('hole:4',36),['#btnHPlace',0,0]]:H('box',60)},izin:['box','rackTop'],ok:function(){return rafta().length>=2}},
 {bolum:'MeOH',ask:'Pipet standındaki <b>otomatik pipeti</b> (P5000) alın.',oto:1,halka:H('pipstand',50),izin:['pipstand'],ok:function(s){return s.hand&&s.hand.type==='pip'}},
 {bolum:'MeOH',ask:'<b>Uç kutusuna</b> tıklayın: pipete yeni uç takın. Pipetin ucunda mavi tonlu uç belirir.',oto:1,halka:H('tipbox',50),izin:['tipbox'],ok:function(s){return s.hand&&s.hand.type==='pip'&&!!s.hand.uc}},
 {bolum:'MeOH',ask:'<b>MeOH şişesine</b> tıklayın: pipet 3 mL MeOH çeker.',halka:H('src:meoh',44),izin:['src:meoh'],ok:function(s){return s.hand&&s.hand.type==='pip'&&s.hand.vol>0&&s.hand.src&&s.hand.src.id==='meoh'},
  b:'Pipette 3 mL MeOH',html:'<p>Uçtaki mor sıvı metanoldür; pipetin yanındaki yazı ne kadar çektiğinizi gösterir.</p><p>Kartuşa tıklayınca pipet, kartuşta ne kadar yer varsa o kadarını verir; artan şişesine geri bırakılır.</p><p>Aynı çözeltide aynı uç kullanılabilir. Başka çözeltiye geçerken uç atılır, <b>yeni uç</b> takılır.</p>'},
 {bolum:'MeOH',ask:'<b>K1</b> kartuşuna tıklayın: 3 mL MeOH verilir.',oto:1,halka:H('cart:0',40),izin:['cart:0'],ok:function(){return E()[0].added>=2.98||E()[0].step>0}},
 {bolum:'MeOH',ask:'Pipet boşaldı: <b>MeOH şişesinden</b> yeniden çekin (aynı uçla), sonra <b>K2</b> kartuşuna verin.',halka:function(s){return s.hand&&s.hand.type==='pip'&&s.hand.vol>0?H('cart:1',40):H('src:meoh',44)},izin:['src:meoh','cart:1'],ok:function(){return E()[1].added>=2.98||E()[1].step>0},hata:sapma,
  b:'İki kartuşta da metanol var',html:'<p>Kartuş en fazla 3 mL alır. Şimdi metanolü basınçla kartuşlardan geçireceksiniz.</p>'},
 {bolum:'MeOH',ask:'Elleri boşaltın: ucu <b>uç atık kutusuna</b> atın, pipeti <b>standına</b> koyun.',oto:1,halka:function(s){return s.hand&&s.hand.type==='pip'&&s.hand.uc?H('tipwaste',50):H('pipstand',50)},izin:['tipwaste','pipstand'],ok:function(s){return !s.hand}},
 {bolum:'Basınç',ask:'Rafın <b>ön yüzüne</b> yeniden tıklayın: raf kafanın altına geri gider.',oto:1,halka:H('pull',50),izin:['pull'],ok:function(s){return !s.pulled&&s.pullT<=.001&&!s.busy}},
 {bolum:'Basınç',ask:'İki baskı anahtarına <b>birlikte</b> basın: basınç kafası iner. Panelde ✋✋ düğmesini kullanın (klavyede A ile L’ye birlikte de basabilirsiniz).',dugme:KAFA,halka:[DG,H('two:L',36),H('two:R',36)],izin:['twoL','twoR'],ok:function(s){return s.headDown&&s.headT>=.999},
  b:'Kafa indi',ne:'Kafanın altındaki conta her kartuşun ağzına oturdu.',neden:'Azot her kartuşa ayrı verilir; her kartuş kendi hızında akar.',yanlis:'Kafa inmeden önce eller ve pipet kafanın altından çekilir.'},
 {bolum:'Basınç',ask:'<b>ADJ düğmesine</b> tıklayın ve açılan kutuda <b>−</b> ile basıncı <b>5 psi</b> yapın.',halka:function(){var r=document.getElementById('regpop');return r&&!r.hidden?['#regMinus',0,0]:H('knob:adj',44)},izin:['knob:adj'],canli:function(s){return 'ADJ ayarı: '+s.adj+' psi'},ok:function(s){return s.adj>=4&&s.adj<=6},
  b:'Basınç 5 psi',ne:'Sıvıların kartuştan geçiş hızını basınç belirler.',neden:'Hedef damla damla akıştır (yaklaşık 1–2 mL/dk): analitlerin sorbentle temas edip tutunmasına zaman kalır.',yanlis:'Basınç bir anda yükseltilmez. Akmayan kartuş olursa basınç birkaç psi artırılır.'},
 {bolum:'Basınç',ask:'Mod seçicinin <b>sol</b> tarafına (ADJ) tıklayın: gaz açılır.',oto:1,halka:H('mode:adj',36),izin:['mode'],ok:function(s){return s.gm==='adj'},
  hata:function(){return S().gm==='max'?'MAX seçildi: bu yüksek basınçtır. Mod seçicinin ortasına tıklayıp kapatın, sonra sol tarafına (ADJ) tıklayın.':''}},
 {bolum:'Basınç',ask:'Metanol kartuşlardan damla damla geçiyor. Manometre basıncı, rotametre gaz akışını gösteriyor. Kartuşlar <b>boşalana</b> kadar bekleyin…',oto:1,izin:[],canli:akis,ok:function(){var r=rafta();return r.length===2&&r.every(function(c){return vol(c)<.002&&c.step>=1})}},
 {bolum:'Basınç',ask:'Kartuşlar boşaldı: mod seçicinin <b>ortasına</b> tıklayın, gazı kapatın (OFF).',halka:H('mode',40),izin:['mode'],ok:function(s){return s.gm==='off'},hata:sapma,
  b:'Sorbent ıslak kalmalı',html:'<p>Kartuş boşaldıktan sonra gaz açık kalırsa azot sorbentin içinden geçer ve sorbent <b>kurur</b>. Şartlandırmadan yükleme bitene kadar sorbent kurutulmaz; kuruyan sorbent analitleri iyi tutamaz.</p><p>Bu yüzden kartuşlar boşalınca gaz hemen kapatılır. Ders boyunca kartuş boşalmak üzereyken hız kendiliğinden <b>1×</b>’e iner.</p>'},
 koc(1,'Şimdi her kartuşa <b>3 mL su</b> ekleyip aynı yolla geçirin: kafa yukarı → raf öne → pipet + <b>yeni uç</b> → su şişesinden çek → kartuşlara ver → uç atığa, pipet standa → raf geri → kafa aşağı → ADJ → boşalınca OFF. Sıradaki işi sarı halka ve aşağıdaki yazı gösterir.',
  'Şartlandırma tamam',['src:water'],
  '<p>İki kartuş da şartlandırıldı: sorbent ıslak ve sulu numuneye hazır.</p><p>Bir kartuş diğerinden önce biterse, öteki akarken basınç altında boş kalmasın diye <b>bekleme standına</b> alınır; ikisi de bitince rafa geri takılır.</p><p>Sırayı aklınızda tutun:</p><ul><li>Kafa yukarıda, raf öndeyken çözeltiyi pipetle ekle; başka çözeltiye geçerken yeni uç tak.</li><li>Rafı geri it.</li><li>Kafayı indir, ADJ ile damla damla geçir.</li><li>Kartuş boşalınca gazı hemen kapat.</li></ul>'),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Şartlandırmada önce hangi çözelti geçirilir?',['Su','Metanol (MeOH)','Numune'],1,'Metanol sorbenti ıslatır; ardından su metanolü uzaklaştırır.'],
 ['Kartuş boşalınca ne yapılır?',['Gaz hemen kapatılır (OFF)','MAX’a alınır','Beklenir'],0,'Boş kartuştan geçen azot sorbenti kurutur.'],
 ['Sıvılar kartuştan hangi hızda geçirilir?',['Olabildiğince hızlı','Damla damla, yaklaşık 1–2 mL/dk','Hiç basınç verilmeden'],1,'Analitlerin sorbente tutunmasına zaman kalmalıdır.']],
 bitti:function(){S().done.sart=1}},
speyuk:{ad:'Numune yükleme',ozet:'10 mL numuneyi kendi kartuşuna yükle (N1 → K1, N2 → K2); tıkanan kartuşta basıncı artır, erken biteni standa al.',baslik:'SPE · YÜKLEME',mod:'use',gorev:'sart',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>İki kartuş rafta ve <b>şartlandırılmış</b>: sorbent ıslak.</p><p>Her tüpte <b>10 mL</b> numune var. Kartuş 3 mL aldığı için numune parça parça yüklenir: <b>3 + 3 + 3 + 1 mL</b>. Her parça geçince sıradaki eklenir.</p><p><b>N1 → K1</b>, <b>N2 → K2</b>. Numune başka kartuşa giderse sonuç başka numuneye yazılır.</p><p>N2 bulanık: içindeki partiküller kartuşu yavaş yavaş tıkayabilir. ADJ basıncı 5 psi’ye ayarlı.</p><p>Numuneler <b>otomatik pipetle</b> (P5000, 3 mL’ye ayarlı) alınır. <b>Her numuneye yeni uç</b> takılır: aynı uçla başka numunenin tüpüne girilirse <b>çapraz kontaminasyon</b> olur.</p>'},
 {bolum:'Yükleme',ask:'Kolon rafının <b>ön yüzüne</b> tıklayın: raf öne gelir, kartuşlara numune eklenebilir.',oto:1,halka:H('pull',50),izin:['pull'],ok:function(s){return s.pulled&&s.pullT>=.999}},
 {bolum:'Yükleme',ask:'Pipet standındaki <b>otomatik pipeti</b> (P5000) alın.',oto:1,halka:H('pipstand',50),izin:['pipstand'],ok:function(s){return s.hand&&s.hand.type==='pip'}},
 {bolum:'Yükleme',ask:'<b>Uç kutusuna</b> tıklayın: pipete yeni uç takın.',oto:1,halka:H('tipbox',50),izin:['tipbox'],ok:function(s){return s.hand&&s.hand.type==='pip'&&!!s.hand.uc}},
 {bolum:'Yükleme',ask:'<b>N1</b> numune tüpüne tıklayın: pipetle 3 mL çekin. Bu numune yalnız <b>K1</b>’e gider.',oto:1,halka:H('src:n1',50),izin:['src:n1'],ok:function(s){return s.hand&&s.hand.type==='pip'&&s.hand.vol>0&&s.hand.src&&s.hand.src.id==='n1'}},
 {bolum:'Yükleme',ask:'<b>K1</b> kartuşuna tıklayın: numuneyi ekleyin.',oto:1,halka:H('cart:0',40),izin:['cart:0'],ok:function(){return E()[0].yuk>0}},
 koc(2,'Kalan numuneyi yükleyin: K1’e <b>N1</b>’den, K2’ye <b>N2</b>’den toplam <b>10’ar mL</b>. Kartuşun tamamen boşalmasını beklemeniz gerekmez: <b>yer açıldıkça</b> gazı kapatıp ekleyebilirsiniz. Sıradaki işi <b>Toksi</b> söyler, sarı halka gösterir.',
  'Yükleme tamam',['src:n1','src:n2','src:y1','src:y2'],
  function(){var c=E();return '<p>K1’e '+f1(c[0].yuk)+' mL, K2’ye '+f1(c[1].yuk)+' mL numune yüklendi. Analitler artık sorbente tutunmuş durumda.</p><p>Bulanık numuneler kartuşu tıkar: akış yavaşlar, sonunda durur. O zaman basınç birkaç psi artırılır (ADJ en fazla 15 psi).</p><p>Pipet her zaman kartuşun üstündeyken sıkılır: dökülen numune geri gelmez, sonuç eksik çıkar.</p>'}),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['10 mL numune 3 mL’lik kartuşa nasıl yüklenir?',['Hepsi birden dökülür','3 + 3 + 3 + 1 mL, her parça geçince sıradaki eklenir','Yalnız 3 mL yüklenir'],1,'Kartuş en fazla 3 mL alır.'],
 ['Bir kartuş yüklemede akmıyorsa ne yapılır?',['MAX’a alınır','Basınç birkaç psi yavaşça artırılır','Kartuş atılır'],1,'Partiküller kartuşu tıkar; basınç yavaş yavaş artırılır.'],
 ['N2 numunesi hangi kartuşa yüklenir?',['K1','Hangisi boşsa','K2'],2,'Numune ve kartuş numarası her zaman eşleşir.']],
 bitti:function(){S().done.yuk=1}},
speelu:{ad:'Yıkama, kurutma ve elüsyon',ozet:'3 × 3 mL su ve 3 mL su:MeOH 4:1 ile yıka; MAX 20 psi ile 15 dk kurut; toplama rafına geç; 3 mL MeOH ile elüe et.',baslik:'SPE · ELÜSYON',mod:'use',gorev:'yuk',
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>Numuneler yüklendi; analitler sorbentte. Şimdi:</p><ul><li><b>Yıkama:</b> 3 × 3 mL su (tuzlar ve suda çözünen kirlilikler), sonra 3 mL su:MeOH 4:1 (biraz daha az polar kirlilikler). Analitler sorbentte kalır.</li><li><b>Kurutma:</b> MAX, 20 psi, 15 dk. Sorbentteki su uzaklaşır.</li><li><b>Elüsyon:</b> toplama rafına geçilir, 3 mL MeOH analitleri sorbentten çözüp tüpe taşır.</li></ul><p>ADJ basıncı 5 psi’ye ayarlı.</p>'},
 koc(3,'Kartuşları <b>3 × 3 mL su</b> ile yıkayın: her kartuşa pipetle 3 mL ekleyin, geçirin, üç kez tekrarlayın.','Su yıkaması tamam',['src:water'],
  '<p>Su, sorbentte tutunmayan tuzları ve suda iyi çözünen kirlilikleri yıkadı. Analitler sorbente tutunduğu için suyla gitmez.</p>'),
 koc(4,'Şimdi her kartuşa <b>3 mL su:MeOH 4:1</b> ekleyip geçirin. Başka çözeltiye geçtiğiniz için pipete <b>yeni uç</b> takın.','Yıkama tamam',['src:mix'],
  '<p>Az miktarda metanol içeren karışım, sudan daha güçlü bir yıkamadır: biraz daha az polar kirlilikleri de uzaklaştırır.</p><p>Metanol oranı yükselirse analitler de yıkanıp gider; bu yüzden yıkama çözeltisinin oranı metotta sabittir.</p>'),
 {bolum:'Kurutma',ask:'Kafayı indirin: iki anahtara birlikte basın.',oto:1,dugme:KAFA,halka:DG,izin:['twoL','twoR'],ok:function(s){return s.headDown&&s.headT>=.999}},
 {bolum:'Kurutma',ask:'Kurutma <b>MAX</b> ile yapılır. MAX düğmesi güvenlik için <b>0 psi</b>’de durur: önce <b>MAX düğmesine</b> tıklayıp + ile basıncı <b>20 psi</b> yapın (+ basılı tutulursa hızlı artar), sonra mod seçicinin <b>sağ</b> tarafına (MAX) tıklayın.',halka:function(s){if(s.max<18){var r=document.getElementById('regpop');return r&&!r.hidden?['#regPlus',0,0]:H('knob:max',44)}return H('mode:max',36)},izin:['mode','knob:max'],canli:function(s){return 'MAX ayarı: '+s.max+' psi'},ok:function(s){return s.gm==='max'&&s.max>=18},
  hata:function(){var s=S();return s.gm==='adj'?'ADJ seçildi: ADJ en fazla 15 psi verir, kurutmaya yetmez. Ortasına tıklayıp kapatın, sonra sağ tarafına (MAX) tıklayın.':s.gm==='max'&&s.max<18?'MAX ayarı '+s.max+' psi: düğmeye tıklayıp 20 psi yapın.':''},
  b:'Kurutma başladı',ne:'Azot, boş kartuşların içinden geçerek sorbentteki suyu uzaklaştırır.',neden:'Elüsyon çözücüsü suyla seyrelmez; eluat sonra daha kısa sürede uçurulur.',yanlis:'Kurutma yalnız yıkamadan sonra yapılır. Şartlandırma ile yükleme arasında sorbent kurutulmaz.'},
 {bolum:'Kurutma',ask:'Kurutma 15 dakika sürer. Beklemeyi kısaltmak için hızı <b>60×</b> yapın.',oto:1,dugme:[['⏩ Hızı 60× yap',function(){window.setSpeed(60)}]],halka:DG,izin:[],ok:function(s){return s.speed>=60}},
 {bolum:'Kurutma',ask:'Kartuşlar kurutuluyor. Bekleyin…',oto:1,izin:[],canli:function(s){return 'Basınç '+f1(s.p)+' psi · '+rafta().map(function(c){return 'K'+(c.k+1)+' '+f1(Math.min(15,c.step>5?15:c.dry/60))+' / 15 dk'}).join(' · ')},ok:function(){return rafta().every(function(c){return c.step>=6})}},
 {bolum:'Kurutma',ask:'Kurutma bitti: mod seçicinin <b>ortasına</b> tıklayın (OFF).',halka:H('mode',40),izin:['mode'],ok:function(s){return s.gm==='off'},
  b:'Sorbent kuru',html:'<p>Kartuşlar kurudu. Analitler hâlâ sorbentte.</p>'},
 {bolum:'Elüsyon',ask:'Kafayı kaldırın: iki anahtara birlikte basın.',oto:1,dugme:KAFA,halka:DG,izin:['twoL','twoR'],ok:function(s){return !s.headDown&&s.headT<=.001}},
 {bolum:'Elüsyon',ask:'Kartuşların altına <b>toplama rafını</b> alın.',dugme:[['🔄 Toplama rafına geç',function(){window.setSpeed(10);window.swapRacks()}]],halka:DG,izin:[],ok:function(s){return s.collT>=1&&!s.busy},
  b:'Toplama rafı yerinde',html:'<p>Atık rafı çıktı; her kartuşun altında artık bir <b>cam tüp</b> var.</p><p>Elüsyondan önce bu değişiklik yapılmazsa analitleri taşıyan metanol atık teknesine akar ve numune kaybolur.</p>'},
 {bolum:'Elüsyon',ask:'Elüsyonda akış yavaş olmalı: <b>ADJ düğmesine</b> tıklayıp basıncı <b>3–5 psi</b> arasına indirin.',halka:function(){var r=document.getElementById('regpop');return r&&!r.hidden?['#regMinus',0,0]:H('knob:adj',44)},izin:['knob:adj'],canli:function(s){return 'ADJ ayarı: '+s.adj+' psi'},ok:function(s){return s.adj>=3&&s.adj<=5},
  b:'Yavaş elüsyon',html:'<p>Metanolün sorbentle uzun temas etmesi analitlerin tamamen çözülüp tüpe geçmesini sağlar. Hızlı geçen metanol analitlerin bir kısmını kartuşta bırakır.</p>'},
 koc(6,'Her kartuşa pipetle (yeni uçla) <b>3 mL elüsyon MeOH</b> ekleyip ADJ ile geçirin; eluat tüplere toplanır.','Elüsyon tamam',['src:elu'],
  function(){var c=E();return '<p>Tüplerde eluat: K1 <b>'+f1(c[0].eluate)+' mL</b>, K2 <b>'+f1(c[1].eluate)+' mL</b>. Analitler bu metanolde.</p><p>Eluat sonra azotla uçurulur, az miktar çözücüde yeniden çözülür ve LC-MS/MS’e verilir.</p><p>Derslerin hepsini bitirince bu sırayı <b>Kendini Dene</b> bölümünde bir makale göreviyle kendiniz uygulayacaksınız.</p>'}),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Yıkamada analitler neden kartuştan gitmez?',['Sorbente tutundukları için','Kartuş kapalı olduğu için','Yıkama yapılmadığı için'],0,'Yıkama çözeltisi analitleri sorbentten koparacak kadar güçlü değildir.'],
 ['Elüsyondan önce ne yapılmalıdır?',['Atık rafı yerine toplama rafına geçilir','Kartuşlar atılır','Basınç 60 psi yapılır'],0,'Yoksa eluat atık teknesine akar.'],
 ['Kurutma neden yapılır?',['Kartuş soğusun diye','Sorbentteki su uzaklaşsın, eluat suyla seyrelmesin diye','Numune yüklensin diye'],1,'Kurutma MAX modda 20 psi ile 15 dk yapılır.']],
 bitti:function(){S().done.elu=1}}
};
return {sayfa:'spe_pilot.html',hazir:'__spe',tuval:'#c',ad:'SPE · CEREX 48',model:'Oasis HLB 3 cc',adTam:'SPE cihazının',
 acl:'Cihazı dört kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 4–8 dakika sürer.',
 GM:{parts:'spetani'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['spetani','spesart','speyuk','speelu'],
 /* derste sarı halkanın gösterdiği yere göre kamera kendiliğinden odaklanır (yalnız görünüm değişince) */
 odak:function(ad){var s=S();if(!s||s.mode!=='use'||!window.speOdak)return;var k=null;
  ad.some(function(n){if(n.charAt(0)==='#'){k=n.indexOf('data-dg')>=0?'on':n.indexOf('#lsA')===0?'sol':n.indexOf('#reg')===0?'on':null;return !!k}var p=n.split(':')[0],p2=n.split(':')[1];
   k=p==='box'||p==='stand'||p==='disp'?'sol':p==='hole'||p==='pull'?'raf':p==='cart'?(s.hand&&s.hand.type==='pip'?'raf':'sol'):p==='src'?(p2==='meoh'||p2==='water'||p2==='mix'||p2==='elu'?'sol':'numune'):p==='pipstand'||p==='tipbox'||p==='tipwaste'?'uc':p==='two'||p==='knob'||p==='mode'||p==='gauge'?'on':p==='coll'||p==='waste'?'genel':null;return !!k});
  if(k&&k!==ODAK_SON){ODAK_SON=k;window.speOdak(k)}},
 senkron:function(s,o){['spetani','spesart','speyuk','speelu'].forEach(function(k){if(o[k]&&o[k].bitti)s.done[k]=1})},
 /* serbest kullanım sessiz sınavdır: beş numune, uyarı yok; ✅ İşi bitirdim ile kartuş kartuş rapor */
 serbest:{yerlesim:'kontrol',sessiz:true,kur:function(){if(window.serbestKur)window.serbestKur()},
  ek:'<button class="btn sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()}},
  ses:function(){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0,b=o?o.biten:0;
   return n?'<b>'+n+' kartuş</b> kullanıldı, <b>'+b+'</b> tanesi elüsyona kadar bitti. Bitirince <b>✅ İşi bitirdim</b>: değerlendirme raporun açılır. Raporu üstteki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Serbest kullanım: uyarı yok, kendi bildiğin gibi çalış. Görev: N1–N5 numunelerini Oasis HLB kartuşlarla ekstrakte et (şartlandırma → yükleme → yıkama → kurutma → elüsyon). Gereken malzemeleri üstteki <b>🧰 Tezgâh</b> düğmelerinden ya da tezgâhtaki işaretli yere tıklayarak getir. Bitirince <b>✅ İşi bitirdim</b>’e bas.'}}};
}

/* ---------- gaz tüp odası ---------- */
function gaz(){
var AD={'Gaz tüpü (50 L)':'cyl','Tüp vanası':'cv','Çelik kamçı (esnek bağlantı hortumu)':'pig','Açma (giriş) vanası · alt vana':'inl','Tahliye vanası · üst vana':'pur','Hat basıncı manometresi (sol, 0–10 bar)':'lp','Tüp basıncı manometresi (sağ, 0–400 bar)':'hp','Regülatör ve ayar kolu':'reg','Hat vanası':'out','Gaz hattı ve etiketi':'line','Güvenlik zinciri':'chain','Tüp koruma başlığı':'cap','Yedek tüpler':'spare','Boş tüpler':'empty'};
var ADI={cyl:'gaz tüpü',cv:'tüp vanası',pig:'çelik kamçı',inl:'açma vanası',pur:'tahliye vanası',lp:'hat basıncı manometresi',hp:'tüp basıncı manometresi',reg:'regülatör',out:'hat vanası',line:'gaz hattı',chain:'güvenlik zinciri',cap:'koruma başlığı',spare:'yedek tüpler',empty:'boş tüpler'};
var PAN=['Azot-1','Argon-1','Argon-2','Helyum','Azot-2'];
/* halka: önce kamerayı doğru görünüme al (-1 oda, -2 yedek tüpler, 0–4 panel), sonra parçayı göster */
/* kamera her adımın başında bir kez ayarlanır; sonra öğrenci (panele tıklayıp) değiştirebilir */
/* kamera adıma her girişte (geri alınınca da: GIRIS) bir kez istasyona gider */
function B(gor,id,r){var bir=-1;return function(){if(bir!==GIRIS&&window.kamera){window.kamera(gor);bir=GIRIS}return ['hot:'+id,0,r||44]}}
function popAcik(){var b=document.getElementById('bpop');return b&&!b.hidden}
/* açılır kutudaki düğme (varsa) ya da kutuyu açan parça */
function P(sec,gor,id,r){var y=B(gor,id,r);return function(){return popAcik()&&document.querySelector(sec)?[sec,0,0]:y()}}
function f1(v){return v.toFixed(1).replace('.',',')}
function st(i){return S().st[i]}
function man(i){var t=st(i);return PAN[i]+' · hat '+f1(t.lp)+' bar · tüp '+Math.round(t.hp)+' bar'}
function parca(gor,k,id,r,b,ne,neden,yanlis,ask){return {bolum:'Parçalar',ask:ask,parca:[k],halka:B(gor,id,r),b:b,ne:ne,neden:neden,yanlis:yanlis}}
var A2=function(){return st(2).cyl.A};
/* regülatör: hedefe göre +/− düğmesi */
function regHalka(i,h){return function(){var t=st(i);if(!popAcik()||!document.querySelector('#bpop [data-d]'))return B(i,'reg:'+i,44)();var d=h-t.reg,k=Math.abs(d)>=.45?'0.5':'0.1';return ['#bpop [data-d="'+(d<0?'-':'')+k+'"]',0,0]}}
/* yedekten doğru gazın tüpü */
function argonHalka(){var j=-1;S().spare.some(function(x,k){if(!x.used&&x.g==='Ar'){j=k;return true}});if(popAcik()&&j>=0&&document.querySelector('#bpop [data-j="'+j+'"]'))return ['#bpop [data-j="'+j+'"]',0,0];return B(2,'slot:2:A',60)()}
var DERS={
gaztani:{ad:'Odayı tanıma',ozet:'Gaz tüpleri, vanalar, regülatör, manometreler, kamçı, zincir; yedek ve boş tüpler.',baslik:'GAZ TÜP ODASI · TANIMA',mod:'parts',gorev:'parts',kur:function(){window.kamera(-1)},
 adim:[
 {bolum:'Giriş',b:'Gaz tüp odası ne işe yarar?',
  html:'<p>Laboratuvardaki cihazların kullandığı basınçlı gazlar (<b>azot</b>, <b>argon</b>, <b>helyum</b>) tek bir odada, tüplerde durur. Gaz, regülatörlerden geçip tavandaki ince paslanmaz borularla odalardaki cihazlara gider.</p><p>Soldan sağa beş panel var: <b>Azot-1</b> ve <b>Argon-1</b> tek tüplü; <b>Argon-2</b> (ICP-MS), <b>Helyum</b> (GC-MS) ve <b>Azot-2</b> (örnek hazırlama) çift tüplü.</p><p>Gaz tüpleri ≈ 200 bar basınç taşır: her parçanın ne işe yaradığını bilmek güvenlik için şarttır.</p>'},
 parca(3,'cyl','cyl:3:A',60,'Gaz tüpü (50 L)','Yüksek saflıkta (5.0 = %99,999) gaz içeren çelik tüp; doluyken ≈ 200 bar.','Cihazın gazı buradan gelir. Bizim odamızda azot yeşil, argon mavi, helyum kahverengi tüplerdedir.','Renk tedarikçiye göre değişebilir: gazı her zaman <b>etiketten</b> doğrula.','Helyum panelindeki <b>gaz tüpüne</b> tıklayın.'),
 parca(3,'cv','cv:3:A',36,'Tüp vanası','Tüpün tepesindeki kendi ana vanası (el çarkı).','Tüpteki gazı açar ya da keser. Tüp değişiminde ilk kapatılan vanadır.','Yavaşça açılır; hızlı açmak regülatöre basınç darbesi yapar.','Tüpün tepesindeki <b>tüp vanasına</b> tıklayın.'),
 parca(3,'pig','pig:3:A',36,'Çelik kamçı','Tüpü regülatöre bağlayan, paslanmaz çelik örgülü yüksek basınç hortumu.','İki ucundaki emniyet halatları, bağlantı koparsa hortumun kamçı gibi savrulmasını önler.','Tüp başlığına İngiliz anahtarıyla sıkılır; oturduğu yerde <b>conta</b> olmalıdır.','Tüpü panele bağlayan <b>çelik kamçıya</b> (hortum) tıklayın.'),
 parca(3,'reg','reg:3',44,'Regülatör ve ayar kolu','Yüksek tüp basıncını sabit hat basıncına düşüren cihaz.','Kolu saat yönünde çevirmek hat basıncını artırır. Çift tüplü panelde iki tüp aynı regülatöre bağlıdır.','Ayar, sol manometreye bakılarak yavaş yavaş yapılır.','Paneldeki <b>regülatöre</b> tıklayın.'),
 parca(3,'lp','lp:3',34,'Hat basıncı manometresi (sol)','Regülatörden sonra laboratuvara giden basıncı gösterir (0–10 bar).','Cihazın ihtiyacına göre ayarlanır: ör. GC-MS 5,5 bar, ICP-MS 6 bar.','Gaz çekildikçe ibre hafifçe oynar; sürekli düşüyorsa kaçak ya da biten tüp olabilir.','Regülatörün <b>sol manometresine</b> tıklayın.'),
 parca(3,'hp','hp:3',34,'Tüp basıncı manometresi (sağ)','Tüpteki basıncı gösterir (0–400 bar).','Dolu tüp ≈ 200 bar; gaz kullanıldıkça düşer.','Kırmızı bölgeye (≈ 20 barın altı) gelince tüp değiştirilir.','Regülatörün <b>sağ manometresine</b> tıklayın.'),
 parca(3,'inl','inl:3:A',34,'Açma (giriş) vanası · alt vana','Kamçıdan gelen tüp gazını regülatöre açar.','Çift tüplü panelde her tüpün kendi açma vanası vardır; geçiş elle yapılır.','Tüp 1 bitmek üzereyken önce Tüp 2’ninki açılır, sonra Tüp 1’inki kapatılır. Otomatik geçiş yoktur.','Paneldeki alttaki <b>açma vanasına</b> tıklayın.'),
 parca(3,'pur','pur:3:A',34,'Tahliye vanası · üst vana','Kamçının içinde sıkışan basıncı güvenle boşaltır.','Tüp vanası kapatıldıktan sonra açılır, basınç alınınca yeniden kapatılır.','Tüp vanası açıkken açılmaz: tüpteki gaz sürekli odaya boşalır.','Paneldeki üstteki <b>tahliye vanasına</b> tıklayın.'),
 parca(3,'out','out:3',34,'Hat vanası','Regülatörden sonra hattı laboratuvara açar ya da kapatır.','Cihaza gaz gitmesini durdurmak ya da başlatmak için kullanılır.','Kapatılırsa cihaz gazsız kalır (ICP-MS’te plazma söner).','Regülatörün üstündeki kırmızı kollu <b>hat vanasına</b> tıklayın.'),
 parca(-1,'line','line:3',40,'Gaz hattı ve etiketi','Gazı tavandan laboratuvarlara taşıyan paslanmaz çelik boru.','Her hat etiketlidir: gaz, gittiği oda ve cihaz.','Hangi vanayı açtığını her zaman etiketten kontrol et.','Panelden tavana çıkan <b>gaz hattına</b> ya da etiketine tıklayın.'),
 parca(-1,'chain','chain:3',44,'Güvenlik zinciri','Tüpleri duvara sabitleyen zincir.','Tüp devrilmesin diye her zaman takılı durur.','Devrilen bir tüpün vanası kırılırsa tüp füze gibi fırlayabilir.','Tüpü duvara bağlayan <b>güvenlik zincirine</b> tıklayın.'),
 parca(-2,'spare','spare:0',60,'Yedek tüpler','Dolu, başlığı takılı ve mühür bandı sağlam tüpler.','Biten tüpün yerine buradan doğru gazın tüpü alınır.','Tüp rengine göre değil, <b>etiketine</b> bakarak seçilir.','En soldaki <b>yedek tüplere</b> tıklayın.'),
 parca(-1,'empty','empty',60,'Boş tüpler','Biten tüplerin “BOŞ” etiketiyle toplandığı alan.','Boş tüpler tedarikçiye geri gönderilir.','Dolu tüplerle karıştırılmaz; başlıkları takılı durur.','Sağ duvardaki <b>boş tüpler</b> alanına tıklayın.'),
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Tüp basıncını hangi manometre gösterir?',['Sol (0–10 bar)','Sağ (0–400 bar)','İkisi de aynı'],1,'Sağ manometre tüpü, sol manometre laboratuvara giden hattı gösterir.'],
 ['Tüplerin duvara zincirle bağlanmasının nedeni nedir?',['Çalınmasın diye','Devrilip vanası kırılmasın diye','Soğuk kalsın diye'],1,'Vanası kırılan tüp yüksek basınçla fırlayabilir.'],
 ['Yedek tüp nasıl seçilir?',['Rengine bakarak','Etiketine bakarak','En hafifini alarak'],1,'Renk tedarikçiye göre değişebilir; etiket kesindir.']],
 bitti:function(){S().done.parts=1}},
gazoku:{ad:'Göstergeleri okuma',ozet:'Beş panelde hat ve tüp basıncını oku; biten tüpü fark et.',baslik:'GAZ TÜP ODASI · GÖSTERGELER',mod:'use',gorev:'read',kur:function(){window.kamera(-1)},
 adim:[
 {bolum:'Giriş',b:'İki manometre',html:'<p>Her regülatörde iki manometre vardır:</p><ul><li><b>Sol</b>: hat basıncı, 0–10 bar. Laboratuvardaki cihaza giden basınç.</li><li><b>Sağ</b>: tüp basıncı, 0–400 bar. Dolu tüp ≈ 200 bar; 0’a yaklaşınca tüp biter.</li></ul><p>Her gün odaya girince panellere bakılır: hat basınçları doğru mu, bitmek üzere olan tüp var mı?</p>'}].concat([0,1,2,3,4].map(function(i){
  return {bolum:'Okuma',ask:'<b>'+PAN[i]+'</b> paneline tıklayın ve manometreleri okuyun.',halka:B(-1,'panel:'+i,70),izin:['panel','line','chain','hp','lp'],ok:function(s){return !!s.read[i]},
   b:function(){return PAN[i]+' paneli'},html:function(){var t=st(i),L=t.cyl,uy=t.hp<20?' Tüp <b>bitmek üzere</b>: değiştirilmeli.':t.hp<80?' Tüpte gaz azalıyor; yedeği hazır olsun.':' Tüp dolu sayılır.';return '<p>Sol manometre (hat): <b>'+f1(t.lp)+' bar</b>. Sağ manometre (tüp): <b>'+Math.round(t.hp)+' bar</b>.'+uy+'</p>'+(t.type==='D'?'<p>Çift tüplü panel: iki tüp aynı regülatöre bağlı; şu an açık olan tüp: <b>'+(t.inl.A&&t.inl.B?'Tüp 1 ve Tüp 2':t.inl.A?'Tüp 1':'Tüp 2')+'</b>.</p>':'<p>Tek tüplü panel.</p>')}}})).concat([{bolum:'Kontrol',test:1}]),
 soru:[
 ['Bir tüpün sağ manometresi 15 bar gösteriyor. Ne yapılır?',['Bir şey yapılmaz','Tüp değiştirilir (çift tüplüde diğer tüpe geçilir)','Hat basıncı artırılır'],1,'≈ 20 barın altı kırmızı bölgedir: tüp bitmek üzeredir.'],
 ['Sol manometre neyi gösterir?',['Tüpteki basıncı','Cihaza giden hat basıncını','Oda basıncını'],1,'Regülatörden sonraki basınçtır.']],
 bitti:function(){S().done.read=1}},
gazhe:{ad:'GC-MS helyum basıncı',ozet:'Helyum regülatörünü 5,5 bara ayarla, hat vanasını aç.',baslik:'GAZ TÜP ODASI · HELYUM AYARI',mod:'use',gorev:'set',kur:function(){window.kamera(-1)},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p>GC-MS’in taşıyıcı gazı <b>helyumdur</b>. Bakımdan sonra helyum hattı <b>3,5 bara</b> düşürülmüş ve <b>hat vanası kapatılmış</b>. GC-MS’in istediği hat basıncı <b>5,5 bar</b>.</p><p>Sıra: panele git → tüpte gaz var mı bak → regülatörü ayarla → hat vanasını aç.</p>'},
 {bolum:'Ayar',ask:'<b>Helyum</b> paneline tıklayın.',halka:B(-1,'panel:3',70),izin:['panel','line','chain'],ok:function(s){return s.sel===3},b:'Helyum paneli',html:'<p>Helyum paneli <b>çift tüplü</b>; iki tüp aynı regülatöre bağlı.</p>'},
 {bolum:'Ayar',ask:'Önce tüpte gaz olduğundan emin olun: <b>sağ manometreye</b> (tüp basıncı) tıklayın.',halka:B(3,'hp:3',34),izin:['hp'],ok:function(s){return !!s.ev.hpSeen},b:'Tüpte gaz var',html:function(){return '<p>Tüp basıncı <b>'+Math.round(st(3).hp)+' bar</b>: ayara geçilebilir.</p>'}},
 {bolum:'Ayar',ask:'<b>Regülatöre</b> tıklayın; açılan kutudan <b>+0,5</b> / <b>+0,1</b> ile ayarı <b>5,5 bara</b> getirin.',halka:regHalka(3,5.5),izin:['reg'],canli:function(){return 'Regülatör ayarı: '+f1(st(3).reg)+' bar'},ok:function(){return Math.abs(st(3).reg-5.5)<.05},
  hata:function(){var r=st(3).reg;return r>5.55?'Ayar '+f1(r)+' bar: fazla. <b>−0,1</b> ile 5,5’e indirin.':''},b:'5,5 bar',html:'<p>Regülatör ayarı 5,5 bar. Hat vanası kapalı olduğu için gaz henüz cihaza gitmiyor.</p>'},
 {bolum:'Ayar',ask:'Regülatörün üstündeki kırmızı kollu <b>hat vanasını</b> açın.',halka:B(3,'out:3',34),izin:['out'],ok:function(){return st(3).out},b:'Hat açık',html:'<p>Helyum artık GC-MS hattına gidiyor.</p>'},
 {bolum:'Sonuç',ask:'Hat basıncı <b>5,5 bara</b> oturana kadar sol manometreyi izleyin…',bekle:1,canli:function(){return man(3)},ok:function(){return Math.abs(st(3).lp-5.5)<.15},b:'Hat 5,5 barda',html:'<p>Hat basıncı ayara oturdu. Gerçekte bundan sonra GC-MS’te taşıyıcı gaz basıncı ve sızıntı kontrol edilir.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Regülatör ayarı hangi manometreye bakılarak yapılır?',['Sağ (tüp)','Sol (hat)','Fark etmez'],1,'Ayarlanan, cihaza giden hat basıncıdır.'],
 ['GC-MS helyum hattı için doğru basınç hangisi?',['5,5 bar','55 bar','200 bar'],0,'200 bar tüp basıncıdır; hat birkaç bardır.']],
 bitti:function(){S().done.set=1}},
gazar:{ad:'Argon tüpü değişimi',ozet:'ICP-MS hattı hiç kesilmeden Tüp 2’ye geç, biten Tüp 1’i değiştir, kaçak testi yap.',baslik:'GAZ TÜP ODASI · TÜP DEĞİŞİMİ',mod:'use',gorev:'swap',kur:function(){window.kamera(-1)},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',html:'<p><b>Argon-2</b> paneli ICP-MS’i besler; ICP-MS’in plazması gaz kesilirse söner. Panel çift tüplü: <b>Tüp 1 bitmek üzere</b>, Tüp 2 dolu.</p><p>Önce hattı Tüp 2’ye geçireceksiniz, sonra Tüp 1’i güvenle değiştireceksiniz. Her adımda yalnız halkanın gösterdiği parça çalışır.</p>'},
 {bolum:'Geçiş',ask:'<b>Argon-2</b> paneline tıklayın.',halka:B(-1,'panel:2',70),izin:['panel','line','chain'],ok:function(s){return s.sel===2},b:'Argon-2 paneli',html:'<p>ICP-MS hattı: 6 bar. İki tüp aynı regülatöre bağlı.</p>'},
 {bolum:'Geçiş',ask:'<b>Sağ manometreye</b> (tüp basıncı) tıklayın.',halka:B(2,'hp:2',34),izin:['hp'],ok:function(s){return !!s.ev.hpSeen},b:'Tüp 1 bitmek üzere',html:function(){return '<p>Tüp 1: <b>'+Math.round(A2().p)+' bar</b>. Kırmızı bölgede: değiştirilmeli.</p>'}},
 {bolum:'Geçiş',ask:'Önce <b>Tüp 2’nin açma vanasını</b> açın (sağ alt vana).',halka:B(2,'inl:2:B',34),izin:['inl'],ok:function(){return st(2).inl.B},b:'Tüp 2 devrede',html:'<p>Şimdi iki tüp de regülatöre açık; hat basıncı hiç düşmedi.</p>'},
 {bolum:'Geçiş',ask:'Şimdi <b>Tüp 1’in açma vanasını</b> kapatın (sol alt vana).',halka:B(2,'inl:2:A',34),izin:['inl'],ok:function(){return !st(2).inl.A},b:'ICP-MS’i Tüp 2 besliyor',html:'<p>Sıra önemli: önce yeni tüp açılır, sonra eski tüp kapatılır. Ters yapılırsa hat bir an gazsız kalır.</p>'},
 {bolum:'Söküm',ask:'<b>Tüp 1’in tüp vanasını</b> kapatın (tüpün tepesindeki el çarkı).',halka:B(2,'cv:2:A',34),izin:['cv'],ok:function(){return !A2().v},b:'Tüp vanası kapalı',html:'<p>Kamçının içinde hâlâ basınç var: sökmeden önce boşaltılmalı.</p>'},
 {bolum:'Söküm',ask:'Üstteki <b>tahliye vanasını</b> açın: kamçıdaki basınç boşalsın.',halka:B(2,'pur:2:A',34),izin:['pur'],ok:function(s){return st(2).pur.A||!!s.ev.purged},b:'Tahliye açık',html:'<p>Kamçıdaki sıkışmış gaz dışarı veriliyor.</p>'},
 {bolum:'Söküm',ask:'Basınç boşalınca <b>tahliye vanasını</b> kapatın.',halka:B(2,'pur:2:A',34),izin:['pur'],canli:function(){return 'Kamçıda '+Math.round(A2().pigP)+' bar'},ok:function(s){return !!s.ev.purged&&!st(2).pur.A},b:'Kamçı boşaldı',html:'<p>Basınç sıfır: kamçı güvenle sökülebilir.</p>'},
 {bolum:'Söküm',ask:'<b>Kamçıya</b> tıklayın ve <b>İngiliz anahtarıyla sökün</b>.',halka:P('#ppD',2,'pig:2:A',36),izin:['pig'],ok:function(){return !A2().con},b:'Kamçı söküldü',html:'<p>Basınçlı kamçı sökülmez: somun gevşerken gaz fışkırır.</p>'},
 {bolum:'Söküm',ask:'<b>Tüpe</b> tıklayın: başlığını takıp <b>boş tüpler</b> alanına taşıyın.',halka:P('#cpM',2,'cyl:2:A',60),izin:['cyl','cv','cap'],ok:function(){return !A2().present},b:'Boş tüp kaldırıldı',html:'<p>Boş tüp başlığı takılı ve “BOŞ” etiketli olarak toplanır.</p>'},
 {bolum:'Yeni tüp',ask:'Boş kalan yere tıklayın ve yedeklerden <b>ARGON</b> tüpünü getirin.',halka:argonHalka,izin:['slot','spare'],ok:function(){return A2().present&&A2().fresh},b:'Dolu argon tüpü yerinde',html:'<p>Tüp etiketinden seçildi ve zincirlendi.</p>'},
 {bolum:'Yeni tüp',ask:'<b>Tüpe</b> tıklayın ve <b>koruma başlığını</b> açın.',halka:P('#cpC',2,'cyl:2:A',60),izin:['cyl','cv','cap'],ok:function(){return !A2().capOn},b:'Başlık açıldı',html:'<p>Başlık taşırken vanayı korur; tüp bağlanırken çıkarılır.</p>'},
 {bolum:'Yeni tüp',ask:'<b>Tüpe</b> tıklayın ve tüp başındaki <b>mühür bandını</b> açın.',halka:P('#cpB',2,'cyl:2:A',60),izin:['cyl','cv','cap'],ok:function(){return !A2().band},b:'Mühür bandı açıldı',html:'<p>Bant sağlamsa tüp dolumdan beri açılmamış demektir.</p>'},
 {bolum:'Bağlantı',ask:'<b>Kamçıya</b> tıklayın ve oturacağı yerde <b>contayı kontrol edin</b>.',halka:P('#ppG',2,'pig:2:A',36),izin:['pig'],ok:function(){return A2().gChk},b:'Conta kontrolü',html:function(){return A2().gasket?'<p>Conta yerinde.</p>':'<p><b>Conta yok!</b> Contasız bağlantı mutlaka kaçırır.</p>'}},
 {bolum:'Bağlantı',ask:'<b>Kamçıya</b> tıklayın ve <b>yeni conta</b> takın.',halka:P('#ppN',2,'pig:2:A',36),izin:['pig'],ok:function(){return A2().gasket},b:'Conta takıldı',html:'<p>Her bağlantıda conta kontrol edilir; şüphede yenisi takılır.</p>'},
 {bolum:'Bağlantı',ask:'<b>Kamçıya</b> tıklayın ve <b>tüp başlığına takın</b>.',halka:P('#ppC',2,'pig:2:A',36),izin:['pig'],ok:function(){return A2().con},b:'Kamçı takıldı',html:'<p>Somun şimdilik elle çevrildi.</p>'},
 {bolum:'Bağlantı',ask:'<b>Kamçıya</b> tıklayın ve <b>İngiliz anahtarıyla sıkıca sıkın</b>.',halka:P('#ppT',2,'pig:2:A',36),izin:['pig'],ok:function(){return A2().tight===2},b:'Bağlantı sıkıldı',html:'<p>Gevşek bağlantıdan 200 barlık gaz kaçar.</p>'},
 {bolum:'Bağlantı',ask:'Açma vanası <b>kapalıyken</b> <b>tüp vanasını</b> yavaşça açın.',halka:P('#cpV',2,'cv:2:A',34),izin:['cv','cyl'],ok:function(){return A2().v},b:'Kamçı basınçlandı',html:'<p>Kamçı 200 barla doldu. Açma vanası kapalı: Tüp 1 yedekte bekleyecek.</p>'},
 {bolum:'Kaçak testi',ask:'<b>Kamçıya</b> tıklayın ve bağlantıya <b>köpük spreyi</b> sıkın.',halka:P('#ppL',2,'pig:2:A',36),izin:['pig'],ok:function(s){return !!s.ev.leakOK},b:'Kabarcık yok',html:'<p>Köpük yerinde duruyor: bağlantı sızdırmıyor. Yeni Tüp 1 yedekte; Tüp 2 bitmeye yakınken Tüp 1’in açma vanası açılır, sonra Tüp 2’ninki kapatılır.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Çift tüplü panelde geçiş sırası nedir?',['Önce eski tüpün açma vanası kapatılır, sonra yeni tüpünki açılır','Önce yeni tüpün açma vanası açılır, sonra eski tüpünki kapatılır','İkisi aynı anda kapatılır'],1,'Böylece hat hiç gazsız kalmaz.'],
 ['Kamçı sökülmeden önce ne yapılır?',['Tüp vanası kapatılır, tahliye ile basınç alınır','Hat vanası kapatılır','Hiçbir şey'],0,'Basınçlı kamçı sökülürse gaz fışkırır.'],
 ['Yeni bağlantının sızdırmadığı nasıl anlaşılır?',['Kokusundan','Köpük spreyi sıkılır; kabarcık yoksa sızıntı yok','Manometreye vurarak'],1,'Kabarcık büyüyorsa bağlantı kaçırıyordur.']],
 bitti:function(){S().done.swap=1}}
};
return {sayfa:'gaz_pilot.html',hazir:'__gaz',ad:'GAZ TÜP ODASI',model:'5 panel · N₂ · Ar · He',adTam:'Gaz tüp odasının',
 acl:'Gaz tüp odasını dört kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 3–8 dakika sürer.',
 GM:{parts:'gaztani',read:'gazoku',set:'gazhe',swap:'gazar'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['gaztani','gazoku','gazhe','gazar'],
 senkron:function(s,o){[['gaztani','parts'],['gazoku','read'],['gazhe','set'],['gazar','swap']].forEach(function(x){if(o[x[0]]&&o[x[0]].bitti)s.done[x[1]]=1})}};
}

/* ---------- sayfaya göre cihaz ---------- */
/* ---------- pH indikatör şeridi (ph_pilot.html) ----------
   Model ve renkler: toksilab_ph_kagidi_modeli.md (4 ped, pH 0–14, ön yüz 0–7, arka yüz 7–14). Sayfa window.PH_SKALA verir.
   Bölümler: phtani (şeridi tanıma) · pholc (tek ölçüm, adım adım) · phuyg (A, B, C; halka sütunu göstermez). */
function ph(){
var AD={'Şerit kutusu':'kutu','Renk skalası · ön yüz (pH 0–7)':'on','Renk skalası · arka yüz (pH 7–14)':'arka','pH şeridi':'serit','Test pedleri (4 ped)':'ped','Beher (ölçülecek çözelti)':'kap','Atık kabı':'atik'};
var ADI={kutu:'şerit kutusu',on:'ön yüzdeki skala',arka:'arka yüzdeki skala',serit:'pH şeridi',ped:'test pedleri',kap:'beher',atik:'atık kabı'};
/* skala sütunları (açıklamalarda küçük çizim): pH numarası üstte, 4 renk alt alta */
function sut(L,isaret){var K=window.PH_SKALA;if(!K)return '';return '<div style="display:flex;gap:4px;flex-wrap:wrap;margin:6px 0">'+L.map(function(p){return '<div style="display:grid;gap:2px;width:30px;padding:2px;border-radius:4px;background:#fff;'+(isaret&&isaret.indexOf(p)>=0?'outline:2px solid #F2C230;':'')+'"><b style="text-align:center;font-size:12px;color:#1D2327">'+p+'</b>'+K[p].map(function(c){return '<i style="display:block;height:12px;border-radius:2px;background:'+c+'"></i>'}).join('')+'</div>'}).join('')+'</div>'}
var ON=[0,1,2,3,4,5,6,7],ARKA=[7,8,9,10,11,12,13,14];
/* uygulama bölümünde bir çözeltinin ölçümü: halka sırayla kutu → beher → kutu → (panel: halka yok) → atık */
function olcHalka(k){return function(s){if(s.cmp)return null;if(!s.held)return s.olc[k]!=null?null:['kutu',-50,110];if(s.strip.st==='yeni')return ['kap.'+k,-40,90];if(s.strip.st==='islak')return ['kutu',-50,110];return ['atik',-30,80]}}
function olcCanli(k,ad){return function(s){return ad+': '+(s.olc[k]!=null?'ölçüldü (pH '+s.olc[k]+')':'ölçülmedi')+' · şerit '+(s.held?(s.strip.st==='yeni'?'elde, yeni':s.strip.st==='islak'?'ıslak':'kullanılmış'):'yok')}}
function olcHata(k){return function(){var s=S();if(s.held&&s.strip.st!=='yeni'&&s.strip.kap!==k&&s.olc[k]==null)return 'Elindeki şerit başka bir çözeltide kullanıldı. Atık kabına at, kutudan yeni şerit al.';return ''}}
var DERS={
phtani:{ad:'pH şeridini tanıma',ozet:'Şerit ve 4 ped, kutunun iki yüzlü skalası, hangi pedin ne zaman ayırt edici olduğu.',baslik:'pH ŞERİDİ · TANIMA',mod:'parts',gorev:'parts',
 adim:[
 {bolum:'Giriş',b:'pH şeridi ne işe yarar?',
  html:'<p>pH, bir çözeltinin ne kadar <b>asidik</b> ya da <b>bazik</b> olduğunu gösteren 0–14 arası bir sayıdır:</p><ul><li><b>0–6:</b> asidik (ör. fosforik asit, asitlendirilmiş idrar)</li><li><b>7:</b> nötr (ör. saf su)</li><li><b>8–14:</b> bazik (ör. amonyak)</li></ul><p>pH şeridi, sulu bir çözeltinin yaklaşık pH’ını birkaç saniyede gösterir. Örnek hazırlamada sık kullanılır: örneğin SPE’den önce idrarın yeterince asitlendirildiğini kontrol etmek için.</p><p>pH şeridi <b>hızlı ve pratik bir kontroldür</b>; kesin değer gerektiğinde pH metre kullanılır.</p>'},
 {bolum:'Parçalar',ask:'Soldaki şeffaf <b>şerit kutusuna</b> tıklayın.',parca:['kutu','on','arka'],halka:['kutu',-50,120],
  b:'Şerit kutusu',ne:'Şeffaf plastik bir kutu; içinde 100 şerit var. Üstünden şeritlerin uçları görünür.',neden:'Her kullanımda kutudan <b>bir</b> şerit alınır. Kutunun iki yüzünde renk skalası basılıdır; okuma bu skalayla yapılır.',yanlis:'Kutu kullanıldıktan sonra kapalı tutulur; şeritler nemden ve kimyasal buharlardan korunur. Kutuya ıslak eldivenle dokunulmaz.'},
 {bolum:'Parçalar',ask:'Kutunun önündeki <b>renk skalasına</b> tıklayın.',parca:['on','kutu'],halka:['yuzOn',0,110],
  b:'Ön yüz: pH 0–7',html:function(){return '<p>Kutunun ön yüzünde <b>pH 0–7</b> skalası var. Her pH için bir <b>sütun</b>: üstte pH numarası, altında 4 renk kutucuğu. Bu 4 renk, şeritteki 4 pede karşılık gelir.</p>'+sut(ON)+'<p>Okumada şeridin 4 pedinin <b>hepsinin</b> aynı sütunla eşleşmesi gerekir.</p>'}},
 {bolum:'Parçalar',ask:'Kutunun arka yüzüne bakın: aşağıdaki <b>Kutuyu çevir</b> düğmesine basın.',izin:[],dugme:['↻ Kutuyu çevir',function(){if(S().face!=='arka')window.cevir()}],ok:function(s){return s.face==='arka'},
  b:'Arka yüz: pH 7–14',html:function(){return '<p>Arka yüzde <b>pH 7–14</b> skalası var. pH 7 iki yüzde de bulunur.</p>'+sut(ARKA)+'<p>Altında kısa bir talimat: <b>şeridi ~2 sn daldır → çıkar, fazla sıvıyı sıyır → skalayla karşılaştır</b>.</p><p>Kutuda marka yok; yalnız genel etiket: <i>Evrensel pH indikatör şeritleri · pH 0–14 · boya akıtmaz · 100 test</i>.</p>'}},
 {bolum:'Parçalar',ask:'Tezgâhta kutunun önünde yatan <b>pH şeridine</b> tıklayın.',parca:['serit','ped'],halka:['serit',0,70],
  b:'Şerit ve 4 ped',html:function(){var Y=window.PH_YENI||'#EFE9D6';return '<p>Beyaz plastik şeridin bir ucunda <b>4 test pedi</b> alt alta dizilidir:</p><ul><li><b>Ped 1</b> uca en uzak: skalada <b>en üst</b> sıra.</li><li><b>Ped 4</b> en uçta: skalada <b>en alt</b> sıra.</li></ul><p>Şeridi <b>ucu aşağıda</b> tutup skalaya yaklaştırınca pedler sütunla aynı sırada görünür.</p><p>Yeni şeritte pedler soluk kremdir <span style="display:inline-block;width:18px;height:12px;border-radius:2px;background:'+Y+';vertical-align:middle;border:1px solid #CFCAB8"></span>. Daldırınca örneğin pH’ına göre renk alırlar.</p>'}},
 {bolum:'Okuma',b:'Hangi ped ne zaman ayırt edici?',
  html:function(){return '<p>Skalaya bakınca bazı pedlerin hep aynı renkte kaldığını görürsünüz. Okumayı kolaylaştıran ipucu:</p><ul><li><b>Asidik bölge (0–4):</b> ayırt edici renk <b>en alttaki pedde</b>: mor → magenta → kırmızı → kahverengi-turuncu → açık turuncu.</li></ul>'+sut([0,1,2,3,4])+'<ul><li><b>Nötre yakın bölge (5–10):</b> ayırt edici renk <b>3. pedde</b>: koyu sarı → zeytin → yeşil → camgöbeği → mavi.</li></ul>'+sut([5,6,7,8,9,10])+'<ul><li><b>Bazik bölge (11–14):</b> ayırt edici renkler <b>üstteki iki pedde</b>: turuncu → kırmızı → mor tonları.</li></ul>'+sut([11,12,13,14])+'<p>Yine de karar verirken <b>dört pede birden</b> bakılır: tek pede bakmak yanlış okumaya yol açar.</p>'}},
 {bolum:'Parçalar',ask:'Sağ öndeki koyu renkli <b>atık kabına</b> tıklayın.',parca:['atik'],halka:['atik',-30,80],
  b:'Atık kabı',ne:'Kullanılan şeritlerin atıldığı kap.',neden:'Kullanılmış bir şerit tekrar kullanılmaz: pedler ilk sıvının rengini almıştır. Her ölçüm için <b>yeni şerit</b> alınır.',yanlis:'Kullanılmış şerit tezgâhta bırakılmaz; karışır ve başka bir ölçümde yanlışlıkla kullanılabilir.'},
 {bolum:'Okuma',b:'“Boya akıtmaz” ne demek?',
  html:'<p>Bu şeritlerde ped boyaları pedlere sabitlenmiştir; daldırınca <b>boya örneğe geçmez</b>. Bu yüzden şerit doğrudan örneğe daldırılabilir ve örnek kirlenmez.</p><p>pH şeridi yalnız <b>sulu</b> çözeltiler için kullanılır. Metanol gibi organik çözücülerde ve metanol bazlı karışımlarda güvenilir sonuç vermez.</p>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Kutunun ön yüzünde hangi pH aralığı var?',['pH 0–7','pH 7–14','pH 0–14'],0,'Arka yüzde pH 7–14; pH 7 iki yüzde de var.'],
 ['Asidik bölgede (pH 0–4) ayırt edici renk hangi pedde?',['En üstteki pedde','3. pedde','En alttaki (uçtaki) pedde'],2,'Nötre yakın bölgede 3. ped, bazik bölgede üstteki iki ped ayırt edicidir.'],
 ['pH değeri nasıl okunur?',['Tek bir pedin rengine bakılır','Dört pedin hepsinin eşleştiği sütun bulunur','Şeridin ortalama rengine bakılır'],1,'Tek pede bakmak yanlış okumaya yol açar.']],
 bitti:function(){S().done.parts=1}},

pholc:{ad:'Ölçüm adımları',ozet:'Şerit al, daldır, renkler otursun, doğru yüz, dört ped, kaydet, at.',baslik:'pH ŞERİDİ · ÖLÇÜM',mod:'use',gorev:'olc',
 kur:function(){S().face='arka'},
 adim:[
 {bolum:'Giriş',b:'Ne yapacaksınız?',
  html:'<p>Tezgâhta <b>hidrolize idrar</b> örneği var. SPE’den önce bu örnek asitlendirilecek; önce asitlendirmeden önceki pH’ına bakacaksınız.</p><p>Adımlar:</p><ol><li>Kutudan <b>yeni</b> bir şerit al.</li><li>Örneğe <b>~2 sn</b> daldır, çıkar, fazla sıvıyı sıyır.</li><li>Renkler oturunca kutudaki skalayla karşılaştır: <b>doğru yüz</b>, <b>dört ped</b>.</li><li>Değeri kaydet, şeridi <b>atık kabına</b> at.</li></ol><p>Önceki kullanıcı kutuyu ters bırakmış: arka yüzü size dönük.</p>'},
 {bolum:'Şerit',ask:'<b>Kutuya</b> tıklayarak bir şerit alın.',halka:['kutu',-50,120],izin:['kutu','yuz:on','yuz:arka'],ok:function(s){return s.held&&s.strip&&s.strip.st==='yeni'},
  b:'Yeni şerit',html:'<p>Elinizde yeni bir şerit var; pedler soluk krem renkte.</p><p>Şeridi pedlerin bulunduğu uçtan tutmayın: eldivendeki kalıntı pedlere geçer ve rengi bozar.</p>'},
 {bolum:'Şerit',ask:'Önce bir deneme: şeridi <b>MeOH/NH₃ (95:5)</b> beherine daldırmayı deneyin.',halka:['kap.M',-40,90],izin:['kap:M'],ok:function(s){return !!s.ev.meoh},
  b:'Yalnız sulu çözeltiler',html:'<p>Şerit daldırılmadı: <b>pH şeridi sulu çözeltiler için kullanılır</b>. Metanol bazlı karışımlarda (ör. SPE elüsyon çözeltisi MeOH/NH₃ 95:5) ped boyaları doğru tepki vermez; okunan değer güvenilir olmaz.</p><p>Şeridiniz hâlâ yeni; asıl örneğe geçebilirsiniz.</p>'},
 {bolum:'Ölçüm',ask:'Şeridi <b>İdrar</b> beherine daldırın: behere tıklayın ve ~2 saniye bekleyin.',halka:['kap.U',-40,90],izin:['kap:U'],ok:function(s){return s.strip&&s.strip.st==='islak'},
  b:'Renkler oturdu',html:'<p>Şerit ~2 saniye daldırıldı; <b>dört pedin hepsi</b> sıvının içindeydi. Çıkarırken fazla sıvı beherin kenarına sıyrıldı (damla kalırsa pedlerin rengi birbirine akar).</p><p>Pedler yaklaşık bir saniyede yeni renklerini aldı ve artık <b>sabit</b>. Şeride bakın: 3. ped koyu sarı, en alt ped sarı.</p>'},
 {bolum:'Ölçüm',ask:'Şeridi skalayla karşılaştırın: <b>kutuya</b> tıklayın.',oto:1,halka:['kutu',-50,120],izin:['kutu','yuz:on','yuz:arka','serit','ped'],ok:function(s){return s.cmp}},
 {bolum:'Ölçüm',ask:'Panel, kutunun size dönük <b>arka yüzüyle</b> (7–14) açıldı. Şeritteki renkler orada var mı? Doğru yüze geçin: <b>Ön yüz (0–7)</b> sekmesine tıklayın.',halka:['#cmpT-on',0,0],izin:[],ok:function(s){return s.cmp&&s.cface==='on'},
  b:'Doğru yüz',html:'<p>Arka yüzde 3. ped yeşil–mavi tonlarındaydı; şeritteki koyu sarıyla hiçbir sütun uymuyordu. Koyu sarı ve sarı renkler <b>ön yüzde</b>.</p><p>Hızlı yol: şeritte kırmızı–mor yoksa ve 3. ped sarı tonlardaysa ön yüze bak; 3. ped yeşil–mavi ise arka yüze.</p>'},
 {bolum:'Ölçüm',ask:'<b>Dört pedin de eşleştiği</b> sütunu seçin, sonra <b>Bu değeri kaydet</b>’e basın.',halka:function(s){return s.sec===5?['#cmpKaydet',0,0]:['#cmpC-5',0,0]},izin:[],ok:function(s){return s.olc.U!=null},
  hata:function(){var s=S();return s.sec!=null&&s.sec!==5&&s.fb?'pH '+s.sec+' seçili. Şeridin 3. pedine bakın: koyu sarı. Hangi sütunda 3. ped koyu sarı, 4. ped sarı?':''},
  b:'Ölçülen pH: 5',html:function(){return '<p>Dört ped de <b>pH 5</b> sütunuyla eşleşti:</p>'+sut([4,5,6],[5])+'<p>pH 4’te 3. ped sarı, en alt ped açık turuncu; pH 6’da 3. ped zeytin rengine döner. Ayrımı 3. ve 4. ped yapıyor.</p><p>Hidrolize idrar pH 5: <b>asidik ama yeterince değil</b>. SPE için pH 2 gerekir; örneğe asit eklenecek.</p>'}},
 {bolum:'Bitirme',ask:'Kullanılan şeridi <b>atık kabına</b> atın.',halka:['atik',-30,80],izin:['atik'],ok:function(s){return !s.held&&s.atik>0},
  b:'Ölçüm tamam',html:'<p>Kurallar:</p><ul><li>Her ölçüm için <b>yeni şerit</b>; kullanılmış şerit tekrar daldırılamaz.</li><li><b>Dört pedin hepsi</b> aynı sütunla eşleşmeli; tek pede bakarak karar verilmez.</li><li>Önce <b>doğru yüz</b>: asidik renkler ön yüzde, bazik renkler arka yüzde.</li><li>Yalnız <b>sulu</b> çözeltiler.</li><li>Kullanılan şerit <b>atık kabına</b>.</li></ul>'},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Aynı şeritle ikinci bir çözelti ölçülebilir mi?',['Evet, suyla durulandıktan sonra','Hayır, her ölçüm için yeni şerit alınır','Evet, renkler kurursa'],1,'Pedler ilk sıvının rengini almıştır; kullanılmış şerit atık kabına atılır.'],
 ['MeOH/NH₃ (95:5) çözeltisinin pH’ı şeritle ölçülebilir mi?',['Evet','Yalnız arka yüzle','Hayır, şerit sulu çözeltiler içindir'],2,'Metanol bazlı karışımlarda sonuç güvenilir değildir.'],
 ['Şerit ne kadar süre daldırılır?',['~2 saniye, dört ped de sıvıda','1 dakika','Yalnız uçtaki ped değecek kadar, bir an'],0,'Sonra çıkarılır, fazla sıvı sıyrılır ve skalayla karşılaştırılır.']],
 bitti:function(){S().done.olc=1}},

phuyg:{ad:'Uygulama: üç çözelti',ozet:'A, B ve C çözeltilerinin pH’ını kendiniz ölçün; değerler gizli.',baslik:'pH ŞERİDİ · UYGULAMA',mod:'use',gorev:'uyg',
 adim:[
 {bolum:'Giriş',b:'Üç çözelti',
  html:'<p>Tezgâhta etiketli üç çözelti var: <b>A</b>, <b>B</b> ve <b>C</b>. pH değerleri gizli; her birini siz ölçüp kaydedeceksiniz.</p><p>Sarı halka şerit, beher ve atık kabını gösterir; ama <b>doğru yüzü ve sütunu</b> siz bulacaksınız. Panel hemen geri bildirim verir.</p><p>Her ölçümden sonra şeridi atın ve <b>yeni şerit</b> alın.</p>'},
 {bolum:'A',ask:'<b>A</b> çözeltisini ölçün: şerit al, A’ya daldır, kutuya tıklayıp karşılaştır, doğru değeri kaydet, şeridi at.',halka:olcHalka('A'),izin:['kutu','yuz:on','yuz:arka','serit','ped','kap:A','kap:B','kap:C','atik'],canli:olcCanli('A','A'),hata:olcHata('A'),ok:function(s){return s.olc.A!=null&&!s.held},
  b:'A: pH 2',html:function(){return '<p>A, %4 fosforik asitle asitlendirilmiş bir örnekti: <b>pH 2</b>.</p>'+sut([1,2,3],[2])+'<p>Ön yüz; ayırt edici renk <b>en alttaki pedde</b>: kırmızı. pH 1’de magenta, pH 3’te kahverengi-turuncu.</p>'}},
 {bolum:'B',ask:'<b>B</b> çözeltisini ölçün (yeni şeritle).',halka:olcHalka('B'),izin:['kutu','yuz:on','yuz:arka','serit','ped','kap:A','kap:B','kap:C','atik'],canli:olcCanli('B','B'),hata:olcHata('B'),ok:function(s){return s.olc.B!=null&&!s.held},
  b:'B: pH 7',html:function(){return '<p>B ultrasaf suydu: <b>pH 7</b>, nötr.</p>'+sut([6,7,8],[7])+'<p>pH 7 iki yüzde de var. Ayırt edici renk <b>3. pedde</b>: zeytin yeşili. pH 6’da sarımsı zeytin, pH 8’de yeşil.</p>'}},
 {bolum:'C',ask:'<b>C</b> çözeltisini ölçün (yeni şeritle).',halka:olcHalka('C'),izin:['kutu','yuz:on','yuz:arka','serit','ped','kap:A','kap:B','kap:C','atik'],canli:olcCanli('C','C'),hata:olcHata('C'),ok:function(s){return s.olc.C!=null&&!s.held},
  b:'C: pH 11',html:function(){return '<p>C seyreltik amonyak çözeltisiydi: <b>pH 11</b>, bazik.</p>'+sut([10,11,12],[11])+'<p>Arka yüz; 3. ped lacivert, <b>üstteki ped turuncu</b>. pH 10’da üst ped sarı, pH 12’de kırmızı.</p>'}},
 {bolum:'Özet',b:'Asidik – nötr – bazik',
  html:function(){return '<ul><li><b>Asidik (0–4):</b> ön yüz, en alttaki ped ayırt edici.</li><li><b>Nötre yakın (5–10):</b> 3. ped ayırt edici; 5–7 ön yüzde, 7–10 arka yüzde.</li><li><b>Bazik (11–14):</b> arka yüz, üstteki iki ped ayırt edici.</li></ul>'+sut([2,7,11],[2,7,11])+'<p>Her ölçümde: yeni şerit · ~2 sn daldır · doğru yüz · dört ped · kaydet · at.</p>'}},
 {bolum:'Kontrol',test:1}],
 soru:[
 ['Şeritte en alttaki ped kırmızı, diğerleri sarı–turuncu. pH yaklaşık kaçtır?',['2','7','11'],0,'Asidik bölgede ayırt edici renk en alttaki pedde.'],
 ['3. ped lacivert, en üstteki ped turuncu. Hangi yüze bakılır?',['Ön yüz (0–7)','Arka yüz (7–14)','İkisi de olmaz'],1,'Lacivert ve turuncu üst ped bazik bölgede: pH 11.'],
 ['Okunan değer gerçek değerden bir birim farklı çıktı. Ne yaparsınız?',['Değeri olduğu gibi yazarım','Dört pedi tek tek skalayla yeniden karşılaştırırım','Şeridi yeniden daldırırım'],1,'Kullanılmış şerit yeniden daldırılmaz; dört ped dikkatle karşılaştırılır.']],
 bitti:function(){S().done.uyg=1}}
};
return {sayfa:'ph_pilot.html',hazir:'__ph',ad:'pH İNDİKATÖR ŞERİDİ',model:'4 ped · pH 0–14',adTam:'pH şeridinin',
 acl:'pH şeridini üç kısa bölümde, adım adım öğrenin. Sırayla ilerlemeniz önerilir; her bölüm 2–4 dakika sürer.',
 GM:{parts:'phtani',olc:'pholc',uyg:'phuyg'},AD:AD,ADI:ADI,DERS:DERS,SIRA:['phtani','pholc','phuyg'],
 senkron:function(s,o){if(o.phtani&&o.phtani.bitti)s.done.parts=1;if(o.pholc&&o.pholc.bitti)s.done.olc=1;if(o.phuyg&&o.phuyg.bitti)s.done.uyg=1}};
}

var C=null;[vorteks,terazi,ultra,santrifuj,pipet,su,spe,gaz,ph].some(function(f){var c=f();if(c.sayfa===SAYFA){C=c;return true}});
if(!C)return;
/* serbest kullanımda canlı uyarı kuralları: yanlış giden şey kesin dille panelde gösterilir */
var SK={
 /* terazi serbest kullanımı bir sınavdır: uyarı, halka ve not yok; yapılan her şey kaydedilir, ilk kayıttan sonra 📋 Rapor */
 'terazi_pilot.html':{yerlesim:'kontrol',sessiz:true,kur:function(){window.reset('free');var s=S();s.mode='use';s.lev={x:3,y:-1};s.cal=false;s.log=[];if(window.otBasla)window.otBasla();window.render()},
  ses:function(s){var o=window.serbestTartim&&window.serbestTartim.ot(),n=o?o.tartim.length:0;return s.pendingSave?'⏳ Kaydet’e basıldı: değer <b>● KARARLI</b> olunca kayıt alınacak'+(s.tL||s.tR?' (önce kapıyı kapat)':'')+'.':n?'<b>'+n+' kayıt</b> alındı. Raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin. Yeni tartım için raporda <b>🔄 Tartımı yenile</b>, bitince yine <b>Kaydet</b>.':'Serbest kullanım: uyarı yok, kendi bildiğin gibi çalış. Tartımı bitirince ekrandaki <b>Kaydet</b> tuşuna bas: kayıt alınır ve değerlendirme raporun açılır.'}},
 /* vorteks ve ultrasonik banyo serbest kullanımı da sessiz sınavdır: her karıştırma / her ultrason çalıştırması kaydedilir, ✅ İşi bitirdim ile rapor açılır */
 'vorteks_pilot.html':{yerlesim:'kontrol',sessiz:true,kur:function(){if(window.serbestKur)window.serbestKur()},
  ek:'<button class="bt sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()}},
  ses:function(s){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0;return n?'<b>'+n+' karıştırma</b> kaydedildi. Bitirince <b>✅ İşi bitirdim</b>: değerlendirme raporun açılır. Raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Serbest kullanım: uyarı yok, kendi bildiğin gibi çalış. Raftaki tüpleri karıştır; her karıştırma kaydedilir. Bitirince <b>✅ İşi bitirdim</b>’e bas: değerlendirme raporun açılır.'}},
 'ultra_pilot.html':{yerlesim:'kontrol',sessiz:true,kur:function(){if(window.serbestKur)window.serbestKur()},
  ek:'<button class="bt sbBitir" id="sbBitir">✅ İşi bitirdim · Raporu gör</button>',ekBagla:function(d){d.querySelector('#sbBitir').onclick=function(){if(window.serbestRapor)window.serbestRapor.ac()}},
  ses:function(s){var o=window.serbestRapor&&window.serbestRapor.ot(),n=o?o.kayit.length:0;return n?'<b>'+n+' ultrason çalıştırması</b> kaydedildi. Bitirince <b>✅ İşi bitirdim</b>: değerlendirme raporun açılır. Raporu soldaki <b>📋 Rapor</b> ile yeniden açabilirsin.':'Serbest kullanım: uyarı yok, kendi bildiğin gibi çalış. Görev: mobil faz şişesini degaze et. Her ultrason çalıştırması kaydedilir. Bitirince <b>✅ İşi bitirdim</b>’e bas: değerlendirme raporun açılır.'}},
 'santrifuj_pilot.html':{kural:function(s){var L=[],mx={ang:5000,mic:14000,buc:4500}[s.rotor]||5000,tol={ang:.5,mic:.15,buc:.5}[s.rotor]||.5;
   if(s.rpm>mx)L.push('Ayarlanan hız ('+s.rpm.toLocaleString('tr-TR')+' rpm) takılı rotorun sınırının üstünde (en fazla '+mx.toLocaleString('tr-TR')+' rpm). Bu ayarla çalıştırılmaz.');
   if(s.slots.some(Boolean)&&window.imb&&window.imb().m>tol)L.push('Rotor dengesiz ('+window.imb().m.toFixed(2).replace('.',',')+' g): tüpler karşılıklı ve eşit ağırlıkta olmalı; tek kalan tüpün karşısına denge tüpü koy.');
   if(s.tray.some(function(t){return (t.kind==='ea'||t.kind==='dcm')&&!t.vent}))L.push('Organik çözücülü tüplerin gazı alınmadı: santrifüjden önce kapak çeker ocakta yavaşça açılıp basınç alınır.');return L}}};
C.serbest=Object.assign({},SK[C.sayfa]||{},C.serbest||{});
/* eski ?gorev= bağlantıları ilgili bölüme yönlendirilir */
if(Q.get('gorev')&&C.GM[Q.get('gorev')]){Q.set('ders',C.GM[Q.get('gorev')]);Q.delete('gorev');location.replace(location.pathname+'?'+Q.toString());return}
var D=Q.get('ders')||'liste';
var DERS=C.DERS,SIRA=C.SIRA;
var L=DERS[D],ADIM=L?L.adim:[],SORU=L?L.soru:[];
/* "Sıra sende" adımı (sira:{adim, kritik, kucuk, bitti}): komut ve halka yok; 💡 İpucu ilk basışta sıradaki alt hedefi yazar,
   ikinci basışta halkayla gösterir. Kritik hata durdurur (↶ Geri al), küçük hatalar sonda karnede. Alt hedef = ok olmayan ilki. */
ADIM.forEach(function(a){if(!a.sira)return;var R=a.sira;
 a.ok=function(s){return (R.bitti?R.bitti(s):siraK(a,s)>=R.adim.length)&&!siraKritik(a,s)};
 a.hata=function(){var k=siraKritik(a,S());if(!k)return '';SR.kritik[k.id]=k;return '<b>Dur!</b> '+k.m+' Bir şey ters gitti. Neden olduğunu düşün (bulamazsan <b>💡 Neden durdum?</b>), sonra <b>↶ Geri al</b> ile geri dön ve düzelt.'};
 a.halka=function(s){if(kH)return ['#dGeri',0,0];if(SR.sev<2)return null;var g=R.adim[siraK(a,s)];if(!g||!g.halka)return null;return typeof g.halka==='function'?g.halka(s):g.halka}});

/* ---------- görünüm ---------- */
var css=document.createElement('style');
css.textContent=
'body.cders .mentor,body.cders #stepc,body.cders #tband,body.cders:not(.serbest) #side,body.cders:not(.serbest):not(.resOk) #res,body.cders .rot,body.cders #mTasks,body.cders #mParts,body.cders #mUse,body.cders:not(.serbest) #mPanel,body.cders #mReset,body.cders #egCubuk,body.cders #mHome,body.cders #hLab{display:none!important}'+
'body.cders.dk #dersK{display:none}body.cders.dk .stage{right:0}body.cders.dk #cv3{width:100vw!important}'+
'#dersX{position:absolute;top:10px;right:10px;width:30px;height:30px;border:0;border-radius:8px;background:#33444C;color:#EAF2F3;font:700 16px/1 "Source Sans 3",sans-serif;cursor:pointer;z-index:2}#dersX:hover{background:#40545D}'+
'#dersP .ust{padding-right:38px}'+
'#dersMini{display:none;position:fixed;z-index:21;left:12px;bottom:12px;border:0;border-radius:999px;padding:10px 16px;background:#2F7DE1;color:#fff;font:700 14px "Source Sans 3",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}body.cders.dk #dersMini{display:block}'+
'#dersP .uyari{background:#3A1416;color:#FFE1E1;border-radius:12px;padding:10px 12px;border-left:5px solid #E5484D;font-size:14.5px}#dersP .uyari b.nm{display:block;font:700 11px "IBM Plex Mono",monospace;color:#FF8A8A;letter-spacing:.08em;margin-bottom:4px}#dersP .uyari ul{margin:0 0 0 18px;display:grid;gap:4px}'+
'body.cders.serbest.sbk #dersK,body.cders.serbest.sbk #dersMini{display:none!important}body.cders.serbest.sbk.panel .stage{right:300px}body.cders.serbest.sbk.panel #cv3{width:calc(100vw - 300px)!important}body.cders.serbest.sbk:not(.panel) .stage{right:0}body.cders.serbest.sbk:not(.panel) #cv3{width:100vw!important}'+
'body.sbk #side{width:300px;padding:8px;font-size:13px;gap:8px}body.sbk #side h2{font-size:17px}body.sbk #side .sub{font-size:11px}body.sbk #side .bt{padding:6px 8px;font-size:12.5px}body.sbk #side .sideX{display:none}body.sbk .dsp{right:auto;left:96px;top:auto;bottom:12px;transform-origin:bottom left}'+
'#sbEk{display:grid;gap:7px;margin-top:4px;border-top:1px solid rgba(255,255,255,.12);padding-top:8px}#sbEk .sbNum{background:#1F9A97;color:#fff;font-weight:700}#sbEk .sbNumL{display:grid;gap:5px}#sbEk .sbNumL[hidden]{display:none}'+
'#sbEk .sbUy{background:#3A1416;color:#FFE1E1;border-radius:10px;padding:8px 10px;border-left:4px solid #E5484D;font-size:12.5px}#sbEk .sbUy b.nm{display:block;font:700 10px "IBM Plex Mono",monospace;color:#FF8A8A;letter-spacing:.08em;margin-bottom:3px}#sbEk .sbUy ul{margin:0 0 0 16px;display:grid;gap:3px}'+
'#sbEk .sbNot{background:#F1F6F7;color:#16242A;border-radius:10px;padding:8px 10px;border-left:4px solid #2BD9C0;font-size:12.5px;line-height:1.35}#sbEk .sbNot>b:first-child{display:block;font:600 10px "IBM Plex Mono",monospace;color:#1F9A97;letter-spacing:.08em;margin-bottom:2px}#sbEk [hidden]{display:none}'+
'body.sbk .sbGizle{display:none!important}#sbEk .sbVent{background:#B7791F;color:#fff;font-weight:700}#sbEk .sbVent[hidden]{display:none}'+
'#sbEk .sbSes{font-size:12.5px;color:#D7E4E7;line-height:1.4;background:#25333A;border-radius:10px;padding:8px 10px;border-left:4px solid #2BD9C0}'+
'#sbEk .sbBitir{background:#2DBE5B;color:#fff;font-weight:700}'+
'.snav .kdNav{background:#F2C230!important;color:#1E1A0A!important;font-weight:700;line-height:1.05}.snav .kdNav span{font-size:18px}.snav .kdNav small{display:block;font:600 10px "IBM Plex Mono",monospace;opacity:.85;margin-top:2px}'+
'.snav .kdNav.kilit{background:#3A3520!important;color:#E8D9A0!important}.snav .kdNav.yakinda{background:#2A3236!important;color:#9BB0B6!important}.snav .kdNav.acik{box-shadow:0 0 0 2px #FFE45C,0 0 14px rgba(242,194,48,.55)}'+
'#mKD.yuzen{position:fixed;left:14px;bottom:62px;z-index:30;border:0;border-radius:14px;padding:8px 14px;font:700 14px system-ui,sans-serif;cursor:pointer;display:grid;justify-items:center;box-shadow:0 4px 14px rgba(0,0,0,.3)}'+
'#mKD.yuzen.acik{background:#F2C230;color:#1E1A0A}#mKD.yuzen.kilit{background:#3A3520;color:#E8D9A0}#mKD.yuzen.yakinda{background:#2A3236;color:#9BB0B6}#mKD.yuzen small{font-size:10px}'+
'#dersP .kdLK{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center;text-align:left;background:#2A2716;border:1.5px solid #F2C230;border-left:6px solid #F2C230;padding:12px}#dersP .kdLK:hover{background:#353019}'+
'#dersP .kdLK .ki{font-size:24px}#dersP .kdLK b{display:block;font:700 18px "Barlow Condensed",sans-serif;letter-spacing:.02em;color:#FFE45C}#dersP .kdLK small{display:block;font:italic 500 13px "Source Serif 4",Georgia,serif;color:#F3E7B5}'+
'#dersP .kdLK em{display:block;font:600 11.5px "IBM Plex Mono",monospace;font-style:normal;color:#CFC08A;margin-top:4px}#dersP .kdLK.kilit{opacity:.8;background:#25333A;border-color:#5A5030}#dersP .kdLK.kilit b{color:#E8D9A0}#dersP .kdLK.yakinda{opacity:.6;background:#25333A;border-color:#3B4C53}#dersP .kdLK.yakinda b{color:#CFE0E4}'+
'.kdMakB{background:#FFF8DB!important;color:#3A3220!important;border-color:#EBD98A!important;font-weight:700}.kdDegB{background:#F2C230!important;color:#1E1A0A!important;border-color:#F2C230!important;font-weight:700}.kdDegB:disabled{opacity:.45;cursor:not-allowed}'+
'.kdTupK{display:grid;gap:6px;background:#16242A;border:1px solid #33444C;border-radius:10px;padding:8px 10px;font-size:13.5px;color:#EAF2F3}.kdTupK[hidden]{display:none}'+
'#mGeri:disabled{opacity:.45;cursor:default}#mGeri.yuzen{position:fixed;left:14px;bottom:14px;z-index:30;border:0;border-radius:999px;padding:9px 15px;font:700 14px system-ui,sans-serif;background:#2F7DE1;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'+
'#mRapor.yeni{animation:rkY 1.2s 2}@keyframes rkY{50%{background:#2BD9C0;color:#062126}}'+
'#raporK{position:fixed;inset:0;z-index:2147483100;background:rgba(5,10,12,.7);display:grid;place-items:start center;overflow:auto;padding:22px 12px}#raporK[hidden]{display:none}'+
'#raporK .rk{background:#fff;color:#16242A;border-radius:14px;max-width:820px;width:100%;padding:18px 20px;font:14.5px/1.45 "Source Sans 3",system-ui,sans-serif}'+
'#raporK h2{font:700 24px "Barlow Condensed",sans-serif;margin:0}#raporK h3{font:700 15px "Barlow Condensed",sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#1F6F8B;margin:14px 0 6px}'+
'#raporK .rkS{color:#4A5B62;font-size:13px}#raporK .rkB{float:right;display:flex;gap:6px;flex-wrap:wrap}#raporK .rkB button{border:0;border-radius:8px;padding:7px 12px;font-weight:700;cursor:pointer;background:#E3EBEE;color:#16242A}#raporK .rkB .rkP{background:#1F6F8B;color:#fff}#raporK .rkB .rkYen{background:#2DBE5B;color:#fff}'+
'#raporK .rkPuan{display:flex;align-items:baseline;gap:8px;border-left:6px solid;padding:6px 12px;margin-top:10px;background:#F4F8F9;border-radius:8px}#raporK .rkPuan b{font:700 40px "Barlow Condensed",sans-serif}#raporK .rkPuan em{font-style:normal;font-weight:700;margin-left:8px}'+
'#raporK ul{list-style:none;display:grid;gap:5px;padding:0;margin:0}#raporK li{display:grid;grid-template-columns:22px 1fr;gap:6px}#raporK li i{font-style:normal;font-weight:700;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:12px;color:#fff}#raporK li.ok i{background:#2DBE5B}#raporK li.no i{background:#E5484D}#raporK li.no span{color:#8E2A2E}'+
'#raporK .rkT{border:1px solid #D5DEE2;border-radius:10px;padding:8px 10px;margin-bottom:8px}#raporK .rkTh{display:flex;gap:10px;align-items:baseline;margin-bottom:6px;flex-wrap:wrap}#raporK .rkTh span{font:600 14px "IBM Plex Mono",monospace}#raporK .rkTh em{margin-left:auto;font-style:normal;font-weight:700;color:#1F6F8B}'+
'#raporK .rkN{margin-top:12px;font-size:12px;color:#6B7F86}#raporK .rkBos{color:#8E2A2E;font-weight:600}'+
'@media print{body.rkPrint>*:not(#raporK){display:none!important}body.rkPrint #raporK{position:static;background:none;padding:0}body.rkPrint .rkB{display:none!important}}'+
'#sbEk .sbDers{border:0;background:none;color:#9BB0B6;font:600 12.5px "Source Sans 3",sans-serif;cursor:pointer;padding:4px}'+
'@media (max-width:900px){body.cders.serbest.sbk.panel .stage{right:0;bottom:50dvh}body.cders.serbest.sbk.panel #cv3{width:100vw!important;height:50dvh!important}body.sbk #side{width:auto;max-height:50dvh}}'+
'body.cders .dsp{pointer-events:auto!important;cursor:move;transform:scale(.8);transform-origin:top right;touch-action:none;user-select:none;-webkit-user-select:none}body.cders .dsp.tasindi{transform-origin:top left}body.cders .dsp.sur{box-shadow:0 0 0 2px #2BD9C0,0 10px 26px rgba(0,0,0,.45)}'+
'body.cders.resOk #res:not(:empty):not([hidden]),body.cders.serbest #res:not(:empty):not([hidden]){display:block!important;position:fixed;left:96px;top:58px;right:auto;bottom:auto;transform:none;width:min(360px,calc(100vw - 110px));max-height:60vh;z-index:16;font-size:13px}'+
'body.cders #res .res,body.cders #res .card{padding:10px 12px}body.cders #res .big{font-size:17px}body.cders #res .resg{gap:10px}body.cders #res .resg svg{height:104px}body.cders.resOk:not(.serbest) #res #again{display:none}'+
'@media (max-width:900px){body.cders.resOk #res:not(:empty):not([hidden]),body.cders.serbest #res:not(:empty):not([hidden]){left:8px;top:56px;width:calc(100vw - 16px);max-height:34dvh}}'+
'#dersMini.uy{background:#C62828;animation:dersHal 1.1s infinite}'+
'#dersP .not{background:#F1F6F7;color:#16242A;border-radius:12px;padding:10px 12px;border-left:5px solid #2BD9C0;font-size:14.5px}#dersP .not b.nm{display:block;font:600 11px "IBM Plex Mono",monospace;color:#1F9A97;letter-spacing:.08em;margin-bottom:3px}'+

'body.cders #tip{visibility:hidden!important}'+
'body.cders .stage{right:390px}body.cders #cv3{width:calc(100vw - 390px)!important}'+
'#dersK{position:fixed;z-index:20;top:0;right:0;bottom:0;width:390px;overflow:auto;padding:14px;background:#1E2A30;box-shadow:-10px 0 30px rgba(0,0,0,.35)}'+
'@media (max-width:900px){body.cders .stage{right:0;bottom:46dvh}body.cders #cv3{width:100vw!important;height:54dvh!important}#dersK{top:auto;left:0;width:auto;height:46dvh;border-radius:16px 16px 0 0;padding:10px 12px}body.cders.dk .stage{bottom:0}body.cders.dk #cv3{height:100dvh!important}body.panel #dersMini{display:none!important}}'+
'#dersP{display:grid;gap:10px;min-width:0;grid-template-columns:minmax(0,1fr);font:15px/1.45 "Source Sans 3",system-ui,sans-serif;color:#D7E4E7}'+
'#dersP .ust{display:flex;justify-content:space-between;align-items:baseline;gap:8px}'+
'#dersP .ust b{font:700 19px "Barlow Condensed",sans-serif;color:#EAF2F3;letter-spacing:.02em}'+
'#dersP .ust span{font:600 11px "IBM Plex Mono",monospace;color:#9BB0B6;white-space:nowrap}'+
'#dersP .bol{display:flex;gap:4px}#dersP .bol i{flex:1 1 0;min-width:0;font:600 10px "IBM Plex Mono",monospace;font-style:normal;text-align:center;color:#6F858C;border-top:3px solid #33444C;padding-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'#dersP .bol i.g{border-color:#2DBE5B;color:#8FE0A8}#dersP .bol i.s{border-color:#2BD9C0;color:#EAF2F3}'+
'#dersP .ask{background:#F1F6F7;color:#16242A;border-radius:12px;padding:11px 13px;border-left:5px solid #F2B632;font-size:16px}'+
'#dersP .ask.tamam{border-left-color:#2DBE5B;background:#E6F6EB}'+
'#dersP .ask.kotu{border-left-color:#F07C1F;background:#FFF1E2}'+
'#dersP .ask small{display:block;margin-top:5px;color:#B3261E;font-weight:600;font-size:13.5px}'+
'#dersP .canli{font:600 13px "IBM Plex Mono",monospace;color:#7CF2D8;background:#16242A;border-radius:10px;padding:8px 10px;white-space:pre-line;line-height:1.5}'+
'#dersP .kart{background:#25333A;border-radius:12px;padding:12px 13px;display:grid;gap:8px}'+
'#dersP .kart h4{font:700 18px "Barlow Condensed",sans-serif;color:#2BD9C0;letter-spacing:.02em;margin:0}'+
'#dersP .kart .dg{font:600 13px "IBM Plex Mono",monospace;color:#F2B632}'+
'#dersP .kart dl{display:grid;gap:7px;margin:0}#dersP .kart dt{font:600 10.5px "IBM Plex Mono",monospace;letter-spacing:.08em;color:#9BB0B6}#dersP .kart dd{margin:0}'+
'#dersP .kart ul{margin:0 0 0 18px;display:grid;gap:3px}#dersP .kart p{margin:0}#dersP .kart p+p,#dersP .kart p+ul,#dersP .kart ul+p{margin-top:7px}'+
'#dersP .alt{display:flex;gap:8px;flex-wrap:wrap}'+
'#dersP button{border:0;border-radius:10px;padding:10px 14px;font:700 14.5px "Source Sans 3",system-ui,sans-serif;background:#33444C;color:#EAF2F3;cursor:pointer}'+
'#dersP button.p{background:#2F7DE1;flex:1}#dersP button:disabled{opacity:.4;cursor:default}'+
'#dersP button.is{background:#F2B632;color:#2A2000;flex:1;touch-action:none;user-select:none;-webkit-user-select:none}'+
'#dersP button.ince{flex:1;background:none;color:#9BB0B6;font-weight:600;font-size:13px;padding:4px}'+
'#dersP .sec{display:grid;gap:6px}#dersP .sec button{text-align:left;font-weight:600}'+
'#dersP .sec button.d{background:#1F7A3D}#dersP .sec button.y{background:#8E2A2E}'+
'#dersP .acl{font-size:13.5px;color:#B9CBD0}'+
'#dersP .liste{display:grid;gap:8px}'+
'#dersP .liste button{display:grid;grid-template-columns:30px 1fr auto;gap:10px;align-items:center;text-align:left;background:#25333A;padding:12px}'+
'#dersP .liste button:hover{background:#2D3E46}#dersP .liste .no{width:30px;height:30px;border-radius:50%;background:#33444C;display:grid;place-items:center;font:700 13px "IBM Plex Mono",monospace}'+
'#dersP .liste button.bitti .no{background:#2DBE5B;color:#062126}'+
'#dersP .liste b{display:block;font:700 17px "Barlow Condensed",sans-serif;letter-spacing:.02em}#dersP .liste small{display:block;font-weight:400;font-size:13px;color:#B9CBD0;line-height:1.35}'+
'#dersP .liste em{font:600 11px "IBM Plex Mono",monospace;font-style:normal;color:#7FDCD0;white-space:nowrap}'+
'#dersP .sraB{display:block;font:700 12px "IBM Plex Mono",monospace;color:#B7791F;letter-spacing:.1em;margin-bottom:3px}'+
'#dersP .sraN{display:block;margin-top:5px;font-size:12.5px;color:#5B6B71}'+
'#dersP .sraA{display:grid;gap:5px;background:#25333A;border-radius:12px;padding:8px 10px}#dersP .sraA>b{font:600 10.5px "IBM Plex Mono",monospace;letter-spacing:.08em;color:#9BB0B6}#dersP .sraA button.is{flex:1 1 45%;font-size:13px;padding:8px 8px}'+
'#dersP button.sraI{background:#3A3520;color:#FFE45C;font-weight:700;font-size:14.5px;padding:10px}#dersP .sraY{font-size:30px;letter-spacing:4px}#dersP .sraK dd ul{margin:0 0 0 16px}#dersP button.sraD{display:inline;flex:none;padding:0 4px;color:#7FDCD0;text-decoration:underline}'+
'#dersP .liste button.sira{border:1.5px solid #B7791F}'+
'#dersHalka{position:fixed;z-index:12;pointer-events:none;border-radius:50%;border:4px solid #F2B632;box-shadow:0 0 0 3px rgba(242,182,50,.25),0 0 22px rgba(242,182,50,.9);transform:translate(-50%,-50%);animation:dersHal 1.1s infinite;display:none}'+
'@keyframes dersHal{0%,100%{opacity:.55;scale:.92}50%{opacity:1;scale:1.06}}'+
'@media (prefers-reduced-motion:reduce){#dersHalka{animation:none}}';
document.head.appendChild(css);

function kayit(){try{var o=oku();o[D]={bitti:1,puan:puan,soru:SORU.length,t:Date.now()};localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
var bolumler=[];ADIM.forEach(function(a){if(bolumler.indexOf(a.bolum)<0)bolumler.push(a.bolum)});
function cikis(){return L?'<div class="alt"><button class="ince" id="dListe">☰ Bölümler</button></div>':''}
function cikisBagla(){var l=P.querySelector('#dListe');if(l)l.onclick=function(){ac('liste')}}

/* ---------- serbest kullanım: aynı sayfada, görevsiz ---------- */
function serbestBasla(){SERB=true;window.__serbest=true;
 if(KDG){var pl=document.querySelector('.hdr .pill');if(pl)pl.textContent=ZQ?'TAM PROTOKOL · '+ZQ+' · '+(KDG.zincirAdi||'').split(' · ')[0].replace('Adım ','ADIM '):'KENDİNİ DENE · '+KDG.id}
 else try{var q=new URLSearchParams(location.search);q.delete('ders');q.delete('gorev');q.set('serbest','1');history.replaceState(null,'',location.pathname+'?'+q.toString())}catch(e){}
 document.body.classList.add('serbest');var h=document.getElementById('dersHalka');if(h)h.style.display='none';
 if(C.serbest&&C.serbest.kur)C.serbest.kur();else{window.reset('free');S().mode='use';window.render()}
 NOT='';serbestCiz();
 if(C.serbest.yerlesim==='kontrol'){document.body.classList.add('sbk','panel');var mp=document.getElementById('mPanel');if(mp)mp.classList.add('on');kontrolEk()}else kucult(innerWidth<=900);
 dispatchEvent(new Event('resize'));
 if(!SUT)SUT=setInterval(function(){if(!SERB||!P)return;var s=S();if(!s)return;if(C.serbest.yenile)C.serbest.yenile(P,s);var L=C.serbest.kural&&!C.serbest.sessiz?C.serbest.kural(s):[],h=L.map(function(x){return '<li>'+x+'</li>'}).join('');
  var ek=document.getElementById('sbEk');if(ek&&C.serbest.ekYenile)C.serbest.ekYenile(ek,s);
  var ss=document.getElementById('sbSes');if(ss&&C.serbest.ses){var sh=C.serbest.ses(s);if(ss.innerHTML!==sh)ss.innerHTML=sh}
  var u=document.getElementById('sbUy')||P.querySelector('#dUy');if(u&&h!==SUH){SUH=h;u.innerHTML=h?'<b class="nm">⚠ DİKKAT</b><ul>'+h+'</ul>':'';u.hidden=!h;if(h&&document.body.classList.contains('dk')){var mi=document.getElementById('dersMini');if(mi)mi.classList.add('uy')}}if(!h){var m2=document.getElementById('dersMini');if(m2)m2.classList.remove('uy')}},400)}
var SUT=null,SUH='';
function serbestCiz(){
 P.innerHTML='<div class="ust"><b>'+C.ad+' · SERBEST</b><span>'+C.model+'</span></div>'+
  '<div class="kart"><h4>Serbest kullanım</h4><div><p>Görev yok: cihazı istediğiniz gibi kullanın. Cihazın parçalarına tıklayarak ya da soldaki <b>⚙ Kontroller</b> panelinden çalıştırabilirsiniz.</p><p>Paneli sağ üstteki <b>—</b> ile küçültüp cihaza tam ekran bakabilirsiniz.</p></div></div>'+
  (C.serbest&&C.serbest.html||'')+
  '<div class="uyari" id="dUy" hidden></div>'+
  '<div class="not" id="dNot"'+(NOT?'':' hidden')+'><b class="nm">'+MAD+'</b><span id="dNotT">'+NOT+'</span></div>'+
    '<div class="alt"><button class="ince" id="dListe">☰ Bölümler (rehberli ders)</button></div>';
 P.querySelector('#dListe').onclick=function(){ac('liste')};if(C.serbest&&C.serbest.bagla)C.serbest.bagla(P)}
/* sayfanın kendi uzman notları (gizli mentor balonu) serbest kullanımda panele yansıtılır */
function notIzle(){var y=document.getElementById('say');if(!y||!window.MutationObserver)return;new MutationObserver(function(){if(!SERB)return;NOT=y.innerHTML;['dNot','sbNot'].forEach(function(id){var n=document.getElementById(id),t=n&&n.querySelector('.nt');if(n&&t){t.innerHTML=NOT;n.hidden=!NOT}})}).observe(y,{childList:true,characterData:true,subtree:true})}
/* serbest kullanım (kontrol düzeni): bilgi paneli yok; sağda küçültülmüş Kontroller paneli, altında Numune seç, uyarılar ve uzman notu */
function dspKur(){var e=document.getElementById('dsp');if(!e||e.dataset.sur)return;e.dataset.sur=1;e.title='Sürükleyerek istediğin yere taşı';var K2='toksilab_dsp_'+SAYFA,dr=null;
 var koy=function(fx,fy){var par=e.offsetParent||e.parentElement;if(!par)return;var W=par.clientWidth,H=par.clientHeight,w=e.offsetWidth*.8,h=e.offsetHeight*.8;var x=Math.max(4,Math.min(W-w-4,fx*W)),y=Math.max(4,Math.min(H-h-4,fy*H));
  ['left','top'].forEach(function(k,i){e.style.setProperty(k,(i?y:x)+'px','important')});['right','bottom'].forEach(function(k){e.style.setProperty(k,'auto','important')});e.classList.add('tasindi')};
 /* taşınmış ekran kayıtlı yerine konur; Kontroller paneli açıksa ve ekran panelin altında kalıyorsa panelin yanına (dar ekranda üstüne) kayar, panel kapanınca yerine döner */
 var yerlestir=function(){var o=null;try{o=JSON.parse(localStorage.getItem(K2)||'null')}catch(_){}if(!o)return;koy(o.x,o.y);
  var sd=document.getElementById('side');if(!sd||!document.body.classList.contains('panel')||getComputedStyle(sd).display==='none')return;
  var s=sd.getBoundingClientRect(),r=e.getBoundingClientRect(),par=(e.offsetParent||e.parentElement).getBoundingClientRect();
  if(r.right<=s.left||r.left>=s.right||r.bottom<=s.top||r.top>=s.bottom)return;
  var nx=s.left-8-r.width;if(nx>=par.left+4){e.style.setProperty('left',(nx-par.left)+'px','important');return}
  var ny=s.top-8-r.height;if(ny>=par.top+4)e.style.setProperty('top',(ny-par.top)+'px','important')};
 var yT=null,yGec=function(){clearTimeout(yT);yT=setTimeout(yerlestir,360)};
 setTimeout(yerlestir,300);addEventListener('resize',yGec);
 if(window.MutationObserver)new MutationObserver(yGec).observe(document.body,{attributes:true,attributeFilter:['class']});
 e.addEventListener('pointerdown',function(ev){var r=e.getBoundingClientRect(),par=(e.offsetParent||e.parentElement).getBoundingClientRect();dr={dx:ev.clientX-r.left,dy:ev.clientY-r.top,par:par};e.classList.add('sur');try{e.setPointerCapture(ev.pointerId)}catch(_){}ev.preventDefault();ev.stopPropagation()});
 e.addEventListener('pointermove',function(ev){if(!dr)return;var P2=dr.par;koy((ev.clientX-dr.dx-P2.left)/P2.width,(ev.clientY-dr.dy-P2.top)/P2.height)});
 var bit=function(){if(!dr)return;dr=null;e.classList.remove('sur');var par=e.offsetParent||e.parentElement;try{localStorage.setItem(K2,JSON.stringify({x:parseFloat(e.style.left)/par.clientWidth,y:parseFloat(e.style.top)/par.clientHeight}))}catch(_){}};
 e.addEventListener('pointerup',bit);e.addEventListener('pointercancel',bit);
 e.addEventListener('dblclick',function(){try{localStorage.removeItem(K2)}catch(_){}['left','top','right','bottom'].forEach(function(k){e.style.removeProperty(k)});e.classList.remove('tasindi')})}
function kontrolEk(){var side=document.getElementById('side');if(!side||document.getElementById('sbEk'))return;var c=side.querySelector('.card')||side;var d=document.createElement('div');d.id='sbEk';
 var nl=C.serbest.numune||[];d.innerHTML=(nl.length?'<button class="bt sbNum" id="sbNumB">🧪 Numune seç ▾</button><div class="sbNumL" id="sbNumL" hidden>'+nl.map(function(n){return '<button class="bt" data-num="'+n[0]+'">'+n[1]+'</button>'}).join('')+'</div>':'')+
  (C.serbest.ek||'')+(C.serbest.sessiz?'<div class="sbSes" id="sbSes">'+(C.serbest.ses?C.serbest.ses(S()):'')+'</div>':'<div class="sbUy" id="sbUy" hidden></div><div class="sbNot" id="sbNot" hidden><b>'+MAD+'</b><span class="nt"></span></div>')+'<button class="sbDers" id="sbDers">'+(C.serbest.donus?C.serbest.donus[0]:'☰ Rehberli derse dön')+'</button>';
 c.appendChild(d);var L2=d.querySelector('#sbNumL');
 if(L2)d.querySelector('#sbNumB').onclick=function(){L2.hidden=!L2.hidden};
 d.querySelectorAll('[data-num]').forEach(function(b){b.onclick=function(){var m=C.serbest.numuneSec(b.dataset.num);if(!m)L2.hidden=true;else{NOT=m;var n=document.getElementById('sbNot');if(n){n.querySelector('.nt').innerHTML=m;n.hidden=false}}}});
 d.querySelector('#sbDers').onclick=C.serbest.donus?C.serbest.donus[1]:function(){ac('liste')};if(C.serbest.ekBagla)C.serbest.ekBagla(d);
 /* tüp listesi ve elle denge tüpü düğmeleri serbest kullanımda gösterilmez (denge tüpü rafa kendiliğinden gelir) */
 ['tray','balp'].forEach(function(id){var e=document.getElementById(id);if(!e)return;e.classList.add('sbGizle');var pr=e.previousElementSibling;if(pr&&pr.classList.contains('sub')&&id==='tray')pr.classList.add('sbGizle')})}
/* ortak serbest kullanım raporu (vorteks, ultrasonik banyo): sayfa kayıtları hazırlar, burada gösterilir.
   R = {baslik, kayitAd, kayitlar:[{ad,deger,puan,k:[[ok,iyi,kotu]]}], bitirme:[[ok,iyi,kotu]], puan, bos, not, sure, yenileAd, yenile} */
function raporDugme(fn){var b=document.getElementById('mRapor');if(!b){b=document.createElement('button');b.id='mRapor';b.innerHTML='<span>📋</span>Rapor';b.title='Serbest kullanım değerlendirme raporu';var nav=document.querySelector('.snav');if(nav)nav.appendChild(b)}b.onclick=fn;b.classList.add('yeni');setTimeout(function(){b.classList.remove('yeni')},2400)}
function raporGoster(R){var nt=R.puan>=90?['Çok iyi','#1F7A3A']:R.puan>=75?['İyi','#2F7DE1']:R.puan>=60?['Geliştirilmeli','#B85C00']:['Yeniden çalışılmalı','#C62828'];
 var ik=function(x){return '<li class="'+(x[0]?'ok':'no')+'"><i>'+(x[0]?'✓':'✗')+'</i><span>'+(x[0]?x[1]:x[2])+'</span></li>'};
 var o=document.getElementById('raporK');if(!o){o=document.createElement('div');o.id='raporK';document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o)o.hidden=true})}
 o.hidden=false;o.innerHTML='<div class="rk"><div class="rkB">'+(R.yenile?'<button class="rkYen" id="rkY">🔄 '+R.yenileAd+'</button>':'')+'<button class="rkP" id="rkP">🖨 Yazdır</button><button id="rkX">Kapat</button></div>'+
  '<h2>'+R.baslik+'</h2><div class="rkS">'+new Date().toLocaleString('tr-TR')+' · süre '+R.sure+' dk · '+R.kayitlar.length+' kayıt</div>'+
  '<div class="rkPuan" style="border-color:'+nt[1]+'"><b style="color:'+nt[1]+'">'+R.puan+'</b><span>/ 100</span><em style="color:'+nt[1]+'">'+nt[0]+'</em></div>'+
  '<h3>'+R.kayitAd+'</h3>'+(R.kayitlar.length?R.kayitlar.map(function(x,i){return '<div class="rkT"><div class="rkTh"><b>'+(i+1)+'. '+x.ad+'</b><span>'+x.deger+'</span><em>'+x.puan+' puan</em></div><ul>'+x.k.map(ik).join('')+'</ul></div>'}).join(''):'<p class="rkBos">'+R.bos+'</p>')+
  (R.bitirme&&R.bitirme.length?'<h3>İşi bitirme</h3><ul>'+R.bitirme.map(ik).join('')+'</ul>':'')+
  '<p class="rkN">'+R.not+'</p></div>';
 o.querySelector('#rkX').onclick=function(){o.hidden=true};var y=o.querySelector('#rkY');if(y)y.onclick=function(){R.yenile();o.hidden=true};
 o.querySelector('#rkP').onclick=function(){document.body.classList.add('rkPrint');window.print();setTimeout(function(){document.body.classList.remove('rkPrint')},400)}}
window.__raporGoster=raporGoster;window.__raporDugme=raporDugme;
/* paneli küçült / aç */
function kucult(on){var b=document.body;b.classList.toggle('dk',!!on);if(!on&&b.classList.contains('panel')){b.classList.remove('panel');var m=document.getElementById('mPanel');if(m)m.classList.remove('on')}
 var mi=document.getElementById('dersMini');if(mi)mi.textContent=SERB?'📝 Kendini Dene paneli':'📘 Ders panelini aç';setTimeout(function(){dispatchEvent(new Event('resize'))},30)}

/* ---------- Kendini Dene: sol menüde düğme, bölüm listesinde kart, görev paneli ---------- */
function kdAc(el){if(!KDC)return;var d=window.KD.durum(KDC);if(d.acik)window.KD.liste(KDC.id);else window.KD.kilitMesaj(KDC.id,el)}
function kdDugme(){if(!KDC)return;var d=window.KD.durum(KDC),b=document.getElementById('mKD');
 if(!b){b=document.createElement('button');b.id='mKD';b.onclick=function(){kdAc(b)};var nav=document.querySelector('.snav');if(nav)nav.appendChild(b);else{b.classList.add('yuzen');document.body.appendChild(b)}}
 b.className='kdNav '+(d.yakinda?'yakinda':d.acik?'acik':'kilit')+(b.classList.contains('yuzen')?' yuzen':'');b.title=d.yakinda?'Kendini Dene: makale görevleri yakında':d.acik?'Kendini Dene: gerçek bir makaledeki adımı tezgâhta uygula':'Kendini Dene: dersleri bitirince açılır ('+d.biten+'/'+d.toplam+')';
 b.innerHTML='<span>'+(d.acik?'📝':'🔒')+'</span>Kendini Dene'+(d.yakinda?'<small>Yakında</small>':d.acik?'':'<small>'+(d.zincir&&d.biten===d.toplam?'öteki dersler':d.biten+'/'+d.toplam)+'</small>')}
function kdKart(){if(!KDC)return '';var d=window.KD.durum(KDC);
 return '<button class="kdLK '+(d.yakinda?'yakinda':d.acik?'acik':'kilit')+'" id="dKD"><span class="ki">'+(d.acik?'📝':'🔒')+'</span><span><b>Kendini Dene</b><small>Gerçek bir makaledeki adımı tezgâhta uygula</small><em>'+
  (d.yakinda?'Yakında: makale görevleri hazırlanıyor':d.zincir?(d.acik?'🔗 Tam protokol · '+(d.gBiten?'✓ tamamlandı':'açık'):d.biten<d.toplam?'Tüm dersleri tamamlayınca açılır ('+d.biten+'/'+d.toplam+')':'Tam protokol: öteki cihazların dersleri de bitmeli'):d.acik?d.gBiten+'/'+d.gToplam+' makale tamamlandı':'Tüm dersleri tamamlayınca açılır ('+d.biten+'/'+d.toplam+')')+'</em></span></button>'}
function kdSerbest(g){var c=KDC,ad=c.ad.toLocaleLowerCase('tr-TR'),K=window.KD_CIHAZ;
 return {yerlesim:'kontrol',sessiz:true,kur:function(){K.kur(g)},
  ses:function(){return (ZQ?window.KD.zincirSerit(ZQ,g.id)+'<b>🔗 Tam protokol</b> · '+g.zincirAdi+'<br>Makaledeki işaretli '+(g.cihaz==='pipet'?'adımları':'adımı')+' uygula; bitince <b>✅ Bu adımı bitir</b>.':'<b>'+g.id+'</b> · '+g.ad+'<br>Makaledeki işaretli '+(g.cihaz==='pipet'?'adımları':'adımı')+' uygula; bitince <b>✅ Değerlendir</b>.')+'<br><span style="opacity:.8">'+K.durum()+'</span>'},
  ek:'<button class="bt kdMakB" id="kdMakB">📄 Makaleyi göster</button><div class="kdTupK" id="kdTupK" hidden></div><button class="bt kdDegB" id="kdDegB" disabled title="'+(K.bekleMetni||'Önce '+ad+' işlemini tamamlayın')+'">'+(ZQ?'✅ Bu adımı bitir':'✅ Değerlendir')+'</button>',
  ekBagla:function(d){d.querySelector('#kdMakB').onclick=function(){window.KD.makale(g.id,{gorevde:true,zincir:ZQ||null})};
   d.querySelector('#kdDegB').onclick=function(){if(!K.degerlenir())return;
    if(ZQ){window.KD.onay('Bu adımı bitirmek istiyor musun?','Evet, adımı bitir',function(){window.KD.zincirAdimBitti(ZQ,g.id,K.degerlendir(),K.zincirCikti?K.zincirCikti():null)},'Örneklerin bıraktığın hâliyle sıradaki tezgâha gider; bu adıma geri dönemezsin. Puanını zincirin sonunda göreceksin.');return}
    window.KD.onay('Görevi bitirip değerlendirmek istiyor musun?','Evet, değerlendir',function(){window.KD.rapor(g.id,K.degerlendir())})}},
  ekYenile:function(d){var b=d.querySelector('#kdDegB');if(b){var ok=K.degerlenir();b.disabled=!ok;b.title=ok?'Görevi bitir ve puan raporunu aç':(K.bekleMetni||'Önce '+ad+' işlemini tamamlayın')}
   var t=K.tup(),k=d.querySelector('#kdTupK');if(!k)return;var key=t?t.id+'|'+t.cap:'';if(k.dataset.k===key)return;k.dataset.k=key;k.hidden=!t;if(!t){k.innerHTML='';return}
   k.innerHTML='<span>'+(t.baslik||'Elindeki tüp')+': <b>'+t.n+'</b> · '+t.info+'</span><div class="acts">'+(t.etiket?(t.cap?'<button class="bt" data-kp="gev">'+t.etiket[1]+'</button>':'<button class="bt" data-kp="sik">'+t.etiket[0]+'</button>'):'<button class="bt" data-kp="sik">🔒 Kapağı sık</button><button class="bt" data-kp="gev">'+(t.vida?'🔩 Kapağı gevşet':'🔓 Kapağı aç')+'</button>')+'</div>';
   k.querySelectorAll('[data-kp]').forEach(function(x){x.onclick=function(){var u=K.tup();if(!u)return;if(x.dataset.kp==='sik')K.kapakSik(u.id);else K.kapakGevset(u.id)}})},
  donus:ZQ?['🔗 Tam protokol',function(){window.KD.zincir(ZQ)}]:['☰ Makale listesi',function(){window.KD.liste(c.id)}]}}
function liste(){
 var o=oku(),h='<div class="ust"><b>'+C.ad+'</b><span>'+C.model+'</span></div>';
 h+='<div class="acl">'+C.acl+'</div><div class="liste">';
 SIRA.forEach(function(id,k){var d=DERS[id],b=o[id]&&o[id].bitti;
  h+='<button data-d="'+id+'" class="'+(b?'bitti':'')+(d.adim.some(function(a){return a.sira})?' sira':'')+'"><span class="no">'+(b?'✓':k+1)+'</span><span><b>'+d.ad+'</b><small>'+d.ozet+'</small></span><em>'+(b&&o[id].yildiz?yildizY(o[id].yildiz)+'<br>':'')+(b?'Tekrarla':'Başla ›')+'</em></button>'});
 P.innerHTML=h+'</div>'+kdKart()+mkart('bekle','Merhaba, ben <b>'+(MK?MK.ad:'')+'</b>! Bir bölüm seç; derste yanında olacağım.')+cikis();cikisBagla();
 var kk=P.querySelector('#dKD');if(kk)kk.onclick=function(){kdAc(kk)};
 P.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){ac(b.dataset.d)}})}

function aciklama(a){
 if(!a.b&&!a.html&&!a.ne)return '';
 var h='<div class="kart">'+(a.b?'<h4>'+(typeof a.b==='function'?a.b():a.b)+'</h4>':'');
 if(a.html)h+='<div>'+(typeof a.html==='function'?a.html():a.html)+'</div>';
 else h+='<dl>'+[['NEDİR?',a.ne],['NE İŞE YARAR?',a.neden],['DİKKAT',a.yanlis]].filter(function(x){return x[1]}).map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>';
 return h+'</div>'}
function ciz(){
 var a=ADIM[i],bi=bolumler.indexOf(a.bolum),h='';
 h+='<div class="ust"><b>'+L.baslik+'</b><span>'+(i+1)+' / '+ADIM.length+'</span></div>';
 h+='<div class="bol">'+bolumler.map(function(b,k){return '<i class="'+(k<bi?'g':k===bi?'s':'')+'">'+b+'</i>'}).join('')+'</div>';
 if(a.test){h+=test()}
 else if(a.sira){siraSR();h+=gecti?siraKarne(a):siraPanel(a)}
 else{
  var bek=!!a.ask&&!gecti;
  var km=gecti&&a.kotu?a.kotu(S()):!gecti&&a.dur?a.dur(S()):'';
  if(km)h+='<div class="ask kotu">⚠ '+km+(a.kotuGeri?'<div class="alt" style="margin-top:8px"><button class="is" id="dKotu">↺ '+a.kotuGeri[0]+'</button></div>':'')+'</div>';
  else if(a.ask)h+='<div class="ask'+(gecti?' tamam':kH&&uyari?' kotu':'')+'">'+(gecti?(a.bekle?'✓ Açıklamayı okuyun, sonra devam edin.':'✓ Doğru. Açıklamayı okuyun, sonra devam edin.'):a.ask)+(uyari?'<small>'+uyari+'</small>':'')+'</div>';
  else if(uyari)h+='<div class="ask"><small style="margin-top:0">'+uyari+'</small></div>';
  if(bek&&a.canli)h+='<div class="canli" id="dCanli"></div>';
  if(bek&&a.tut)h+='<div class="alt"><button class="is" id="dTut">✋ Bastır (basılı tutun)</button></div>';
  if(bek&&a.azIpucu&&!ipucuDurum().acik)h+='<div class="alt"><button class="ince" id="dIpucu">💡 İpucu göster</button></div>';
  if(bek&&a.dugme)h+='<div class="alt">'+dugmeler(a).map(function(d,k){return '<button class="is" data-dg="'+k+'">'+(typeof d[0]==='function'?d[0](S()):d[0])+'</button>'}).join('')+'</div>';
  if(!a.ask||gecti)h+=aciklama(a);
  var gd=geriDurum();h+='<div class="alt"><button id="dGeri" class="geriAl"'+(gd?'':' disabled')+'>'+(gd==='al'?'↶ Geri al':'‹ Geri')+'</button><button class="p" id="dIleri"'+(a.ask&&!gecti?' disabled':'')+'>Devam ›</button></div>'}
 h+=mkart.apply(null,ruh(a))+cikis();P.innerHTML=h;cikisBagla();canli();
 var g=P.querySelector('#dGeri'),n=P.querySelector('#dIleri');
 if(g)g.onclick=geriAl;if(n)n.onclick=function(){adimKaydi();git(i+1)};
 var kb=P.querySelector('#dKotu');if(kb)kb.onclick=kotuGeri;
 var nb=P.querySelector('#dNeden');if(nb)nb.onclick=function(){var k=siraKritik(ADIM[i],S());if(!k)return;SR.neden[k.id]=1;SR.ipucu++;ciz()};
 var ib=P.querySelector('#dIpucu');if(ib)ib.onclick=a.sira?siraIpucu:function(){ipucuDurum().acik=true;ciz()};
 P.querySelectorAll('.sraD').forEach(function(b){b.onclick=function(){ac(b.dataset.ders)}});
 var t=P.querySelector('#dTut');if(t){t.addEventListener('pointerdown',function(e){e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(_){}window.startPress()});['pointerup','pointercancel'].forEach(function(ev){t.addEventListener(ev,function(){window.endPress()})})}
 P.querySelectorAll('[data-dg]').forEach(function(b){b.onclick=function(){if(GY){GY.once();GY.eylem()}dugmeler(a)[+b.dataset.dg][1]();if(dugmeler(a).some(function(d){return typeof d[0]==='function'}))ciz()}});
 P.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){if(cevap!==null)return;cevap=+b.dataset.c;if(cevap===SORU[sn][2])puan++;ciz()}});
 var sd=P.querySelector('#dSoru');if(sd)sd.onclick=function(){sn++;cevap=null;if(sn>=SORU.length){kayit();if(L.bitti)L.bitti();kdDugme();if(KDC&&window.KD.tebrikGerek(KDC.id))setTimeout(function(){window.KD.tebrik(KDC.id)},700)}ciz()};
 var tk=P.querySelector('#dTekrar');if(tk)tk.onclick=function(){ac(D)};
 var sr=P.querySelector('#dSonraki');if(sr)sr.onclick=function(){ac(sr.dataset.d)};
 if(matchMedia('(max-width:900px)').matches)document.getElementById('dersK').scrollTop=0}
/* maskotun ruh hâli ve sözü: görev bekliyor → halkaya bakar; hata → düşünür; geçti → sevinir */
function ruh(a){
 if(a.kocT!=null&&!gecti&&window.speKoc){var k=window.speKoc(a.kocT),ss=S(),lx=ss&&ss.log&&ss.log[0],sp=lx&&!lx.info&&ss.time-lx.t<150?(lx.ciddi?'':'⚠ ')+lx.msg:'';return [sp?'yanlis':k.ops?'bekle':k.h?'bak':'bekle',(sp?'<b style="color:#B3261E">'+sp+'</b><br>':'')+k.is]}
 if(a.test){if(sn>=SORU.length)return ['dogru','Tebrikler! Bölümü bitirdin.'];if(cevap===null)return ['bekle','Soruyu dikkatle oku, sonra yanıtla.'];return cevap===SORU[sn][2]?['dogru','Doğru!']:['yanlis','Olmadı; doğru yanıt işaretlendi. Açıklamayı oku.']}
 if(a.sira){if(gecti){var yn=siraYildiz();return [yn===1?'bak':'dogru',yn===3?'Muhteşem! Tek başına, hatasız yaptın.':yn===2?'Aferin, bitirdin! Karnene bak.':'Bitirdin. Karnedeki notlara bak, sonra yeniden dene.']}
  if(kH)return ['yanlis','Dur! Bir şey ters gitti. Ne olduğuna bak, sonra <b>↶ Geri al</b> ile düzelt.'];
  if(SR.sev>=2)return ['bak','<b>Sarı halka</b> nereye dokunacağını gösteriyor.'];if(SR.sev===1)return ['bak','İpucunu oku. Hâlâ bulamazsan bir daha <b>💡</b>’ye bas.'];
  return ['bak','Sıra sende! Ne yapacağını biliyorsun. Takılırsan <b>💡 İpucu</b>.']}
 if(!gecti&&a.dur){var dm=a.dur(S());if(dm)return ['yanlis','Damlama oldu: bu aktarım sayılmaz. <b>↺ '+a.kotuGeri[0]+'</b> ile yeniden dene.']}
 if(uyari&&!gecti)return kH?['yanlis','Bu sık yapılan bir hata. Ne olduğunu gör, sonra <b>↶ Geri al</b> ile düzelt.']:['yanlis','Hmm… İpucunu okuyup bir daha dene.'];
 if(a.ask&&!gecti&&a.azIpucu&&ipucuDurum().acik&&!uyari)return ['bak','<b>Sarı halka</b> nereye dokunacağını gösteriyor.'];
 if(a.ask&&!gecti&&a.azIpucu&&!ipucuDurum().acik)return ['bak','Bu adımda halka yok: ne yapacağını görev metninden bul. Takılırsan <b>💡 İpucu göster</b>.'];
 if(a.ask&&!gecti&&a.bekle)return ['bekle','Biraz bekle: cihaz çalışıyor. Bitince adım kendiliğinden geçer.'];
 if(a.ask&&!gecti&&!a.halka&&a.dugme)return ['bak','Görevi yap: paneldeki <b>düğmeyi</b> kullan.'];
 if(a.ask&&!gecti)return ['bak','Görevi yap: yanıp sönen <b>sarı halka</b> nereye dokunacağını gösterir.'];
 if(gecti&&a.kotu){var km=a.kotu(S());if(km)return ['yanlis',km+(a.kotuGeri?' <b>↺ '+a.kotuGeri[0]+'</b> ile yeniden dene.':'')]}
 if(gecti)return ['dogru','Harika! Açıklamayı oku, sonra <b>Devam</b>’a bas.'];
 return ['bekle','Açıklamayı oku; hazırsan <b>Devam</b>’a bas.']}
function dugmeler(a){return typeof a.dugme[0]==='string'?[a.dugme]:a.dugme}
function canli(){var a=ADIM[i],e=P.querySelector('#dCanli');if(e&&a.canli)e.textContent=a.canli(S());
 if(a&&a.kocT!=null&&!gecti&&MK){var r=ruh(a),m=P.querySelector('.mskYer .mskKart'),p=m&&m.querySelector('p');if(p&&p.innerHTML!==r[1]){p.innerHTML=r[1];var x=m.querySelector('.msk');if(x)MK.durum(x,r[0])}}}
function test(){
 if(sn>=SORU.length){var k=SIRA.indexOf(D),sonra=SIRA[k+1];
  return '<div class="kart"><h4>Bölüm tamamlandı</h4><div class="dg">'+puan+' / '+SORU.length+' doğru</div><div><p><b>'+L.ad+'</b> bölümünü bitirdiniz.</p>'+(puan<SORU.length?'<p>Yanlış yanıtladığınız konular için bölümü yeniden izleyebilirsiniz.</p>':'')+(sonra?'<p>Sıradaki bölüm: <b>'+DERS[sonra].ad+'</b>.</p>':'<p>'+C.adTam+' bütün bölümlerini tamamladınız.</p>')+'</div></div><div class="alt"><button id="dTekrar">↺ Baştan</button><button class="p" id="dSonraki" data-d="'+(sonra||'liste')+'">'+(sonra?'Sonraki bölüm ›':'Bölümler ›')+'</button></div>'}
 var s=SORU[sn],h='<div class="kart"><h4>Soru '+(sn+1)+' / '+SORU.length+'</h4><div>'+s[0]+'</div><div class="sec">';
 s[1].forEach(function(c,k){h+='<button data-c="'+k+'" class="'+(cevap===null?'':k===s[2]?'d':k===cevap?'y':'')+'">'+c+'</button>'});
 h+='</div>'+(cevap!==null?'<div class="acl">'+(cevap===s[2]?'✓ Doğru. ':'✗ Doğru yanıt işaretlendi. ')+s[3]+'</div>':'')+'</div>';
 if(cevap!==null)h+='<div class="alt"><button class="p" id="dSoru">'+(sn+1<SORU.length?'Sonraki soru ›':'Sonucu gör ›')+'</button></div>';
 return h}
/* ---------- geri al (geri_al.js) ----------
   Her işlemden önce cihazın durumu ve dersin yeri (adım, geçti mi) saklanır. "↶ Geri al" son işlemi geri alır;
   o adımda geri alınacak işlem kalmayınca "‹ Geri" bir önceki ekrana döner (Devam'a basılan an).
   Geri alınan adımın görevi yeniden istenir. Serbest kullanımda aynı yığın "↶ Geri al" düğmesiyle çalışır. */
var GY=null,GAD=null;
/* geri alındıktan sonra sayfanın S dışında tuttuğu küçük pencereler: terazide ayak penceresi kapanır (adım onu açmayı ister) */
var SONRA={'terazi_pilot.html':function(){var f=document.getElementById('fpop');if(f)f.hidden=true},'pipet_pilot.html':function(){if(window.__adimDegisti)window.__adimDegisti()}};
var YOKSAY={'su_pilot.html':{R:1,wet:1},'pipet_pilot.html':{air:1},'ultra_pilot.html':{act:1},'santrifuj_pilot.html':{lidA:1,temp:1},'terazi_pilot.html':{disp:1,hand:1,stat:1},'gaz_pilot.html':{lp:1,hp:1,p:1,pigP:1},'spe_pilot.html':{time:1,p:1,flow:1,gaugeL:1,gaugeR:1,arm:1}};
function geriKur(){
 var G=window.GERIAL;if(!G||GY)return;var ad=window.__geriAdaptor||{},yok=ad.yoksay||YOKSAY[SAYFA]||null;GAD=ad;
 /* seen, part: parçanın üstüne gelince (fareyle) işaretlenir; tek başına bir işlem sayılmaz */
 yok=Object.assign({seen:1,part:1},yok||{});
 var al=ad.al||function(){return G.klon(S())},koy=ad.koy||function(k){G.yerinde(S(),G.klon(k))},ayni=ad.ayni||function(k){return G.esit(k,S(),yok)};
 GY=G.Yigin({
  al:function(){return {s:al(),d:SERB||!L?null:{i:i,gecti:gecti}}},
  ayni:function(k){return ayni(k.s)&&(!k.d||(k.d.i===i&&k.d.gecti===gecti))},
  onemli:function(k){return !!k.d&&(k.d.i!==i||k.d.gecti!==gecti)},
  koy:function(k){koy(k.s);
   GIRIS++;if(k.d){i=k.d.i;gecti=k.d.gecti;UST=i;ustG=gecti;uyari='';hataM='';kH=false;SONP=null}
   try{if(window.render)window.render()}catch(e){}var so=ad.sonra||SONRA[SAYFA];if(so)try{so()}catch(e){}
   if(!SERB&&L)ciz()},
  mesgul:ad.mesgul||function(){var s=S();return !!(s&&(s.busy||s.anim))}});
 /* dokunuştan hemen sonra düğmenin yazısı güncellenir (yavaş makinede tik seyrek çalışabilir) */
 ['pointerup','keyup'].forEach(function(n){document.addEventListener(n,function(){setTimeout(geriGuncelle,40)},true)});
 G.dinle(GY,{kisayol:function(){geriAl()},disla:function(t){
  if(t.closest('.geriAl,#mGeri,#dersMini,#dersX,#raporK,.snav,#sbDers,#mRapor,#kdO,#kdBalon'))return true;
  if(t.closest('#dersK'))return !t.closest('[data-dg],#dTut');
  return false}});
 /* sayfa bir işleme izin verdiyse (sahnede bir parçaya dokunuldu) bu dokunuş bir işlemdir */
 var iz=window.__izin;window.__izin=function(h){var r=iz(h);if(r&&GY)GY.eylem();return r}
 geriDugmeEk();
 /* testler için (tests/dersler.js, GERI=1) */
 window.__geri={kopya:function(){return al()},ayni:function(k){return ayni(k)},durum:geriDurum,say:function(){return GY.say()},mesgul:function(){return GY.mesgul()}}}
/* Devam'a basıldı: şimdiki ekran geri dönülecek yer olarak saklanır */
function adimKaydi(){if(!GY||!L)return;GY.isle();var k=GY.kopya();k.t='adim';GY.ekle(k)}
/* 'al': son işlem bu adımda (↶ Geri al) · 'geri': önceki ekrana dönülür (‹ Geri) · '': geri alınacak bir şey yok */
function geriDurum(){if(!GY)return '';var u=GY.ust();if(!u)return '';return u.t==='adim'||(u.d&&u.d.i!==i)?'geri':'al'}
function geriAl(){if(!GY)return;
 if(GY.mesgul()){if(SERB){NOT='Hareket bitince geri alabilirsin.';var n=document.getElementById('sbNot')||document.getElementById('dNot');if(n){var t=n.querySelector('.nt')||n.querySelector('#dNotT');if(t)t.innerHTML=NOT;n.hidden=false}}else{uyari='Hareket sürüyor; bitince geri alabilirsin.';ciz()}return}
 var a0=ADIM&&ADIM[i],i0=i;GY.geri();
 /* adım geriTam(s) derse: kontrollü hatanın bütün izleri gidene kadar (aynı adımda) geri almayı sürdür; tek basış yeter */
 for(var gn=0;gn<6&&a0&&a0.geriTam&&i===i0&&a0.geriTam(S())&&GY.say()>0;gn++)GY.geri();
 geriGuncelle()}
function kotuGeri(){var a=ADIM[i];if(!GY||!a||!a.kotuGeri)return;if(GY.mesgul()){uyari='Hareket sürüyor; bitince yeniden dene.';ciz();return}var h=a.kotuGeri[1](ADIM);
 for(var n=0;n<300&&GY.say()>0&&(i>h||(i===h&&gecti));n++)if(!GY.geri())break;
 /* hedef adımın başında kopya yoksa (önceki adımın Devam ekranına dönüldü) hedef adıma geç */
 if(i<h)git(h);geriGuncelle();ciz()}
/* düğmelerin yazısı ve etkinliği (panel her işlemde yeniden çizilmediği için tik içinde güncellenir) */

function geriGuncelle(){if(!GY)return;var d=geriDurum();
 document.querySelectorAll('.geriAl').forEach(function(b){if(b.id==='dGeri'){var y=d==='al'?'↶ Geri al':'‹ Geri';if(b.textContent!==y)b.textContent=y}if(b.disabled!==!d)b.disabled=!d})}
/* serbest kullanımda "↶ Geri al" üst menü çubuğunda (Rapor düğmesinin yanında) durur; çubuk yoksa sol altta */
function geriDugmeEk(){if(!SERB||document.getElementById('mGeri'))return;var b=document.createElement('button');b.id='mGeri';b.className='geriAl';b.title='Son işlemi geri al';b.innerHTML='<span>↶</span>Geri al';b.disabled=true;b.onclick=geriAl;
 var nav=document.querySelector('.snav');if(nav)nav.insertBefore(b,document.getElementById('mRapor'));else{b.classList.add('yuzen');document.body.appendChild(b)}}
function git(n){if(n<0||n>=ADIM.length)return;GIRIS++;
 if(n<=UST&&i<UST){while(n<UST&&ADIM[n].oto)n++;i=n;gecti=n<UST?!!ADIM[n].ask:ustG;uyari='';hataM='';kH=false;ciz();return}
 ['tupTip','adTip','kpop'].forEach(function(id){var t=document.getElementById(id);if(t)t.hidden=true});if(window.__adimDegisti)try{window.__adimDegisti()}catch(e){}
 i=n;UST=Math.max(UST,n);ustG=false;gecti=false;uyari='';hataM='';kH=false;SONP=null;ciz()}
function tamam(){var a=ADIM[i];if(a.oto){git(i+1);return}if(window.__adimDegisti)try{window.__adimDegisti()}catch(e){}gecti=true;if(i===UST)ustG=true;uyari='';if(a.sira){siraSR();siraTik(a,S());siraKaydet()}ciz()}/* son durumdaki küçük hatalar da karneye girsin */
function tik(){
 if(GY)geriGuncelle();
 if(SERB)return;var a=ADIM[i],s=S();if(!s||!a||a.test)return;
 if(s.mode!==L.mod){s.mode=L.mod;window.render()}
 if(a.ask&&!gecti){
  if(a.ok&&a.ok(s)){tamam();return}
  if(a.hata){var m=a.hata();if(m!==hataM){hataM=m;uyari=m;kH=!!m&&m.indexOf('↶ Geri al')>=0;ciz()}}
  if(a.sira)siraTik(a,s);
  if(a.dur){var dm=!!a.dur(s);if(dm!==durM){durM=dm;ciz()}}
  canli()}}
var durM=false;
/* parça tanıma: sayfanın kendi (gizlenmiş) açıklama balonundan hangi parçaya dokunulduğu okunur */
function parcaTik(){
 if(SERB)return;var a=ADIM[i];if(!a||!a.parca||gecti)return;
 setTimeout(function(){var t=document.getElementById('tip'),b=t&&!t.hidden&&t.querySelector('b');if(!b)return;var id=C.AD[b.textContent];if(!id)return;
  if(a.parca.indexOf(id)>=0){tamam()}else{uyari='Burası: <b>'+C.ADI[id]+'</b>. Yanıp sönen halkanın gösterdiği yere tıklayın.';ciz()}},30)}
/* yanıp sönen halka: sahnedeki nesnenin ekrandaki yerine konur */
function halka(){
 var a=L&&ADIM[i],y=null;
 if(!SERB&&a&&a.halka&&a.ask&&!gecti&&window.scrOf&&(kH||ipucuVar(a))){try{y=typeof a.halka==='function'?a.halka(S()):a.halka}catch(e){y=null}}
 var liste=!y?[]:Array.isArray(y[0])?y:[y];
 if(C.odak&&liste.length)try{C.odak(liste.map(function(q){return q[0]}))}catch(e){}
 while(HK.length<liste.length){var e=document.createElement('div');e.className='dersHalka2';e.style.cssText='position:fixed;z-index:12;pointer-events:none;border:4px solid #F2B632;box-shadow:0 0 0 3px rgba(242,182,50,.25),0 0 22px rgba(242,182,50,.9);transform:translate(-50%,-50%);animation:dersHal 1.1s infinite;display:none';document.body.appendChild(e);HK.push(e)}
 HK.forEach(function(h,k){var q=liste[k];if(!q){h.style.display='none';return}
  try{var p,w,hh;if(q[0].charAt(0)==='#'){var r=document.querySelector(q[0]).getBoundingClientRect();if(!r.width)throw 0;p=[r.left+r.width/2,r.top+r.height/2];w=r.width+16;hh=r.height+16}else{p=window.scrOf(q[0]);w=hh=q[2]}
   h.style.display='block';h.style.borderRadius=q[0].charAt(0)==='#'?'12px':'50%';h.style.left=p[0]+'px';h.style.top=(p[1]+q[1])+'px';h.style.width=w+'px';h.style.height=hh+'px'}catch(e){h.style.display='none'}});
 requestAnimationFrame(halka)}
var HK=[];
/* sayfa için: öğrenci şu an açıklama kartını mı okuyor (görev yok ya da görev bitti, Devam bekleniyor). Pipet: DCM damlama sayacı durur */
window.__dersOkuma=function(){var a=L&&!SERB&&ADIM&&ADIM[i];return !!a&&!a.test&&(!a.ask||gecti)};
/* azalan ipucu: adımda azIpucu:1 varsa halka başta görünmez; öğrenci IPUCU_GECIKME_SN saniye bir şey yapmazsa, IPUCU_YANLIS
   kez yanlış yere tıklarsa ya da "💡 İpucu göster"e basarsa çıkar (adım değişince sıfırlanır) */
var IPUCU_GECIKME_SN=15,IPUCU_YANLIS=2,IP={i:-1,g:-1,t0:0,yanlis:0,acik:false};
function ipucuDurum(){if(IP.i!==i||IP.g!==GIRIS)IP={i:i,g:GIRIS,t0:Date.now(),yanlis:0,acik:false};return IP}
function ipucuVar(a){if(!a.azIpucu)return true;var p=ipucuDurum();if(!p.acik&&(p.yanlis>=IPUCU_YANLIS||Date.now()-p.t0>IPUCU_GECIKME_SN*1000)){p.acik=true;var b=document.getElementById('dIpucu');if(b)b.hidden=true;setTimeout(ciz,0)}return p.acik}
document.addEventListener('pointerdown',function(e){if(!e.target.closest||!e.target.closest('#dIpucu'))ipucuDurum().t0=Date.now()},true);
/* Sıra sende durumu: k şimdiki alt hedef, sev ipucu basamağı (0 yok, 1 yazı, 2 halka), ipucu basış sayısı, alt hedef başına en yüksek basamak,
   kritik ve küçük hatalar (geri alınsa da karnede kalır) */
var SR={i:-1,k:-1,sev:0,ipucu:0,ipK:{},kritik:{},kucuk:{}};
function siraSR(){if(SR.i!==i)SR={i:i,k:-1,sev:0,ipucu:0,ipK:{},kritik:{},kucuk:{},neden:{}};return SR}
function siraK(a,s){var L2=a.sira.adim;for(var k=0;k<L2.length;k++){if(!L2[k].ok(s))return k}return L2.length}
function siraKritik(a,s){var L2=a.sira.kritik||[];for(var k=0;k<L2.length;k++){if(L2[k].kosul(s))return L2[k]}return null}
function siraTik(a,s){siraSR();var k=siraK(a,s);if(k!==SR.k){SR.k=k;SR.sev=0;ciz()}
 (a.sira.kucuk||[]).forEach(function(x){if(!SR.kucuk[x.id]&&x.kosul(s))SR.kucuk[x.id]=x});
 /* duzelir: kritik hata (ör. tüpteki hacim) öğrenci düzeltince karnede küçük hataya döner */
 (a.sira.kritik||[]).forEach(function(x){var k=SR.kritik[x.id];if(x.duzelir&&k&&!x.kosul(s)){delete SR.kritik[x.id];SR.kucuk[x.id]={id:x.id,ders:x.ders,kotu:k.kotu+' Sonra düzeltildi.'}}})}
function siraIpucu(){var a=ADIM[i];siraSR();if(SR.sev>=2)return;SR.sev++;SR.ipucu++;SR.ipK[SR.k]=Math.max(SR.ipK[SR.k]||0,SR.sev);ciz()}
function siraYildiz(){var h=Object.keys(SR.kritik).length+Object.keys(SR.kucuk).length;return h?1:SR.ipucu?2:3}
function yildizY(n){return '⭐'.repeat(n)+'<span style="opacity:.3">'+'⭐'.repeat(3-n)+'</span>'}
function siraPanel(a){var s=S(),g=a.sira.adim[SR.k],h='';
 h+='<div class="ask"><b class="sraB">✋ SIRA SENDE</b>'+a.ask+'<span class="sraN">Arada <b>Devam</b> yok: bütün iş bitince karnen kendiliğinden açılır.</span>'+(uyari?'<small>'+uyari+'</small>':'')+'</div>';
 if(a.canli)h+='<div class="canli" id="dCanli"></div>';
 if(a.dugme)h+='<div class="sraA"><b>ARAÇLAR</b><div class="alt">'+dugmeler(a).map(function(d,k){return '<button class="is" data-dg="'+k+'">'+(typeof d[0]==='function'?d[0](s):d[0])+'</button>'}).join('')+'</div></div>';
 if(SR.sev>=1&&g)h+='<div class="not"><b class="nm">💡 İPUCU</b>'+(typeof g.ipucu==='function'?g.ipucu(s):g.ipucu)+(SR.sev>=2?(g.halka?'<br><i>Sarı halka nereye tıklayacağını gösteriyor.</i>':''):'')+'</div>';
 /* kritik hatada 💡 nedeni söyler (ipucu sayılır); söylenmeden önce yalnız "Dur!" */
 var kk=kH?siraKritik(a,s):null;
 if(kk){if(SR.neden[kk.id])h+='<div class="not"><b class="nm">💡 NEDEN DURDUN?</b>'+kk.kotu+' <b>↶ Geri al</b> ile hatadan önceki ana dön.</div>';
  else h+='<div class="alt"><button class="ince sraI" id="dNeden">💡 Neden durdum? (ipucu sayılır)</button></div>'}
 if(!kH&&g&&SR.sev<2)h+='<div class="alt"><button class="ince sraI" id="dIpucu">'+(SR.sev?'💡 Daha fazla ipucu: nereye tıklayacağımı göster':'💡 İpucu')+'</button></div>';
 var gd=geriDurum();h+='<div class="alt"><button id="dGeri" class="geriAl"'+(gd?'':' disabled')+'>'+(gd==='al'?'↶ Geri al':'‹ Geri')+'</button></div>';
 return h}
function siraKarne(a){var n=siraYildiz(),R=a.sira,kendi=[],ipli=[];var s9=S();R.adim.forEach(function(g,k){if(!g.ok(s9))return;/* yapılmadan biten adım listelenmez */(SR.ipK[k]?ipli:kendi).push(g.ad+(SR.ipK[k]===2?' (halkayla)':''))});
 var hata=[].concat(Object.keys(SR.kritik).map(function(k){return SR.kritik[k]}),Object.keys(SR.kucuk).map(function(k){return SR.kucuk[k]}));
 var h='<div class="kart sraK"><h4>Karne</h4><div class="sraY">'+yildizY(n)+'</div><p>'+(n===3?'Harika! Hiç ipucu almadan ve hatasız bitirdin.':n===2?'Hatasız bitirdin; '+SR.ipucu+' kez ipucu aldın. Bir dahaki sefere ipucusuz dene.':'Bitirdin, ama yolda hata yaptın. Aşağıdaki notlara bak ve yeniden dene.')+'</p>';
 if(kendi.length)h+='<dl><div><dt>✓ KENDİN YAPTIKLARIN</dt><dd><ul>'+kendi.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></dd></div>';else h+='<dl>';
 if(ipli.length)h+='<div><dt>💡 İPUCUYLA YAPTIKLARIN</dt><dd><ul>'+ipli.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></dd></div>';
 if(hata.length)h+='<div><dt>⚠ DİKKAT ET</dt><dd><ul>'+hata.map(function(x){return '<li>'+x.kotu+(x.ders&&DERS[x.ders]?' <button class="ince sraD" data-ders="'+x.ders+'">↺ '+DERS[x.ders].ad+'</button>':'')+'</li>'}).join('')+'</ul></dd></div>';
 h+='</dl></div>';var k2=SIRA.indexOf(D),sonra=SIRA[k2+1];
 return h+'<div class="alt"><button id="dTekrar">↺ Tekrar dene</button><button class="p" id="dSonraki" data-d="'+(sonra||'liste')+'">'+(sonra?'Sonraki bölüm ›':'Bölümler ›')+'</button></div>'}
function siraKaydet(){try{var o=oku(),e=o[D]||{},n=siraYildiz();o[D]={bitti:1,yildiz:Math.max(n,e.yildiz||0),son:n,t:Date.now()};localStorage.setItem(LS,JSON.stringify(o))}catch(e){}
 if(L.bitti)try{L.bitti()}catch(e){}kdDugme();if(KDC&&window.KD&&window.KD.tebrikGerek(KDC.id))setTimeout(function(){window.KD.tebrik(KDC.id)},900)}
/* rehberli derste her adımda yalnız o adımın parçasıyla etkileşim (sayfa onHot içinde sorar) */
window.__izin=function(h){if(SERB||!L)return true;var a=ADIM[i];if(!a||a.test||!a.ask||gecti)return false;if(!a.izin)return true;
 return a.izin.some(function(p){return h===p||h.indexOf(p+':')===0})};
window.__izinUyari=function(){var a=ADIM[i];if(a&&a.azIpucu)ipucuDurum().yanlis++;uyari=!a||!a.ask||gecti?'Bu adımda cihazla işlem yapılmaz: önce açıklamayı okuyup <b>Devam</b>’a basın.':'Bu adımda o parçayla işlem yapılmaz. Yanıp sönen sarı halkanın gösterdiği yere tıklayın.';hataM=uyari;kH=false;ciz()};
function basla(){
 if(!window[C.hazir]||!window.S||!window.scrOf||!window.GERIAL||(!window.KD&&KDB++<55)){setTimeout(basla,150);return}
 document.body.classList.add('cders');if(C.sonucKarti)document.body.classList.add('resOk');document.documentElement.classList.remove('dersOn');
 var K=document.createElement('div');K.id='dersK';P=document.createElement('div');P.id='dersP';K.appendChild(P);document.body.appendChild(K);
 var X=document.createElement('button');X.id='dersX';X.title='Paneli küçült';X.textContent='—';X.onclick=function(){kucult(true)};K.appendChild(X);
 var Mi=document.createElement('button');Mi.id='dersMini';Mi.textContent='📘 Ders panelini aç';Mi.onclick=function(){kucult(false)};document.body.appendChild(Mi);
 /* serbest kullanımda Kontroller açılınca ders paneli yer açmak için küçülür */
 if(window.MutationObserver)new MutationObserver(function(){if(document.body.classList.contains('panel')&&!document.body.classList.contains('dk'))kucult(true)}).observe(document.body,{attributes:true,attributeFilter:['class']});
 notIzle();dspKur();
 var H=document.createElement('div');H.id='dersHalka';document.body.appendChild(H);
 /* önceki bölümlerin kaydı sayfanın görev durumuna da işlenir (eğitim modülü takibi için) */
 var o=oku(),s=S();C.senkron(s,o);if(C.kur)C.kur();
 KDC=window.KD?window.KD.sayfaCihaz(SAYFA):null;
 /* tek cihaz görevleri gizliyse (KD_VERI.tekGizli) yalnız zincir adımı ya da ?tek=1 (testler) görev açar; yoksa Kendini Dene listesi */
 if(KDQ&&KDQ!=='liste'&&KDC&&!ZQ&&window.KD.veri.tekGizli&&Q.get('tek')!=='1')KDQ='liste';
 if(KDQ&&KDQ!=='liste'&&KDC){var g=window.KD.gorev(KDQ);
  /* zincir adımı: yalnız sıradaki adım açılır (yoksa zincir paneli); görev, defterdeki örneklerle (g.zincir.ornek) kurulur */
  if(ZQ&&g){var zd=window.KD.zincirDurum(ZQ);if(!zd||!zd.acik||window.KD.zincirSiradaki(ZQ)!==KDQ){var zz=ZQ;ZQ='';g=null;KDQ='';setTimeout(function(){if(zd)window.KD.zincir(zz);else location.href='index.html#kendini'},700)}
   else{g=window.KD.zincirGorev(ZQ,KDQ);var za=zd.Z.adimlar.filter(function(a){return a.gorev===KDQ})[0];g.zincirAdi='Adım '+(zd.adim+1)+'/'+zd.Z.adimlar.length+' · '+za.ad}}
  if(g&&g.cihaz===KDC.id&&(window.KD.durum(KDC).acik||Q.get('tek')==='1')&&window.KD_CIHAZ){KDG=g;SERB=true;C.serbest=kdSerbest(g)}}
 kdDugme();
 if(SERB){serbestBasla();geriKur();setInterval(tik,120);return}
 if(KDQ&&KDC)setTimeout(function(){if(window.KD.durum(KDC).acik)window.KD.liste(KDC.id);else window.KD.kilitMesaj(KDC.id,document.getElementById('mKD'))},700);
 if(!L){s.mode='parts';window.render();liste();dispatchEvent(new Event('resize'));if(!KDQ&&KDC&&window.KD.tebrikGerek(KDC.id))setTimeout(function(){window.KD.tebrik(KDC.id)},900);return}
 if(L.once)L.once(s);window.reset(L.gorev||'free');s=S();s.mode=L.mod;if(L.kur)L.kur();window.render();
 var cv=document.querySelector(C.tuval||'#cv3 canvas');if(cv)cv.addEventListener('pointerup',parcaTik);
 git(0);geriKur();setInterval(tik,120);requestAnimationFrame(halka);dispatchEvent(new Event('resize'))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',basla);else basla();
})();