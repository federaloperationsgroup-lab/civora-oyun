// Civora istemcisi 2026-12-26-cdcd0db6-c76c655c (ek_98t_insaat.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/insaat",{async ac(kap){let v=null,kapandi=!1;const onde=insaatOnde;insaatOnde=null;const form={},f=id=>form[id]??={sirket:null,bedel:"",gun:3,adet:1,birim:1};async function yukle(){
[v]=await Promise.all([Sunucu.cagir("construction_board",{}),Durum.ozet(),Durum.kurallar()])}const kural=()=>v?.rule??{};function ilerleme(etiket,a,b){const oran=b>0?Math.min(100,Math.round(a/b*100)):
0;return`<div class="ins-ilerleme"><span>${esc(etiket)}</span><span class="cubuk"><i style="width:${oran}%"></i></span>
        <b>${\u00E7("{a}/{b}",{a:sayi(a),b:sayi(b)})}</b></div>`}function ihaleGovde(j){const me=j.me??{},sirketler=me.companies??[],fm=f(j.id);(!fm.sirket||!sirketler.some(c=>c.id===fm.sirket))&&(fm.
sirket=sirketler[0]?.id??null);const secili=sirketler.find(c=>c.id===fm.sirket),benim=secili?.bid?.status==="active"?secili.bid:null,bilgi=`<p class="kucuk">${\u00E7("Tavan {a} kr, taban {b} kr; s\xFCre \
{c}\u2013{d} g\xFCn. En d\xFC\u015F\xFCk teklif kazan\u0131r; e\u015Fitlikte k\u0131sa s\xFCre, sonra \xF6nce gelen. Teklifler ihale bitene dek gizlidir.",{a:kr(j.max_price_cr),b:kr(j.floor_price_cr),
c:sayi(j.min_days??1),d:sayi(j.max_days??7)})}</p>
        <p class="kucuk">${\u00E7("\u0130htiya\xE7: {m} in\u015Faat malzemesi ve {i} i\u015F birimi, {s} a\u015Famada.",{m:sayi(j.materials_needed),i:sayi(j.work_needed),s:sayi(j.stages)})}</p>`;return me.
is_mayor?bilgi+`<p class="bos" data-ins-neden="baskan">${j.owner_kind==="club"?\u00E7("Kendi kul\xFCb\xFCn\xFCn sipari\u015Fine teklif veremezsin."):\u00E7("Kendi belediyenin ihalesine teklif veremezs\
in.")}</p>`:sirketler.length?bilgi+`${benim?`<div class="bilgi-kutusu" data-ins-teklifim>${ikon("gavel")}<span>${\u00E7("Teklifin: {kr} kr, {g} g\xFCn ({sirket}).",{kr:kr(benim.price_cr),g:sayi(benim.
days),sirket:esc(secili.name)})}</span>
          <button class="dugme sade kucuk-d" type="button" data-ins-geri="${esc(j.id)}">${ikon("undo-2")}${\u00E7("Geri \xE7ek")}</button></div>`:""}
        <form class="form" data-ins-teklif="${esc(j.id)}" novalidate>
          ${sirketler.length>1?`<label class="alan"><span>${\u00E7("\u015Eirket")}</span><select name="sirket">${sirketler.map(c=>`<option value="${esc(c.id)}" ${c.id===fm.sirket?"selected":""}>${esc(
c.name)} \xB7 ${\u00E7("kasada {kr} kr",{kr:kr(c.credit_cr??0)})}</option>`).join("")}</select></label>`:`<p class="kucuk">${\u00E7("{sirket} \xB7 kasada {kr} kr, depoda {n} malzeme",{sirket:esc(secili?.
name??""),kr:kr(secili?.credit_cr??0),n:sayi(secili?.materials??0)})}</p>`}
          <label class="alan"><span>${\u00E7("Bedel (kredi)")}</span><input name="bedel" inputmode="decimal" required value="${esc(fm.bedel)}" placeholder="${esc(\u00E7("\xF6r. {n}",{n:kr(j.max_price_cr)}))}\
"></label>
          <label class="alan"><span>${\u00E7("S\xFCre")}</span><select name="gun">${Array.from({length:Math.max(1,(j.max_days??7)-(j.min_days??1)+1)},(_,i)=>(j.min_days??1)+i).map(g=>`<option value="${g}\
" ${g===fm.gun?"selected":""}>${\u00E7("{n} g\xFCn",{n:g})}</option>`).join("")}</select></label>
          <button class="dugme altin" type="submit">${ikon("gavel")}${benim?\u00E7("Teklifi yenile"):\u00E7("Teklif ver")}</button>
          <div class="form-mesaj"></div>
        </form>`:bilgi+`<p class="bos" data-ins-neden="sirket">${\u00E7("Teklif vermek i\xE7in bu \xFClkede bir in\u015Faat \u015Firketin olmal\u0131 (\xDCretim \u2192 \u0130\u015Fletme kur \u2192 \u0130n\u015Faat malzemesi).")}\
</p>`}function santiyeGovde(j){const me=j.me??{},fm=f(j.id),ceza=Number(j.penalty_ppm??0),kalanMal=Math.max(0,j.materials_needed-j.materials_done),kalanIs=Math.max(0,j.work_needed-j.work_done),sirket=(me.
companies??[]).find(c=>c.id===j.company?.id)??(v.companies??[]).find(c=>c.id===j.company?.id),enCokMal=Math.max(0,Math.min(kalanMal,Number(sirket?.materials??0))),bugun=Number(me.units_today??0),gunluk=Number(
j.max_units_per_day??4),enCokIs=Math.max(0,Math.min(kalanIs,gunluk-bugun));fm.adet=Math.min(Math.max(1,fm.adet),Math.max(1,enCokMal)),fm.birim=Math.min(Math.max(1,fm.birim),Math.max(1,enCokIs));const sonraki=(j.
stage_needs??[])[Math.min(j.stages_paid??0,(j.stage_needs??[]).length-1)],calisiyor=me.working_until&&Date.parse(me.working_until)>Date.now(),konut=j.owner_kind==="house";return`<p class="kucuk">${konut?
\u00E7("{sirket} yap\u0131yor ({sahip}). Teslim {zaman}. Kazanc\u0131 evin \u015Fehirden ilk sat\u0131\u015F\u0131nda: bug\xFCnk\xFC fiyatla {kr} kr.",{sirket:esc(j.company?.name??""),sahip:esc(j.company?.
owner_name??""),zaman:esc(saatYaz(j.deadline_at)),kr:kr(j.price_cr)}):\u00E7("{sirket} yap\u0131yor ({sahip}): bedel {kr} kr, {g} g\xFCn. Teslim {zaman}.",{sirket:esc(j.company?.name??""),sahip:esc(j.
company?.owner_name??""),kr:kr(j.price_cr),g:sayi(j.days),zaman:esc(saatYaz(j.deadline_at))})}
          ${ceza>0?`<span class="cip mercan" data-ins-ceza>${\u00E7("Gecikme cezas\u0131 %{n}",{n:sayi(ceza/1e4)})}</span>`:""}</p>
        ${ilerleme(\u00E7("Malzeme"),j.materials_done,j.materials_needed)}
        ${ilerleme(\u00E7("\u0130\u015F"),j.work_done,j.work_needed)}
        <p class="kucuk">${konut?\u00E7("Malzeme ve i\u015F tamamlan\u0131nca ev sat\u0131\u015Fa a\xE7\u0131l\u0131r. \u0130\u015F {zaman} tarihine dek bitmezse evi devlet a\xE7ar (\u015Firkete pay kalmaz).",
{zaman:esc(saatYaz(j.lapses_at))}):\u00E7("A\u015Fama {a}/{b} \xF6dendi.",{a:sayi(j.stages_paid??0),b:sayi(j.stages)})}${!konut&&sonraki&&(j.stages_paid??0)<j.stages?" "+\u00E7("S\u0131radaki a\u015Fama i\xE7in to\
plam {m} malzeme ve {i} i\u015F gerekir.",{m:sayi(sonraki.materials),i:sayi(sonraki.work)}):""}
          ${ceza>0&&!konut?" "+(j.owner_kind==="goal"?\u00E7("S\xFCre ge\xE7ti: her a\u015Faman\u0131n pay\u0131ndan ceza d\xFC\u015Fer (\u015Fehrin s\u0131radaki hedefine kal\u0131r). \u0130\u015F {zaman} tarihine dek bitmezse kalan\u0131 devlet yapar.",
{zaman:esc(saatYaz(j.lapses_at))}):j.owner_kind==="club"?\u00E7("S\xFCre ge\xE7ti: her a\u015Faman\u0131n pay\u0131ndan ceza d\xFC\u015Fer (kul\xFCbe d\xF6ner). \u0130\u015F {zaman} tarihine dek bitmezse kalan\u0131 devlet yapar.",
{zaman:esc(saatYaz(j.lapses_at))}):\u00E7("S\xFCre ge\xE7ti: her a\u015Faman\u0131n pay\u0131ndan ceza d\xFC\u015Fer (belediyeye d\xF6ner). \u0130\u015F {zaman} tarihine dek bitmezse kalan\u0131 devlet yapar.",
{zaman:esc(saatYaz(j.lapses_at))})):""}</p>
        ${(j.payments??[]).length?`<div class="liste" data-ins-hakedis>${j.payments.map(p=>`<div class="liste-satir"><span class="liste-ikon yesil">${ikon("coins")}</span>
            <div><span class="tur">${\u00E7("{n}. a\u015Fama",{n:sayi(p.stage)})}</span><b>${\u00E7("{kr} kr \u015Firkete",{kr:kr(p.company_cr)})}</b>
            <div class="alt">${\u00E7("Pay {a} kr \xB7 har\xE7 {b} kr",{a:kr(p.amount_cr),b:kr(p.fee_cr)})}${Number(p.penalty_cr)?" \xB7 "+\u00E7("ceza {kr} kr",{kr:kr(p.penalty_cr)}):""}</div></div><\
span></span></div>`).join("")}</div>`:""}
        <div class="izgara iki" style="margin-top:12px">
          ${me.owner?`<form class="form" data-ins-teslim="${esc(j.id)}" novalidate>
              <p class="ust-yazi">${\u00E7("Malzeme teslim et")}</p>
              <p class="kucuk">${\u00E7("\u015Eirketin deposunda {n} in\u015Faat malzemesi var; \u015Fantiyenin {k} malzemeye daha ihtiyac\u0131 var.",{n:sayi(sirket?.materials??0),k:sayi(kalanMal)})}\
</p>
              ${enCokMal>0?`<label class="alan"><span>${\u00E7("Adet (en \xE7ok {n})",{n:sayi(enCokMal)})}</span><input name="adet" type="number" inputmode="numeric" min="1" max="${enCokMal}" value="${fm.
adet}"></label>
                <button class="dugme altin" type="submit">${ikon("package")}${\u00E7("Teslim et")}</button>`:`<p class="bos">${kalanMal>0?\u00E7("Depoda in\u015Faat malzemesi yok: i\u015Fletmende \xFCret ya da paz\
ardan al."):\u00E7("B\xFCt\xFCn malzeme geldi.")}</p>`}
              <div class="form-mesaj"></div></form>`:""}
          <form class="form" data-ins-calis="${esc(j.id)}" novalidate>
            <p class="ust-yazi">${\u00E7("\u015Eantiyede \xE7al\u0131\u015F")}</p>
            <p class="kucuk">${\u00E7("Birim {dk} dakika, \xFCcreti {kr} kr (\u015Firketin kasas\u0131ndan, ba\u015Fta \xF6denir). Bir \u015Fantiyede g\xFCnde en \xE7ok {g} birim; bug\xFCn {b} birim \xE7al\u0131\u015Ft\u0131n. G\xFCnl\xFCk \xE7al\u0131\u015Fma s\u0131n\u0131r\u0131na sa\
y\u0131l\u0131r.",{dk:sayi(j.unit_minutes??30),kr:kr(j.wage_cr??0),g:sayi(gunluk),b:sayi(bugun)})}</p>
            ${calisiyor?`<div class="bilgi-kutusu" data-ins-calisiyor>${ikon("hard-hat")}<span>${\u00E7("\u015Eantiyedesin: i\u015Fin {zaman} biter.",{zaman:esc(saatYaz(me.working_until))})}</span></d\
iv>`:""}
            ${me.in_region?kalanIs<=0?`<p class="bos">${\u00E7("Gereken i\u015F tamam.")}</p>`:enCokIs<=0?`<p class="bos">${\u00E7("Bug\xFCn bu \u015Fantiyede \xE7al\u0131\u015Fabilece\u011Fin kadar \xE7al\u0131\u015Ft\u0131n.")}\
</p>`:`<label class="alan"><span>${\u00E7("Birim")}</span><select name="birim">${Array.from({length:enCokIs},(_,i)=>i+1).map(n=>`<option value="${n}" ${n===fm.birim?"selected":""}>${\u00E7("{n} birim \
\xB7 {kr} kr",{n,kr:kr(n*Number(j.wage_cr??0))})}</option>`).join("")}</select></label>
                <button class="dugme altin" type="submit" data-ins-vinc ${calisiyor?"disabled":""}>${ikon("hammer")}${\u00E7("\xC7al\u0131\u015F")}</button>
                <p class="kucuk">${\u00E7("\u0130\u015F Vin\xE7 oyunuyla ba\u015Flar: kendin oynarsan iyi i\u015F primi kazanabilirsin (\u015Firketin kasas\u0131ndan).")}</p>`:`<p class="bos" data-ins\
-neden="sehir">${\u00E7("\xC7al\u0131\u015Fmak i\xE7in {sehir} \u015Fehrinde olmal\u0131s\u0131n.",{sehir:esc(bolgeAdi(j.region_id))})}</p>`}
            <div class="form-mesaj"></div>
          </form>
        </div>`}function isKarti(j){const ust=`${esc(insaatIsAdi(j))} \xB7 ${esc(bolgeAdi(j.region_id))}`,govde=j.status==="tender"?ihaleGovde(j):j.status==="contract"?santiyeGovde(j):`<p class="kucuk\
">${esc(INS_NEDEN[j.end_reason]??"")}${j.company?" \xB7 "+esc(j.company.name):""}${Number(j.paid_cr)?" \xB7 "+\u00E7("\u015Firkete {kr} kr",{kr:kr(j.paid_cr)}):""}${Number(j.state_cr)?" \xB7 "+\u00E7(
"devlet {kr} kr",{kr:kr(j.state_cr)}):""}</p>`;return`<section class="kart ins-is" id="ins-${esc(j.id)}" data-ins-is="${esc(j.id)}" data-ins-durum="${esc(j.status)}">
        <div class="kart-bas"><div><p class="ust-yazi">${esc(INS_DURUM[j.status]??j.status)}</p><h2 class="b2">${ust}</h2></div><span class="ik-kutu">${ikon(j.status==="tender"?"gavel":"hard-hat")}</s\
pan></div>
        ${govde}
      </section>`}function ciz(){if(kapandi)return;const sirketler=v.companies??[],gorulen=new Set,tek=liste=>liste.filter(j=>!gorulen.has(j.id)&&gorulen.add(j.id)),santiyeler=tek([...v.contracts??[],
...v.sites??[]]),ihaleler=tek(v.tenders??[]);kap.innerHTML=`<div class="sayfa sayfa-dar ins-sayfa"><div class="sayfa-bas"><div><p class="ust-yazi">${\u00E7("\u015Eehrim")}</p><h1 class="b1">${\u00E7("\
\u0130n\u015Faat")}</h1>
          <p class="aciklama">${\u00E7("Belediye projeleri ihaleyle yap\u0131l\u0131r: in\u015Faat \u015Firketleri teklif verir, en d\xFC\u015F\xFCk teklif kazan\u0131r; \u015Firket malzeme getirir, \u015Fehirdekiler \u015Fantiyede \xE7al\u0131\u015F\u0131r, a\u015Fama bitt\
ik\xE7e hakedi\u015Fi al\u0131r.")}</p></div></div>
        <div class="yigin">
        <section class="kart" id="ins-sirketlerim">
          <div class="kart-bas"><div><p class="ust-yazi"${sirketler.length?"":' data-az="yok"'}>${\u00E7("\u0130n\u015Faat \u015Firketlerim")}</p><h2 class="b2">${sirketler.length?sayi(sirketler.length):
bilgisayar()?\u00E7("\u0130n\u015Faat \u015Firketin yok"):\u00E7("Yok")}</h2></div><span class="ik-kutu">${ikon("factory")}</span></div>
          ${sirketler.length?`<div class="liste">${sirketler.map(c=>`<div class="liste-satir"><span class="liste-ikon">${ikon("hard-hat")}</span>
              <div><b>${esc(c.name)}</b><div class="alt">${\u00E7("{sehir} \xB7 kasada {kr} kr \xB7 depoda {n} malzeme",{sehir:esc(bolgeAdi(c.region_id)),kr:kr(c.credit_cr??0),n:sayi(c.materials??0)})}\
</div></div><span></span></div>`).join("")}</div>`:`<p class="kucuk">${\u00E7("\u0130n\u015Faat \u015Firketi kurmak i\xE7in \xDCretim'de in\u015Faat malzemesi tarifiyle i\u015Fletme kur; ihalelere teklif verirsin.")}\
</p>
              <div class="satir"><button class="dugme ikincil kucuk-d" type="button" data-git="sehir/uretim">${ikon("factory")}${\u00E7("\u0130\u015Fletme kur")}</button></div>`}
        </section>
        ${(v.openings??[]).length?`<section class="kart" id="ins-acilislar"><div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Belediye ba\u015Fkan\u0131")}</p><h2 class="b2">${\u00E7("A\xE7\u0131l\u0131\u015F be\
kleyen i\u015Fler")}</h2></div><span class="ik-kutu">${ikon("scissors")}</span></div>
            <p class="kucuk">${\u00E7("\u015Eirketin bitirdi\u011Fi i\u015Fin a\xE7\u0131l\u0131\u015F\u0131n\u0131 sen yapars\u0131n: kurdeleyi kes, \u015Fehir duysun.")}</p>
            ${v.openings.map(j=>`<div class="ins-acilis"><b>${esc(insaatProjeAdi(j.kind))} \xB7 ${esc(bolgeAdi(j.region_id))}</b><span class="kucuk">${esc(j.company?.name??"")}</span>
              <button class="dugme altin kucuk-d" type="button" data-ins-ac="${esc(j.id)}">${ikon("scissors")}${\u00E7("A\xE7\u0131l\u0131\u015F\u0131 yap")}</button></div>`).join("")}
            <div class="form-mesaj" id="ins-acilis-mesaj"></div></section>`:""}
        <p class="ust-yazi ins-bolum">${\u00E7("\u015Eantiyeler")}</p>
        ${santiyeler.length?santiyeler.map(isKarti).join(""):`<p class="bos" id="ins-santiye-yok">${\u00E7("Bulundu\u011Fun \u015Fehirde ve \u015Firketlerinde s\xFCren \u015Fantiye yok.")}</p>`}
        <p class="ust-yazi ins-bolum">${\u00E7("A\xE7\u0131k ihaleler")}</p>
        ${ihaleler.length?ihaleler.map(isKarti).join(""):`<p class="bos" id="ins-ihale-yok">${\u00E7("\u015Eu an a\xE7\u0131k ihale yok. Belediye ba\u015Fkan\u0131 proje ba\u015Flat\u0131nca burada g\xF6r\xFCn\xFCr.")}\
</p>`}
        ${(v.plots??[]).length?`<p class="ust-yazi ins-bolum">${\u00E7("Konut arsalar\u0131")}</p>
          <section class="kart" id="ins-arsalar"><p class="kucuk">${\u00E7("\u015Eehir b\xFCy\xFCy\xFCnce a\xE7\u0131lan yeni evleri in\u015Faat \u015Firketleri yapar: arsay\u0131 \xFCstlen, malzemeyi ve i\u015Fi {g} g\xFCnde tamamla. Ev \u015Fehirden i\
lk sat\u0131ld\u0131\u011F\u0131nda fiyat\u0131n\u0131n %{o}'si \u015Firketinin kasas\u0131na ge\xE7er. Ayn\u0131 anda en \xE7ok {n} konut i\u015Fi; \xFCstlenilmeyen arsay\u0131 devlet a\xE7ar.",{g:sayi(
v.housing_rule?.days??3),o:sayi(Number(v.housing_rule?.share_ppm??0)/1e4),n:sayi(v.housing_rule?.max_open??2)})}</p>
            ${sirketler.length>1?`<label class="alan"><span>${\u00E7("\u015Eirket")}</span><select id="ins-arsa-sirket">${sirketler.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join(
"")}</select></label>`:""}
            <div class="liste">${v.plots.map(p=>`<div class="liste-satir" data-ins-arsa="${esc(p.house_id)}"><span class="liste-ikon altin">${ikon("house")}</span>
              <div><span class="tur">${esc(bolgeAdi(p.region_id))} \xB7 ${esc(\u00E7("{t} kapan\u0131r",{t:saatYaz(p.plot_until)}))}</span><b>${esc(\u00E7("{n} numaral\u0131 ev \xB7 {mahalle}",{n:sayi(
p.no),mahalle:typeof MAHALLE_TUR=="object"&&MAHALLE_TUR[p.zone]||p.zone}))}</b>
              <div class="alt">${esc(\u00E7("{m} malzeme, {i} i\u015F birimi \xB7 evin fiyat\u0131 {f} kr, pay\u0131n {kr} kr",{m:sayi(p.materials),i:sayi(p.work),f:kr(p.price_cr),kr:kr(p.share_cr)}))}\
</div></div>
              <button class="dugme altin kucuk-d" type="button" data-ins-ustlen="${esc(p.house_id)}">${ikon("hard-hat")}${\u00E7("\xDCstlen")}</button></div>`).join("")}</div>
            <div class="form-mesaj" id="ins-arsa-mesaj"></div></section>`:""}
        ${(v.recent??[]).length?`<p class="ust-yazi ins-bolum">${\u00E7("Son bitenler")}</p><div class="liste" id="ins-son">${v.recent.map(j=>`<div class="liste-satir" data-ins-son="${esc(j.id)}">
            <span class="liste-ikon ${j.status==="done"?"yesil":""}">${ikon(j.status==="done"?"check":"landmark")}</span>
            <div><span class="tur">${esc(saatYaz(j.ended_at))}</span><b>${esc(insaatIsAdi(j))} \xB7 ${esc(bolgeAdi(j.region_id))}</b>
            <div class="alt">${esc(INS_NEDEN[j.end_reason]??"")}${j.company?" \xB7 "+esc(j.company.name):""}${j.ceremony_at?" \xB7 "+esc(\u00E7("a\xE7\u0131l\u0131\u015F\u0131 Ba\u015Fkan {ad} yapt\u0131",
{ad:j.ceremony_by_name??""})):""}</div></div><span></span></div>`).join("")}</div>`:""}
        </div></div>`,bagla(),onde&&$(`#ins-${CSS.escape(onde)}`,kap)?.scrollIntoView({block:"start"})}async function yaz(el,is){const yer=$(".form-mesaj",el),b=$("button[type=submit]",el);b&&(b.disabled=
!0);try{await is(),Durum.ozet().catch(()=>{}),await tazele()}catch(err){yer&&(yer.innerHTML=`<div class="hata-kutusu" style="margin-top:12px">${ikon("circle-alert")}<span>${esc(hataMetni(err))}</span>\
</div>`),b&&(b.disabled=!1)}}function bagla(){for(const b of $$("[data-git]",kap))b.onclick=()=>Kabuk.git(b.dataset.git);const isOf=id=>[...v.tenders??[],...v.contracts??[],...v.sites??[]].find(x=>x.id===
id);for(const el of $$("[data-ins-teklif]",kap)){const j=isOf(el.dataset.insTeklif),fm=f(j.id);el.addEventListener("input",()=>{const d=new FormData(el);fm.bedel=String(d.get("bedel")??""),fm.gun=Number(
d.get("gun"))||fm.gun,d.get("sirket")&&(fm.sirket=String(d.get("sirket")))}),el.addEventListener("change",()=>{const d=new FormData(el);d.get("sirket")&&String(d.get("sirket"))!==fm.sirket&&(fm.sirket=
String(d.get("sirket")),ciz())}),el.addEventListener("submit",e=>{e.preventDefault();const alt=krediAlt(fm.bedel);if(!alt||alt<=0){$(".form-mesaj",el).innerHTML=`<div class="hata-kutusu">${ikon("circl\
e-alert")}<span>${esc(\u00E7("Bedeli kredi olarak yaz (\xF6r. {n}).",{n:kr(j.floor_price_cr)}))}</span></div>`;return}yaz(el,async()=>{await Sunucu.yap("construction_bid",{p_job:j.id,p_company:fm.sirket,
p_price_cr:alt,p_days:fm.gun}),tost(\u00E7("Teklifin verildi: {kr} kr, {g} g\xFCn. \u0130hale {zaman} biter.",{kr:kr(alt),g:sayi(fm.gun),zaman:saatYaz(j.tender_ends_at)}),"gavel")})})}for(const b of $$(
"[data-ins-geri]",kap))b.onclick=()=>{const j=isOf(b.dataset.insGeri),fm=f(j.id);onay({ust:\u00E7("\u0130hale"),baslik:\u00E7("Teklifi geri \xE7ek"),govde:`<p class="aciklama">${esc(\u00E7("Teklifin i\
haleden \xE7ekilir; ihale s\xFCrerken yeniden verebilirsin."))}</p>`,ad:\u00E7("Geri \xE7ek"),sinif:"mercan",ik:"undo-2",is:async()=>{await Sunucu.yap("construction_bid_withdraw",{p_job:j.id,p_company:fm.
sirket}),tost(\u00E7("Teklifin geri \xE7ekildi."),"undo-2"),await tazele()}})};for(const el of $$("[data-ins-teslim]",kap)){const j=isOf(el.dataset.insTeslim),fm=f(j.id);el.addEventListener("input",()=>{
fm.adet=Number(new FormData(el).get("adet"))||1}),el.addEventListener("submit",e=>{e.preventDefault(),yaz(el,async()=>{const r=await Sunucu.yap("construction_deliver",{p_job:j.id,p_qty:fm.adet});tost(
\u00E7("{n} in\u015Faat malzemesi \u015Fantiyede ({a}/{b}).",{n:sayi(fm.adet),a:sayi(r.materials_done),b:sayi(r.materials_needed)}),"package")})})}for(const b of $$("[data-ins-ustlen]",kap))b.onclick=
async()=>{const sirket=$("#ins-arsa-sirket",kap)?.value??(v.companies??[])[0]?.id,mesaj=$("#ins-arsa-mesaj",kap);if(!(!sirket||b.disabled)){b.disabled=!0;try{const r=await Sunucu.yap("construction_hou\
se_claim",{p_house:b.dataset.insUstlen,p_company:sirket});tost(\u00E7("Arsay\u0131 \xFCstlendin: {m} malzeme ve {i} i\u015F birimi, teslim {zaman}.",{m:sayi(r.materials_needed),i:sayi(r.work_needed),zaman:saatYaz(
r.deadline_at)}),"hard-hat"),tazele()}catch(e){b.disabled=!1,mesaj&&(mesaj.innerHTML=`<div class="hata-kutusu" role="alert">${ikon("circle-alert")}<span>${esc(hataMetni(e))}</span></div>`)}}};for(const b of $$(
"[data-ins-ac]",kap))b.onclick=async()=>{const j=(v.openings??[]).find(x=>x.id===b.dataset.insAc),mesaj=$("#ins-acilis-mesaj",kap);if(!(!j||b.disabled)){b.disabled=!0;try{const r=await Sunucu.yap("con\
struction_open",{p_job:j.id});insaatToreni({proje:insaatProjeAdi(j.kind),sehir:bolgeAdi(j.region_id),sirket:j.company?.name??"",baskan:r.ceremony_by_name??""},()=>tazele())}catch(e){b.disabled=!1,mesaj&&
(mesaj.innerHTML=`<div class="hata-kutusu" role="alert">${ikon("circle-alert")}<span>${esc(hataMetni(e))}</span></div>`)}}};for(const el of $$("[data-ins-calis]",kap)){const j=isOf(el.dataset.insCalis),
fm=f(j.id);el.addEventListener("change",()=>{fm.birim=Number(new FormData(el).get("birim"))||1}),el.addEventListener("submit",e=>{e.preventDefault(),!(typeof vincAc=="function"&&vincAc(j,fm.birim,()=>{
Durum.ozet().catch(()=>{}),tazele()}))&&yaz(el,async()=>{const r=await Sunucu.yap("construction_work",{p_job:j.id,p_units:fm.birim,p_expected_wage_cr:fm.birim*Number(j.wage_cr??0)});tost(\u00E7("\u015Eanti\
yede \xE7al\u0131\u015F\u0131yorsun: {n} birim, {kr} kredi hesab\u0131na ge\xE7ti. Biti\u015F {zaman}.",{n:sayi(r.shift?.units??fm.birim),kr:kr(r.shift?.wage_cr??0),zaman:saatYaz(r.shift?.ends_at)}),"\
hammer")})})}}const tazele=tazeleyici(async()=>{await yukle(),kapandi||ciz()});await yukle(),ciz();const b1=Durum.dinle("ulke-olay",({olay})=>{/^(construction\.|municipal\.)/.test(olay)&&tazele()}),saat=setInterval(
()=>{!kapandi&&document.visibilityState==="visible"&&tazele()},6e4);return()=>{kapandi=!0,b1(),clearInterval(saat)}}}),Parcalar.tamam("ek_98t_insaat","2026-12-26-cdcd0db6-c76c655c");
