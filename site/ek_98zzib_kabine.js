// Civora istemcisi 2026-12-28-0f84fa32-440ec03b (ek_98zzib_kabine.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("ulke/kabine",{async ac(kap){let k=null,durdur=()=>{},kapandi=!1,secili=null,adaylar=null,arama={q:"",sonuc:null},vurgu=null,acikSatir=null,defterSuz="",defterTum=!1;const sahne=KabineSahne.
ac(),yr=YerRehberi.durum(),tanisti=yerTanisti("kabine");yerTanis("kabine");let ilkCizim=!0,ilkIpucu=null,ipucuDegisti=!1;async function yukle(){[k]=await Promise.all([Sunucu.cagir("cabinet_view"),Durum.
ozet()]),secili&&(!k.enabled||k.role!=="president"||(k.ministries??[]).some(x=>x.ministry===secili&&(x.minister||x.offer)))&&(secili=null,arama={q:"",sonuc:null})}function rizaSozu(){const ic=kabineRizaSozu(
k);if(ilkIpucu??=ic.soz,ic.soz!==ilkIpucu&&(ipucuDegisti=!0),ipucuDegisti)return ic;const u=yerelUlke(Durum.v.ozet?.character?.location)??rehberUlke,once=tanisti?yerelSelam(yerelAn(yerelSaatDilimi(u)).
saat):\u00E7("Ho\u015F geldin! Buras\u0131 kabine odas\u0131: ba\u015Fkan be\u015F bakanl\u0131\u011Fa bakan atar, bakanlar masada oturur.");return{soz:yerSoz(tanisti,once,ic.soz),eylem:ic.eylem}}const bakanlik=m=>(k.
ministries??[]).find(x=>x.ministry===m)??{ministry:m},partiCip=ad=>ad?` <span class="cip kucuk-cip" style="${partiCipBicem(ad)}">${esc(ad)}</span>`:"";function teklifHtml(){const f=k.offer;if(!f)return"";
const b=KABINE_BAKANLIK[f.ministry]??{};return`<section class="op kabine-teklif" id="kabine-teklif" data-teklif="${esc(f.offer_id)}" style="--renk:${b.renk??KABINE_BOLUM}">
        ${opBasHtml("kabine_teklif",b.ik??"briefcase-business",\u00E7("Bakanl\u0131k teklifi"),esc(bakanlikTamAdi(f.ministry)))}
        <p class="aciklama">${\u00E7("Ba\u015Fkan {ad} sana {bakanlik} teklif etti.",{ad:`<b>${esc(f.president??"")}</b>`,bakanlik:esc(bakanlikTamAdi(f.ministry))})}</p>
        <p class="kucuk">${esc(b.alan??"")}</p>
        ${f.parliament?`<p class="op-not">${ikon("triangle-alert")}<span>${esc(\u00E7("Kabul edersen milletvekilli\u011Fin biter; sandalyen listende s\u0131radakine ge\xE7er. Bakanl\u0131ktan ayr\u0131l\u0131nca geri d\xF6nmez."))}\
</span></p>`:""}
        <p class="kucuk">${\u00E7("Yan\u0131t i\xE7in kalan s\xFCre")} \xB7 <b data-bitis="${esc(f.expires_at)}"></b></p>
        <div class="oneri-dugmeler">
          <button class="dugme op-cta cagir" type="button" id="kabine-kabul">${ikon("check")}${\u00E7("Kabul et")}</button>
          <button class="dugme ikincil" type="button" id="kabine-ret">${ikon("x")}${\u00E7("Reddet")}</button>
        </div>
      </section>`}function satirHtml(x){const b=KABINE_BAKANLIK[x.ministry]??{tam:x.ministry,ik:"briefcase-business",renk:"#5C6B7A",alan:""},ben=k.role==="president",bakan=x.minister,ac=acikSatir===x.
ministry,simge=(ozellik,ik,ad)=>`<button class="op-kucuk-dugme kabine-simge" type="button" ${ozellik} aria-label="${esc(`${ad}: ${b.tam}`)}" title="${esc(ad)}">${ikon(ik)}</button>`;let alt,dugme="";bakan?
(alt=`<small class="kabine-bakan">${esc(bakan.name??\u00E7("Silinmi\u015F hesap"))}</small>`,ben?dugme=simge(`data-kabine-gorevden="${esc(x.ministry)}"`,"user-round-minus",\u00E7("G\xF6revden al")):bakan.
me&&(dugme=simge('id="kabine-istifa"',"door-open",\u00E7("G\xF6revden ayr\u0131l")))):x.offer?(alt=`<small>${x.offer.name?\u00E7("Teklif: {ad} \xB7 yan\u0131t bekleniyor",{ad:esc(x.offer.name)}):esc(\u00E7(
"Teklif bekliyor"))}</small>`,ben&&(dugme=simge(`data-kabine-geri="${esc(x.offer.offer_id)}"`,"undo-2",\u00E7("Geri al")))):(alt=`<small>${esc(bilgisayar()?\u00E7("Bo\u015F"):\u00E7("Bo\u015F \xB7 i\u015Fini ba\u015Fka\
n yapar"))}</small>`,ben&&(dugme=`<button class="dugme kucuk-d" type="button" data-kabine-teklif="${esc(x.ministry)}">${ikon("user-round-plus")}${\u00E7("Teklif et")}</button>`));const g=bakan?(k.censures??
[]).find(c=>c.ministry===x.ministry):null,gensoru=g?`<small class="kabine-gensoru" data-gensoru="${esc(g.motion_id)}">${ikon("gavel")}<span>${esc(\u00E7("Gensoru oylan\u0131yor: {e} evet, {h} hay\u0131r; kabul \
i\xE7in {n} evet",{e:Number(g.yes??0),h:Number(g.no??0),n:Number(g.required_yes??0)}))}</span></small>`:"",cipler=bakan?`${partiCip(bakan.party)}${bakan.from_parliament?` <span class="cip kucuk-cip">${esc(
\u00E7("milletvekiliydi"))}</span>`:""}`.trim():"";return`<div class="op-liste-satir kabine-satir${ac?" acik":""}${vurgu===x.ministry?" vurgu-yan":""}" data-bakanlik="${esc(x.ministry)}" data-dolu="${bakan?
"1":"0"}" data-teklif="${x.offer?"1":"0"}"${g?' data-gensoru="1"':""} style="--renk:${b.renk}">
        <button type="button" class="kabine-ac" data-kabine-ac="${esc(x.ministry)}" aria-expanded="${ac}" aria-controls="kabine-ayrinti-${esc(x.ministry)}">
          <span class="liste-ikon kabine-ik">${ikon(b.ik)}</span>
          <span class="kabine-yazi"><b>${esc(b.tam)}</b>${alt}</span></button>
        ${dugme}
        ${gensoru}
        <p class="kabine-ayrinti" id="kabine-ayrinti-${esc(x.ministry)}"${ac?"":" hidden"}>${cipler?`<span class="kabine-cipler">${cipler}</span>`:""}<span class="kabine-alan">${esc(b.alan)}</span></p\
></div>`}function listeHtml(){const dolu=(k.ministries??[]).filter(x=>x.minister).length;return`<section class="op kabine-liste" id="kabine-liste" data-dolu="${dolu}">
        ${opBasHtml("kabine","briefcase-business",\u00E7("Kabine"),\u00E7("{n}/5 bakanl\u0131k dolu",{n:dolu}))}
        ${k.president?`<p class="kucuk">${\u00E7("Ba\u015Fkan \xB7 {ad}",{ad:`<b>${esc(k.president.name??"")}</b>`})}${partiCip(k.president.party)}${k.role==="president"?" \xB7 "+\u00E7("son 24 saatte\
 {n}/{m} teklif",{n:Number(k.offers_used??0),m:Number(k.rule?.offersPerDay??10)}):""}</p>`:`<p class="op-not">${ikon("info")}<span>${esc(\u00E7("Ba\u015Fkanl\u0131k bo\u015F: kabine yok. Vek\xE2let eden bakan atayamaz."))}\
</span></p>`}
        <div class="op-liste">${(k.ministries??[]).map(satirHtml).join("")}</div>
      </section>`}function adayHtml(){if(!secili||k.role!=="president")return"";const liste=arama.sonuc??adaylar,b=KABINE_BAKANLIK[secili]??{};return`<section class="op kabine-aday" id="kabine-aday" d\
ata-secili="${esc(secili)}" style="--renk:${b.renk??KABINE_BOLUM}">
        ${opBasHtml("kabine_aday","user-round-plus",\u00E7("Bakan se\xE7"),esc(bakanlikTamAdi(secili)))}
        <form class="sohbet-yaz" id="kabine-ara" novalidate><input name="q" minlength="2" maxlength="24" placeholder="${\u00E7("Ad yaz (en az 2 harf)")}" value="${esc(arama.q)}" aria-label="${\u00E7("\
Vatanda\u015F\u0131n ad\u0131")}" autocomplete="off">
          <button class="dugme" type="submit" aria-label="${\u00E7("Ara")}">${ikon("zoom-in")}</button></form>
        <p class="kucuk">${arama.sonuc?\u00E7("Arama sonucu"):\u00E7("\xD6neriler: partin, ittifak\u0131n ortaklar\u0131 ve milletvekilleri")}</p>
        <div class="op-liste" id="kabine-aday-liste">${liste==null?`<p class="kucuk">${\u00E7("Y\xFCkleniyor\u2026")}</p>`:liste.length?liste.map(p=>{const engel=p.blocker?KABINE_ENGEL[p.blocker]??p.blocker:
(p.censured??[]).includes(secili)?\u00E7("gensoruyla bu bakanl\u0131ktan d\xFC\u015Ft\xFC (bu d\xF6nem)"):null;return`
          <div class="op-liste-satir kabine-kisi" data-kisi="${esc(p.character_id)}" data-uygun="${engel?"0":"1"}">
            ${avatarKutu(p.name,p.character_id)}
            <div><b>${esc(p.name)}</b><small>${[p.party?esc(p.party):esc(\u00E7("Partisiz")),p.parliament?esc(\u00E7("milletvekili")):""].filter(Boolean).join(" \xB7 ")}${engel?" \xB7 "+esc(\u00E7("ol\
amaz: {neden}",{neden:engel})):""}</small></div>
            ${engel?"":`<button class="dugme kucuk-d" type="button" data-kabine-sec="${esc(p.character_id)}">${ikon("send")}${\u00E7("Teklif et")}</button>`}
          </div>`}).join(""):`<p class="bos">${\u00E7("Bulunamad\u0131.")}</p>`}</div>
        <div class="oneri-dugmeler"><button class="dugme sade kucuk-d" type="button" id="kabine-aday-kapat">${ikon("x")}${\u00E7("Vazge\xE7")}</button></div>
      </section>`}function sozHtml(){const l=k.promises??[];return l.length?`<section class="op kabine-soz" id="kabine-soz">
        ${opBasHtml("kabine_soz","handshake",\u00E7("\u0130ttifak s\xF6zleri"),esc(k.alliance?.name??""))}
        <div class="op-liste">${l.map(p=>{const[ad,sinif]=KABINE_SOZ[p.promise]??[p.promise??"",""],detay=Object.entries(p.promise_detail??{});return`<div class="op-liste-satir" data-soz="${esc(p.party_id)}\
" data-durum="${esc(p.promise??"")}">
            <span class="liste-ikon">${ikon("handshake")}</span>
            <div><b>${esc(p.name??"")}</b><small>${(detay.length?detay:(p.promises??[]).map(m=>[m,p.promise])).map(([m,s])=>`${esc(KABINE_BAKANLIK[m]?.ad??m)}: ${esc((KABINE_SOZ[s]??[s])[0]??"")}`).join(
" \xB7 ")}</small>
              ${p.promise==="pending"&&p.promise_deadline?`<small>${\u00E7("Son g\xFCn {zaman}",{zaman:esc(saatYaz(p.promise_deadline))})}</small>`:""}</div>
            <span class="op-cip ${sinif}">${esc(ad)}</span></div>`}).join("")}</div>
        <p class="op-not">${ikon("info")}<span>${esc(\u00E7("S\xF6z zorlama de\u011Fildir: ba\u015Fkan atamada serbesttir. S\xF6z verilen bakanl\u0131\u011Fa orta\u011F\u0131n \xFCyesi s\xFCresinde atan\u0131rsa s\xF6z tutulmu\u015F say\u0131l\u0131r."))}\
</span></p>
      </section>`:""}function yetkiHtml(){const c=Durum.v.ozet?.cabinet;if(k.role!=="minister"||c?.role!=="minister"||c.country_id!==k.country_id)return"";const b=KABINE_BAKANLIK[c.ministry]??{};return`\
<section class="op kabine-yetki" id="kabine-yetki" data-bakanlik="${esc(c.ministry)}" style="--renk:${b.renk??KABINE_BOLUM}">
        ${opBasHtml("kabine_yetki","key-round",\u00E7("Yetkilerin"),esc(bakanUnvani(c.ministry)))}
        <p class="kucuk">${esc(\u00E7("Bu i\u015Fleri ba\u015Fkanla birlikte yapars\u0131n. Yapt\u0131\u011F\u0131n her i\u015F a\xE7\u0131k defterde herkese g\xF6r\xFCn\xFCr; ba\u015Fkan seni g\xF6revden al\u0131nca yetkin biter."))}\
</p>
        <div class="op-liste">${(c.powers??[]).map(g=>{const y=KABINE_YETKI[g]??{ad:g,ik:"key-round",alan:""};return`<div class="op-liste-satir" data-yetki="${esc(g)}"><span class="liste-ikon">${ikon(
y.ik)}</span>
            <div><b>${esc(y.ad)}</b><small>${esc(y.alan)}</small></div>
            ${y.rota?`<button class="dugme ikincil kucuk-d" type="button" data-yetki-git="${esc(g)}">${ikon("arrow-right")}${\u00E7("Git")}</button>`:""}</div>`}).join("")}</div>
      </section>`}function defterHtml(){const hepsi=k.ledger??[],l=defterSuz?hepsi.filter(e=>e.ministry===defterSuz):hepsi,gorunen=defterTum?l:l.slice(0,8),kim=e=>`${e.name??\u00E7("Silinmi\u015F hesap")}\
 \xB7 ${e.role==="president"?\u00E7("Ba\u015Fkan"):bakanUnvani(e.ministry)}`;return`<section class="op kabine-defter" id="kabine-defter" data-satir="${hepsi.length}" data-suz="${esc(defterSuz)}">
        ${opBasHtml("kabine_defter","book-open",\u00E7("A\xE7\u0131k defter"),hepsi.length?\u00E7("Son {n} i\u015F",{n:hepsi.length}):\u00E7("Hen\xFCz i\u015F yok"))}
        <p class="kucuk">${esc(\u00E7("Ba\u015Fkan\u0131n ve bakanlar\u0131n yetkili i\u015Fleri herkese a\xE7\u0131kt\u0131r: kim, hangi bakanl\u0131k, ne zaman. {n} g\xFCn saklan\u0131r.",{n:Number(
k.rule?.ledgerDays??180)}))}</p>
        ${hepsi.length?`<div class="oneri-dugmeler kabine-defter-suz" role="group" aria-label="${esc(\u00E7("Bakanl\u0131\u011Fa g\xF6re s\xFCz"))}">
          <button class="dugme ${defterSuz?"ikincil":""} kucuk-d" type="button" data-defter-suz="" aria-pressed="${!defterSuz}">${\u00E7("Hepsi")}</button>
          ${KABINE_SIRA.map(m=>`<button class="dugme ${defterSuz===m?"":"ikincil"} kucuk-d" type="button" data-defter-suz="${m}" aria-pressed="${defterSuz===m}">${ikon(KABINE_BAKANLIK[m].ik)}${esc(KABINE_BAKANLIK[m].
ad)}</button>`).join("")}
        </div>`:""}
        <div class="op-liste">${gorunen.length?gorunen.map(e=>{const b=KABINE_BAKANLIK[e.ministry]??{ik:"briefcase-business",renk:"#5C6B7A"};return`<div class="op-liste-satir kabine-defter-satir" data\
-defter="${esc(e.entry_id)}" data-bakanlik="${esc(e.ministry)}" data-rol="${esc(e.role)}" style="--renk:${b.renk}">
            <span class="liste-ikon kabine-ik">${ikon(KABINE_YETKI[e.power]?.ik??b.ik)}</span>
            <div><b>${esc(kabineDefterMetni(e))}</b><small>${esc(kim(e))} \xB7 ${esc(zamanOnce(e.created_at))}</small></div></div>`}).join(""):`<p class="bos">${esc(defterSuz?\u00E7("Bu bakanl\u0131\u011F\u0131n def\
terde i\u015Fi yok."):\u00E7("Ba\u015Fkan\u0131n ve bakanlar\u0131n vergi, sipari\u015F, anla\u015Fma ve emir gibi i\u015Fleri burada g\xF6r\xFCn\xFCr."))}</p>`}</div>
        ${l.length>gorunen.length?`<div class="oneri-dugmeler"><button class="dugme sade kucuk-d" type="button" id="kabine-defter-tum">${ikon("chevron-down")}${\u00E7("Hepsini g\xF6ster ({n})",{n:l.length})}\
</button></div>`:""}
      </section>`}function gecmisHtml(){const l=(k.history??[]).slice(0,8);return l.length?`<section class="op kabine-gecmis" id="kabine-gecmis">
        ${opBasHtml("kabine_kayit","scroll-text",\u00E7("Kabinenin kayd\u0131"),\u00E7("Son {n} de\u011Fi\u015Fiklik",{n:l.length}))}
        <div class="op-liste">${l.map(x=>`<div class="op-liste-satir" data-kayit="${esc(x.post_id)}" style="--renk:${KABINE_BAKANLIK[x.ministry]?.renk??"#5C6B7A"}">
          <span class="liste-ikon">${ikon(KABINE_BAKANLIK[x.ministry]?.ik??"briefcase-business")}</span>
          <div><b>${esc(x.name??\u00E7("Silinmi\u015F hesap"))}</b><small>${esc(bakanlikTamAdi(x.ministry))} \xB7 ${esc(KABINE_NEDEN[x.end_reason]??x.end_reason??"")} \xB7 ${esc(zamanOnce(x.ended_at))}\
</small></div></div>`).join("")}</div>
      </section>`:""}async function islem(fn,args,mesaj,ik){const y=await Sunucu.yap(fn,args);return mesaj&&tost(typeof mesaj=="function"?mesaj(y):mesaj,ik),await tazele(),y}const adayGoster=yumusak=>$(
"#kabine-aday",kap)?.scrollIntoView({behavior:yumusak&&!hareketAzalt?"smooth":"auto",block:"start"});async function adayAc(m){secili=m,arama={q:"",sonuc:null},adaylar=null,ciz(),adayGoster(!0);try{adaylar=
(await Sunucu.cagir("cabinet_candidates")).people??[]}catch(e){adaylar=[],tost(hataMetni(e),"circle-alert")}!kapandi&&secili===m&&(ciz(),adayGoster(!1))}function teklifEt(id){const p=(arama.sonuc??adaylar??
[]).find(x=>x.character_id===id),m=secili;!p||!m||pencere({ust:\u00E7("Kabine"),baslik:\u00E7("{bakanlik} teklifi",{bakanlik:bakanlikTamAdi(m)}),govde:`<p class="aciklama">${\u00E7("{ad} ki\u015Fisine {bak\
anlik} teklif edilecek. Teklif {saat} saat ge\xE7erli; kabul ederse bakan olur ve \xFClkeye duyurulur.",{ad:`<b>${esc(p.name)}</b>`,bakanlik:esc(bakanlikTamAdi(m)),saat:Number(k.rule?.offerHours??24)})}\
</p>
          ${p.parliament?`<p class="kucuk">${esc(\u00E7("Milletvekili: kabul ederse sandalyesi listesinde s\u0131radakine ge\xE7er."))}</p>`:""}`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Teklif \
et"),sinif:"altin",ikon:"send",is:async()=>{await Sunucu.yap("cabinet_offer",{p_ministry:m,p_character:id}),tost(\u00E7("Teklif g\xF6nderildi: {ad} \xB7 {bakanlik}.",{ad:p.name,bakanlik:bakanlikTamAdi(
m)}),"send"),secili=null,arama={q:"",sonuc:null},await tazele()}}]})}function bagla(){$("#kabine-kabul",kap)?.addEventListener("click",()=>{const f=k.offer;pencere({ust:\u00E7("Kabine"),baslik:\u00E7(
"{bakanlik} g\xF6revi",{bakanlik:bakanlikTamAdi(f.ministry)}),govde:`<p class="aciklama">${\u00E7("Ba\u015Fkan {ad} kabinesinde {bakanlik} g\xF6revini kabul ediyorsun. Atama \xFClkeye duyurulur; unvan\u0131n meydanda\
 ve profilde g\xF6r\xFCn\xFCr.",{ad:`<b>${esc(f.president??"")}</b>`,bakanlik:esc(bakanlikTamAdi(f.ministry))})}</p>
            ${f.parliament?`<p class="kucuk">${esc(\u00E7("Milletvekilli\u011Fin biter; sandalyen listende s\u0131radakine ge\xE7er."))}</p>`:""}`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Kabul \
et"),sinif:"altin",ikon:"check",is:async()=>{await Sunucu.yap("cabinet_respond",{p_offer:f.offer_id,p_accept:!0}),tost(\u00E7("Art\u0131k {unvan}s\u0131n!",{unvan:bakanUnvani(f.ministry)}),"badge-chec\
k"),typeof Ses=="object"&&Ses.kutla?.(),await tazele()}}]})}),$("#kabine-ret",kap)?.addEventListener("click",async e=>{e.currentTarget.disabled=!0;try{await islem("cabinet_respond",{p_offer:k.offer.offer_id,
p_accept:!1},\u00E7("Teklifi reddettin."),"x")}catch(err){tost(hataMetni(err),"circle-alert"),await tazele()}});for(const b of $$("[data-kabine-teklif]",kap))b.onclick=()=>adayAc(b.dataset.kabineTeklif);
for(const b of $$("[data-kabine-ac]",kap))b.onclick=()=>{acikSatir=acikSatir===b.dataset.kabineAc?null:b.dataset.kabineAc;for(const d of $$("[data-kabine-ac]",kap)){const ac=d.dataset.kabineAc===acikSatir;
d.setAttribute("aria-expanded",String(ac)),d.closest(".kabine-satir")?.classList.toggle("acik",ac);const a=document.getElementById(d.getAttribute("aria-controls")??"");a&&(a.hidden=!ac)}};for(const b of $$(
"[data-kabine-geri]",kap))b.onclick=()=>{const x=(k.ministries??[]).find(y=>y.offer?.offer_id===b.dataset.kabineGeri);pencere({ust:\u00E7("Kabine"),baslik:\u00E7("Teklifi geri al"),govde:`<p class="ac\
iklama">${\u00E7("{ad} ki\u015Fisine yapt\u0131\u011F\u0131n {bakanlik} teklifi geri al\u0131nacak.",{ad:`<b>${esc(x?.offer?.name??"")}</b>`,bakanlik:esc(bakanlikTamAdi(x?.ministry))})}</p>`,dugmeler:[
{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("Geri al"),sinif:"mercan",ikon:"undo-2",is:async()=>{await Sunucu.yap("cabinet_offer_withdraw",{p_offer:b.dataset.kabineGeri}),tost(\u00E7("Teklif geri al\u0131nd\u0131."),
"undo-2"),await tazele()}}]})};for(const b of $$("[data-kabine-gorevden]",kap))b.onclick=()=>{const x=bakanlik(b.dataset.kabineGorevden);pencere({ust:\u00E7("Kabine"),baslik:\u00E7("G\xF6revden al"),govde:`\
<p class="aciklama">${\u00E7("{ad} {bakanlik} g\xF6revinden al\u0131nacak; \xFClkeye duyurulur. Bakanl\u0131k bo\u015Fal\u0131r; i\u015Fini sen yapars\u0131n.",{ad:`<b>${esc(x.minister?.name??"")}</b>`,
bakanlik:esc(bakanlikTamAdi(x.ministry))})}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("G\xF6revden al"),sinif:"mercan",ikon:"user-round-minus",is:async()=>{await Sunucu.yap("cabinet_dismiss",
{p_ministry:x.ministry}),tost(\u00E7("{ad} g\xF6revden al\u0131nd\u0131.",{ad:x.minister?.name??""}),"user-round-minus"),await tazele()}}]})};$("#kabine-istifa",kap)?.addEventListener("click",()=>{pencere(
{ust:\u00E7("Kabine"),baslik:\u00E7("G\xF6revden ayr\u0131l"),govde:`<p class="aciklama">${\u00E7("{bakanlik} g\xF6revinden ayr\u0131lacaks\u0131n; \xFClkeye duyurulur. Unvan\u0131n kalkar, ni\u015Fan\u0131n kal\u0131r.",
{bakanlik:esc(bakanlikTamAdi(k.ministry))})}</p>`,dugmeler:[{ad:\u00E7("Vazge\xE7")},{ad:\u00E7("G\xF6revden ayr\u0131l"),sinif:"mercan",ikon:"door-open",is:async()=>{await Sunucu.yap("cabinet_resign",
{}),tost(\u00E7("Bakanl\u0131ktan ayr\u0131ld\u0131n."),"door-open"),await tazele()}}]})}),$("#kabine-aday-kapat",kap)?.addEventListener("click",()=>{secili=null,arama={q:"",sonuc:null},ciz()}),$("#ka\
bine-ara",kap)?.addEventListener("submit",async e=>{if(e.preventDefault(),arama.q=String(new FormData(e.target).get("q")??"").trim(),!arama.q){arama.sonuc=null,ciz();return}if(arama.q.length<2){tost(\u00E7(
"En az 2 harf yaz."),"circle-alert");return}try{arama.sonuc=(await Sunucu.cagir("cabinet_candidates",{p_query:arama.q})).people??[],ciz()}catch(err){tost(hataMetni(err),"circle-alert")}});for(const b of $$(
"[data-kabine-sec]",kap))b.onclick=()=>teklifEt(b.dataset.kabineSec);for(const b of $$("[data-yetki-git]",kap))b.onclick=()=>{const rota=KABINE_YETKI[b.dataset.yetkiGit]?.rota;rota==="vatandaslik"?vatandaslikAc():
rota&&Kabuk.git(rota)};for(const b of $$("[data-defter-suz]",kap))b.onclick=()=>{defterSuz=b.dataset.defterSuz,defterTum=!1,ciz()};$("#kabine-defter-tum",kap)?.addEventListener("click",()=>{defterTum=
!0,ciz()})}sahne.sec(m=>{if(!k)return;if(m==="baskan"){$("#kabine-liste",kap)?.scrollIntoView({behavior:hareketAzalt?"auto":"smooth",block:"start"});return}const x=bakanlik(m);if(k.role==="president"&&
!x.minister&&!x.offer){adayAc(m);return}vurgu=m,ciz(),$(`[data-bakanlik="${m}"]`,kap)?.scrollIntoView({behavior:hareketAzalt?"auto":"smooth",block:"center"})});function rizaEylem(e){e?.tur==="aday"?adayAc(
e.m):e?.tur==="kaydir"?$(e.hedef,kap)?.scrollIntoView({behavior:hareketAzalt?"auto":"smooth",block:"start"}):e?.tur==="git"&&Kabuk.git(e.rota)}function odakYaz(){const p=$(".yer-paneller",kap),ust=$("\
.yer-ust",kap);if(!(document.body.classList.contains("yer-modu")&&matchMedia("(orientation: landscape)").matches)||!p){sahne.odak(-1,1,-1,1);return}const H=Math.max(1,innerHeight),[x0,x1]=acikPay(p),alt=ust?
ust.getBoundingClientRect().bottom:0;sahne.odak(x0,x1,-1,Math.min(1,1-2*(alt+8)/H))}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);function ciz(){if(kapandi)return;durdur();const kayma=$(
".yer-paneller",kap)?.scrollTop??0,riza=rizaSozu(),ulke=k.country_id;if(kap.innerHTML=`<div class="sayfa yer-ekran kabine-yer-ekran" id="kabine-ekran" data-rol="${esc(k.role??"")}" style="--bolum:${KABINE_BOLUM}\
">
        ${yerUstHtml({ust:\u00E7("{ulke} \xB7 kabine odas\u0131",{ulke:ulkeAdi(ulke)}),ad:k.president?.name??\u00E7("Ba\u015Fkanl\u0131k bo\u015F"),kapi:"kabine"})}
        <div class="sayfa-bas"><div>${ulkeUst(ulke,\u00E7("Kabine"))}<h1 class="b1">${\u00E7("Kabine odas\u0131")}</h1>
          <p class="aciklama">${\u00E7("Ba\u015Fkan be\u015F bakanl\u0131\u011Fa bakan atar: Savunma, Maliye, Ticaret, \u0130\xE7i\u015Fleri, D\u0131\u015Fi\u015Fleri.")}</p></div></div>
        ${YerRehberi.html("riza",riza,yr)}
        <div id="kabine-sahne-yer"></div>
        <div class="izgara iki yer-paneller kabine-paneller">
          <div class="yigin">${teklifHtml()}${yetkiHtml()}${listeHtml()}${adayHtml()}</div>
          <div class="yigin">${defterHtml()}${sozHtml()}${gecmisHtml()}</div>
        </div></div>`,$("#kabine-sahne-yer",kap).replaceWith(sahne.el),sahne.yaz({...kabineVerisi(k),baskent:k.capital_region_id??null}),bagla(),kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=
kayma)}yerUstBagla(kap),YerRehberi.bagla(kap,yr,{eylem:()=>rizaEylem(riza.eylem)}),OyunDili.canlandir($("#kabine-ekran",kap),{ilk:ilkCizim}),ilkCizim=!1,requestAnimationFrame(odakYaz),durdur=geriSay(kap,
()=>setTimeout(tazele,1500))}const tazele=tazeleyici(async()=>{await yukle(),kapandi||ciz()});await yukle(),ciz();const rehberBirak=typeof MakamRehberi=="object"?MakamRehberi.bagla(kap,"kabine"):null,
b1=Durum.dinle("ulke-olay",({olay,yuk})=>{(/^cabinet\./.test(olay)||/^office\.(ended|installed)$/.test(olay)||/^parliament\.motion_(opened|voted|closed)$/.test(olay)&&(yuk?.data?.kind==="censure"||(k?.
censures??[]).some(g=>g.motion_id===yuk?.data?.motion_id)))&&tazele()}),b2=Durum.dinle("olay",({olay})=>{/^cabinet\./.test(olay)&&tazele()});return()=>{rehberBirak?.(),kapandi=!0,durdur(),b1(),b2(),removeEventListener(
"resize",boyutDinle),YerRehberi.birak(yr),sahne.kapat()}}}),Parcalar.tamam("ek_98zzib_kabine","2026-12-28-0f84fa32-440ec03b");
