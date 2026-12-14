// Civora istemcisi 2026-12-14-88137341-78abc9e (ek_98zh_mekan_ic.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/mekan",{async ac(kap){let kapandi=!1,zy=null,panelBirak=null,burada=null,kapi=null;const[harita]=await Promise.all([Durum.harita().catch(()=>null),Durum.kurallar().catch(()=>null)]),
birak=()=>{panelBirak?.(),panelBirak=null,zy?.kapat(),zy=null},oyunda=()=>typeof OyunModu=="object"&&OyunModu.acik,listeye=(bildiri=null)=>{if(!kapandi){if(birak(),MekanYolu.hedefUnut(),kapi&&typeof MeydanYolu==
"object"){bildiri&&tost(bildiri,"door-open"),MeydanYolu.don(kapi);return}mekanBildiri=bildiri,Kabuk.git("sehir/mekanlar")}},kalis=()=>burada?.stay&&burada.stay.venue_id===zy?.s?.venue?.venue_id?burada.
stay:null,ust=(altYazi,ad)=>oyunda()?yerUstHtml({ust:altYazi,ad,kapi:kapi??""}):"";async function gir(mekan,yer="main",{duzenle=!1}={}){birak(),kap.innerHTML=`<div class="sayfa"><div class="kart yuk-k\
art">${esc(yer==="main"?\u00E7("Mek\xE2na giriliyor\u2026"):\u00E7("Odaya \xE7\u0131k\u0131l\u0131yor\u2026"))}</div></div>`;const z=MekanZiyareti.ac(mekan,yer);zy=z;let hata=null,neden=null;z.bagla({
bitti:(n,e)=>{neden=n,hata=e??null}});const[s,r]=await Promise.all([z.gir(),MekanYolu.burada().catch(()=>null)]);if(!(kapandi||zy!==z||!kap.isConnected)){if(burada=r??burada,!s){listeye(hata?hataMetni(
hata):MEKAN_NEDEN[neden]??\u00E7("Bu mek\xE2na \u015Fu an girilemiyor."));return}try{sessionStorage.setItem("civora.mekan",JSON.stringify({mekan,yer,kapi}))}catch{}ciz(s,duzenle)}}function ciz(s,duzenle){
const v=s.venue,salon=s.space==="main";kap.innerHTML=`<div class="sayfa${oyunda()?" mekan-yer-ekran":""}">${ust(salon?v.system?\u00E7("\u015Eehrin kahvehanesi"):MEKAN_TUR[v.kind]??"":\u00E7("Otel odas\
\u0131"),mekanAdi(v))}<div id="mekan-yer"></div></div>`,oyunda()&&yerUstBagla(kap),panelBirak=MekanPaneli.ac($("#mekan-yer",kap),zy,{sehir:Number(harita?.cities?.[v.region_id]??1),duzenle,kalis,kapi,cik:()=>listeye(
salon?\u00E7("Mek\xE2ndan \xE7\u0131kt\u0131n."):\u00E7("Odadan \xE7\u0131kt\u0131n.")),bitti:(n,e)=>dustu(n,e),yonet:()=>mekanimGit(v.venue_id),oda:n=>gir(v.venue_id,"room:"+n),lobi:()=>gir(v.venue_id,
"main")})}function dustu(neden,e){if(kapandi)return;const metin=e?hataMetni(e):MEKAN_NEDEN[neden]??MEKAN_NEDEN.giris;tost(metin,"door-open"),listeye(metin)}async function turdan(tur){kap.innerHTML=`<d\
iv class="sayfa"><div class="kart yuk-kart">${esc(\u00E7("Mek\xE2na giriliyor\u2026"))}</div></div>`;let r=null,hata=null;try{r=await MekanYolu.burada()}catch(e){hata=e}if(kapandi||!kap.isConnected)return;
burada=r??burada;const id=tur==="kulup"?mekanKulupSec(r):r?.system?.venue_id??null;if(id){await gir(id,"main");return}if(tur==="kulup"&&r){kulupYok(r);return}listeye(hata?hataMetni(hata):r?.on_road?\u00E7(
"Yoldas\u0131n; vard\u0131\u011F\u0131n \u015Fehrin mek\xE2nlar\u0131 burada g\xF6r\xFCn\xFCr."):\u00E7("Bu mek\xE2na \u015Fu an girilemiyor."))}function kulupYok(r){const kulupler=(r.venues??[]).filter(
v=>v.kind==="kulup"&&v.status!=="closed").length;kap.innerHTML=`<div class="sayfa${oyunda()?" mekan-yer-ekran mekan-yok-ekran":""}">${ust(\u00E7("Kul\xFCp"),bolgeAdi(r.region_id))}
        <section class="kart mekan-yok" id="mekan-kulup-yok" data-kulup="${kulupler}">
          <div class="kart-bas"><div><p class="ust-yazi">${esc(\u00E7("Kul\xFCp \xB7 {sehir}",{sehir:bolgeAdi(r.region_id)}))}</p>
            <h2 class="b2">${kulupler?\u00E7("\u015Eu an girebilece\u011Fin a\xE7\u0131k kul\xFCp yok"):\u00E7("Bu \u015Fehirde hen\xFCz kul\xFCp yok")}</h2></div><span class="ik-kutu">${ikon("headpho\
nes")}</span></div>
          <p class="aciklama">${kulupler?\u00E7("\u015Eehrin kul\xFCpleri \u015Fu an kapal\u0131 ya da yaln\u0131z sahiplerinin arkada\u015Flar\u0131na a\xE7\u0131k. Biri kap\u0131s\u0131n\u0131 a\xE7\u0131nca buradan do\u011Frudan girersin: DJ seti, canl\u0131 m\xFCzik ve dan\
s."):\u00E7("Kul\xFCpleri oyuncular a\xE7ar (\u015Fehir 2. seviyede). Biri a\xE7\u0131nca bu kap\u0131dan do\u011Frudan girersin: DJ seti, canl\u0131 m\xFCzik ve dans. Kendi kul\xFCb\xFCn\xFC de a\xE7abilirsin.")}\
</p>
          <div class="oneri-dugmeler">${kapi?`<button class="dugme altin" type="button" id="mekan-yok-don">${ikon("trees")}${\u00E7("Meydana d\xF6n")}</button>`:""}
            <button class="dugme ikincil" type="button" id="mekan-yok-liste">${ikon("sofa")}${\u00E7("\u015Eehrin mek\xE2nlar\u0131")}</button></div>
        </section></div>`,oyunda()&&yerUstBagla(kap),$("#mekan-yok-don",kap)?.addEventListener("click",()=>listeye(null)),$("#mekan-yok-liste",kap)?.addEventListener("click",()=>{kapi=null,listeye(null)}),
typeof Ses=="object"&&Ses.ortam("meydan")}const h=MekanYolu.hedefAl();if(kapi=h?.kapi??null,h?.tur)await turdan(h.tur);else if(h)await gir(h.mekan,h.yer??"main",{duzenle:!!h.duzenle});else{const d=await MekanYolu.
durum().catch(()=>null);if(!kap.isConnected)return()=>{};d?.in_venue&&d.venue?.venue_id?await gir(d.venue.venue_id,d.space??"main"):setTimeout(()=>listeye(null))}return()=>{kapandi=!0,birak(),MekanYolu.
hedefUnut()}}}),Parcalar.tamam("ek_98zh_mekan_ic","2026-12-14-88137341-78abc9e");
