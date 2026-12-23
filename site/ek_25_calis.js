// Civora istemcisi 2026-12-23-900d65ab-4b542b4 (ek_25_calis.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/is",{async ac(kap){let durdur=()=>{},birimler=1,depoAdet=1;const atolye=AtolyeSahnesi.ac(),isletmeKart=IsletmeSahnesi.ac({calisan:!0});let veri=null,nabiz=null,gorunus,isletme=null;
async function yukle(){const[is,ilan,depo,kurallar,hatlar,nb,bak,,onarim,sirketler,insaat]=await Promise.all([Sunucu.cagir("my_work"),Sunucu.cagir("job_offers"),Sunucu.cagir("depot_status"),Durum.kurallar(),
Sunucu.cagir("coop_map").catch(()=>null),Sunucu.cagir("city_pulse").catch(()=>null),gorunus===void 0?Sunucu.cagir("my_look").catch(()=>null):null,Durum.askerlik(),Sunucu.cagir("repair_status").catch(()=>null),
Sunucu.cagir("my_companies").catch(()=>null),Sunucu.cagir("construction_board").catch(()=>null)]);nb&&(nabiz=nb),gorunus===void 0&&(gorunus=bak?.look??null),isletme=is.active?.kind==="company"&&is.active.
company_id?await Sunucu.cagir("company_live",{p_company:is.active.company_id}).catch(()=>null):null;const yer=Durum.v.ozet?.character?.location,santiyeler=(hatlar?.lines??[]).filter(l=>l.status==="bui\
lding"&&(l.region_a===yer||l.region_b===yer));return{is,ilan,depo,kurallar,santiyeler,onarim,sirketler,insaat}}const atolyeYaz=()=>{veri&&!isletme&&atolye.yaz({is:veri.is,depo:veri.depo,nabiz,gorunus,
ozet:Durum.v.ozet,asker:Durum.v.askerlik})};function yerOdakla(ne){const y=isYeri(ne)??isYeri("is"),hedef=$(y.panel,kap);if(!hedef)return;hedef.scrollIntoView({behavior:hareketAzalt?"auto":"smooth",block:"\
center"});const d=$(y.odak,hedef);hedef.classList.remove("vurgu-yan"),hedef.offsetWidth,hedef.classList.add("vurgu-yan"),d?.focus({preventScroll:!0});for(const b of $$("[data-is-yer]",kap))b.setAttribute(
"aria-pressed",String(b.dataset.isYer===y.id))}atolye.dinle("git",ne=>yerOdakla(ne));let ilkCizim=!0;const yerModu=()=>document.body.classList.contains("yer-modu")&&matchMedia("(orientation: landscape\
)").matches;function odakYaz(){const p=$(".yer-paneller",kap);if(!yerModu()||!p){atolye.odak(-1,1),isletmeKart.odak(-1,1);return}const sol=p.getBoundingClientRect().left-12;atolye.odak(-1,Math.max(-.3,
Math.min(1,sol/Math.max(1,innerWidth)*2-1))),isletmeKart.odak(-1,Math.max(-.3,Math.min(1,sol/Math.max(1,innerWidth)*2-1)))}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);function ciz({
is,ilan,depo,kurallar,santiyeler,onarim,sirketler,insaat}){veri={is,depo},durdur();const birimDk=kurallar.data.economy.workUnitMinutes??30,bugun=Number(is.units_today),sinir=Number(is.daily_cap),kalanBirim=vardiyaSiniri(
is),oran=sporIsOrani();birimler=Math.max(1,Math.min(birimler,kalanBirim||1));const ak=is.active,sistem=ak?.kind==="system",net=Number(ilan.system_job.wage_net_per_unit??0),{esya,halka,bilgi}=OyunDili,
yer=bolgeAdi(Durum.v.ozet?.character?.location??ilan.region_id),isBilgi=bilgi(`<p>${\u00E7("\u0130\u015F sunucuda s\xFCrer; uygulamay\u0131 kapatsan da biter, \xFCcretin hesab\u0131na ge\xE7er.")}</p>\

        ${ak?`<p>${Number(ak.gym_ppm)>0?\u00E7("{n} birim ({dk} dakika; atletik seviyenle {o} k\u0131sa). Bitince <b>{kr} kredi</b> (vergiden sonra) hesab\u0131na ge\xE7er.",{n:Number(ak.work_units),dk:vardiyaDkYaz(
(Date.parse(ak.ends_at)-Date.parse(ak.starts_at))/6e4),o:ppmYuzde(ak.gym_ppm),kr:kr(ak.pay_net??ak.wage_net)}):\u00E7("{n} birim ({dk} dakika). Bitince <b>{kr} kredi</b> (vergiden sonra) hesab\u0131na ge\xE7e\
r.",{n:Number(ak.work_units),dk:ak.work_units*birimDk,kr:kr(ak.pay_net??ak.wage_net)})}
            ${Number(ak.bonus)>0?\u00E7("\xC7eki\xE7teki iyi oyunun primi ({kr} kredi) bu \xFCcrete dahil.",{kr:kr(Number(ak.pay_net??0)-Number(ak.wage_net??0))}):""}
            ${ak.output_asset?\u00E7("\u0130\u015Fletme {n} {urun} \xFCretecek.",{n:Number(ak.output_qty),urun:esc(varlikAdi(ak.output_asset))}):""}</p>`:kalanBirim<=0?`<p>${\u00E7("Bug\xFCnk\xFC i\u015F hakk\u0131n\u0131\
 doldurdun. Yar\u0131n yeniden \xE7al\u0131\u015Fabilirsin.")}</p>`:`<p>${\u00E7("\xDClkenin sistem i\u015Fi her zaman a\xE7\u0131k: birim ba\u015F\u0131na <b>{kr} kredi</b> (vergiden sonra).",{kr:kr(
net)})}
            ${ilan.system_job.budget_left!=null?\u00E7("Bug\xFCn sistem i\u015Finin kalan b\xFCt\xE7esi {kr} kredi.",{kr:kr(ilan.system_job.budget_left)}):""}</p>`}
        ${is.ration_left!=null?`<p>${\u00E7("Kalan tay\u0131n\u0131n {n} koli. Sistem i\u015Fi \xF6nce bu hakk\u0131, bitince \xE7antandaki erza\u011F\u0131 kullan\u0131r.",{n:Number(is.ration_left)})}\
</p>`:""}`,{etiket:\u00E7("\u0130\u015Fin ayr\u0131nt\u0131s\u0131")}),birimHalka=k=>halka(k,{ic:`${sayi(bugun)}<i>/${sayi(sinir)}</i>`,alt:\u00E7("birim bug\xFCn"),etiket:\u00E7("Bug\xFCn {n} / {en} bir\
im \xE7al\u0131\u015Ft\u0131n",{n:sayi(bugun),en:sayi(sinir)})});let govde;if(ak){const odeme=Number(ak.pay_net??ak.wage_net??0),prim=Number(ak.bonus)>0?Number(ak.pay_net??0)-Number(ak.wage_net??0):0;
govde=`<div class="op-govde">
            ${halka(yolOrani(Date.parse(ak.starts_at),Date.parse(ak.ends_at),Date.now()),{ic:`<span data-bitis="${esc(ak.ends_at)}" data-kisa></span>`,alt:\u00E7("kald\u0131"),bas:ak.starts_at,son:ak.
ends_at,etiket:\u00E7("Vardiyan\u0131n ge\xE7en pay\u0131")})}
            <div class="op-sayi"><small>${\u00E7("Bitince hesab\u0131na")}</small><b>+<span data-say="${odeme}" data-bicim="kr">${kr(odeme)}</span></b><small>${\u00E7("kredi, vergiden sonra")}</small>\
</div>
          </div>
          <div class="op-satir">
            <span class="op-cip">${ikon("timer")}${\u00E7("{n} birim \xB7 {dk} dk",{n:sayi(ak.work_units),dk:vardiyaDkYaz((Date.parse(ak.ends_at)-Date.parse(ak.starts_at))/6e4)})}</span>
            ${prim>0?`<span class="op-cip altin">${esya("sikke",{ik:"coins",sinif:"kucuk"})}${\u00E7("\xC7eki\xE7 primi +{kr}",{kr:kr(prim)})}</span>`:""}
            ${ak.output_asset?`<span class="op-cip">${ikon("package")}${\u00E7("{n} {urun}",{n:sayi(ak.output_qty),urun:esc(varlikAdi(ak.output_asset))})}</span>`:""}
          </div>`}else kalanBirim<=0?govde=`<div class="op-govde">${birimHalka(1)}
            <div class="op-sayi"><small>${\u00E7("Bug\xFCnk\xFC hakk\u0131n doldu")}</small><b>${\u00E7("Yar\u0131n")}</b><small>${\u00E7("yeniden \xE7al\u0131\u015Fabilirsin")}</small></div></div>`:govde=
`<div class="op-govde">${birimHalka(bugun/Math.max(1,sinir))}
            <div class="op-sayi"><small>${\u00E7("Birim ba\u015F\u0131na")}</small><b><span data-say="${net}" data-bicim="kr">${kr(net)}</span></b><small>${\u00E7("kredi \xB7 {dk} dakika",{dk:vardiyaDkYaz(
vardiyaDk(1,birimDk,oran))})}</small></div>
          </div>
          <div class="op-satir">
            <div class="op-adim"><button type="button" id="b-eksi" aria-label="${\u00E7("Azalt")}">${ikon("minus")}</button><input id="b-sayi" type="number" min="1" max="${kalanBirim}" step="1" value=\
"${birimler}" inputmode="numeric" aria-label="${\u00E7("Birim")}">
              <button type="button" id="b-arti" aria-label="${\u00E7("Art\u0131r")}">${ikon("plus")}</button></div>
            <span class="op-ozet" id="b-bilgi">${\u00E7("{dk} dakika \xB7 {kr} kredi",{dk:vardiyaDkYaz(vardiyaDk(birimler,birimDk,oran)),kr:kr(birimler*net)})}</span>
          </div>
          ${sporIsOrani()>0?`<p class="op-cip" id="is-spor">${ikon("dumbbell")}${esc(\u00E7("Atletik seviyenle {o} k\u0131sa",{o:ppmYuzde(sporIsOrani())}))}</p>`:""}
          <p class="kucuk">${\u00E7("Bir vardiyada en \xE7ok {n} birim se\xE7ebilirsin.",{n:kalanBirim})}</p>
          <button class="dugme altin op-cta cagir" id="sistem-is">${ikon("hammer")}${\u00E7("Sistem i\u015Fine ba\u015Fla")}</button>`;const isPanel=`<section class="op op-is" id="is-kart">
          <div class="op-bas">${esya("ors",{ik:"hammer"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Sistem i\u015Fi")}</p>
            <h2>${ak?sistem?\u00E7("Sistem i\u015Finde \xE7al\u0131\u015F\u0131yorsun"):\u00E7("\u0130\u015Fletmede \xE7al\u0131\u015F\u0131yorsun"):kalanBirim<=0?\u00E7("Bug\xFCnk\xFC hakk\u0131n doldu"):
\u00E7("Sistem i\u015Fine haz\u0131rs\u0131n")}</h2></div>${isBilgi.dugme}</div>
          ${isBilgi.kutu}${govde}
        </section>`,ilanPanel=!ak&&ilan.offers.length?`<section class="op op-ilan" id="is-ilanlar" style="--bolum:#D9A548">
          <div class="op-bas">${esya("ors",{ik:"factory",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\u0130\u015F ilanlar\u0131 \xB7 {yer}",{yer:esc(bolgeAdi(ilan.region_id))})}\
</p>
            <h2>${\u00E7("{n} i\u015Fletme i\u015F\xE7i ar\u0131yor",{n:sayi(ilan.offers.length)})}</h2></div></div>
          <div class="op-liste">${ilan.offers.map(o=>`<div class="op-liste-satir">
            <div><b>${esc(o.company_name)}</b><small>${esc(tarifAdi(kurallar,o.recipe_id))} \xB7 ${\u00E7("{n} birim \xB7 {yer} yer",{n:Number(o.work_units),yer:Number(o.slots_open)})}</small></div>
            <span class="op-fiyat">${kr(o.wage_net)}<small>${\u00E7("kr")}</small></span>
            ${o.company_id?`<button class="op-kucuk-dugme" type="button" data-isletme-rapor="${esc(o.company_id)}|${esc(o.company_name)}" aria-label="${esc(\u00E7("Raporla: {ad}",{ad:o.company_name}))}\
" title="${esc(\u00E7("Raporla"))}">${ikon("flag")}</button>`:""}
            <button class="dugme kucuk-d" data-ilan="${o.offer_id}">${\u00E7("Kabul et")}</button></div>`).join("")}</div>
          <p class="op-not">${\u00E7("\xDCcretler vergiden sonra.")}</p>
        </section>`:"",santiyePanel=santiyeler?.length?`<section class="op" id="calis-santiye" style="--bolum:#6FA3C9">
          <div class="op-bas">${esya("ors",{ik:"hammer",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Ortak hat \u015Fantiyesi \xB7 kamu i\u015Fi")}</p><h2>${\u00E7("Bu b\xF6lgede \
{n} \u015Fantiye",{n:sayi(santiyeler.length)})}</h2></div></div>
          <div class="op-liste">${santiyeler.map(l=>`<div class="op-liste-satir" data-calis-santiye="${esc(l.line_id)}">
            <div><b>${esc(hatAdi(l))}</b><small>${esc(hatTurAd(l.kind))} \xB7 ${esc(ulkeAdi(l.country_a))} \u2013 ${esc(ulkeAdi(l.country_b))}</small>
              <div class="cubuk" style="margin-top:6px"><i style="display:block;height:100%;width:${Math.round(Number(l.progress_ppm??0)/1e4)}%"></i></div></div>
            <button class="dugme kucuk-d" data-santiyeye="${esc(l.line_id)}">${ikon(HAT_TUR[l.kind]?.ik??"route")}${\u00E7("\u015Eantiyeye git")}</button></div>`).join("")}</div>
          <p class="op-not">${\u00E7("\u015Eantiye malzemeyi sabit fiyatla al\u0131r ve i\u015F birimi ba\u015F\u0131na \xFCcret \xF6der (kasadan, ba\u015Fta). Kimin ne verdi\u011Fi herkese a\xE7\u0131kt\u0131r.")}\
</p>
        </section>`:"",onarimPanel=onarim&&Number(onarim.damage_ppm)>0?`<section class="op" id="calis-onarim" style="--bolum:#C96A5B">
          <div class="op-bas">${esya("ors",{ik:"hammer",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("G\xF6n\xFCll\xFC i\u015F \xB7 {yer}",{yer:esc(bolgeAdi(onarim.region_id))})}\
</p><h2>${\u00E7("\u015Eehrin onar\u0131m\u0131")}</h2></div></div>
          <p class="op-not">${\u00E7("Sava\u015F bu \u015Fehirde {n} hasar b\u0131rakt\u0131; \u015Fehrin \xFCretim avantaj\u0131 ayn\u0131 oranda azald\u0131. Onar\u0131ma kat\u0131lan her i\u015F birimi hasar\u0131 {b} azalt\u0131r.",
{n:ppmYuzde(onarim.damage_ppm),b:ppmYuzde(onarim.per_unit_ppm??0)})}</p>
          ${onarimHtml(onarim,isgKural())}
        </section>`:"",depoBilgi=bilgi(`${depo.here?`<p>${\u00E7("Ba\u015Fkentte koli ba\u015F\u0131na <b>{kr} kredi</b>; ki\u015Fi ba\u015F\u0131 g\xFCnde {n} koli. Bug\xFCn kalan: <b>{kalan}</b>.",{
kr:kr(depo.unit_price),n:Number(depo.daily_cap),kalan:Number(depo.left_today)})}</p>`:`<p>${\u00E7("Devlet deposu yaln\u0131z ba\u015Fkentte. Ba\u015Fkente gidince buradan erzak alabilirsin.")}</p>`}
        <p>${\u00E7("Kamu sipari\u015Fiyle gelen mallar (m\xFChimmat, lojistik, metal\u2026) devlet deposunun kamu sto\u011Funda; sipari\u015Fin fiyat\u0131ndan al\u0131n\u0131r.")}
          <button class="baglanti" type="button" data-git-ekonomi>${\u00E7("Kamu sto\u011Fu (\xDClkem \u2192 Ekonomi)")}</button></p>`,{etiket:\u00E7("Deponun ayr\u0131nt\u0131s\u0131")}),depoPanel=`<\
section class="op op-depo" id="depo-kart" style="--bolum:#8DB255">
          <div class="op-bas">${esya("koli",{ik:"croissant"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("Devlet erzak deposu")}</p><h2>${\u00E7("Erzak al")}</h2></div>${depoBilgi.dugme}</div\
>
          ${depoBilgi.kutu}
          ${depo.here?`<div class="op-govde">
              <div class="op-sayi"><small>${\u00E7("Koli ba\u015F\u0131na")}</small><b><span data-say="${Number(depo.unit_price)}" data-bicim="kr">${kr(depo.unit_price)}</span></b><small>${\u00E7("kre\
di")}</small></div>
              <div class="op-sayi"><small>${\u00E7("Bug\xFCn kalan")}</small><b><span data-say="${Number(depo.left_today)}">${sayi(depo.left_today)}</span></b><small>${\u00E7("/ {n} koli",{n:sayi(depo.
daily_cap)})}</small></div>
            </div>
            <div class="op-satir">
              <div class="op-adim"><button type="button" id="d-eksi" aria-label="${\u00E7("Azalt")}">${ikon("minus")}</button><input id="d-sayi" value="${Math.min(depoAdet,Math.max(1,depo.left_today))}\
" inputmode="numeric" aria-label="${\u00E7("Koli")}">
                <button type="button" id="d-arti" aria-label="${\u00E7("Art\u0131r")}">${ikon("plus")}</button></div>
              <button class="dugme ikincil" id="depo-al" ${depo.left_today<=0?"disabled":""}>${ikon("croissant")}${\u00E7("Sat\u0131n al")}</button></div>`:`<p class="op-not">${ikon("map-pin")} ${\u00E7(
"Devlet deposu yaln\u0131z ba\u015Fkentte.")}</p>`}
        </section>`,kIs=isKapisi("sehir/uretim"),kIns=isKapisi("sehir/insaat"),isletmePanel=isletmePanelHtml(sirketler,kIs,kurallar),insaatPanel=insaatPanelHtml(insaat,kIns),kapaliYer={...!kIs.acik&&!(sirketler??
[]).length?{isletme:kIs.seviye}:{},...!kIns.acik&&!(insaat?.companies??[]).length?{insaat:kIns.seviye}:{}},yerAd=ak?sistem?\u00E7("Tezg\xE2h\u0131nda \xE7al\u0131\u015F\u0131yorsun"):\u00E7("Bug\xFCn i\u015Fl\
etmede \xE7al\u0131\u015F\u0131yorsun"):\u00E7("Tezg\xE2h\u0131n seni bekliyor"),kayma=$(".yer-paneller",kap)?.scrollTop??0;if(kap.innerHTML=`<div class="sayfa sayfa-dar yer-ekran" id="atolye-ekran" s\
tyle="--bolum:#E8743B">
        ${yerUstHtml({ust:\u00E7("Devlet at\xF6lyesi \xB7 {yer}",{yer:esc(yer)}),ad:yerAd,kapi:"atolye"})}
        <div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("\xC7al\u0131\u015F")}</p><h1 class="b1">${\u00E7("\u0130\u015F ve erzak")}</h1></div></div>
        <div id="atolye-yer"></div>
        <div class="izgara iki yer-paneller is-paneller">${isYerleriHtml(kapaliYer)}${isPanel}${ilanPanel}${isletmePanel}${insaatPanel}${santiyePanel}${onarimPanel}${depoPanel}</div>
      </div>`,isletme?($("#atolye-yer",kap)?.replaceWith(isletmeKart.el),isletmeKart.yaz({isletmeler:[isletme],kurallar,ozet:Durum.v.ozet,asker:Durum.v.askerlik,gorunus})):($("#atolye-yer",kap)?.replaceWith(
atolye.el),atolyeYaz()),kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=kayma)}yerUstBagla(kap),bagla({is,ilan,depo}),onarimBagla(kap,onarim,()=>tazele()),durdur=geriSay(kap,()=>tazele()),OyunDili.
canlandir($("#atolye-ekran",kap),{ilk:ilkCizim}),ilkCizim=!1,requestAnimationFrame(odakYaz)}function bagla({is,ilan,depo}){const kalan=vardiyaSiniri(is),sayac=(eksi,arti,giris,deger,ust,yaz)=>{const k=v=>{
const n=Math.max(1,Math.min(ust,Math.trunc(Number(v))||1));giris.value=String(n),eksi.disabled=n<=1,arti.disabled=n>=ust,yaz(n)};k(deger),eksi.onclick=()=>k(Number(giris.value)-1),arti.onclick=()=>k(Number(
giris.value)+1),giris.onchange=()=>k(giris.value)};if($("#b-sayi",kap)){const ek=Durum.v.kurallar.data.economy;sayac($("#b-eksi",kap),$("#b-arti",kap),$("#b-sayi",kap),birimler,kalan,n=>{birimler=n,$(
"#b-bilgi",kap).textContent=\u00E7("{dk} dakika \xB7 {kr} kredi",{dk:vardiyaDkYaz(vardiyaDk(n,ek.workUnitMinutes??30,sporIsOrani())),kr:kr(n*ilan.system_job.wage_net_per_unit)})})}$("#d-sayi",kap)&&sayac(
$("#d-eksi",kap),$("#d-arti",kap),$("#d-sayi",kap),depoAdet,Math.max(1,depo.left_today),n=>{depoAdet=n}),$("#sistem-is",kap)?.addEventListener("click",()=>{const mk=Durum.v.kurallar?.data?.minigame;if(typeof CekicOyunu!=
"object"||!mk?.cekic){islem("system_job_start",{p_units:birimler},\u00E7("\u0130\u015Fe ba\u015Flad\u0131n. Bitince \xFCcretin hesab\u0131na ge\xE7ecek."),"briefcase-business");return}const ek=Durum.v.
kurallar.data.economy;CekicOyunu.ac({birim:birimler,dakika:vardiyaDk(birimler,ek.workUnitMinutes??30,sporIsOrani()),ucretNet:birimler*Number(ilan.system_job.wage_net_per_unit??0),kural:mk,gorunus,sonra:()=>{
Durum.ozet().catch(()=>{}),tazele()}})});for(const b of $$("[data-ilan]",kap))b.onclick=()=>islem("job_accept",{p_offer_id:b.dataset.ilan},\u00E7("\u0130\u015Fe ba\u015Flad\u0131n."),"factory");for(const b of $$(
"[data-isletme-rapor]",kap))b.onclick=()=>{const[id,ad]=b.dataset.isletmeRapor.split("|");raporla({tur:"company",ref:id,ad})};for(const b of $$("[data-git-ekonomi]",kap))b.onclick=()=>Kabuk.git("ulke/\
ekonomi");$("#depo-al",kap)?.addEventListener("click",()=>islem("depot_buy",{p_qty:Number($("#d-sayi",kap).value)||1},\u00E7("Erzak \xE7antana kondu."),"croissant"));for(const b of $$("[data-santiyeye\
]",kap))b.onclick=()=>santiyeyeGit(b.dataset.santiyeye);for(const b of $$("[data-is-yer]",kap))b.onclick=()=>yerOdakla(b.dataset.isYer);$("[data-is-isletme]",kap)?.addEventListener("click",()=>Kabuk.git(
"sehir/uretim")),$("[data-is-insaat]",kap)?.addEventListener("click",()=>typeof insaatAc=="function"?insaatAc():Kabuk.git("sehir/insaat"))}async function islem(fn,args,mesaj,ik,askerlik=!1){for(const b of $$(
"button",kap))b.disabled=!0;try{await Sunucu.yap(fn,args),tost(mesaj,ik),await Promise.all([Durum.ozet(),askerlik?Durum.askerlik():null])}catch(e){tost(hataMetni(e),"circle-alert")}await tazele()}async function tazele(){
try{ciz(await yukle())}catch(e){tost(hataMetni(e),"circle-alert")}}ciz(await yukle());const b1=Durum.dinle("olay",({olay})=>{/^(job\.|repair\.|construction\.)/.test(olay)&&tazele()}),nabizZaman=setInterval(
async()=>{if(document.visibilityState!=="visible")return;const nb=await Sunucu.cagir("city_pulse").catch(()=>null);nb&&(nabiz=nb,atolyeYaz())},6e4);return()=>{durdur(),b1(),clearInterval(nabizZaman),removeEventListener(
"resize",boyutDinle),atolye.kapat(),isletmeKart.kapat()}}}),Parcalar.tamam("ek_25_calis","2026-12-23-900d65ab-4b542b4");
