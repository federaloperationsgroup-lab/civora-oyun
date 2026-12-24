// Civora istemcisi 2026-12-24-bbe4680c-6e8f0ff2 (ek_29_uretim.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/uretim",{async ac(kap){let v=null,gorunus,ilkCizim=!0,secTarif=null;const yr=YerRehberi.durum(),tanisti=yerTanisti("isletme");yerTanis("isletme");let ilkIpucu=null,ipucuDegisti=!1;
const sahneKart=IsletmeSahnesi.ac();sahneKart.dinle("git",({ne,id})=>{const co=v?.isletmeler.find(x=>x.company_id===id);co&&(ne==="girdi"?aktar(id,"in","girdi"):ne==="cikti"?co.balances.some(b=>b.asset!==
"CR"&&b.amount-b.held>0)?aktar(id,"out","mal"):tost(\u00E7("Depoda \xE7ekilecek \xFCr\xFCn yok."),"package"):ne==="kasa"?aktar(id,"in","CR"):ne==="ilan"&&ilanAc(id))}),sahneKart.dinle("sec",()=>secimYaz());
async function yukle(){const[isletmeler,kurallar,o,bak]=await Promise.all([Sunucu.cagir("my_companies"),Durum.kurallar(),Durum.ozet(),gorunus===void 0?Sunucu.cagir("my_look").catch(()=>null):null]);gorunus===
void 0&&(gorunus=bak?.look??null);const ek=kurallar.data.economy,harita=await Durum.harita().catch(()=>null),sahibi=bolge=>harita?.sahip?.[bolge]??DUNYA.bolgeler?.[bolge]?.ulke??o.character.citizenship,
ulkeler=[...new Set([o.character.location,...isletmeler.map(c=>c.region_id)].map(sahibi))],okunan=await Promise.all(ulkeler.map(u=>Sunucu.cagir("country_taxes",{p_country:u}).catch(()=>null))),vergiler=Object.
fromEntries(ulkeler.map((u,i)=>[u,okunan[i]]));v={isletmeler,ek,o,vergi:vergiler[sahibi(o.character.location)]??null,vergiler,sahibi}}const vergiOrani=bolge=>Number(v.vergiler?.[v.sahibi(bolge)]?.wage_tax_ppm??
v.vergi?.wage_tax_ppm??0),tarif=id=>(v.ek.recipes??[]).find(r=>r.id===id),kasa=(co,varlik)=>co.balances.find(b=>b.asset===varlik)??{amount:0,held:0},kredim=()=>v.o.balances.find(b=>b.asset==="CR")?.spendable??
0,seciliIsletme=()=>v.isletmeler.find(x=>x.company_id===sahneKart.secili)??v.isletmeler[0]??null,{esya,halka,bilgi}=OyunDili,urunEsya=varlik=>{const u=String(varlik).split("@")[0];return URUN[u]?`<img\
 class="op-esya kucuk" src="${esc(urunResim(u))}" alt="" decoding="async">`:ikon("package")};function ustaSozu(){const ic=isletmeUstaSozu({isletmeler:v.isletmeler,tarifler:v.ek.recipes??[],kredi:kredim(),
bedel:Number(v.ek.production.companyFoundingFeeCr),avantaj:v.isletmeler.length?{}:bolgeAvantaji(v.o.character.location)});if(ilkIpucu??=ic.soz,ic.soz!==ilkIpucu&&(ipucuDegisti=!0),ipucuDegisti)return ic;
const u=yerelUlke(v.o.character.location)??rehberUlke,once=tanisti?yerelSelam(yerelAn(yerelSaatDilimi(u)).saat):\u00E7("Ho\u015F geldin! Buras\u0131 i\u015Fletmelerin: tarifini se\xE7er, i\u015Fletmeni kurar, ilan a\xE7ars\u0131n; \
\xE7al\u0131\u015Fanlar \xFCretir, sen de \xE7ar\u015F\u0131da satars\u0131n.");return{soz:yerSoz(tanisti,once,ic.soz),eylem:ic.eylem}}function ustaEylem(e){e&&(e.tur==="aktar"?aktar(e.id,e.yon,e.varlik):
e.tur==="ilan"?ilanAc(e.id):e.tur==="git"&&Kabuk.git(e.rota))}function isletmePanel(co){const r=tarif(co.recipe_id),cr=kasa(co,"CR"),serbest=cr.amount-cr.held,stoklar=co.balances.filter(b2=>b2.asset!==
"CR"),avantaj=bolgeAvantaji(co.region_id)[r?.out?.[0]],vergiPpm=vergiOrani(co.region_id),bugun=Number(co.units_today),sinir=Number(co.capacity_units_per_day),coklu=v.isletmeler.length>1,sahnede=seciliIsletme()?.
company_id===co.company_id,b=bilgi(`${r?`<p>${\u00E7("Bir i\u015F: {n} birim \xE7al\u0131\u015Fma ({dk} dakika)",{n:Number(r.work),dk:Number(r.work*v.ek.workUnitMinutes)})} \xB7 ${esc(tarifMetni(r))}${avantaj&&
v.ek.production.regionAdvantageRecipes.includes(r.id)?" \xB7 "+\u00E7("b\xF6lge avantaj\u0131 +%{n}",{n:Number(avantaj)}):""}${r.minSkill?" \xB7 "+esc(ustaIsci(r)):""}</p>`:""}
          <p>${\u00E7("\xC7al\u0131\u015Fanlar ilan\u0131na gelir: \xFCcret i\u015Fletmenin kasas\u0131ndan, malzeme deposundan ayr\u0131l\u0131r. \u0130\u015F bitince \xFCr\xFCn depoya girer; \xE7ekip pazarda satars\u0131n.")}\
</p>
          <p><button class="baglanti" type="button" data-isletme-kapat="${esc(co.company_id)}">${ikon("x")} ${\u00E7("\u0130\u015Fletmeyi kapat")}</button></p>`,{etiket:\u00E7("\u0130\u015Fletmenin ayr\u0131nt\u0131s\u0131")}),
ana=isletmeUstaSozu({isletmeler:[co],tarifler:v.ek.recipes??[]}).eylem,anahtar=e=>e?.tur==="aktar"?`${e.yon}|${e.varlik}`:e?.tur??"",isler=[{k:"in|CR",ad:\u00E7("Kasaya koy"),ik:"coins"},{k:"out|CR",ad:\u00E7(
"Kasadan \xE7ek"),ik:"wallet",kapali:!(serbest>0)},r&&Object.keys(r.inputs??{}).length?{k:"in|girdi",ad:\u00E7("Malzeme koy"),ik:"package"}:null,stoklar.some(x=>x.amount-x.held>0)?{k:"out|mal",ad:\u00E7(
"\xDCr\xFCn \xE7ek"),ik:"shopping-bag"}:null].filter(x=>x&&x.k!==anahtar(ana));return`<section class="op isletme-kart" data-isletme="${esc(co.company_id)}">
        <div class="op-bas"><img class="op-resim" src="${esc(isletmeResmi(co.recipe_id))}" alt="" loading="lazy">
          <div class="op-bas-yazi"><p class="op-ust">${esc([tarifAdi({data:{economy:v.ek}},co.recipe_id),isletmeYeri(co)||bolgeAdi(co.region_id)].filter(Boolean).join(" \xB7 "))}</p><h2>${esc(co.name)}\
</h2></div>
          ${coklu?`<button type="button" class="op-kucuk-dugme isletme-sahnede" data-sahne-sec="${esc(co.company_id)}" aria-pressed="${sahnede}"
            aria-label="${esc(\u00E7("Sahnede g\xF6ster: {ad}",{ad:co.name}))}" title="${esc(\u00E7("Sahnede g\xF6ster"))}">${ikon("eye")}</button>`:""}
          ${b.dugme}</div>
        ${b.kutu}
        <div class="op-govde">
          ${halka(bugun/Math.max(1,sinir),{ic:`${sayi(bugun)}<i>/${sayi(sinir)}</i>`,alt:\u00E7("birim bug\xFCn"),etiket:\u00E7("Bug\xFCn {n} / {toplam} birim",{n:bugun,toplam:sinir})})}
          <div class="op-sayi"><small>${\u00E7("Kasa")}</small><b class="b3"><span data-say="${serbest}" data-bicim="kr">${kr(serbest)}</span> ${\u00E7("kr")}</b>
            ${cr.held?`<small>${\u00E7("{kr} kr \xFCcretlere ayr\u0131lm\u0131\u015F",{kr:kr(cr.held)})}</small>`:""}</div>
        </div>
        ${ana?`<button type="button" class="dugme altin op-cta" ${ana.tur==="aktar"?`data-aktar="${esc(co.company_id)}|${ana.yon}|${ana.varlik}"`:ana.tur==="ilan"?`data-ilan-ac="${esc(co.company_id)}"`:
`data-isletme-git="${esc(ana.rota)}"`}>${ikon(ana.ik)}${esc(ana.ad)}</button>`:""}
        <div class="op-satir isletme-depo" aria-label="${esc(\u00E7("Depo"))}">${stoklar.length?stoklar.map(x=>`<span class="op-cip">${urunEsya(x.asset)}<b>${sayi(x.amount-x.held)}</b> ${esc(varlikAdi(
x.asset))}${x.held?" "+\u00E7("(+{n} i\u015Fte)",{n:Number(x.held)}):""}</span>`).join(""):`<span class="op-not">${ikon("package")}${\u00E7("Depo bo\u015F.")}</span>`}</div>
        <div class="op-islemler isletme-dugmeler">${isler.map(x=>`<button type="button" class="op-islem" data-aktar="${esc(co.company_id)}|${x.k}"${x.kapali?" disabled":""}>${ikon(x.ik)}<span>${esc(x.
ad)}</span></button>`).join("")}${Afis.acikMi()?`<button type="button" class="op-islem" data-afis-yap="company:${esc(co.company_id)}">${ikon("image")}<span>${\u00E7("Afi\u015Fini yap")}</span></button\
>`:""}</div>
        ${co.recipe_id==="insaat"?`<button type="button" class="dugme altin kucuk-d" data-uretim-insaat>${ikon("hard-hat")}${\u00E7("\u0130haleler ve \u015Fantiyeler")}</button>`:""}
        <div class="isletme-ilanlar">
          <div class="op-bas"><div class="op-bas-yazi"><p class="op-ust">${\u00E7("\u0130\u015F ilanlar\u0131")}</p><h3>${co.offers.length?\u00E7("{n} a\xE7\u0131k ilan",{n:co.offers.length}):\u00E7("\
A\xE7\u0131k ilan yok")}</h3></div>
            ${ana?.tur==="ilan"?"":`<button type="button" class="dugme ikincil kucuk-d" data-ilan-ac="${esc(co.company_id)}">${ikon("plus")}${\u00E7("\u0130lan a\xE7")}</button>`}</div>
          ${co.offers.length?`<div class="op-liste">${co.offers.map(j=>`<div class="op-liste-satir"><div><b>${\u00E7("\u0130\u015F ba\u015F\u0131 {kr} kredi",{kr:kr(j.wage)})}</b>
            <small>${\u00E7("{n} / {toplam} yer bo\u015F \xB7 \xE7al\u0131\u015Fana vergiden sonra yakla\u015F\u0131k {kr} kredi",{n:Number(j.slots_open),toplam:Number(j.slots_total),kr:kr(j.wage-Math.
floor(j.wage*vergiPpm/1e6))})}</small></div>
            <button type="button" class="dugme ikincil kucuk-d" data-ilan-kapat="${esc(j.offer_id)}">${\u00E7("Kapat")}</button></div>`).join("")}</div>`:`<p class="op-not">${\u00E7("\u0130lan a\xE7\u0131nca bu b\xF6\
lgedeki oyuncular \xC7al\u0131\u015F ekran\u0131nda g\xF6r\xFCr; sen de kendi i\u015Fletmende \xE7al\u0131\u015Fabilirsin.")}</p>`}
        </div>
      </section>`}function kurPanel(){const p=v.ek.production;if(v.isletmeler.length>=p.maxActiveCompaniesStart)return`<section class="op isletme-kur" id="isletme-kur" style="--bolum:#57C08A">
          <div class="op-bas">${esya("tezgah",{ik:"factory",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Yeni i\u015Fletme")}</p><h2>${\u00E7("\u0130\u015Fletme kur")}</h2></di\
v></div>
          <p class="op-not">${\u00E7("\u015Eimdilik en \xE7ok {n} i\u015Fletme y\xF6netebilirsin.",{n:Number(p.maxActiveCompaniesStart)})}</p></section>`;const yer=v.o.character.location,kredi=kredim(),
avantaj=bolgeAvantaji(yer),b=bilgi(`<p>${\u00E7("\u0130\u015Fletme bulundu\u011Fun b\xF6lgede kurulur. Kurulu\u015F bedeli <b>{kr} kredi</b>.",{kr:kr(p.companyFoundingFeeCr)})}
          ${\u00E7("G\xFCnde en \xE7ok {n} birim \xE7al\u0131\u015Fma.",{n:Number(p.companyCapacityUnitsPerDay)})}</p>`,{etiket:\u00E7("Kurman\u0131n ayr\u0131nt\u0131s\u0131")});return`<section class\
="op isletme-kur" id="isletme-kur" style="--bolum:#57C08A">
        <div class="op-bas">${esya("tezgah",{ik:"factory"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Yeni i\u015Fletme")} \xB7 ${esc(bolgeAdi(yer))}</p><h2>${\u00E7("\u0130\u015Fletme kur")}\
</h2></div>${b.dugme}</div>
        ${b.kutu}
        <div class="op-govde">
          <div class="op-sayi"><small>${\u00E7("Kurulu\u015F bedeli")}</small><b><span data-say="${Number(p.companyFoundingFeeCr)}" data-bicim="kr">${kr(p.companyFoundingFeeCr)}</span></b><small>${\u00E7(
"kredi")}</small></div>
          <div class="op-sayi"><small>${\u00E7("\xC7antanda")}</small><b><span data-say="${Number(kredi)}" data-bicim="kr">${kr(kredi)}</span></b><small>${\u00E7("kredi")}</small></div>
        </div>
        ${kredi<p.companyFoundingFeeCr?`<p class="op-not">${ikon("circle-alert")}${\u00E7("Kasanda {kr} kredi var; \xF6nce \xE7al\u0131\u015F\u0131p biriktir.",{kr:kr(kredi)})}</p>`:""}
        ${Object.keys(avantaj).length?`<p class="op-not isletme-avantaj">${ikon("sparkles")}<span>${\u00E7("Bu b\xF6lgenin avantaj\u0131: {liste}.",{liste:Object.entries(avantaj).map(([u,n])=>`${esc(varlikAdi(
u+"@1"))} ${\u00E7("+%{n}",{n:Number(n)})}`).join(", ")})}</span></p>`:""}
        <div class="tarif-izgara" role="radiogroup" aria-label="${\u00E7("Tarif")}">${(v.ek.recipes??[]).map(r=>{const av=p.regionAdvantageRecipes.includes(r.id)?avantaj[r.out[0]]:null;return`<label c\
lass="tarif-sec"><input type="radio" name="tarif" value="${esc(r.id)}"${secTarif===r.id?" checked":""}>
            <img src="${esc(isletmeResmi(r.id))}" alt="" loading="lazy">
            <span><b>${esc(tarifAdi({data:{economy:v.ek}},r.id))}</b><span class="kucuk">${esc(TUR_AD[p.recipeKinds[r.id]]??"")} \xB7 ${esc(tarifMetni(r))}</span>
              <span class="kucuk">${\u00E7("{n} birim",{n:Number(r.work)})}${av?" \xB7 "+\u00E7("bu b\xF6lgede +%{n}",{n:Number(av)}):""}${r.minSkill?" \xB7 "+esc(ustaIsci(r)):""}</span></span></label\
>`}).join("")}</div>
        <form class="form" id="kur-form" novalidate>
          <label class="alan"><span>${\u00E7("\u0130\u015Fletmenin ad\u0131")}</span><input name="ad" minlength="3" maxlength="40" autocapitalize="words" placeholder="${\u00E7("\xF6r. Marmara Lif Bah\xE7esi")}\
"></label>
          <div class="form-mesaj"></div>
          <button class="dugme altin op-cta" type="submit" ${kredi<p.companyFoundingFeeCr?"disabled":""}>${ikon("factory")}${\u00E7("Kur ({kr} kredi)",{kr:kr(p.companyFoundingFeeCr)})}</button>
        </form></section>`}function arsaTarifi(){if(secTarif&&tarif(secTarif))return tarif(secTarif);const av=bolgeAvantaji(v.o.character.location),l=v.ek.recipes??[];return l.find(r=>v.ek.production.
regionAdvantageRecipes.includes(r.id)&&av[r.out[0]])??l.find(r=>r.id==="tarla")??l[0]??null}const arsaYazi=r=>r?`<b>${esc(tarifAdi({data:{economy:v.ek}},r.id))}</b><span>${esc(tarifMetni(r))}</span>`:
"";function arsaHtml(){const r=arsaTarifi();return`<section class="kart isletme-arsa-kart" id="isletme-arsa"><div class="isletme-arsa" style="background-image:url('${esc(isletmeResmi(r?.id))}')">
        <p class="isletme-arsa-yazi"><small>${secTarif?\u00E7("Kuraca\u011F\u0131n i\u015Fletme"):\u00E7("Arsan haz\u0131r")}</small>${arsaYazi(r)}</p></div></section>`}const yerModu=()=>document.body.
classList.contains("yer-modu")&&matchMedia("(orientation: landscape)").matches;function odakYaz(){const p=$(".yer-paneller",kap);if(!yerModu()||!p){sahneKart.odak(-1,1);return}sahneKart.odak(...acikPay(
p))}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);function secimYaz(){const co=seciliIsletme(),ad=$(".yer-ust .yer-ad b",kap);ad&&co&&(ad.textContent=co.name);for(const b of $$(
"[data-sahne-sec]",kap))b.setAttribute("aria-pressed",String(b.dataset.sahneSec===co?.company_id))}function ciz(){const kayma=$(".yer-paneller",kap)?.scrollTop??0,yer=v.o.character.location,co=seciliIsletme(),
usta=ustaSozu();if(kap.innerHTML=`<div class="sayfa yer-ekran isletme-yer-ekran" id="isletme-ekran" style="--bolum:${ISLETME_BOLUM}">
        ${yerUstHtml({ust:\u00E7("\u0130\u015Fletmelerin \xB7 {yer}",{yer:bolgeAdi(yer)}),ad:co?.name??\u00E7("\u0130\u015Fletme kur"),kapi:""})}
        <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("\u015Eehrim \xB7 \xDCretim")}</p><h1 class="b1">${\u00E7("\u0130\u015Fletmelerin")}</h1>
          <p class="aciklama">${\u00E7("\xC7al\u0131\u015Fanlar ilan\u0131na gelir: \xFCcret i\u015Fletmenin kasas\u0131ndan, malzeme deposundan ayr\u0131l\u0131r. \u0130\u015F bitince \xFCr\xFCn depoya girer; \xE7ekip pazarda satars\u0131n.")}\
</p></div></div>
        ${YerRehberi.html("cemal",usta,yr)}
        ${v.isletmeler.length?'<div id="isletme-yer"></div>':arsaHtml()}
        <div class="izgara iki yer-paneller">${v.isletmeler.length?`<div class="yigin">${v.isletmeler.map(isletmePanel).join("")}</div>`:""}<div class="yigin${v.isletmeler.length?"":" isletme-kur-tam"}\
">${kurPanel()}</div></div>
      </div>`,v.isletmeler.length?($("#isletme-yer",kap)?.replaceWith(sahneKart.el),sahneKart.yaz({isletmeler:v.isletmeler,kurallar:{data:{economy:v.ek}},ozet:v.o,asker:Durum.v.askerlik,gorunus})):sahneKart.
yaz({isletmeler:[]}),kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=kayma)}yerUstBagla(kap),YerRehberi.bagla(kap,yr,{eylem:()=>ustaEylem(usta.eylem)}),bagla(),secimYaz(),OyunDili.canlandir($(
"#isletme-ekran",kap),{ilk:ilkCizim}),ilkCizim=!1,requestAnimationFrame(odakYaz)}function bagla(){const f=$("#kur-form",kap);f?.addEventListener("submit",async e=>{e.preventDefault();const yerM=$(".fo\
rm-mesaj",f),t=$("input[name=tarif]:checked",kap)?.value,ad=String(new FormData(f).get("ad")??"").trim().replace(/\s+/g," ");if(!t){yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<spa\
n>${\u00E7("\xD6nce bir tarif se\xE7.")}</span></div>`;return}if(ad.length<3||ad.length>40){yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${\u00E7("Ad 3\u201340 karakter olmal\u0131.")}\
</span></div>`;return}const d=$("button[type=submit]",f);d.disabled=!0;try{await Sunucu.yap("company_create",{p_name:ad,p_recipe_id:t}),tost(\u00E7("\u0130\u015Fletmen kuruldu. Kasaya kredi koyup i\u015F ilan\u0131 a\xE7."),
"factory"),secTarif=null,await tazele()}catch(err){yerM.innerHTML=`<div class="hata-kutusu">${ikon("circle-alert")}<span>${esc(hataMetni(err))}</span></div>`,d.disabled=!1}});for(const r of $$("input[\
name=tarif]",kap))r.addEventListener("change",()=>{secTarif=r.value;const a=$("#isletme-arsa .isletme-arsa",kap),t=tarif(secTarif);if(!a||!t)return;a.style.backgroundImage=`url('${isletmeResmi(t.id)}'\
)`;const y=$(".isletme-arsa-yazi",a);y&&(y.innerHTML=`<small>${esc(\u00E7("Kuraca\u011F\u0131n i\u015Fletme"))}</small>${arsaYazi(t)}`),hareketAzalt||(a.classList.remove("degisti"),a.offsetWidth,a.classList.
add("degisti"))});for(const b of $$("[data-aktar]",kap))b.onclick=()=>aktar(...b.dataset.aktar.split("|"));for(const b of $$("[data-isletme-git]",kap))b.onclick=()=>Kabuk.git(b.dataset.isletmeGit);for(const b of $$(
"[data-uretim-insaat]",kap))b.onclick=()=>insaatAc();for(const b of $$("[data-ilan-ac]",kap))b.onclick=()=>ilanAc(b.dataset.ilanAc);for(const b of $$("[data-ilan-kapat]",kap))b.onclick=()=>islem("job_\
offer_close",{p_offer_id:b.dataset.ilanKapat},\u00E7("\u0130lan kapand\u0131."));for(const b of $$("[data-sahne-sec]",kap))b.onclick=()=>sahneKart.sec(b.dataset.sahneSec);for(const b of $$("[data-isle\
tme-kapat]",kap))b.onclick=()=>pencere({ust:\u00E7("\u0130\u015Fletme"),baslik:\u00E7("\u0130\u015Fletmeyi kapat"),govde:`<p class="aciklama">${\u00E7("A\xE7\u0131k ilanlar kapan\u0131r; kasadaki kredi ve depodaki\
 her \u015Fey senin \xE7antana ge\xE7er. S\xFCren i\u015F varken kapanmaz. Kurulu\u015F bedeli geri gelmez.")}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Kapat"),sinif:"mercan",is:()=>islem("\
company_close",{p_company_id:b.dataset.isletmeKapat},\u00E7("\u0130\u015Fletme kapand\u0131; kasas\u0131 ve deposu \xE7antana ge\xE7ti."))}]})}function aktar(id,yon,tur){const co=v.isletmeler.find(x=>x.
company_id===id),r=tarif(co.recipe_id);if(tur!=="CR"&&v.sahibi(co.region_id)!==v.sahibi(v.o.character.location)){pencere({ust:co.name,baslik:yon==="in"?\u00E7("Depoya malzeme koy"):\u00E7("Depodan \xFCr\xFC\
n \xE7ek"),govde:`<p class="aciklama">${\u00E7("\u0130\u015Fletmen ba\u015Fka bir \xFClkede ({ulke}). Mal bir \xFClkenin i\xE7inde hemen, \xFClkeler aras\u0131nda kargoyla gider; s\xFCre ve navlun \u015Eehrim \u2192 Depo'da g\xF6r\xFCn\xFCr.",
{ulke:esc(ulkeAdi(v.sahibi(co.region_id)))})}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Kargoyla g\xF6nder"),sinif:"altin",ikon:"truck",is:()=>{try{sessionStorage.setItem("civora.depo",JSON.
stringify(yon==="in"?{kaynak:"bag",hedef:"c:"+id}:{kaynak:"c:"+id,hedef:"bag"}))}catch{}Kabuk.git("sehir/depo")}}]});return}let secenek;tur==="CR"?secenek=[["CR",\u00E7("Kredi")]]:yon==="in"?secenek=Object.
keys(r.inputs??{}).map(u=>[u+"@1",varlikAdi(u+"@1")]):secenek=co.balances.filter(b=>b.asset!=="CR"&&b.amount-b.held>0).map(b=>[b.asset,varlikAdi(b.asset)]);const elde=varlik=>yon==="in"?varlik==="CR"?
v.o.balances.find(b=>b.asset==="CR")?.spendable??0:Durum.stok(varlik):(()=>{const b=kasa(co,varlik);return b.amount-b.held})();pencereForm({ust:co.name,baslik:yon==="in"?tur==="CR"?\u00E7("Kasaya kred\
i koy"):\u00E7("Depoya malzeme koy"):tur==="CR"?\u00E7("Kasadan kredi \xE7ek"):\u00E7("Depodan \xFCr\xFCn \xE7ek"),onayAd:yon==="in"?\u00E7("Koy"):\u00E7("\xC7ek"),onayIkon:tur==="CR"?"coins":"package",
govde:`${secenek.length>1||tur!=="CR"?`<label class="alan"><span>${\u00E7("Ne")}</span><select name="varlik">${secenek.map(([a,ad])=>`<option value="${esc(a)}">${esc(ad)} (${tur==="CR"?kr(elde(a)):sayi(
elde(a))} ${yon==="in"?\u00E7("\xE7antada"):\u00E7("depoda")})</option>`).join("")}</select></label>`:'<input type="hidden" name="varlik" value="CR">'}
          <label class="alan"><span>${tur==="CR"?\u00E7("Tutar (kredi)"):\u00E7("Miktar")}</span><input name="miktar" inputmode="${tur==="CR"?"decimal":"numeric"}" required></label>
          <p class="kucuk">${tur==="CR"?yon==="in"?\u00E7("\xC7antanda {kr} kredi var.",{kr:kr(elde("CR"))}):\u00E7("Kasada {kr} kredi var.",{kr:kr(elde("CR"))}):r&&yon==="in"?\u00E7("Bir i\u015F i\xE7in gere\
ken: {liste}.",{liste:esc(Object.entries(r.inputs??{}).map(([u,n])=>`${sayi(n)} ${varlikAdi(u+"@1")}`).join(", "))}):""}</p>`,is:async d=>{const varlik=String(d.get("varlik")??"CR"),miktar=varlik==="C\
R"?krediAlt(d.get("miktar")):adetAl(d.get("miktar"));if(!(miktar>0))throw new Error(varlik==="CR"?\u00E7("Tutar\u0131 kredi olarak yaz."):\u00E7("Miktar\u0131 denetle."));if(miktar>elde(varlik))throw new Error(
\u00E7("O kadar yok."));await Sunucu.yap("company_transfer",{p_company_id:id,p_direction:yon,p_asset:varlik,p_amount:miktar}),tost(yon==="in"?\u00E7("\u0130\u015Fletmeye aktar\u0131ld\u0131."):\u00E7(
"\xC7antana aktar\u0131ld\u0131."),tur==="CR"?"coins":"package"),await tazele()}})}function ilanAc(id){const co=v.isletmeler.find(x=>x.company_id===id),r=tarif(co.recipe_id),vergiPpm=vergiOrani(co.region_id),
sistem=v.ek.production.systemJobWageCr*r.work;pencereForm({ust:co.name,baslik:\u00E7("\u0130\u015F ilan\u0131 a\xE7"),onayAd:\u00E7("\u0130lan\u0131 a\xE7"),onayIkon:"megaphone",govde:`<p class="acikl\
ama">${\u00E7("Bir i\u015F {n} birim \xE7al\u0131\u015Fmad\u0131r ({dk} dakika). \xDCcret kabul an\u0131nda kasandan ayr\u0131l\u0131r; maa\u015F vergisi ({oran}) \xE7al\u0131\u015Fan\u0131n \xFCcretinden kesilir.",
{n:Number(r.work),dk:Number(r.work*v.ek.workUnitMinutes),oran:ppmYuzde(vergiPpm)})}
            ${\u00E7("Kar\u015F\u0131la\u015Ft\u0131rma: devletin sistem i\u015Fi ayn\u0131 s\xFCreye {kr} kredi \xF6der.",{kr:kr(sistem)})}</p>
          <div class="izgara" style="grid-template-columns:1fr 1fr;gap:12px">
            <label class="alan"><span>${\u00E7("\u0130\u015F ba\u015F\u0131 \xFCcret (kredi)")}</span><input name="ucret" inputmode="decimal" required value="${kr(Math.round(sistem*1.1))}"></label>
            <label class="alan"><span>${\u00E7("Ka\xE7 ki\u015Fi")}</span><input name="yer" inputmode="numeric" required value="2"></label>
          </div>
          <p class="kucuk" id="ilan-ozet"></p>`,is:async d=>{const ucret=krediAlt(d.get("ucret")),yer=adetAl(d.get("yer"));if(!(ucret>0))throw new Error(\u00E7("\xDCcreti kredi olarak yaz."));if(!(yer>=
1&&yer<=1e3))throw new Error(\u00E7("Ki\u015Fi say\u0131s\u0131 {min}\u2013{max} olmal\u0131.",{min:1,max:1e3}));await Sunucu.yap("job_offer_create",{p_company_id:id,p_wage:ucret,p_slots:yer}),tost(\u00E7(
"\u0130lan\u0131n a\xE7\u0131ld\u0131; bu b\xF6lgedekiler \xC7al\u0131\u015F ekran\u0131nda g\xF6r\xFCr."),"megaphone"),await tazele()}});const ozetYaz=()=>{const f=$(".perde form");if(!f)return;const ucret=krediAlt(
$("input[name=ucret]",f).value),yer=adetAl($("input[name=yer]",f).value),cr=kasa(co,"CR");$("#ilan-ozet").textContent=ucret>0&&yer>0?\u00E7("\xC7al\u0131\u015Fana vergiden sonra {net} kredi. {n} ki\u015Fi i\xE7in kasada {\
gerek} kredi gerekir (\u015Fu an {var}).",{net:kr(ucret-Math.floor(ucret*vergiPpm/1e6)),n:yer,gerek:kr(ucret*yer),var:kr(cr.amount-cr.held)}):""};for(const g of $$(".perde input"))g.addEventListener("\
input",ozetYaz);ozetYaz()}async function islem(fn,args,mesaj){try{await Sunucu.yap(fn,args),tost(mesaj,"factory")}catch(e){tost(hataMetni(e),"circle-alert")}await tazele()}const tazele=tazeleyici(async()=>{
await yukle(),ciz()});await yukle(),ciz();const b1=Durum.dinle("olay",({olay})=>{/^job\./.test(olay)&&tazele()});return()=>{b1(),sahneKart.kapat(),YerRehberi.birak(yr),removeEventListener("resize",boyutDinle)}}}),
Parcalar.tamam("ek_29_uretim","2026-12-24-bbe4680c-6e8f0ff2");
