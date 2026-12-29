// Civora istemcisi 2026-12-29-051f7fae-d0c7a795 (ek_95_meydan.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("meydan/meydan",{async ac(kap){let sc=null,d=null,kapandi=!1,yer=null,dinleBirak=null,sonTellal,hedefeDonuldu=!1;const kart=MeydanSahnesi.ac();kart.oyunKamerasi(!0);let oyunEk=null,yalniz=null;
const benimUlke=()=>Durum.v.ozet?.character?.citizenship??null;let ms=null,kanalBirak=null,kalp=null,kalpMs=0,durumZaman=null,sonEylem=0,giriyor=null,dbEylem=!1;const kisiler=new Map,yuruS={son:0,pencere:0,
n:0,bekleyen:null,zaman:null},kol={v:[0,0],aktif:!1,zaman:null,gonderZaman:null,engel:!1};let benYerel=null;const benimki=()=>ms?kisiler.get(ms.presence_id)??null:null,senlik=meydanSenlik({d:()=>d,ms:()=>ms,
kisiler,kart,benimki:()=>benimki(),yuruIste:(x,z)=>yuruIste(x,z),yuruHedef:()=>yuruS.hedef??null,benHiz:()=>benHiz(),eylemYap:e=>eylemYap(e),durumIste:()=>durumIste(),tazele:()=>tazele(),kapandi:()=>kapandi,
tazeSenlik:async()=>{const x=await Sunucu.cagir("square_scene").catch(()=>null);!kapandi&&x&&d&&x.region_id===d.bolge&&(d.senlik=meydanSenlikVerisi(x.fair??null))}});let evcilim=null;const YAKIN_NEDEN={
friend:\u00E7("Arkada\u015F\u0131n"),party:\u00E7("Partinden"),unit:\u00E7("Birli\u011Finden")},YAKIN_IK={friend:"heart",party:"flag",unit:"shield"};let yakin={people:[],waiting:null,an:0},yakinIstek=null,
yakinYeniden=!1,yakinGidiyor=!1,sehirEv={bolge:null,evler:[],isletmeler:[],an:0},evIstek=null;const yakinBekliyor=()=>yakin.waiting&&!yakin.waiting.free?yakin.waiting:null,evcilYuruyenler=()=>(evcilim?.
pets??[]).filter(p=>evcilYuruyen(p.species));async function evcilYukle(){const x=await Sunucu.cagir("pets").catch(()=>null);kapandi||!x||(evcilim=x,kisilerYaz())}const donusKapisi=MeydanYolu.donusAl();
let ilkGiris=!0,kapiNiyet=null,girinceHamle=null,akis={kartlar:[],gundem:{etiketler:[],one:null},gazete:[],gunluk:null,kus:null},yan={kapsam:"all",posts:[],kurallar:null,yeni:0},listeAcik=!1;try{listeAcik=
localStorage.getItem("civora.meydan.liste")==="1"}catch{}let hediye=null;async function hediyeYukle(zorla=!1){if(!(!zorla&&hediye?.day===new Date().toISOString().slice(0,10)))try{hediye=await Sunucu.cagir(
"guide_gift")}catch{}}const hediyeRehberi=()=>hediye?.on&&!hediye.claimed&&!(typeof Hamle=="object"&&Hamle.ilkGun)?hediye.giver??null:null;function sahneVerisi(){const burada=new Set([...kisiler.values()].
filter(k=>!k.hidden&&k.character_id).map(k=>k.character_id)),mh=macHali();return{...d,...akis,gazete:[akis.gunluk,...akis.gazete].filter(Boolean).slice(0,3),cay:d.cay.filter(m=>!m.kimlik||!burada.has(
m.kimlik)),oyuncuSayi:kisiler.size,kapiListe:meydanKapilari(d,benimUlke()),kapiYer:ms?.rule?.doors??null,kapiHedef:kapiNiyet?.kapi??null,hediyeRehber:hediyeRehberi(),macHali:mh,macSus:meydanMacSusu(d.
mac,mh),macRenk:d.mac?meydanMacRenk(d.mac):null,arabaUrun:ms?.play?.cart?.item??null,karOrtu:meydanHava(d.bolge)?.kar??0,afisler,mudavimler:ms&&!d.yolda?Mudavim.liste(d.bolge,unluSaat()):[],unlu:d.yolda?
null:unluBurada(d.bolge,unluSaat())}}let saatFarki=0,unluSon;const unluSaat=()=>Date.now()+saatFarki;function unluKonus(id){unluBurada(d?.bolge,unluSaat())===id?UnluKart.konus(id,{t:unluSaat(),tepki:kart.
unluTepki}):tost(\u00E7("Az \xF6nce ba\u015Fka bir \u015Fehre yola \xE7\u0131kt\u0131."),"star")}let mudavimDilimi;function unluBak(){if(!d||kapandi)return;const dilim=Math.floor(unluSaat()/9e5);yalniz?.
yaz(),ms&&dilim!==mudavimDilimi&&(mudavimDilimi!=null&&kart.yaz(sahneVerisi()),mudavimDilimi=dilim);const x=d.yolda?null:unluBurada(d.bolge,unluSaat());if(x!==unluSon){const ilk=unluSon===void 0;unluSon=
x,ilk||kart.yaz(sahneVerisi())}if(UnluGiris.hedef&&ms){const id=UnluGiris.al();setTimeout(()=>{!kapandi&&!$(".perde")&&unluKonus(id)},900)}}const macHali=()=>d?.mac?meydanMacHali(d.mac,Date.now()+(d.macFark??
0),kulupZaman()):null;function rehberMac(){const h=macHali();if(!h||h.evre==="iptal")return null;const biz=h.biz==="b"?d.mac.away:d.mac.home,rakip=h.biz==="b"?d.mac.home:d.mac.away;return{kulup:biz?.name??
"",rakip:rakip?.name??"",saat:saatKisa(d.mac.starts_at),evre:h.evre,skor:`${h.skor[0]}\u2013${h.skor[1]}`,sonuc:h.sonuc}}function macFormaHtml(){const m=d.mac;return!m||m.wearing?m?.wearing?`<p class=\
"meydan-mac-forma">${\u00E7("Forman\u0131 giydin; taraftarlar\u0131n aras\u0131ndas\u0131n.")}</p>`:"":m.my_kit?`<p class="meydan-mac-forma"><button class="dugme altin kucuk-d" data-meydan-git="forma"\
>${ikon("shirt")}${\u00E7("Forman\u0131 giy")}</button></p>`:`<p class="meydan-mac-forma"><button class="dugme ikincil kucuk-d" data-meydan-git="kulup">${ikon("shirt")}${\u00E7("Forma al")}</button></\
p>`}let formaIstek=!1;async function macFormaGiy(){const m=d.mac;if(!m?.my_kit||formaIstek)return;const kulup=m.side==="b"?m.away?.id:m.home?.id;formaIstek=!0;try{const l=await Sunucu.cagir("my_look"),
v=await Sunucu.yap("look_save",{p_look:{...l?.look??varsayilanGorunus(l?.name??""),forma:kulup}});if(typeof Gorunus=="object"&&v?.character_id&&Gorunus.yaz(v.character_id,{character_id:v.character_id,
look:v.look,country_id:v.country_id,rank:v.rank}),kapandi)return;d.mac={...d.mac,wearing:!0},tost(\u00E7("Forman\u0131 giydin. Ma\xE7 g\xFCn\xFCn kutlu olsun!"),"shirt"),durumIste(),tazeCiz()}catch(e){
tost(hataMetni(e),"circle-alert")}finally{formaIstek=!1}}let macSon=null,macYoklama=0,macIstek=!1;function macAdim(){if(kapandi||document.hidden||!d?.mac){macSon=null;return}const h=macHali();if(!h)return;
const renk=meydanMacRenk(d.mac),k=`${d.mac.id}|${h.evre}|${h.skor.join("-")}|${h.dakika}|${d.mac.wearing?1:0}`;if(macSon&&macSon.id===d.mac.id){if(h.goller>macSon.goller&&h.evre!=="once"){const yeni=(d.
mac.goals??[]).filter(g=>Number(g.t)<=h.el).slice(macSon.goller);for(const g of yeni)kart.macGol(g.s===h.biz,renk);const son=yeni.at(-1);if(son){const atan=son.s==="a"?d.mac.home:d.mac.away;tost(son.s===
h.biz?\u00E7("GOL! {kulup} \xB7 {a}\u2013{b}",{kulup:atan?.name??"",a:h.skor[0],b:h.skor[1]}):\u00E7("Rakip gol att\u0131: {kulup} \xB7 {a}\u2013{b}",{kulup:atan?.name??"",a:h.skor[0],b:h.skor[1]}),"v\
olleyball")}}macSon.evre!=="bitti"&&h.evre==="bitti"&&(kart.macSonu(h.sonuc,renk),typeof Ses=="object"&&Ses.efekt("duduk",{guc:.6}),tost(meydanMacAfis(d.mac,h).join(" \xB7 "),h.sonuc==="galibiyet"?"tr\
ophy":"volleyball"))}if(!macSon||k!==macSon.k){kart.yaz(sahneVerisi());const y=$("#meydan-mac-yazi",kap);y&&(y.textContent=meydanMacAfis(d.mac,h).join(" \xB7 "))}macSon={...h,k,id:d.mac.id},(h.evre===
"canli"||h.evre==="devre"||h.evre==="once"&&h.el>-6e4)&&!macIstek&&Date.now()>=macYoklama&&macOku()}async function macOku(){macIstek=!0;const id=d.mac.id,t0=Date.now();try{const x=await Sunucu.cagir("\
club_match",{p_match:id});if(kapandi||d?.mac?.id!==id||x?.id!==id)return;x.server_time&&(d.macFark=Date.parse(x.server_time)-(t0+Date.now())/2),d.mac={...d.mac,status:x.status,phase:x.phase,score_a:x.
score_a,score_b:x.score_b,goals:(x.events??[]).filter(e=>e.goal).map(e=>({t:Number(e.t),s:e.s}))};const el=Date.now()+d.macFark-Date.parse(d.mac.starts_at),sonraki=(x.next??[]).map(n=>Number(n.t)-el+300).
filter(v=>v>150);macYoklama=Date.now()+Math.min(5e3,...sonraki)}catch{macYoklama=Date.now()+5e3}finally{macIstek=!1}}async function yukle(){[sc]=await Promise.all([Sunucu.cagir("square_scene"),hediyeYukle()]),
d=meydanVerisi(sc),d.yalniz=sc.alone===!0,yalniz?.yaz(),rehberUlkeYaz(yerelUlke(d.bolge)),typeof Ses=="object"&&Ses.ortamDurumu({gece:Number(d.gece)>.5})}async function akisYukle(){try{akis=await meydanAkisVerisi(
d?.ulke??null)}catch{}setTimeout(()=>{kap.isConnected&&Gazete.haberVer()},3500)}let afisler=null,afisBolge=null,afisAn=0;async function afislerYukle(zorla=!1){const b=d?.bolge??null;if(!b||!zorla&&b===
afisBolge&&Date.now()-afisAn<6e5)return;afisBolge=b,afisAn=Date.now();let l;try{l=await Afis.oku(b)}catch{l=[]}kapandi||d?.bolge!==b||(afisler=l,kart.yaz(sahneVerisi()))}function yerDinle(){const yeni=sc?.
place_id??null;yeni!==yer&&(dinleBirak?.(),dinleBirak=null,yer=yeni,yer&&(dinleBirak=Sunucu.Canli.dinle("place:"+yer,(olay,yuk)=>{if(!/^chat\.(message|hidden)$/.test(olay))return;const m=yuk?.data??{};
olay==="chat.message"&&m.channel==="place"&&m.author_id&&(kart.balon(m.author_id,m.body??""),Ceviri.balonMetni(m).then(t=>{t&&yer===m.place_id&&kart.balon(m.author_id,t,!0)}).catch(()=>{})),gecikmeliTazele()})))}
function tellalBak(){const k=d.tellal?.anahtar??null;k&&k!==sonTellal&&(!(sonTellal===void 0)||Date.now()-Date.parse(d.tellal.at)<15*6e4)&&kart.cal(),sonTellal=k}function liste(){const[sik,sm]=meydanSahneMetni(
d.sahne),sahneGit=d.ulke&&d.ulke===benimUlke()?{devlet:"ulke/ozet",yemin:"ulke/ozet",sonuc:"ulke/secim",hareket:"ulke/hareket",afis:"ulke/secim"}[d.sahne.tur]:null,satir=(ik,ust,govde,dugme2)=>`<div c\
lass="meydan-satir"><span class="ik-kutu">${ikon(ik)}</span><div class="meydan-satir-ic">
          <p class="ust-yazi">${ust}</p>${govde}</div>${dugme2??""}</div>`,dugme=(git2,ad,ik="arrow-right")=>`<button class="dugme ikincil kucuk-d" data-meydan-git="${git2}">${ikon(ik)}${ad}</button>`,
paylasim=d.paylasimlar.map(p=>`<li><b>${esc(p.author_name??"")}</b> ${esc(meydanKisa(p.body,90))}</li>`).join(""),cay=d.cay.map(m=>`<li><b>${esc(m.ad)}</b>${m.ulke&&m.ulke!==d.ulke?` <span class="cip \
kucuk-cip">${esc(ulkeAdi(m.ulke))}</span>`:""} ${sohbetKisaHtml(m.tam,90)}</li>`).join(""),et=akis.gundem.etiketler.map(t=>`<span class="cip">#${esc(t.tag)} \xB7 ${esc(\u00E7("{n} ki\u015Fi",{n:sayi(t.
n)}))}</span>`).join(" ");return`<section class="kart meydan-liste" id="meydan-liste"><p class="ust-yazi">${\u00E7("Meydanda neler var")}</p>
        ${satir("bell",\u00E7("Tellal"),`<p id="meydan-tellal">${d.tellal?esc(d.tellal.metin):\u00E7("Bug\xFCn duyurulacak b\xFCy\xFCk bir haber yok.")}</p>`,d.tellal?dugme("tellal",\u00E7("Dinle"),"b\
ell"):"")}
        ${satir("drama",\u00E7("T\xF6ren sahnesi"),`<p id="meydan-sahne-yazi">${esc(sm)}</p>`,sahneGit?dugme("sahne",\u00E7("Git")):"")}
        ${d.devlet?satir("landmark",d.devlet.kind==="founding"?\u00E7("Devletin yolu"):\u00E7("Se\xE7im yolu"),`<p id="meydan-yol-yazi">${esc(DevletYolu.ozetYazi(d.devlet))}</p>`,dugme("yol",\u00E7("Y\
ola bak"))):""}
        ${d.etkinlik?satir(etkinlikIkon(d.etkinlik.tur),\u00E7("Bug\xFCn meydanda"),`<p id="meydan-etkinlik-yazi">${esc(meydanEtkAfis(d.etkinlik).join(" \xB7 "))}</p>`,dugme("etkinlik",\u00E7("Etkinli\
kler"),"calendar-days")):""}
        ${d.imza?satir("pencil",\u00E7("\u0130mza masas\u0131"),`<p id="meydan-imza-yazi">${esc(\u00E7("{ad}: {esya} \xB7 {durum}",{ad:d.imza.ad,esya:imzaEsyaYazi(d.imza),durum:imzaDurumYazi(d.imza)}))}${d.
imzalar.length>1?" "+esc(\u00E7("(ve {n} imza g\xFCn\xFC daha)",{n:sayi(d.imzalar.length-1)})):""}</p>`,dugme("imza",d.imza.durum==="live"&&!d.imza.benim&&!d.imza.hatiram&&d.imza.alinan<d.imza.tavan?\u00E7(
"\u0130mza al"):\u00E7("Bak"),"pencil")):""}
        ${d.mac?satir("volleyball",\u00E7("Ma\xE7 g\xFCn\xFC"),`<p id="meydan-mac-yazi">${esc(meydanMacAfis(d.mac,macHali()).join(" \xB7 "))}</p>${macFormaHtml()}`,dugme("mac",\u00E7("Ma\xE7\u0131 izle"),
"tv")):""}
        ${satir("tv",\u00E7("Dev ekran"),`<p id="meydan-devekran-yazi">${esc(devEkranMetni(d.medya))}</p>`,d.medya?.canli?dugme("devekran",\u00E7("\u0130zle"),"radio"):d.medya?.video?dugme("devekran",
\u00E7("Oynat"),"play"):"")}
        ${satir("trending-up",\u00E7("G\xFCndem duvar\u0131"),et?`<p class="meydan-gundem-cipler">${et}</p>`:`<p>${\u00E7("G\xFCndemde bug\xFCn etiket yok.")}</p>`,dugme("gundem",\u00E7("G\xFCndem"),"\
trending-up"))}
        ${satir("newspaper",\u00E7("\u015Eehrin panosu \xB7 son 24 saat"),`${panoProgrami()}<p>${d.pano?\u00E7("{n} payla\u015F\u0131m",{n:sayi(d.pano)}):\u00E7("Panoda bug\xFCn payla\u015F\u0131m yok.")}\
</p>${paylasim?`<ul class="meydan-ufak">${paylasim}</ul>`:""}`,dugme("pano",\u00E7("Ak\u0131\u015F")))}
        ${satir("megaphone",\u00E7("Hatip k\xFCrs\xFCs\xFC"),`<p id="meydan-kursu-yazi">${esc(kursuMetni())}</p>`,dugme("kursu",\u00E7("K\xFCrs\xFC"),"megaphone"))}
        ${satir("guitar",\u00E7("Sokak k\xF6\u015Fesi"),`<p id="meydan-sokak-yazi">${esc(meydanSokakMetni(sokakDurum,!!ms))}</p>`,dugme("sokak",\u00E7("Sokak"),"guitar"))}
        ${satir("scroll-text",\u00E7("Resm\xEE kay\u0131tlar"),d.kayitlar.length?`<ul class="meydan-ufak">${d.kayitlar.map(m=>`<li>${esc(m)}</li>`).join("")}</ul>`:`<p>${\u00E7("Son yedi g\xFCnde resm\xEE k\
ay\u0131t yok.")}</p>`,d.kayitlar.length?dugme("ekran",\u00E7("Kay\u0131tlar"),"scroll-text"):"")}
        ${satir("image",\u00E7("Afi\u015F s\xFCtunu"),afisler?.length?`<ul class="meydan-ufak">${afisler.map(a=>{const T=afisYazisi(a);return`<li><b>${esc(T.baslik)}</b> ${esc(T.ust)}</li>`}).join("")}\
</ul>`:`<p>${\u00E7("S\xFCtunda \u015Fehrin afi\u015Fleri as\u0131l\u0131; seninki de olabilir.")}</p>`,dugme("afis",\u00E7("Afi\u015Flere bak"),"image"))}
        ${satir("newspaper",\u00E7("Gazete b\xFCfesi"),akis.gunluk||akis.gazete.length?`<ul class="meydan-ufak">${[akis.gunluk,...akis.gazete].filter(Boolean).map(m=>`<li><b>${esc(m.gazete)}</b> ${esc(
m.baslik)}</li>`).join("")}</ul>`:`<p>${\u00E7("Bug\xFCn man\u015Fet yok.")}</p>`,akis.gunluk||akis.gazete.length?dugme("bufe",\u00E7("Oku"),"newspaper"):"")}
        ${satir("message-circle",\u00E7("{yer} \xB7 Buras\u0131",{yer:yerelCay(d).ad}),d.yolda?`<p>${\u00E7("Yoldayken \xE7ay bah\xE7esine oturulmaz.")}</p>`:`<p id="meydan-cay-oturan">${esc(cayOturanMetni())}\
</p>${cay?`<ul class="meydan-ufak" id="meydan-cay">${cay}</ul>`:`<p>${\u00E7("Buras\u0131'nda hen\xFCz konu\u015Fma yok; ilk sen yaz.")}</p>`}`,d.yolda?"":`${dugme("cay",\u00E7("Otur"),"armchair")} ${dugme(
"cay-konus",\u00E7("Konu\u015F"),"message-circle")}`)}
        ${satir("users-round",\u00E7("Hat\u0131ra k\xF6\u015Fesi"),`<p>${d.foto?\u00E7("{n} arkada\u015F \xB7 {m} \xE7evrimi\xE7i",{n:sayi(d.foto),m:sayi(d.cevrimici)}):\u00E7("Hen\xFCz arkada\u015F\u0131n yok; Ar\
kada\u015Flar'dan ekleyebilirsin.")}</p>`,dugme("hatira",\u00E7("Arkada\u015Flar")))}
        ${satir("users-round",`<span id="meydan-kisiler-ust">${esc(kisilerUst())}</span>`,`<div id="meydan-kisiler">${kisilerHtml()}</div>`,`<span id="meydan-adgizle-yer">${adGizleDugme()}${hayvanDugme()}\
</span>`)}
        ${satir("footprints",\u00E7("Yoldan ge\xE7enler"),`<p>${\u00E7("Son yar\u0131m saatte \u015Fehirde {n} ki\u015Fi.",{n:sayi(d.bulunan)})} ${\u00E7("Meydanda en \xE7ok {n} ki\u015Fi y\xFCr\xFCr; sahte kalabal\
\u0131k yok.",{n:MEYDAN_YAYA})}</p>`)}
        <p class="ust-yazi meydan-mekanlar-ust">${\u00E7("Mek\xE2nlar \xB7 kap\u0131lar")}</p>
        <div id="meydan-mekanlar">${meydanKapilari(d,benimUlke()).map(k=>satir(k.ik,esc(k.ad),`<p data-kapi-yazi="${k.kapi}">${esc(k.uzun)}</p>`,dugme("kapigit:"+k.kapi,k.kilitli?\u00E7("Kapal\u0131"):
\u00E7("Git"),k.kilitli?"lock":"door-open"))).join("")}</div>
      </section>`}function cayOturanMetni(){const oturan=[...kisiler.values()].filter(k=>k.emote==="sit"&&meydanSandalye(Number(k.x)/100,Number(k.z)/100));if(!oturan.length)return \u00E7("Masalar bo\u015F.\
 \xC7ay bah\xE7esine dokununca oraya y\xFCr\xFCy\xFCp oturursun; oturanlar Buras\u0131'nda konu\u015Fur.");const adlar=oturan.map(k=>k.me?\u00E7("sen"):k.hidden?\u00E7("biri"):k.name).join(", ");return \u00E7(
"Masalarda {n} ki\u015Fi: {adlar}.",{n:oturan.length,adlar})}function kisilerUst(){return \u00E7("Meydandakiler")+(ms&&Number(ms.instance)>1?" \xB7 "+\u00E7("Meydan {n}",{n:Number(ms.instance)}):"")}function kisilerHtml(idli=!0){
if(!ms)return`<p>${d?.yolda?\u00E7("Yoldayken meydana girilmez; vard\u0131\u011F\u0131n \u015Fehrin meydan\u0131na girersin."):\u00E7("Meydana giriliyor\u2026")}</p>`;const digerleri=[...kisiler.values()].
filter(k=>!k.me),gizli=digerleri.filter(k=>k.hidden).length,adli=digerleri.filter(k=>!k.hidden).sort((a,b)=>b.friend-a.friend||String(a.name).localeCompare(String(b.name),DIL.yerel)),ben=benimki(),metin=(digerleri.
length?\u00E7("Sen ve {n} ki\u015Fi daha meydandas\u0131n\u0131z.",{n:digerleri.length}):\u00E7("Meydanda \u015Fimdilik yaln\u0131zs\u0131n; biri gelince fig\xFCr\xFCyle g\xF6r\xFCn\xFCr."))+(gizli?" "+
\u00E7("{n} ki\u015Fi ad\u0131n\u0131 gizledi.",{n:gizli}):"")+(ben?.hides_name?" "+\u00E7("Senin ad\u0131n gizli."):""),cipler=[...adli.map(k=>`<button class="cip meydan-kisi-cip${k.friend?" arkadas":
""}" data-meydan-kisi="${esc(k.p)}">${k.friend?ikon("heart"):""}${esc(k.name)}</button>`),...digerleri.filter(k=>k.hidden).map(k=>`<button class="cip meydan-kisi-cip" data-meydan-kisi="${esc(k.p)}">${ikon(
"eye-off")}${esc(\u00E7("Biri"))}</button>`)];return`<p${idli?' id="meydan-kisiler-yazi"':""}>${esc(metin)}</p>${cipler.length?`<div class="meydan-kisiler">${cipler.join("")}</div>`:""}${yakinListeHtml()}`}
function yakinListeHtml(){const w=yakinBekliyor();if(!yakin.people.length&&!w)return"";const cip=k=>`<button class="cip meydan-kisi-cip arkadas" type="button" data-meydan-yakin="${esc(k.p)}"
          title="${esc(k.full?\u00E7("Meydan {n} dolu: s\u0131raya gir",{n:k.instance}):\u00E7("Meydan {n}: yan\u0131na git",{n:k.instance}))}">${ikon(YAKIN_IK[k.why]??"users-round")}${esc(k.name)} \xB7 ${esc(
\u00E7("Meydan {n}",{n:k.instance}))}</button>`;return`<p class="ust-yazi meydan-yakin-ust">${esc(\u00E7("Ba\u015Fka meydandaki yak\u0131nlar\u0131n"))}</p>
        ${w?`<p class="kucuk meydan-yakin-sira">${esc(\u00E7("S\u0131radas\u0131n: {ad} \xB7 Meydan {n}.",{ad:w.name??\u00E7("yak\u0131n\u0131n"),n:w.instance}))}
          <button class="dugme sade kucuk-d" type="button" data-meydan-sira-cik>${ikon("x")}${esc(\u00E7("S\u0131radan \xE7\u0131k"))}</button></p>`:""}
        ${yakin.people.length?`<div class="meydan-kisiler">${yakin.people.map(cip).join("")}</div>`:""}`}const adGizleDugme=(idli=!0)=>{const ben=benimki();return ben?`<button class="dugme ikincil kuc\
uk-d"${idli?' id="meydan-adgizle"':""} data-meydan-git="adgizle" aria-pressed="${ben.hides_name?"true":"false"}">${ikon(ben.hides_name?"eye":"eye-off")}${ben.hides_name?\u00E7("Ad\u0131m\u0131 g\xF6ster"):
\u00E7("Ad\u0131m\u0131 gizle")}</button>`:""},hayvanDugme=(idli=!0)=>{if(!benimki()||!evcilYuruyenler().length)return"";const acik=!!evcilim.walk_pet;return`<button class="dugme ikincil kucuk-d"${idli?
' id="meydan-hayvan"':""} data-meydan-git="hayvan" aria-pressed="${acik}">${ikon("footprints")}${acik?\u00E7("Hayvan\u0131m evde kals\u0131n"):\u00E7("Hayvan\u0131m gelsin")}</button>`};async function hayvanGelsin(){
const l=evcilYuruyenler();if(l.length){if(evcilim.walk_pet){await hayvanTercih(null);return}if(l.length===1){await hayvanTercih(l[0].id);return}pencere({ust:\u00E7("Meydanda"),baslik:\u00E7("Hangisi s\
eninle gelsin?"),govde:`<p class="aciklama">${esc(\u00E7("Tok ve mutlu hayvan meydanda arkandan y\xFCr\xFCr; \xF6tekiler g\xF6r\xFCr ve sevebilir."))}</p>`,dugmeler:[...l.map(p=>({ad:p.name,ikon:evcilIkon(
p.species),is:()=>hayvanTercih(p.id)})),{ad:\u00E7("Vazge\xE7")}]})}}async function hayvanTercih(id){try{const r=await Sunucu.yap("pet_walk_set",{p_pet:id});evcilim={...evcilim??{},...r};const ad=(r.pets??
[]).find(p=>p.id===id)?.name??"";tost(id?r.walk_code==="PET_WALK_HUNGRY"?\u00E7("{ad} \u015Fimdi a\xE7; doyunca meydanda arkandan gelir.",{ad}):r.walk_code==="PET_WALK_SAD"?\u00E7("{ad} \u015Fimdi keyifsiz\
; sevgisi art\u0131nca meydanda arkandan gelir.",{ad}):\u00E7("{ad} meydanda arkandan y\xFCr\xFCyor.",{ad}):\u00E7("Hayvan\u0131n evde kalacak."),"footprints"),kisilerYaz(),durumIste()}catch(e){tost(hataMetni(
e),"circle-alert")}}function hayvanKart(p){const k=kisiler.get(p),h=k?.pet;if(!h)return;const ad=h.name??evcilCinsAdi(h.breed),sahip=k.hidden?\u00E7("ad\u0131n\u0131 gizleyen biri"):k.name??"",fr=evcilKurali().
friends??null,benim=k.me?null:benimki()?.pet??null,dost=h.friend??null,oynadi=Number(dost?.today??0)>=Number(fr?.perPair??1),oynar=!!(fr&&benim&&evcilOynar(benim.species)&&evcilOynar(h.species)&&!oynadi),
benimAd=benim?benim.name??evcilCinsAdi(benim.breed):"",dostMetni=!fr||k.me||!evcilOynar(h.species)?"":benim?evcilOynar(benim.species)?dost?[EVCIL_DOST_METIN[dost.tier]?.({benim:benimAd,ad,n:Number(dost.
days??0)})??"",oynadi?\u00E7("Bug\xFCn oynad\u0131lar; yar\u0131n yeniden."):""].filter(Boolean).join(" "):\u00E7("{benim} ile {ad} hen\xFCz hi\xE7 oynamad\u0131. Oynarlarsa ikisinin sevgisi artar.",{
benim:benimAd,ad}):"":evcilYuruyenler().length?\u00E7('Hayvan\u0131n yan\u0131nda y\xFCr\xFCrken ikisi oynayabilir: "Hayvan\u0131m gelsin" de.'):"";pencere({ust:\u00E7("Meydanda \xB7 {tur}",{tur:evcilTurAdi(
h.species)}),baslik:ad,govde:`<div class="meydan-hayvan-kart" data-meydan-hayvan-kart="${esc(h.id)}" data-sevildi="${h.greeted?1:0}" data-dost="${esc(dost?.tier??"")}"
          data-dost-gun="${Number(dost?.days??0)}" data-oynar="${oynar?1:0}">
          <span class="evcil-resim">${hayvanSvg(h,k.me||h.greeted?"sevin":"otur",{etiket:ad})}</span>
          <div class="meydan-hayvan-yazi"><p class="aciklama">${esc(k.me?\u00E7("{ad} seninle meydanda y\xFCr\xFCyor. \xD6tekiler g\xF6r\xFCr ve sevebilir.",{ad})+(ms?.pet_play?" "+(Number(ms.pet_play.
left??0)>0?\u00E7("Onunla oyna: topu at ya da numara yapt\u0131r; herkes g\xF6r\xFCr. Bug\xFCn {n} oyun kald\u0131.",{n:Number(ms.pet_play.left)}):\u00E7("Bug\xFCnl\xFCk yeter: meydanda g\xFCnde en \xE7ok {n} oyu\
n.",{n:Number(ms.pet_play.per_day??40)})):""):h.greeted?\u00E7("{cins} \xB7 sahibi {sahip}. Bug\xFCn onu sevdin.",{cins:evcilCinsAdi(h.breed),sahip}):\u00E7("{cins} \xB7 sahibi {sahip}. Sevince sahibine \
haber gider; g\xFCnde 5 hayvan, ayn\u0131 hayvan\u0131 bir kez sevebilirsin.",{cins:evcilCinsAdi(h.breed),sahip}))}</p>
          ${dostMetni?`<p class="kucuk meydan-hayvan-dost" data-meydan-dost>${ikon("paw-print")} ${esc(dostMetni)}</p>`:""}</div></div>`,dugmeler:k.me?[...hayvanOyunDugmeleri(),{ad:\u00E7("Eve g\xF6nder"),
ikon:"house",is:()=>hayvanTercih(null)},...kareDugme(h),{ad:\u00E7("Kapat")}]:[...oynar?[{ad:\u00E7("Oynas\u0131nlar"),ikon:"paw-print",sinif:"altin",is:()=>hayvanOynat(p)}]:[],...h.greeted?[]:[{ad:\u00E7(
"Sev"),ikon:"hand-heart",sinif:oynar?"":"altin",is:()=>hayvanSev(p)}],...kareDugme(h),{ad:k.hidden?\u00E7("Sahibi"):k.name,ikon:"user-round",is:()=>kisiKart(p)},{ad:\u00E7("Kapat")}]})}function kareDugme(h){
return(Durum.v.kurallar?.data?.media?.photo?.petScenes??[]).includes("square")?[{ad:\u00E7("Foto\u011Fraf \xE7ek"),ikon:"camera",is:()=>{const b=$("[data-sahne-kare]",kap);if(!b)return;const benim=benimki()?.
pet?.id??null;kareStudyo({sahne:"square",yer:b.dataset.kareYer||null,kaynak:b,hayvanlar:[h.id,...benim&&benim!==h.id?[benim]:[]]})}}]:[]}async function hayvanOynat(p){const k=kisiler.get(p);if(k?.pet)
try{const r=await Sunucu.yap("pet_friend_play",{p_pet:k.pet.id}),f=r.friend??{};k.pet.friend={days:Number(f.days??1),tier:f.tier??"tanidik",today:Number(f.today??1)},kart.hayvanOyna(ms?.presence_id,p);
const benimAd=r.pet?.name??"",ad=r.played?.name??evcilCinsAdi(k.pet.breed),ust=r.up&&f.tier!=="tanidik"?EVCIL_DOST_OLDU[f.tier]?.({benim:benimAd,ad})??"":\u00E7("{benim} ile {ad} oynad\u0131; ikisinin sevg\
isi artt\u0131.",{benim:benimAd,ad});tost(`${ust} ${\u00E7("Bug\xFCn {n} / {m} oyun.",{n:sayi(r.today??0),m:sayi(r.per_day??5)})}`,"paw-print"),evcilim?.plays&&(evcilim.plays.today=Number(r.today??0))}catch(e){
e?.kod==="PET_PLAY_ALREADY"&&k.pet&&(k.pet.friend={...k.pet.friend??{days:1,tier:"tanidik"},today:Number(evcilKurali().friends?.perPair??1)}),tost(hataMetni(e),"circle-alert")}}async function hayvanSev(p){
const k=kisiler.get(p);if(k?.pet)try{const r=await Sunucu.yap("pet_greet",{p_pet:k.pet.id});k.pet.greeted=!0,kart.hayvanSevin(p),tost(\u00E7("{ad} sevindi; sahibine haber gitti. Bug\xFCn {n} / {m}.",{
ad:k.pet.name??evcilCinsAdi(k.pet.breed),n:sayi(r.today??0),m:sayi(r.per_day??5)}),"hand-heart"),evcilim?.greets&&(evcilim.greets.today=Number(r.today??0))}catch(e){e?.kod==="PET_GREET_ALREADY"&&(k.pet.
greeted=!0),tost(hataMetni(e),"circle-alert")}}function cayYaz(){const c=$("#meydan-cay-oturan",kap);c&&(c.textContent=cayOturanMetni())}function kisilerYaz(){yalniz?.yaz(),cayYaz();const u=$("#meydan\
-kisiler-ust",kap),g=$("#meydan-kisiler",kap),a=$("#meydan-adgizle-yer",kap);if(u&&(u.textContent=kisilerUst()),g&&(g.innerHTML=kisilerHtml(),kisiBagla(g)),a){a.innerHTML=adGizleDugme()+hayvanDugme();
for(const b of $$("[data-meydan-git]",a))b.addEventListener("click",()=>git(b.dataset.meydanGit))}kart.sayfaAcik()==="kisiler"&&kisilerSayfa()}function kisiBagla(kok){for(const b of $$("[data-meydan-k\
isi]",kok))b.addEventListener("click",()=>kisiKart(b.dataset.meydanKisi));for(const b of $$("[data-meydan-yakin]",kok))b.addEventListener("click",()=>yaninaGit(b.dataset.meydanYakin));for(const b of $$(
"[data-meydan-sira-cik]",kok))b.addEventListener("click",()=>siradanCik())}const listeDugme=()=>`<button class="dugme sade kucuk-d meydan-liste-ac" type="button" id="meydan-liste-ac" aria-expanded="${listeAcik}\
">${ikon(listeAcik?"arrow-up":"chevron-down")}${listeAcik?\u00E7("Listeyi gizle"):\u00E7("Liste g\xF6r\xFCn\xFCm\xFC")}</button>`;function ciz(){const yol=d.yol?\u00E7("Yoldas\u0131n: {a} \u2192 {b}. Burada \xE7\u0131k\
t\u0131\u011F\u0131n \u015Fehrin meydan\u0131; var\u0131nca {b} meydan\u0131ndas\u0131n.",{a:bolgeAdi(d.yol.from),b:bolgeAdi(d.yol.to)}):"",vakit=d.gece>.5?\u00E7("Gece"):\u00E7("G\xFCnd\xFCz");kap.innerHTML=
`<div class="sayfa meydan-sayfa">
        <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("Meydan")}</p><h1 class="b1" id="meydan-h1">${esc(\u00E7("{sehir} meydan\u0131",{sehir:bolgeAdi(d.bolge)}))}</h1>
          <p class="aciklama" id="meydan-ust">${esc([d.ulke?ulkeAdi(d.ulke):"",vakit,havaAdi({tur:d.hava,guclu:d.havaGuclu}),\u00E7("\u015Fu an {n} ki\u015Fi",{n:sayi(d.bulunan)})].filter(Boolean).join(
" \xB7 "))}</p></div>${kareSahneDugmeHtml("square",d.bolge)}</div>
        ${yol?`<div class="bilgi-kutusu" id="meydan-yolda" style="margin-bottom:12px">${ikon("route")}<span>${esc(yol)}</span></div>`:""}
        <div id="meydan-bayram"></div>
        <div id="meydan-kart-yer"></div>
        <div class="meydan-liste-dugme">${listeDugme()}</div>
        <div id="meydan-liste-yer"${listeAcik?"":" hidden"}>${liste()}</div>
      </div>`,$("#meydan-kart-yer",kap).replaceWith(kart.el),kart.yaz(sahneVerisi()),Millet.bayramBandi($("#meydan-bayram",kap)),listeBagla(),listeDugmeBagla(),oyunEk&&kap.append(oyunEk.el)}function listeBagla(){
for(const b of $$("#meydan-liste [data-meydan-git]",kap))b.addEventListener("click",()=>git(b.dataset.meydanGit));kisiBagla($("#meydan-liste",kap))}function listeDugmeBagla(){$("#meydan-liste-ac",kap)?.
addEventListener("click",()=>{listeAcik=!listeAcik;try{localStorage.setItem("civora.meydan.liste",listeAcik?"1":"0")}catch{}$("#meydan-liste-yer",kap).hidden=!listeAcik,$(".meydan-liste-dugme",kap).innerHTML=
listeDugme(),listeDugmeBagla(),listeAcik&&$("#meydan-liste",kap)?.scrollIntoView({block:"start",behavior:hareketAzalt?"auto":"smooth"})})}function tazeCiz(){if(!$("#meydan-liste-yer",kap)){ciz();return}
$("#meydan-h1",kap).textContent=\u00E7("{sehir} meydan\u0131",{sehir:bolgeAdi(d.bolge)});const vakit=d.gece>.5?\u00E7("Gece"):\u00E7("G\xFCnd\xFCz");if($("#meydan-ust",kap).textContent=[d.ulke?ulkeAdi(
d.ulke):"",vakit,havaAdi({tur:d.hava,guclu:d.havaGuclu}),\u00E7("\u015Fu an {n} ki\u015Fi",{n:sayi(d.bulunan)})].filter(Boolean).join(" \xB7 "),!!$("#meydan-yolda",kap)!=!!d.yol){ciz();return}$("#meyd\
an-liste-yer",kap).innerHTML=liste(),listeBagla(),kart.yaz(sahneVerisi()),senlik.yaz(),kart.sayfaAcik()==="gundem"&&gundemSayfa()}function simgeAc(id){if(id==="anitkabir"){typeof Anit=="object"&&Anit.
ac("anitkabir",meydanSaygi);return}const s=(d.simgeler?.simgeler??[]).find(x=>x.id===id);s&&(tost(s.tanim?`${s.ad}: ${s.tanim}`:s.ad,"landmark"),meydan3bOrnek?.saygiBasla?.(id)&&setTimeout(()=>{(!meydan3bOrnek?.
saygi||meydan3bOrnek.saygi.id===id)&&meydan3bOrnek?.saygiBitir?.()},5e3))}function git(ad){if(ad==="adgizle"){adGizle();return}if(ad==="hayvan"){hayvanGelsin();return}if(ad.startsWith("kapi:")){kapiyaGit(
ad.slice(5));return}if(ad.startsWith("kapigit:")){kapiyaGit(ad.slice(8),!0);return}if(ad.startsWith("rehber:")){rehberKonus(ad.slice(7));return}if(ad.startsWith("mudavim:")){Mudavim.konus(sahneVerisi(),
ad.slice(8),unluSaat());return}if(ad.startsWith("unlu:")){unluKonus(ad.slice(5));return}if(ad.startsWith("simge:")){simgeAc(ad.slice(6));return}if(ad.startsWith("senlik:")){senlik.tezgahKart(ad.slice(
7));return}if(ad==="pano"){akisAc();return}if(ad==="ekran"){kayitlarSayfa();return}if(ad==="hatira"){Kabuk.git("meydan/arkadas");return}if(ad==="gundem"){gundemSayfa();return}if(ad==="kursu"){kursuSayfa();
return}if(ad==="sokak"){sokakSayfa();return}if(ad==="yol"){d.devlet&&DevletYolu.ac(null,d.ulke===benimUlke()?null:d.devlet);return}if(ad==="etkinlik"){Kabuk.git("sehir/etkinlikler");return}if(ad==="im\
za"){d.imza?imzaKartiAc(d.imza,()=>tazele()):tost(\u00E7("Bug\xFCn bu meydanda imza g\xFCn\xFC yok."),"pencil");return}if(ad==="mac"||ad==="devekran"&&d.mac){kulupMaciniAc(d.mac?.id);return}if(ad==="f\
orma"){macFormaGiy();return}if(ad==="kulup"){kulupSayfasiniAc(d.mac?d.mac.side==="b"?d.mac.away?.id:d.mac.home?.id:null);return}if(ad==="devekran"){d.medya?.canli?yayinOdasi(d.medya.canli.stream_id,{sonra:()=>tazele()}):
d.medya?.video?videoAc(d.medya.video.video_id,()=>tazele()):tost(devEkranMetni(d.medya),"tv");return}if(ad==="bufe"){meydanBufeAc(akis.gazete);return}if(ad==="afis"){Afis.sutun(d.bolge);return}if(ad===
"araba"){arabaKart();return}if(ad==="kus"){meydanPaylasimAc(akis.kus?.post,akisTazele);return}if(ad==="cay"){cayaOtur();return}if(ad==="cay-konus"){if(d.yolda){tost(\u00E7("Yoldayken \xE7ay bah\xE7esine otu\
rulmaz."),"route");return}Konusma.ac("burasi");return}if(ad==="tellal"){d.tellal?(kart.cal(),tost(d.tellal.metin,"bell")):tost(\u00E7("Bug\xFCn duyurulacak b\xFCy\xFCk bir haber yok."),"bell");return}
if(ad==="sahne"){const r=d.ulke&&d.ulke===benimUlke()?{devlet:"ulke/ozet",yemin:"ulke/ozet",sonuc:"ulke/secim",hareket:"ulke/hareket",afis:"ulke/secim"}[d.sahne.tur]:null;r?Kabuk.git(r):tost(meydanSahneMetni(
d.sahne)[1],"drama")}}kart.dinle("git",git),kart.dinle("senlik",()=>senlik.sayfa()),kart.dinle("kart",p=>meydanPaylasimAc(p,akisTazele)),kart.dinle("cizildi",()=>yanCiz()),kart.dinle("hizli",ad=>{ad===
"akis"?akisAc():ad==="gundem"?gundemSayfa():ad==="kursu"?kursuSayfa():ad==="sokak"?sokakSayfa():ad==="cay"?git("cay"):ad==="kisiler"&&kisilerSayfa()});function akisAc(){const y=kart.yan;if(y&&getComputedStyle(
y).display!=="none"){$(".meydan-akis-form textarea",y)?.focus({preventScroll:!0}),y.classList.add("vurgu"),setTimeout(()=>y.classList.remove("vurgu"),900);return}akisSayfa()}function kayitlarSayfa(){kart.
sayfaAc("kayitlar",\u00E7("Resm\xEE kay\u0131tlar"),`${d.kayitlar.length?`<ul class="meydan-ufak">${d.kayitlar.map(m=>`<li>${esc(m)}</li>`).join("")}</ul>`:`<p class="bos">${\u00E7("Son yedi g\xFCnde res\
m\xEE kay\u0131t yok.")}</p>`}
        <button class="dugme sade kucuk-d tam" type="button" data-meydan-akis-git>${ikon("arrow-right")}${\u00E7("Ak\u0131\u015F'\u0131n tamam\u0131")}</button>`,s=>$("[data-meydan-akis-git]",s)?.addEventListener(
"click",()=>Kabuk.git("meydan/akis")))}const YAN_KAPSAM={all:\u00E7("Hepsi"),country:\u00E7("\xDClkem"),world:\u00E7("D\xFCnya")};async function yanYukle(){const[f,kurallar]=await Promise.all([Sunucu.
cagir("square_feed",{p_scope:yan.kapsam,p_mode:"recent",p_limit:MEYDAN_AKIS_SON}).catch(()=>({posts:[]})),Durum.kurallar()]);yan.posts=f.posts??[],yan.kurallar=kurallar,yan.yeni=0}const yanPaylasim=p=>`\
<article class="meydan-akis-satir" data-post="${p.post_id}">
        <button class="meydan-akis-yazar" type="button" data-profil="${esc(p.author_id)}"><b>${esc(p.author_name)}</b><span class="kucuk">${esc(zamanOnce(p.at))}${p.podium?" \xB7 "+esc(\u00E7("k\xFCrs\xFCde\
n")):""}</span></button>
        <p class="meydan-akis-metin" data-ac="${p.post_id}">${bahsetmeli(meydanKisa(p.body,200))}</p>
        <div class="meydan-akis-alt">
          <button type="button" data-alkis="${p.post_id}" aria-pressed="${!!p.applauded_by_me}"${p.mine?" disabled":""}>${akisTepkiIkon("hand")}<span>${sayi(p.applause)}</span><span class="gizli-ad">${\u00E7(
"Alk\u0131\u015F")}</span></button>
          <button type="button" data-yanki="${p.post_id}" aria-pressed="${!!p.echoed_by_me}"${p.mine?" disabled":""}>${akisTepkiIkon("repeat-2")}<span>${sayi(p.echoes)}</span><span class="gizli-ad">${\u00E7(
"Yank\u0131")}</span></button>
          <button type="button" data-yanit="${p.post_id}">${ikon("message-circle")}<span>${sayi(p.replies)}</span><span class="gizli-ad">${\u00E7("Yan\u0131t")}</span></button>
        </div></article>`;function panoProgrami(acik=!1){return!acik&&document.body.classList.contains("oyun-modu")?"":typeof Aksam=="object"&&Aksam.etkin()?Aksam.kart("pano"):""}function akisHtml(acik=!1){
const sk=yan.kurallar?.data?.social?.square;return`<div class="meydan-akis">
        ${panoProgrami(acik)}
        <div class="akis-suzgec" role="tablist">${Object.entries(YAN_KAPSAM).map(([k,a])=>`<button class="altsekme" type="button" data-yan-kapsam="${k}" aria-pressed="${yan.kapsam===k}">${esc(a)}</but\
ton>`).join("")}</div>
        ${akisKilitHtml()}
        <form class="form meydan-akis-form" novalidate>
          <small data-akis-bekleme hidden></small>
          <label class="alan"><span>${\u00E7("Meydandan Ak\u0131\u015F'a yaz")}</span><textarea name="metin" maxlength="${sk?.maxLength??200}" placeholder="${esc(\u00E7("Meydana bir \u015Fey yaz\u2026 #Bar\u0131\u015F"))}\
"></textarea></label>
          <div class="satir" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
            <select name="kapsam" aria-label="${esc(\u00E7("Kim g\xF6rs\xFCn"))}">${Object.entries(YAZ_KAPSAM).filter(([k])=>k!=="party").map(([k,a])=>`<option value="${k}">${esc(a)}</option>`).join("")}\
</select>
            <button class="dugme altin kucuk-d" type="submit">${ikon("send")}${\u00E7("Payla\u015F")}</button></div>
          <div class="form-mesaj"></div>
        </form>
        <button class="dugme ikincil tam kucuk-d" type="button" data-akis-yeni${yan.yeni?"":" hidden"}>${ikon("arrow-up-right")}${\u00E7("Yeni payla\u015F\u0131mlar var \xB7 g\xF6ster")}</button>
        <div class="meydan-akis-liste">${yan.posts.map(yanPaylasim).join("")||`<p class="bos">${\u00E7("Burada hen\xFCz payla\u015F\u0131m yok. \u0130lk sen yaz.")}</p>`}</div>
        <button class="dugme sade kucuk-d tam" type="button" data-meydan-akis-git>${ikon("arrow-right")}${\u00E7("Ak\u0131\u015F'\u0131n tamam\u0131")}</button>
      </div>`}function taslakAl(kok,secici=".meydan-akis-form"){const t=kok?$(secici+" textarea",kok):null;return t?{metin:t.value,kapsam:$(secici+" select",kok)?.value??null,odak:document.activeElement===
t,bas:t.selectionStart,son:t.selectionEnd}:null}function taslakKoy(kok,x,secici=".meydan-akis-form"){const t=x&&kok?$(secici+" textarea",kok):null;if(!t)return;t.value=x.metin;const s=$(secici+" selec\
t",kok);if(s&&x.kapsam&&(s.value=x.kapsam),x.odak){t.focus({preventScroll:!0});try{t.setSelectionRange(x.bas,x.son)}catch{}}}function yeniBandi(){for(const b of $$("[data-akis-yeni]",kart.el))b.hidden=
!yan.yeni}function akisBagla(kok){for(const b of $$("[data-yan-kapsam]",kok))b.onclick=async()=>{yan.kapsam=b.dataset.yanKapsam,await yanYukle(),akisCiz()};for(const b of $$("[data-profil]",kok))b.onclick=
()=>profilAc(b.dataset.profil,akisTazele);for(const b of $$("[data-ac]",kok))b.onclick=()=>meydanPaylasimAc(yan.posts.find(p=>p.post_id===Number(b.dataset.ac)),akisTazele);for(const b of $$("[data-alk\
is]",kok))b.onclick=()=>yanTepki(Number(b.dataset.alkis),"applause");for(const b of $$("[data-yanki]",kok))b.onclick=()=>yanTepki(Number(b.dataset.yanki),"echo");for(const b of $$("[data-yanit]",kok))
b.onclick=()=>meydanYanitla(yan.posts.find(p=>p.post_id===Number(b.dataset.yanit)),akisTazele);$("[data-meydan-akis-git]",kok)?.addEventListener("click",()=>Kabuk.git("meydan/akis")),$("[data-akis-yen\
i]",kok)?.addEventListener("click",akisTazele);const f=$(".meydan-akis-form",kok);AkisBekleme.yaz(),f&&bahsetmeOner($("textarea, input[name=metin]",f)),f?.addEventListener("submit",async e=>{e.preventDefault();
const v=new FormData(f),metin=String(v.get("metin")??"").trim(),yerM=$(".form-mesaj",f);if(!metin){yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${\u00E7("Bo\u015F payla\u015F\u0131m olmaz.")}\
</span></div>`;return}const b=$("button[type=submit]",f);b.disabled=!0;try{await AkisBekleme.gonder(()=>Sunucu.yap("square_post",{p_scope:v.get("kapsam"),p_body:metin})),tost(ms?\u00E7("Payla\u015F\u0131ld\u0131; me\
ydandakiler balonda g\xF6r\xFCr."):\u00E7("Payla\u015F\u0131ld\u0131."),"send"),f.reset(),await akisTazele()}catch(err){err.kod==="TERMS_REQUIRED"&&kurallariKabul(),yerM.innerHTML=`<div class="hata-ku\
tusu">${ikon("circle-alert")}<span>${esc(hataMetni(err))}</span></div>`,b.disabled=!1}})}async function yanTepki(id,tur){const p=yan.posts.find(x=>x.post_id===id);p&&await meydanTepki(p,tur,akisCiz)}function yanCiz(){
const y=kart.yan;if(!y||!yan.kurallar)return;const t=taslakAl(y);y.innerHTML=`<p class="ust-yazi">${\u00E7("Ak\u0131\u015F")}</p>${akisHtml()}`,akisBagla(y),taslakKoy(y,t)}function akisSayfa(){const t=kart.
sayfaAcik()==="akis"?taslakAl($("#meydan-alt-sayfa",kart.el)):null,s=kart.sayfaAc("akis",\u00E7("Ak\u0131\u015F"),akisHtml(!0),akisBagla);s&&taslakKoy(s,t)}function akisCiz(){yanCiz(),kart.sayfaAcik()===
"akis"&&akisSayfa()}async function akisTazele(){await Promise.all([yanYukle(),akisYukle()]),!kapandi&&(akisCiz(),kart.yaz(sahneVerisi()))}async function yuzlerTazele(){await akisYukle(),!(kapandi||!d)&&
(kart.yaz(sahneVerisi()),kart.sayfaAcik()==="gundem"&&gundemSayfa())}let akisGecikme=null;const akisGecikmeli=()=>{clearTimeout(akisGecikme),akisGecikme=setTimeout(()=>{kapandi||yuzlerTazele()},900)};
function gundemSayfa(){const one=akis.gundem.one,et=akis.gundem.etiketler;kart.sayfaAc("gundem",\u00E7("G\xFCndem"),`<div class="meydan-gundem">
          ${et.length?`<div class="gundem">${et.map(t=>`<span class="cip">#${esc(t.tag)} \xB7 ${esc(\u00E7("{n} ki\u015Fi",{n:sayi(t.n)}))}</span>`).join("")}</div>`:`<p class="bos">${\u00E7("G\xFCndemde\
 bug\xFCn etiket yok; #etiketli bir payla\u015F\u0131m yaz.")}</p>`}
          ${one?`<p class="ust-yazi" style="margin-top:10px">${\u00E7("G\xFCn\xFCn \xF6ne \xE7\u0131kan payla\u015F\u0131m\u0131")}</p>${yanPaylasim(one)}`:""}
          ${d.medya?.video?`<p class="ust-yazi" style="margin-top:10px">${\u00E7("G\xFCn\xFCn videosu")}</p><button type="button" class="ilk-adim meydan-gunun-videosu" data-meydan-video="${esc(d.medya.
video.video_id)}"><span class="ozet-ikon" style="background:var(--kagit-3)">${ikon("video")}</span>
            <span><b>${esc(d.medya.video.channel||d.medya.video.author||"")}</b><span class="kucuk">${esc(d.medya.video.caption||\u00E7("ads\u0131z video"))} \xB7 ${ikon("hand")} ${sayi(d.medya.video.
applause??0)} \xB7 ${ikon("eye")} ${sayi(d.medya.video.views??0)}</span></span>${ikon("play")}</button>`:""}
          <button class="dugme sade kucuk-d tam" type="button" data-meydan-akis-git>${ikon("arrow-right")}${\u00E7("Ak\u0131\u015F'\u0131n tamam\u0131")}</button></div>`,s=>{if($("[data-meydan-akis-gi\
t]",s)?.addEventListener("click",()=>Kabuk.git("meydan/akis")),$("[data-meydan-video]",s)?.addEventListener("click",e=>videoAc(e.currentTarget.dataset.meydanVideo,()=>tazele())),!!one){$("[data-profil\
]",s)?.addEventListener("click",()=>profilAc(one.author_id,akisTazele)),$("[data-ac]",s)?.addEventListener("click",()=>meydanPaylasimAc(one,akisTazele));for(const b of $$("[data-alkis], [data-yanki]",
s))b.addEventListener("click",()=>meydanTepki(one,b.dataset.alkis?"applause":"echo",()=>{gundemSayfa(),akisTazele()}));$("[data-yanit]",s)?.addEventListener("click",()=>meydanYanitla(one,akisTazele))}})}
function kisilerSayfa(){kart.sayfaAc("kisiler",kisilerUst(),`<div id="meydan-kisiler-sayfa">${kisilerHtml(!1)}</div>
          <div class="satir" style="gap:6px;flex-wrap:wrap;margin-top:8px">${adGizleDugme(!1)}${hayvanDugme(!1)}<button class="dugme sade kucuk-d" type="button" data-meydan-git="hatira">${ikon("users-\
round")}${\u00E7("Arkada\u015Flar")}</button></div>`,s=>{kisiBagla(s);for(const b of $$("[data-meydan-git]",s))b.addEventListener("click",()=>git(b.dataset.meydanGit))})}function yakinOku(zorla=!1){if(!ms||
kapandi)return;if(!(Number(ms.other_instances??0)>0||ms.join_wait)){(yakin.people.length||yakin.waiting)&&(yakin={people:[],waiting:null,an:0},yakinYaz());return}if(yakinIstek){zorla&&(yakinYeniden=!0);
return}if(!zorla&&Date.now()-yakin.an<2e4)return;const konu=ms.topic;yakinIstek=MeydanYolu.yakinlar().then(r=>{if(kapandi||!ms||ms.topic!==konu){yakinYeniden=!0;return}yakin={people:r?.people??[],waiting:r?.
waiting??null,an:Date.now()},yakinYaz()}).catch(()=>{}).finally(()=>{yakinIstek=null,yakinYeniden&&!kapandi&&(yakinYeniden=!1,yakinOku(!0))})}const yakinDegisti=s=>(s?.join_wait?.target??null)!==(yakin.
waiting?.target??null)||!!s?.join_wait?.free!=!!yakin.waiting?.free;function yakinYaz(){const l=yakin.people,w=yakinBekliyor();let x=null;if(w){const ad=w.name??\u00E7("yak\u0131n\u0131n");x={ik:"time\
r",sira:!0,metin:\u00E7("S\u0131radas\u0131n: {ad}",{ad}),etiket:\u00E7("S\u0131radas\u0131n: {ad} \xB7 Meydan {n}. Yer a\xE7\u0131l\u0131nca kendili\u011Finden ge\xE7ersin.",{ad,n:w.instance})}}else l.
length===1?x={ik:YAKIN_IK[l[0].why]??"users-round",metin:\u00E7("{ad} ba\u015Fka meydanda \xB7 Yan\u0131na git",{ad:l[0].name}),etiket:\u00E7("{neden}: {ad} \xB7 Meydan {n}. Yan\u0131na git.",{neden:YAKIN_NEDEN[l[0].
why]??"",ad:l[0].name,n:l[0].instance})}:l.length>1&&(x={ik:"users-round",metin:\u00E7("{n} yak\u0131n\u0131n ba\u015Fka meydanda",{n:l.length})});kart.yakin(x),kisilerYaz()}function yakinDokun(){const l=yakin.
people;if(!yakinBekliyor()&&l.length===1&&!l[0].full){yaninaGit(l[0].p);return}yakinPencere()}function yakinPencere(){const l=yakin.people.slice(0,8),w=yakinBekliyor(),satir=k=>`<li class="meydan-yaki\
n-satir">${ikon(YAKIN_IK[k.why]??"users-round")}<span><b>${esc(k.name)}</b>
          <small>${esc([YAKIN_NEDEN[k.why]??"",\u00E7("Meydan {n}",{n:k.instance}),k.full?\u00E7("Yer yok"):""].filter(Boolean).join(" \xB7 "))}</small></span></li>`,govde=`<p class="aciklama">${esc(\u00E7(
"Meydan kalabal\u0131k olunca kopyalara ayr\u0131l\u0131r. Yak\u0131n\u0131n\u0131n meydan\u0131na ge\xE7ersin; doluysa s\u0131raya girersin, yer a\xE7\u0131l\u0131nca kendili\u011Finden ge\xE7ersin."))}\
</p>
        ${w?`<div class="bilgi-kutusu" style="margin-top:10px">${ikon("timer")}<span>${esc(\u00E7("S\u0131radas\u0131n: {ad} \xB7 Meydan {n}.",{ad:w.name??\u00E7("yak\u0131n\u0131n"),n:w.instance}))}<\
/span></div>`:""}
        ${l.length?`<ul class="meydan-yakin-liste">${l.map(satir).join("")}</ul>`:`<p class="kucuk" style="margin-top:10px">${esc(\u00E7("Ba\u015Fka meydanda yak\u0131n\u0131n kalmad\u0131."))}</p>`}`;
pencere({ust:\u00E7("Meydanda"),baslik:\u00E7("Ba\u015Fka meydandaki yak\u0131nlar\u0131n"),govde,dugmeler:[...l.slice(0,3).map((k,i)=>({ad:k.full?\u00E7("{ad}: s\u0131raya gir",{ad:k.name}):\u00E7("{\
ad}: yan\u0131na git",{ad:k.name}),ikon:k.full?"timer":"footprints",sinif:i===0&&!w?"altin":"ikincil",is:async()=>{await yaninaGit(k.p,{pencerede:!0})}})),...w?[{ad:\u00E7("S\u0131radan \xE7\u0131k"),
ikon:"x",sinif:"sade",is:async()=>{await siradanCik(!0)}}]:[],{ad:\u00E7("Kapat")}]})}async function yaninaGit(p,{pencerede=!1,kendiliginden=!1}={}){if(!ms||kapandi||yakinGidiyor||!p)return;const ad=yakin.
people.find(k=>k.p===p)?.name??(yakin.waiting?.target===p?yakin.waiting.name:null)??\u00E7("Yak\u0131n\u0131n");yakinGidiyor=!0;try{const s=await MeydanYolu.yaninaGit(p);if(kapandi)return;if(s?.waiting){
kendiliginden||tost(\u00E7("Meydan {n} dolu: s\u0131raya girdin. Yer a\xE7\u0131l\u0131nca kendili\u011Finden ge\xE7ersin ({dk} dakika boyunca).",{n:s.instance,dk:Number(s.wait_min??15)}),"timer"),yakinOku(
!0);return}durumAl(s),tost(\u00E7("{ad} ile ayn\u0131 meydandas\u0131n.",{ad}),"users-round"),typeof Ses=="object"&&Ses.efekt("hedef_varis"),typeof Titresim=="object"&&Titresim.titret("kapi"),yakinOku(
!0)}catch(e){if(kapandi)return;if(e?.kod==="SQUARE_JOIN_GONE"||e?.kod==="SQUARE_JOIN_NOT_CLOSE"?MeydanYolu.siradanCik().catch(()=>{}).finally(()=>yakinOku(!0)):yakinOku(!0),pencerede)throw e;tost(hataMetni(
e),"circle-alert")}finally{yakinGidiyor=!1}}async function siradanCik(pencerede=!1){try{await MeydanYolu.siradanCik(),kapandi||tost(\u00E7("S\u0131radan \xE7\u0131kt\u0131n."),"x")}catch(e){if(pencerede)
throw e;tost(hataMetni(e),"circle-alert")}finally{yakinOku(!0)}}function yerAcildi(v){!ms||kapandi||!v?.target||v.region_id!==ms.region_id||Number(v.instance)===Number(ms.instance)||yaninaGit(v.target,
{kendiliginden:!0})}function evlerYukle(zorla=!1){const b=d?.bolge;if(!b||d?.yolda||kapandi||evIstek||!zorla&&sehirEv.bolge===b&&Date.now()-sehirEv.an<12e4)return;let tasima=null;evIstek=Promise.all([
Sunucu.cagir("city",{p_region:b}),Sunucu.cagir("city_companies",{p_region:b}).catch(()=>null),sehirKonutVeMekan(b),...bilgisayar()?[Sunucu.cagir("world_pulse").then(x=>{tasima=x}).catch(()=>{})]:[]]).
then(([r,ic,ek])=>{if(kapandi||d?.bolge!==b)return;const onceki=sehirEv.bolge===b?sehirEv:null;sehirEv={bolge:b,evler:r?.houses??[],isletmeler:ic?.companies??onceki?.isletmeler??[],nufus:Number(r?.active_residents)||
0,slotMax:ic?sehirSlotMax(ic):onceki?.slotMax??{},...ek,an:Date.now()},bilgisayar()&&(sehirEv.isaret={guncel:ic?.region_id===b,projeler:r?.projects,hedef:r?.goals?.current,kargo:tasima?.cargo,saat:Date.
parse(tasima?.at??ic?.server_time)-sehirEv.an}),kart.sehirVerisi(sehirEv),yakinKapi=void 0}).catch(()=>{}).finally(()=>{evIstek=null,!kapandi&&d?.bolge!==b&&evlerYukle()})}function sehirBinaAc(kayit){
sehirBinaKart(kayit,{ev:h=>evKart(h.house_id,h),isletme:co=>isletmeKart(co.company_id,co),al:evAl})}function evKart(id,h=sehirEv.evler.find(x=>x.house_id===id)){if(!h)return;const sahibi=h.mine?\u00E7(
"Sen"):h.owned?h.owner_name??\u00E7("Ad\u0131n\u0131 gizlemi\u015F"):\u00E7("\u015Eehir"),govde=`<div class="bilgi-izgara">
          <div><small>${esc(\u00E7("Ev"))}</small><b>${esc(h.build_status==="plot"?\u00E7("Arsa"):evOzellik(h))}</b></div>
          <div><small>${esc(\u00E7("Sahibi"))}</small><b>${esc(sahibi)}</b></div>
          ${h.for_sale?`<div><small>${esc(h.seller==="city"?\u00E7("\u015Eehirden"):\u00E7("Sat\u0131\u015Fta"))}</small><b>${esc(\u00E7("{kr} kr",{kr:kr(h.price)}))}</b></div>`:""}
          ${h.builder_name?`<div><small>${esc(\u00E7("Yapan"))}</small><b>${esc(h.builder_name)}</b></div>`:""}
        </div>
        ${h.build_status?`<p class="kucuk" style="margin-top:8px">${esc(h.build_status==="plot"?\u00E7("Arsa: bir in\u015Faat \u015Firketinin \xFCstlenmesini bekliyor ({t} dek; sonra devlet a\xE7ar). \u015Eehrim \u2192 \u0130n\u015Faat.",
{t:saatYaz(h.plot_until)}):\u00E7("Yap\u0131mda: in\u015Faat \u015Firketi bitirince sat\u0131\u015Fa a\xE7\u0131l\u0131r. \u015Eantiyesi \u015Eehrim \u2192 \u0130n\u015Faat'ta."))}</p>`:""}`;pencere({
ust:`${\u00E7("Konut")} \xB7 ${MAHALLE_TUR[h.zone]??h.zone}`,baslik:evAdres(h),govde,dugmeler:[...h.mine?[{ad:\u00E7("Evime git"),ikon:"house",sinif:"altin",is:()=>Kabuk.git("sehir/ev")}]:h.for_sale?[
{ad:\u00E7("Sat\u0131n al"),ikon:"key-round",sinif:"altin",is:()=>evAl(h)}]:[],{ad:\u00E7("Kapat")}]})}async function evAl(h){let ev,kurallar;try{[ev,kurallar]=await Promise.all([Sunucu.cagir("my_home"),
Durum.kurallar()])}catch(e){tost(hataMetni(e),"circle-alert");return}kapandi||h.region_id&&d?.bolge!==h.region_id||evSatinAlSor(h,ev,kurallar,{sonra:()=>{evlerYukle(!0),Durum.ozet().catch(()=>{})}})}function isletmeKart(id,co=sehirEv.
isletmeler.find(x=>x.company_id===id)){if(!co)return;const kurallar=Durum.v.kurallar,r=(kurallar?.data?.economy?.recipes??[]).find(x=>x.id===co.recipe_id),govde=`<p class="cip ${co.producing?"yesil":""}\
">${ikon(co.producing?"activity":"pause")}${esc(co.producing?\u00E7("\xDCretimde: bacas\u0131 t\xFCt\xFCyor"):\u00E7("\u015Eu an \xFCretim yok"))}</p>
        <div class="bilgi-izgara" style="margin-top:8px">
          <div><small>${esc(\u00E7("\xDCr\xFCn"))}</small><b>${r?esc(varlikAdi(`${r.out[0]}@${r.quality??1}`)):"\u2014"}</b></div>
          <div><small>${esc(\u00E7("A\xE7\u0131k i\u015F yeri"))}</small><b>${sayi(co.open_slots??0)}</b></div>
          ${co.mine?`<div><small>${esc(\u00E7("\u015Eu an \xE7al\u0131\u015Fan"))}</small><b>${sayi(co.workers_now??0)}</b></div>`:""}
          ${isletmeYeri(co)?`<div><small>${esc(\u00E7("Yeri"))}</small><b>${esc(isletmeYeri(co))}</b></div>`:""}
        </div>`;pencere({ust:[tarifAdi(kurallar,co.recipe_id),TUR_AD[co.kind]??co.kind,co.mine?\u00E7("senin"):""].filter(Boolean).join(" \xB7 "),baslik:co.name,govde,dugmeler:[...co.mine?[{ad:\u00E7(
"\u0130\u015Fletmeme git"),ikon:"factory",sinif:"altin",is:()=>Kabuk.git("sehir/uretim")}]:[],...!co.mine&&Number(co.open_slots)>0?[{ad:\u00E7("\u0130\u015F ilanlar\u0131na bak"),ikon:"briefcase-busin\
ess",sinif:"altin",is:()=>Kabuk.git("sehir/is")}]:[],{ad:\u00E7("Kapat")}]})}function binaYanimda(ben){if(!ben||ben.yuruyor||sehirEv.bolge!==d?.bolge)return null;const k=kart.sehirYakin(ben.x,ben.z);if(!k)
return null;if(k.ev)return k.ev.mine||k.ev.for_sale?{h:k.ev}:null;const co=k.isletmeler[0];return co&&(!k.apartman&&k.isletmeler.length===1||co.mine&&!k.daireler.some(x=>x.mine))?{co}:{k}}let kursuDurum=null,
kursuSaat=null,kursuYurutZaman=null;function kursuMetni(){const k=kursuDurum;if(!ms||!k)return \u00E7("Meydana girince s\u0131raya girebilirsin: s\u0131ra gelince 2 dakika k\xFCrs\xFC senin.");const konusan=k.
speaker?kisiler.get(k.speaker):null,ad=k.speaking?\u00E7("Sen"):konusan?konusan.hidden?\u00E7("Biri"):konusan.name:k.speaker_hidden?\u00E7("Biri"):null,sira=Number(k.queue_length??0);return ad?\u00E7(
"K\xFCrs\xFCde {ad}; s\u0131rada {n} ki\u015Fi.",{ad,n:sira}):sira?\u00E7("K\xFCrs\xFC bo\u015F; s\u0131rada {n} ki\u015Fi.",{n:sira}):\u00E7("K\xFCrs\xFC bo\u015F; ilk sen konu\u015F.")}const kalanSn=iso=>Math.
max(0,Math.ceil((Date.parse(iso)-(Date.now()-(ms?._sapma??0)))/1e3)),sureYaz=sn=>`${Math.floor(sn/60)}:${String(sn%60).padStart(2,"0")}`;function kursuUygula(k){const once=kursuDurum;kursuDurum=k??null;
const metin=k?.post&&k.post.visible!==!1?k.post.body??null:null;kart.kursu(k?{konusan:k.speaker??null,gizli:!!k.speaker_hidden,bitis:k.ends_at??null,metin,alkis:Number(k.post?.applause??0),sira:Number(
k.queue_length??0)}:null);const y=$("#meydan-kursu-yazi",kap);if(y&&(y.textContent=kursuMetni()),k?.speaking&&!once?.speaking?(tost(\u00E7("S\xF6z sende: 2 dakika k\xFCrs\xFC senin. \xDClkene ya da d\xFCnyaya yaz."),
"megaphone"),kursuSayfa()):kart.sayfaAcik()==="kursu"&&kursuSayfa(),clearTimeout(kursuYurutZaman),k?.ends_at){const kalan=Math.max(0,Date.parse(k.ends_at)-(Date.now()-(ms?._sapma??0))),ek=k.speaking?400:
Number(k.my_position)===1?1200:4e3+Math.random()*4e3,bitis=k.ends_at;kursuYurutZaman=setTimeout(()=>{kapandi||!ms||kursuDurum?.ends_at!==bitis||MeydanYolu.kursuYurut().then(j=>{!kapandi&&ms&&kursuUygula(
j)}).catch(()=>{})},kalan+ek)}}function kursuSaatKur(){clearInterval(kursuSaat),kursuSaat=null;const bitis=kursuDurum?.ends_at;!bitis||kart.sayfaAcik()!=="kursu"||(kursuSaat=setInterval(()=>{const s=$(
"#meydan-kursu-sure",kap);if(!s||kart.sayfaAcik()!=="kursu"){clearInterval(kursuSaat),kursuSaat=null;return}s.textContent=sureYaz(kalanSn(bitis))},1e3))}function kursuSayfa(){const taslak=kart.sayfaAcik()===
"kursu"?taslakAl($("#meydan-alt-sayfa",kart.el),".meydan-kursu-form"):null,k=kursuDurum,sk=Durum.v.kurallar?.data?.social?.square,konusan=k?.speaker?kisiler.get(k.speaker):null,ad=k?.speaking?\u00E7("\
Sen"):konusan?konusan.hidden?\u00E7("Biri"):konusan.name:k?.speaker_hidden?\u00E7("Biri"):null,post=k?.post&&k.post.visible!==!1?k.post:null,siradakiler=(k?.queue??[]).map(p=>kisiler.get(p)).filter(Boolean).
map(x=>x.me?\u00E7("Sen"):x.hidden?\u00E7("Biri"):x.name),bekleme=k?.rest_until&&Date.parse(k.rest_until)>Date.now()?Math.ceil((Date.parse(k.rest_until)-Date.now())/6e4):0;let govde=`<div class="meyda\
n-kursu" data-kursu-durum="${k?.speaking?"konusuyor":k?.my_position?"sirada":ad?"dolu":"bos"}">`;ms?ad?govde+=`<div class="meydan-kursu-konusan"><p class="ust-yazi">${\u00E7("K\xFCrs\xFCde")}</p><p><b\
>${esc(ad)}</b> \xB7 <span id="meydan-kursu-sure">${sureYaz(kalanSn(k.ends_at))}</span></p>
          ${post?`<p class="paylasim-metin">${bahsetmeli(post.body)}</p>`:`<p class="kucuk">${esc(k.speaker_hidden?\u00E7("K\xFCrs\xFCde biri konu\u015Fuyor."):\u00E7("Hen\xFCz yazmad\u0131."))}</p>`}\

          ${post&&!post.mine?`<button class="dugme ${post.applauded_by_me?"ikincil":"altin"} kucuk-d" type="button" id="meydan-kursu-alkis" aria-pressed="${!!post.applauded_by_me}">${ikon("hand")}${post.
applauded_by_me?\u00E7("Alk\u0131\u015Flad\u0131n"):\u00E7("Alk\u0131\u015Fla")} \xB7 <b>${sayi(post.applause)}</b></button>`:post?`<p class="kucuk">${\u00E7("{n} alk\u0131\u015F",{n:sayi(post.applause)})}\
</p>`:""}</div>`:govde+=`<p>${esc(\u00E7("K\xFCrs\xFC bo\u015F; ilk sen konu\u015F."))}</p>`:govde+=`<p>${esc(\u00E7("Meydana girince s\u0131raya girebilirsin: s\u0131ra gelince 2 dakika k\xFCrs\xFC senin."))}\
</p>`,ms&&(govde+=`<p class="kucuk" style="margin-top:8px">${esc(siradakiler.length?\u00E7("S\u0131rada: {adlar}",{adlar:siradakiler.join(", ")}):Number(k?.queue_length??0)?\u00E7("S\u0131rada {n} ki\u015Fi.",
{n:Number(k.queue_length)}):\u00E7("S\u0131rada kimse yok."))}</p>`,k?.speaking?govde+=`<form class="form meydan-kursu-form" id="meydan-kursu-form" novalidate>
              <label class="alan"><span>${\u00E7("K\xFCrs\xFCden Ak\u0131\u015F'a yaz")}</span><textarea name="metin" maxlength="${sk?.maxLength??200}" placeholder="${esc(\u00E7("Meydandakilere sesini\
 duyur\u2026"))}"></textarea></label>
              <div class="satir" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
                <select name="kapsam" aria-label="${esc(\u00E7("Kim g\xF6rs\xFCn"))}"><option value="country">${esc(\u00E7("\xDClkem"))}</option><option value="world">${esc(\u00E7("D\xFCnya"))}</optio\
n></select>
                <button class="dugme altin kucuk-d" type="submit">${ikon("megaphone")}${\u00E7("K\xFCrs\xFCden yaz")}</button></div>
              <div class="form-mesaj"></div></form>
            <button class="dugme sade kucuk-d" type="button" id="meydan-kursu-in">${ikon("arrow-down")}${\u00E7("K\xFCrs\xFCden in")}</button>`:k?.my_position?govde+=`<p><b>${esc(\u00E7("S\u0131radas\u0131n: {n\
}.",{n:k.my_position}))}</b></p><button class="dugme sade kucuk-d" type="button" id="meydan-kursu-in">${ikon("x")}${\u00E7("S\u0131radan \xE7\u0131k")}</button>`:bekleme?govde+=`<p class="kucuk">${esc(
\u00E7("K\xFCrs\xFCden yeni indin; {n} dakika sonra yeniden s\u0131raya girebilirsin.",{n:bekleme}))}</p>`:govde+=`<button class="dugme altin kucuk-d" type="button" id="meydan-kursu-gir">${ikon("megap\
hone")}${ad?\u00E7("S\u0131raya gir"):\u00E7("K\xFCrs\xFCye \xE7\u0131k")}</button>
            <p class="kucuk">${esc(\u00E7("S\u0131ra gelince 2 dakika k\xFCrs\xFC senin; Ak\u0131\u015F'a meydan\u0131n kurallar\u0131yla yazars\u0131n. Ad\u0131n\u0131 gizlerken k\xFCrs\xFCye \xE7\u0131k\u0131lmaz."))}\
</p>`),govde+="</div>",kart.sayfaAc("kursu",\u00E7("Hatip k\xFCrs\xFCs\xFC"),govde,s=>{$("#meydan-kursu-gir",s)?.addEventListener("click",async()=>{try{kursuUygula(await MeydanYolu.kursuGir()),binik()&&
surusYerel(null)}catch(e){tost(hataMetni(e),"megaphone")}}),$("#meydan-kursu-in",s)?.addEventListener("click",async()=>{try{kursuUygula(await MeydanYolu.kursuIn())}catch(e){tost(hataMetni(e),"megaphon\
e")}}),$("#meydan-kursu-alkis",s)?.addEventListener("click",async()=>{post&&(await meydanTepki(post,"applause"),post.applauded_by_me&&ms&&Date.now()-sonEylem>=Number(ms.rule?.emoteMinMs??2e3)&&eylemYap(
"cheer"),kursuSayfa())});const f=$("#meydan-kursu-form",s);f?.addEventListener("submit",async e=>{e.preventDefault();const v=new FormData(f),metin=String(v.get("metin")??"").trim(),yerM=$(".form-mesaj",
f);if(!metin){yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${\u00E7("Bo\u015F payla\u015F\u0131m olmaz.")}</span></div>`;return}const b=$("button[type=submit]",f);b.disabled=!0;
try{const r=await MeydanYolu.kursuYaz(v.get("kapsam"),metin);tost(\u00E7("K\xFCrs\xFCden yazd\u0131n; meydandakiler balonda g\xF6r\xFCyor."),"megaphone"),f.reset(),kursuUygula(r.podium),akisTazele()}catch(err){
err.kod==="TERMS_REQUIRED"&&kurallariKabul(),yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${esc(hataMetni(err))}</span></div>`,b.disabled=!1}}),taslakKoy(s,taslak,".meydan-kur\
su-form")}),kursuSaatKur()}let sokakDurum=null,sokakSaat=null,sokakZaman=null,sokakSecim=null,sokakSarkilar=null,sokakSarkiYukleniyor=!1;const sokakSet=()=>meydanSokakSet(sokakDurum),sokakCaliyor=()=>!!sokakSet()?.
mine;function sokakUygula(st){sokakDurum=st??null;const s=sokakSet();kart.sokak(s?{calan:s.hidden?null:s.p??null,gizli:!!s.hidden||!s.p,bitis:s.ends_at??null,ad:meydanSokakParca(s),bahsis:Number(s.tips_count??
0),bahsisCr:Number(s.tips_cr??0)}:null),SahneMuzik.guncelle(s?meydanSokakMuzik(s):null);const y=$("#meydan-sokak-yazi",kap);if(y&&(y.textContent=meydanSokakMetni(sokakDurum,!!ms)),clearTimeout(sokakZaman),
s?.ends_at){const bitis=s.ends_at;sokakZaman=setTimeout(()=>{!kapandi&&ms&&sokakSet()?.ends_at===bitis&&durumIste()},Math.max(0,Date.parse(bitis)-(Date.now()-(ms?._sapma??0)))+2500)}kart.sayfaAcik()===
"sokak"&&sokakSayfa(),kapiYakini()}function sokakSaatKur(){clearInterval(sokakSaat),sokakSaat=null,!(!sokakSet()||kart.sayfaAcik()!=="sokak")&&(sokakSaat=setInterval(()=>{const s=$("#meydan-alt-sayfa \
.meydan-sokak-sure",kart.el);if(!s||kart.sayfaAcik()!=="sokak"){clearInterval(sokakSaat),sokakSaat=null;return}s.textContent=sureYaz(kalanSn(s.dataset.bitis))},1e3))}async function sokakSarkilarYukle(){
if(sokakSarkiYukleniyor||sokakSarkilar)return;sokakSarkiYukleniyor=!0;let l=[];try{l=((await Sunucu.cagir("music_overview"))?.band?.finished??[]).map(x=>({song_id:x.song_id,title:x.title,tempo:x.tempo}))}catch{
l=[]}sokakSarkiYukleniyor=!1,sokakSarkilar=l,!kapandi&&kart.sayfaAcik()==="sokak"&&!sokakSet()&&sokakSayfa()}function sokakSayfa(){const kural=Durum.v.kurallar?.data?.minigame?.sahne??null;!kural&&ms&&
Durum.kurallar().then(()=>{!kapandi&&kart.sayfaAcik()==="sokak"&&Durum.v.kurallar?.data?.minigame?.sahne&&sokakSayfa()}).catch(()=>{});const s=sokakSet(),govde=meydanSokakHtml(sokakDurum,{icerde:!!ms,
simdi:Date.now()-(ms?._sapma??0),secim:sokakSecim,ezgiler:kural?.tunes??[],sarkilar:sokakSarkilar,dinliyor:!!s&&SahneMuzik.caliyor(meydanSokakMuzik(s))});kart.sayfaAc("sokak",\u00E7("Sokak k\xF6\u015Fesi"),
govde,sy=>{for(const r of $$("[name=sokak-parca]",sy))r.addEventListener("change",()=>{sokakSecim=r.value});$("[data-sokak-ac]",sy)?.addEventListener("click",e=>sokakAc(e.currentTarget)),$("[data-soka\
k-cal]",sy)?.addEventListener("click",()=>sokakCal()),$("[data-sokak-bitir]",sy)?.addEventListener("click",sokakBitirSor),$("[data-sokak-bahsis]",sy)?.addEventListener("click",sokakBahsisPenceresi),$(
"[data-sokak-alkis]",sy)?.addEventListener("click",e=>{e.currentTarget.disabled=!0,eylemYap("cheer")}),$("[data-sokak-dinle]",sy)?.addEventListener("click",e=>{const g=sokakSet();e.currentTarget.dataset.
sokakDinle==="1"?SahneMuzik.dinle(meydanSokakMuzik(g)):SahneMuzik.durdur(),setTimeout(()=>{!kapandi&&kart.sayfaAcik()==="sokak"&&sokakSayfa()},150)})}),sokakSaatKur(),ms&&!s&&!sokakSarkilar&&sokakSarkilarYukle()}
async function sokakAc(b){if(!ms)return;if(kursuDurum?.speaking){tost(\u00E7("K\xFCrs\xFCdeyken sokakta \xE7al\u0131nmaz; \xF6nce k\xFCrs\xFCden in."),"megaphone");return}const v=$("[name=sokak-parca]\
:checked",kart.el)?.value??sokakSecim;if(!v)return;sokakSecim=v,b&&(b.disabled=!0);let r;try{r=await MeydanYolu.sokakAc(v.startsWith("s:")?v.slice(2):null,v.startsWith("t:")?v.slice(2):null)}catch(e){
b&&(b.disabled=!1),tost(hataMetni(e),"guitar"),durumIste();return}kapandi||(binik()&&surusYerel(null),sokakUygula(r),sokakCal())}function sokakCal(){const s=sokakSet();if(!s?.mine||!s.can_play)return;
const muzik=meydanSokakMuzik(s),dinliyordu=SahneMuzik.dinliyor(muzik);SahneMuzik.durdur();const p=s.songs?.[0]?.play??{},sonra=sonuc=>{if(kapandi)return;Number(sonuc?.street?.paid_cr??0)>0&&(setTimeout(
()=>{kapandi||kart.sokakBahsis(null,!0)},400),Durum.ozet().catch(()=>{})),durumIste();const g=sokakSet();dinliyordu&&g?.set_id===s.set_id&&SahneMuzik.dinle(meydanSokakMuzik(g))};sahneBaslat({...s.song?
{sarki:{song_id:s.song,title:s.title,genre:p.genre??s.genre,tempo:p.tempo??s.tempo,key_no:p.key_no??s.key,seed:p.seed}}:{ezgi:s.tune},mekan:"sokak",grup:{id:"sokak",ad:Durum.v.ozet?.character?.name??""},
rol:"telli",yer:{tur:"sokak",id:s.set_id,plays:s.plays,attempts:s.attempts,best:s.best_score},sonra}).then(acildi=>{acildi||sonra(null)},()=>sonra(null))}function sokakBitirSor(){const s=sokakSet();if(!s?.
mine)return;const hak=Math.max(0,Number(s.attempts??0)-Number(s.plays??0));pencere({ust:\u00E7("Sokak k\xF6\u015Fesi"),baslik:\u00E7("Sokak seti bitsin mi?"),govde:`<p class="aciklama">${esc(hak?\u00E7(
"K\xF6\u015Fe bo\u015Fal\u0131r; kalan {n} \xE7alma hakk\u0131n gider. Kazand\u0131klar\u0131n sende kal\u0131r.",{n:hak}):\u00E7("K\xF6\u015Fe bo\u015Fal\u0131r; kazand\u0131klar\u0131n sende kal\u0131r."))}\
</p>`,dugmeler:[{ad:\u00E7("Seti bitir"),ikon:"x",sinif:"mercan",is:()=>sokakBitir()},{ad:\u00E7("Vazge\xE7")}]})}async function sokakBitir(){let r=null;try{r=await MeydanYolu.sokakBitir()}catch(e){if(e?.
kod!=="STREET_NOT_PLAYING")return tost(hataMetni(e),"circle-alert"),!1}return kapandi||(r?.ended&&tost(meydanSokakSonMetni(r.ended),"guitar"),sokakUygula(r?.street??(sokakDurum?{...sokakDurum,set:null}:
null)),r?.street||durumIste()),!0}function sokakAyrilSor(ad,ik,metin,is){pencere({ust:\u00E7("Sokak k\xF6\u015Fesi"),baslik:\u00E7("Sokak seti bitsin mi?"),govde:`<p class="aciklama">${esc(metin)}</p>`,
dugmeler:[{ad,ikon:ik,sinif:"altin",is:async()=>{await sokakBitir()&&!sokakCaliyor()&&is()}},{ad:\u00E7("Vazge\xE7")}]})}function sokakBahsisPenceresi(){const st=sokakDurum,s=sokakSet();if(!s||s.mine||
s.hidden)return;const engel=meydanSokakBahsisEngel(s,st);if(engel){tost(engel,"hand-coins");return}const T=st.tips??{},oda=Number(s.tip_room??0),enAz=Number(T.minCr??100),hizli=[100,200,500,1e3].filter(
x=>x>=enAz&&x<=oda),f=pencereForm({ust:\u00E7("Sokak k\xF6\u015Fesi"),baslik:\u00E7("Bah\u015Fi\u015F ver"),onayAd:\u00E7("Bah\u015Fi\u015Fi ver"),onayIkon:"hand-coins",govde:`<p class="aciklama">${esc(
\u00E7("{ad} sokakta \xE7al\u0131yor: {sarki}.",{ad:s.name??\u00E7("Biri"),sarki:meydanSokakParca(s)}))}</p>
          <label class="alan"><span>${\u00E7("Tutar (kredi)")}</span><input name="tutar" inputmode="decimal" value="${esc(krediGirdi(Math.min(oda,200)))}" autocomplete="off">
            <small>${esc(\u00E7("{a}\u2013{b} kredi.",{a:kr(enAz),b:kr(oda)}))}</small></label>
          ${hizli.length?`<div class="oneri-dugmeler">${hizli.map(x=>`<button type="button" class="dugme sade kucuk-d" data-bahsis-hizli="${x}">${esc(\u00E7("{kr} kredi",{kr:kr(x)}))}</button>`).join(
"")}</div>`:""}
          <p class="kucuk">${esc(\u00E7("Bah\u015Fi\u015Fin %{p}'i hizmet pay\u0131d\u0131r; kalan\u0131 sokak m\xFCzisyenine gider.",{p:Number(T.feePpm??5e4)/1e4}))}</p>
          <p class="kucuk">${esc(\u00E7("Bu sette {a} kredi bah\u015Fi\u015F verdin (sette en \xE7ok {c}, g\xFCnde en \xE7ok {d}).",{a:kr(s.my_tips_cr??0),c:kr(T.perSetCr??2e3),d:kr(T.dailyCr??5e3)}))}\
</p>`,is:async f2=>{const tutar=krediAlt(f2.get("tutar"));if(!Number.isFinite(tutar)||tutar<enAz||tutar>oda)throw new Error(\u00E7("{a}\u2013{b} kredi aras\u0131nda bir tutar yaz.",{a:kr(enAz),b:kr(oda)}));
const j=await MeydanYolu.sokakBahsis(s.set_id,tutar);tost(\u00E7("Bah\u015Fi\u015Fin gitti: {kr} kredi.",{kr:kr(j?.tipped?.amount_cr??tutar)}),"hand-coins"),Durum.ozet().catch(()=>{}),!kapandi&&(kart.
sokakBahsis(ms?.presence_id??null),j?.street?sokakUygula(j.street):durumIste())}})?.form;if(f)for(const b of $$("[data-bahsis-hizli]",f))b.onclick=()=>{const g=$("input[name=tutar]",f);g&&(g.value=krediGirdi(
Number(b.dataset.bahsisHizli)))}}function sokakBahsisOlay(v){const s=sokakSet();!s||s.set_id!==v.set_id||(Number(v.tips_count??0)>Number(s.tips_count??0)&&(s.tips_count=Number(v.tips_count),s.tips_cr=
Math.max(Number(s.tips_cr??0),Number(v.tips_cr??0)),sokakUygula(sokakDurum)),!v.tekrar&&v.p!==ms?.presence_id&&kart.sokakBahsis(kisiler.has(v.p)?v.p:null))}async function meydanaGir(){if(!(kapandi||!kap.
isConnected||!d||d.yolda))return giriyor||(giriyor=(async()=>{try{const kapi=ilkGiris&&donusKapisi&&!kapiKilidi(donusKapisi)?donusKapisi:null,s=await MeydanYolu.gir(kapi);if(ilkGiris=!1,kapandi){MeydanYolu.
cik().catch(()=>{});return}durumAl(s)}catch(e){e?.kod==="ON_THE_ROAD"?meydandanCikti():console.warn("Meydana girilemedi:",e)}finally{giriyor=null}})(),giriyor)}function durumAl(s){if(kapandi)return;if(!s?.
in_square){meydandanCikti();return}ms?.topic!==s.topic&&(kanalBirak?.(),kanalBirak=MeydanYolu.dinle(s.topic,canliOlay)),ms=s,s.server_time&&(ms._sapma=Date.now()-Date.parse(s.server_time)),kisiler.clear();
for(const k of s.people??[])kisiler.set(k.p,k);OdaYolu.uygula("square",s.topic,kisiler),dbEylem=dbEylem&&Date.now()-sonEylem<1e4||!!kisiler.get(s.presence_id)?.emote;const ben=benimki();ben&&benYerel&&
Date.now()-benYerel.t<4e3&&Object.assign(ben,benYerel.veri),kalpKur(),SahneMuzik.saat(s.server_time),Number.isFinite(Date.parse(s.server_time))&&(saatFarki=Date.parse(s.server_time)-Date.now()),kursuUygula(
s.podium??null),sokakUygula(s.street??null),kart.oyuncular([...kisiler.values()],ms.presence_id,ms.rule,ms.server_time,Number(ms.instance)),kart.yaz(sahneVerisi()),senlik.yaz(),kisilerYaz(),surusDugmeYaz(),
havaOyunuYaz(),unluBak(),evcilim||evcilYukle(),yakinOku(yakinDegisti(s))}function meydandanCikti(){OdaYolu.birak("square"),kapiNiyetBitir(),cayNiyetBitir(),kanalBirak?.(),kanalBirak=null,ms=null,kisiler.
clear(),yalniz?.gizle(),yakin={people:[],waiting:null,an:0},kart.yakin(null),kart.oyuncular([],null),kart.surusDugme(null),kart.havaDugme(null),kart.hayvanDugme(null),arabaNiyetBitir(),kursuUygula(null),
sokakUygula(null),d&&kart.yaz(sahneVerisi()),kisilerYaz()}function kalpKur(){const yeni=Math.max(10,Number(ms?.rule?.heartbeatSec??45))*1e3;kalp&&yeni===kalpMs||(clearInterval(kalp),kalpMs=yeni,kalp=setInterval(
()=>{document.hidden||meydanaGir()},kalpMs))}const gorunurluk=()=>{!document.hidden&&!kapandi&&meydanaGir()};document.addEventListener("visibilitychange",gorunurluk);let olayTampon=null;function durumIste(){
clearTimeout(durumZaman),durumZaman=setTimeout(()=>{if(!ms||kapandi)return;const tampon=olayTampon=[],bitir=()=>{olayTampon===tampon&&(olayTampon=null)};MeydanYolu.durum().then(s=>{bitir(),durumAl(s);
for(const[o,v]of tampon)canliOlay(o,v)}).catch(bitir)},400)}async function megafonGoster(p,post){if(!kisiler.get(p))return;let metin=null;try{const r=await Sunucu.cagir("square_get",{p_post:post});metin=
r?.body??null,metin&&(metin=await Ceviri.balonMetni({...r,post_id:r.post_id??post},"post").catch(()=>null)??metin)}catch{metin=null}kapandi||!ms||kart.megafon(p,metin)}function canliOlay(olay,v){if(!ms||
kapandi)return;if(olayTampon&&(olay==="square.moved"||olay==="square.emote"||olay==="square.podium"||olay==="square.ride")&&olayTampon.push([olay,v]),olay==="square.ride"){surusOlay(v);return}if(olayTampon&&
olay==="square.street_tip"&&olayTampon.push([olay,{...v,tekrar:!0}]),olay==="square.entered"&&v?.p!==ms.presence_id&&d&&(d.yalniz=!1,yalniz?.gizle()),olay==="square.entered"||olay==="square.updated"){
durumIste();return}if(olay==="square.left"){if(v.p===ms.presence_id){meydanaGir();return}kisiler.delete(v.p)&&(kart.cik(v.p,!1,MEYDAN_KAPI[v.door]?v.door:null),kart.yaz(sahneVerisi()),kisilerYaz());return}
if(olay==="square.podium"){const k2=kursuDurum;k2&&(v.speaker??null)===(k2.speaker??(k2.speaker_hidden?v.speaker:null))&&(v.post??null)===(k2.post?.post_id??null)&&Number(v.queue??0)===Number(k2.queue_length??
0)&&k2.post?(k2.post.applause=Number(v.applause??k2.post.applause),kursuUygula(k2)):durumIste();return}if(olay==="square.post"){megafonGoster(v.p,v.post),akisGecikmeli();return}if(olay==="square.stree\
t"){durumIste();return}if(olay==="square.street_tip"){sokakBahsisOlay(v);return}if(olay==="square.signing"){gecikmeliTazele();return}if(olay==="square.treat"){ikramOlay(v);return}if(olay==="square.fai\
r"){senlik.olay(v);return}if(olay==="square.pet_fetch"){v.p!==ms.presence_id&&kisiler.has(v.p)&&(kart.eylem(v.p,"fetch",null),kart.hayvanGetir(v.p,v.x,v.z));return}if(olay==="square.photo"){kisiler.has(
v.p)&&kart.fotoAni(v.p,(v.f??[]).filter(q=>kisiler.has(q)),String(v.pose??"dogal"));return}if(olay==="square.pet_trick"){v.p!==ms.presence_id&&kisiler.has(v.p)&&(kart.eylem(v.p,"trick",null),kart.hayvanNumara(
v.p,v.trick));return}if(olay==="square.pet_play"){v.p!==ms.presence_id&&kart.hayvanOyna(v.p,v.q),v.q===ms.presence_id&&durumIste();return}const k=kisiler.get(v.p);!k||k.me||(olay==="square.moved"?(kart.
yuru(v.p,Number(v.x),Number(v.z),!1,!0,!!v.run),Object.assign(k,{moved_at:v.at,x:Number(v.x),z:Number(v.z),emote:null,emote_target:null}),cayYaz()):olay==="square.emote"&&(kart.eylem(v.p,v.e,v.to??null),
Object.assign(k,{emote_at:v.at,emote:v.e,emote_target:v.to??null}),cayYaz(),v.e==="wave"&&v.to&&v.to===ms.presence_id&&tost(k.hidden?\u00E7("Biri sana el sallad\u0131."):\u00E7("{ad} sana el sallad\u0131.",
{ad:k.name}),"hand"),v.e==="snowball"&&v.to&&v.to===ms.presence_id&&tost(k.hidden?\u00E7("Biri sana kar topu att\u0131!"):\u00E7("{ad} sana kar topu att\u0131! Kar\u015F\u0131l\u0131k vermek i\xE7in ona dokun.",
{ad:k.name}),"snowflake")))}const binik=()=>!!benimki()?.ride?.kind,surusKurali=()=>ms?meydanSurusKurali(ms.rule):null,benHiz=(kos=!1)=>{const sk=surusKurali(),t=benimki()?.ride?.kind;return t&&sk?.hiz[t]||
Math.max(.3,Number((kos?ms?.rule?.runCmPerSec:null)??ms?.rule?.speedCmPerSec??220)/100)},kosabilir=()=>Number(ms?.rule?.runCmPerSec??0)>0&&!binik(),kosarak=()=>kosabilir()&&Tuslar.basili("kos"),RIDE_NEDEN={
rented:\u00E7("Arac\u0131n kirada; kira bitince binebilirsin."),cargo:\u00E7("Arac\u0131n y\xFCk ta\u015F\u0131yor; d\xF6n\xFCnce binebilirsin.")};function surusDugmeYaz(){const a=ms?.my_vehicle??null,
sk=surusKurali();if(!ms||!sk||!a?.kind||!sk.hiz[a.kind]){kart.surusDugme(null);return}kart.surusDugme({tur:binik()?benimki().ride.kind:a.kind,binik:binik(),kullanilir:!!a.usable,neden:a.reason??null})}
let surusSon=0,surusIstek=null;async function surusIste(bin){if(!ms)return tost(\u00E7("Meydana giriliyor\u2026"),"footprints"),!1;if(surusIstek)return surusIstek;const a=ms.my_vehicle;if(bin&&!binik()){
if(!a?.kind)return tost(\u00E7("Kara arac\u0131n yok; garaj\u0131na bir bisiklet, motosiklet ya da otomobil koy."),"car"),!1;if(!a.usable)return tost(RIDE_NEDEN[a.reason]??\u00E7("Arac\u0131na \u015Fimdi binilm\
ez."),"car"),!1;if(kursuDurum?.speaking||sokakCaliyor())return tost(\u00E7("K\xFCrs\xFCde, k\xFCrs\xFC s\u0131ras\u0131nda ya da sokakta \xE7alarken araca binilmez."),"car"),!1}return!bin&&!binik()?!0:
Number(ms.rule?.emoteMinMs??2e3)-(Date.now()-surusSon)>0?(tost(\u00E7("Biraz yava\u015F: bir sonraki ad\u0131m az sonra."),"car"),!1):(surusSon=Date.now(),cayNiyetBitir(),surusIstek=(async()=>{try{const r=await MeydanYolu.
sur(bin);return kapandi||!ms?!1:(surusUygula(ms.presence_id,r?.ride??null,r?.x??null,r?.z??null),!0)}catch(e){return tost(hataMetni(e),"car"),durumIste(),!1}finally{surusIstek=null}})(),surusIstek)}function surusUygula(p,ride,x,z){
const k=kisiler.get(p);if(!k)return;const ayni=JSON.stringify(k.ride??null)===JSON.stringify(ride??null)&&(x==null||Number(k.x)===Number(x)&&Number(k.z)===Number(z));k.ride=ride??null,x!=null&&z!=null&&
Object.assign(k,{x:Number(x),z:Number(z)}),ayni||kart.surus(p,k.ride,x!=null?Number(x):null,z!=null?Number(z):null),p===ms?.presence_id&&(k.ride&&Object.assign(k,{emote:null,emote_target:null}),surusDugmeYaz(),
cayYaz())}function surusYerel(ride){ms&&surusUygula(ms.presence_id,ride,null,null)}function surusOlay(v){kisiler.has(v.p)&&surusUygula(v.p,v.ride??null,v.x??null,v.z??null)}let cayNiyet=null;function cayNiyetBitir(){
cayNiyet&&(clearTimeout(cayNiyet.zaman),cayNiyet=null)}async function cayaOtur(){if(!ms){tost(d?.yolda?\u00E7("Yoldayken \xE7ay bah\xE7esine oturulmaz."):\u00E7("Meydana giriliyor\u2026"),"footprints");
return}if(binik()&&!await surusIste(!1))return;const ben=benimki();if(!ben)return;if(kart.sandalyede?.(ms.presence_id)){Konusma.ac("burasi");return}const benX=Number(ben.x)/100,benZ=Number(ben.z)/100,
digerleri=[...kisiler.values()].filter(k=>!k.me).map(k=>({x:Number(k.x)/100,z:Number(k.z)/100})),s=meydanBosSandalye(digerleri,[benX,benZ]);if(!s){tost(\u00E7("\xC7ay bah\xE7esinde bo\u015F yer yok; biraz sonra \
yeniden dene."),"message-circle");return}const x=Math.round(s.x*100),z=Math.round(s.z*100);if(cayNiyetBitir(),yuruIste(x,z,null,!0),!ms||yuruS.hedef?.[0]!==x||yuruS.hedef?.[1]!==z)return;sahneyiGoster();
const w=ms.rule??{},yol=kart.kalanYol(ms.presence_id)??Math.hypot(s.x-benX,s.z-benZ),hiz=Math.max(.3,Number(w.speedCmPerSec??220)/100);cayNiyet={x,z,zaman:setTimeout(cayaVardi,Math.max(400,(hareketAzalt?
0:yol/hiz*1e3)+200))}}function sahneyiGoster(){const el=$("#meydan-kart",kap);if(!el)return;const r=el.getBoundingClientRect();(r.top<0||r.bottom>window.innerHeight)&&el.scrollIntoView({block:"start",
behavior:hareketAzalt?"auto":"smooth"})}function cayaVardi(){const n=cayNiyet;if(cayNiyet=null,!n||!ms||yuruS.hedef?.[0]!==n.x||yuruS.hedef?.[1]!==n.z)return;const bekle=Number(ms.rule?.emoteMinMs??2e3)-
(Date.now()-sonEylem);if(bekle>0){cayNiyet={...n,zaman:setTimeout(cayaVardi,bekle+50)};return}eylemYap("sit"),Konusma.ac("burasi")}function yuruIste(x,z,kapi=null,caya=!1){if(arabaNiyetBitir(),!ms){tost(
d?.yolda?\u00E7("Yoldayken meydana girilmez; vard\u0131\u011F\u0131n \u015Fehrin meydan\u0131na girersin."):\u00E7("Meydana giriliyor\u2026"),"footprints");return}if(clearTimeout(kol.gonderZaman),caya||
cayNiyetBitir(),sokakCaliyor()){sokakAyrilSor(\u00E7("Seti bitir ve y\xFCr\xFC"),"footprints",\u00E7("Y\xFCr\xFCrsen k\xF6\u015Feden ayr\u0131l\u0131rs\u0131n; set biter, kalan \xE7alma haklar\u0131n gider."),
()=>yuruIste(x,z,kapi,caya));return}if(kursuDurum?.speaking&&!kapi){pencere({ust:\u00E7("Hatip k\xFCrs\xFCs\xFC"),baslik:\u00E7("K\xFCrs\xFCden inilsin mi?"),govde:`<p class="aciklama">${esc(\u00E7("Y\
\xFCr\xFCrsen k\xFCrs\xFCden inersin; s\xF6z s\u0131radakine ge\xE7er."))}</p>`,dugmeler:[{ad:\u00E7("K\xFCrs\xFCden in ve y\xFCr\xFC"),ikon:"footprints",sinif:"altin",is:()=>{kursuDurum.speaking=!1,yuruIste(
x,z)}},{ad:\u00E7("Vazge\xE7")}]});return}const w=ms.rule??{},simdi=Date.now();if(simdi-yuruS.pencere>=6e4&&(yuruS.pencere=simdi,yuruS.n=0),yuruS.n>=Number(w.movesPerMinute??40)){tost(\u00E7("Bir daki\
kada \xE7ok fazla y\xFCr\xFCd\xFCn; biraz bekle."),"footprints");return}kapiNiyetBitir();const once=benimki(),duz=once?Math.hypot(Number(once.x)-x,Number(once.z)-z)/100:0,kos=kosarak();if(kart.yuru(ms.
presence_id,x,z,!0,!0,kos),kapi){const yol=kart.kalanYol(ms.presence_id)??duz,hiz=benHiz(kos);kapiNiyet={kapi,zaman:setTimeout(()=>kapidanGec(kapi),Math.max(700,(hareketAzalt?0:yol/hiz*1e3)+250))},kart.
kapiYuruyor(kapi)}benYerel={t:Date.now(),veri:{x,z,emote:null,emote_target:null}},once&&(Object.assign(once,benYerel.veri),cayYaz()),yuruS.hedef=[x,z],yuruS.bekleyen=[x,z,kos],clearTimeout(yuruS.zaman),
yuruS.zaman=setTimeout(yuruGonder,Math.max(0,yuruS.son+Number(w.moveMinMs??600)+60-simdi))}async function yuruGonder(){const h=yuruS.bekleyen;if(yuruS.bekleyen=null,!(!h||!ms||kapandi)){yuruS.son=Date.
now(),yuruS.n++;try{await MeydanYolu.yuru(h[0],h[1],{veritabani:dbEylem,kos:!!h[2]}),dbEylem=!1}catch(e){e?.kod==="WALK_NOT_IN_SQUARE"?meydanaGir():(tost(hataMetni(e),"footprints"),durumIste())}}}const KOL_ARA=1650,
KOL_ADIM=120,KOL_ILERI=1.6,kolSinir=()=>Number(ms?.rule?.movesPerMinute??40)-2;function sunucuyaYer(x,z,kos=!1){const w=ms?.rule??{},simdi=Date.now();return simdi-yuruS.pencere>=6e4&&(yuruS.pencere=simdi,
yuruS.n=0),yuruS.n>=kolSinir()||simdi-yuruS.son<Number(w.moveMinMs??600)+60?!1:(clearTimeout(yuruS.zaman),yuruS.hedef=[x,z],yuruS.bekleyen=[x,z,kos],yuruGonder(),!0)}function yerelYer(x,z,kos=!1){kart.
yuru(ms.presence_id,x,z,!0,!1,kos),benYerel={t:Date.now(),veri:{x,z,emote:null,emote_target:null}};const once=benimki();once&&Object.assign(once,benYerel.veri)}function kolDegisti(vx,vy,kos=!1){kol.v=
[vx,vy],kol.kos=!!kos;const aktif=Math.hypot(vx,vy)>0;aktif&&!kol.aktif?(kol.aktif=!0,clearTimeout(kol.gonderZaman),kolAdim()):!aktif&&kol.aktif&&(kol.aktif=!1,kart.kolda(!1),kolBirakti())}function kolAdim(){
if(clearTimeout(kol.zaman),kol.zaman=null,!kol.aktif||kapandi||(kart.kolda(!0),kol.zaman=setTimeout(kolAdim,KOL_ADIM),!ms||kol.engel))return;const ben=kart.kendiYer();if(!ben)return;const[dx,dz]=kart.
kolYonu(kol.v[0],kol.v[1]);if(!dx&&!dz)return;if(kursuDurum?.speaking||sokakCaliyor()){kol.engel=!0,yuruIste(Math.round(ben.x*100),Math.round(ben.z*100));return}const alan=meydanAlani(ms.rule),sk=binik()?
surusKurali():null,kos=kol.kos&&kosabilir(),hizM=benHiz(kos),sehirde=!!kart.sehir&&typeof kart.yurunurHedef=="function",hedefFn=(x,z)=>sehirde?kart.yurunurHedef(x,z,[ben.x,ben.z]):sk?meydanSurusHedef(
x,z,alan,sk.sokaklar,[ben.x,ben.z]):meydanHedef(x,z,alan),ileri=sk||kos?Math.min(4,KOL_ILERI*hizM/2.2):KOL_ILERI,[hx,hz]=hedefFn(ben.x+dx*ileri,ben.z+dz*ileri);if(!((hx-ben.x)*dx+(hz-ben.z)*dz<.08)&&(kapiNiyetBitir(),
cayNiyetBitir(),yerelYer(Math.round(hx*100),Math.round(hz*100),kos),Date.now()-yuruS.son>=KOL_ARA)){const yol=hizM*KOL_ARA/1e3,[sx,sz]=hedefFn(ben.x+dx*yol,ben.z+dz*yol);sunucuyaYer(Math.round(sx*100),
Math.round(sz*100),kos)}}function kolBirakti(){if(clearTimeout(kol.zaman),kol.zaman=null,kol.engel=!1,!ms||kapandi)return;const ben=kart.kendiYer();if(!ben)return;const x=Math.round(ben.x*100),z=Math.
round(ben.z*100);yerelYer(x,z),kolSonYer(x,z)}function kolSonYer(x,z){if(clearTimeout(kol.gonderZaman),!ms||kapandi||kol.aktif)return;const w=ms.rule??{},simdi=Date.now();simdi-yuruS.pencere>=6e4&&(yuruS.
pencere=simdi,yuruS.n=0);const bekle=Math.max(yuruS.son+Number(w.moveMinMs??600)+60-simdi,yuruS.n>=kolSinir()?yuruS.pencere+6e4-simdi+50:0);if(bekle>0){kol.gonderZaman=setTimeout(()=>kolSonYer(x,z),bekle);
return}sunucuyaYer(x,z)}function saygiAlani(x,z){const bolge=ms?.region_id??d?.bolge;return(ms?.rule?.respect??[]).find(a=>a.region===bolge&&(x-a.x)**2+(z-a.z)**2<=a.radiusCm**2)??null}function eylemYap(e,hedef=null){
if(!ms){tost(\u00E7("Meydana giriliyor\u2026"),"hand");return}if(e==="fetch"){hayvanlaOyna("fetch");return}if(e==="kare"){meydanKare();return}if(e==="horn"&&!binik())return;if((e==="selfie"||e==="cash")&&
binik()){tost(\u00E7("\xD6nce ara\xE7tan in."),"hand");return}const oy=ms.play;if(e==="splash"&&!oy?.rain){tost(\u00E7("Ya\u011Fmur ya\u011Fm\u0131yor: su birikintisi yok."),"droplets");return}if(e===
"snowball"){if(!oy?.snow){tost(\u00E7("Yerde kar yok: kar topu yap\u0131lamaz."),"snowflake");return}if(Number(oy.snowballs_left??1)<=0){tost(\u00E7("Bug\xFCnl\xFCk yeter: yar\u0131n yine kar topu atabilirsin."),
"snowflake");return}const h=hedef?kisiler.get(hedef):null,ben=benimki(),menzil=Number(ms.rule?.weather?.snowball?.rangeCm??1500);if(h&&ben&&Math.hypot(Number(h.x)-Number(ben.x),Number(h.z)-Number(ben.
z))>menzil){tost(\u00E7("\xC7ok uzak: kar topu oraya varmaz; biraz yakla\u015F."),"snowflake");return}}const benY=kart.kendiYer?.();if(benY&&saygiAlani(Math.round(benY.x*100),Math.round(benY.z*100))?.
emotes.includes(e)){tost(\u00E7("Buras\u0131 sayg\u0131 alan\u0131: dans ve \u015Faka hareketi yap\u0131lmaz."),"landmark");return}kapiNiyetBitir(),arabaNiyetBitir();const simdi=Date.now();if(simdi-sonEylem<
Number(ms.rule?.emoteMinMs??2e3)){tost(\u00E7("Biraz yava\u015F: bir sonraki ad\u0131m az sonra."),"hand");return}(e==="sit"||e==="dance"||e==="splash"||e==="snowball")&&binik()&&surusYerel(null),sonEylem=
simdi,dbEylem=!0,kart.eylem(ms.presence_id,e,hedef),benYerel={t:simdi,veri:{...benYerel&&simdi-benYerel.t<4e3?benYerel.veri:{},emote:e,emote_target:hedef}};const benim=benimki();benim&&(Object.assign(
benim,{emote:e,emote_target:hedef}),cayYaz()),MeydanYolu.eylem(e,hedef).then(j=>{e==="snowball"&&ms?.play&&j?.left!=null&&(ms.play.snowballs_left=Number(j.left)),e==="dance"&&j?.fair&&senlik.dansYanit(
j.fair)}).catch(err=>{tost(hataMetni(err),"hand"),durumIste()})}const hayvanimAdi=()=>{const h=benimki()?.pet;return h?h.name??evcilCinsAdi(h.breed):""};function hayvanlaOyna(tur){const hp=ms?.pet_play;
if(!hp){tost(\u00E7("Hayvan\u0131n meydanda seninle de\u011Fil."),"paw-print");return}if(Number(hp.left??1)<=0){tost(\u00E7("Bug\xFCnl\xFCk yeter: meydanda g\xFCnde en \xE7ok {n} oyun.",{n:Number(hp.per_day??
40)}),"paw-print");return}const benY=kart.kendiYer?.();if(!benY)return;const bx=Math.round(benY.x*100),bz=Math.round(benY.z*100);if(saygiAlani(bx,bz)?.emotes.includes(tur==="fetch"?"fetch":"trick")){tost(
\u00E7("Buras\u0131 sayg\u0131 alan\u0131: dans ve \u015Faka hareketi yap\u0131lmaz."),"landmark");return}const simdi=Date.now();if(simdi-sonEylem<Number(ms.rule?.emoteMinMs??2e3)){tost(\u00E7("Biraz \
yava\u015F: bir sonraki ad\u0131m az sonra."),"hand");return}let hedef=null;if(tur==="fetch"&&(hedef=meydanTopHedef(bx,bz,Number(benY.yon??0),meydanAlani(ms.rule),ms.rule?.city?Number(ms.rule.city.radiusCm)/
100:null,Number(hp.min_cm??250),Number(hp.max_cm??800)),!hedef)){tost(\u00E7("Top oraya at\u0131lmaz; y\xFCr\xFCnebilen bir yere at."),"volleyball");return}kapiNiyetBitir(),arabaNiyetBitir(),binik()&&
surusYerel(null),sonEylem=simdi,dbEylem=!0;const e=tur==="fetch"?"fetch":"trick";kart.eylem(ms.presence_id,e,null);let sahneBitti=!hedef,yanit=null;const bildir=()=>{if(!sahneBitti||!yanit)return;const j=yanit,
tr=j.pet?.species??ms?.pet_play?.species;yanit=null;const ad=j.pet?.name??hayvanimAdi();j.new_trick?tost(\u00E7("{ad} yeni bir numara \xF6\u011Frendi: {numara}.",{ad,numara:EVCIL_NUMARA_AD[j.new_trick]??
j.new_trick}),"sparkles"):j.played&&tost(tr==="kedi"?\u00E7("{ad} yumakla oynad\u0131; sevgisi artt\u0131.",{ad}):\u00E7("{ad} topu getirdi; sevgisi artt\u0131.",{ad}),"paw-print")},sahneSonu=()=>{sahneBitti=
!0,bildir()};hedef?(kart.hayvanGetir(ms.presence_id,hedef[0],hedef[1],sahneSonu),setTimeout(sahneSonu,8e3)):kart.hayvanNumara(ms.presence_id,tur),benYerel={t:simdi,veri:{...benYerel&&simdi-benYerel.t<
4e3?benYerel.veri:{},emote:e,emote_target:null}},MeydanYolu.hayvanlaOyna(tur,hedef?.[0]??null,hedef?.[1]??null).then(j=>{ms?.pet_play&&(ms.pet_play.left=Number(j?.left??ms.pet_play.left),j?.wait!=null&&
(ms.pet_play.wait=Number(j.wait)),j?.new_trick&&!(ms.pet_play.tricks??[]).includes(j.new_trick)&&(ms.pet_play.tricks=[...ms.pet_play.tricks??[],j.new_trick]),yanit=j??{},bildir())}).catch(err=>{tost(hataMetni(
err),"paw-print"),durumIste()})}function meydanKare(){const b=$('#meydan-eylemler [data-meydan-eylem="kare"]',kap),yer2=$("[data-sahne-kare]",kap)?.dataset.kareYer||ms?.region_id||null;if(!b||b.disabled)
return;const benim=benimki()?.pet?.id??null;b.disabled=!0,Promise.resolve(kareStudyo({sahne:"square",yer:yer2,kaynak:b,hayvanlar:benim?[benim]:null})).finally(()=>{b.isConnected&&(b.disabled=!1)})}function hayvanOyunDugmeleri(){
const hp=ms?.pet_play;return hp?[{ad:meydanTopAdi(hp.species),ikon:"volleyball",sinif:"altin",is:()=>hayvanlaOyna("fetch")},...(hp.tricks??[]).filter(t=>EVCIL_NUMARA_AD[t]).map(t=>({ad:EVCIL_NUMARA_AD[t],
ikon:"sparkles",is:()=>hayvanlaOyna(t)}))]:[]}function havaOyunuYaz(){const p=ms?.play??null,benimki_=Gorunus.al(Durum.v.ozet?.character?.id)?.look,ozel=ms?.rule?.moves?karakterHareketi(benimki_)?.e??
null:null;kart.havaDugme(p||ozel?{yagmur:!!p?.rain,kar:!!p?.snow,ozel}:null),kart.hayvanDugme(ms?.pet_play?{tur:ms.pet_play.species}:null),yakinKapi=void 0}const arabaD=()=>ms?.play?.cart??null,URUN={
dondurma:{al:\u00E7("Dondurma al"),ismarla:\u00E7("Dondurma \u0131smarla"),araba:\u00E7("Dondurma arabas\u0131"),ik:"ice-cream-cone",aldin:\u00E7("Dondurma ald\u0131n; afiyet olsun!"),aciklama:\u00E7(
"S\u0131cak g\xFCn\xFCn serinli\u011Fi: k\xFClahta dondurma. Eline al\u0131rs\u0131n; meydanda gezerken herkes g\xF6r\xFCr.")},kestane:{al:\u00E7("Kestane al"),ismarla:\u00E7("Kestane \u0131smarla"),araba:\u00E7(
"Kestane arabas\u0131"),ik:"flame",aldin:\u00E7("Kestane ald\u0131n; afiyet olsun!"),aciklama:\u00E7("So\u011Fuk g\xFCn\xFCn s\u0131cakl\u0131\u011F\u0131: k\xF6zde kestane. K\xE2\u011F\u0131t k\xFClahta elinde; meydanda gezerken herkes g\xF6r\xFCr.")}},
arabaUrun=()=>URUN[arabaD()?.item]??null,saatYazi=h=>`${String(Number(h)).padStart(2,"0")}${DIL.kod==="tr"?".":":"}00`,arabaSaat=c=>\u00E7("Her g\xFCn {a}\u2013{b} aras\u0131 a\xE7\u0131k.",{a:saatYazi(
c.open_hour),b:saatYazi(c.close_hour)}),arabaKalan=c=>Math.max(0,Number(c?.per_day??0)-Number(c?.bought??0));function arabaEngel(c,kime=null){if(!c||!URUN[c.item])return \u00E7("Meydana giriliyor\u2026");
if(!c.open)return \u00E7("Araba \u015Fimdi kapal\u0131.")+" "+arabaSaat(c);if(arabaKalan(c)<=0)return \u00E7("Bug\xFCnl\xFCk bu kadar: arabadan g\xFCnde en \xE7ok {n} kez al\u0131n\u0131r.",{n:Number(
c.per_day)});if(kime){const k=kisiler.get(kime);if(!k||k.me)return \u00E7("Bu ki\u015Fi art\u0131k meydanda de\u011Fil.");if(k.hidden||benimki()?.hides_name)return \u00E7("Ad\u0131n\u0131 gizleyenle \u0131smarlama v\
e hediye olmaz.");if(k.character_id&&(c.treated??[]).includes(k.character_id))return \u00E7("Bug\xFCn bu ki\u015Fiye yeterince \u0131smarlad\u0131n.")}return null}function arabaKart(){const c=arabaD(),
U=arabaUrun();if(!c||!U){tost(\u00E7("Meydana giriliyor\u2026"),"hand");return}const engel=arabaEngel(c);pencere({ust:\u00E7("Meydan"),baslik:U.araba,govde:`<div class="meydan-araba-kart" data-araba="${esc(
c.item)}">
            <p class="aciklama">${esc(U.aciklama)}</p>
            <p class="satir" style="gap:6px;flex-wrap:wrap"><span class="cip">${ikon(U.ik)}${esc(\u00E7("{kr} kredi",{kr:kr(c.price)}))}</span>
              <span class="cip">${ikon("clock")}${esc(arabaSaat(c))}</span>
              <span class="cip" data-araba-kalan="${arabaKalan(c)}">${esc(\u00E7("Bug\xFCn {a}/{b}",{a:Number(c.bought),b:Number(c.per_day)}))}</span></p>
            <p class="kucuk">${esc(\u00E7("Keyfin biraz artar. Birine \u0131smarlamak i\xE7in meydanda ona dokun."))}</p>
            ${engel?`<p class="kucuk mekan-sahne-engel" data-araba-engel>${esc(engel)}</p>`:""}</div>`,dugmeler:engel?[{ad:\u00E7("Tamam")}]:[{ad:`${U.al} \xB7 ${\u00E7("{kr} kredi",{kr:kr(c.price)})}`,
ikon:U.ik,sinif:"altin",is:()=>arabayaGit(null)},{ad:\u00E7("Kapat")}]})}let arabaNiyet=null,arabaIstek=!1;function arabaNiyetBitir(){arabaNiyet&&(clearTimeout(arabaNiyet.zaman),arabaNiyet=null)}function arabayaGit(kime=null){
const engel=arabaEngel(arabaD(),kime);if(engel){tost(engel,arabaUrun()?.ik??"store");return}const[x,z]=meydanArabaOnu(),ben=kart.kendiYer?.(),uz=ben?Math.hypot(ben.x-x/100,ben.z-z/100):null;if(uz!=null&&
uz<.8&&!ben.yuruyor){arabaAl(kime);return}if(yuruIste(x,z),!ms)return;const yol=kart.kalanYol(ms.presence_id)??uz??0;arabaNiyet={kime,zaman:setTimeout(()=>{arabaNiyet=null,arabaAl(kime)},Math.max(900,
(hareketAzalt?0:yol/benHiz()*1e3)+400))}}async function arabaAl(kime=null,tekrar=!1){const c=arabaD(),U=arabaUrun();if(!c||!U||arabaIstek||kapandi)return;const engel=arabaEngel(c,kime);if(engel){tost(
engel,U.ik);return}arabaIstek=!0;try{const j=await MeydanYolu.arabaAl(c.item,Number(c.price),kime);if(kapandi||!ms)return;c.bought=Number(c.bought??0)+1;const k=kime?kisiler.get(kime):null;k?.character_id&&
(c.treated=[...c.treated??[],k.character_id]),kart.ikram(kime??ms.presence_id,{item:j.item,until:j.until}),tost(kime?j.item==="dondurma"?\u00E7("{ad} i\xE7in dondurma \u0131smarlad\u0131n.",{ad:k?.name??
j.recipient??""}):\u00E7("{ad} i\xE7in kestane \u0131smarlad\u0131n.",{ad:k?.name??j.recipient??""}):(URUN[j.item]??U).aldin,(URUN[j.item]??U).ik),yakinKapi=void 0,Durum.ozet().catch(()=>{})}catch(e){
if(e?.kod==="CART_FAR"&&!tekrar){arabaIstek=!1,setTimeout(()=>arabaAl(kime,!0),800);return}tost(hataMetni(e),U.ik),durumIste()}finally{arabaIstek=!1}}function ikramOlay(v){if(kisiler.has(v.p)&&(kart.ikram(
v.p,{item:v.item,until:v.until}),v.p===ms.presence_id&&v.from&&v.from!==ms.presence_id)){const kim=kisiler.get(v.from),ad=kim&&!kim.hidden?kim.name:null;tost(senlik.ikramYazi(v.item,ad)??(v.item==="do\
ndurma"?ad?\u00E7("{ad} sana dondurma \u0131smarlad\u0131!",{ad}):\u00E7("Biri sana dondurma \u0131smarlad\u0131!"):ad?\u00E7("{ad} sana kestane \u0131smarlad\u0131!",{ad}):\u00E7("Biri sana kestane \u0131\
smarlad\u0131!")),URUN[v.item]?.ik??MEYDAN_SENLIK_URUN[v.item]?.ik??"gift")}}function arabaYanimda(ben){const c=arabaD();if(!ben||ben.yuruyor||!c||!URUN[c.item])return null;const[x,z]=meydanArabaOnu();
return Math.hypot(x/100-ben.x,z/100-ben.z)<=2.6?c:null}const kapiKilidi=kapi=>meydanKapilari(d,benimUlke()).find(k=>k.kapi===kapi)?.kilit??null;function kapiNiyetBitir(){girinceHamle=null,kapiNiyet&&(clearTimeout(
kapiNiyet.zaman),kapiNiyet=null,kart.kapiYuruyor(null))}function kapiyaGit(kapi,hemen=!1,kapiGec=!1){const K=MEYDAN_KAPI[kapi];if(!K||!d)return;const kilit=kapiKilidi(kapi);if(kilit){tost(kilit,"lock");
return}const sv=kapiGec?null:meydanKapiSeviyesi(kapi);if(sv&&kapi!=="carsi"){pencere({ust:K.ad,baslik:kapiKilitYazi(sv),govde:`<p class="aciklama">${esc(\u00E7("\u015Eimdi Seviye {n}. Kap\u0131lar yaln\u0131z neyin \
\xF6nde g\xF6r\xFCnece\u011Fini belirler; haklar\u0131n aynen duruyor.",{n:sayi(Number(Durum.v.askerlik?.soldier?.level??1))}))}</p>`,dugmeler:[{ad:\u00E7("Yine de gir"),ikon:"door-open",sinif:"altin",
is:()=>kapiyaGit(kapi,hemen,!0)},{ad:\u00E7("Tamam")}]});return}if(sokakCaliyor()){sokakAyrilSor(\u00E7("Seti bitir ve git"),"door-open",\u00E7("Mek\xE2na girersen k\xF6\u015Feden ayr\u0131l\u0131rs\u0131n; set biter, kalan \xE7a\
lma haklar\u0131n gider."),()=>kapiyaGit(kapi,hemen,kapiGec));return}const yerK=ms?.rule?.doors?.[kapi];if(!ms||!yerK){kapiNiyetBitir(),K.mekan&&typeof MekanYolu=="object"?MekanYolu.kapidan(K.mekan,null):
Kabuk.git(K.rota);return}if(hemen){kapidanGec(kapi);return}yuruIste(Number(yerK.x),Number(yerK.z),kapi)}let yakinKapi,kemerYeri=null,kemerKare=0;function kemerIzle(){if(kapandi||!oyunEk?.siluet){kemerKare=
0;return}kemerKare=requestAnimationFrame(kemerIzle),kemerYeri&&oyunEk.eylem&&oyunEk.eylemYer(kart.ekranYeri(...kemerYeri))}function kapiYakini(){if(!oyunEk)return;const ben=ms?kart.kendiYer():null;let en=null;
if(ben)for(const[kapi,y]of Object.entries(ms.rule?.doors??{})){if(!MEYDAN_KAPI[kapi])continue;const u=Math.hypot(Number(y.x)/100-ben.x,Number(y.z)/100-ben.z);u<=2.8&&(!en||u<en.u)&&(en={kapi,u})}const k=en?.
kapi??null,kilit=k?kapiKilidi(k)??(k!=="carsi"&&meydanKapiSeviyesi(k)?kapiKilitYazi(meydanKapiSeviyesi(k)):null):null,ks=sokakSet(),sk=!k&&ben&&!ben.yuruyor&&Math.hypot(MEYDAN_YER.sokak.x-ben.x,MEYDAN_YER.
sokak.z-ben.z)<=2.4?ks?.mine?ks.can_play?"cal":"benim":ks?"dolu":"bos":null,yan2=!k&&!sk?binaYanimda(ben):null,ev=yan2?.h,isl=yan2?.co,bina=yan2?.k,ar=!k&&!sk&&!yan2?arabaYanimda(ben):null,sn=!k&&!sk&&
!yan2&&!ar?senlik.yanimda(ben):null,se=sn?senlik.eylem(sn):null,kp=SEHIR_KAPI[d?.bolge],an=!k&&!sk&&!yan2&&!ar&&!se&&kp&&ben&&!ben.yuruyor&&ben.x<kp.dip+6&&Math.abs(ben.z)<20,af=!k&&!sk&&!yan2&&!ar&&!se&&
!an&&ben&&!ben.yuruyor&&Afis.acikMi()&&Math.hypot(MEYDAN_YER.afis.x-ben.x,MEYDAN_YER.afis.z-ben.z)<=3,rh=oyunEk.siluet&&!k&&!sk&&!yan2&&!ar&&!se&&!an&&!af&&ben&&!ben.yuruyor?kart.rehberYakini?.(ben,2.4)??
null:null,anahtar=rh?"rehber:"+rh.k:k?k+(kilit?":kilit":""):sk?"sokak:"+sk:ev?"ev:"+ev.house_id+(ev.mine?":benim":""):bina?"bina:"+bina.bina.id:isl?"isletme:"+isl.company_id+(isl.mine?":benim":""):ar?
`araba:${ar.item}:${ar.open?1:0}:${arabaKalan(ar)}`:se?se.anahtar:an?"anitkabir":af?"afis":null;if(anahtar===yakinKapi)return;yakinKapi=anahtar;const kapiY=k?ms.rule.doors[k]:null;if(kemerYeri=rh?[rh.
x,1.95,rh.z]:kapiY?[Number(kapiY.x)/100,1.7,Number(kapiY.z)/100]:sk?[MEYDAN_YER.sokak.x,1.8,MEYDAN_YER.sokak.z]:af?[MEYDAN_YER.afis.x,1.7,MEYDAN_YER.afis.z]:ben?[ben.x,2.1,ben.z]:null,rh){oyunEk.eylemYaz(
{ad:\u00E7("Konu\u015F"),alt:REHBER[rh.k].kisa,ik:"message-circle",kilit:null,kisi:rh.k,is:()=>rehberKonus(rh.k)});return}if(se){oyunEk.eylemYaz(se);return}if(an){oyunEk.eylemYaz({ad:\u00E7("Sayg\u0131 dur\
u\u015Fu"),alt:\u00E7("An\u0131tkabir"),ik:"landmark",kilit:null,is:()=>simgeAc("anitkabir")});return}if(af){oyunEk.eylemYaz({ad:\u00E7("Afi\u015Flere bak"),alt:\u00E7("Afi\u015F s\xFCtunu"),ik:"image",
kilit:null,is:()=>Afis.sutun(d.bolge)});return}if(sk){oyunEk.eylemYaz({ad:sk==="cal"?\u00E7("Ritimle \xE7al"):sk==="benim"?\u00E7("Sokak k\xF6\u015Fesi"):sk==="dolu"?\u00E7("Dinle"):\u00E7("Sokakta \xE7a\
l"),alt:\u00E7("Sokak k\xF6\u015Fesi"),ik:"guitar",kilit:null,is:()=>sk==="cal"?sokakCal():sokakSayfa()});return}if(bina){oyunEk.eylemYaz({...sehirKapiEylemi(bina,sehirBinaAc),kilit:null});return}if(isl){
const id=isl.company_id;kart.isletmeBak(id),oyunEk.eylemYaz(isl.mine?{ad:\u00E7("\u0130\u015Fletmene gir"),alt:isl.name,ik:"factory",kilit:null,is:()=>Kabuk.git("sehir/uretim")}:{ad:\u00E7("\u0130\u015Fletme"),
alt:isl.name,ik:ISLETME_IKON[isl.recipe_id]??"factory",kilit:null,is:()=>isletmeKart(id,isl)});return}if(ar){const U=URUN[ar.item];oyunEk.eylemYaz({ad:U.al,alt:ar.open?\u00E7("{kr} kredi",{kr:kr(ar.price)}):
\u00E7("Kapal\u0131"),ik:U.ik,kilit:null,is:()=>arabaKart()});return}if(ev){const id=ev.house_id;kart.evBak(id),oyunEk.eylemYaz(ev.mine?{ad:\u00E7("Evine gir"),alt:\u00E7("Evim"),ik:"house",kilit:null,
is:()=>Kabuk.git("sehir/ev")}:{ad:\u00E7("Sat\u0131l\u0131k"),alt:\u00E7("{kr} kr",{kr:kr(ev.price)}),ik:"key-round",kilit:null,is:()=>evKart(id,ev)});return}oyunEk.eylemYaz(k?{ad:\u00E7("Gir"),alt:MEYDAN_KAPI[k].
ad,ik:"door-open",kilit,oneri:!kapiKilidi(k),is:()=>kapiyaGit(k)}:null)}const FARE_YER={pano:\u00E7("Ak\u0131\u015F"),ekran:\u00E7("Resm\xEE kay\u0131tlar"),devekran:\u00E7("Dev ekran"),gundem:\u00E7(
"G\xFCndem"),kursu:\u00E7("K\xFCrs\xFC"),cay:\u00E7("\xC7ay bah\xE7esi"),hatira:\u00E7("Hat\u0131ra k\xF6\u015Fesi"),bufe:\u00E7("Gazete b\xFCfesi"),imza:\u00E7("\u0130mza masas\u0131"),yol:\u00E7("De\
vletin yolu"),sahne:\u00E7("Sahne"),etkinlik:\u00E7("Etkinlikler"),mac:\u00E7("Ma\xE7")},FARE_SENLIK={pamuk:\u00E7("Pamuk \u015Feker"),misir:\u00E7("K\xF6zde m\u0131s\u0131r"),gucolcer:\u00E7("G\xFC\xE7 \xF6l\xE7\
er")};function fareAdi(n){const yanimda=bas=>!!yakinKapi&&(yakinKapi===bas||yakinKapi.startsWith(bas+":"));if(n.tur==="kisi"){const k=kisiler.get(n.p);return k?{ad:k.hidden?\u00E7("Ad\u0131n\u0131 gizleyen biri"):
k.name??"",tur:"konus"}:null}if(n.tur==="hayvan"){const h=kisiler.get(n.p)?.pet;return h?{ad:h.name??evcilCinsAdi(h.breed),tur:"el"}:null}if(n.tur==="kus")return{ad:FARE_YER.pano,tur:"el"};if(n.tur===
"ev")return{ad:n.k.ev.mine?\u00E7("Evim"):\u00E7("Sat\u0131l\u0131k"),tur:"kapi",yakin:yanimda("ev:"+n.id)};if(n.tur==="bina"){const co=!n.k.mekan&&!n.k.bina.building_no&&n.k.isletmeler.length===1?n.k.
isletmeler[0]:null;return{ad:n.k.daireler.some(x=>x.mine)?\u00E7("Evim"):co?.name??sehirBinaAdi(n.k),tur:"kapi",yakin:yanimda("bina:"+n.id)||!!co&&yanimda("isletme:"+co.company_id)}}if(n.tur!=="yer")return null;
if(n.program)return{ad:n.program,tur:"el"};const[tur,id]=n.git.split(":");if(tur==="kapi")return MEYDAN_KAPI[id]?{ad:MEYDAN_KAPI[id].ad,tur:"kapi",yakin:yanimda(id)}:null;if(tur==="rehber")return REHBER[id]?
{ad:REHBER[id].ad,tur:"konus",yakin:yanimda(n.git)}:null;if(tur==="mudavim")return{ad:n.vur?.object.userData.ad??\u00E7("M\xFCdavim"),tur:"konus"};if(tur==="unlu")return{ad:unluAd(id),tur:"konus"};if(tur===
"simge"){const x=(d.simgeler?.simgeler??[]).find(y=>y.id===id);return x?{ad:x.ad,tur:"el",yakin:id==="anitkabir"&&yanimda("anitkabir")}:null}if(tur==="senlik")return FARE_SENLIK[id]?{ad:FARE_SENLIK[id],
tur:id==="gucolcer"?"vur":"el",yakin:yanimda(n.git)}:null;if(tur==="sokak")return{ad:\u00E7("Sokak k\xF6\u015Fesi"),tur:"el",yakin:yanimda("sokak")};if(tur==="afis")return{ad:\u00E7("Afi\u015F s\xFCtunu"),
tur:"el",yakin:yanimda("afis")};if(tur==="tellal")return{ad:\u00E7("Tellal"),tur:"konus"};if(tur==="araba"){const U=arabaUrun();return U?{ad:U.araba,tur:"el",yakin:yanimda("araba")}:null}return n.git.
startsWith("meydan-kedi-")?{ad:\u00E7("Kedi"),tur:"el"}:FARE_YER[tur]?{ad:FARE_YER[tur],tur:"el"}:null}function gorevGuncelle(){if(!oyunEk)return;if(d?.yolda&&d.yol){oyunEk.gorevYaz({ust:\u00E7("Yolda\
s\u0131n"),ad:\u00E7("{a} \u2192 {b}",{a:bolgeAdi(d.yol.from),b:bolgeAdi(d.yol.to)}),ik:"route",mesafe:null,hazir:!1,rehber:null}),kart.hedefOk(null,null),kart.rehberGorev(null);return}const h=typeof Hamle==
"object"?Hamle.ilk():null,k=h?hamleKapisi(h):null,y=k?ms?.rule?.doors?.[k]:null,ben=y?kart.kendiYer():null,u=ben?Math.hypot(Number(y.x)/100-ben.x,Number(y.z)/100-ben.z):null,uzak=u!=null&&u>2.8,rehber=h?
hamleRehberi(h):null,oteki=oyunEk.siluet&&typeof Hamle=="object"&&!Hamle.ilkGun?[...new Set(Hamle.liste(Hamle.veri).slice(1).map(x=>Siluet.rotaninEvi(x.git)).filter(Boolean))].slice(0,2):[];oyunEk.gorevYaz(
h?{git:h.git??null,oteki,ust:h.tur==="hazir"?\u00E7("\xD6d\xFCl\xFCn haz\u0131r"):h.tur==="adim"?h.ust:\u00E7("S\u0131radaki"),ad:h.ad,ik:h.tur==="hazir"?"gift":h.ik??"compass",mesafe:uzak?Math.round(
u):null,hazir:h.tur==="hazir",rehber}:null),kart.hedefOk(uzak?Number(y.x)/100:null,uzak?Number(y.z)/100:null),kart.rehberGorev(rehber),uzak&&!hedefeDonuldu&&h?.tur==="adim"&&Hamle.ilkGun&&kart.hedefeDon?.()&&
(hedefeDonuldu=!0)}function rehberKonus(k){const R=REHBER[k];if(!R)return;const h=typeof Hamle=="object"?Hamle.ilk():null,sahip=h?hamleRehberi(h):null,onun=sahip===k,is=h?onun?\u00E7("S\u0131radaki i\u015Fin: {\
ad}",{ad:h.ad}):\u00E7("S\u0131radaki i\u015Fin i\xE7in {kim} seni bekliyor: {ad}",{kim:REHBER[sahip]?.ad??"",ad:h.ad}):"",tanisti=rehberTanisti(k);tanisti||rehberTanis(k);const yolu=k==="riza"&&d?.devlet&&
d.ulke===benimUlke()?d.devlet:null,hv=hediyeRehberi(),onda=hv===k,seri=Number(hediye?.streak??0),hediyeYazi=onda?`<div class="rehber-hediye"><span class="rehber-hediye-ik" aria-hidden="true">${ikon("g\
ift")}</span><p><b>${esc(\u00E7("G\xFCn\xFCn hediyesi"))}</b>
          ${esc(\u00E7("{ad} bug\xFCn sana k\xFC\xE7\xFCk bir hediye ay\u0131rd\u0131.",{ad:R.kisa}))}${seri>0?` ${esc(\u00E7("Serin {n} g\xFCn; bug\xFCn al\u0131rsan {m} olur.",{n:seri,m:seri+1}))}`:
""}</p></div>`:hv?`<p class="aciklama">${esc(\u00E7("Bug\xFCn g\xFCn\xFCn hediyesini {ad} veriyor; ona da u\u011Fra.",{ad:REHBER[hv]?.ad??""}))}</p>`:"";pencere({ust:R.rol,baslik:R.ad,ses:"rehber_balo\
n",govde:`<div class="rehber-konusma"><span class="avatar" aria-hidden="true">${avatarSvg(R.ad,R.look)}</span><p>${esc(tanisti&&yolu?DevletYolu.muhtarSozu(yolu):tanisti?rehberGununSozu(k):R.soz)}${!tanisti&&
yolu?` ${esc(DevletYolu.muhtarSozu(yolu))}`:""}</p></div>
          ${hediyeYazi}${is?`<p class="aciklama">${esc(is)}</p>`:""}`,dugmeler:[...onda?[{ad:\u00E7("Hediyeyi al"),ikon:"gift",sinif:"altin",is:()=>hediyeAl(k)}]:[],...yolu&&!(onun&&h?.kod==="road")?[
{ad:\u00E7("Yola bak"),ikon:"landmark",sinif:onda?"":"altin",is:()=>{DevletYolu.ac()}}]:[],...onun?[{ad:\u00E7("Hadi gidelim"),ikon:"footprints",sinif:onda||yolu&&h?.kod!=="road"?"":"altin",is:()=>gorevDokun()}]:
[],{ad:\u00E7("Soru sor"),ikon:"message-circle",is:()=>RehbereSor.ac()},{ad:\u00E7("Sonra")}]})}function rehberGununSozu(k){const u=yerelUlke(d?.bolge)??rehberUlke,an=yerelAn(yerelSaatDilimi(u));return rehberSozu(
k,{ulke:u,gun:an.gun,saat:an.saat,hava:d?{tur:d.hava,guclu:d.havaGuclu}:null,bayram:yerelBayram(u,an.gun),mac:rehberMac()})}async function hediyeAl(k){const R=REHBER[k];let r;try{r=await Sunucu.yap("g\
uide_gift_claim")}catch(e){throw hediyeYukle(!0).then(()=>{!kapandi&&d&&kart.yaz(sahneVerisi())}),e}hediye={...hediye??{},...r,on:!0,claimed:!0},!kapandi&&d&&kart.yaz(sahneVerisi());const seri=Number(
r.streak??1),en=Number(r.best??seri),madalya=hediyeMadalyaYazisi(seri,en);pencere({ust:\u00E7("G\xFCn\xFCn hediyesi"),baslik:R.ad,ses:"odul",govde:`<div class="rehber-konusma"><span class="avatar" ari\
a-hidden="true">${avatarSvg(R.ad,R.look)}</span><p>${esc(rehberHediyeNotu(k,yerelUlke(d?.bolge)??rehberUlke,r.day))}</p></div>
          <p class="rehber-hediye-sonuc">${ikon("face-slightly-smiling")}<span>${esc(\u00E7("Keyfin {n} artar.",{n:Number(r.mood??0)}))}</span></p>
          <p class="aciklama">${esc(seri>1?\u00E7("Seri: {n} g\xFCn \xFCst \xFCste (en uzun {en}). Yar\u0131n ba\u015Fka bir rehber bekliyor.",{n:seri,en}):\u00E7("Yar\u0131n ba\u015Fka bir rehber bekliyor; her\
 g\xFCn gelirsen serin uzar."))}</p>
          ${madalya?`<p class="rehber-hediye-madalya">${ikon("heart-handshake")}<span>${esc(madalya)}</span></p>`:""}`,dugmeler:[{ad:\u00E7("Te\u015Fekk\xFCrler"),sinif:"altin"}]})}function gorevDokun(){
if(d?.yolda){Kabuk.git("sehir/yol");return}const h=typeof Hamle=="object"?Hamle.ilk():null;if(!h)return;const k=hamleKapisi(h);if(k&&ms?.rule?.doors?.[k]&&!kapiKilidi(k)){kapiyaGit(k),girinceHamle=h;return}
Hamle.yap(h)}let telefonBirak=null;function oyunKur(){if(oyunEk=OyunEkrani.kur({kol:kolDegisti,dondur:r=>kart.kameraDondur(r),harita:()=>Kabuk.git("dunya/harita"),telefon:()=>typeof Telefon=="object"?
Telefon.acik?Telefon.kapat():Telefon.ac():Kabuk.git("hayat/profil"),profil:()=>Kabuk.git("hayat/profil"),gorev:gorevDokun}),kap.append(oyunEk.el),typeof Hedef=="object"&&Hedef.meydan(oyunEk.el),yalniz=
Yalniz.kur(oyunEk,()=>!kapandi&&!sokakCaliyor()&&Yalniz.uygun(d,ms,kisiler),()=>{d.yalniz=!1}),typeof Telefon=="object"){const d1=Telefon.dugmeBagla(oyunEk),d2=Telefon.meydanBagla({kapilar:()=>ms?.rule?.
doors??null,kendiYer:()=>ms?kart.kendiYer():null,kapiyaGit:(k,{kapiGec=!1}={})=>{kapandi||kapiyaGit(k,!1,kapiGec)}});telefonBirak=()=>{d1(),d2()}}kapiYakini(),gorevGuncelle()}function kapidanGec(kapi){
const K=MEYDAN_KAPI[kapi],sonra=girinceHamle;if(kapiNiyetBitir(),kapandi||!K)return;clearTimeout(yuruS.zaman),yuruS.bekleyen=null,ms&&(ms=null,kanalBirak?.(),kanalBirak=null,MeydanYolu.cik(kapi).catch(
()=>{})),OyunModu.kapidanCikti(kapi);const hedef=sonra?.git&&K.bina?.includes(sonra.git)?sonra.git:K.rota;typeof Ses=="object"&&Ses.efekt("kapi_ac"),typeof Titresim=="object"&&Titresim.titret("kapi");
const acildi=K.mekan&&typeof MekanYolu=="object"?MekanYolu.kapidan(K.mekan,kapi):Kabuk.git(hedef);sonra&&typeof Hamle=="object"&&Promise.resolve(acildi).then(()=>{Hamle.yap(sonra),typeof Ses=="object"&&
setTimeout(()=>Ses.efekt("hedef_varis"),450)}).catch(()=>{})}function kisiKart(p){const k=kisiler.get(p);if(!k||k.me)return;kart.secili(p);const cipler=[k.country_id?`<span class="cip">${esc(ulkeAdi(k.
country_id))}</span>`:"",k.friend?`<span class="cip">${ikon("heart")}${esc(\u00E7("Arkada\u015F\u0131n"))}</span>`:"",kursuDurum?.speaker===p?`<span class="cip">${ikon("megaphone")}${esc(\u00E7("K\xFCrs\xFC\
de"))}</span>`:"",sokakSet()?.p===p?`<span class="cip">${ikon("guitar")}${esc(\u00E7("Sokakta \xE7al\u0131yor"))}</span>`:""].filter(Boolean).join(" "),calan=sokakSet()?.p===p&&!meydanSokakBahsisEngel(
sokakSet(),sokakDurum);pencere({ust:\u00E7("Meydanda"),baslik:k.hidden?\u00E7("Ad\u0131n\u0131 gizleyen biri"):k.name,govde:`<div class="meydan-kisi-kart" data-meydan-kart="${esc(p)}">${cipler?`<p cla\
ss="satir" style="gap:6px;flex-wrap:wrap">${cipler}</p>`:""}
          <p class="aciklama">${esc(k.hidden?\u00E7("Ad\u0131n\u0131 gizlemi\u015F; fig\xFCr\xFC ve \xFClkesi g\xF6r\xFCn\xFCr. Rahats\u0131z ediyorsa meydanda engelleyebilirsin."):\u00E7("Seninle ayn\
\u0131 meydanda. Profilinden arkada\u015F ekleyebilir, takip edebilir ya da engelleyebilirsin."))}</p></div>`,dugmeler:[...calan?[{ad:\u00E7("Bah\u015Fi\u015F ver"),ikon:"hand-coins",sinif:"altin",is:()=>sokakBahsisPenceresi()}]:
[],{ad:\u00E7("El salla"),ikon:"hand",sinif:calan?"ikincil":"altin",is:()=>eylemYap("wave",p)},...ms?.play?.snow?[{ad:\u00E7("Kar topu at"),ikon:"snowflake",is:()=>eylemYap("snowball",p)}]:[],...arabaUrun()&&
!arabaEngel(arabaD(),p)?[{ad:arabaUrun().ismarla,ikon:arabaUrun().ik,is:()=>arabayaGit(p)}]:[],...senlik.kisiDugmeleri(p),...k.hidden?[{ad:\u00E7("Meydanda engelle"),ikon:"eye-off",sinif:"mercan",is:()=>engelleSor(
p)}]:[{ad:\u00E7("Profil"),ikon:"user-round",is:()=>profilAc(k.character_id)},{ad:\u00E7("Mesaj"),ikon:"message-circle",is:()=>mesajBaslat(k.character_id,k.name)}],{ad:\u00E7("Kapat")}]}),pencereKapaninca(
()=>kart.secili(null))}function engelleSor(p){pencere({ust:\u00E7("Meydanda"),baslik:\u00E7("Meydanda engellensin mi?"),govde:`<p class="aciklama">${esc(\u00E7("Meydanlarda birbirinizi g\xF6rmezsiniz. Ki\
m oldu\u011Fu sana g\xF6sterilmez; arkada\u015Fl\u0131k, mesaj ve ak\u0131\u015F de\u011Fi\u015Fmez. Engeli Arkada\u015Flar \u2192 Gizlilik'ten kald\u0131rabilirsin."))}</p>`,dugmeler:[{ad:\u00E7("Eng\
elle"),ikon:"eye-off",sinif:"mercan",is:()=>engelle(p)},{ad:\u00E7("Vazge\xE7")}]})}async function engelle(p){try{await MeydanYolu.engelle(p),kisiler.delete(p)&&(kart.cik(p,!0),kart.yaz(sahneVerisi()),
kisilerYaz()),tost(\u00E7("Meydanda engellendi; birbirinizi meydanlarda g\xF6rmezsiniz."),"eye-off")}catch(e){tost(hataMetni(e),"circle-alert"),durumIste()}}async function adGizle(){const ben=benimki();
if(!ben)return;const yeni=!ben.hides_name;try{await MeydanYolu.adGizle(yeni),ben.hides_name=yeni,kisilerYaz(),tost(yeni?\u00E7("Ad\u0131n meydanda gizli; fig\xFCr\xFCn ve \xFClken g\xF6r\xFCn\xFCr."):
\u00E7("Ad\u0131n meydanda yine g\xF6r\xFCn\xFCr."),yeni?"eye-off":"eye")}catch(e){tost(hataMetni(e),"circle-alert")}}kart.dinle("kisi",kisiKart),kart.dinle("yakin",yakinDokun),kart.dinle("ev",evKart),
kart.dinle("isletme",isletmeKart),kart.dinle("bina",sehirBinaAc),kart.dinle("hayvan",hayvanKart),kart.dinle("fareAdi",fareAdi),kart.dinle("bufeNe",stand=>stand&&akis.gazete.length?\u00E7("Son man\u015Fetle\
r"):akis.gunluk?\u00E7("G\xFCn\xFCn gazetesi"):akis.gazete.length?\u00E7("Son man\u015Fetler"):\u00E7("Matbaaya gir")),kart.dinle("arabaNe",()=>{const c=arabaD(),u=arabaUrun();return c&&u?{engel:arabaEngel(
c),al:u.al,fiyat:\u00E7("{kr} kredi",{kr:kr(c.price)})}:null}),kart.dinle("yuru",yuruIste),kart.dinle("surus",n=>n==="bin"?surusIste(!0):n==="in"?surusIste(!1):eylemYap("horn")),kart.dinle("eylem",e=>eylemYap(
e));function meydanDurumu(){if(d){if(d.yolda){ms&&(MeydanYolu.cik().catch(()=>{}),meydandanCikti());return}(!ms||ms.region_id!==d.bolge)&&meydanaGir()}}const tazele=tazeleyici(async()=>{await Promise.
all([yukle(),akisYukle()]),!kapandi&&(yerDinle(),tazeCiz(),tellalBak(),meydanDurumu(),evlerYukle(),afislerYukle())});let gecikme=null;const gecikmeliTazele=()=>{clearTimeout(gecikme),gecikme=setTimeout(
()=>{kapandi||tazele()},600)};if(await yukle(),kapandi||(await Promise.all([akisYukle(),yanYukle()]),kapandi))return;yerDinle(),ciz(),oyunKur(),tellalBak(),meydanDurumu(),evlerYukle(),afislerYukle();const b7=Afis.
dinle(()=>afislerYukle(!0)),yakinSaat=setInterval(()=>{document.hidden||(kapiYakini(),gorevGuncelle(),oyunEk?.siluet&&(oyunEk.yuruyorYaz(!!(ms&&kart.kendiYer()?.yuruyor)),oyunEk.kosarYaz(kosabilir())))},
250);oyunEk?.siluet&&kemerIzle();const b4=Durum.dinle("ozet",()=>oyunEk?.ustYaz()),b5=Durum.dinle("askerlik",()=>oyunEk?.ustYaz());let sonIlk=null;const b6=typeof Hamle=="object"?Hamle.dinle(()=>{gorevGuncelle();
const an=`${Hamle.ilkGun}|${Hamle.veri?.level??""}`;if(an!==sonIlk){const ilk=sonIlk===null;sonIlk=an,!ilk&&d&&kart.yaz(sahneVerisi())}}):null,yeniPaylasim=()=>{yan.yeni++,yeniBandi()},b1=Durum.dinle(
"ulke-olay",x=>{gecikmeliTazele(),x?.olay==="square.new"&&yeniPaylasim()}),b2=Durum.dinle("olay",({olay,yuk})=>{/^(travel\.|friend\.|signing\.)/.test(olay)&&gecikmeliTazele(),olay==="square.join_free"&&
yerAcildi(yuk?.data??{}),/^friend\.|^party\.|^unit\./.test(olay)&&yakinOku(!0),/^house\./.test(olay)&&evlerYukle(!0),/^job\.(company_completed|contract_started)$/.test(olay)&&evlerYukle(!0)}),b3=Sunucu.
Canli.dinle("public:square",olay=>{olay==="square.new"&&(yeniPaylasim(),akisGecikmeli())});let isaretSaat;const isaretTazele=(olay,yuk)=>{!d||yuk?.data?.region_id!==d.bolge||!/^(venue\.changed|company\.founded|municipal\.project|construction\.|city\.goal)/.
test(olay)||(clearTimeout(isaretSaat),isaretSaat=setTimeout(()=>evlerYukle(!0),600))},isaretBag=bilgisayar()?[Durum.dinle("ulke-olay",({olay,yuk})=>isaretTazele(olay,yuk)),...["public:city","public:pl\
ace","public:company"].map(k=>Sunucu.Canli.dinle(k,isaretTazele))]:[],saat=setInterval(()=>{document.hidden||tazele()},6e4),unluSaati=setInterval(unluBak,5e3),macSaat=setInterval(macAdim,1e3);return()=>{
kapandi=!0,clearInterval(saat),clearInterval(unluSaati),clearInterval(macSaat),clearTimeout(gecikme),clearTimeout(akisGecikme),b1(),b2(),b3(),dinleBirak?.(),kart.kapat(),yalniz?.birak(),clearTimeout(isaretSaat);
for(const birak of isaretBag)birak();senlik.birak(),clearInterval(yakinSaat),cancelAnimationFrame(kemerKare),b4?.(),b5?.(),b6?.(),b7(),clearTimeout(kol.zaman),clearTimeout(kol.gonderZaman),kart.kolda(
!1),kart.hedefOk(null),kart.rehberGorev(null),oyunEk?.birak(),oyunEk=null,telefonBirak?.(),telefonBirak=null,typeof Telefon=="object"&&Telefon.acik&&Telefon.kapat(),clearInterval(kalp),clearTimeout(durumZaman),
clearTimeout(yuruS.zaman),clearTimeout(kapiNiyet?.zaman),clearInterval(kursuSaat),clearTimeout(kursuYurutZaman),clearInterval(sokakSaat),clearTimeout(sokakZaman),SahneMuzik.durdur(),document.removeEventListener(
"visibilitychange",gorunurluk),kanalBirak?.(),ms&&MeydanYolu.cik().catch(()=>{})}}}),Parcalar.tamam("ek_95_meydan","2026-12-29-051f7fae-d0c7a795");
