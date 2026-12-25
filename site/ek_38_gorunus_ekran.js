// Civora istemcisi 2026-12-25-4adcb9c2-62d8f064 (ek_38_gorunus_ekran.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("hayat/gorunum",{async ac(kap){const evden=GiyinmeKosesi.evden;GiyinmeKosesi.evden=!1;const denenecek=MagazaGiris.dene;MagazaGiris.dene=null;let v=null,secim=null,kapandi=!1,gonderiliyor=!1,
kapak=null,bekliyor=!1,rutbeSayisi=12,sekme=evden?"dolap":"karakter";const SEKMELER=[["karakter","user-round",\u00E7("Karakter")],["yuz","face-slightly-smiling",\u00E7("Y\xFCz")],["sac","scissors",\u00E7(
"Sa\xE7")],["kiyafet","shirt",\u00E7("K\u0131yafet")],["dolap","package",\u00E7("Dolap")],["profil","id-card",\u00E7("Profil")]];let ilkYuk=!0,magaza=null,gardirop=null;async function yukle(){const[l,
kurallar,m,w]=await Promise.all([Sunucu.cagir("my_look"),Durum.kurallar(),Sunucu.cagir("store_view").catch(()=>null),Sunucu.cagir("wardrobe").catch(()=>null)]);v=l,magaza=m,KarakterHaklari.yaz(m),gardirop=
w,rutbeSayisi=kurallar?.data?.combat?.war2?.ranks?.length??12,secim=gorunusYeni(gorunusTaslak?.kimlik===v.character_id?{...gorunusTaslak.look}:{...kayitli()}),giysiEsle(),denenecek&&ilkYuk&&(secim=tipGorunusu(
secim,denenecek)??secim),ilkYuk=!1}function giysiEsle(){for(const alan of["giysi","takilar"]){const gy=v?.look?.[alan];if(gy)secim={...secim,[alan]:gy};else if(secim&&alan in secim){const{[alan]:_x,...kalan}=secim;
secim=kalan}gorunusTaslak?.look&&(gy?gorunusTaslak.look[alan]=gy:delete gorunusTaslak.look[alan])}}const kayitli=()=>gorunusYeni(v.look??varsayilanGorunus(v.name)),ALANLAR=["ten","sacRenk","sac","saka\
l","yuz","beden","kiyafet","renk","zemin"],yuvalar=g=>Object.fromEntries(Object.entries(g?.urunler??{}).filter(([,x])=>typeof x=="string").sort()),degisti=()=>ALANLAR.some(k=>secim[k]!==kayitli()[k])||
JSON.stringify(yuvalar(secim))!==JSON.stringify(yuvalar(kayitli()))||(secim.forma?.k??null)!==(kayitli().forma?.k??null)||(secim.hayran?.k??null)!==(kayitli().hayran?.k??null),sahipler=yuva=>(magaza?.
products??[]).filter(p=>p.owned&&p.kind===MAGAZA_YUVALAR[yuva]),ek=()=>({ulke:v.country_id,rutbe:v.rank});kap.innerHTML=`<div class="sayfa yer-ekran gorunum-yer-ekran" id="gorunum-ekran" data-gor-sekm\
e="${sekme}">
      ${typeof yerUstHtml=="function"?yerUstHtml({ust:evden?\u00E7("Dolab\u0131n"):\u00E7("Hayat\u0131m"),ad:\u00E7("Giyinme k\xF6\u015Fesi"),kapi:evden?"ev":""}):""}
      <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("Hayat\u0131m")}</p><h1 class="b1">${\u00E7("G\xF6r\xFCn\xFCm")}</h1>
        <p class="aciklama">${\u00E7("Fig\xFCr\xFCn ve profil resmin. G\xF6r\xFCn\xFCm s\xFCst\xFCr: sava\u015F g\xFCc\xFC ya da oy vermez.")}</p></div></div>
      <div class="gorunus-izgara">
        <section class="kart gorunus-figur-kart">
          <div class="sahne3b figur-sahne" id="figur-sahne" data-mod="3b">${SahneKapak.html("figur",\u00E7("Fig\xFCr haz\u0131rlan\u0131yor\u2026"))}</div>
          <div class="satir figur-alt"><span class="kucuk" id="figur-ipucu"></span></div>
          <div class="figur-eylemler" id="figur-eylemler" hidden>
            <button type="button" class="figur-eylem-ac" id="figur-eylem-ac" aria-expanded="false">${ikon("person-standing")}<span>${\u00E7("Hareketler")}</span>${ikon("chevron-down")}</button>
            <p class="ust-yazi">${\u00E7("Hareketler")}</p>
            <div class="secim-sec" role="group" aria-label="${\u00E7("Hareketler")}">${Object.values(KARAKTER_HAREKET).map(x=>`<button type="button" class="secim-cip" data-eylem="${x.eylem}" data-kara\
ktere-ozel hidden aria-pressed="false">${ikon(x.ik)}${esc(x.ad)}</button>`).join("")}${FIGUR_EYLEMLERI.map(x=>`<button type="button" class="secim-cip" data-eylem="${x.id}" aria-pressed="false">${ikon(
x.ik)}${esc(x.ad)}</button>`).join("")}</div>
          </div>
          <button type="button" class="dugme altin kucuk-d figur-ozel" id="figur-ozel" hidden></button>
        </section>
        <section class="kart gorunus-secenekler" id="gorunus-secenekler"></section>
      </div>
      <section class="kart" id="gorunus-onizleme" style="margin-top:20px"></section>
      <section class="kart" id="gorunus-gardirop" style="margin-top:20px" hidden></section>
    </div>`;const sahneEl=$("#figur-sahne",kap);$("#yer-don",kap)?.addEventListener("click",()=>{evden?Kabuk.git("sehir/ev"):typeof OyunModu=="object"?OyunModu.don():Kabuk.git("meydan/meydan")});function sekmeAc(ad){
if(SEKMELER.some(([x])=>x===ad)){sekme=ad,$("#gorunum-ekran",kap).dataset.gorSekme=ad;for(const b of $$("[data-gor-sekme-ac]",kap))b.setAttribute("aria-selected",String(b.dataset.gorSekmeAc===ad));for(const b of $$(
"[data-gor-bolum]",kap))b.hidden=b.dataset.gorBolum!==ad;$("#gorunus-secenekler",kap)?.scrollIntoView({block:"start"})}}function seceneklerCiz(){const K=gorunusKurali(),uniforma=secim.kiyafet==="unifo\
rma",eksik=karakterEksigi(secim),renkler=(alan,dizi,ad,kapali=!1)=>`<div class="gorunus-grup"><p class="ust-yazi">${esc(ad)}</p>
        <div class="renk-sec" role="group" aria-label="${esc(ad)}">${dizi.map((r,i)=>`<button type="button" class="renk-kutu" data-gorunus="${alan}" data-deger="${i}"
          style="--renk:${r}" aria-label="${esc(ad)} ${i+1}" aria-pressed="${secim[alan]===i}" ${kapali?"disabled":""}></button>`).join("")}</div></div>`,cipler=(alan,liste,ad)=>`<div class="gorunus-g\
rup"><p class="ust-yazi">${esc(ad)}</p>
        <div class="secim-sec" role="group" aria-label="${esc(ad)}">${liste.map(x=>{const kilit=x.uniform&&!v.uniform_allowed;return`<button type="button" class="secim-cip" data-gorunus="${alan}" data\
-deger="${esc(x.id)}" aria-pressed="${secim[alan]===x.id}" ${kilit?"disabled":""}>
            ${kilit?ikon("lock"):""}${esc(\u00E7v(x.name))}</button>`}).join("")}</div></div>`,bolum=(ad,ic)=>`<div class="gor-bolum" data-gor-bolum="${ad}" role="tabpanel" id="gor-bolum-${ad}" aria-l\
abelledby="gor-sekme-${ad}"${sekme===ad?"":" hidden"}>${ic}</div>`,yeni=yeniYuzler().length>0,eski=$(".gor-sekmeler",kap),kayma=eski?.scrollLeft??0;$("#gorunus-secenekler",kap).innerHTML=`
        <div class="kart-bas gor-bas"><div><p class="ust-yazi">${\u00E7("Se\xE7enekler")}</p><h2 class="b2">${\u00E7("Kendini tasarla")}</h2></div></div>
        <div class="gor-sekmeler" role="tablist" aria-label="${\u00E7("Se\xE7enekler")}">${SEKMELER.map(([ad,ik,yazi])=>`<button type="button" class="gor-sekme" role="tab" id="gor-sekme-${ad}" data-go\
r-sekme-ac="${ad}"
          aria-controls="gor-bolum-${ad}" aria-selected="${sekme===ad}">${ikon(ik)}<span>${esc(yazi)}</span></button>`).join("")}</div>
        ${bolum("karakter",`<button type="button" class="dugme sade kucuk-d gor-rastgele" id="gorunus-rastgele">${ikon("sparkles")}${\u00E7("Rastgele")}</button>
          ${karakterSecimHtml(secim,"gorunus","karakter")}
          ${cipler("beden",K.bodies??GORUNUS_VARSAYILAN_KURAL.bodies,\u00E7("Beden"))}`)}
        ${bolum("yuz",`${karakterSecimHtml(secim,"gorunus","yuz")}
          ${yeni?"":cipler("yuz",K.faces,\u00E7("Y\xFCz"))}
          ${renkler("ten",K.skin,\u00E7("Ten"))}
          ${yeni&&gorunusYuzu(secim).kadin?"":cipler("sakal",K.beards,\u00E7("Sakal"))}`)}
        ${bolum("sac",`${cipler("sac",gorunusAcik(K.hairStyles,secim.sac),\u00E7("Sa\xE7"))}
          ${renkler("sacRenk",K.hairColor,\u00E7("Sa\xE7 rengi"))}`)}
        ${bolum("kiyafet",`${cipler("kiyafet",gorunusAcik(K.outfits,secim.kiyafet),\u00E7("K\u0131yafet"))}
        ${secim.giysi&&giysiCizimi(secim.giysi)?`<div class="bilgi-kutusu" id="gorunus-giysi-not">${ikon("shirt")}<span>${esc(\u00E7("\u015Eu an {model} giyiyorsun; k\u0131yafet ve rengi giysiyi \xE7\u0131kar\u0131nca g\xF6r\xFCn\
\xFCr.",{model:giysiModelAdi(secim.giysi.model)}))}</span><button type="button" class="dugme sade kucuk-d" data-giysi-cikar>${\u00E7("\xC7\u0131kar")}</button></div>`:""}
        ${renkler("renk",K.outfitColors,\u00E7("K\u0131yafet rengi"),uniforma||kiyafetSabit(secim.kiyafet))}
        ${kiyafetSabit(secim.kiyafet)?`<p class="kucuk">${\u00E7("Bu k\u0131yafet kendi rengindedir.")}</p>`:""}
        ${(()=>{const kitler=Durum.v.ozet?.kits??[];return kitler.length?`<div class="gorunus-grup" id="gorunus-forma"><p class="ust-yazi">${\u00E7("Kul\xFCp formas\u0131")}</p>
            <div class="secim-sec" role="group" aria-label="${esc(\u00E7("Kul\xFCp formas\u0131"))}">
              <button type="button" class="secim-cip" data-gorunus-forma="" aria-pressed="${!secim.forma}">${\u00E7("Formas\u0131z")}</button>
              ${kitler.map(k=>`<button type="button" class="secim-cip" data-gorunus-forma="${esc(k.club_id)}" aria-pressed="${secim.forma?.k===k.club_id}"><span class="futbol-renk" style="--forma:${kulupRengi(
k.color1)}"></span>${esc(k.name)}</button>`).join("")}
            </div><p class="kucuk">${\u00E7("Forma k\u0131yafetin ve giysinin yerine her sahnede g\xF6r\xFCn\xFCr; kadrodaysan s\u0131rt\u0131nda forma numaran.")}</p></div>`:""})()}
        ${(()=>{const l=Durum.v.ozet?.creator?.shirts??[];return l.length?`<div class="gorunus-grup" id="gorunus-hayran"><p class="ust-yazi">${\u00E7("Yay\u0131nc\u0131n\u0131n kaza\u011F\u0131")}</p>\

            <div class="secim-sec" role="group" aria-label="${esc(\u00E7("Yay\u0131nc\u0131n\u0131n kaza\u011F\u0131"))}">
              <button type="button" class="secim-cip" data-gorunus-hayran="" aria-pressed="${!secim.hayran}">${\u00E7("Kazaks\u0131z")}</button>
              ${l.map(t=>`<button type="button" class="secim-cip" data-gorunus-hayran="${esc(t.code)}" aria-pressed="${secim.hayran?.k===t.code}"><span class="futbol-renk" style="--forma:${hayranRenkleri()[t.
c1]??"#1F3A93"}"></span>${esc(t.code)}</button>`).join("")}
            </div><p class="kucuk">${\u00E7("Kazak k\u0131yafetin ve giysinin yerine her sahnede g\xF6r\xFCn\xFCr; g\xF6\u011Fs\xFCnde ve s\u0131rt\u0131nda kod yazar.")}</p></div>`:""})()}
        <p class="kucuk gorunus-not">${v.uniform_allowed?`${ikon("shield")}${\u00E7("R\xFCtben <b>{rutbe}</b>: \xFCniformada omuzlar\u0131nda g\xF6r\xFCn\xFCr; kepin band\u0131 \xFClkenin renginde.",{
rutbe:esc(rutbeAdi(v.rank_name))})}`:`${ikon("lock")}${\u00E7("\xDCniforma i\xE7in \xF6nce temel asker\xEE e\u011Fitimi bitir (\xDClkem \u2192 Cephe'deki tatbikat).")}`}</p>`)}
        ${bolum("profil",renkler("zemin",K.backgrounds,\u00E7("Resmin zemini")))}
        ${bolum("dolap",magaza?`<div class="gorunus-grup gorunus-urunler"><p class="ust-yazi">${\u00E7("Ma\u011Faza \xFCr\xFCnlerin")}</p>
          ${(magaza.products??[]).some(p=>p.owned)?Object.keys(MAGAZA_YUVALAR).map(yuva=>{const liste=sahipler(yuva);if(!liste.length)return"";const not=uniforma&&["sapka","desen","renk"].includes(yuva)?
\u00E7("\xFCniformada g\xF6r\xFCnmez"):yuva==="uniforma"&&!uniforma?\u00E7("\xFCniformadayken g\xF6r\xFCn\xFCr"):yuva==="silah"?\u00E7("silah ask\u0131nda ve poligonda"):yuva==="vurus"?\u00E7("arenada\
 kendi vuru\u015Funda"):yuva==="sevinc"?\u00E7("gol at\u0131nca ma\xE7ta"):"";return`<div class="gorunus-yuva"><span class="kucuk">${esc(MAGAZA_YUVA_AD[yuva])}${not?` \xB7 ${not}`:""}</span>
              <div class="secim-sec" role="group" aria-label="${esc(MAGAZA_YUVA_AD[yuva])}">
                <button type="button" class="secim-cip" data-gorunus-yuva="${yuva}" data-deger="" aria-pressed="${!secim.urunler?.[yuva]}">${\u00E7("Yok")}</button>
                ${liste.map(p=>`<button type="button" class="secim-cip" data-gorunus-yuva="${yuva}" data-deger="${esc(p.id)}" aria-pressed="${secim.urunler?.[yuva]===p.id}">${esc(\u00E7v(p.name))}</bu\
tton>`).join("")}
              </div></div>`}).join(""):`<p class="kucuk">${\u00E7("Hen\xFCz \xFCr\xFCn\xFCn yok.")}</p>`}
          <p class="kucuk"><a href="#hayat/magaza">${\u00E7("Ma\u011Faza: hediye, \u015Feref puan\u0131 ve sezon kart\u0131 \xF6d\xFClleri")}</a></p></div>`:"")}
        <div class="satir gorunus-dugmeler${degisti()||!v.look?"":" kayitli"}">
          <span class="kucuk" id="gorunus-durum">${eksik?\u00E7("Deniyorsun: kaydetmek i\xE7in karakteri almal\u0131s\u0131n."):degisti()?\u00E7("Kaydedilmemi\u015F de\u011Fi\u015Fiklik var."):v.look?
\u00E7("Kay\u0131tl\u0131 g\xF6r\xFCn\xFCm\xFCn."):\u00E7("Hen\xFCz kaydetmedin: ad\u0131ndan t\xFCretilen g\xF6r\xFCn\xFCm.")}</span>
          <button type="button" class="dugme sade kucuk-d" id="gorunus-vazgec" ${degisti()?"":"disabled"}>${\u00E7("Vazge\xE7")}</button>
          ${eksik?`<button type="button" class="dugme altin kucuk-d" id="gorunus-karakter-al">${ikon("store")}${\u00E7("Ma\u011Fazada g\xF6r")}</button>`:`<button type="button" class="dugme altin kucu\
k-d" id="gorunus-kaydet" ${(degisti()||!v.look)&&!gonderiliyor?"":"disabled"}>${ikon("check")}${\u00E7("Kaydet")}</button>`}
        </div>`;const serit=$(".gor-sekmeler",kap);serit&&kayma&&(serit.scrollLeft=kayma);for(const b of $$("[data-gor-sekme-ac]",kap))b.onclick=()=>sekmeAc(b.dataset.gorSekmeAc);for(const b of $$("[d\
ata-gorunus]",kap))b.onclick=()=>{const alan=b.dataset.gorunus;secim={...secim,[alan]:["ten","sacRenk","renk","zemin"].includes(alan)?Number(b.dataset.deger):b.dataset.deger},degistir()};karakterSecimBagla(
kap,()=>secim,(g,tur)=>{secim=g,degistir(),tur==="tip"&&figur3bOrnek?.elSalla(),tur==="tip"&&karakterEksigi(g)&&tost(\u00E7("Deniyorsun: kaydetmek i\xE7in karakteri almal\u0131s\u0131n."),"eye")});for(const b of $$(
"[data-gorunus-forma]",kap))b.onclick=()=>{const k=(Durum.v.ozet?.kits??[]).find(x=>x.club_id===b.dataset.gorunusForma),benim=Durum.v.ozet?.club;if(k){const{hayran,...g}=secim;secim={...g,forma:{k:k.club_id,
c1:Number(k.color1),c2:Number(k.color2),n:benim?.id===k.club_id?benim.number??null:null}}}else{const{forma,...kalan}=secim;secim=kalan}degistir()};for(const b of $$("[data-gorunus-hayran]",kap))b.onclick=
()=>{const t=(Durum.v.ozet?.creator?.shirts??[]).find(x=>x.code===b.dataset.gorunusHayran),{hayran,...g}=secim;if(t){const{forma,...kalan}=g;secim={...kalan,hayran:{k:t.code,c1:Number(t.c1),c2:Number(
t.c2)}}}else secim=g;degistir()};for(const b of $$("[data-gorunus-yuva]",kap))b.onclick=()=>{const u={...secim.urunler??{}};b.dataset.deger?u[b.dataset.gorunusYuva]=b.dataset.deger:delete u[b.dataset.
gorunusYuva],secim={...secim,urunler:u},degistir()};$("#gorunus-rastgele",kap).onclick=()=>{const r=rastgele((Date.now()^Math.floor(Math.random()*1e9))>>>0),i=n=>Math.floor(r()*n),kiyafetler=K.outfits.
filter(x=>(!x.uniform||v.uniform_allowed)&&!x.product),sade=karakterUrunsuz(secim),bedenler=K.bodies??GORUNUS_VARSAYILAN_KURAL.bodies;secim={ten:i(K.skin.length),sacRenk:i(K.hairColor.length),...gorunusRastgele(
r,K),beden:bedenler[i(bedenler.length)].id,kiyafet:kiyafetler[i(kiyafetler.length)].id,renk:i(K.outfitColors.length),zemin:i(K.backgrounds.length),...sade.urunler?{urunler:sade.urunler}:{},...secim.giysi?
{giysi:secim.giysi}:{},...secim.takilar?{takilar:secim.takilar}:{},...secim.forma?{forma:secim.forma}:{},...secim.hayran?{hayran:secim.hayran}:{}},degistir(),figur3bOrnek?.elSalla()},$("#gorunus-vazge\
c",kap).onclick=()=>{secim={...kayitli()},gorunusTaslak=null,degistir()},eksik?$("#gorunus-karakter-al",kap).onclick=()=>{MagazaGiris.hedef=eksik,Kabuk.git("hayat/magaza")}:$("#gorunus-kaydet",kap).onclick=
kaydet,$("[data-giysi-cikar]",kap)?.addEventListener("click",e=>isle(e.currentTarget,()=>giy(null)))}function gardiropCiz(){const el=$("#gorunus-gardirop",kap);if(!el||(el.hidden=!gardirop,!gardirop))
return;const R=gardirop.rule??{},T=R.tailoring??terzilikKurali(),B=R.boutique??butikKurali(),liste=gardirop.garments??[],sinir=Number(T.wardrobeMax??30),ilanSayi=Number(gardirop.listings??0),hediyeKalan=Math.
max(0,Number(T.giftsPerDay??3)-Number(gardirop.gifts_today??0)),kart=x=>{const satista=!!x.listing,giyili=!!x.worn,benim=x.source==="sewn",yuva=x.slot??giysiYuvasi(x.model),kimden=benim?\u00E7("Sen di\
ktin"):x.source==="gift"?x.maker_name&&x.gift_from_name?\u00E7("{ad} dikti \xB7 {kim} hediye etti",{ad:x.maker_name,kim:x.gift_from_name}):x.maker_name?\u00E7("{ad} dikti \xB7 hediye geldi",{ad:x.maker_name}):
\u00E7("Hediye geldi"):x.maker_name?\u00E7("{ad} dikti \xB7 butikten ald\u0131n",{ad:x.maker_name}):\u00E7("Butikten ald\u0131n"),d=[];return satista||d.push(giyili?`<button type="button" class="dugme\
 ikincil kucuk-d" data-giysi-giy="" data-yuva="${esc(x.worn_slot??"govde")}">${ikon("undo-2")}${\u00E7("\xC7\u0131kar")}</button>`:`<button type="button" class="dugme altin kucuk-d" data-giysi-giy="${esc(
x.garment_id)}">${ikon("shirt")}${\u00E7("Giy")}</button>`),!satista&&!giyili&&!x.busy&&d.push(`<button type="button" class="dugme ikincil kucuk-d" data-giysi-sat="${esc(x.garment_id)}" ${ilanSayi>=Number(
B.listingsMax??6)?"disabled":""}>${ikon("shopping-bag")}${\u00E7("Buti\u011Fe koy")}</button>`),satista&&d.push(`<button type="button" class="dugme ikincil kucuk-d" data-giysi-cek="${esc(x.garment_id)}\
">${ikon("undo-2")}${\u00E7("Sat\u0131\u015Ftan \xE7ek")}</button>`),!satista&&!x.busy&&d.push(`<button type="button" class="dugme ikincil kucuk-d" data-giysi-hediye="${esc(x.garment_id)}" ${hediyeKalan<=
0?"disabled":""}>${ikon("gift")}${\u00E7("Hediye et")}</button>`),!satista&&!giyili&&d.push(`<button type="button" class="dugme sade kucuk-d" data-giysi-at="${esc(x.garment_id)}">${ikon("trash")}${\u00E7(
"At")}</button>`),`<article class="giysi-kart${giyili?" giyili":""}" data-giysi="${esc(x.garment_id)}" data-model="${esc(x.model)}" data-giyili="${giyili?1:0}" data-satista="${satista?1:0}" data-yuva=\
"${esc(yuva??"govde")}" data-kaynak="${esc(x.source)}">
          <span class="giysi-resim">${giysiSvg(x.model,x.color1,x.color2,x.quality,{etiket:giysiModelAdi(x.model),desen:x.pattern})}</span>
          <div class="giysi-bilgi"><b>${esc(giysiModelAdi(x.model))}</b>
            <span class="kucuk">${esc(giysiKumasYazisi(x.color1,x.color2,x.pattern))}</span>
            <span class="kucuk"><span class="giysi-yildiz" aria-hidden="true">${giysiYildiz(x.quality)}</span> ${esc(GIYSI_KALITE_AD[x.quality]??"")}${Number(x.fabric??1)>1?` \xB7 ${esc(GIYSI_KUMAS_AD[x.
fabric]??"")}`:""}</span>
            <span class="kucuk">${esc(kimden)}</span>
            ${yuva?`<span class="cip">${ikon(yuva==="ayak"?"footprints":yuva==="boyun"?"ribbon":"crown")}${esc(GIYSI_YUVA_AD[yuva]??"")}</span>`:""}
            ${giyili?`<span class="cip yesil">${ikon("check")}${esc(GIYSI_YUVA_YER[x.worn_slot??"govde"]??\u00E7("Giyiyorsun"))}</span>`:""}
            ${x.busy?`<span class="cip">${ikon("sparkles")}${\u00E7("Defilede")}</span>`:""}
            ${satista?`<span class="cip altin">${ikon("shopping-bag")}${esc(x.listing.second_hand?\u00E7("\u0130kinci el \xB7 {kr} kredi",{kr:kr(x.listing.price_cr)}):\u00E7("Butikte \xB7 {kr} kredi",
{kr:kr(x.listing.price_cr)}))}</span>`:""}</div>
          <div class="giysi-dugmeler">${d.join("")}</div></article>`},satislar=gardirop.sales??[];el.innerHTML=`<div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Gard\u0131robum")}</p><h2 class\
="b2">${\u00E7("{n} / {m} giysi",{n:sayi(liste.length),m:sayi(sinir)})}</h2></div>
          <span class="oneri-dugmeler"><button type="button" class="dugme sade kucuk-d" data-git="hayat/hobiler">${ikon("scissors")}${\u00E7("Terzilik")}</button>
            <button type="button" class="dugme sade kucuk-d" data-git="sehir/butik">${ikon("shopping-bag")}${\u00E7("Butik")}</button></span></div>
        ${liste.length?`<div class="gardirop-izgara">${liste.map(kart).join("")}</div>`:`<p class="bos">${\u00E7("Gard\u0131robun bo\u015F. Hayat\u0131m \u2192 Hobiler \u2192 Terzilik'te giysi dik ya da \u015Eehrim \u2192 Butik'ten al.")}\
</p>`}
        <p class="kucuk" style="margin-top:10px" id="gardirop-not">${esc(\u00E7("Buti\u011Finde {n} / {m} giysi. Bug\xFCn {s} / {sm} sat\u0131\u015F, {a} / {am} al\u0131m, {g} / {gm} hediye. Sat\u0131\u015Ftan %{oran} komisyon yak\u0131l\u0131\
r; ba\u015Fkas\u0131ndan gelen giysi ikinci el sat\u0131l\u0131r (ilk sat\u0131\u015F fiyat\u0131n\u0131n en \xE7ok %{t}'i).",{n:sayi(ilanSayi),m:sayi(B.listingsMax??6),s:sayi(gardirop.sold_today??0),
sm:sayi(B.sellerPerDay??5),a:sayi(gardirop.bought_today??0),am:sayi(B.buyerPerDay??5),g:sayi(gardirop.gifts_today??0),gm:sayi(T.giftsPerDay??3),oran:sayi(Number(B.feePpm??5e4)/1e4),t:sayi(Number(B.secondHand?.
capPpm??7e5)/1e4)}))}</p>
        ${(gardirop.gifts_received??[]).length?`<details class="gardirop-hediyeler" id="gardirop-hediyeler" style="margin-top:8px"><summary>${esc(\u00E7("Gelen hediyeler ({n})",{n:sayi(gardirop.gifts_received.
length)}))}</summary>
          <div class="liste" style="margin-top:8px">${gardirop.gifts_received.map(x=>`<div class="liste-satir"><span class="liste-ikon yesil">${ikon("gift")}</span>
            <div><span class="tur">${esc(zamanOnce(x.at))}</span><b>${esc(giysiModelAdi(x.model))} \xB7 ${esc(giysiKumasYazisi(x.color1,x.color2,x.pattern))}</b>
              <div class="alt">${x.from_name?`<button class="baglanti" type="button" data-profil="${esc(x.from_id)}">${esc(x.from_name)}</button>`:esc(\u00E7("Silinmi\u015F hesap"))}</div></div><span>\
</span></div>`).join("")}</div></details>`:""}
        ${satislar.length?`<details class="gardirop-satislar" style="margin-top:8px"><summary>${esc(\u00E7("Son sat\u0131\u015Flar\u0131n ({n})",{n:sayi(satislar.length)}))}</summary>
          <div class="liste" style="margin-top:8px">${satislar.map(x=>`<div class="liste-satir"><span class="liste-ikon altin">${ikon("shopping-bag")}</span>
            <div><span class="tur">${esc(zamanOnce(x.at))}</span><b>${esc(giysiModelAdi(x.model))} \xB7 ${esc(giysiKumasYazisi(x.color1,x.color2))}</b>
              <div class="alt">${esc(\u00E7("{kr} kredi \xB7 komisyon {k} \xB7 eline {n} kredi ge\xE7ti",{kr:kr(x.price_cr),k:kr(x.fee_cr),n:kr(Number(x.price_cr)-Number(x.fee_cr))}))}</div></div><spa\
n></span></div>`).join("")}</div></details>`:""}`;for(const b of $$("[data-git]",el))b.onclick=()=>Kabuk.git(b.dataset.git);for(const b of $$("[data-profil]",el))b.onclick=()=>profilAc(b.dataset.profil);
for(const b of $$("[data-giysi-giy]",el))b.onclick=()=>isle(b,()=>giy(b.dataset.giysiGiy||null,b.dataset.yuva||null));for(const b of $$("[data-giysi-hediye]",el))b.onclick=()=>{b.disabled||hediyePenceresi(
(gardirop.garments??[]).find(x=>x.garment_id===b.dataset.giysiHediye))};for(const b of $$("[data-giysi-sat]",el))b.onclick=()=>satPenceresi((gardirop.garments??[]).find(x=>x.garment_id===b.dataset.giysiSat));
for(const b of $$("[data-giysi-cek]",el))b.onclick=()=>isle(b,async()=>{const g=(gardirop.garments??[]).find(x=>x.garment_id===b.dataset.giysiCek);gardirop=await Sunucu.yap("boutique_unlist",{p_garment:b.
dataset.giysiCek}),tost(\u00E7("{model} sat\u0131\u015Ftan \xE7ekildi; gard\u0131robunda.",{model:giysiModelAdi(g?.model)}),"undo-2"),gardiropCiz()});for(const b of $$("[data-giysi-at]",el))b.onclick=
()=>{const g=(gardirop.garments??[]).find(x=>x.garment_id===b.dataset.giysiAt);g&&pencere({ust:\u00E7("Gard\u0131robum"),baslik:\u00E7("{model} at\u0131ls\u0131n m\u0131?",{model:giysiModelAdi(g.model)}),
govde:`<p class="aciklama">${esc(\u00E7("At\u0131lan giysi geri gelmez ({kumas}, {kalite}).",{kumas:giysiKumasYazisi(g.color1,g.color2),kalite:GIYSI_KALITE_AD[g.quality]??""}))}</p>`,dugmeler:[{ad:\u00E7(
"Vazge\xE7")},{ad:\u00E7("At"),sinif:"mercan",ikon:"trash",is:()=>isle(null,async()=>{gardirop=await Sunucu.yap("garment_discard",{p_garment:g.garment_id}),tost(\u00E7("{model} at\u0131ld\u0131.",{model:giysiModelAdi(
g.model)}),"trash"),gardiropCiz()})}]})}}async function isle(dugme,is){if(!dugme?.disabled){dugme&&(dugme.disabled=!0);try{await is()}catch(e){tost(hataMetni(e),"circle-alert")}finally{dugme?.isConnected&&
(dugme.disabled=!1)}}}async function giy(kimlik,yuva=null){if(kimlik&&!v.look){pencere({ust:\u00E7("Gard\u0131robum"),baslik:\u00E7("\xD6nce g\xF6r\xFCn\xFCm\xFCn\xFC kaydet"),govde:`<p class="aciklam\
a">${\u00E7("Giysi kay\u0131tl\u0131 g\xF6r\xFCn\xFCm\xFCn\xFCn \xFCst\xFCne giyilir. \u015Eu anki se\xE7imin kaydedilip giysi giyilsin mi?")}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Kayde\
t ve giy"),sinif:"altin",ikon:"check",is:()=>isle(null,async()=>{await kaydet(),v.look&&await giyGonder(kimlik)})}]});return}await giyGonder(kimlik,yuva)}function gardiropYanit(r){const{look,gift,...w}=r??
{};return gardirop=w,look&&(v=look),giysiEsle(),Gorunus.yaz(v.character_id,{character_id:v.character_id,look:v.look,country_id:v.country_id,rank:v.rank}),gift??null}async function giyGonder(kimlik,yuva=null){
const once=(gardirop?.garments??[]).find(x=>x.worn&&(x.worn_slot??"govde")===(yuva??"govde")),r=await Sunucu.yap("garment_wear",{p_garment:kimlik,...!kimlik&&yuva&&yuva!=="govde"?{p_slot:yuva}:{}});gardiropYanit(
r);const g=(gardirop.garments??[]).find(x=>x.garment_id===kimlik);tost(kimlik?\u00E7("{model} giydin.",{model:giysiModelAdi(g?.model)}):yuva&&yuva!=="govde"?\u00E7("{model} \xE7\u0131kard\u0131n.",{model:giysiModelAdi(
once?.model)}):\u00E7("Giysiyi \xE7\u0131kard\u0131n; k\u0131yafetin g\xF6r\xFCn\xFCyor."),kimlik?"shirt":"undo-2"),kapandi||(degistir(),gardiropCiz())}function hediyePenceresi(g){if(!g)return;const T=gardirop?.
rule?.tailoring??terzilikKurali();isle(null,async()=>{const adaylar=(await Sunucu.cagir("friends")).friends??[];if(!adaylar.length){tost(\u00E7("Giysi yaln\u0131z arkada\u015Flara hediye edilir; \xF6nce Meydan \u2192 A\
rkada\u015Flar'dan arkada\u015F ekle."),"users-round");return}const kalan=Math.max(0,Number(T.giftsPerDay??3)-Number(gardirop?.gifts_today??0));pencereForm({ust:\u00E7("Gard\u0131robum \xB7 hediye"),baslik:\u00E7(
"{model} kime gitsin?",{model:giysiModelAdi(g.model)}),onayAd:\u00E7("G\xF6nder"),onayIkon:"gift",govde:`<div class="dik-pencere"><div class="dik-onizleme">${giysiSvg(g.model,g.color1,g.color2,g.quality,
{desen:g.pattern})}<b>${esc(giysiModelAdi(g.model))}</b>
              <span class="kucuk">${esc(giysiKumasYazisi(g.color1,g.color2,g.pattern))} \xB7 ${esc(GIYSI_KALITE_AD[g.quality]??"")}</span></div>
            <div class="dik-secim"><p class="aciklama">${esc(\u00E7("Giysi arkada\u015F\u0131n\u0131n gard\u0131robuna gider; ikinizin yak\u0131nl\u0131\u011F\u0131 ve onun keyfi artar. Dikenin ad\u0131 giysinin \xFCst\xFCnde kal\u0131r.{giyili}",
{giyili:g.worn?" "+\u00E7("Giyiyorsun: \xF6nce \xE7\u0131kar\u0131l\u0131r."):""}))}</p>
              <div class="radyo-liste">${adaylar.map((f,i)=>`<label class="radyo"><input type="radio" name="kisi" value="${esc(f.character_id)}" ${i===0?"checked":""}>
                <span><b>${esc(f.name)}</b>${f.country_id?`<span class="kucuk">${esc(ulkeAdi(f.country_id))}</span>`:""}</span></label>`).join("")}</div>
              <p class="kucuk" id="hediye-hak">${esc(\u00E7("Bug\xFCn {n} hediye hakk\u0131n kald\u0131 (g\xFCnde {m}).",{n:sayi(kalan),m:sayi(T.giftsPerDay??3)}))}</p></div></div>`,is:async d=>{const r=await Sunucu.
yap("garment_gift",{p_garment:g.garment_id,p_to:d.get("kisi")}),x=gardiropYanit(r);tost(\u00E7("{model} {ad} adl\u0131 arkada\u015F\u0131na g\xF6nderildi.",{model:giysiModelAdi(g.model),ad:x?.to_name??
""}),"gift"),kapandi||(degistir(),gardiropCiz())}})})}function satPenceresi(g){if(!g)return;const B=gardirop?.rule?.boutique??butikKurali(),ikinci=g.second_hand??g.source!=="sewn",tavan=Number(ikinci?
g.cap_cr??B.maxCr??2e4:B.maxCr??2e4),oran=sayi(Number(B.secondHand?.capPpm??7e5)/1e4),tavanYazi=ikinci?g.first_price_cr?\u00E7("\u0130kinci el: en \xE7ok {kr} kredi (ilk sat\u0131\u015F fiyat\u0131 {ilk} kredinin %{oran}'i)\
.",{kr:kr(tavan),ilk:kr(g.first_price_cr),oran}):\u00E7("\u0130kinci el: en \xE7ok {kr} kredi (hi\xE7 sat\u0131lmam\u0131\u015F {kalite} giysinin taban fiyat\u0131n\u0131n %{oran}'i).",{kr:kr(tavan),kalite:(GIYSI_KALITE_AD[g.
quality]??"").toLocaleLowerCase(DIL.yerel),oran}):"",p=pencereForm({ust:\u00E7("Butik"),baslik:\u00E7("{model} buti\u011Fe konsun",{model:giysiModelAdi(g.model)}),onayAd:\u00E7("Buti\u011Fe koy"),onayIkon:"\
shopping-bag",govde:`<div class="dik-pencere"><div class="dik-onizleme">${giysiSvg(g.model,g.color1,g.color2,g.quality,{desen:g.pattern})}<b>${esc(giysiModelAdi(g.model))}</b>
            <span class="kucuk">${esc(giysiKumasYazisi(g.color1,g.color2,g.pattern))} \xB7 ${esc(GIYSI_KALITE_AD[g.quality]??"")}</span></div>
          <div class="dik-secim"><label class="alan"><span>${\u00E7("Fiyat (kredi)")}</span><input name="fiyat" inputmode="decimal" value="${krediGirdi(Math.min(tavan,Math.max(Number(B.minCr??500),1500)))}\
"></label>
            ${ikinci?`<p class="kucuk" id="butik-tavan">${esc(tavanYazi)}</p>`:""}
            <p class="kucuk" id="butik-ozet"></p>
            <p class="kucuk">${esc(\u00E7("Buti\u011Fin \u015Fehri bulundu\u011Fun yer: {yer}. Alan \xF6der; komisyon yak\u0131l\u0131r, kalan\u0131 sana ge\xE7er. Sat\u0131\u015Ftan \xE7ekene ya da sat\u0131lana kadar giyemezsin.",
{yer:bolgeAdi(Durum.v.ozet?.character?.location)}))}</p></div></div>`,is:async d=>{const fiyat=krediAlt(d.get("fiyat"));if(!(fiyat>=Number(B.minCr??500)&&fiyat<=Number(B.maxCr??2e4)))throw new Error(\u00E7(
"Fiyat {a}\u2013{b} kredi aras\u0131nda olmal\u0131.",{a:kr(B.minCr??500),b:kr(B.maxCr??2e4)}));if(ikinci&&fiyat>tavan)throw new Error(\u00E7("\u0130kinci elin fiyat\u0131 en \xE7ok {kr} kredi olur.",
{kr:kr(tavan)}));gardirop=await Sunucu.yap("boutique_list",{p_garment:g.garment_id,p_price:fiyat}),tost(\u00E7("{model} butikte: {kr} kredi.",{model:giysiModelAdi(g.model),kr:kr(fiyat)}),"shopping-bag"),
gardiropCiz()}}),ozet=()=>{const f=krediAlt(new FormData(p.form).get("fiyat")),el=$("#butik-ozet",p.form);if(!el)return;if(!(f>0)){el.textContent=\u00E7("Fiyat\u0131 yaz ({a}\u2013{b} kredi).",{a:kr(B.
minCr??500),b:kr(B.maxCr??2e4)});return}const kom=Math.floor(f*Number(B.feePpm??5e4)/1e6);el.textContent=\u00E7("Sat\u0131l\u0131nca komisyon {k} kredi yak\u0131l\u0131r; eline {n} kredi ge\xE7er.",{k:kr(
kom),n:kr(f-kom)})};p.form.addEventListener("input",ozet),ozet()}function onizlemeCiz(){const resim=avatarSvg(v.name,secim,ek());$("#gorunus-onizleme",kap).innerHTML=`<div class="kart-bas"><div><p cla\
ss="ust-yazi">${\u00E7("Profil resmin")}</p><h2 class="b2">${\u00E7("Ba\u015Fkalar\u0131 seni b\xF6yle g\xF6r\xFCr")}</h2></div></div>
        <div class="gorunus-onizleme"><span class="avatar gorunus-buyuk">${resim}</span><span class="avatar gorunus-orta">${resim}</span><span class="avatar">${resim}</span>
          <p class="kucuk">${\u00E7("Meclis ve aday listelerinde, Meydan'da, sohbette ve profil penceresinde bu resim g\xF6r\xFCn\xFCr. Kaydedince herkeste de\u011Fi\u015Fir.")}</p></div>`}const durum3b=()=>({
anahtar:v.character_id,ad:v.name,gorunus:secim,ulke:v.country_id,rutbe:{sira:v.rank??0,sayi:rutbeSayisi},uniformaAcik:!!v.uniform_allowed}),dene=id=>{secim.kiyafet!==id&&(secim={...secim,kiyafet:id},degistir())};
function degistir(){gorunusTaslak=degisti()&&!karakterEksigi(secim)?{kimlik:v.character_id,look:{...secim}}:null,seceneklerCiz(),onizlemeCiz(),etkin3b()&&figur3bOrnek.durumYaz(durum3b())}async function kaydet(){
if(!gonderiliyor){gonderiliyor=!0,seceneklerCiz();try{v=await Sunucu.yap("look_save",{p_look:secim}),secim={...v.look},gorunusTaslak=null,Gorunus.yaz(v.character_id,{character_id:v.character_id,look:v.
look,country_id:v.country_id,rank:v.rank}),tost(\u00E7("G\xF6r\xFCn\xFCm\xFCn kaydedildi."),"check"),figur3bOrnek?.elSalla()}catch(e){tost(hataMetni(e),"circle-alert")}finally{gonderiliyor=!1}kapandi||
degistir()}}function eylemCiz(){const kutu=$("#figur-eylemler",kap);if(!kutu)return;kutu.hidden=!etkin3b();const calan=etkin3b()?figur3bOrnek?.oynayan:null;for(const b of $$("[data-eylem]",kutu))b.setAttribute(
"aria-pressed",String(b.dataset.eylem===calan));const h=karakterHareketi(secim),ozel=$("#figur-ozel",kap);for(const b of $$("[data-karaktere-ozel]",kutu))b.hidden=b.dataset.eylem!==h?.eylem;ozel.hidden=
kutu.hidden||!h,h&&ozel.dataset.h!==h.eylem&&(ozel.dataset.h=h.eylem,ozel.innerHTML=`${ikon(h.ik)}${esc(h.ad)}`)}$("#figur-eylem-ac",kap)?.addEventListener("click",e=>{const kutu=e.currentTarget.closest(
"#figur-eylemler"),acik=!kutu.classList.contains("acik");kutu.classList.toggle("acik",acik),e.currentTarget.setAttribute("aria-expanded",String(acik))}),$("#figur-ozel",kap).onclick=e=>{etkin3b()&&(figur3bOrnek.
eylem(e.currentTarget.dataset.h),eylemCiz())},$("#figur-eylemler",kap).addEventListener("click",e=>{const b=e.target.closest("[data-eylem]");!b||!etkin3b()||(figur3bOrnek.eylem(b.dataset.eylem),eylemCiz())});
function ipucuCiz(){eylemCiz(),$("#figur-ipucu",kap).textContent=etkin3b()?\u00E7("S\xFCr\xFCkle: d\xF6nd\xFCr \xB7 dokun: el sallar \xB7 ask\u0131daki k\u0131yafete dokun: dene"):""}const etkin3b=()=>!!figur3bOrnek&&
Uc.cizici?.etkin===figur3bOrnek&&!!kapak?.benim(figur3bOrnek);function sahneBirak(){figur3bOrnek&&kapak?.benim(figur3bOrnek)&&Uc.cizici?.etkin===figur3bOrnek&&Uc.cizici.birak(figur3bOrnek),kapak?.sahnedenAyir(
figur3bOrnek)}async function sahneBagla(){const k=kapak;if(!(!k||kapandi||bekliyor)){if(k.telefonda()){k.durum("telefon"),ipucuCiz();return}if(!Gorunum.uc()){k.durum("hata"),ipucuCiz();return}bekliyor=
!0,k.durumu!=="hazir"&&k.durum("bekliyor");try{const{THREE,cizici}=await Uc.yukle("38_gorunus_ekran.js");if(kapandi)return;figur3bOrnek??=figur3bKur(THREE,cizici,{oda:!0});const a=figur3bOrnek;if(k.sahneyeBagla(
a),a.kapBagla(sahneEl),a.dinle("eylemBitti",()=>{kapandi||eylemCiz()}),a.dinle("kiyafet",id=>{kapandi||dene(id)}),a.dinle("kilit",()=>tost(\u00E7("\xDCniforma, temel asker\xEE e\u011Fitimi bitirenlere a\xE7\u0131k."),
"lock")),a.durumYaz(durum3b()),!cizici.bagla(a,sahneEl))throw new Error("webgl-bagla")}catch(e){if(console.warn("3B fig\xFCr a\xE7\u0131lamad\u0131:",e),kapandi)return;sahneBirak(),k.durum("hata")}finally{
bekliyor=!1,kapandi||ipucuCiz()}}}await yukle(),seceneklerCiz(),onizlemeCiz(),gardiropCiz(),kapak=SahneKapak.bagla(sahneEl,{anahtar:"figur",ad:\u00E7("Giyinme k\xF6\u015Fesi"),acilis:\u00E7("Fig\xFCr haz\
\u0131rlan\u0131yor\u2026"),dene:()=>sahneBagla()}),await sahneBagla();const b0=Gorunum.dinle(()=>{kapandi||(Gorunum.uc()?etkin3b()||sahneBagla():(sahneBirak(),kapak.durum("hata"),ipucuCiz()))}),b1=Durum.
dinle("olay",({olay})=>{if(/^(boutique\.|hobby\.completed|garment\.gift)/.test(olay)){Sunucu.cagir("wardrobe").then(w=>{kapandi||!w||(gardirop=w,gardiropCiz())}).catch(()=>{});return}/^(war\.|progress\.)/.
test(olay)&&Sunucu.cagir("my_look").then(l=>{kapandi||(v=l,giysiEsle(),degistir())}).catch(()=>{})});return()=>{kapandi=!0,b0(),b1();for(const x of["eylemBitti","kiyafet","kilit"])figur3bOrnek?.dinle(
x,null);sahneBirak()}}}),Parcalar.tamam("ek_38_gorunus_ekran","2026-12-25-4adcb9c2-62d8f064");
