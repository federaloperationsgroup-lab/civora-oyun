// Civora istemcisi 2026-12-29-051f7fae-d0c7a795 (ek_98zv_butik.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/butik",{async ac(kap){let v=null,w=null,moda=null,kapsam="world",model=null,kapandi=!1,gorunus,deneme=null;try{kapsam=sessionStorage.getItem("civora.butik.kapsam")==="city"?"city":
"world",model=sessionStorage.getItem("civora.butik.model")||null}catch{}model&&!GIYSI_MODELLER.includes(model)&&!BUTIK_YUVA_SUZGEC[model]&&(model=null);const ben=()=>Durum.v.ozet?.character??{},sahne=ButikSahnesi.
ac(),yerModu=()=>document.body.classList.contains("yer-modu")&&yatayDuzen();function denemeKadraji(){const cubuk=$(".butik-deneme-ic",kap);sahne.deneme(deneme&&yerModu()&&cubuk?{alt:1-2*(cubuk.getBoundingClientRect().
top-6)/Math.max(1,innerHeight),yuva:giysiYuvasi(deneme.model)??"govde"}:null)}function odakYaz(){const p=$(".butik-paneller",kap);if(denemeKadraji(),!yerModu()||!p){sahne.odak(-1,1);return}const ust=($(
".yer-ust",kap)?.getBoundingClientRect().bottom??0)+6;sahne.odak(...acikPay(p),1-2*ust/Math.max(1,innerHeight))}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);async function yukle(){
const[b,g,bak,m]=await Promise.all([Sunucu.cagir("boutique",{p_scope:kapsam,p_model:model}),Sunucu.cagir("wardrobe").catch(()=>null),gorunus===void 0?Sunucu.cagir("my_look").catch(()=>null):null,Sunucu.
cagir("fashionweek").catch(()=>null)]);v=b,w=g,moda=m,gorunus===void 0&&(gorunus=bak?.look??null)}const B=()=>v?.rule?.boutique??butikKurali(),T=()=>v?.rule?.tailoring??terzilikKurali(),alimKalan=()=>Math.
max(0,Number(B().buyerPerDay??5)-Number(v?.bought_today??0)),gardiropDolu=()=>w&&(w.garments??[]).length>=Number(T().wardrobeMax??30),ikinciOran=()=>sayi(Number(B().secondHand?.capPpm??7e5)/1e4),ilan=id=>(v?.
listings??[]).find(x=>x.garment_id===id)??null,kimYazisi=x=>x.second_hand&&x.maker_name?\u00E7("dikti: {ad}",{ad:x.maker_name}):"",rafKalemleri=()=>B().house?.items??[],rafKalan=()=>Math.max(0,Number(
B().house?.perDay??3)-Number(v?.house_bought_today??0)),rafKalem=id=>rafKalemleri().find(k=>k.id===id)??null,rafDenemesi=k=>({tur:"raf",id:k.id,model:k.model,color1:Number(k.color1),color2:Number(k.color2),
pattern:Number(k.pattern??0),quality:1,fiyat:Number(k.priceCr)}),ilanDenemesi=x=>({tur:"ilan",id:x.garment_id,model:x.model,color1:Number(x.color1),color2:Number(x.color2),pattern:Number(x.pattern??0),
quality:Number(x.quality??1),fiyat:Number(x.price_cr)});function denemeGorunusu(x){const temel=gorunus??varsayilanGorunus(ben().name||"?"),parca={model:x.model,renk:x.color1,renk2:x.color2,kalite:x.quality,
...x.pattern>0?{desen:x.pattern}:{}},yuva=giysiYuvasi(x.model);return yuva?{...temel,takilar:{...temel.takilar&&typeof temel.takilar=="object"?temel.takilar:{},[yuva]:parca}}:{...temel,giysi:parca}}const sahneYaz=()=>{
const b=ben();sahne.yaz({v,ben:{id:b.id,ad:b.name,gorunus:deneme?denemeGorunusu(deneme):gorunus,ulke:b.citizenship??null}})},denemeEngeli=x=>(x.tur==="raf"?rafKalan()<=0?\u00E7("Bug\xFCnk\xFC raf al\u0131m hakk\u0131\
n bitti"):null:alimKalan()<=0?\u00E7("Bug\xFCnk\xFC al\u0131m hakk\u0131n bitti"):null)??(gardiropDolu()?\u00E7("Gard\u0131robun dolu"):null);function kartHtml(x){const benim=!!x.mine,engel=benim?null:
alimKalan()<=0?\u00E7("Bug\xFCnk\xFC al\u0131m hakk\u0131n bitti"):gardiropDolu()?\u00E7("Gard\u0131robun dolu"):null,yuva=x.slot??giysiYuvasi(x.model);return`<article class="butik-kart${benim?" benim":
""}" data-butik="${esc(x.garment_id)}" data-model="${esc(x.model)}" data-fiyat="${Number(x.price_cr)}"${x.second_hand?' data-ikinci="1"':""}>
        <span class="butik-resim">${giysiSvg(x.model,x.color1,x.color2,x.quality,{etiket:giysiModelAdi(x.model),desen:x.pattern})}</span>
        <div class="butik-bilgi"><b>${esc(giysiModelAdi(x.model))}</b>
          <span class="kucuk">${esc(giysiKumasYazisi(x.color1,x.color2,x.pattern))}${yuva?" \xB7 "+esc(GIYSI_YUVA_AD[yuva]??""):""}</span>
          <span class="kucuk"><span class="giysi-yildiz" aria-hidden="true">${giysiYildiz(x.quality)}</span> ${esc(GIYSI_KALITE_AD[x.quality]??"")}${Number(x.fabric??1)>1?" \xB7 "+esc(GIYSI_KUMAS_AD[x.
fabric]??""):""}</span>
          <span class="kucuk">${benim?esc(\u00E7("Senin buti\u011Fin")):`<button class="baglanti" type="button" data-profil="${esc(x.seller_id)}">${esc(x.seller_name??"")}</button>`} \xB7 ${esc(bolgeAdi(
x.region_id))}</span>
          ${x.second_hand?`<span class="kucuk butik-ikinci"><span class="cip lacivert kucuk">${ikon("undo-2")}${\u00E7("\u0130kinci el")}</span>${x.maker_id?` <button class="baglanti" type="button" da\
ta-profil="${esc(x.maker_id)}">${esc(kimYazisi(x))}</button>`:""}</span>`:""}
          <span class="butik-fiyat">${esc(\u00E7("{kr} kredi",{kr:kr(x.price_cr)}))}</span>
          ${engel?`<span class="kucuk saglik-engel">${esc(engel)}</span>`:""}</div>
        ${benim?`<button class="dugme ikincil kucuk-d" data-butik-cek="${esc(x.garment_id)}">${ikon("undo-2")}${\u00E7("Sat\u0131\u015Ftan \xE7ek")}</button>`:`<span class="butik-kart-dugmeler"><butto\
n class="dugme altin kucuk-d" data-butik-al="${esc(x.garment_id)}" ${engel?"disabled":""}>${ikon("shopping-bag")}${\u00E7("Sat\u0131n al")}</button>
            <button class="dugme ikincil kucuk-d" data-butik-dene="${esc(x.garment_id)}">${ikon("eye")}${\u00E7("Dene")}</button></span>`}
      </article>`}function rafHtml(){const l=rafKalemleri();return l.length?`<section class="kart butik-raf" id="butik-raf">
          <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Buti\u011Fin raf\u0131")}</p><h2 class="b2">${\u00E7("Haz\u0131r giyim")}</h2></div>
            <span class="cip ${rafKalan()>0?"yesil":"mercan"}" id="butik-raf-hak">${ikon("shopping-bag")}${esc(\u00E7("Bug\xFCn {n} raf al\u0131m\u0131n kald\u0131",{n:sayi(rafKalan())}))}</span></div\
>
          <p class="kucuk">${esc(\u00E7("Rafta 1. kalite haz\u0131r giysiler var. Denemek i\xE7in birine dokun. Hemen giymek i\xE7in kay\u0131tl\u0131 g\xF6r\xFCn\xFCm gerekir. \xD6demenin tamam\u0131 buti\u011Fe gider (yak\u0131l\u0131r)."))}\
</p>
          <div class="butik-raf-izgara">${l.map(k=>`<button type="button" class="butik-raf-kart${deneme?.tur==="raf"&&deneme.id===k.id?" deneniyor":""}" data-raf-dene="${esc(k.id)}"
              aria-pressed="${deneme?.tur==="raf"&&deneme.id===k.id}" aria-label="${esc(\u00E7("{model} dene: {kr} kredi",{model:giysiModelAdi(k.model),kr:kr(k.priceCr)}))}">
              <span class="butik-resim">${giysiSvg(k.model,k.color1,k.color2,1,{desen:k.pattern})}</span>
              <b>${esc(giysiModelAdi(k.model))}</b><span class="kucuk">${esc(giysiKumasYazisi(k.color1,k.color2,k.pattern))}</span>
              <span class="butik-fiyat">${esc(\u00E7("{kr} kredi",{kr:kr(k.priceCr)}))}</span>
              <span class="butik-raf-dene">${ikon("eye")}${esc(\u00E7("Dene"))}</span></button>`).join("")}</div>
        </section>`:""}function denemeHtml(){const x=deneme;if(!x)return"";const engel=denemeEngeli(x);return`<div class="butik-deneme-ic">
          <span class="avatar butik-deneme-ayna" aria-hidden="true">${avatarSvg(ben().name||"?",denemeGorunusu(x))}</span>
          <div class="butik-bilgi"><span class="ust-yazi">${esc(\u00E7("Deniyorsun"))}</span>
            <b>${esc(giysiModelAdi(x.model))} \xB7 ${esc(\u00E7("{kr} kredi",{kr:kr(x.fiyat)}))}</b>
            <span class="kucuk">${esc(giysiKumasYazisi(x.color1,x.color2,x.pattern))}${x.tur==="raf"?`<span class="butik-deneme-raf"> \xB7 ${esc(\u00E7("Buti\u011Fin raf\u0131"))}</span>`:` \xB7 ${esc(
GIYSI_KALITE_AD[x.quality]??"")}`}</span>
            ${engel?`<span class="kucuk saglik-engel">${esc(engel)}</span>`:""}</div>
          <div class="butik-deneme-dugmeler">
            ${gorunus?`<button type="button" class="dugme altin" id="butik-al-giy" ${engel?"disabled":""}>${ikon("shirt")}${esc(\u00E7("Sat\u0131n al ve giy"))}</button>`:`<button type="button" class=\
"dugme altin" id="butik-gorunum">${ikon("shirt")}${esc(\u00E7("\xD6nce g\xF6r\xFCn\xFCm\xFCn\xFC kaydet"))}</button>`}
            <button type="button" class="dugme ikincil kucuk-d" id="butik-al-yalniz" ${engel?"disabled":""}>${ikon("shopping-bag")}${esc(\u00E7("Yaln\u0131z sat\u0131n al"))}</button>
            <button type="button" class="dugme sade kucuk-d" id="butik-cikar" aria-label="${esc(\u00E7("\xC7\u0131kar"))}">${ikon("x")}<span>${esc(\u00E7("\xC7\u0131kar"))}</span></button></div></div>`}
function denemeCiz(){const yer=$("#butik-deneme",kap);yer&&(yer.innerHTML=denemeHtml(),yer.hidden=!deneme);for(const b of $$("[data-raf-dene]",kap)){const ac=deneme?.tur==="raf"&&deneme.id===b.dataset.
rafDene;b.classList.toggle("deneniyor",ac),b.setAttribute("aria-pressed",String(ac))}$("#butik-gorunum",kap)?.addEventListener("click",()=>Kabuk.git("hayat/gorunum")),$("#butik-al-giy",kap)?.addEventListener(
"click",e=>denemeyiAl(!0,e.currentTarget)),$("#butik-al-yalniz",kap)?.addEventListener("click",e=>denemeyiAl(!1,e.currentTarget)),$("#butik-cikar",kap)?.addEventListener("click",e=>{const x=deneme;dene(
null),e.detail===0&&x&&$(x.tur==="raf"?`[data-raf-dene="${CSS.escape(x.id)}"]`:`[data-butik-dene="${CSS.escape(x.id)}"]`,kap)?.focus()}),denemeKadraji()}function dene(x,{klavye=!1}={}){if(deneme=x,sahneYaz(),
denemeCiz(),x&&klavye&&$("#butik-deneme button:not(:disabled)",kap)?.focus({preventScroll:!0}),x){if(typeof Ses=="object"&&Ses.efekt("kiyafet"),yerModu())return;const kart=sahne.el,cubuk=$("#butik-den\
eme",kap);if(cubuk){const ust=innerWidth>760?130:72,alt=innerWidth>760?96:150,sigar=cubuk.getBoundingClientRect().bottom-kart.getBoundingClientRect().top<=innerHeight-ust-alt;(sigar?kart:cubuk).scrollIntoView(
{behavior:hareketAzalt?"auto":"smooth",block:sigar?"start":"nearest"})}}}function giyildiYaz(l){l?.look&&(gorunus=l.look,l.character_id&&Gorunus.yaz(l.character_id,{character_id:l.character_id,look:l.
look,country_id:l.country_id,rank:l.rank}))}async function denemeyiAl(giy,dugme){const x=deneme;if(!(!x||dugme?.disabled||giy&&!gorunus)){for(const b of $$("#butik-deneme button",kap))b.disabled=!0;await isle(
null,async()=>{let giyildi=!1;if(x.tur==="raf"){const r=await Sunucu.yap("boutique_house_buy",{p_item:x.id,p_expected_price:x.fiyat,p_wear:giy});giyildi=!!r?.worn,giyildiYaz(r?.look)}else{const r=await Sunucu.
yap("boutique_buy",{p_garment:x.id,p_expected_price:x.fiyat});if(giy&&r?.bought)try{const w2=await Sunucu.yap("garment_wear",{p_garment:r.bought,...giysiYuvasi(x.model)?{p_slot:giysiYuvasi(x.model)}:{}});
giyildiYaz(w2?.look),giyildi=!0}catch(e){e instanceof SunucuHatasi&&e.kod==="LOOK_NOT_SAVED"||tost(hataMetni(e),"circle-alert")}}deneme=null,giyildi&&typeof Titresim=="object"&&Titresim.titret("alim"),
tost(giyildi?\u00E7("{model} senin; \xFCst\xFCnde!",{model:giysiModelAdi(x.model)}):giy?\u00E7("{model} ald\u0131n; gard\u0131robunda. Giymek i\xE7in \xF6nce G\xF6r\xFCn\xFCm'de g\xF6r\xFCn\xFCm\xFCn\xFC kaydet.",
{model:giysiModelAdi(x.model)}):\u00E7("{model} ald\u0131n ({kr} kredi): gard\u0131robunda.",{model:giysiModelAdi(x.model),kr:kr(x.fiyat)}),"shirt",giyildi?"ayna_parilti":"odul"),Durum.ozet().catch(()=>{}),
await tazele()}),deneme&&denemeCiz()}}function butigimHtml(){if(!w)return"";const ilanlar=(w.garments??[]).filter(x=>x.listing),sat=w.sales??[],bk=B();return`<section class="kart" id="butik-benim" sty\
le="margin-top:20px"><div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Senin buti\u011Fin")}</p>
          <h2 class="b2">${\u00E7("{n} / {m} giysi sat\u0131\u015Fta",{n:sayi(ilanlar.length),m:sayi(bk.listingsMax??6)})}</h2></div>
          <button class="dugme sade kucuk-d" data-git="hayat/gorunum">${ikon("shirt")}${\u00E7("Gard\u0131robum")}</button></div>
        <div class="bilgi-izgara">
          <div><small>${\u00E7("Bug\xFCnk\xFC sat\u0131\u015F\u0131n")}</small><b>${esc(\u00E7("{n} / {m}",{n:sayi(w.sold_today??0),m:sayi(bk.sellerPerDay??5)}))}</b></div>
          <div><small>${\u00E7("Bug\xFCnk\xFC al\u0131m\u0131n")}</small><b>${esc(\u00E7("{n} / {m}",{n:sayi(w.bought_today??0),m:sayi(bk.buyerPerDay??5)}))}</b></div>
          <div><small>${\u00E7("Komisyon")}</small><b>${esc(\u00E7("%{n}, yak\u0131l\u0131r",{n:sayi(Number(bk.feePpm??5e4)/1e4)}))}</b></div>
        </div>
        ${ilanlar.length?`<div class="liste" style="margin-top:10px">${ilanlar.map(x=>`<div class="liste-satir" data-butik-ilan="${esc(x.garment_id)}">
            <span class="liste-ikon giysi-mini">${giysiSvg(x.model,x.color1,x.color2,x.quality,{aski:!1,desen:x.pattern})}</span>
            <div><span class="tur">${esc(bolgeAdi(x.listing.region_id))} \xB7 ${esc(zamanOnce(x.listing.listed_at))}${x.listing.second_hand?" \xB7 "+esc(\u00E7("\u0130kinci el")):""}</span><b>${esc(giysiModelAdi(
x.model))} \xB7 ${esc(\u00E7("{kr} kredi",{kr:kr(x.listing.price_cr)}))}</b>
              <div class="alt">${esc(\u00E7("Sat\u0131l\u0131nca eline {n} kredi ge\xE7er.",{n:kr(Number(x.listing.price_cr)-Math.floor(Number(x.listing.price_cr)*Number(bk.feePpm??5e4)/1e6))}))}</div\
></div>
            <button class="dugme ikincil kucuk-d" data-butik-cek="${esc(x.garment_id)}">${ikon("undo-2")}${\u00E7("Sat\u0131\u015Ftan \xE7ek")}</button></div>`).join("")}</div>`:`<p class="bos" style=\
"margin-top:10px">${\u00E7("Buti\u011Finde giysi yok. Dikti\u011Fin, ald\u0131\u011F\u0131n ya da hediye gelen giysiyi Hayat\u0131m \u2192 G\xF6r\xFCn\xFCm \u2192 Gard\u0131robum'dan buti\u011Fe koyabilirsin.")}\
</p>`}
        ${sat.length?`<p class="ust-yazi" style="margin-top:12px">${\u00E7("Son sat\u0131\u015Flar\u0131n")}</p><div class="liste">${sat.slice(0,5).map(x=>`<div class="liste-satir">
            <span class="liste-ikon altin">${ikon("shopping-bag")}</span><div><span class="tur">${esc(zamanOnce(x.at))}${x.second_hand?" \xB7 "+esc(\u00E7("\u0130kinci el")):""}</span><b>${esc(giysiModelAdi(
x.model))}</b>
              <div class="alt">${esc(\u00E7("{kr} kredi \xB7 komisyon {k} \xB7 eline {n} kredi ge\xE7ti",{kr:kr(x.price_cr),k:kr(x.fee_cr),n:kr(Number(x.price_cr)-Number(x.fee_cr))}))}</div></div><spa\
n></span></div>`).join("")}</div>`:""}
      </section>`}function modaDuyuruHtml(){const h=moda?.fashion_week;if(h){const ilk=(h.shows??[]).find(x=>x.status==="scheduled"||x.status==="live"),yazi=h.status==="finished"?(h.standings??[])[0]?
\u00E7("{hafta} bitti: haftan\u0131n y\u0131ld\u0131z\u0131 {ad} ({p} puan).",{hafta:modaHaftasiAdi(h.no),ad:h.standings[0].name??\u00E7("Silinmi\u015F hesap"),p:sayi(h.standings[0].points)}):\u00E7("\
{hafta} bitti.",{hafta:modaHaftasiAdi(h.no)}):\u00E7("{hafta}: {tarih}, {n} ba\u015Fkentte defile.",{hafta:modaHaftasiAdi(h.no),tarih:modaHaftasiAraligi(h.week_start),n:sayi(h.hosts??0)})+(ilk?" "+\u00E7(
"S\u0131radaki: {sehir}, {zaman}.",{sehir:bolgeAdi(ilk.region_id),zaman:saatYaz(ilk.starts_at)}):"")+(h.mine?" "+\u00E7("S\u0131ralamada {n}. s\u0131radas\u0131n ({p} puan).",{n:sayi(h.mine.rank),p:sayi(
h.mine.points)}):"")+(Number(h.pool_cr)>0?" "+\u00E7("Haftan\u0131n \xF6d\xFCl havuzu {kr} kredi.",{kr:kr(h.pool_cr)}):"");return`<div class="bilgi-kutusu moda-duyuru" id="butik-moda" data-moda-hafta=\
"${esc(h.id)}" style="margin-bottom:14px">${ikon("sparkles")}<span>${esc(yazi)}
          <button class="baglanti" type="button" data-git="sehir/etkinlikler">${\u00E7("Etkinlikler")}</button></span></div>`}return moda?.next?`<p class="op-cip moda-duyuru" id="butik-moda">${ikon("s\
parkles")}${esc(\u00E7("S\u0131radaki moda haftas\u0131: {tarih}.",{tarih:modaHaftasiAraligi(moda.next)}))}</p>`:""}function ciz(){const liste=v?.listings??[];deneme?.tur==="ilan"&&!ilan(deneme.id)&&(deneme=
null),deneme?.tur==="raf"&&!rafKalem(deneme.id)&&(deneme=null);const yer=v?.region_id?bolgeAdi(v.region_id):null,bk=B(),govdeModelleri=(T().models??[]).filter(m=>!(m.slot??GIYSI_TAKI[m.id])),kayma=$("\
.butik-paneller",kap)?.scrollTop??0;kap.innerHTML=`<div class="sayfa yer-ekran butik-yer-ekran" id="butik-ekran">
        ${typeof yerUstHtml=="function"?yerUstHtml({ust:yer?\u00E7("\xC7ar\u015F\u0131 \xB7 Butik \xB7 {sehir}",{sehir:yer}):\u00E7("\xC7ar\u015F\u0131 \xB7 Butik"),ad:liste.length?\u00E7("Vitrinde {n\
} giysi",{n:sayi(liste.length)}):\u00E7("Buti\u011Fe ho\u015F geldin"),kapi:"",geriAd:carsidanMi()?\u00E7("\xC7ar\u015F\u0131ya d\xF6n"):null}):""}
        <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("\u015Eehrim \xB7 Butik")}</p><h1 class="b1">${\u00E7("Butik")}</h1>
          <p class="aciklama">${esc(\u00E7("Terzilerin dikti\u011Fi giysiler ve aksesuarlar. Alan \xF6der; %{oran} komisyon yak\u0131l\u0131r, kalan\u0131 satana ge\xE7er. Giysi hemen gard\u0131robuna gelir; ba\u015Fkas\u0131ndan ald\u0131\u011F\u0131n giy\
siyi ikinci el olarak yeniden satabilirsin (ilk fiyat\u0131n\u0131n en \xE7ok %{ikinci}'i). G\xFCnde en \xE7ok {n} al\u0131m.",{oran:sayi(Number(bk.feePpm??5e4)/1e4),ikinci:ikinciOran(),n:sayi(bk.buyerPerDay??
5)}))}</p></div>
          <div class="oneri-dugmeler"><button class="dugme ikincil kucuk-d" data-git="hayat/hobiler">${ikon("scissors")}${\u00E7("Terzilik")}</button></div></div>
        <div id="butik-dukkan-yer"></div>
        <div class="butik-deneme" id="butik-deneme" aria-live="polite"${deneme?"":" hidden"}></div>
        <div class="yer-paneller butik-paneller">
        ${carsiYerleriHtml({secili:"butik",kapali:carsiKapalilari()})}
        <div class="butik-yer-arac oneri-dugmeler"><button class="dugme ikincil kucuk-d" type="button" data-git="hayat/hobiler">${ikon("scissors")}${\u00E7("Terzilik")}</button>
          <button class="dugme ikincil kucuk-d" type="button" data-git="hayat/gorunum">${ikon("shirt")}${\u00E7("Gard\u0131robum")}</button></div>
        ${modaDuyuruHtml()}
        ${rafHtml()}
        <section class="kart" id="butik-vitrin">
          <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Vitrin")}</p><h2 class="b2">${liste.length?\u00E7("{n} giysi",{n:sayi(liste.length)}):\u00E7("Vitrin bo\u015F")}</h2></div>
            <span class="cip ${alimKalan()>0?"yesil":"mercan"}" id="butik-hak">${ikon("shopping-bag")}${esc(\u00E7("Bug\xFCn {n} al\u0131m hakk\u0131n kald\u0131",{n:sayi(alimKalan())}))}</span></div>\

          <div class="secim-sec" role="group" aria-label="${\u00E7("Vitrin")}" id="butik-kapsam">
            <button type="button" class="secim-cip" data-butik-kapsam="world" aria-pressed="${kapsam==="world"}">${ikon("globe")}${\u00E7("D\xFCnya")}</button>
            <button type="button" class="secim-cip" data-butik-kapsam="city" aria-pressed="${kapsam==="city"}">${ikon("map-pin")}${esc(yer?\u00E7("Bulundu\u011Fum \u015Fehir: {sehir}",{sehir:yer}):\u00E7(
"Bulundu\u011Fum \u015Fehir"))}</button></div>
          <div class="secim-sec" role="group" aria-label="${\u00E7("Model")}" id="butik-model" style="margin-top:8px">
            <button type="button" class="secim-cip" data-butik-model="" aria-pressed="${!model}">${\u00E7("B\xFCt\xFCn modeller")}</button>
            ${govdeModelleri.map(m=>`<button type="button" class="secim-cip" data-butik-model="${esc(m.id)}" aria-pressed="${model===m.id}">${esc(giysiModelAdi(m.id))}</button>`).join("")}</div>
          <div class="secim-sec" role="group" aria-label="${\u00E7("Aksesuarlar")}" id="butik-yuva" style="margin-top:8px">
            ${Object.entries(BUTIK_YUVA_SUZGEC).map(([k,ad])=>`<button type="button" class="secim-cip" data-butik-model="${esc(k)}" aria-pressed="${model===k}">${ikon({"@govde":"shirt","@bas":"crown",
"@boyun":"ribbon","@ayak":"footprints"}[k])}${esc(ad)}</button>`).join("")}</div>
          ${liste.length?`<div class="butik-izgara" style="margin-top:12px">${liste.map(kartHtml).join("")}</div>`:`<p class="bos" style="margin-top:12px">${esc(model?kapsam==="city"?\u00E7("Bu \u015Fehird\
e bu modelden sat\u0131\u015Fta giysi yok."):\u00E7("Bu modelden sat\u0131\u015Fta giysi yok."):kapsam==="city"?\u00E7("Bu \u015Fehirde sat\u0131\u015Fta giysi yok. D\xFCnyan\u0131n butiklerine bak ya da kendi dikti\u011Fin giys\
iyi buti\u011Fe koy."):\u00E7("Terzilerin vitrini bug\xFCn bo\u015F; yukar\u0131daki raftan haz\u0131r giysi alabilirsin. Kendi giysini Hobiler \u2192 Terzilik'te dikip buti\u011Fe koyabilirsin."))}</\
p>`}
          ${gardiropDolu()?`<div class="bilgi-kutusu uyari-kutusu" style="margin-top:10px">${ikon("circle-alert")}<span>${\u00E7("Gard\u0131robun dolu; almadan \xF6nce bir giysiyi at ya da sat.")}</sp\
an></div>`:""}
        </section>
        ${butigimHtml()}
        </div>
      </div>`;const dukkanYer=$("#butik-dukkan-yer",kap);if(dukkanYer&&(dukkanYer.replaceWith(sahne.el),sahneYaz()),kayma){const yp=$(".butik-paneller",kap);yp&&(yp.scrollTop=kayma)}carsiUstBagla(kap),
carsiYerleriBagla(kap,"butik"),bagla(),denemeCiz(),requestAnimationFrame(odakYaz)}async function isle(dugme,is){if(!dugme?.disabled){dugme&&(dugme.disabled=!0);try{await is()}catch(e){tost(hataMetni(e),
"circle-alert"),await tazele()}finally{dugme?.isConnected&&(dugme.disabled=!1)}}}const onizleme=x=>`<div class="dik-onizleme">${giysiSvg(x.model,x.color1,x.color2,x.quality,{desen:x.pattern})}<b>${esc(
giysiModelAdi(x.model))}</b>
        <span class="kucuk">${esc(giysiKumasYazisi(x.color1,x.color2,x.pattern))} \xB7 ${esc(GIYSI_KALITE_AD[x.quality]??"")}</span>
        ${x.second_hand?`<span class="cip lacivert kucuk">${ikon("undo-2")}${\u00E7("\u0130kinci el")}</span>`:""}</div>`;function alPenceresi(x){if(!x)return;if(x.mine){ilanPenceresi(x);return}const fiyat=Number(
x.price_cr),engel=alimKalan()<=0?\u00E7("Bug\xFCnk\xFC al\u0131m hakk\u0131n bitti"):gardiropDolu()?\u00E7("Gard\u0131robun dolu"):null,kim=x.second_hand?\u00E7("{ad} sat\u0131yor ({sehir}); ikinci el, {di\
kti}. \xD6dedi\u011Fin {kr} kredinin {k} kredisi komisyon olarak yak\u0131l\u0131r, kalan\u0131 satana ge\xE7er.",{ad:x.seller_name??"",sehir:bolgeAdi(x.region_id),dikti:kimYazisi(x)||\u00E7("dikeni b\
ilinmiyor"),kr:kr(fiyat),k:kr(x.fee_cr??0)}):\u00E7("{ad} dikti ({sehir}). \xD6dedi\u011Fin {kr} kredinin {k} kredisi komisyon olarak yak\u0131l\u0131r, kalan\u0131 terziye ge\xE7er.",{ad:x.seller_name??
"",sehir:bolgeAdi(x.region_id),kr:kr(fiyat),k:kr(x.fee_cr??0)});pencere({ust:\u00E7("Butik"),baslik:\u00E7("{model} \xB7 {kr} kredi",{model:giysiModelAdi(x.model),kr:kr(fiyat)}),govde:`<div class="dik\
-pencere">${onizleme(x)}
          <div class="dik-secim"><p class="aciklama">${esc(kim)}</p>
            <p class="kucuk">${esc(\u00E7("Giysi hemen gard\u0131robuna gelir; G\xF6r\xFCn\xFCm'de giyebilirsin. \u0130stersen sonra ikinci el olarak yeniden satabilirsin. Bug\xFCn {n} al\u0131m hakk\u0131n kald\u0131.",
{n:sayi(alimKalan())}))}</p>
            ${engel?`<p class="kucuk saglik-engel">${esc(engel)}</p>`:""}</div></div>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Dene"),sinif:"ikincil",ikon:"eye",is:()=>dene(ilanDenemesi(x))},{ad:\u00E7(
"Sat\u0131n al"),sinif:"altin",ikon:"shopping-bag",is:()=>isle(null,async()=>{const r=await Sunucu.yap("boutique_buy",{p_garment:x.garment_id,p_expected_price:fiyat});tost(\u00E7("{model} ald\u0131n ({kr} \
kredi): gard\u0131robunda.",{model:giysiModelAdi(x.model),kr:kr(r?.price_cr??fiyat)}),"shirt"),Durum.ozet().catch(()=>{}),await tazele()})}]})}function ilanPenceresi(x){const fiyat=Number(x.price_cr),
bk=B();pencere({ust:\u00E7("Senin buti\u011Fin"),baslik:\u00E7("{model} \xB7 {kr} kredi",{model:giysiModelAdi(x.model),kr:kr(fiyat)}),govde:`<div class="dik-pencere">${onizleme(x)}
          <div class="dik-secim"><p class="aciklama">${esc(\u00E7("Bu senin ilan\u0131n ({sehir}). Sat\u0131l\u0131nca eline {n} kredi ge\xE7er.",{sehir:bolgeAdi(x.region_id),n:kr(fiyat-Math.floor(fiyat*
Number(bk.feePpm??5e4)/1e6))}))}</p></div></div>`,dugmeler:[{ad:\u00E7("Kapat")},{ad:\u00E7("Sat\u0131\u015Ftan \xE7ek"),sinif:"ikincil",ikon:"undo-2",is:()=>isle(null,async()=>{await Sunucu.yap("bout\
ique_unlist",{p_garment:x.garment_id}),tost(\u00E7("Sat\u0131\u015Ftan \xE7ekildi; giysi gard\u0131robunda."),"undo-2"),await tazele()})}]})}function kuralPenceresi(){const bk=B(),ref=((bk.secondHand??
{}).refCr??[]).map((n,i)=>\u00E7("{q}: {kr} kredi",{q:GIYSI_KALITE_AD[i+1]??String(i+1),kr:kr(n)})).join(" \xB7 ");pencere({ust:\u00E7("Butik"),baslik:\u00E7("Buti\u011Fin kural\u0131"),govde:`<div cl\
ass="yigin">
          <p>${esc(\u00E7("Alan \xF6der; %{oran} komisyon yak\u0131l\u0131r, kalan\u0131 satana ge\xE7er. Fiyat {min} ile {max} kredi aras\u0131nda olur.",{oran:sayi(Number(bk.feePpm??5e4)/1e4),min:kr(
bk.minCr??1),max:kr(bk.maxCr??0)}))}</p>
          <p>${esc(\u00E7("G\xFCnde en \xE7ok {a} al\u0131m ve {s} sat\u0131\u015F; ayn\u0131 anda en \xE7ok {n} giysin sat\u0131\u015Fta olur.",{a:sayi(bk.buyerPerDay??5),s:sayi(bk.sellerPerDay??5),n:sayi(
bk.listingsMax??6)}))}</p>
          <p>${esc(\u00E7("\u0130kinci el: ba\u015Fkas\u0131ndan ald\u0131\u011F\u0131n ya da hediye gelen giysiyi yeniden satabilirsin. Fiyat\u0131n tavan\u0131 giysinin ilk sat\u0131\u015F fiyat\u0131n\u0131n %{oran}'i; hi\xE7 sat\u0131lmam\u0131\u015F giysi i\xE7in kalitesinin \
de\u011Ferinin %{oran}'i.",{oran:ikinciOran()}))}</p>
          ${ref?`<p class="kucuk">${esc(\u00E7("Kalitenin de\u011Feri: {liste}",{liste:ref}))}</p>`:""}
          <p class="kucuk">${esc(\u00E7("Giysiyi arkada\u015F\u0131na hediye de edebilirsin (Gard\u0131robum); terzinin imzas\u0131 giysinin \xFCst\xFCnde kal\u0131r."))}</p></div>`,dugmeler:[{ad:\u00E7(
"Kapat")},{ad:\u00E7("Gard\u0131robum"),sinif:"ikincil",ikon:"shirt",is:()=>Kabuk.git("hayat/gorunum")}]})}sahne.dinle("sec",({ne,id})=>{if(ne==="giysi"&&String(id??"").startsWith("raf:")){const k=rafKalem(
String(id).slice(4));k&&dene(rafDenemesi(k))}else if(ne==="giysi"){const x=ilan(id);x&&alPenceresi(x)}else ne==="ayna"||ne==="ben"?Kabuk.git("hayat/gorunum"):ne==="satici"&&kuralPenceresi()});function bagla(){
for(const b of $$("[data-git]",kap))b.onclick=()=>Kabuk.git(b.dataset.git);for(const b of $$("[data-profil]",kap))b.onclick=()=>profilAc(b.dataset.profil,()=>tazele());for(const b of $$("[data-butik-k\
apsam]",kap))b.onclick=()=>{if(kapsam!==b.dataset.butikKapsam){kapsam=b.dataset.butikKapsam;try{sessionStorage.setItem("civora.butik.kapsam",kapsam)}catch{}tazele()}};for(const b of $$("[data-butik-mo\
del]",kap))b.onclick=()=>{const yeni=b.dataset.butikModel||null;if(model!==yeni){model=yeni;try{model?sessionStorage.setItem("civora.butik.model",model):sessionStorage.removeItem("civora.butik.model")}catch{}
tazele()}};for(const b of $$("[data-butik-al]",kap))b.onclick=()=>{b.disabled||alPenceresi(ilan(b.dataset.butikAl))};for(const b of $$("[data-butik-dene]",kap))b.onclick=e=>{const x=ilan(b.dataset.butikDene);
x&&dene(ilanDenemesi(x),{klavye:e.detail===0})};for(const b of $$("[data-raf-dene]",kap))b.onclick=e=>{const k=rafKalem(b.dataset.rafDene);k&&dene(deneme?.tur==="raf"&&deneme.id===k.id?null:rafDenemesi(
k),{klavye:e.detail===0})};for(const b of $$("[data-butik-cek]",kap))b.onclick=()=>isle(b,async()=>{await Sunucu.yap("boutique_unlist",{p_garment:b.dataset.butikCek}),tost(\u00E7("Sat\u0131\u015Ftan \xE7ekildi; gi\
ysi gard\u0131robunda."),"undo-2"),await tazele()})}const tazele=tazeleyici(async()=>{await yukle(),kapandi||ciz()});await Durum.kurallar().catch(()=>null),await yukle(),ciz();const b1=Durum.dinle("ol\
ay",({olay})=>{/^(boutique\.|hobby\.completed|garment\.gift|travel\.arrived)/.test(olay)&&tazele()}),saat=setInterval(()=>{!document.hidden&&!document.querySelector(".perde")&&tazele()},3e4);return()=>{
kapandi=!0,b1(),clearInterval(saat),removeEventListener("resize",boyutDinle),sahne.kapat()}}}),Parcalar.tamam("ek_98zv_butik","2026-12-29-051f7fae-d0c7a795");
