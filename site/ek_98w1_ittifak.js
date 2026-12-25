// Civora istemcisi 2026-12-25-03eee8f4-4363a3e1 (ek_98w1_ittifak.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("ulke/miting",{async ac(kap){let r=null,secili=null,durdur=()=>{},kapandi=!1,fark=0,masa=null,masaIste=!1;try{masaIste=JSON.parse(sessionStorage.getItem("civora.miting.masa")??"0"),sessionStorage.
removeItem("civora.miting.masa")}catch{masaIste=null}const sahne=MitingSahne.ac(),yr=YerRehberi.durum(),tanisti=yerTanisti("miting");yerTanis("miting");let ilkCizim=!0,ilkIpucu=null,ipucuDegisti=!1;try{
secili=sessionStorage.getItem("civora.miting"),sessionStorage.removeItem("civora.miting")}catch{}async function yukle(){const t0=Date.now();let t1=t0;[r]=await Promise.all([Sunucu.cagir("rallies").then(
x=>(t1=Date.now(),x)),Durum.ozet()]),r?.at&&(fark=(t0+t1)/2-Date.parse(r.at))}const sec=()=>(r.live??[]).find(x=>x.rally_id===secili)??(r.live??[])[0]??null;function rizaSozu(s){const ic=mitingRizaSozu(
{r,s});if(ilkIpucu??=ic.soz,ic.soz!==ilkIpucu&&(ipucuDegisti=!0),ipucuDegisti)return ic;const u=yerelUlke(Durum.v.ozet?.character?.location)??rehberUlke,once=tanisti?yerelSelam(yerelAn(yerelSaatDilimi(
u)).saat):\u00E7("Ho\u015F geldin! Buras\u0131 miting meydan\u0131: se\xE7im kampanyas\u0131nda partiler burada halka seslenir.");return{soz:yerSoz(tanisti,once,ic.soz),eylem:ic.eylem}}function seciliHtml(s){
if(!s)return`<section class="op miting-secili" id="miting-secili" data-miting-secili="">
        ${opBasHtml("miting","mic",\u00E7("Miting"),r.campaign?\u00E7("Meydan bo\u015F"):\u00E7("Kampanya yok"))}
        <p class="op-not">${ikon("info")}<span>${esc(r.campaign?\u00E7("\u015Eu an s\xFCren miting yok. Bir parti miting a\xE7\u0131nca burada toplan\u0131l\u0131r."):\u00E7("Miting yaln\u0131z se\xE7im kampa\
nyas\u0131nda (adayl\u0131k ve oylama) a\xE7\u0131l\u0131r."))}</span></p></section>`;const dolu=Math.min(1,Number(s.attendees??0)/Math.max(1,Number(r.rule?.fullCrowd??30))),katil2=s.live&&!s.me&&!s.speaker_me;
return`<section class="op miting-secili" id="miting-secili" data-miting-secili="${esc(s.rally_id)}" data-katildi="${s.me?"1":"0"}" style="--renk:${partiRenk(s.party??"")}">
        ${opBasHtml("miting",MITING_KONU[s.topic]?.ik??"mic",\u00E7("Miting \xB7 {konu}",{konu:esc(mitingKonuAdi(s.topic))}),esc(s.party??""))}
        <div class="op-govde">${OyunDili.halka(dolu,{ic:`${sayi(s.attendees??0)}`,alt:esc(\u00E7("ki\u015Fi")),etiket:\u00E7("Meydanda {n} ki\u015Fi",{n:sayi(s.attendees??0)})})}
          <div class="op-sayi"><b data-bitis="${esc(s.ends_at)}" data-kisa></b><small>${esc(\u00E7("kalan s\xFCre"))}</small></div></div>
        <p class="kucuk">${s.speaker?\u00E7("Hatip {ad}",{ad:`<b>${esc(s.speaker)}</b>`})+" \xB7 ":""}${\u00E7("{zaman} biter",{zaman:esc(saatYaz(s.ends_at))})}</p>
        ${katil2?`<button class="dugme op-cta cagir" type="button" id="miting-katil">${ikon("mic")}${\u00E7("Mitinge kat\u0131l")}</button>
          <p class="op-not">${ikon("eye-off")}<span>${esc(\u00E7("Kimin kat\u0131ld\u0131\u011F\u0131n\u0131 kimse g\xF6rmez; yaln\u0131z say\u0131 g\xF6r\xFCn\xFCr. Kat\u0131l\u0131nca keyfin artar."))}\
</span></p>`:s.me?`<p class="op-cip altin" data-katildin>${ikon("check")}${\u00E7("Mitinge kat\u0131ld\u0131n")}</p>`:s.speaker_me?`<p class="op-cip altin">${ikon("mic")}${\u00E7("Hatip sensin")}</p>${s.
live&&mitingGosteriKurali(r)&&MitingFilm.acikMi()?`<button class="dugme ikincil" type="button" data-miting-gonder>${ikon("share-2")}${\u00E7("Mitingini video olarak g\xF6nder")}</button>`:""}`:""}
      </section>`}function sonHtml(){const l=r.recent??[];return l.length?`<section class="op miting-son" id="miting-son">${opBasHtml("takvim","calendar",\u00E7("Son 7 g\xFCn"),\u00E7("Biten mitingler\
 \xB7 {n}",{n:l.length}))}
        <div class="op-liste">${l.map(x=>mitingSatiri(x,{git:!1})).join("")}</div></section>`:""}function masaAc(ilk=null){const film=!!ilk?.video;!mitingGosteriKurali(r)||!film&&(!r.my||r.my.blocker)||
(masa=MitingMasa.kur({r,ilk:film?ilk:null,degisti:()=>sahne.yaz(masa.veri(r.country_id)),vazgec:()=>{masa=null,ciz()},video:MitingFilm.acikMi()?()=>MitingFilm.gonder(masa.veri(r.country_id)):null,basla:film?
null:async(konu,show)=>{const m=await Sunucu.yap("rally_start",{p_topic:konu,p_show:show});tost(\u00E7("Miting ba\u015Flad\u0131; k\xFCrs\xFC senin."),"mic"),secili=m?.rally_id??secili,masa=null,await tazele()}}),
mitingSesSon="-",masa.film=film,ciz())}const videoHtml=()=>mitingGosteriKurali(r)&&MitingFilm.acikMi()?`<section class="op miting-video" id="miting-video">${opBasHtml("miting","video",\u00E7("Miting v\
ideosu"),\u00E7("K\xFCrs\xFCye sen \xE7\u0131k"))}
      <p class="kucuk">${\u00E7("Karakterin k\xFCrs\xFCde konu\u015Fsun; 20 saniyelik videoyu arkada\u015Flar\u0131na g\xF6nder. Se\xE7im beklemez.")}</p><button class="dugme ikincil" type="button" da\
ta-miting-videosu>${ikon("video")}${\u00E7("Videonu haz\u0131rla")}</button></section>`:"";function odakYaz(){const p=$(".miting-masa",kap)??$(".yer-paneller",kap),ust=$(".yer-ust",kap);if(!(document.
body.classList.contains("yer-modu")&&matchMedia("(orientation: landscape)").matches)||!p){sahne.odak(-1,1,-1,1);return}const H=Math.max(1,innerHeight),[x0,x1]=acikPay(p),alt=ust?ust.getBoundingClientRect().
bottom:0;sahne.odak(x0,x1,-1,Math.min(1,1-2*(alt+8)/H))}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);function ciz(){durdur();const s=sec();secili=s?.rally_id??null;const kayma=$(
".yer-paneller",kap)?.scrollTop??0,riza=rizaSozu(s),ulke=r.country_id;kap.innerHTML=`<div class="sayfa yer-ekran miting-yer-ekran" id="miting-ekran" data-miting="${esc(s?.rally_id??"")}" style="--bolu\
m:${MITING_BOLUM}">
        ${yerUstHtml({ust:\u00E7("{ulke} \xB7 miting meydan\u0131",{ulke:ulkeAdi(ulke)}),ad:masa?masa.ad:s?s.party??"":\u00E7("Meydan bo\u015F"),kapi:"miting"})}
        <div class="sayfa-bas"><div>${ulkeUst(ulke,\u00E7("Miting"))}<h1 class="b1">${\u00E7("Miting meydan\u0131")}</h1>
          <p class="aciklama">${r.campaign?\u00E7("Se\xE7im kampanyas\u0131 s\xFCr\xFCyor."):\u00E7("\u015Eu an se\xE7im kampanyas\u0131 yok.")}</p></div></div>
        ${masa||s?"":YerRehberi.html("riza",riza,yr)}
        <div id="miting-sahne-yer"></div>
        ${masa?masa.html():`<div class="izgara iki yer-paneller miting-paneller">
          <div class="yigin">${s||r.campaign&&(!r.my||r.my.blocker)?seciliHtml(s):""}${mitingPaneli(r,{kimlik:"miting-ac"})}</div>
          <div class="yigin">${videoHtml()}${sonHtml()}</div>
        </div>`}</div>`,$("#miting-sahne-yer",kap).replaceWith(sahne.el),sahne.yaz(masa?masa.veri(ulke):mitingSahneVerisi(s,r,ulke,fark)),typeof Ses=="object"&&mitingGosteriKurali(r)&&Ses.ortam(masa||
s?.live?"miting":null),masa?.bagla(kap);for(const b of $$("[data-miting-videosu]",kap))b.onclick=()=>masaAc({video:!0});for(const b of $$("[data-miting-gonder]",kap))b.onclick=()=>MitingFilm.gonder(mitingSahneVerisi(
s,r,ulke,fark));$("#miting-katil",kap)?.addEventListener("click",katil),mitingBagla(kap,r,{tazele,hazirla:()=>masaAc(),acilinca:m=>{secili=m?.rally_id??secili,tazele()}});for(const b of $$("[data-miti\
ng-git]",kap))b.onclick=()=>{secili=b.dataset.mitingGit,ciz()};if(kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=kayma)}yerUstBagla(kap),YerRehberi.bagla(kap,yr,{eylem:()=>rizaEylem(riza.eylem)}),
OyunDili.canlandir($("#miting-ekran",kap),{ilk:ilkCizim}),ilkCizim=!1,requestAnimationFrame(odakYaz),durdur=geriSay(kap,()=>setTimeout(tazele,1500))}async function katil(){const s=sec();if(!s)return;const b=$(
"#miting-katil",kap);b&&(b.disabled=!0);try{await Sunucu.yap("rally_attend",{p_rally:s.rally_id}),tost(\u00E7("Mitinge kat\u0131ld\u0131n; keyfin artt\u0131."),"mic")}catch(e){tost(hataMetni(e),"circl\
e-alert")}await tazele()}function rizaEylem(e){e?.tur==="katil"?katil():e?.tur==="git"?Kabuk.git(e.rota):e?.tur==="kaydir"&&e.hedef==="#miting-ac"&&mitingGosteriKurali(r)&&r.my&&!r.my.blocker?masaAc():
e?.tur==="kaydir"&&$(e.hedef,kap)?.scrollIntoView({behavior:hareketAzalt?"auto":"smooth",block:"start"})}const tazele=tazeleyici(async()=>{await yukle(),!kapandi&&(masa&&(masa.film||!r.my?.blocker)||(masa=
null,ciz()))});await yukle(),masaIste&&masaAc(typeof masaIste=="object"?masaIste:null),masa||ciz();const b2=Gorunus.dinle(()=>{!kapandi&&r&&sahne.yaz(masa?masa.veri(r.country_id):mitingSahneVerisi(sec(),
r,r.country_id,fark))}),b1=Durum.dinle("ulke-olay",({olay})=>{olay==="party.rally"&&tazele()}),t=setInterval(()=>{!document.hidden&&(r?.live??[]).length&&tazele()},2e4);return()=>{kapandi=!0,durdur(),
b1(),b2(),clearInterval(t),removeEventListener("resize",boyutDinle),YerRehberi.birak(yr),sahne.kapat()}}}),Parcalar.tamam("ek_98w1_ittifak","2026-12-25-03eee8f4-4363a3e1");
