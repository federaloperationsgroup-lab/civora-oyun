// Civora istemcisi 2026-12-25-4adcb9c2-62d8f064 (ek_98zzp6_yayinci.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("hayat/yayinci",{async ac(kap){let v,l,kapandi=!1,sekme="sayilar",renk=null,kapak=null,bekliyor=!1,kart={tasarim:0,soz:0},kartNo=0;try{[v,l]=await Promise.all([Sunucu.cagir("creator_me"),
Sunucu.cagir("my_look"),Durum.kurallar()])}catch(e){kap.innerHTML=`<div class="sayfa sayfa-dar"><div class="hata-kutusu">${ikon("circle-alert")}<span>${esc(hataMetni(e))}</span></div></div>`;return}if(!v?.
mine){setTimeout(()=>Kabuk.git("hayat/profil"));return}const R=v.colors??hayranRenkleri(),SEKMELER=[["sayilar","chart-line",\u00E7("Say\u0131lar")],["kazak","shirt",\u00E7("Kazak")],["paylas","share-2",
\u00E7("Kart")]];renk={c1:Number(v.mine.c1),c2:Number(v.mine.c2)};const secili=()=>({code:v.mine.code,...renk});kap.innerHTML=`<div class="sayfa yer-ekran gorunum-yer-ekran" id="yayinci-ekran">
      ${typeof yerUstHtml=="function"?yerUstHtml({ust:\u00E7("Hayat\u0131m"),ad:\u00E7("Yay\u0131nc\u0131")}):""}
      <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("Hayat\u0131m")}</p><h1 class="b1">${\u00E7("Yay\u0131nc\u0131")}</h1><p class="aciklama">${\u00E7("Kodunla ka\xE7 ki\u015Finin geldi\u011Fini g\xF6r, ka\
za\u011F\u0131n\u0131n rengini se\xE7, kart\u0131n\u0131 payla\u015F.")}</p></div></div>
      <div class="gorunus-izgara">
        <section class="kart gorunus-figur-kart"><div class="sahne3b figur-sahne" id="yy-sahne" data-mod="3b">${SahneKapak.html("figur",\u00E7("Fig\xFCr haz\u0131rlan\u0131yor\u2026"))}</div></section\
>
        <section class="kart gorunus-secenekler" id="yy-panel"></section>
      </div></div>`;const sahneEl=$("#yy-sahne",kap),panel=$("#yy-panel",kap);$("#yer-don",kap)?.addEventListener("click",()=>{typeof OyunModu=="object"?OyunModu.don():Kabuk.git("meydan/meydan")});function sayilarHtml(){
const m=v.mine,gun=m.days??[],cok=Math.max(1,...gun.map(g=>Number(g.n))),hafta=gun.slice(-7).reduce((a,g)=>a+Number(g.n),0),ay=gun.reduce((a,g)=>a+Number(g.n),0),gunAd=d=>new Date(d+"T12:00:00Z").toLocaleDateString(
DIL.yerel,{day:"numeric",month:"short",timeZone:"UTC"}),H=(Yayinci.kural()?.milestones??[]).find(n=>n>m.joined),once=[0,...Yayinci.kural()?.milestones??[]].filter(n=>n<=m.joined).at(-1)??0;return`<div\
 class="yy-bas"><span><span class="ust-yazi">${\u00E7("Senin kodun")}</span><b class="yy-kod yy-buyuk">${esc(m.code)}</b></span>
          <button type="button" class="dugme ikincil kucuk-d" data-yy-kopya="kod">${ikon("copy")}${\u00E7("Kopyala")}</button></div>
        ${m.active?"":`<div class="bilgi-kutusu">${ikon("info")}<span>${\u00E7("Kodun kapal\u0131: yeni gelenler yazamaz. Say\u0131lar\u0131n burada kal\u0131r.")}</span></div>`}
        <div class="yy-sayilar"><div><b data-yy-n="joined">${sayi(m.joined)}</b><span>${\u00E7("kodunu yazd\u0131")}</span></div><div><b data-yy-n="settled">${sayi(m.settled)}</b><span>${\u00E7("yerle\
\u015Fti")}</span></div><div><b data-yy-n="week">${sayi(hafta)}</b><span>${\u00E7("son 7 g\xFCnde")}</span></div></div>
        ${H?`<div class="yy-hedef"><span class="kucuk">${esc(\u00E7("S\u0131radaki hedef: {n} ki\u015Fi",{n:sayi(H)}))}</span><i style="--d:${Math.round((m.joined-once)/Math.max(1,H-once)*100)}%"></i>\
</div>`:""}
        <p class="ust-yazi yy-grafik-ad">${esc(\u00E7("Son {n} g\xFCn",{n:sayi(gun.length)}))}</p>
        <div class="yy-grafik" role="img" aria-label="${esc(\u00E7("Son {n} g\xFCnde {m} ki\u015Fi geldi; en \xE7ok bir g\xFCnde {k}.",{n:sayi(gun.length),m:sayi(ay),k:sayi(Math.max(0,...gun.map(g=>Number(
g.n))))}))}">${gun.map(g=>`<i style="--b:${Math.round(Number(g.n)/cok*100)}%"${Number(g.n)?"":' class="bos"'} title="${esc(`${gunAd(g.d)}: ${sayi(g.n)}`)}"></i>`).join("")}</div>
        <div class="yy-eksen kucuk"><span>${esc(gunAd(gun[0]?.d))}</span><span>${\u00E7("Bug\xFCn")}</span></div>
        <p class="kucuk">${esc(\u00E7("Yerle\u015Fti: en az {n} ayr\u0131 g\xFCn oynad\u0131. Gelenlerin kim oldu\u011Fu gizlidir; yaln\u0131z say\u0131lar\u0131 g\xF6r\xFCrs\xFCn.",{n:Number(v.settle_days??
3)}))}</p>`}function kazakHtml(){const bekle=v.mine.colors_next_at&&new Date(v.mine.colors_next_at)>Date.now()?v.mine.colors_next_at:null,kapali=!!bekle||!v.mine.active,ayni=renk.c1===renk.c2,degisti=renk.
c1!==Number(v.mine.c1)||renk.c2!==Number(v.mine.c2),sira=(alan,ad)=>`<div class="gorunus-grup"><p class="ust-yazi">${esc(ad)}</p><div class="renk-sec yy-renkler" role="group" aria-label="${esc(ad)}">${R.
map((r,i)=>`<button type="button" class="renk-kutu" data-yy-renk="${alan}" data-deger="${i}" style="--renk:${r}" aria-label="${esc(ad)} ${i+1}" aria-pressed="${renk[alan]===i}"${kapali?" disabled":""}\
></button>`).join("")}</div></div>`;return`${sira("c1",\u00E7("Kaza\u011F\u0131n rengi"))}${sira("c2",\u00E7("Yaz\u0131n\u0131n rengi"))}
        <p class="kucuk" id="yy-renk-not">${bekle?esc(\u00E7("Renk {zaman} yeniden de\u011Fi\u015Febilir.",{zaman:saatYaz(bekle)})):ayni?\u00E7("Kaza\u011F\u0131n rengi ile yaz\u0131n\u0131n rengi ayr\u0131 olmal\u0131."):
\u00E7("Kaydedince kaza\u011F\u0131n\u0131 giyen herkesin \xFCst\xFCnde de\u011Fi\u015Fir. Haftada bir de\u011Fi\u015Ftirebilirsin.")}</p>
        <button type="button" class="dugme altin tam" data-yy-renk-kaydet ${kapali||ayni||!degisti?"disabled":""}>${ikon("check")}${\u00E7("Renkleri kaydet")}</button>`}const paylasHtml=()=>`<div clas\
s="yy-kart" id="yy-kart" aria-busy="true"><canvas width="432" height="540" role="img" aria-label="${esc(\u00E7("Kod kart\u0131n"))}"></canvas></div>
        <div class="satir yy-kart-dugme"><button type="button" class="dugme ikincil kucuk-d" data-yy-kart="tasarim">${ikon("palette")}${\u00E7("Ba\u015Fka tasar\u0131m")}</button><button type="button"\
 class="dugme ikincil kucuk-d" data-yy-kart="soz">${ikon("message-circle")}${\u00E7("Ba\u015Fka s\xF6z")}</button></div>
        <button type="button" class="dugme altin tam" data-yy-paylas>${ikon("share-2")}${\u00E7("Resmi payla\u015F")}</button>
        <button type="button" class="dugme sade tam" data-yy-kopya="yazi">${ikon("copy")}${\u00E7("Yaz\u0131y\u0131 kopyala")}</button>
        <p class="kucuk">${esc(Yayinci.paylasYazisi(v.mine.code))}</p>`;function ciz(){panel.innerHTML=`<div class="gor-sekmeler" role="tablist" aria-label="${\u00E7("Yay\u0131nc\u0131")}">${SEKMELER.
map(([ad,ik,yazi])=>`<button type="button" class="gor-sekme" role="tab" data-yy-sekme="${ad}" aria-selected="${sekme===ad}">${ikon(ik)}<span>${esc(yazi)}</span></button>`).join("")}</div>
        <div class="gor-bolum" role="tabpanel">${sekme==="sayilar"?sayilarHtml():sekme==="kazak"?kazakHtml():paylasHtml()}</div>`,sekme==="paylas"&&kartCiz()}async function kartCiz(){const no=++kartNo,
kutu=$("#yy-kart",panel),t=$("canvas",kutu);kutu.setAttribute("aria-busy","true");try{const c=await AfisCizici.ciz(null,Yayinci.kartTarifi(l,secili(),kart),432);if(no!==kartNo||!t.isConnected)return;t.
getContext("2d").drawImage(c,0,0,t.width,t.height),t.dataset.afis=c.dataset.afis}catch(e){console.warn("Kod kart\u0131 \xE7izilemedi:",e)}no===kartNo&&kutu.removeAttribute("aria-busy")}panel.addEventListener(
"click",async e=>{const b=e.target.closest("button");if(!(!b||b.disabled)){if(b.dataset.yySekme){sekme=b.dataset.yySekme,sekme!=="kazak"&&(renk={c1:Number(v.mine.c1),c2:Number(v.mine.c2)}),ciz(),figurYaz();
return}if(b.dataset.yyRenk){renk={...renk,[b.dataset.yyRenk]:Number(b.dataset.deger)},ciz(),$(`[data-yy-renk="${b.dataset.yyRenk}"][data-deger="${b.dataset.deger}"]`,panel)?.focus({preventScroll:!0}),
figurYaz();return}if(b.dataset.yyKopya){const oldu=await Yayinci.kopyala(b.dataset.yyKopya==="kod"?v.mine.code:Yayinci.paylasYazisi(v.mine.code));tost(oldu?\u00E7("Kopyaland\u0131."):\u00E7("Kopyalana\
mad\u0131; yaz\u0131y\u0131 elle se\xE7."),oldu?"copy":"circle-alert");return}if(b.dataset.yyKart){kart={...kart,[b.dataset.yyKart]:kart[b.dataset.yyKart]+1},kartCiz();return}if(b.hasAttribute("data-y\
y-renk-kaydet")){b.disabled=!0;try{await Sunucu.yap("creator_colors_set",{p_c1:renk.c1,p_c2:renk.c2}),v=await Sunucu.cagir("creator_me"),Durum.ozet().catch(()=>{}),Sunucu.cagir("my_look").then(x=>{l=x,
Gorunus.yaz(x.character_id,{character_id:x.character_id,look:x.look,country_id:x.country_id,rank:x.rank})}).catch(()=>{}),tost(\u00E7("Kaza\u011F\u0131n\u0131n renkleri de\u011Fi\u015Fti."),"palette"),
figur3bOrnek?.elSalla?.()}catch(err){tost(hataMetni(err),"circle-alert")}kapandi||ciz();return}if(b.hasAttribute("data-yy-paylas")){b.disabled=!0;try{const c=await AfisCizici.ciz(null,Yayinci.kartTarifi(
l,secili(),kart)),png=await new Promise(ok=>c.toBlob(ok,"image/png")),s=await resimPaylas(png,`civora-${v.mine.code.toLowerCase()}.png`,\u00E7("Civora kodum: {kod}",{kod:v.mine.code}));s==="indir"?tost(
\u00E7("Kart indirildi."),"badge-check"):s==="guncelle"&&tost(\u00E7("Payla\u015Fmak i\xE7in uygulamay\u0131 g\xFCncelle."),"circle-alert")}catch(err){console.warn("Kod kart\u0131 payla\u015F\u0131lamad\u0131:",
err),tost(\u00E7("Kart haz\u0131rlanamad\u0131."),"circle-alert")}finally{b.isConnected&&(b.disabled=!1)}}}});const durum3b=()=>({anahtar:l.character_id,ad:l.name,gorunus:Yayinci.kazakli(Yayinci.kayitli(
l),secili()),ulke:l.country_id,rutbe:{sira:l.rank??0,sayi:Durum.v.kurallar?.data?.combat?.war2?.ranks?.length??12},uniformaAcik:!!l.uniform_allowed}),etkin3b=()=>!!figur3bOrnek&&Uc.cizici?.etkin===figur3bOrnek&&
!!kapak?.benim(figur3bOrnek);function figurYaz(){etkin3b()&&figur3bOrnek.durumYaz(durum3b())}function sahneBirak(){figur3bOrnek&&kapak?.benim(figur3bOrnek)&&Uc.cizici?.etkin===figur3bOrnek&&Uc.cizici.
birak(figur3bOrnek),kapak?.sahnedenAyir(figur3bOrnek)}async function sahneBagla(){const k=kapak;if(!(!k||kapandi||bekliyor)){if(k.telefonda()){k.durum("telefon");return}if(!Gorunum.uc()){k.durum("hata");
return}bekliyor=!0,k.durumu!=="hazir"&&k.durum("bekliyor");try{const{THREE,cizici}=await Uc.yukle("98zzp6_yayinci.js");if(kapandi)return;if(figur3bOrnek??=figur3bKur(THREE,cizici,{oda:!0}),k.sahneyeBagla(
figur3bOrnek),figur3bOrnek.kapBagla(sahneEl),figur3bOrnek.durumYaz(durum3b()),!cizici.bagla(figur3bOrnek,sahneEl))throw new Error("webgl-bagla")}catch(e){console.warn("Yay\u0131nc\u0131n\u0131n fig\xFCr\xFC a\xE7\u0131lamad\u0131:",
e),kapandi||(sahneBirak(),k.durum("hata"))}finally{bekliyor=!1}}}ciz(),kapak=SahneKapak.bagla(sahneEl,{anahtar:"figur",ad:\u00E7("Yay\u0131nc\u0131"),acilis:\u00E7("Fig\xFCr haz\u0131rlan\u0131yor\u2026"),
dene:()=>sahneBagla()}),await sahneBagla();const b0=Gorunum.dinle(()=>{kapandi||(Gorunum.uc()?etkin3b()||sahneBagla():(sahneBirak(),kapak.durum("hata")))}),b1=Durum.dinle("olay",({olay})=>{/^creator\./.
test(olay)&&Sunucu.cagir("creator_me").then(x=>{kapandi||!x?.mine||(v=x,sekme==="sayilar"&&ciz())}).catch(()=>{})});return()=>{kapandi=!0,b0(),b1(),sahneBirak()}}}),Parcalar.tamam("ek_98zzp6_yayinci",
"2026-12-25-4adcb9c2-62d8f064");
