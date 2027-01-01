// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (ek_31_sehir.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/ev",{async ac(kap){let v=null,odaKapat=null,zy=null;const partiEl=document.createElement("div");partiEl.id="parti-yer",partiEl.style.marginTop="20px";const partiKapat=EvPartisiKart.
ac(partiEl);let evIs=typeof Uyku=="object"&&Uyku.durum?"uyku":"ev",kilerYemek=null,kilerOkunuyor=!1,yiyen=null,uykuV=null,uykuIsliyor=!1,sabahDendi=!1,dolapZaman=null;async function yukle(){const[ev,kurallar,
,oda,harita,kariyer]=await Promise.all([Sunucu.cagir("my_home"),Durum.kurallar(),Durum.ozet(),Sunucu.cagir("home_layout"),Durum.harita().catch(()=>null),Sunucu.cagir("media_career").catch(()=>null)]),
[burasi,daireler]=await Promise.all([Sunucu.cagir("city",{p_region:ev.location_region_id}),Sunucu.cagir("city_flats",{p_region:ev.location_region_id,p_building:0}).catch(()=>null)]);v={ev,burasi,daireler,
kurallar,oda,harita,kariyer},uykuYukle()}async function uykuYukle(){const u=await Sunucu.cagir("sleep").catch(()=>null);!u||!kap.isConnected||(uykuV=u,typeof Uyku=="object"&&Uyku.yaz(u.sleep??null),uykuYaz())}
async function kilerYukle(){if(!kilerOkunuyor){kilerOkunuyor=!0;try{const h=await Sunucu.cagir("hobbies").catch(()=>null);if(!kap.isConnected)return;kilerYemek=h?.pantry??[]}finally{kilerOkunuyor=!1}kilerYaz()}}
const kilerVeri=()=>({erzak:Number(Durum.v.ozet?.balances?.find(x=>x.asset==="erzak@1")?.spendable??0),enerji:Number(Durum.v.askerlik?.soldier?.energy??0),enerjiMax:Number(Durum.v.askerlik?.soldier?.energy_max??
0),yemekler:kilerYemek,yiyen}),evGece=()=>v?.oda?.region_id&&typeof bolgeGecesi=="function"?bolgeGecesi(v.oda.region_id)>.5:!1;function kilerYaz(){const y=$("#ev-kiler-yer",kap);!y||!v||(y.innerHTML=evKilerHtml(
v.oda.items,kilerVeri()),evPanelBagla(y))}function uykuYaz(){const y=$("#ev-uyku-yer",kap);if(!y||!v)return;y.innerHTML=evUykuHtml(v.oda.items,uykuV,evGece()),evPanelBagla(y),typeof Uyku=="object"&&Uyku.
durum&&!sabahDendi&&Uyku.dakika()>=Uyku.enAz()&&(sabahDendi=!0,tost(\u00E7("G\xFCnayd\u0131n! \u0130yi uyudun; kalk\u0131nca keyfin artar."),"sun"))}function evIsSec(is,{yuru=!0}={}){typeof Uyku=="obj\
ect"&&Uyku.durum&&is!=="uyku"&&is!=="ev"&&(tost(\u00E7("Uyuyorsun; \xF6nce kalk."),"moon"),is="uyku"),evIs=evIs===is&&yuru&&is!=="ev"?"ev":is,clearTimeout(dolapZaman),dolapZaman=null,evIs==="dolap"&&document.
body.classList.contains("yer-modu")&&(dolapZaman=setTimeout(()=>{dolapZaman=null,kap.isConnected&&evIs==="dolap"&&dolabiAc(!0)},hareketAzalt?150:1100));const p=$(".ev-paneller",kap);if(p){p.dataset.evIs=
evIs;const d=$('[data-ev-panel="dolap"]',p);d&&v&&(d.innerHTML=evDolapHtml(v.oda.items,!!dolapZaman),evPanelBagla(d));for(const b of $$("[data-ev-is]",p))b.setAttribute("aria-pressed",String(b.dataset.
evIs===evIs));p.scrollTo?.({top:0,behavior:"auto"});const el=evIs==="ev"?null:$(`[data-ev-panel~="${evIs}"]`,p);el&&!hareketAzalt&&(el.classList.remove("ev-panel-gir"),el.offsetWidth,el.classList.add(
"ev-panel-gir")),!document.body.classList.contains("yer-modu")&&el&&el.scrollIntoView({block:"nearest",behavior:hareketAzalt?"auto":"smooth"})}evIs!=="ev"&&(yuru&&(odaKapat?.isineGit?.(evIs),typeof Ses==
"object"&&Ses.efekt(EV_IS_SES[evIs]??"dokunus",{guc:.7})),evIs==="kiler"&&kilerYemek===null&&kilerYukle(),evIs==="uyku"&&uykuYukle())}function dolabiAc(kendiliginden=!1){typeof GiyinmeKosesi=="object"&&
(GiyinmeKosesi.evden=!0);const is=Kabuk.git("hayat/gorunum");kendiliginden&&dokunusBeklet(is)}function evPanelBagla(el){for(const b of $$("[data-ev-kapat]",el))b.onclick=()=>evIsSec("ev",{yuru:!1});for(const b of $$(
"[data-ev-dolap]",el))b.onclick=()=>dolabiAc();for(const b of $$("[data-git]",el))b.onclick=()=>Kabuk.git(b.dataset.git);const ye=$("#ev-erzak-ye",el);ye&&(ye.onclick=()=>erzakYe(ye));for(const b of $$(
"[data-ev-ye]",el))b.onclick=()=>yemekYe(b);const yat=$("#ev-yat",el);yat&&(yat.onclick=()=>uyu(yat));const kalk=$("#ev-kalk",el);kalk&&(kalk.onclick=()=>uyan(kalk))}async function erzakYe(b){if(!yiyen){
yiyen="erzak",kilerYaz();try{const r=await Sunucu.yap("war_eat");tost(\u00E7("Erzak yedin: enerji {e}. \xC7antada {n} erzak kald\u0131.",{e:Number(r.energy),n:Number(r.food_left)}),"croissant"),oda3bOrnek&&
Uc.cizici?.etkin===oda3bOrnek&&oda3bOrnek.yeOyna(Number(r.food_left)),await Promise.all([Durum.ozet(),Durum.askerlik()]).catch(()=>{})}catch(e){tost(hataMetni(e),"circle-alert")}finally{yiyen=null}kilerYaz()}}
async function yemekYe(b){if(yiyen)return;const[tarif,kalite]=String(b.dataset.evYe).split("|");yiyen=b.dataset.evYe,kilerYaz();try{const r=await Sunucu.yap("meal_eat",{p_recipe:tarif,p_quality:Number(
kalite)});tost(\u00E7("Afiyet olsun: {yemek}.",{yemek:typeof yemekAdi=="function"?yemekAdi(tarif):tarif})+(typeof keyifEki=="function"?keyifEki(r,r?.mood_source):""),"croissant"),Number(r?.mood_gain??
0)>0&&evUcanYazi($(`[data-ev-ye="${CSS.escape(b.dataset.evYe)}"]`,kap)??b,\u00E7("+{n} keyif",{n:Number(r.mood_gain)})),oda3bOrnek&&Uc.cizici?.etkin===oda3bOrnek&&oda3bOrnek.yeOyna(Number(Durum.v.ozet?.
balances?.find(x=>x.asset==="erzak@1")?.spendable??0)),kilerYemek=r?.pantry??kilerYemek}catch(e){tost(hataMetni(e),"circle-alert")}finally{yiyen=null}kilerYaz(),kilerYukle()}async function uyu(b){if(!uykuIsliyor){
uykuIsliyor=!0,b.disabled=!0;try{uykuV=await Uyku.yat(),sabahDendi=!1,tost(\u00E7("\u0130yi uykular! En az {n} saat uyuyup kalk\u0131nca keyfin artar. Uygulamay\u0131 kapatabilirsin.",{n:Math.round(Uyku.
enAz()/60)}),"moon"),typeof Ses=="object"&&Ses.efekt("tamam",{guc:.5})}catch(e){tost(hataMetni(e),"circle-alert"),uykuYukle()}finally{uykuIsliyor=!1}uykuYaz()}}async function uyan(b){if(!uykuIsliyor){
uykuIsliyor=!0,b.disabled=!0;try{const r=await Uyku.kalk();Uyku.sonucYaz(r,b)}catch(e){e?.kod!=="SLEEP_NOT_ASLEEP"&&tost(hataMetni(e),"circle-alert")}finally{uykuIsliyor=!1}uykuYukle(),uykuYaz()}}function evimKarti(ev,kurallar){
const h=ev.house;if(!h)return`<section class="kart">
          <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Evim")}</p><h2 class="b2">${\u00E7("Hen\xFCz evin yok")}</h2></div><span class="ik-kutu">${ikon("bed")}</span></div>
          <p class="aciklama">${\u00E7("\u0130kamet etti\u011Fin \u015Fehirde \xFCcretsiz bir pansiyon odan var. Ev almak istersen bulundu\u011Fun \u015Fehrin sat\u0131l\u0131k evlerine bak.")}</p>
          <div class="yasa-bant">${ikon("key-round")}<span>${\u00E7("Ev oyunda g\xFC\xE7 vermez: sava\u015F g\xFCc\xFC, oy a\u011F\u0131rl\u0131\u011F\u0131 ya da gelir getirmez. \u015Eehirde evin g\xF6r\xFCn\xFCr; odan\u0131 d\xF6\u015Feyip arkada\u015Flar\u0131n\u0131 a\u011F\u0131rlayabilir\
sin.")}</span></div>
        </section>`;const ucretPpm=kurallar.data.market.serviceFeePpm,satista=h.for_sale,vergi=satista&&h.sale_tax_ppm!=null?Math.floor(h.price*h.sale_tax_ppm/1e6):null,bedel=satista?Math.floor(h.price*
ucretPpm/1e6):null;return`<section class="kart">
        <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Evim")}</p><h2 class="b2">${esc(evAdres(h))}</h2></div><span class="ik-kutu">${ikon("house")}</span></div>
        <div class="bilgi-izgara">
          <div><small>${\u00E7("\u015Eehir")}</small><b>${esc(bolgeAdi(h.region_id))}</b></div>
          <div><small>${\u00E7("Mahalle")}</small><b>${esc(MAHALLE_TUR[h.zone]??h.zone)}</b></div>
          <div><small>${\u00E7("Ev")}</small><b>${esc(evOzellik(h))}</b></div>
          <div><small>${\u00E7("Kap\u0131da ad\u0131n")}</small><b>${h.visible?\u00E7("G\xF6r\xFCn\xFCyor"):\u00E7("Gizli")}</b></div>
        </div>
        ${satista?`<div class="bilgi-kutusu">${ikon("hand-coins")}<span>${\u00E7("Evin sat\u0131\u015Fta: <b>{kr} kredi</b>.",{kr:kr(h.price)})}${vergi!=null?" "+\u00E7("Sat\u0131l\u0131nca sat\u0131\u015F vergisi ({vo},\
 {vk} kredi) ve hizmet bedeli ({ho}, {hk} kredi) d\xFC\u015F\xFCl\xFCr; eline <b>{net} kredi</b> ge\xE7er.",{vo:ppmYuzde(h.sale_tax_ppm),vk:kr(vergi),ho:ppmYuzde(ucretPpm),hk:kr(bedel),net:kr(h.price-
vergi-bedel)}):""}</span></div>`:""}
        <div class="oneri-dugmeler" style="margin-top:14px">
          <button class="dugme ${satista?"ikincil":""} kucuk-d" id="ev-sat">${ikon("hand-coins")}${satista?\u00E7("Fiyat\u0131 de\u011Fi\u015Ftir"):\u00E7("Sat\u0131\u015Fa \xE7\u0131kar")}</button>
          ${satista?`<button class="dugme ikincil kucuk-d" id="ev-cek">${ikon("x")}${\u00E7("Sat\u0131\u015Ftan \xE7ek")}</button>`:""}
          <button class="dugme sade kucuk-d" id="ev-gorunur">${ikon(h.visible?"lock":"eye")}${h.visible?\u00E7("Ad\u0131m\u0131 gizle"):\u00E7("Ad\u0131m\u0131 g\xF6ster")}</button>
        </div>
        <p class="kucuk" style="margin-top:10px">${\u00E7("Sisteme geri sat\u0131\u015F yoktur; evini ba\u015Fka bir oyuncuya satabilirsin. B\xF6lge fethedilse de ev senin kal\u0131r.")}</p>
      </section>`}function ikametKarti(ev,kurallar){const gun=kurallar.data.city.housing.moveCooldownDays,baska=ev.location_region_id!==ev.residence_region_id;return`<section class="kart">
        <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("\u0130kamet")}</p><h2 class="b2">${esc(bolgeAdi(ev.residence_region_id))}</h2></div><span class="ik-kutu">${ikon("map-pin-house")}</spa\
n></div>
        <p class="aciklama">${\u00E7("Oturdu\u011Fun \u015Fehir. Orada \xE7al\u0131\u015Ft\u0131k\xE7a \u015Fehrin b\xFCy\xFCmesine say\u0131l\u0131rs\u0131n. Belediye se\xE7imi ve yerel direni\u015F hakk\u0131 da ikametine g\xF6re olacak.")}\
</p>
        ${baska?ev.can_move_here?`<div class="yasa-bant">${ikon("map-pin")}<span>${\u00E7("\u015Eu an <b>{bolge}</b> b\xF6lgesindesin. Buraya ta\u015F\u0131nabilirsin; ta\u015F\u0131nma {n} g\xFCnde bir yap\u0131l\u0131r.",
{bolge:esc(bolgeAdi(ev.location_region_id)),n:Number(gun)})}
               ${ev.house?\u00E7("Evin oldu\u011Fu yerde kal\u0131r."):\u00E7("\xDCcretsiz odan da seninle gelir.")}</span></div>
             <button class="dugme altin" id="tasin">${ikon("map-pin-house")}${\u00E7("Buraya ta\u015F\u0131n")}</button>`:`<p class="kucuk">${\u00E7("\u015Eu an <b>{bolge}</b> b\xF6lgesindesin. Ta\u015F\u0131nma {n} g\xFC\
nde bir; en erken {zaman}.",{bolge:esc(bolgeAdi(ev.location_region_id)),n:Number(gun),zaman:esc(saatYaz(ev.next_move_at))})}</p>`:`<p class="kucuk">${ikon("map-pin")} ${\u00E7("\u015Eu an da burada bulunuy\
orsun.")}${ev.next_move_at&&Date.parse(ev.next_move_at)>Date.now()?" "+\u00E7("Sonraki ta\u015F\u0131nma en erken {zaman}.",{zaman:esc(saatYaz(ev.next_move_at))}):""}</p>`}
      </section>`}function gelisimKarti(sh,kurallar){const n=sh.next;return`<section class="kart">
        <div class="kart-resim mekan" style="background-image:url('img/mekan_belediye_k.webp')"></div>
        <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Belediye")} \xB7 ${esc(bolgeAdi(sh.region_id))}</p><h2 class="b2">${\u00E7("\u015Eehrin geli\u015Fimi")}</h2></div>
          <span class="cip altin">${\u00E7("{n}. seviye",{n:Number(sh.level)})} \xB7 ${esc(\u00E7v(sh.level_name))}</span></div>
        <p class="aciklama">${\u00E7("\u015Eehir; burada oturup son {n} g\xFCnde \xE7al\u0131\u015Fan sakinler ve \u015Fehirdeki i\u015Fletmelerle b\xFCy\xFCr. Seviye d\xFC\u015Fmez; her seviyede yeni evler a\xE7\u0131l\u0131r.",
{n:Number(kurallar.data.city.activeWindowDays)})}</p>
        ${n?`<div class="yigin" style="margin-top:12px">
            <p class="kucuk">${\u00E7("Sonraki seviye:")} <b>${esc(\u00E7v(n.name))}</b> ${\u00E7("(iki \u015Fart birlikte)")}</p>
            ${gelisimCubugu(\u00E7("Etkin sakin"),sh.active_residents,n.activeResidents)}
            ${gelisimCubugu(\u00E7("\u0130\u015Fletme"),sh.companies,n.companies,"deniz")}
          </div>`:`<p class="bos">${\u00E7("\u015Eehir en y\xFCksek seviyede.")}</p>`}
        <p class="kucuk" style="margin-top:12px">${\u00E7("Say\u0131lar {n} dakikada bir g\xFCncellenir",{n:10})}${sh.computed_at?" "+\u00E7("(son: {zaman})",{zaman:esc(saatYaz(sh.computed_at))}):""}.\
</p>
      </section>`}function evlerKarti(ev,sh){const satilik=sh.houses.filter(x=>x.for_sale&&!x.mine),sahipli=sh.houses.filter(x=>x.owned).length,evimVar=!!ev.house;return`<section class="kart">
        <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Konut")} \xB7 ${esc(bolgeAdi(sh.region_id))}</p><h2 class="b2">${\u00E7("Sat\u0131l\u0131k evler")}</h2></div><span class="cip">${\u00E7(
"{n} ev",{n:sh.houses.length})} \xB7 ${\u00E7("{n} sahipli",{n:sahipli})}</span></div>
        <p class="aciklama">${\u00E7("\u015Eehirden al\u0131nan evin bedeli sisteme gider (yak\u0131l\u0131r). Oyuncunun satt\u0131\u011F\u0131 evde bedel sat\u0131c\u0131ya ge\xE7er.")}${evimVar?" "+
\u00E7("Karakter ba\u015F\u0131na bir ev: yenisini almak i\xE7in \xF6nce evini sat."):""}</p>
        ${satilik.length?`<div class="liste">${satilik.map(x=>`<div class="liste-satir">
            <span class="liste-ikon ${x.zone==="merkez"?"mercan":x.zone==="kenar"?"yesil":""}">${ikon("house")}</span>
            <div><span class="tur">${esc(MAHALLE_TUR[x.zone]??x.zone)} \xB7 ${x.seller==="city"?\u00E7("\u015Eehirden"):\u00E7("Oyuncudan")}</span><b>${esc(evAdres(x))}</b>
              <div class="alt">${esc(evOzellik(x))}${x.seller==="player"&&x.owner_name?" \xB7 "+\u00E7("satan: {ad}",{ad:esc(x.owner_name)}):""}</div>
              <div class="odul"><span>${ikon("coins")}${\u00E7("{kr} kr",{kr:kr(x.price)})}</span></div></div>
            <button class="dugme kucuk-d" data-ev-al="${esc(x.house_id)}" ${evimVar?"disabled":""}>${ikon("key-round")}${\u00E7("Sat\u0131n al")}</button>
          </div>`).join("")}</div>`:`<p class="bos">${\u00E7("Bu \u015Fehirde \u015Fu an sat\u0131l\u0131k ev yok. \u015Eehir b\xFCy\xFCd\xFCk\xE7e yeni evler a\xE7\u0131l\u0131r.")}</p>`}
      </section>`}function dairelerKarti(ev,d,sh){const binalar=d?.buildings??[];if(!binalar.length)return"";const satilik=binalar.reduce((t,b)=>t+Number(b.for_sale??0),0),evimVar=!!ev.house;return`<s\
ection class="kart" id="daireler-kart">
        <div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Konut")} \xB7 ${esc(bolgeAdi(sh.region_id))}</p><h2 class="b2">${\u00E7("Apartman daireleri")}</h2></div><span class="cip">${\u00E7("{n\
} apartman",{n:sayi(binalar.length)})} \xB7 ${\u00E7("{n} sat\u0131l\u0131k",{n:sayi(satilik)})}</span></div>
        <p class="aciklama">${\u00E7("Daire de ev say\u0131l\u0131r: karakter ba\u015F\u0131na bir konut (ev ya da daire). \u015Eehirden al\u0131nan dairenin bedeli sisteme gider; oyuncunun satt\u0131\u011F\u0131nda bedel sat\u0131c\u0131ya ge\xE7er. \u015Eehir b\
\xFCy\xFCd\xFCk\xE7e yeni apartmanlar a\xE7\u0131l\u0131r.")}</p>
        <div class="liste">${binalar.filter(b=>Number(b.for_sale??0)>0).map(b=>`<div class="liste-satir">
            <span class="liste-ikon ${b.zone==="merkez"?"mercan":""}">${ikon("building")}</span>
            <div><span class="tur">${esc(MAHALLE_TUR[b.zone]??b.zone)}</span><b>${esc(\u00E7("{b}. Apartman",{b:Number(b.building_no)}))}</b>
              <div class="alt">${esc(\u00E7("{k} kat \xB7 {n} daire \xB7 {s} sat\u0131l\u0131k",{k:sayi(b.floors),n:sayi(b.flats),s:sayi(b.for_sale)}))}</div></div>
            <button class="dugme kucuk-d" data-apartman="${Number(b.building_no)}">${ikon("door-open")}${\u00E7("Daireler")}</button>
          </div>`).join("")||`<p class="bos">${\u00E7("Bu \u015Fehirde \u015Fu an sat\u0131l\u0131k daire yok.")}</p>`}</div>
        ${evimVar?`<p class="kucuk" style="margin-top:10px">${\u00E7("Evin var: daire almak i\xE7in \xF6nce evini sat.")}</p>`:""}
      </section>`}async function apartmanAc(no,ev,kurallar){let j;try{j=await Sunucu.cagir("city_flats",{p_region:ev.location_region_id,p_building:no})}catch(e){tost(hataMetni(e),"circle-alert");return}
const b=(j.buildings??[]).find(x=>Number(x.building_no)===no)??{},satilik=(j.flats??[]).filter(x=>x.for_sale&&!x.mine).map(x=>({...x,kind:"flat",zone:b.zone,region_id:j.region_id,price:Number(x.price_cr),
floors:1,garden:!1})),evimVar=!!ev.house;pencere({ust:\u00E7("Apartman daireleri"),baslik:\u00E7("{b}. Apartman",{b:no}),govde:satilik.length?`<div class="liste">${satilik.map(x=>`<div class="liste-sa\
tir">
          <span class="liste-ikon">${ikon("house")}</span>
          <div><span class="tur">${esc(\u00E7("{k}. kat",{k:Number(x.floor)}))} \xB7 ${x.seller==="city"?\u00E7("\u015Eehirden"):\u00E7("Oyuncudan")}</span><b>${esc(\u00E7("Daire {d}",{d:Number(x.flat_no)}))}\
</b>
            ${x.seller==="player"&&x.owner_name?`<div class="alt">${esc(\u00E7("satan: {ad}",{ad:x.owner_name}))}</div>`:""}
            <div class="odul"><span>${ikon("coins")}${\u00E7("{kr} kr",{kr:kr(x.price)})}</span></div></div>
          <button class="dugme kucuk-d" data-daire-al="${Number(x.flat_no)}" ${evimVar?"disabled":""}>${ikon("key-round")}${\u00E7("Sat\u0131n al")}</button>
        </div>`).join("")}</div>`:`<p class="bos">${\u00E7("Bu apartmanda \u015Fu an sat\u0131l\u0131k daire yok.")}</p>`,dugmeler:[{ad:\u00E7("Kapat")}]});for(const d of $$("[data-daire-al]"))d.onclick=
()=>{const x=satilik.find(y=>Number(y.flat_no)===Number(d.dataset.daireAl));d.closest(".perde")?.querySelector(".pencere-dugmeler button")?.click(),satinAlSor(x,ev,kurallar)}}function ciz(){const{ev,burasi,
kurallar}=v,h=ev.house,bant=h?mekanBant("oda_ev_salon",\u00E7("Evin \xB7 i\xE7eriden"),evAdres(h),\u00E7("{ozellik} ev \xB7 {sehir}",{ozellik:evOzellik(h),sehir:bolgeAdi(h.region_id)})):mekanBant("oda\
_pansiyon",\u00E7("Ba\u015Flang\u0131\xE7 odas\u0131 \xB7 i\xE7eriden"),\u00E7("Pansiyon odan"),\u00E7("{sehir} \xB7 \xFCcretsiz ve s\xFCresiz. Kira, bor\xE7 ya da ceza yok; uzun s\xFCre girmesen de odan kaybolmaz.",
{sehir:bolgeAdi(ev.residence_region_id)}));kap.innerHTML=`<div class="sayfa yer-ekran ev-yer-ekran">
        ${typeof yerUstHtml=="function"?yerUstHtml({ust:h?\u00E7("Evin"):\u00E7("Pansiyon odan"),ad:h?evAdres(h):bolgeAdi(ev.residence_region_id),kapi:"ev"}):""}
        ${bant}
        <div class="oneri-dugmeler ev-kare-dugme" style="margin-bottom:12px">${kareSahneDugmeHtml("home",Durum.v.ozet?.character?.id)}</div>
        <div id="oda-yer"></div>
        <div class="yer-paneller ev-paneller" data-ev-is="${esc(evIs)}">
          ${evIslerHtml(evIs,v.oda.items)}
          <div data-ev-panel="dolap">${evDolapHtml(v.oda.items,!!dolapZaman)}</div>
          <div data-ev-panel="kiler" id="ev-kiler-yer"></div>
          <div data-ev-panel="uyku" id="ev-uyku-yer"></div>
          <div data-ev-panel="masa"><div id="parti-tutucu"></div></div>
          <div id="evim-konfor-yer" class="ev-bolum" data-ev-panel="uyku ev">${evKonforKarti(v.oda,Durum.v.askerlik?.mood)}</div>
          <div class="izgara iki ev-bolum" data-ev-panel="ev">${evimKarti(ev,kurallar)}${ikametKarti(ev,kurallar)}</div>
          ${v.kariyer?.home_studio?`<div class="ev-bolum" data-ev-panel="ev">${yayinKosesiKartHtml(v.kariyer.home_studio)}</div>`:""}
          <div class="izgara iki ev-bolum" data-ev-panel="ev">${evlerKarti(ev,burasi)}${dairelerKarti(ev,v.daireler,burasi)}${gelisimKarti(burasi,kurallar)}</div>
        </div>
      </div>`,$("#parti-tutucu",kap)?.replaceWith(partiEl),typeof yerUstBagla=="function"&&yerUstBagla(kap),bagla();for(const b of $$(".ev-isler [data-ev-is]",kap))b.onclick=()=>evIsSec(b.dataset.evIs);
evPanelBagla($("[data-ev-panel=dolap]",kap)),kilerYaz(),uykuYaz(),evIs==="kiler"&&kilerYemek===null&&kilerYukle(),odaKapat?.(),odaKapat=OdaPaneli.ac($("#oda-yer",kap),v.oda,{sehir:Number(v.harita?.cities?.[v.
oda.region_id]??1),yenile:()=>tazele(),ziyaret:zy,kaydedildi:yeni=>{v.oda=yeni,konforYaz(),Durum.askerlik().then(konforYaz).catch(()=>{})},esya:is=>evIsSec(is,{yuru:!1})})}function konforYaz(){const y=$(
"#evim-konfor-yer",kap);y&&v?.oda&&(y.innerHTML=evKonforKarti(v.oda,Durum.v.askerlik?.mood))}function bagla(){const{ev,burasi,kurallar}=v,h=ev.house;yayinKosesiBagla(kap,()=>tazele()),$("#ev-sat",kap)?.
addEventListener("click",()=>satisaCikar(h,kurallar)),$("#ev-cek",kap)?.addEventListener("click",()=>islem("house_unlist",{p_house:h.house_id},\u00E7("Evin sat\u0131\u015Ftan \xE7ekildi."),"house")),$(
"#ev-gorunur",kap)?.addEventListener("click",async()=>{try{await Sunucu.cagir("house_visibility",{p_visible:!h.visible}),tost(h.visible?\u00E7("Ad\u0131n evinde g\xF6r\xFCnmeyecek."):\u00E7("Ad\u0131n evin\
de g\xF6r\xFCnecek."),h.visible?"lock":"eye")}catch(e){tost(hataMetni(e),"circle-alert")}await tazele()}),$("#tasin",kap)?.addEventListener("click",()=>islem("residence_move",{},\u00E7("\u0130kametin art\u0131k\
 {sehir}.",{sehir:bolgeAdi(ev.location_region_id)}),"map-pin-house"));for(const b of $$("[data-ev-al]",kap))b.onclick=()=>satinAlSor(burasi.houses.find(x=>x.house_id===b.dataset.evAl),ev,kurallar);for(const b of $$(
"[data-apartman]",kap))b.onclick=()=>apartmanAc(Number(b.dataset.apartman),ev,kurallar)}function satisaCikar(h,kurallar){const enCok=kurallar.data.city.housing.maxListingPriceCr,ucretPpm=kurallar.data.
market.serviceFeePpm;pencereForm({ust:h.for_sale?\u00E7("Fiyat\u0131 de\u011Fi\u015Ftir"):\u00E7("Evi sat\u0131\u015Fa \xE7\u0131kar"),baslik:evAdres(h),onayAd:h.for_sale?\u00E7("Fiyat\u0131 kaydet"):
\u00E7("Sat\u0131\u015Fa \xE7\u0131kar"),onayIkon:"hand-coins",govde:`<p class="aciklama">${\u00E7("Fiyat\u0131 sen belirlersin (en \xE7ok {kr} kredi). Sat\u0131\u015F vergisi b\xF6lgenin \xFClkesinin bug\xFCnk\xFC oran\u0131yla, ilan \
an\u0131nda kilitlenir; hizmet bedeli {oran}. \u0130kisi sat\u0131l\u0131nca senin pay\u0131ndan d\xFC\u015F\xFCl\xFCr.",{kr:kr(enCok),oran:ppmYuzde(ucretPpm)})}</p>
          <label class="alan"><span>${\u00E7("Fiyat (kredi)")}</span><input name="fiyat" inputmode="decimal" autocomplete="off" required value="${h.for_sale?kr(h.price):""}"></label>`,is:async d=>{const fiyat=krediAlt(
d.get("fiyat"));if(!Number.isFinite(fiyat)||fiyat<100)throw new Error(\u00E7("Ge\xE7erli bir fiyat yaz (en az 1 kredi)."));if(fiyat>enCok)throw new Error(\u00E7("Fiyat en \xE7ok {kr} kredi olabilir.",
{kr:kr(enCok)}));await Sunucu.yap("house_list",{p_house:h.house_id,p_price:fiyat}),tost(\u00E7("Evin {kr} krediden sat\u0131\u015Fta.",{kr:kr(fiyat)}),"hand-coins"),await tazele()}})}function satinAlSor(x,ev,kurallar){
evSatinAlSor(x,ev,kurallar,{once:()=>{for(const b of $$("button",kap))b.disabled=!0},sonra:()=>tazele()})}async function islem(fn,args,mesaj,ik){for(const b of $$("button",kap))b.disabled=!0;try{await Sunucu.
yap(fn,args),tost(mesaj,ik)}catch(e){tost(hataMetni(e),"circle-alert")}await tazele()}const tazele=tazeleyici(async()=>{await yukle(),ciz(),zy&&!zy.s&&zy.gir()});await yukle(),zy=EvZiyareti.ac(null),ciz(),
kap.isConnected&&zy.gir();const b1=Durum.dinle("olay",({olay})=>{/^(house\.|travel\.)/.test(olay)&&tazele()}),b2=typeof Uyku=="object"?Uyku.dinle(()=>{!Uyku.durum&&evIs==="uyku"&&(sabahDendi=!1),uykuYaz()}):
()=>{},b3=Durum.dinle("ozet",()=>{evIs==="kiler"&&!yiyen&&kilerYaz()}),b4=Durum.dinle("askerlik",()=>{evIs==="kiler"&&!yiyen&&kilerYaz()}),sayac=setInterval(()=>{!document.hidden&&typeof Uyku=="object"&&
Uyku.durum&&uykuYaz()},6e4);return()=>{b1(),b2(),b3(),b4(),clearInterval(sayac),clearTimeout(dolapZaman),odaKapat?.(),partiKapat(),zy.kapat()}}}),Kabuk.kaydet("sehir/yol",{ac:kap=>yolYerEkrani(kap)}),
Parcalar.tamam("ek_31_sehir","2027-01-01-81ecfb07-e13b42f3");
