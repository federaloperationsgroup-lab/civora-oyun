// Civora istemcisi 2026-12-28-6162b8d2-c901dabc (ek_26_pazar.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/pazar",{async ac(kap){let secili="erzak@1",yalnizBurada=!1;try{secili=sessionStorage.getItem("civora.pazar")||"erzak@1",yalnizBurada=sessionStorage.getItem("civora.pazar.burada")===
"1"}catch{}PAZAR_URUNLER.includes(secili)||(secili="erzak@1");let kaynak="",satisHatasi=null,satisTaslak=null;const taslakOku=f=>({varlik:f.elements.namedItem("varlik")?.value??"",miktar:f.elements.namedItem(
"miktar")?.value??"1",fiyat:f.elements.namedItem("fiyat")?.value??""});try{kaynak=sessionStorage.getItem("civora.pazar.kaynak")||"",sessionStorage.removeItem("civora.pazar.kaynak")}catch{}let ozetler=[],
ilanlar=[],benim={open:[],recent:[]},nabiz=null,sehir=null,gorunus,lojistik=null,fisler=[],sozlesmeler={open:[],recent:[],rules:null},ilanHata=!1,ilanIstek=0,butikOz=null,magazaOz=null,ilkCizim=!0;const carsi=CarsiSahnesi.
ac(),benVerisi=()=>{const ch=Durum.v.ozet?.character;return ch?{anahtar:ch.id,ad:ch.name??"",gorunus:gorunus??null,ulke:ch.citizenship??null,rutbe:{sira:Durum.v.askerlik?.soldier?.rank??0,sayi:12}}:null},
carsiYaz=()=>carsi.yaz({ozetler,nabiz,sehir,secili,ben:benVerisi()});carsi.dinle("sec",a=>{if(a==="pano"){Kabuk.git("ulke/ekonomi");return}if(silde()){a==="butik"?Siluet.rotaAc("sehir/butik"):a==="mag\
aza"?Siluet.rotaAc("hayat/magaza"):silUrun(a);return}if(a==="butik"||a==="magaza"){yerOdakla(a);return}const b=$(`[data-urun="${CSS.escape(a)}"]`,kap);b&&(b.click(),yerOdakla("ilanlar"))});const ilanOku=urun=>Sunucu.
cagir("market_orders",{p_asset:urun,p_limit:30,...yalnizBurada?{p_here:!0}:{}});async function yukle(){let nb,sh,bak,lj,fs,sz;const ozetSozu=butikOz===null||magazaOz===null?ozetYukle():null;[ozetler,ilanlar,
benim,nb,sh,,bak,lj,fs,sz]=await Promise.all([Sunucu.cagir("market_overview"),ilanOku(secili),Sunucu.cagir("my_market_orders"),Sunucu.cagir("market_pulse").catch(()=>null),Sunucu.cagir("city_pulse").catch(
()=>null),Durum.ozet(),gorunus===void 0?Sunucu.cagir("my_look").catch(()=>null):null,Sunucu.cagir("logistics_me").catch(()=>null),Sunucu.cagir("trade_receipts",{p_limit:20}).catch(()=>null),Sunucu.cagir(
"contracts_me").catch(()=>null)]),nb&&(nabiz=nb),sh&&(sehir=sh),lj&&(lojistik=lj),fs&&(fisler=fs),sz&&(sozlesmeler=sz),gorunus===void 0&&(gorunus=bak?.look??null),ozetSozu&&await ozetSozu}async function ozetYukle({
butik=!0,magaza=!0}={}){const[b,m]=await Promise.all([butik?Sunucu.cagir("boutique",{p_scope:"city",p_model:null}).catch(()=>!1):null,magaza?Sunucu.cagir("store_view").catch(()=>!1):null]);butik&&(butikOz=
b),magaza&&(magazaOz=m)}const depolar=()=>lojistik?.warehouses??[],depo=id=>depolar().find(w=>w.warehouse_id===id)??null;function ilanSatiriOp(o){const mi=benim.open.some(x=>x.order_id===o.order_id),ulke=o.
country_id??o.tax_country_id;return`<div class="op-liste-satir ilan-satir" data-ilan="${esc(o.order_id)}" data-yerel="${o.local?1:0}">
        <div><b>${\u00E7("{kr} kredi / {birim}",{kr:kr(o.unit_price),birim:esc(URUN[secili.split("@")[0]]?.birim??\u00E7("adet"))})}</b>
          <small>${\u00E7("{n} adet \xB7 {yer}",{n:Number(o.qty_remaining),yer:esc(bolgeAdi(o.region_id))})} \xB7 <span class="ulke-nokta" style="background:${ulkeRenk(ulke)}"></span> ${esc(ulkeAdi(ulke))}${mi?
" \xB7 "+\u00E7("senin ilan\u0131n"):""}</small>
          <span class="ilan-cipler">${o.local?`<span class="cip yesil">${ikon("check")}${\u00E7("Hemen teslim")}</span>`:`<span class="cip deniz">${ikon("truck")}${\u00E7("Kargoyla ya da depoda")}</sp\
an>`}
            <span class="cip">${ikon("percent")}${\u00E7("vergi {oran}",{oran:ppmYuzde(o.tax_rate_ppm??0)})}</span>
            ${o.promo?`<span class="cip tanitim-cip" data-tanitim="${esc(o.promo.offer_id??"")}" title="${esc(\u00E7("Bu \xFCr\xFCn {isletme} tan\u0131t\u0131m\u0131nda; s\xFCresi {zaman} biter.",{isletme:o.
promo.company??"",zaman:saatYaz(o.promo.until)}))}">${ikon("megaphone")}${\u00E7("Tan\u0131t\u0131mda \xB7 {isletme}",{isletme:esc(o.promo.company??"")})}</span>`:""}</span></div>
        ${mi?"":`<button class="dugme kucuk-d" type="button" data-al="${o.order_id}">${\u00E7("Al")}</button>`}</div>`}function ilanlarOpHtml(oz){const sec=oz.get(secili);return`<div class="op-bas"><i\
mg class="op-esya kucuk op-urun-resim" src="${varlikResim(secili)}" alt=""><div class="op-bas-yazi"><p class="op-ust">${\u00E7("{urun} \xB7 ilanlar",{urun:esc(varlikAdi(secili))})}</p>
          <h2>${sec?\u00E7("En d\xFC\u015F\xFCk {kr} kredi",{kr:kr(sec.min_unit_price)}):\u00E7("Bu \xFCr\xFCn i\xE7in ilan yok")}</h2></div></div>
        <label class="onay op-onay"><input type="checkbox" id="pazar-burada" ${yalnizBurada?"checked":""}><span>${\u00E7("Yaln\u0131z bulundu\u011Fum \xFClkedeki ilanlar (hemen teslim)")}</span></labe\
l>
        ${ilanlar.length?`<div class="op-liste">${ilanlar.map(ilanSatiriOp).join("")}</div>`:ilanHata?`<div class="hata-kutusu">${ikon("circle-alert")}<span>${\u00E7("\u0130lanlar okunamad\u0131; ba\u011Flant\u0131n\u0131 den\
etleyip \xFCr\xFCne yeniden dokun.")}</span></div>`:`<p class="op-not">${ikon("store")}<span>${yalnizBurada?\u00E7("Bulundu\u011Fun \xFClkede bu \xFCr\xFCnden ilan yok. S\xFCzgeci kald\u0131r\u0131nca \xF6teki \xFClkelerin ilanlar\u0131 d\
a g\xF6r\xFCn\xFCr."):\u00E7("\u015Eu an kimse satm\u0131yor. \u0130lk satan sen ol.")}</span></p>`}
        ${secili==="erzak@1"||secili==="erzak"?`<button class="dugme ikincil kucuk-d" type="button" data-devlet-deposu>${ikon("warehouse")}${\u00E7("Devlet erzak deposu")}</button>`:""}
        <p class="op-not">${ikon("truck")}<span>${\u00E7("Ba\u015Fka \xFClkedeki ilandan al\u0131rken teslim \u015Fart\u0131n\u0131 se\xE7ersin: kargoyla bulundu\u011Fun yere gelir ya da o \xFClkedeki deponda kal\u0131r.")}\
</span></p>`}function ilanlarBagla(){for(const b of $$("[data-al]",kap))b.onclick=()=>alPenceresi(ilanlar.find(o=>o.order_id===b.dataset.al));$("[data-devlet-deposu]",kap)?.addEventListener("click",async()=>{
if(silde())try{sessionStorage.setItem("civora.is.kart","depo")}catch{}if(await Kabuk.git("sehir/is"),Kabuk.etkin!=="sehir/is")return;$("#depo-kart")?.scrollIntoView({behavior:hareketAzalt?"auto":"smoo\
th",block:"center"}),$("#depo-al")?.focus({preventScroll:!0})});const s=$("#pazar-burada",kap);s&&(s.onchange=async()=>{yalnizBurada=s.checked;try{sessionStorage.setItem("civora.pazar.burada",yalnizBurada?
"1":"0")}catch{}await ilanTazele()})}async function ilanTazele(){const istek=++ilanIstek,urun=secili;let yeni=[],hata=!1;try{yeni=await ilanOku(urun)}catch{hata=!0}if(istek!==ilanIstek||urun!==secili)
return;ilanlar=yeni,ilanHata=hata;const yer=$("#pazar-ilanlar",kap);yer&&(yer.innerHTML=ilanlarOpHtml(new Map(ozetler.map(x=>[x.asset,x]))),ilanlarBagla())}function kaynakStoklari(k){return k?(depo(k)?.
balances??[]).filter(b=>Number(b.spendable)>0):(Durum.v.ozet?.balances??[]).filter(b=>b.asset!=="CR"&&b.spendable>0)}let onSira=0,onZaman=0;function onHesap(f){clearTimeout(onZaman),onZaman=setTimeout(
()=>onHesapIste(f),250)}const enCokFiyat=()=>Number(Durum.v.kurallar?.data?.market?.maxUnitPrice??1e11),enCokMiktar=()=>Number(Durum.v.kurallar?.data?.market?.maxQtyPerOrder??1e6);async function onHesapIste(f){
const yer=$("#sat-on",f);if(!yer)return;const v=new FormData(f),[urun,q]=String(v.get("varlik")??"").split("@");if(!urun||!q){yer.innerHTML="";return}const miktar=adetAl(v.get("miktar")),fiyat=krediAlt(
v.get("fiyat")),tam=miktar>0&&fiyat>0&&miktar<=enCokMiktar()&&fiyat<=enCokFiyat(),sira=++onSira;let r=null,hata=null;try{r=await Sunucu.cagir("market_sell_quote",{p_product:urun,p_quality:Number(q),...tam?
{p_qty:miktar,p_unit_price:fiyat}:{},...kaynak?{p_warehouse:kaynak}:{}})}catch(e){hata=e}if(sira!==onSira||!yer.isConnected)return;if(hata){yer.innerHTML=`<span class="satir">${esc(hataMetni(hata))}</\
span>`;return}const ref=[r.depot_unit_price!=null?\u00E7("Devlet deposu {kr} kr",{kr:kr(r.depot_unit_price)}):null,r.min_unit_price!=null?\u00E7("En d\xFC\u015F\xFCk ilan {kr} kr",{kr:kr(r.min_unit_price)}):
\u00E7("A\xE7\u0131k sat\u0131\u015F ilan\u0131 yok")].filter(Boolean);yer.innerHTML=`<span class="satir">${ref.map(x=>esc(x)).join(" \xB7 ")}</span>
        ${r.seller_net!=null?`<span class="net" data-net="${Number(r.seller_net)}">${\u00E7("Eline ge\xE7ecek: <b>{kr} kr</b>",{kr:kr(r.seller_net)})}</span>
          <span class="satir">${esc(\u00E7("Toplam {t} kr \xB7 sat\u0131\u015F vergisi {vo} ({v} kr, {ulke}) \xB7 hizmet bedeli {ho} ({h} kr)",{t:kr(r.total),vo:ppmYuzde(r.tax_rate_ppm),v:kr(r.tax_total),
ulke:ulkeAdi(r.tax_country_id),ho:ppmYuzde(r.fee_rate_ppm),h:kr(r.fee)}))}</span>`:`<span class="satir">${esc(\u00E7("Miktar\u0131 ve fiyat\u0131 yaz\u0131nca eline ge\xE7ecek tutar burada g\xF6r\xFCn\xFCr."))}\
</span>`}`}function kaynakNotu(k){const w=depo(k);return w?\u00E7("\u0130lan deponun yerinde ({yer}) a\xE7\u0131l\u0131r; sat\u0131\u015F vergisini {ulke} al\u0131r. Para \xE7antana gelir.",{yer:bolgeAdi(
w.region_id),ulke:ulkeAdi(w.country_id)}):\u00E7("\u0130lan bulundu\u011Fun yerde ({yer}) a\xE7\u0131l\u0131r; sat\u0131\u015F vergisini o \xFClke al\u0131r.",{yer:bolgeAdi(Durum.v.ozet?.character?.location??
lojistik?.location)})}function urunSecenekleri(k,sec){return kaynakStoklari(k).map(b=>`<option value="${b.asset}" ${b.asset===sec?"selected":""}>${esc(varlikAdi(b.asset))} (${sayi(b.spendable)})</opti\
on>`).join("")}function satisKarti(sec,{soluk=!1}={}){kaynak&&!depo(kaynak)&&(kaynak="");const stok=kaynakStoklari(kaynak),depoVar=depolar().some(w=>(w.balances??[]).some(b=>Number(b.spendable)>0));return`${`\
<section class="op op-satis${soluk?" soluk":""}" id="pazar-satis" style="--bolum:#57C08A">
          <div class="op-bas">${OyunDili.esya("sikke",{ik:"hand-coins"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Sat\u0131\u015F ilan\u0131")}</p><h2>${\u00E7("Mal\u0131n\u0131 sat")}</h2\
></div></div>`}
        ${stok.length||depoVar?`<form class="form" id="sat-form" novalidate>
          ${depolar().length?`<label class="alan"><span>${\u00E7("Kaynak")}</span><select name="kaynak">
            <option value="" ${kaynak?"":"selected"}>${esc(\u00E7("\xC7anta ({yer})",{yer:bolgeAdi(Durum.v.ozet?.character?.location??lojistik?.location)}))}</option>
            ${depolar().map(w=>`<option value="${esc(w.warehouse_id)}" ${w.warehouse_id===kaynak?"selected":""}>${esc(\u00E7("{ulke} deposu ({yer})",{ulke:ulkeAdi(w.country_id),yer:bolgeAdi(w.region_id)}))}\
</option>`).join("")}
          </select></label>`:""}
          <label class="alan"><span>${\u00E7("\xDCr\xFCn")}</span><select name="varlik">${urunSecenekleri(kaynak,satisTaslak?.varlik||secili)}</select></label>
          <div class="izgara" style="grid-template-columns:1fr 1fr;gap:12px">
            <label class="alan"><span>${\u00E7("Miktar")}</span><input name="miktar" inputmode="numeric" value="${esc(satisTaslak?.miktar??"1")}"></label>
            <label class="alan"><span>${\u00E7("Birim fiyat (kredi)")}</span><input name="fiyat" inputmode="decimal" value="${satisTaslak?esc(satisTaslak.fiyat):sec?(sec.min_unit_price/100).toLocaleString(
DIL.yerel):""}"></label>
          </div>
          <div class="satis-on" id="sat-on" aria-live="polite"></div>
          <p class="kucuk" id="sat-kaynak">${esc(kaynakNotu(kaynak))}</p>
          <p class="kucuk" id="sat-ozet">${\u00E7("\u0130lan 72 saat a\xE7\u0131k kal\u0131r. Sat\u0131\u015Ftan sat\u0131\u015F vergisi ve %3 hizmet bedeli d\xFC\u015F\xFCl\xFCr.")}</p>
          <div class="form-mesaj">${satisHatasi?`<div class="hata-kutusu">${ikon("circle-alert")}<span>${esc(satisHatasi.metin)}</span></div>${satisHatasi.bayat?`<p class="kucuk">${\u00E7("\xC7antandaki \
say\u0131lar tazelendi.")}</p>`:""}`:""}</div>
          <button class="dugme altin op-cta" type="submit">${ikon("store")}${\u00E7("\u0130lana koy")}</button></form>`:`<p class="op-not">${ikon("package")}<span>${\u00E7("\xC7antanda sat\u0131lacak \xFCr\xFCn yok\
.")}</span></p>`}
      </section>`}const SOZ_DURUM={offered:{ad:\u00E7("Yan\u0131t bekleniyor"),sinif:"altin"},accepted:{ad:\u00E7("Teslim s\xFCr\xFCyor"),sinif:"deniz"},completed:{ad:\u00E7("Tamamland\u0131"),sinif:"\
yesil"},declined:{ad:\u00E7("Reddedildi"),sinif:"mercan"},withdrawn:{ad:\u00E7("Geri \xE7ekildi"),sinif:""},cancelled:{ad:\u00E7("\u0130ptal edildi"),sinif:"mercan"},expired:{ad:\u00E7("S\xFCresi doldu"),
sinif:""}};function sozlesmeSatiri(k){const ben=k.role,d=SOZ_DURUM[k.status]??{ad:k.status,sinif:""},karsi=ben==="requester"?k.contractor:k.requester,dugmeler=[];k.status==="offered"&&ben==="contracto\
r"&&dugmeler.push(`<button class="dugme altin kucuk-d" data-soz-kabul="${esc(k.contract_id)}">${ikon("check")}${\u00E7("Kabul et")}</button>`,`<button class="dugme ikincil kucuk-d" data-soz-ret="${esc(
k.contract_id)}">${ikon("x")}${\u00E7("Reddet")}</button>`),k.status==="offered"&&ben==="requester"&&dugmeler.push(`<button class="dugme ikincil kucuk-d" data-soz-iptal="${esc(k.contract_id)}">${ikon(
"x")}${\u00E7("Geri \xE7ek")}</button>`),k.status==="accepted"&&ben==="contractor"&&dugmeler.push(`<button class="dugme altin kucuk-d" data-soz-teslim="${esc(k.contract_id)}">${ikon("package")}${\u00E7(
"Teslim et")}</button>`,`<button class="dugme sade kucuk-d" data-soz-iptal="${esc(k.contract_id)}">${\u00E7("B\u0131rak")}</button>`),k.status==="accepted"&&ben==="requester"&&dugmeler.push(`<button c\
lass="dugme sade kucuk-d" data-soz-iptal="${esc(k.contract_id)}">${\u00E7("\u0130ptal et")}</button>`);const asama=k.status==="offered"?\u00E7("Yan\u0131t i\xE7in son: {zaman}",{zaman:saatYaz(k.offer_expires_at)}):
k.status==="accepted"?\u00E7("Teslim i\xE7in son: {zaman}",{zaman:saatYaz(k.deliver_by)}):k.closed_at?\u00E7("Kapand\u0131: {zaman}",{zaman:saatYaz(k.closed_at)}):"";return`<article class="antlasma so\
z-satir" data-sozlesme="${esc(k.contract_id)}" data-durum="${esc(k.status)}" data-rol="${esc(ben)}">
        <div class="antlasma-bas"><span class="liste-ikon ${ben==="requester"?"lacivert":"yesil"}"><img src="${varlikResim(k.asset)}" alt="" width="34" height="34"></span>
          <div><span class="tur">${ben==="requester"?\u00E7("Senin sipari\u015Fin \u2192 {ad}",{ad:esc(karsi)}):\u00E7("{ad} senden istiyor",{ad:esc(karsi)})}</span>
            <b>${\u00E7("{n} {urun} \xB7 birimi {kr} kredi",{n:sayi(k.qty_total),urun:esc(varlikAdi(k.asset)),kr:kr(k.unit_price)})}</b>
            <div class="alt">${\u00E7("Teslim yeri {ulke} \xB7 {gun} g\xFCn \xB7 iptal bedeli {oran}",{ulke:esc(ulkeAdi(k.country_id)),gun:sayi(k.days),oran:ppmYuzde(k.cancel_fee_ppm)})}</div></div>
          <span class="cip ${d.sinif}">${esc(d.ad)}</span></div>
        ${k.status==="accepted"||k.status!=="offered"&&Number(k.qty_delivered)>0?`<div class="soz-ilerleme"><div class="cubuk"><i style="width:${Math.round(100*Number(k.qty_delivered)/Math.max(1,Number(
k.qty_total)))}%"></i></div>
          <span class="kucuk">${\u00E7("{d} / {n} teslim edildi \xB7 kalan bedel {kr} kredi",{d:sayi(k.qty_delivered),n:sayi(k.qty_total),kr:kr(k.budget_left_cr)})}</span></div>`:""}
        <p class="kucuk">${esc(asama)}${k.status==="cancelled"&&Number(k.cancel_fee_cr)>0?" \xB7 "+esc(\u00E7("iptal bedeli {kr} kredi",{kr:kr(k.cancel_fee_cr)})):""}</p>
        ${dugmeler.length?`<div class="oneri-dugmeler">${dugmeler.join("")}</div>`:""}
      </article>`}function urunDugmeleri(oz){return PAZAR_URUNLER.map(a=>{const x=oz.get(a);return`<button class="pazar-urun" role="tab" aria-selected="${a===secili}" data-urun="${a}">
            <img src="${varlikResim(a)}" alt=""><span><b>${esc(varlikAdi(a))}</b><span class="kucuk">${x?\u00E7("{kr} kr'den \xB7 {n}",{kr:kr(x.min_unit_price),n:Number(x.qty)}):\u00E7("ilan yok")}</s\
pan></span></button>`}).join("")}const yerModu=()=>document.body.classList.contains("yer-modu")&&matchMedia("(orientation: landscape)").matches;function odakYaz(){const p=$(".yer-paneller",kap);if(!yerModu()||
!p){carsi.odak(-1,1);return}const ust=($(".yer-ust",kap)?.getBoundingClientRect().bottom??0)+6;carsi.odak(...acikPay(p),1-2*ust/Math.max(1,innerHeight))}const boyutDinle=()=>odakYaz();addEventListener(
"resize",boyutDinle);const ODAK={pazar:["#carsi-urunler",".pazar-urun[aria-selected='true']"],ilanlar:["#pazar-ilanlar","[data-al]"],butik:["#carsi-butik","#carsi-butik-git"],magaza:["#carsi-magaza","\
#carsi-magaza-git"],depo:["#carsi-depo","#carsi-depo-git"]};function yerOdakla(ne){const[panel,odak]=ODAK[ne]??ODAK.pazar,hedef=$(panel,kap);if(!hedef)return;hedef.scrollIntoView({behavior:hareketAzalt?
"auto":"smooth",block:ne==="ilanlar"?"start":"center"}),hedef.classList.remove("vurgu-yan"),hedef.offsetWidth,hedef.classList.add("vurgu-yan"),$(odak,hedef)?.focus({preventScroll:!0});const kisa=ne===
"ilanlar"?"pazar":ne;for(const b of $$("[data-carsi-yer]",kap))b.setAttribute("aria-pressed",String(b.dataset.carsiYer===kisa))}function ilanlarimOp(soluk){const tezgah=o=>o.company_id?" \xB7 "+esc(o.
company_name)+(o.automatic?" \xB7 "+\u00E7("\xDCrettik\xE7e sat"):""):"",satir=o=>`<div class="op-liste-satir"><img class="op-esya kucuk" src="${varlikResim(o.asset)}" alt="">
          <div><b>${esc(varlikAdi(o.asset))} \xB7 ${\u00E7("{kr} kr",{kr:kr(o.unit_price)})}</b><small>${\u00E7("{kalan} / {toplam} kald\u0131 \xB7 {yer}",{kalan:Number(o.qty_remaining),toplam:Number(
o.qty_total),yer:esc(bolgeAdi(o.region_id))})}${o.warehouse_id?" \xB7 "+\u00E7("depodan"):""}${tezgah(o)}</small></div>
          <button class="dugme ikincil kucuk-d" type="button" data-iptal="${o.order_id}" data-depodan="${o.warehouse_id?1:0}" data-isletmeden="${o.company_id?1:0}">${o.automatic?\u00E7("Durdur"):\u00E7(
"Geri \xE7ek")}</button></div>`,bitti=o=>`<div class="op-liste-satir bitti"><img class="op-esya kucuk" src="${varlikResim(o.asset)}" alt="">
          <div><b>${esc(varlikAdi(o.asset))} \xB7 ${\u00E7("{kr} kr",{kr:kr(o.unit_price)})}</b><small>${o.status==="filled"?\u00E7("sat\u0131ld\u0131"):o.status==="expired"?\u00E7("s\xFCresi doldu"):
\u00E7("geri \xE7ekildi")} \xB7 ${\u00E7("{n} sat\u0131ld\u0131",{n:o.qty_total-o.qty_remaining})}${tezgah(o)}</small></div></div>`,son=benim.recent.slice(0,5);return`<section class="op op-ilanlarim${soluk?
" soluk":""}" id="carsi-ilanlarim" style="--bolum:#6FA3C9">
          <div class="op-bas">${ikon("receipt-text")}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\u0130lanlar\u0131n")}</p><h2>${benim.open.length?\u00E7("{n} a\xE7\u0131k ilan",{n:benim.open.
length}):\u00E7("A\xE7\u0131k ilan\u0131n yok")}</h2></div></div>
          ${benim.open.length||son.length?`<div class="op-liste">${benim.open.map(satir).join("")}${son.map(bitti).join("")}</div>`:`<p class="op-not">${ikon("store")}<span>${\u00E7("Sat\u0131\u015Fa koydu\u011Fun m\
allar burada g\xF6r\xFCn\xFCr; sat\u0131lmayan\u0131 geri \xE7ekebilirsin.")}</span></p>`}
        </section>`}function fislerOp(){const l=fisler.slice(0,8);return`<section class="op op-fisler" id="pazar-fisler" style="--bolum:#B9A98B">
          <div class="op-bas">${ikon("receipt-text")}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\u0130\u015Flem fi\u015Fleri")}</p><h2>${l.length?\u00E7("Son al\u0131m ve sat\u0131\u015Flar\u0131n"):
\u00E7("Hen\xFCz fi\u015Fin yok")}</h2></div></div>
          ${l.length?`<div class="op-liste">${l.map((f,i)=>{const al=f.kind==="purchase"||f.kind==="contract_in",teslim=f.kind==="purchase"?f.delivery==="ship"?f.shipment?.status==="in_transit"?\u00E7(
"kargo yolda"):\u00E7("kargoyla geldi"):f.delivery==="warehouse"?\u00E7("depoda"):\u00E7("hemen"):"";return`<button type="button" class="op-liste-satir fis-satir" data-fis="${i}" data-fis-tur="${esc(f.
kind)}">
              <img class="op-esya kucuk" src="${varlikResim(f.asset)}" alt="">
              <div><b>${esc(FIS_TUR[f.kind]??f.kind)} \xB7 ${esc(varlikAdi(f.asset))}</b>
                <small>${\u00E7("{n} \xD7 {kr} kr",{n:sayi(f.qty),kr:kr(f.unit_price)})} \xB7 ${esc(saatYaz(f.at))}${teslim?" \xB7 "+esc(teslim):""}${Number(f.bargain_cr)>0?" \xB7 "+esc(\u00E7("pazarl\
\u0131kla +{kr}",{kr:kr(f.bargain_cr)})):""}</small></div>
              <span class="fis-tutar ${al?"eksi":"arti"}">${al?"\u2212"+kr(Number(f.total)+Number(f.freight_cr??0)):"+"+kr(f.seller_net)}</span></button>`}).join("")}</div>`:`<p class="op-not">${ikon(
"receipt-text")}<span>${\u00E7("Al\u0131m ve sat\u0131\u015Flar\u0131n burada fi\u015F olarak g\xF6r\xFCn\xFCr: vergi, hizmet bedeli, teslim \u015Fart\u0131 ve kargo.")}</span></p>`}
        </section>`}function sozlesmeOp(){const acik=sozlesmeler.open??[],gecmis=(sozlesmeler.recent??[]).slice(0,5),bekleyen=acik.filter(k=>k.status==="offered"&&k.role==="contractor").length,b=OyunDili.
bilgi(`<p>${\u00E7("Bir oyuncuya sabit i\u015F ver: mal, miktar, birim fiyat ve teslim s\xFCresi. Bedel teklif an\u0131nda kredinden ayr\u0131l\u0131r; teslim edildik\xE7e pazar sat\u0131\u015F\u0131 gibi vergilenip \xF6denir. Teslim, teklif et\
ti\u011Fin anda bulundu\u011Fun \xFClkede yap\u0131l\u0131r.")}</p>`,{etiket:\u00E7("\xD6zel sipari\u015Fin ayr\u0131nt\u0131s\u0131")});return`<section class="op op-ozel" id="ozel-siparis" style="--b\
olum:#C08AE0">
          <div class="op-bas">${ikon("notebook-pen")}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\xD6zel sipari\u015F")}</p><h2>${acik.length?\u00E7("{n} a\xE7\u0131k s\xF6zle\u015Fme",{n:sayi(
acik.length)}):\u00E7("A\xE7\u0131k s\xF6zle\u015Fmen yok")}</h2></div>${b.dugme}</div>
          ${b.kutu}
          ${bekleyen?`<p class="op-cip altin">${ikon("bell")}${\u00E7("{n} teklif yan\u0131t bekliyor",{n:sayi(bekleyen)})}</p>`:""}
          ${acik.length?`<div class="yigin">${acik.map(sozlesmeSatiri).join("")}</div>`:""}
          <button class="dugme ikincil" type="button" id="ozel-yeni">${ikon("plus")}${\u00E7("Yeni \xF6zel sipari\u015F")}</button>
          ${gecmis.length?`<details class="soz-gecmis"><summary>${\u00E7("Kapanan s\xF6zle\u015Fmeler ({n})",{n:sayi(gecmis.length)})}</summary>
            <div class="yigin" style="margin-top:8px">${gecmis.map(sozlesmeSatiri).join("")}</div></details>`:""}
        </section>`}function butikPaneli(kapali){const v=butikOz||null,bk=v?.rule?.boutique??null,vitrin=(v?.listings??[]).length,raf=(bk?.house?.items??[]).length,alim=v&&bk?Math.max(0,Number(bk.buyerPerDay??
5)-Number(v.bought_today??0)):null,rafAlim=v&&bk?.house?Math.max(0,Number(bk.house.perDay??3)-Number(v.house_bought_today??0)):null;return`<section class="op op-carsi-butik${kapali?" soluk":""}" id="c\
arsi-butik" style="--bolum:#C08AE0">
          <div class="op-bas">${OyunDili.esya("gardirop",{ik:"shirt"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Butik")}</p>
            <h2>${vitrin?\u00E7("\u015Eehrin vitrininde {n} giysi",{n:sayi(vitrin)}):\u00E7("Terzilerin giysileri ve haz\u0131r giyim")}</h2></div></div>
          ${kapali?`<p class="op-cip kilit">${ikon("star")}${esc(carsiKilitYazi(kapali))}</p>`:""}
          ${raf||alim!=null?`<div class="op-satir">${raf?`<span class="op-cip">${ikon("shirt")}${\u00E7("Rafta {n} haz\u0131r giysi",{n:sayi(raf)})}</span>`:""}
            ${rafAlim!=null?`<span class="op-cip">${\u00E7("Haz\u0131r giyim \xB7 bug\xFCn {n} al\u0131m kald\u0131",{n:sayi(rafAlim)})}</span>`:""}
            ${alim!=null?`<span class="op-cip">${ikon("shopping-bag")}${\u00E7("Terzi vitrini \xB7 bug\xFCn {n} al\u0131m kald\u0131",{n:sayi(alim)})}</span>`:""}</div>`:""}
          <p class="op-not">${ikon("sparkles")}<span>${\u00E7("Giysileri aynada deneyebilirsin. Ald\u0131\u011F\u0131n giysiyi hemen giymek i\xE7in \xF6nce g\xF6r\xFCn\xFCm\xFCn\xFC kaydet.")}</span><\
/p>
          <button class="dugme ${kapali?"ikincil":"altin"} op-cta" type="button" id="carsi-butik-git" data-carsi-git="sehir/butik">${ikon("door-open")}${kapali?\u00E7("Yine de bak"):\u00E7("Buti\u011Fe gir")}\
</button>
        </section>`}function magazaPaneli(){const v=magazaOz||null,puan=Number(v?.honor?.balance??0),urunler=v?.products??[],sende=urunler.filter(x=>x.owned||x.free).length,hediye=!!(v?.gift?.product&&
!v.gift.taken),odul=Number(v?.pass?.pending??0)>0;return`<section class="op op-carsi-magaza" id="carsi-magaza" style="--bolum:#F5C553">
          <div class="op-bas">${OyunDili.esya("vitrin",{ik:"gift"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Ma\u011Faza")}</p><h2>${\u00E7("G\xF6r\xFCn\xFCm s\xFCsleri")}</h2></div></div>\

          ${v?`<div class="op-govde">
              <div class="op-sayi"><small>${\u00E7("\u015Eeref puan\u0131n")}</small><b><span data-say="${puan}">${sayi(puan)}</span></b><small>${\u00E7("madalyalardan ve sezon kart\u0131ndan")}</smal\
l></div>
              ${urunler.length?`<div class="op-sayi"><small>${\u00E7("Sende")}</small><b><span data-say="${sende}">${sayi(sende)}</span></b><small>${\u00E7("/ {n} \xFCr\xFCn",{n:sayi(urunler.length)})}\
</small></div>`:""}
            </div>`:""}
          ${hediye||odul?`<div class="op-satir">${hediye?`<span class="op-cip altin">${ikon("gift")}${\u00E7("A\xE7\u0131l\u0131\u015F hediyen seni bekliyor")}</span>`:""}
            ${odul?`<span class="op-cip altin">${ikon("sparkles")}${\u00E7("Sezon kart\u0131n\u0131n \xF6d\xFCl\xFC haz\u0131r")}</span>`:""}</div>`:""}
          <p class="op-not">${ikon("shield-check")}<span>${\u00E7("\xC7er\xE7eve, \u015Fapka, g\xF6zl\xFCk, \xFCniforma, ev e\u015Fyas\u0131\u2026 Hi\xE7biri g\xFC\xE7, gelir ya da oy vermez; s\xFCrpriz kutu yok.")}\
</span></p>
          <button class="dugme altin op-cta${hediye||odul?" cagir":""}" type="button" id="carsi-magaza-git" data-carsi-git="hayat/magaza">${ikon("door-open")}${\u00E7("Ma\u011Fazaya gir")}</button>
        </section>`}function depoPaneli(kapali){const ws=depolar(),yolda=(lojistik?.in_transit??[]).length,mal=w=>(w.balances??[]).reduce((t,b)=>t+Math.max(0,Number(b.spendable??0)),0);return`<section\
 class="op op-carsi-depo${kapali?" soluk":""}" id="carsi-depo" style="--bolum:#8DB255">
          <div class="op-bas">${OyunDili.esya("koli",{ik:"warehouse"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Depo ve kargo")}</p>
            <h2>${yolda?\u00E7("{n} kargo yolda",{n:sayi(yolda)}):ws.length?\u00E7("{n} \xFClkede deponun var",{n:sayi(ws.length)}):\u00E7("Hen\xFCz deponun yok")}</h2></div></div>
          ${kapali?`<p class="op-cip kilit">${ikon("star")}${esc(carsiKilitYazi(kapali))}</p>`:""}
          ${ws.length?`<div class="op-liste">${ws.slice(0,3).map(w=>`<div class="op-liste-satir" data-carsi-depo="${esc(w.country_id)}"><div><b>${esc(\u00E7("{ulke} deposu",{ulke:ulkeAdi(w.country_id)}))}\
</b>
              <small>${esc(bolgeAdi(w.region_id))}</small></div><span class="op-fiyat">${sayi(mal(w))}<small>${\u00E7("mal")}</small></span></div>`).join("")}</div>`:`<p class="op-not">${ikon("truck")}\
<span>${\u00E7("Ba\u015Fka \xFClkeden ald\u0131\u011F\u0131n mal kargoyla gelir ya da o \xFClkedeki deponda kal\u0131r.")}</span></p>`}
          <button class="dugme ${kapali?"ikincil":"altin"} op-cta" type="button" id="carsi-depo-git" data-carsi-git="sehir/depo">${ikon("warehouse")}${kapali?\u00E7("Yine de bak"):\u00E7("Depoya git")}\
</button>
        </section>`}function carsiCiz(){const oz=new Map(ozetler.map(x=>[x.asset,x])),sec=oz.get(secili),kayma=$(".yer-paneller",kap)?.scrollTop??0,yer=Durum.v.ozet?.character?.location??lojistik?.location,
acik=ozetler.filter(x=>Number(x.qty)>0).length,kapali=carsiKapalilari({depoVar:depolar().length>0||(lojistik?.in_transit??[]).length>0}),pk=kapali.pazar??null,b=OyunDili.bilgi(`<p>${\u00E7("\u0130lanlar b\xFC\
t\xFCn \xFClkelerden. Al\u0131c\u0131 ilandaki fiyat\u0131 \xF6der; vergi ve hizmet bedeli sat\u0131c\u0131n\u0131n pay\u0131ndan d\xFC\u015Fer. Mal bir \xFClkenin i\xE7inde hemen, \xFClkeler aras\u0131nda kargoyla gider.")}\
</p>
        <p>${\u00E7("\xC7ar\u015F\u0131da tezg\xE2ha dokununca o \xFCr\xFCn\xFCn ilanlar\u0131, fiyat panosuna dokununca \xFClkenin ekonomi panosu a\xE7\u0131l\u0131r.")}</p>`,{etiket:\u00E7("\xC7ar\u015F\u0131n\u0131n\
 ayr\u0131nt\u0131s\u0131")});if(kap.innerHTML=`<div class="sayfa sayfa-dar yer-ekran carsi-yer-ekran" id="carsi-ekran" style="--bolum:#D9A548">
        ${yerUstHtml({ust:\u00E7("\xC7ar\u015F\u0131 \xB7 {yer}",{yer:bolgeAdi(yer)}),ad:acik?\u00E7("{n} tezg\xE2h a\xE7\u0131k",{n:sayi(acik)}):\u00E7("Tezg\xE2hlar bug\xFCn bo\u015F"),kapi:"carsi"})}\

        <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("\xC7ar\u015F\u0131")}</p><h1 class="b1">${\u00E7("Al, sat")}</h1></div></div>
        <div id="carsi-yer"></div>
        <div class="izgara iki yer-paneller carsi-paneller">
          ${carsiYerleriHtml({kapali})}
          <section class="op op-urunler${pk?" soluk":""}" id="carsi-urunler" style="--bolum:#D9A548">
            <div class="op-bas">${OyunDili.esya("tezgah",{ik:"store"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\xC7ar\u015F\u0131n\u0131n tezg\xE2hlar\u0131")}</p><h2>${\u00E7("Ne ar\u0131yors\
un?")}</h2></div>${b.dugme}</div>
            ${b.kutu}
            ${pk?`<p class="op-cip kilit">${ikon("star")}${esc(carsiKilitYazi(pk))}</p>`:""}
            <div class="pazar-urunler" role="tablist" aria-label="${\u00E7("\xDCr\xFCnler")}">${urunDugmeleri(oz)}</div>
          </section>
          <section class="op op-ilanlar${pk?" soluk":""}" id="pazar-ilanlar" style="--bolum:#D9A548">${ilanlarOpHtml(oz)}</section>
          ${satisKarti(sec,{soluk:!!pk})}
          ${ilanlarimOp(!!pk)}
          ${butikPaneli(kapali.butik??null)}
          ${magazaPaneli()}
          ${depoPaneli(kapali.depo??null)}
          ${sozlesmeOp()}
          ${fislerOp()}
        </div>
      </div>`,$("#carsi-yer",kap)?.replaceWith(carsi.el),carsiYaz(),kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=kayma)}yerUstBagla(kap),bagla(),OyunDili.canlandir($("#carsi-ekran",kap),{ilk:ilkCizim}),
ilkCizim=!1,requestAnimationFrame(odakYaz)}const silde=()=>typeof Siluet=="object"&&Siluet.acik()&&yerModu();let silAdet=1,silTeslim=null,silTeklif=null,silTeklifNo=0,silTeklifSaat=null,silKart=null,silKartYeni=!1,
silIlk=!0,silSira=null,silAliyor=!1,silBekler=!1;const VITRIN=6,silMallar=()=>silSira??=[...PAZAR_URUNLER].sort((x,y)=>(ozetler.some(o=>o.asset===y&&Number(o.qty)>0)?1:0)-(ozetler.some(o=>o.asset===x&&
Number(o.qty)>0)?1:0)),silIlan=()=>ilanlar.filter(o=>!benim.open.some(x=>x.order_id===o.order_id)&&Number(o.qty_remaining)>0).sort((x,y)=>Number(x.unit_price)-Number(y.unit_price))[0]??null,silFiyat=v=>Number(
v)>=1e6?krKisa(v):kr(v);function silVitrin(){const l=silMallar(),i=Math.max(0,l.indexOf(secili)),sayfa=Math.floor(i/VITRIN),oz=new Map(ozetler.map(x=>[x.asset,x])),alinan=silBekler?null:silIlan(),fiyat=(a,x)=>a===
secili&&alinan?alinan.unit_price:x.min_unit_price;return`<button type="button" class="sil-ok geri" data-vitrin="-1" aria-label="${esc(\u00E7("\xD6nceki mallar"))}"${sayfa?"":" disabled"}>${silIkon("ge\
ri")}</button>
        <div class="sil-vitrin" role="tablist" aria-label="${esc(\u00E7("\xDCr\xFCnler"))}">${l.slice(sayfa*VITRIN,sayfa*VITRIN+VITRIN).map(a=>{const x=oz.get(a),var_=Number(x?.qty)>0;return`<button t\
ype="button" class="sil-mal${var_?"":" yok"}" role="tab" data-urun="${a}" aria-selected="${a===secili}"
          aria-label="${esc(var_?\u00E7("{urun}, {kr} kredi",{urun:varlikAdi(a),kr:kr(fiyat(a,x))}):\u00E7("{urun}, ilan yok",{urun:varlikAdi(a)}))}"><span class="sil-mal-ad" aria-hidden="true">${esc(
varlikAdi(a))}</span><img src="${varlikResim(a)}" alt=""><b>${var_?esc(silFiyat(fiyat(a,x))):"\u2013"}</b></button>`}).join("")}</div>
        <button type="button" class="sil-ok ileri" data-vitrin="1" aria-label="${esc(\u00E7("Sonraki mallar"))}"${(sayfa+1)*VITRIN<l.length?"":" disabled"}>${silIkon("ileri")}</button>`}function silTeslimHtml(o){
if(!o)return"";const dl=silTeklif?.delivery??null;if(o.local||dl?.local)return`<span class="tek">${silIkon("tik")}${esc(\u00E7("Hemen"))}</span>`;const gemi=!dl||dl.modes?.includes("ship");return`<but\
ton type="button" data-teslim="ship" aria-pressed="${silTeslim==="ship"}"${gemi?"":" disabled"} title="${esc(dl?.ship?.fee_cr!=null?\u00E7("Kargo bedeli {kr} kredi",{kr:kr(dl.ship.fee_cr)}):\u00E7("Ba\
na g\xF6nder"))}">${silIkon("kamyon")}${esc(dl?.ship?.minutes!=null?\u00E7("{n} dk",{n:sayi(dl.ship.minutes)}):"\u2026")}</button>
        <button type="button" data-teslim="warehouse" aria-pressed="${silTeslim==="warehouse"}" title="${esc(\u00E7("Mal {ulke} deposunda kal\u0131r.",{ulke:ulkeAdi(o.country_id??o.tax_country_id)}))}\
">${silIkon("depo")}${esc(\u00E7("Depoda"))}</button>`}const silTeklifi=o=>silTeklif&&silTeklif.qty===silAdet&&silTeklif.order===o.order_id?silTeklif:null,silToplam=o=>silTeklifi(o)?silTeslim==="ship"&&
!silTeklif.delivery?.local?silTeklif.ship_total??silTeklif.total:silTeklif.total:silAdet*Number(o.unit_price);function silKapiHtml(o){if(!o&&silBekler)return'<button type="button" class="sil-kapi sonu\
k" disabled style="--ky:206"><span class="sil-kapi-ic"><b>\u2026</b></span></button>';const benimki=o?null:[...ilanlar].filter(x=>Number(x.qty_remaining)>0).sort((x,y)=>Number(x.unit_price)-Number(y.unit_price))[0];
if(benimki){const f2=silFiyat(Number(benimki.unit_price));return`<button type="button" class="sil-kapi sonuk" data-sil-kapi data-sil-sat style="--ky:206"><span class="sil-kapi-ic"><b data-uzun>${esc(\u00E7(
"Senin ilan\u0131n"))}</b><span class="sil-fiyat"${f2.length>6?" data-uzun":""}>${silPara(!0)}${esc(f2)}</span></span></button>`}if(!o)return`<button type="button" class="sil-kapi sonuk" data-sil-kapi\
 data-sil-sat style="--ky:206"><span class="sil-kapi-ic"><b data-uzun>${esc(\u00E7("\u0130lan yok"))}</b><small>${esc(\u00E7("\u0130lk satan sen ol"))}</small></span></button>`;const f=silFiyat(silToplam(
o));return`<button type="button" class="sil-kapi" id="sil-al" data-sil-kapi aria-keyshortcuts="${Tuslar.aria("eylem")}" style="--ky:206"${silAliyor?" disabled":""} aria-label="${esc(\u00E7("{n} {urun}\
 al, {kr} kredi",{n:sayi(silAdet),urun:varlikAdi(secili),kr:f}))}"><span class="sil-kapi-ic"><b class="tuslu" style="--n:${Siluet.en(\u00E7("Al"))}">${esc(\u00E7("Al"))}${Tuslar.html("eylem")}</b><spa\
n class="sil-fiyat"${f.length>6?" data-uzun":""}>${silPara(!0)}${esc(f)}</span></span></button>`}const silYaz=()=>Siluet.odakKoru(kap,silParcalar);function silParcalar(){const o=silIlan(),d=$(".sil-du\
kkan",kap);if(!d)return;silAdet=Math.max(1,Math.min(Number(o?.qty_remaining)||1,silAdet)),$("#sil-vitrin-yer",d).innerHTML=silVitrin();const g=$("#sil-adet",d);g&&document.activeElement!==g&&(g.value=
String(silAdet)),$("[data-adet='-1']",d).disabled=!o||silAdet<=1,$("[data-adet='1']",d).disabled=!o||silAdet>=Number(o.qty_remaining),$("#sil-teslim",d).innerHTML=silTeslimHtml(o),$("#sil-kapi-yer",d).
innerHTML=silKapiHtml(o),$("#sil-ilan-say",d).textContent=\u00E7("{n} ilan",{n:sayi(ilanlar.length)}),silBagla(d)}function silTeklifIste(ms=200){clearTimeout(silTeklifSaat);const no=++silTeklifNo,o=silIlan();
if(!o){silTeklif=null;return}silTeklifSaat=setTimeout(async()=>{const n=silAdet,t=await Sunucu.cagir("market_quote",{p_order_id:o.order_id,p_qty:n}).catch(()=>null);no!==silTeklifNo||!t||(silTeklif={...t,
qty:n,order:o.order_id},!t.delivery?.local&&(!silTeslim||silTeslim==="ship"&&!t.delivery?.modes?.includes("ship"))&&(silTeslim=t.delivery?.modes?.includes("ship")?"ship":"warehouse"),silYaz())},ms)}function silAdetYaz(n){
silAdet=n,silYaz(),silTeklifIste()}async function silAl(){const o=silIlan();if(!o||silAliyor)return;const n=silAdet,urun=secili,yazan=Number(silToplam(o)),eldeki=silTeklifi(o),secim=silTeslim;silAliyor=
!0,silYaz();try{const t=eldeki??{...await Sunucu.cagir("market_quote",{p_order_id:o.order_id,p_qty:n}),qty:n,order:o.order_id},mod=t.delivery?.local?null:secim??(t.delivery?.modes?.includes("ship")?"s\
hip":"warehouse"),beklenen=mod==="ship"?t.ship_total:t.total;if(Number(beklenen)!==yazan||mod!==(t.delivery?.local?null:secim)){silTeklif=t,silTeslim=mod,silAliyor=!1,silYaz(),tost(\u00E7("Fiyat de\u011Fi\u015F\
ti; yeniden bak."),"info");return}const r=await Sunucu.yap("market_buy",{p_order_id:o.order_id,p_qty:n,p_expected_total:beklenen,...mod?{p_delivery:mod}:{}});mod==="ship"?tost(\u00E7("{n} {urun} ald\u0131n\
 ({kr} kredi); kargo {dk} dakikada gelir (\u015Eehrim \u2192 Depo).",{n,urun:varlikAdi(urun),kr:kr(beklenen),dk:sayi(r?.shipment?.minutes??0)}),"truck"):mod==="warehouse"?tost(\u00E7("{n} {urun} ald\u0131n\
 ({kr} kredi); {ulke} deposunda (\u015Eehrim \u2192 Depo).",{n,urun:varlikAdi(urun),kr:kr(beklenen),ulke:ulkeAdi(o.country_id??o.tax_country_id)}),"warehouse"):tost(\u00E7("{n} {urun} ald\u0131n ({kr} kred\
i).",{n,urun:varlikAdi(urun),kr:kr(t.total)}),"store"),silAdet=1}catch(e){tost(hataMetni(e),"circle-alert")}silAliyor=!1,silTeklif=null,await tazele()}async function silUrun(a){if(a!==secili){secili=a,
silAdet=1,silTeklif=null,silTeslim=null,ilanlar=[];try{sessionStorage.setItem("civora.pazar",secili)}catch{}silBekler=!0,carsiYaz(),silYaz();try{await ilanTazele()}finally{secili===a&&(silBekler=!1)}!kap.
isConnected||secili!==a||(silYaz(),silTeklifIste(0))}}function silBagla(d){for(const b of $$("[data-urun]",d))b.onclick=()=>silUrun(b.dataset.urun);for(const b of $$("[data-vitrin]",d))b.onclick=()=>{
const l=silMallar(),s=Math.floor(Math.max(0,l.indexOf(secili))/VITRIN)+Number(b.dataset.vitrin);l[s*VITRIN]&&silUrun(l[s*VITRIN])};for(const b of $$("[data-teslim]",d))b.onclick=()=>{silTeslim=b.dataset.
teslim,silYaz()};$("#sil-al",d)?.addEventListener("click",silAl),$("[data-sil-sat]",d)?.addEventListener("click",()=>silKartAc("sat",!0))}function silKartAc(ne,kalsin=!1){silKartYeni=silKart!==ne,silKart=
silKart===ne&&!kalsin?null:ne,silCiz(),$("#sil-kart select, #sil-kart input, #sil-kart button:not([data-kart-kapat]), #sil-kart [data-kart-kapat]",kap)?.focus({preventScroll:!0})}const silCiz=()=>Siluet.
odakKoru(kap,silEkran);function silEkran(){const S=Siluet,oz=new Map(ozetler.map(x=>[x.asset,x])),kayma=$(".sil-kart-govde",kap)?.scrollTop??0,kapali=carsiKapalilari({depoVar:depolar().length>0||(lojistik?.
in_transit??[]).length>0}),v=magazaOz||null,hediye=!!(v?.gift?.product&&!v.gift.taken)||Number(v?.pass?.pending??0)>0,teklif=(sozlesmeler.open??[]).some(k=>k.status==="offered"&&k.role==="contractor"),
renkler=13,en=1096/renkler,KART={sat:{baslik:\u00E7("Mal\u0131n\u0131 sat"),ik:"etiket",govde:()=>satisKarti(oz.get(secili))+ilanlarimOp(!1)+sozlesmeOp()+fislerOp()},ilan:{baslik:varlikAdi(secili),ik:"\
liste",govde:()=>`<section class="op op-ilanlar" id="pazar-ilanlar">${ilanlarOpHtml(oz)}</section>`}};if(kap.innerHTML=`<div class="sayfa sayfa-dar yer-ekran carsi-yer-ekran sil-yer${silIlk?" gir":""}\
" id="carsi-ekran">
        ${S.geriHtml({ad:\u00E7("\xC7ar\u015F\u0131")})}<div id="carsi-yer"></div>
        <div class="sil-taban"><div class="sil-golge" aria-hidden="true"></div>
          ${S.komsuHtml([{id:"sat",ad:\u00E7("Sat"),ik:"etiket",renk:"kir",boy:214,yan:teklif,basili:silKart==="sat"},{id:"butik",ad:\u00E7("Butik"),ik:"tisort",renk:"kum",boy:184,kilit:kapali.butik??
null},{id:"magaza",ad:\u00E7("Ma\u011Faza"),ik:"hediye",renk:"yes",boy:246,yan:hediye},{id:"depo",ad:\u00E7("Depo"),ik:"depo",renk:"lac",boy:196,kilit:kapali.depo??null}],\u00E7("\xC7ar\u015F\u0131daki yerler"))}\

          <section class="sil-dukkan" aria-label="${esc(\u00E7("\xC7ar\u015F\u0131n\u0131n tezg\xE2hlar\u0131"))}">
            <svg class="sil-tente" viewBox="0 0 1096 122" aria-hidden="true">${Array.from({length:renkler},(_,i)=>`<path d="M${(i*en).toFixed(1)} 0H${((i+1)*en).toFixed(1)}V78A${(en/2).toFixed(1)} ${(en/
2).toFixed(1)} 0 0 1 ${(i*en).toFixed(1)} 78Z" fill="${i%2?"#FFFBF2":"#D9573A"}"/>`).join("")}<rect x="-6" y="-14" width="1108" height="22" rx="11" fill="#1E3A6E"/></svg>
            <button type="button" class="sil-ilanlar" data-komsu="ilan">${silIkon("liste")}<span id="sil-ilan-say"></span></button>
            <div id="sil-vitrin-yer"></div>
            <div class="sil-adet" role="group" aria-label="${esc(\u00E7("Miktar"))}"><button type="button" data-adet="-1" aria-label="${esc(\u00E7("Azalt"))}">${silIkon("eksi")}</button>
              <input id="sil-adet" inputmode="numeric" autocomplete="off" aria-label="${esc(\u00E7("Miktar"))}" value="${silAdet}"><button type="button" data-adet="1" aria-label="${esc(\u00E7("Art\u0131r"))}\
">${silIkon("arti")}</button></div>
            <div id="sil-kapi-yer"></div>
            <div class="sil-teslim" id="sil-teslim" role="group" aria-label="${esc(\u00E7("Teslim \u015Fart\u0131"))}"></div>
          </section>
          ${S.sagHtml()}
        </div>
        ${silKart?S.kartHtml({id:silKart,baslik:KART[silKart].baslik,ik:KART[silKart].ik,govde:KART[silKart].govde(),gir:silKartYeni}):""}</div>`,silIlk=!1,silKartYeni=!1,$("#carsi-yer",kap)?.replaceWith(
carsi.el),carsi.odak(-1,1),carsiYaz(),S.yerKur({el:carsi.el,alt:silKart?.365:.47,sag:silKart?.27:0}),yerUstBagla(kap),bagla(),kayma){const g2=$(".sil-kart-govde",kap);g2&&(g2.scrollTop=kayma)}for(const b of $$(
"[data-komsu]",kap))b.onclick=()=>{const n=b.dataset.komsu;n==="sat"||n==="ilan"?silKartAc(n):Siluet.rotaAc({butik:"sehir/butik",magaza:"hayat/magaza",depo:"sehir/depo"}[n])};for(const b of $$("[data-\
adet]",kap))b.onclick=e=>silAdetYaz(silAdet+Number(b.dataset.adet)*(e.shiftKey?10:1));const g=$("#sil-adet",kap);g.oninput=()=>{silAdet=Math.max(1,adetAl(g.value)||1),silYaz(),silTeklifIste()},g.onblur=
()=>{g.value=String(silAdet)},g.onkeydown=e=>{e.key==="Enter"&&(e.preventDefault(),g.blur(),$("#sil-al",kap)?.focus({preventScroll:!0}))},$("[data-kart-kapat]",kap)?.addEventListener("click",()=>{silKart=
null,silCiz()}),silYaz(),silTeklifIste(0)}const silTus=e=>{if(!silde()||silKart||!Siluet.tusSerbest(e)||!kap.isConnected)return;const l=silMallar(),i=l.indexOf(secili),y={ArrowRight:1,ArrowLeft:-1}[e.
key],a={ArrowUp:1,ArrowDown:-1}[e.key];y&&l[i+y]?(e.preventDefault(),silUrun(l[i+y])):a&&(e.preventDefault(),silAdetYaz(silAdet+a))};addEventListener("keydown",silTus);const ciz=()=>silde()?silCiz():carsiCiz();
async function islem(fn,args,mesaj,ik="store"){try{await Sunucu.yap(fn,args),mesaj&&tost(mesaj,ik)}catch(e){tost(hataMetni(e),"circle-alert")}await tazele()}function bagla(){for(const b of $$("[data-u\
run]",kap))b.onclick=async()=>{secili=b.dataset.urun;try{sessionStorage.setItem("civora.pazar",secili)}catch{}for(const x of $$("[data-urun]",kap))x.setAttribute("aria-selected",String(x.dataset.urun===
secili));carsiYaz(),await ilanTazele()};ilanlarBagla();for(const b of $$("[data-carsi-yer]",kap))b.onclick=()=>yerOdakla(b.dataset.carsiYer);for(const b of $$("[data-carsi-git]",kap))b.onclick=()=>Kabuk.
git(b.dataset.carsiGit);for(const b of $$("[data-iptal]",kap))b.onclick=()=>islem("market_cancel_order",{p_order_id:b.dataset.iptal},b.dataset.isletmeden==="1"?\u00E7("\u0130\u015Fletme")+" \xB7 "+\u00E7(
"\u0130lan geri \xE7ekildi; \xFCr\xFCnler depoya d\xF6nd\xFC."):b.dataset.depodan==="1"?\u00E7("\u0130lan geri \xE7ekildi; \xFCr\xFCnler depoya d\xF6nd\xFC."):\u00E7("\u0130lan geri \xE7ekildi; \xFCr\xFCnler \xE7antan\
a d\xF6nd\xFC."));for(const b of $$("[data-fis]",kap))b.onclick=()=>{const f2=fisler[Number(b.dataset.fis)];f2&&fisPenceresi(f2)};sozlesmeBagla();const f=$("#sat-form",kap);if(!f)return;const ks=$("se\
lect[name=kaynak]",f);ks&&(ks.onchange=()=>{kaynak=ks.value;const vs=$("select[name=varlik]",f);vs.innerHTML=urunSecenekleri(kaynak,secili)||`<option value="">${esc(\u00E7("Bu kaynakta sat\u0131lacak mal y\
ok"))}</option>`,$("#sat-kaynak",f).textContent=kaynakNotu(kaynak),onHesap(f)}),f.addEventListener("input",e=>{e.isTrusted&&(satisHatasi=null,satisTaslak&&(satisTaslak=taslakOku(f))),onHesap(f)}),f.addEventListener(
"change",()=>onHesap(f)),onHesapIste(f),f.addEventListener("submit",async e=>{e.preventDefault();const v=new FormData(f),[urun,q]=String(v.get("varlik")??"").split("@"),miktar=adetAl(v.get("miktar")),
fiyat=krediAlt(v.get("fiyat")),yer=$(".form-mesaj",f),dugme=$("button[type=submit]",f),elde=Number(kaynakStoklari(kaynak).find(b=>b.asset===`${urun}@${q}`)?.spendable??0),h=[...urun&&q?[]:[["varlik",\u00E7(
"Sat\u0131lacak \xFCr\xFCn\xFC se\xE7.")]],...miktar>0?urun&&miktar>elde?[["miktar",\u00E7("Elinde {n} tane var.",{n:sayi(elde)})]]:miktar>enCokMiktar()?[["miktar",\u00E7("Bir ilanda en \xE7ok {n} tane s\
at\u0131l\u0131r.",{n:sayi(enCokMiktar())})]]:[]:[["miktar",\u00E7("Miktar 1 ya da daha b\xFCy\xFCk bir tam say\u0131 olmal\u0131.")]],...fiyat>0?fiyat>enCokFiyat()?[["fiyat",\u00E7("Birim fiyat en \xE7o\
k {kr} kredi olabilir.",{kr:kr(enCokFiyat())})]]:[]:[["fiyat",\u00E7("Birim fiyat\u0131 yaz (\xF6r. 1,50).")]]];if(yer.innerHTML="",alanHatalari(f,h)){formSerbest(f);return}dugme&&(dugme.disabled=!0);
try{await Sunucu.yap("market_create_order",{p_product:urun,p_quality:Number(q),p_qty:miktar,p_unit_price:fiyat,...kaynak?{p_warehouse:kaynak}:{}}),tost(\u00E7("\u0130lan\u0131n pazarda."),"store"),secili=
`${urun}@${q}`,satisHatasi=null,satisTaslak=null,await tazele()}catch(err){const bayat=/^INSUFFICIENT_/.test(String(err?.kod??""));satisHatasi={metin:hataMetni(err),bayat},bayat?(satisTaslak=taslakOku(
f),await tazele()):yer.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${esc(satisHatasi.metin)}</span></div>`}finally{dugme&&(dugme.disabled=!1),formSerbest(f)}})}const sozBul=id=>[...sozlesmeler.
open??[],...sozlesmeler.recent??[]].find(k=>k.contract_id===id);function sozlesmeBagla(){$("#ozel-yeni",kap)?.addEventListener("click",yeniSozlesme);for(const b of $$("[data-soz-kabul]",kap))b.onclick=
()=>{const k=sozBul(b.dataset.sozKabul);pencere({ust:\u00E7("\xD6zel sipari\u015F"),baslik:\u00E7("Sipari\u015Fi kabul et"),govde:`<p class="aciklama">${\u00E7("{n} {urun} teslim edeceksin; birimi {kr\
} kredi. Teslim {ulke} i\xE7inde: orada bulunmal\u0131s\u0131n ya da mal oradaki deponda olmal\u0131. S\xFCre kabulden itibaren {gun} g\xFCn.",{n:sayi(k?.qty_total??0),urun:esc(varlikAdi(k?.asset??"")),
kr:kr(k?.unit_price??0),ulke:esc(ulkeAdi(k?.country_id)),gun:sayi(k?.days??0)})}</p>
            <p class="kucuk">${\u00E7("Her teslim pazar sat\u0131\u015F\u0131 gibi vergilenir ({oran} vergi ve hizmet bedeli). B\u0131rak\u0131rsan kalan bedel isteyene d\xF6ner.",{oran:ppmYuzde(k?.tax_rate_ppm??
0)})}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Kabul et"),sinif:"altin",ikon:"check",is:()=>islem("contract_respond",{p_contract:b.dataset.sozKabul,p_accept:!0},\u00E7("Sipari\u015Fi kabul ettin\
; teslim edebilirsin."),"notebook-pen")}]})};for(const b of $$("[data-soz-ret]",kap))b.onclick=()=>islem("contract_respond",{p_contract:b.dataset.sozRet,p_accept:!1},\u00E7("Sipari\u015Fi reddettin."),
"notebook-pen");for(const b of $$("[data-soz-iptal]",kap))b.onclick=()=>{const k=sozBul(b.dataset.sozIptal);if(!k)return;const isteyen=k.role==="requester",bedel=isteyen&&k.status==="accepted"?Math.floor(
Number(k.budget_left_cr)*Number(k.cancel_fee_ppm)/1e6):0,metin=isteyen?k.status==="offered"?\u00E7("Teklifi geri \xE7ekersen ayr\u0131lan bedelin tamam\u0131 ({kr} kredi) kredine d\xF6ner.",{kr:kr(k.budget_left_cr)}):
\u00E7("Kabul edilmi\u015F sipari\u015Fi iptal ediyorsun: iptal bedeli {bedel} kredi \xFCstlenene ge\xE7er (vergisi ve hizmet bedeliyle), kalan {kalan} kredi sana d\xF6ner.",{bedel:kr(bedel),kalan:kr(
Number(k.budget_left_cr)-bedel)}):\u00E7("Sipari\u015Fi b\u0131rak\u0131rsan kalan bedel ({kr} kredi) isteyene d\xF6ner; teslim etti\u011Fin k\u0131sm\u0131n paras\u0131 sende kal\u0131r.",{kr:kr(k.budget_left_cr)});
pencere({ust:\u00E7("\xD6zel sipari\u015F"),baslik:isteyen?k.status==="offered"?\u00E7("Teklifi geri \xE7ek"):\u00E7("Sipari\u015Fi iptal et"):\u00E7("Sipari\u015Fi b\u0131rak"),govde:`<p class="acikl\
ama">${metin}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:isteyen?k.status==="offered"?\u00E7("Geri \xE7ek"):\u00E7("\u0130ptal et"):\u00E7("B\u0131rak"),sinif:"mercan",ikon:"x",is:()=>islem("contract\
_cancel",{p_contract:k.contract_id},\u00E7("S\xF6zle\u015Fme kapand\u0131."),"notebook-pen")}]})};for(const b of $$("[data-soz-teslim]",kap))b.onclick=()=>teslimPenceresi(sozBul(b.dataset.sozTeslim))}
function teslimPenceresi(k){if(!k)return;const kaynaklar=[...lojistik?.country_id===k.country_id?[{deger:"bag",ad:\u00E7("\xC7antam ({n} var)",{n:sayi(Durum.stok(k.asset))})}]:[],...depolar().filter(w=>w.
country_id===k.country_id).map(w=>({deger:"w:"+w.warehouse_id,ad:\u00E7("{ulke} deposu ({n} var)",{ulke:ulkeAdi(w.country_id),n:sayi((w.balances??[]).find(x=>x.asset===k.asset)?.spendable??0)})}))];pencereForm(
{ust:\u00E7("\xD6zel sipari\u015F"),baslik:\u00E7("{urun} teslim et",{urun:varlikAdi(k.asset)}),onayAd:\u00E7("Teslim et"),onayIkon:"package",govde:kaynaklar.length?`<label class="alan"><span>${\u00E7(
"Nereden")}</span><select name="kaynak">${kaynaklar.map(x=>`<option value="${esc(x.deger)}">${esc(x.ad)}</option>`).join("")}</select></label>
          <label class="alan"><span>${\u00E7("Miktar (kalan {n})",{n:sayi(k.qty_left)})}</span><input name="miktar" inputmode="numeric" value="${Number(k.qty_left)}"></label>
          <p class="kucuk">${\u00E7("Her teslim pazar sat\u0131\u015F\u0131 gibi vergilenir: {oran} sat\u0131\u015F vergisi ({ulke}) ve hizmet bedeli d\xFC\u015F\xFCl\xFCr; kalan eline ge\xE7er.",{oran:ppmYuzde(
k.tax_rate_ppm),ulke:esc(ulkeAdi(k.country_id))})}</p>`:`<div class="bilgi-kutusu uyari-kutusu">${ikon("circle-alert")}<span>${\u00E7("Teslim {ulke} i\xE7inde yap\u0131l\u0131r: oraya git ya da mal\u0131 oradaki depona\
 kargoyla g\xF6nder (\u015Eehrim \u2192 Depo).",{ulke:esc(ulkeAdi(k.country_id))})}</span></div>`,is:async v=>{if(!kaynaklar.length)throw new Error(\u00E7("Teslim i\xE7in mal\u0131n s\xF6zle\u015Fmenin \xFClkesinde olma\
l\u0131."));const miktar=adetAl(v.get("miktar"));if(!(miktar>0))throw new Error(\u00E7("Miktar\u0131 denetle."));const kay=String(v.get("kaynak")),r=await Sunucu.yap("contract_deliver",{p_contract:k.contract_id,
p_qty:miktar,p_source:kay==="bag"?{kind:"bag"}:{kind:"warehouse",id:kay.slice(2)}});tost(\u00E7("{n} {urun} teslim ettin; eline {kr} kredi ge\xE7ti.",{n:sayi(miktar),urun:varlikAdi(k.asset),kr:kr(r?.seller_net??
0)}),"package"),await tazele()}})}function yeniSozlesme(){const r=sozlesmeler.rules?.contract??{minDays:1,maxDays:14,cancelFeeMaxPpm:2e5,offerExpiryH:72},yerim=lojistik?.country_id??Durum.v.ozet?.character?.
citizenship,p=pencereForm({ust:\u00E7("\xD6zel sipari\u015F"),baslik:\u00E7("Yeni \xF6zel sipari\u015F"),onayAd:\u00E7("Teklif et"),onayIkon:"send",govde:`<label class="alan"><span>${\u00E7("Kime (oyu\
ncunun ad\u0131)")}</span><input name="ad" autocomplete="off" maxlength="40"></label>
          <label class="alan"><span>${\u00E7("\xDCr\xFCn")}</span><select name="urun">${PAZAR_URUNLER.map(a=>`<option value="${a}" ${a===secili?"selected":""}>${esc(varlikAdi(a))}</option>`).join("")}\
</select></label>
          <div class="izgara" style="grid-template-columns:1fr 1fr;gap:12px">
            <label class="alan"><span>${\u00E7("Miktar")}</span><input name="miktar" inputmode="numeric" value="10"></label>
            <label class="alan"><span>${\u00E7("Birim fiyat (kredi)")}</span><input name="fiyat" inputmode="decimal" value="1"></label>
            <label class="alan"><span>${\u00E7("Teslim s\xFCresi (g\xFCn)")}</span><input name="gun" type="number" inputmode="numeric" min="${r.minDays}" max="${r.maxDays}" value="${Math.min(r.maxDays,
3)}"></label>
            <label class="alan"><span>${\u00E7("\u0130ptal bedeli (%)")}</span><input name="iptal" inputmode="decimal" value="10"></label>
          </div>
          <p class="kucuk" id="soz-butce"></p>
          <p class="kucuk">${\u00E7("Teslim yeri bulundu\u011Fun \xFClke ({ulke}); vergi o \xFClkenin bug\xFCnk\xFC oran\u0131yla kilitlenir. \xDCstlenen {saat} saat i\xE7inde yan\u0131tlar; kabulden \xF6nce geri \xE7ekersen bedel tamamen \
d\xF6ner. \u0130ptal bedeli en \xE7ok {oran}.",{ulke:esc(ulkeAdi(yerim)),saat:sayi(r.offerExpiryH),oran:ppmYuzde(r.cancelFeeMaxPpm)})}</p>`,is:async v=>{const ad=String(v.get("ad")??"").trim(),[urun,q]=String(
v.get("urun")).split("@"),miktar=adetAl(v.get("miktar")),fiyat=krediAlt(v.get("fiyat")),gun=adetAl(v.get("gun")),iptal=yuzdePpm(v.get("iptal"));if(!ad)throw new Error(\u00E7("Oyuncunun ad\u0131n\u0131 yaz."));
if(!(miktar>0)||!(fiyat>0)||!(gun>0)||!(iptal>=0))throw new Error(\u00E7("Miktar, fiyat, s\xFCre ve iptal bedelini denetle."));await Sunucu.yap("contract_offer",{p_contractor_name:ad,p_product:urun,p_quality:Number(
q),p_qty:miktar,p_unit_price:fiyat,p_days:gun,p_cancel_fee_ppm:iptal}),tost(\u00E7("\xD6zel sipari\u015F g\xF6nderildi; bedel kredinden ayr\u0131ld\u0131."),"send"),await tazele()}}),butce=()=>{const d=new FormData(
p.form),m=adetAl(d.get("miktar")),f=krediAlt(d.get("fiyat")),el=$("#soz-butce",p.form);el&&(el.textContent=m>0&&f>0?\u00E7("Ayr\u0131lacak bedel: {kr} kredi ({n} \xD7 {f} kredi).",{kr:kr(m*f),n:sayi(m),
f:kr(f)}):\u00E7("Miktar ve fiyat\u0131 yaz."))};p.form.addEventListener("input",butce),butce()}function alPenceresi(o,{miktar:ilkMiktar=1,anlasma=null}={}){if(!o)return;let miktar=Math.max(1,Math.min(
Number(o.qty_remaining)||1,ilkMiktar)),teslim=null,sonTeklif=null;const ulke=o.country_id??o.tax_country_id;pencere({ust:\u00E7("Sat\u0131n al"),baslik:`${varlikAdi(o.asset)} \xB7 ${\u00E7("{kr} kredi",
{kr:kr(o.unit_price)})}`,govde:`<p class="aciklama">${\u00E7("{yer} pazar\u0131ndan ({ulke}). \u0130landa {n} adet var.",{yer:esc(bolgeAdi(o.region_id)),ulke:esc(ulkeAdi(ulke)),n:Number(o.qty_remaining)})}\
</p>
          <label class="alan" style="margin-top:12px"><span>${\u00E7("Miktar")}</span><input id="al-miktar" inputmode="numeric" value="${miktar}"${anlasma?" disabled":""}></label>
          ${anlasma?`<p class="pazarlik-anlasma" data-pazarlik-anlasma>${ikon("handshake")}<span>${esc(\u00E7("Pazarl\u0131k: {oran} indirim (\u2212{kr} kredi). \u0130ndirimi \xE7ar\u015F\u0131 kar\u015F\u0131lar; sat\u0131c\u0131n\u0131n eline ge\xE7en de\
\u011Fi\u015Fmez. Be\u015F dakika i\xE7inde sat\u0131n al.",{oran:Pazarlik.yuzde(anlasma.ppm),kr:kr(anlasma.indirim)}))}</span></p>`:""}
          <div id="al-teslim" style="margin-top:12px">${o.local?`<p class="kucuk">${ikon("check")} ${\u00E7("\u0130lan bulundu\u011Fun \xFClkede: mal hemen \xE7antana girer.")}</p>`:`<p class="kucuk">${\u00E7(
"Teslim \u015Fart\u0131 okunuyor\u2026")}</p>`}</div>
          <p class="kucuk" id="al-toplam" style="margin-top:8px">${\u00E7("Toplam: {kr} kredi",{kr:kr(o.unit_price)})}</p>
          <p class="kucuk" id="al-indirim" style="margin-top:4px" hidden></p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},...anlasma?[]:[{ad:\u00E7("Pazarl\u0131k et"),ikon:"hand-coins",is:()=>pazarlikEt()}],
{ad:anlasma?\u00E7("\u0130ndirimle sat\u0131n al"):\u00E7("Sat\u0131n al"),sinif:"altin",bekleAd:\u00E7("Sat\u0131n al\u0131n\u0131yor\u2026"),is:async()=>{try{await al()}catch(e){throw tazele(),e}}}]});
async function pazarlikEt(){const t=sonTeklif?.qty===miktar?sonTeklif:await Sunucu.cagir("market_quote",{p_order_id:o.order_id,p_qty:miktar}).catch(()=>null),toplam=Number(t?.total??miktar*o.unit_price),
q=(Durum.v.kurallar??await Durum.kurallar().catch(()=>null))?.data?.minigame?.pazarlik;if(q&&toplam<Number(q.minTotalCr)){tost(\u00E7("Bu kadar k\xFC\xE7\xFCk al\u0131mda pazarl\u0131k olmaz: en az {kr} kredilik al\u0131mda.",
{kr:kr(q.minTotalCr)}),"hand-coins"),alPenceresi(o,{miktar});return}const d=await Pazarlik.ac({order:o.order_id,qty:miktar,toplam,ucret:Number(t?.fee??0),urun:varlikAdi(o.asset)});alPenceresi(o,{miktar,
anlasma:d})}async function al(){try{await alis()}catch(e){throw tazele(),e}}async function alis(){const t=await Sunucu.cagir("market_quote",{p_order_id:o.order_id,p_qty:miktar}),mod=t.delivery?.local?
null:teslim??(t.delivery?.modes?.includes("ship")?"ship":"warehouse"),beklenen=mod==="ship"?t.ship_total:t.total,r=anlasma?await Sunucu.yap("market_buy_bargain",{p_order_id:o.order_id,p_qty:miktar,p_expected_total:beklenen,
p_bargain:anlasma.jeton,...mod?{p_delivery:mod}:{}}):await Sunucu.yap("market_buy",{p_order_id:o.order_id,p_qty:miktar,p_expected_total:beklenen,...mod?{p_delivery:mod}:{}}),ne={n:miktar,urun:varlikAdi(
o.asset)},geri=Number(r?.bargain?.amount_cr??0),soz=mod==="ship"?\u00E7("{n} {urun} ald\u0131n ({kr} kredi); kargo {dk} dakikada gelir (\u015Eehrim \u2192 Depo).",{...ne,kr:kr(beklenen),dk:sayi(r?.shipment?.
minutes??0)}):mod==="warehouse"?\u00E7("{n} {urun} ald\u0131n ({kr} kredi); {ulke} deposunda (\u015Eehrim \u2192 Depo).",{...ne,kr:kr(beklenen),ulke:ulkeAdi(ulke)}):\u00E7("{n} {urun} ald\u0131n ({kr} kred\
i).",{...ne,kr:kr(t.total)});tost(geri>0?`${soz} ${\u00E7("Pazarl\u0131kla {kr} kredi geri geldi.",{kr:kr(geri)})}`:soz,mod==="ship"?"truck":mod==="warehouse"?"warehouse":"store"),tazele()}const toplamYaz=t=>{
const top=document.getElementById("al-toplam");if(!top)return;const mal=t?Number(t.total):miktar*o.unit_price,navlun=teslim==="ship"?Number(sonTeklif?.delivery?.ship?.fee_cr??0):0;top.textContent=navlun>
0?\u00E7("Toplam: {kr} kredi (mal {mal} + navlun {navlun})",{kr:kr(mal+navlun),mal:kr(mal),navlun:kr(navlun)}):\u00E7("Toplam: {kr} kredi",{kr:kr(mal)}),anlasma&&(top.textContent+=" \xB7 "+\u00E7("paz\
arl\u0131kla {kr} kredi",{kr:kr(mal+navlun-Number(anlasma.indirim))}))},teslimYaz=t=>{const yer=document.getElementById("al-teslim"),dl=t?.delivery;if(!yer||!dl||dl.local)return;const gemi=dl.modes?.includes(
"ship");(!teslim||teslim==="ship"&&!gemi)&&(teslim=gemi?"ship":"warehouse");const s=dl.ship??{};yer.innerHTML=`<p class="ust-yazi" style="margin:0 0 6px">${\u00E7("Teslim \u015Fart\u0131")}</p><div cl\
ass="radyo-liste">
          <label class="radyo"><input type="radio" name="teslim" value="ship" ${teslim==="ship"?"checked":""} ${gemi?"":"disabled"}>
            <span><b>${ikon("truck")} ${\u00E7("Bana g\xF6nder")}</b><span class="kucuk">${gemi?\u00E7("Kargoyla {dk} dakikada bulundu\u011Fun yere ({yer}) gelir; navlun {kr} kredi.",{dk:sayi(s.minutes??
0),yer:esc(bolgeAdi(Durum.v.ozet?.character?.location)),kr:kr(s.fee_cr??0)})+(s.trade_discount?" "+\u00E7("Ticaret anla\u015Fmas\u0131yla navlun yar\u0131."):"")+((s.lines??[]).length?" "+\u00E7("Yol \
ortak hattan ge\xE7iyor."):""):s.at_war?\u00E7("\u0130ki \xFClke sava\u015Fta: kargo \xE7\u0131kmaz. Mal yaln\u0131z depoda tutulur."):\u00E7("Bu iki yer aras\u0131nda yol yok.")}</span></span></label\
>
          <label class="radyo"><input type="radio" name="teslim" value="warehouse" ${teslim==="warehouse"?"checked":""}>
            <span><b>${ikon("warehouse")} ${\u00E7("Depoda tut")}</b><span class="kucuk">${\u00E7("Navlunsuz. Mal {ulke} deposunda kal\u0131r; oradan sonra g\xF6nderebilir, satabilir ya da teslim edebilirsin.",
{ulke:esc(ulkeAdi(dl.country_id))})}</span></span></label></div>`;for(const r of $$("input[name=teslim]",yer))r.onchange=()=>{teslim=r.value,toplamYaz(sonTeklif)}};let teklifSaat=null,teklifNo=0;const teklifYaz=async()=>{
const no=++teklifNo,t=await Sunucu.cagir("market_quote",{p_order_id:o.order_id,p_qty:miktar}).catch(()=>null);if(no!==teklifNo||!t)return;sonTeklif=t,teslimYaz(t),toplamYaz(t);const ind=document.getElementById(
"al-indirim");ind&&(ind.hidden=!(Number(t.tax_discount)>0),ind.textContent=Number(t.tax_discount)>0?Number(t.tax_discount_ppm)>=1e6?\u00E7("G\xFCmr\xFCk birli\u011Fi: sat\u0131\u015F vergisi yok (\u2212{kr} kredi).",
{kr:kr(t.tax_discount)}):\u00E7("Ticaret anla\u015Fmas\u0131: sat\u0131\u015F vergisinin {oran} kadar\u0131n\u0131 \xF6demezsin (\u2212{kr} kredi).",{oran:ppmYuzde(t.tax_discount_ppm),kr:kr(t.tax_discount)}):
"")};teklifYaz();const g=document.getElementById("al-miktar");g?.addEventListener("input",()=>{miktar=Math.max(1,Math.min(o.qty_remaining,adetAl(g.value)||1)),toplamYaz(null),clearTimeout(teklifSaat),
teklifSaat=setTimeout(teklifYaz,250)})}async function tazele(){try{await yukle(),ciz()}catch(e){tost(hataMetni(e),"circle-alert")}}if(await yukle(),silde()&&!ilanlar.length){const a=silMallar().find(x=>ozetler.
some(o=>o.asset===x&&Number(o.qty)>0));let secildi=null;try{secildi=sessionStorage.getItem("civora.pazar")}catch{}a&&!secildi&&(secili=a,ilanlar=await ilanOku(a).catch(()=>[]))}ciz();const b1=Durum.dinle(
"olay",({olay})=>{/^(market\.|contract\.|shipment\.)/.test(olay)&&tazele()}),b2=Durum.dinle("bayat",()=>tazele()),b3=Durum.dinle("olay",async({olay})=>{const butik=/^(boutique\.|hobby\.completed|garment\.gift)/.
test(olay),magaza=/^(store\.|medal\.)/.test(olay);!butik&&!magaza||(await ozetYukle({butik,magaza}),ciz())}),nabizZaman=setInterval(async()=>{if(document.visibilityState!=="visible")return;const[oz,nb,
sh]=await Promise.all([Sunucu.cagir("market_overview").catch(()=>null),Sunucu.cagir("market_pulse").catch(()=>null),Sunucu.cagir("city_pulse").catch(()=>null)]);oz&&(ozetler=oz),nb&&(nabiz=nb),sh&&(sehir=
sh),carsiYaz()},6e4);return()=>{b1(),b2(),b3(),clearInterval(nabizZaman),removeEventListener("resize",boyutDinle),removeEventListener("keydown",silTus),clearTimeout(silTeklifSaat),typeof Siluet=="obje\
ct"&&Siluet.yerBirak(),carsi.kapat()}}}),Parcalar.tamam("ek_26_pazar","2026-12-28-6162b8d2-c901dabc");
