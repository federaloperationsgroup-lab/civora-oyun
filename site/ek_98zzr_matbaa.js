// Civora istemcisi 2026-12-28-0f84fa32-440ec03b (ek_98zzr_matbaa.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";Kabuk.kaydet("sehir/matbaa",{async ac(kap){let n=null,b=null,kapandi=!1,ayr="",okunuyor=!1,ilkCizim=!0,kapak=null,bekliyor=!1,odakX=[-1,1];const yr=YerRehberi.durum(),tanisti=yerTanisti("matbaa");yerTanis(
"matbaa");let ilkHaber=null,haberDegisti=!1;const makaleler=new Map;async function yukle(){[n,b]=await Promise.all([Sunucu.cagir("news_feed",{p_mode:"recent",p_limit:20}).catch(()=>({articles:[]})),Sunucu.
cagir("morning_bulletin").catch(()=>null)]),makaleler.clear();for(const a of n?.articles??[])makaleler.set(a.article_id,a)}const veri=()=>matbaaVerisi(n,b),bultenSatirlari=()=>{const l=gundemBultenSatirlari(
b,{sabah:!0}),kayit=(b?.records??[]).map(r=>resmiMetin(r)[1]).filter(m=>m&&m!==\u00E7("Resm\xEE kay\u0131t")),manset=(b?.headlines??[]).map(a=>\u00E7("{gazete} yaz\u0131yor: {baslik}",{gazete:a.newspaper??
\u00E7("Gazete"),baslik:a.title})),hepsi=[...l,...kayit,...manset];return hepsi.length?hepsi:[\u00E7("Gece sakin ge\xE7ti; kayda ge\xE7en yeni bir olay yok.")]};function defneSozu(d){const ic=matbaaDefneSozu(
d);if(ilkHaber??=ic.soz,ic.soz!==ilkHaber&&(haberDegisti=!0),haberDegisti)return ic;const u=yerelUlke(Durum.v.ozet?.character?.location)??rehberUlke,once=tanisti?yerelSelam(yerelAn(yerelSaatDilimi(u)).
saat):\u00E7("Ho\u015F geldin! Buras\u0131 \xFClkenin matbaas\u0131: gazeteler burada bas\u0131l\u0131r; iplerde man\u015Fetler, masalarda yazarlar, panoda sabah b\xFClteni.");return{soz:yerSoz(tanisti,
once,ic.soz),eylem:ic.eylem}}function defneEylem(e){e?.tur==="oku"?makaleAc(e.id,tazele):e?.tur==="git"&&Kabuk.git(e.rota)}function sec(ad){const d=veri();ayr=matbaaAyrinti(d,ad);const el=$("#matbaa-a\
yrinti",kap);el&&(el.textContent=ayr);const[tur,i]=String(ad).split(":"),s=tur==="sayfa"?d.sayfalar[Number(i)]:null,oku=$("#matbaa-oku",kap);oku&&(oku.hidden=!s,oku.dataset.makale=s?.id??"")}const etkin3b=()=>!!matbaa3bOrnek&&
Uc.cizici?.etkin===matbaa3bOrnek&&!!kapak?.benim(matbaa3bOrnek);function birak(){matbaa3bOrnek&&kapak?.benim(matbaa3bOrnek)&&Uc.cizici?.etkin===matbaa3bOrnek&&Uc.cizici.birak(matbaa3bOrnek),kapak?.sahnedenAyir(
matbaa3bOrnek)}const yerModu=()=>document.body.classList.contains("yer-modu")&&matchMedia("(orientation: landscape)").matches;function odakYaz(){const p=$(".yer-paneller",kap);odakX=!yerModu()||!p?[-1,
1]:acikPay(p),etkin3b()&&matbaa3bOrnek.odak(...odakX)}const boyutDinle=()=>odakYaz();addEventListener("resize",boyutDinle);function ciz(){const d=veri(),ulke=d.ulke??Durum.v.ozet?.character?.citizenship??
"",satirlar=bultenSatirlari(),{esya}=OyunDili,kayma=$(".yer-paneller",kap)?.scrollTop??0,defne=defneSozu(d),cizilen=etkin3b()&&kapak?.durumu==="hazir";kapak?.sahnedenAyir(matbaa3bOrnek),kap.innerHTML=
`<div class="sayfa yer-ekran matbaa-yer-ekran" id="matbaa-ekran" style="--bolum:${MATBAA_BOLUM}">
        ${yerUstHtml({ust:\u00E7("{ulke} Matbaas\u0131",{ulke:ulkeAdi(ulke)}),ad:d.baski?\u00E7("Yeni say\u0131 bas\u0131l\u0131yor"):\u00E7("Matbaan\u0131n salonu"),kapi:""})}
        <div class="sayfa-bas"><div>${ulkeUst(ulke,\u00E7("\u015Fehrin gazete binas\u0131"))}<h1 class="b1">${esc(\u00E7("{ulke} Matbaas\u0131",{ulke:ulkeAdi(ulke)}))}</h1>
          <p class="aciklama">${\u00E7("\xDClkenin gazeteleri burada bas\u0131l\u0131r: yeni say\u0131 \xE7\u0131k\u0131nca bask\u0131 makinesi d\xF6ner, man\u015Fetler iplere as\u0131l\u0131r, y\u0131\u011F\u0131n okunduk\xE7a b\xFCy\xFCr, yazarlar masalar\u0131ndad\u0131r. Panoda sabah\
 b\xFClteni.")}</p></div>
          <span class="ik-kutu">${ikon("newspaper")}</span></div>
        ${YerRehberi.html("defne",defne,yr)}
        <section class="kart matbaa-kart" id="matbaa-salon"><div class="kart-bas"><div><p class="ust-yazi">${\u00E7("Matbaa")}</p><h2 class="b2">${d.baski?\u00E7("Yeni say\u0131 bas\u0131l\u0131yor"):
\u00E7("Matbaan\u0131n salonu")}</h2></div></div>
          <div class="matbaa-sahne sahne3b" id="matbaa-sahne" data-mod="3b">${SahneKapak.html("matbaa",\u00E7("Matbaa a\xE7\u0131l\u0131yor\u2026"))}</div>
          <div class="matbaa-secim">
            <p class="kucuk matbaa-ayrinti" id="matbaa-ayrinti" data-hep aria-live="polite">${esc(ayr||\u00E7("Bir sayfaya, makineye, y\u0131\u011F\u0131na, panoya ya da masaya dokun: ayr\u0131nt\u0131s\u0131 burada."))}\
</p>
            <button class="dugme ikincil kucuk-d" type="button" id="matbaa-oku" hidden>${ikon("book-open")}${\u00E7("Haberi oku")}</button></div></section>
        <div class="izgara iki yer-paneller">
          <section class="matbaa-gunluk" id="matbaa-gunluk" data-gazete-kart></section>
          ${Afis.acikMi()?`<section class="op" id="matbaa-afis">
            <div class="op-bas"><span class="op-esya kucuk op-esya-ik">${ikon("image")}</span><div class="op-bas-yazi"><p class="op-ust">${\u00E7("Afi\u015F masas\u0131")}</p><h2>${\u00E7("Afi\u015Fini bas\
, s\xFCtuna as")}</h2></div></div>
            <p class="op-not">${\u00E7("Konserin, adayl\u0131\u011F\u0131n, d\xFCkk\xE2n\u0131n ya da ma\xE7\u0131n i\xE7in: karakterin afi\u015Fte, afi\u015Fin meydandaki s\xFCtunda.")}</p>
            <div class="op-satir"><button type="button" class="dugme altin kucuk-d" data-afis-yap="">${ikon("image")}${\u00E7("Afi\u015Fini yap")}</button>
              <button type="button" class="dugme ikincil kucuk-d" data-afis-sutun>${ikon("layout-grid")}${\u00E7("\u015Eehrin afi\u015Fleri")}</button></div></section>`:""}
          <section class="op matbaa-sayi" id="matbaa-sayi">
            <div class="op-bas">${esya("calisma_masasi",{ik:"newspaper"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\xDClkenin gazeteleri")}</p>
              <h2>${d.baski?\u00E7("Yeni say\u0131 \xE7\u0131kt\u0131"):\u00E7("Bug\xFCnk\xFC say\u0131")}</h2></div></div>
            <div class="op-govde">
              <div class="op-sayi"><small>${\u00E7("Son makale")}</small><b><span data-say="${Number(d.makale)}">${sayi(d.makale)}</span></b></div>
              <div class="op-sayi"><small>${\u00E7("Okunma")}</small><b><span data-say="${Number(d.okunma)}">${sayi(d.okunma)}</span></b></div>
              <div class="op-sayi"><small>${\u00E7("Yazar")}</small><b><span data-say="${d.yazarlar.length}">${sayi(d.yazarlar.length)}</span></b></div>
            </div>
            <div class="op-satir"><button class="dugme kucuk-d" type="button" data-git="hayat/medya">${ikon("notebook-pen")}${\u00E7("Medya'ya git")}</button>
              <button class="dugme ikincil kucuk-d" type="button" data-git="meydan/akis">${ikon("megaphone")}${\u00E7("Ak\u0131\u015Fa git")}</button></div>
          </section>
          <section class="op" id="matbaa-bulten">
            <div class="op-bas">${esya("radyo",{ik:"radio",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\xDClkenin radyosu ve panosu")}</p><h2>${\u00E7("Sabah b\xFClteni")}</h2\
></div></div>
            <ol class="bulten-liste" data-bulten="matbaa">${satirlar.map((x,i)=>`<li${i?' data-az="i"':""}>${esc(x)}</li>`).join("")}</ol>
            <div class="op-satir">${Seslendirme.varMi()?`<button class="dugme ikincil kucuk-d" type="button" id="matbaa-sesli">${ikon(okunuyor?"square":"volume-2")}${okunuyor?\u00E7("Okumay\u0131 durdur"):
\u00E7("Sesli oku")}</button>`:""}
              <button class="dugme ikincil kucuk-d" type="button" data-git="ulke/ozet">${ikon("vote")}${\u00E7("G\xFCn\xFCn meselesi")}</button></div>
          </section>
          <section class="op matbaa-mansetler" id="matbaa-mansetler">
            <div class="op-bas">${esya("manset",{ik:"newspaper",sinif:"kucuk"})}<div class="op-bas-yazi"><p class="op-ust">${\u00E7("\u0130plerdeki sayfalar")}</p><h2>${\u00E7("Son man\u015Fetler")}</\
h2></div></div>
            <div class="yigin">${(n?.articles??[]).slice(0,MATBAA_SAYFA).map(makaleKartHtml).join("")||`<p class="op-not">${\u00E7("\xDClkede hen\xFCz makale yok. Gazete kur, ilk haberi sen yaz.")}</p\
>`}</div>
          </section>
        </div></div>`;for(const x of $$("[data-git]",kap))x.onclick=()=>Kabuk.git(x.dataset.git);if(makaleKartlariBagla(kap,makaleler,tazele),Gazete.kart($("#matbaa-gunluk",kap)),$("#matbaa-oku",kap).
onclick=e=>{const id=e.currentTarget.dataset.makale;id&&makaleAc(id,tazele)},$("#matbaa-sesli",kap)?.addEventListener("click",()=>{if(okunuyor){Seslendirme.dur(),okunuyor=!1,ciz();return}okunuyor=Seslendirme.
oku(satirlar,()=>{okunuyor=!1,kapandi||ciz()}),ciz()}),kapak=SahneKapak.bagla($("#matbaa-sahne",kap),{anahtar:"matbaa",ad:\u00E7("Matbaa"),acilis:\u00E7("Matbaa a\xE7\u0131l\u0131yor\u2026"),dene:()=>sahneBagla(
veri()),hazir:cizilen}),kayma){const yp=$(".yer-paneller",kap);yp&&(yp.scrollTop=kayma)}yerUstBagla(kap),YerRehberi.bagla(kap,yr,{eylem:()=>defneEylem(defne.eylem)}),OyunDili.canlandir($("#matbaa-ekra\
n",kap),{ilk:ilkCizim}),ilkCizim=!1,sahneBagla(d),requestAnimationFrame(odakYaz)}async function sahneBagla(d){const kutu=$("#matbaa-sahne",kap),k=kapak;if(!(!kutu||!k||kapandi||bekliyor)){if(k.telefonda()){
k.durum("telefon");return}if(!Gorunum.uc()){k.durum("hata");return}bekliyor=!0,k.durumu!=="hazir"&&k.durum("bekliyor");try{const{THREE,cizici}=await Uc.yukle("98zzr_matbaa.js");if(kapandi||$("#matbaa-\
sahne",kap)!==kutu)return;matbaa3bOrnek??=matbaa3bKur(THREE,cizici);const a=matbaa3bOrnek;if(k.sahneyeBagla(a),a.dinle("sec",sec),a.dinle("fareAdi",x=>matbaaNesneAdi(veri(),x)),a.kapBagla(kutu),a.odak(
...odakX),a.durumYaz(d),!cizici.bagla(a,kutu))throw new Error("webgl-bagla")}catch(e){if(console.warn("3B matbaa a\xE7\u0131lamad\u0131:",e),kapandi||$("#matbaa-sahne",kap)!==kutu)return;birak(),k.durum(
"hata")}finally{bekliyor=!1,!kapandi&&$("#matbaa-sahne",kap)&&$("#matbaa-sahne",kap)!==kutu&&sahneBagla(veri())}}}const tazele=tazeleyici(async()=>{await yukle(),kapandi||ciz()});await yukle(),ciz();const b1=Durum.
dinle("ulke-olay",({olay})=>{(olay==="news.article_published"||olay==="news.paper_printed"||/^(issue|gov)\./.test(olay))&&tazele()}),b2=Gorunum.dinle(()=>{!n||!kapak||(Gorunum.uc()?etkin3b()||sahneBagla(
veri()):(birak(),kapak.durum("hata")))}),saat=setInterval(()=>{document.hidden||tazele()},3e5);return()=>{kapandi=!0,b1(),b2(),clearInterval(saat),birak(),okunuyor&&Seslendirme.dur(),YerRehberi.birak(
yr),removeEventListener("resize",boyutDinle)}}}),Parcalar.tamam("ek_98zzr_matbaa","2026-12-28-0f84fa32-440ec03b");
