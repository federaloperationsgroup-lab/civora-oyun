// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43r_sokak_ayar3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakTercihKur(THREE,tuslar){const yer="civora.sokak.1",tus={};let okunan;try{okunan=JSON.parse(localStorage.getItem(yer))}catch{}const hiz=n=>Number.isFinite(n)?Math.min(200,Math.max(25,Math.
round(n))):100,tercih={hiz:hiz(okunan?.hiz),nisan:hiz(okunan?.nisan),gecis:okunan?.gecis===!0,azalt:okunan?.azalt??(typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches),isaret:okunan?.
isaret!==!1,yardim:okunan?.yardim!==!1,tus},isler=[["ileri",\u00E7("\u0130leri y\xFCr\xFC"),"KeyW"],["sol",\u00E7("Sola y\xFCr\xFC"),"KeyA"],["geri",\u00E7("Geri y\xFCr\xFC"),"KeyS"],["sag",\u00E7("Sa\
\u011Fa y\xFCr\xFC"),"KeyD"],["kos",\u00E7("Ko\u015F"),"ShiftLeft"],["eylem",\u00E7("Barikat kur (3 sn)"),"KeyF"],["siper",\u00E7("Siper al"),"Space"],["yuvarlan",\u00E7("Yuvarlan"),"KeyC"],["bomba",\u00E7(
"Bomba"),"KeyG"],["dipcik",\u00E7("Dip\xE7ik"),"KeyV"],["doldur",\u00E7("\u015Earj\xF6r de\u011Fi\u015Ftir"),"KeyR"],["cagri",\u00E7("\xC7a\u011Fr\u0131 tekeri"),"KeyQ"]].map(([is,ad2,tus2])=>({is,ad:ad2,
tus:tus2})),uygun=c=>/^(Key[A-Z]|Digit[0-9]|Space|ShiftLeft|F[1-46-9]|Comma|Period|Slash|Semicolon|Minus|Equal|BracketLeft|BracketRight)$/.test(c),ata=(is,c)=>{if(!uygun(c)||!Object.hasOwn(tus,is))return!1;
const diger=isler.find(t=>tus[t.is]===c);return diger&&(tus[diger.is]=tus[is]),tus[is]=c,!0};function varsayilan(){for(const t of isler)tus[t.is]=t.tus}varsayilan();for(const t of isler.slice(0,6))ata(
t.is,tuslar.kodu(t.is));for(const t of isler)ata(t.is,okunan?.tus?.[t.is]);return{tercih,isler,ata,varsayilan,kaydet:()=>{try{localStorage.setItem(yer,JSON.stringify(tercih))}catch{}},ad:is=>tuslar.kodAd?.(
tus[is])??(tus[is]==="Space"?\u00E7("tus::Bo\u015Fluk"):tus[is].replace(/^Key|^Digit|Left$/g,""))}}function sokakAyarKur(THREE,kap,ayar,ekran){const{tercih,denetim}=ayar,eleman=(ana,tur,sinif,metin="")=>{
const e=document.createElement(tur);return e.className=sinif,e.textContent=metin,ana.append(e),e},dugme=(ana,sinif,metin)=>{const b=eleman(ana,"button",sinif,metin);return b.type="button",b},ac=dugme(
ekran.menu.querySelector(".sk-satir"),"sk-ayar-ac",\u00E7("Ayarlar")),panel=eleman(kap,"section","sk-ayar");panel.hidden=!0,panel.dir=document.documentElement.dir||"ltr";const bas=eleman(panel,"header",
""),geri=dugme(bas,"sk-geri",\u00E7("Geri")),ad=eleman(bas,"strong","",\u00E7("Ayarlar")),tuslar=dugme(bas,"sk-tuslar",\u00E7("Tu\u015Flar")),genel=eleman(panel,"div","sk-secimler"),atama=eleman(panel,
"div","sk-atama"),tusDugmeleri=new Map;let dinle=null;function tazele(){for(const[is,b]of tusDugmeleri)b.querySelector("kbd").textContent=is===dinle?\u00E7("Bir tu\u015Fa bas\u2026"):denetim.ad(is),b.
setAttribute("aria-pressed",String(is===dinle))}for(const[k,metin]of[["hiz",\u00E7("Fare h\u0131z\u0131")],["nisan",\u00E7("Ni\u015Fan h\u0131z\u0131")],["gecis",\u00E7("Ni\u015Fan a\xE7/kapa")],["aza\
lt",\u00E7("Sars\u0131nt\u0131y\u0131 azalt")],["isaret",\u00E7("Taraf i\u015Faretleri")],["yardim",\u00E7("Ni\u015Fan yard\u0131m\u0131")]]){if(ayar.telefon&&k==="hiz")continue;const l=eleman(genel,"\
label","");l.append(document.createTextNode(metin));const alan=eleman(l,"input","");if(alan.name=k,typeof tercih[k]=="number"){alan.type="range",alan.min=25,alan.max=200,alan.step=5,alan.value=tercih[k];
const deger=eleman(l,"output","",alan.value+"%");alan.oninput=()=>{deger.textContent=alan.value+"%",tercih[k]=Number(alan.value),denetim.kaydet()}}else alan.type="checkbox",alan.checked=tercih[k],alan.
oninput=()=>{tercih[k]=alan.checked,denetim.kaydet()}}for(const t of denetim.isler){const b=dugme(atama,"",t.ad);b.dataset.sokakTus=t.is,eleman(b,"kbd",""),tusDugmeleri.set(t.is,b),b.onclick=()=>{dinle=
dinle===t.is?null:t.is,tazele()}}dugme(atama,"sk-varsay",\u00E7("Varsay\u0131lana d\xF6n")).onclick=()=>{dinle=null,denetim.varsayilan(),denetim.kaydet(),tazele()};function sayfa(tus2){dinle=null,genel.
hidden=tus2,atama.hidden=!tus2,tuslar.textContent=tus2?\u00E7("Ayarlar"):\u00E7("Tu\u015Flar"),ad.textContent=tus2?\u00E7("Tu\u015Flar"):\u00E7("Ayarlar"),tazele()}function kapat(){panel.hidden=!0,ekran.
menu.hidden=!1,dinle=null,ac.focus()}ac.onclick=()=>{ekran.menu.hidden=!0,panel.hidden=!1,sayfa(!1),geri.focus()},geri.onclick=kapat,tuslar.onclick=()=>sayfa(atama.hidden);function tus(e){if(panel.hidden)
return!1;if(e.type==="keydown"&&!e.repeat){if(e.code==="Escape")dinle?(dinle=null,tazele()):kapat();else if(dinle&&e.code!=="Tab")denetim.ata(dinle,e.code==="ShiftRight"?"ShiftLeft":e.code)&&(dinle=null,
denetim.kaydet(),tazele());else return!0;e.preventDefault()}return!0}return eleman(kap,"style","",`
.sokak-perde .sk-ayar{position:absolute;z-index:7;inset:0;overflow:auto;padding:max(14px,4vh) max(5vw,env(safe-area-inset-left));background:linear-gradient(113deg,#0a1427fa,#10182bd9);color:#fff5db;fo\
nt-size:max(15px,calc(21 * var(--u, 1px)))}
.sk-ayar header,.sk-ayar label,.sk-atama button{display:flex;justify-content:space-between;align-items:center;gap:10px}
.sk-ayar header,.sk-ayar .sk-secimler,.sk-ayar .sk-atama{max-width:920px;margin:auto}
.sk-ayar header{padding-bottom:10px;color:#ffda8a}
.sk-ayar button,.sk-menu .sk-ayar-ac{font:inherit;color:#fff5db;background:#162840;border:1px solid #ffda8a66;min-height:48px;min-width:48px;border-radius:10px;cursor:pointer;padding:6px 14px}
.sk-ayar button:is(:focus-visible,:hover),.sk-ayar button[aria-pressed=true]{outline:2px solid #ffda8a;outline-offset:-2px}
.sk-ayar .sk-secimler,.sk-ayar .sk-atama{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px clamp(20px,5vw,68px)}
.sk-ayar .sk-atama{column-gap:12px}
.sk-ayar label{min-height:56px;cursor:pointer;border-bottom:1px solid #fff2}
.sk-ayar input{accent-color:#ffc776;cursor:pointer;min-width:48px}
.sk-ayar input[type=range]{width:37%;height:48px;margin-inline-start:auto}
.sk-ayar input[type=checkbox]{width:26px;height:26px}
.sk-ayar kbd,.sk-ayar output{font:inherit;color:#ffda8a}
@media(max-height:490px){.sk-ayar{font-size:13px}.sk-ayar .sk-atama{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:570px){.sk-ayar .sk-atama,.sk-ayar .sk-secimler{grid-template-columns:1fr}}
`),{tus,kapat,get acik(){return!panel.hidden}}}Parcalar.tamam("uc_43r_sokak_ayar3b","2027-01-01-81ecfb07-e13b42f3");
