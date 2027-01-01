// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43q_sokak_ekran3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakEkranKur(THREE,kap,ayar,eylem){const stil=document.createElement("style");stil.append(document.createTextNode(`
.sokak-perde { --kizil:#ff806f; --mavi:#88d6ff; --altin:#ffda8a; --yazi:#fff5db; --gece:#071224;
  isolation:isolate; overflow:hidden; touch-action:none; user-select:none; direction:ltr;
  color:var(--yazi); font:600 max(15px,1rem)/1.28 var(--f-sil,var(--f-govde,system-ui,sans-serif)); }
.sokak-perde * { box-sizing:border-box }
.sokak-perde [hidden] { display:none!important }
.sokak-perde canvas { position:absolute; inset:0; width:100%; height:100%; cursor:none; outline:none }
.sokak-perde .sk-hud { position:absolute; inset:0; overflow:hidden; pointer-events:none;
  font-variant-numeric:tabular-nums; text-shadow:0 2px 4px #020610,0 0 5px #020610; color:var(--yazi) }
.sokak-perde .sk-ust { position:absolute; top:max(12px,env(safe-area-inset-top)); left:50%; transform:translateX(-50%);
  display:flex; align-items:center; gap:12px; padding:6px 24px;
  background:linear-gradient(90deg,transparent,#060e1ded 10% 90%,transparent); white-space:nowrap }
.sokak-perde .sk-bayrak { display:flex; align-items:center; gap:5px; font-size:1.07em; font-weight:800 }
.sokak-perde .sk-ust[data-sayim] .sk-halka { box-shadow:0 0 0 1px #fff8dd,0 0 15px rgb(255 199 91 / var(--parlama)) }
.sokak-perde .sk-halka { position:relative; display:grid; place-items:center; width:1.85em; height:1.85em; flex-shrink:0;
  color:var(--renk,var(--yazi)); border-radius:50%; background:#051327d9; box-shadow:0 0 0 1px #dce8ff6b;
  font-style:normal; line-height:1 }
.sokak-perde .sk-halka::before,.sokak-perde .sk-halka::after { content:""; position:absolute; inset:0; border-radius:inherit }
.sokak-perde .sk-halka::before { background:conic-gradient(currentColor var(--pay,0%),#acc5ee30 0);
  mask:radial-gradient(closest-side,transparent calc(100% - 3px),black calc(100% - 2px)) }
.sokak-perde .sk-halka[data-cekisen]::after { inset:-4px; border:2px dashed var(--altin) }
.sokak-perde .sk-saat { font-size:1.35em; min-width:5ch; text-align:center; color:var(--altin); border-left:1px solid #eeeff04a; padding-left:10px }
.sokak-perde .sk-saat[data-son] { text-decoration:underline; text-underline-offset:4px; color:var(--kizil) }
.sokak-perde .sk-alt { position:absolute; left:max(4%,env(safe-area-inset-left)); right:max(4%,env(safe-area-inset-right));
  bottom:max(5%,env(safe-area-inset-bottom)); display:flex; justify-content:space-between; align-items:end }
.sokak-perde .sk-alt>div { display:flex; position:relative; gap:8px; align-items:center; font-size:1.68em;
  line-height:1.12; font-weight:800; letter-spacing:.02em; filter:drop-shadow(0 1px 3px #000);
  padding-bottom:7px; margin-bottom:-7px;
  background:linear-gradient(to right,currentColor var(--pay),#08101dcd 0) left bottom/100% 4px no-repeat }
.sokak-perde .sk-alt .sk-tam { opacity:.76 }
.sokak-perde .sk-alt svg { width:1em; height:1em; fill:currentColor }
.sokak-perde .sk-alt .sk-can { min-width:3ch }
.sokak-perde .sk-alt .sk-mermi { min-width:2ch; text-align:right }
.sokak-perde .sk-alt .sk-yedek { font-size:max(.65em,15px); color:#ebeeff; min-width:4.5ch }
.sokak-perde .sk-alt .sk-kirik { opacity:.5; transform:rotate(-27deg) }
.sokak-perde .sk-alt [data-az] { color:var(--kizil) }
.sokak-perde .sk-orta { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); display:grid; place-items:center }
.sokak-perde .sk-nisan { width:6px; height:6px; position:relative; background:white; border-radius:50%; box-shadow:0 0 3px 2px #04080f }
.sokak-perde .sk-nisan:before,.sokak-perde .sk-nisan:after { content:""; width:7px; height:2px; background:#fff;
  position:absolute; top:2px; left:-10px; box-shadow:0 1px 3px #030810 }
.sokak-perde .sk-nisan:after { left:9px }
.sokak-perde .sk-orta[data-guvende] .sk-nisan { opacity:.34 }
.sokak-perde .sk-vurus { position:absolute; width:40px; height:40px; color:white;
  filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 2px #020611) }
.sokak-perde .sk-vurus::before,.sokak-perde .sk-vurus::after {
  content:""; position:absolute; inset:calc(50% - 1.5px) 0; transform:rotate(45deg);
  background:linear-gradient(90deg,currentColor 28%,transparent 28% 72%,currentColor 72%) }
.sokak-perde .sk-vurus::after { transform:rotate(-45deg) }
.sokak-perde .sk-vurus[data-kafa] { color:#ffce50; filter:drop-shadow(0 0 1px #522405) drop-shadow(0 0 4px #ffb536) }
.sokak-perde .sk-kenar { position:absolute; inset:0; background:radial-gradient(ellipse closest-side,#0000 62%,#100a1877 100%,#040515d9 145%) }
.sokak-perde .sk-orta .sk-halka { position:absolute; width:58px; height:58px; background:none; filter:drop-shadow(0 1px 2px #010918) }
.sokak-perde .sk-yon { position:absolute; width:0; height:0; left:50%; top:50% }
.sokak-perde .sk-yon::before { content:""; position:absolute; width:clamp(74px,17vmin,145px); height:28px; top:0;
  transform:translateX(-50%); border-radius:50% 50% 0 0; border-top:6px solid var(--kizil);
  mask:linear-gradient(90deg,#0000,#000 23% 77%,#0000); filter:drop-shadow(0 1px 3px #1f0207) }
.sokak-perde .sk-yon::after { content:""; position:absolute; width:16px; height:8px; top:-2px; left:-8px;
  background:#fff5df; clip-path:polygon(50% 0,100% 100%,0 100%) }
.sokak-perde .sk-olay { position:absolute; right:max(3%,env(safe-area-inset-right)); top:max(9%,60px); max-width:30%; text-align:right;
  line-height:1.38; color:var(--yazi); filter:drop-shadow(0 1px 2px #000) }
.sokak-perde .sk-olay div { width:fit-content; max-width:100%; margin:0 0 4px auto; white-space:nowrap; overflow:hidden;
  text-overflow:ellipsis; padding:2px 9px 2px 18px; border-right:3px solid var(--altin); background:linear-gradient(90deg,transparent,#060e1dce 20%) }
.sokak-perde .sk-olay div:has(+ [hidden]) { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; white-space:normal }
.sokak-perde .sk-kisa { white-space:pre-line; max-width:58ch; line-height:1.6; text-shadow:0 2px 5px #000; unicode-bidi:plaintext }
.sokak-perde .sk-cizelge { border-collapse:collapse; font-variant-numeric:tabular-nums; text-shadow:0 2px 5px #000 }
.sokak-perde .sk-cizelge :is(th,td) { padding:3px 26px 3px 0; text-align:start; font-weight:600 }
.sokak-perde .sk-cizelge thead th { color:var(--altin); font-size:.86em; font-weight:700 }
.sokak-perde .sk-cizelge td { font-size:1.25em; font-weight:800 }
.sokak-perde .sk-cizelge tbody tr+tr { border-top:1px solid #ffe7b533 }
.sokak-perde .sk-sayimlar { display:flex; gap:1.4em; flex-wrap:wrap }
.sokak-perde .sk-sayimlar>div { display:grid; gap:5px; font-variant-numeric:tabular-nums; color:var(--altin); text-shadow:0 1px 3px #020610 }
.sokak-perde .sk-sayimlar b { display:flex; gap:.4em; font-size:1.2em }
.sokak-perde .sk-menu { position:absolute; inset:0; background:linear-gradient(90deg,#070e1af2 0%,#0c1425bd 44%,#0c142519 89%);
  display:flex; flex-flow:column; justify-content:safe center; align-items:flex-start; gap:clamp(8px,2vh,22px);
  padding:4vh max(6vw,env(safe-area-inset-left)); color:var(--yazi); overflow:auto }
.sokak-perde .sk-menu>* { flex-shrink:0 }
.sokak-perde .sk-menu h1 { margin:0; font:800 clamp(2.1em,5.8vw,5em)/1.02 var(--f-sil,var(--f-baslik,Georgia,serif)); text-shadow:0 4px 17px #040a14; color:var(--yazi) }
.sokak-perde .sk-liste { display:grid; grid-template-columns:repeat(2,max-content); gap:9px clamp(22px,4vw,60px) }
.sokak-perde .sk-liste>div { display:flex; align-items:center; gap:10px; min-height:2em; font-weight:700 }
.sokak-perde .sk-liste kbd { display:inline-flex; align-items:center; justify-content:center; gap:6px; min-width:2.1em; min-height:1.95em; padding:0 .6em;
  font:inherit; font-weight:800; color:var(--altin); background:#0b1625e6; border:1px solid #ffe7b580; border-bottom-width:3px; border-radius:7px }
.sokak-perde .sk-liste kbd+kbd { margin-left:-5px }
.sokak-perde .sk-liste svg { width:1.05em; height:1.35em; fill:none; stroke:currentColor; stroke-width:1.8 }
.sokak-perde .sk-ustad { color:var(--altin); text-transform:uppercase; letter-spacing:.19em; border-inline-start:4px solid var(--kizil); padding-inline-start:12px }
.sokak-perde .sk-satir { display:flex; flex-wrap:wrap; gap:12px }
.sokak-perde button { touch-action:manipulation; border:1px solid #ffe7b580; color:var(--yazi); background:#0b1625dd;
  font:inherit; font-weight:700; padding:0 25px; min-width:48px; min-height:50px; border-radius:5px; cursor:pointer }
.sokak-perde button.sk-basla { background:linear-gradient(#ffe6a6,#eab457); border-color:#fff0c3; color:#261e19 }
.sokak-perde button:hover,.sokak-perde button:focus-visible { outline:2px solid #fff; outline-offset:3px; filter:brightness(1.1) }
.sokak-perde button:active { transform:translateY(2px) }
.sokak-perde button:disabled { opacity:.55 }
@media(max-height:480px),(max-width:900px) {
 .sokak-perde .sk-hud { font-size:13px }
 .sokak-perde .sk-ust { top:max(5px,env(safe-area-inset-top)); gap:8px; padding:3px 12px }
 .sokak-perde .sk-bayrak { font-size:1em; gap:3px }
 .sokak-perde .sk-saat { font-size:1.2em; padding-left:6px }
 .sokak-perde .sk-alt { bottom:max(11px,env(safe-area-inset-bottom)); left:max(12px,env(safe-area-inset-left)); right:max(12px,env(safe-area-inset-right)) }
 .sokak-perde .sk-alt>div { font-size:18px; gap:5px }
 .sokak-perde .sk-alt .sk-yedek { font-size:13px }
 .sokak-perde .sk-olay { top:60px; right:max(8px,env(safe-area-inset-right)); font-size:12px; max-width:32% }
 .sokak-perde .sk-olay div { padding:1px 6px 1px 12px }
 .sokak-perde .sk-orta .sk-halka { width:48px; height:48px }
 .sokak-perde .sk-menu { gap:7px; padding-block:12px; font-size:14px }
 .sokak-perde .sk-kisa { line-height:1.28; max-width:100% }
 .sokak-perde .sk-liste { gap:4px 18px }
 .sokak-perde .sk-sayimlar { gap:1em }
 .sokak-perde .sk-cizelge :is(th,td) { padding:0 18px 0 0 }
 .sokak-perde .sk-cizelge td { font-size:1.1em }
 .sokak-perde .sk-satir { gap:8px }
 .sokak-perde .sk-satir button { padding-inline:14px }
}
@media(max-height:480px) { .sokak-perde .sk-liste { display:none } }
`)),kap.replaceChildren(stil);const eleman=(ana,etiket,sinif,yazi="")=>{const el=document.createElement(etiket);return el.className=sinif,el.textContent=yazi,ana.append(el),el};function simge(ana,ad2,yol){
const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 24 24"),svg.setAttribute("role","img"),svg.setAttribute("aria-label",ad2);const p=document.
createElementNS(ns,"path");return p.setAttribute("d",yol),svg.append(p),ana.append(svg),svg}const hud=eleman(kap,"div","sk-hud"),kenar=eleman(hud,"div","sk-kenar"),ust=eleman(hud,"div","sk-ust"),adlar=[
"A","B",\u00E7("Meydan")],bayrak=adlar.map(ad2=>{const b=eleman(ust,"span","sk-bayrak"),halka2=eleman(b,"i","sk-halka");return eleman(b,"span","",ad2),halka2}),saat=eleman(ust,"b","sk-saat"),olgu=eleman(
hud,"div","sk-olay");olgu.setAttribute("role","status");const satirlar=[eleman(olgu,"div",""),eleman(olgu,"div","")],yon=eleman(hud,"div","sk-yon"),orta=eleman(hud,"div","sk-orta");eleman(orta,"span",
"sk-nisan");const vurus=eleman(orta,"i","sk-vurus");vurus.setAttribute("aria-hidden","true");const halka=eleman(orta,"i","sk-halka"),alt=eleman(hud,"div","sk-alt"),sol=eleman(alt,"div","sk-saglik");simge(
sol,\u00E7("Sa\u011Fl\u0131k"),"M8 2h8v6h6v8h-6v6H8v-6H2V8h6Z");const can=eleman(sol,"strong","sk-can"),migfer=simge(sol,\u00E7("Mi\u011Ffer"),"M2 16V13Q2 6 9 4L10 12H11L10 3H14L13 12H14L15 4Q22 6 22 \
13V16H23V19H1V16ZM17 20H21L19 23Z"),sag=eleman(alt,"div","sk-silah"),mermi=eleman(sag,"strong","sk-mermi"),yedek=eleman(sag,"span","sk-yedek");simge(sag,\u00E7("Bomba"),"M5 9H16Q19 11 19 15Q19 22 11 2\
3Q3 22 3 15Q3 11 5 9M8 4H15V8H8ZM12 1H18L23 9L21 10L17 4H12Z");const bomba=eleman(sag,"strong","sk-bomba"),menu=eleman(kap,"div","sk-menu");eleman(menu,"div","sk-ustad",ayar.talim?\u00E7("Talim"):\u00E7(
"Sava\u015F"));const ad=eleman(menu,"h1","sk-ad"),sayimlar=eleman(menu,"div","sk-sayimlar"),kisa=eleman(menu,"div","sk-kisa"),cizelge=eleman(menu,"table","sk-cizelge"),liste=eleman(menu,"div","sk-list\
e"),satir=eleman(menu,"div","sk-satir"),basla=eleman(satir,"button","sk-basla"),cik=eleman(satir,"button","sk-cik",\u00E7("\xC7\u0131k"));basla.type=cik.type="button",basla.onclick=eylem.devam,cik.onclick=
eylem.cik;function tuslariYaz(savunan){const tus=(ad2,yedek2)=>ayar.tusAdi?.(ad2)||yedek2;liste.replaceChildren();for(const[adlar2,is,fare]of[[[tus("ileri","W"),tus("sol","A"),tus("geri","S"),tus("sag",
"D")],\u00E7("Y\xFCr\xFC")],[[tus("kos","Shift")],\u00E7("Ko\u015F")],[[\u00E7("Sa\u011F tu\u015F")],\u00E7("Ni\u015Fan al"),"M12 3v7h7V9a7 6 0 0 0-7-6Z"],[[\u00E7("Sol tu\u015F")],\u00E7("Ate\u015F et"),
"M12 3v7H5V9a7 6 0 0 1 7-6Z"],[[tus("siper",\u00E7("tus::Bo\u015Fluk"))],\u00E7("Siper al")],[[tus("yuvarlan","C")],\u00E7("Yuvarlan")],[[tus("doldur","R")],\u00E7("\u015Earj\xF6r de\u011Fi\u015Ftir")],
[[tus("bomba","G")],\u00E7("Bomba")],[[tus("dipcik","V")],\u00E7("Dip\xE7ik")],[[tus("cagri","Q")],\u00E7("\xC7a\u011Fr\u0131 tekeri")],...savunan?[[[tus("eylem","F")],\u00E7("Barikat kur (3 sn)")]]:[]]){
const sat=eleman(liste,"div","");for(const ad2 of adlar2){const k=eleman(sat,"kbd","");if(fare){const s=simge(k,"","M12 3a7 6 0 0 1 7 6v6a7 6 0 0 1-14 0V9a7 6 0 0 1 7-6ZM5 10h14");s.removeAttribute("a\
ria-label"),s.setAttribute("aria-hidden","true");const dolu=s.firstChild.cloneNode();dolu.setAttribute("d",fare),dolu.setAttribute("fill","currentColor"),s.append(dolu)}k.append(ad2)}eleman(sat,"span",
"",is)}}const ms=s=>s.an*s.kural.stepMs,renk=t=>t===1?"var(--kizil)":t===-1?"var(--mavi)":"var(--yazi)",sim=t=>ayar.tercih?.isaret===!1?t?"\u2691":"\u2013":t===1?"\u25C6":t===-1?"\u25CF":"\u25C7",yaz=(e,t)=>{
e.textContent!==t&&(e.textContent=t)},pay=(e,n)=>{e.oran!==n&&(e.oran=n,e.style.setProperty("--pay",n+"%"))};function isaret(el,t,n,cekisen=!1){yaz(el,sim(t)),el.taraf!==t&&(el.taraf=t,el.style.setProperty(
"--renk",renk(t)),el.setAttribute("aria-label",t===1?\u00E7("Tak\u0131m"):t===-1?\u00E7("Rakip"):\u00E7("Bayrak"))),pay(el,n),el.toggleAttribute("data-cekisen",cekisen)}const haber=[];let darbe,patlama,
dusuyor,bitis,isabet,bayrakAdedi,cekilen,kendi,iz,sayim,sonMakbuz;function sil(){iz=darbe=patlama=sayim=null,sonMakbuz=0,ust.removeAttribute("data-sayim"),dusuyor=bitis=!1,isabet=bayrakAdedi=cekilen=0,
kendi=[0,0,0],haber.length=0,vurus.hidden=kenar.hidden=yon.hidden=halka.hidden=!0;for(const sat of satirlar)sat.hidden=!0}sil();function bildir(yazi,s){!yazi||haber.at(-1)?.yazi===yazi||(haber.push({yazi,
son:ms(s)+3e3}),haber.length>2&&haber.shift())}function olay(e,s,ben){const a=s.askerler[ben],v=s.askerler[e.id],bizim=v?.takim===a.takim;if(e.tur==="patlama"&&(patlama={...e,an:s.an}),e.tur==="isabet"){
if(bizim&&isabet++,e.id===ben&&!a.vekil){kendi[1]++;const kafa=e.bolge==="kafa";iz={bas:ms(s),sure:kafa?800:120},vurus.toggleAttribute("data-kafa",kafa)}if(e.hedef===ben){const p=patlama?.an===s.an&&patlama.
id===e.id?patlama:v;p&&(darbe={aci:Math.atan2(p.x-a.x,a.z-p.z),son:ms(s)+600})}}else if(e.tur==="cekil"&&bizim)cekilen++,e.id===ben&&(a.vekil||kendi[2]++,bildir(\u00E7("Rakip")+" \xB7 "+\u00E7("Geri \xE7\
ekildi"),s));else if(e.tur==="bayrak")bizim&&bayrakAdedi++,e.id===ben&&!a.vekil&&kendi[0]++,bildir(sim(bizim?1:-1)+" "+adlar[e.hedef]+" \xB7 "+(bizim?\u00E7("Tak\u0131m"):\u00E7("Rakip")),s);else if(e.
tur==="sayim"){const n=s.sayimlar[e.hedef-1].sahipler.filter(t=>t===a.takim).length;sayim={sira:e.hedef,bas:ms(s),ad:\u00E7("Say\u0131m: {n}",{n:e.hedef})+"   \u2691 "+n}}}function goster(tur,s,ben,makbuz=[]){
if(hud.hidden=!!tur,menu.hidden=!tur,!tur)return;const ara=tur==="ara",son=tur==="son",yuk=tur==="yuk";if(ad.textContent=yuk?\u00E7("Y\xFCkleniyor\u2026"):ara?\u00E7("Mola"):son?s.sonuc?s.sonuc===s.askerler[ben].
takim?\u00E7("Zafer"):\u00E7("Yenilgi"):\u00E7("Berabere"):\u00E7("Gece N\xF6beti"),basla.textContent=son?\u00E7("Bir daha"):ara?\u00E7("Devam"):\u00E7("Ba\u015Fla"),basla.hidden=yuk,cik.hidden=yuk||ayar.
tek,basla.title=!son&&!ara&&!yuk?\u00E7("Ba\u015Flamak i\xE7in bas"):basla.textContent,sayimlar.hidden=!son,sayimlar.replaceChildren(),liste.hidden=son||ayar.telefon,cizelge.hidden=!son,liste.hidden||
tuslariYaz(s?.askerler[ben].takim===-1),son){const takim=s.askerler[ben].takim;for(const[i,x]of s.sayimlar.entries()){const bolum=eleman(sayimlar,"div","");eleman(bolum,"span","",\u00E7("Say\u0131m: {n}",
{n:i+1}));const sat=eleman(bolum,"b","");x.sahipler.forEach((t,j)=>{const im=eleman(sat,"i","sk-halka");isaret(im,t*takim,t?100:0),im.title=adlar[j]})}kisa.textContent=ayar.talim?"":makbuz.length<s.sayimlar.
length?\u00E7("Kay\u0131t bekliyor"):\u00E7("\xDClkene {n} yazd\u0131n",{n:makbuz.reduce((a,b)=>a+b.hits,0)}),cizelge.replaceChildren();const bas=eleman(eleman(cizelge,"thead",""),"tr","");for(const[n,
yazi]of["",\u00E7("Bayrak"),\u00E7("\u0130sabet"),\u00E7("Rakip")+" \xB7 "+\u00E7("Geri \xE7ekildi")].entries())eleman(bas,n?"th":"td","",yazi);const govde=eleman(cizelge,"tbody","");for(const[kim,...sayilar]of[
[\u00E7("Sen"),...kendi],[\u00E7("Tak\u0131m"),bayrakAdedi,isabet,cekilen]]){const sat=eleman(govde,"tr","");eleman(sat,"th","",kim).scope="row";for(const n of sayilar)eleman(sat,"td","",String(n))}}else
kisa.textContent=yuk?"":ara&&!ayar.talim?\u00E7("Ma\xE7 s\xFCr\xFCyor")+" \xB7 "+\u00E7("\xC7\u0131karsan enerji ve lojistik geri verilmez."):\u00E7("Bayra\u011F\u0131 tut");kisa.hidden=!kisa.textContent,
yuk||basla.focus({preventScroll:!0})}function ciz(s,ben,bekliyor,simdi=ms(s),makbuz=[]){const a=s.askerler[ben],kalan=Math.ceil((s.kural.endStep-s.an)*s.kural.stepMs/1e3);yaz(saat,Math.floor(kalan/60)+
":"+String(kalan%60).padStart(2,"0")),saat.toggleAttribute("data-son",kalan<=20),kalan<=20&&!bitis&&(bitis=!0,bildir(\u00E7("Turun bitmesine az kald\u0131"),s));const k=s.kural.flag;let ic=null;for(const[
i,f]of s.bayraklar.entries()){const t=f.sahip*a.takim;if(isaret(bayrak[i],t,Math.round(Math.abs(f.ip)*100/k.full),f.cekisen),i===2){const tehlike=t===1&&Math.abs(f.ip)<k.full;tehlike&&!dusuyor&&bildir(
\u00E7("Meydan d\xFC\u015F\xFCyor!"),s),dusuyor=tehlike}a.can&&(f.x-a.x)**2+(f.z-a.z)**2<=k.radius**2&&f.ip*a.takim<k.full&&(ic=f)}if(orta.hidden=!!a.cekilme,orta.toggleAttribute("data-guvende",a.takim*
a.z>=s.plan.cikis),halka.hidden=!ic,ic){const ip=ic.ip*a.takim;halka.style.color=renk(ip<0?-1:1),pay(halka,Math.round(Math.abs(ip)*100/k.full)),halka.toggleAttribute("data-cekisen",ic.cekisen)}if(yaz(
can,String(Math.ceil(a.can/1e3))),yaz(mermi,String(a.mermi)),yaz(yedek,"/ "+a.yedek),yaz(bomba,String(a.bomba)),sol.classList.toggle("sk-tam",a.can===s.kural.health.full),sol.toggleAttribute("data-az",
a.can<=s.kural.health.full/3),sag.toggleAttribute("data-az",a.mermi<=s.kural.rifle.magazine/4),migfer.classList.toggle("sk-kirik",!a.migfer),pay(sol,Math.ceil(a.can*100/s.kural.health.full)),pay(sag,Math.
ceil(a.mermi*100/s.kural.rifle.magazine)),iz&&simdi-iz.bas<iz.sure){vurus.hidden=!1;const yas2=simdi-iz.bas;vurus.style.opacity=String(Math.min(1,(iz.sure-yas2)/Math.min(55,iz.sure*.4))),vurus.style.transform=
ayar.tercih.azalt?"":"scale("+(.91+.32*Math.max(0,1-yas2/100))+")"}else vurus.hidden=!0;if(darbe&&simdi<darbe.son){kenar.hidden=yon.hidden=!1;const aci=darbe.aci-a.yon*Math.PI/32768,dx=Math.sin(aci),dy=-Math.
cos(aci),r=.33/Math.max(Math.abs(dx)/innerWidth,Math.abs(dy)/innerHeight);yon.style.transform=`translate(${dx*r}px,${dy*r}px) rotate(${aci}rad)`,kenar.style.opacity=String((darbe.son-simdi)/600),yon.style.
opacity=String(Math.min(1,(darbe.son-simdi)/300))}else kenar.hidden=yon.hidden=!0;for(;haber.length&&haber[0].son<=simdi;)haber.shift();const yazi=[],yas=sayim?simdi-sayim.bas:1/0;ust.toggleAttribute(
"data-sayim",yas<1500),yas<1500&&ust.style.setProperty("--parlama",String(1-yas/1500));const son=makbuz.at(-1);if(!ayar.talim&&son&&son.seq>sonMakbuz){sonMakbuz=son.seq;const pay2=\u00E7("\xDClkene {n} y\
azd\u0131n",{n:son.hits});sayim&&son.seq===sayim.sira&&yas<1500?sayim.pay=pay2:bildir(\u00E7("Say\u0131m: {n}",{n:son.seq})+" \xB7 "+pay2,s)}yas<1500&&yazi.push(sayim.ad+(sayim.pay?" \xB7 "+sayim.pay:
"")),bekliyor&&yazi.push(\u00E7("Kay\u0131t bekliyor")),a.cekilme?yazi.push(\u00E7("Geri \xE7ekildin. {n}",{n:Math.ceil(a.cekilme*s.kural.stepMs/1e3)})):a.dolum&&yazi.push(\u00E7("\u015Earj\xF6r de\u011Fi\u015Ftir")),
simdi<5e3&&yazi.push(\u00E7("Bu sokaktaki askerleri oyun y\xF6netiyor."));for(let i=haber.length-1;i>=0&&yazi.length<2;i--)yazi.push(haber[i].yazi);for(let i=0;i<2;i++){const sat=satirlar[i];sat.hidden=
!yazi[i],yazi[i]&&yaz(sat,yazi[i])}}function enerji(asker){if(!asker||menu.hidden||sayimlar.hidden)return;const n=Math.ceil((asker.energy_max-asker.energy)*asker.regen_ms/6e4);n>0&&Number.isFinite(n)&&
(kisa.textContent+=`
`+\u00E7("Enerjin {n} dakikada dolar",{n}))}return{goster,ciz,olay,sil,bildir,menu,basla,hud,enerji}}Parcalar.tamam("uc_43q_sokak_ekran3b","2027-01-01-81ecfb07-e13b42f3");
