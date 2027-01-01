// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43t_sokak_ogretici3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakDersGerekli(){if(sokakDersKur.gordu)return!1;try{return localStorage.getItem("civora.sokak.ders.1")!=="1"}catch{return!0}}function sokakDersKur(THREE,kap,ayar,eylem){if(!ayar.talim||ayar.
dersYok)return null;const anahtar="civora.sokak.ders.1";let gordu=!sokakDersGerekli();const yeni=(yer,etiket,sinif,yazi="")=>{const e=document.createElement(etiket);return e.className=sinif,e.textContent=
yazi,etiket==="button"&&(e.type="button"),yer.append(e),e},stil=yeni(kap,"style","",`
.sokak-perde .sk-ders { position:absolute; z-index:2; inset:0; pointer-events:none }
.sokak-perde .sk-ders-satir { position:absolute; left:50%; bottom:max(5%,env(safe-area-inset-bottom));
  transform:translateX(-50%); display:flex; align-items:center; justify-content:center; gap:12px;
  max-width:50%; width:max-content; padding:8px 22px; color:var(--yazi); font-size:max(15px,1em);
  background:linear-gradient(90deg,transparent,#071224eb 8% 92%,transparent); text-shadow:0 2px 4px #020610 }
.sokak-perde .sk-ders-satir b { color:var(--altin); white-space:nowrap; font-weight:800 }
.sokak-perde .sk-ders-satir kbd { font:inherit; font-size:.94em; color:var(--altin); white-space:nowrap }
.sokak-perde .sk-ders-atla { pointer-events:auto; position:absolute; left:max(8px,env(safe-area-inset-left)); top:max(7px,env(safe-area-inset-top));
  min-height:48px; padding-inline:14px; max-width:28%; background:#091625a6 }
.sokak-perde :is(.sk-ders-tekrar,.sk-ders-gec) { padding-inline:12px }
.sokak-perde .sk-menu:has(.sk-basla[hidden]) :is(.sk-ders-tekrar,.sk-ders-gec) { display:none }
@media(max-width:900px),(max-height:480px) {
 .sokak-perde .sk-ders-satir { max-width:min(46%,calc(100% - 366px)); bottom:max(8px,env(safe-area-inset-bottom));
   gap:7px; padding:4px 12px; line-height:1.2; font-size:13px }
 .sokak-perde .sk-ders-atla { font-size:13px }
}
`),kutu=yeni(kap,"div","sk-ders"),satir=yeni(kutu,"div","sk-ders-satir"),sira=yeni(satir,"b",""),ipucu=yeni(satir,"kbd",""),mesaj=yeni(satir,"span","");mesaj.setAttribute("role","status"),mesaj.dir="a\
uto";const atla=yeni(kutu,"button","sk-ders-atla",\u00E7("Atla")),tuslar=kap.querySelector(".sk-menu .sk-satir"),gec=yeni(tuslar,"button","sk-ders-gec",\u00E7("Atla")),tekrar=yeni(tuslar,"button","sk-\
ders-tekrar",\u00E7("\xD6\u011Fretici")),soz=[\u00E7("\u0130lk bayra\u011Fa do\u011Fru y\xFCr\xFC."),\u00E7("Siper al"),\u00E7("Bir rakibi vur."),\u00E7("Halkada dur ve bayra\u011F\u0131 tut.")];let asama,
vurdu,durdu,tamam;function sil(){asama=ayar.ders??!gordu?0:-1,kutu.hidden=!0,gec.hidden=asama<0,vurdu=!1,durdu=tamam=null}sil();function serbest(){asama<0||(asama=-1,kutu.hidden=gec.hidden=!0,eylem.yenile(
!1),ayar.tek&&eylem.devam())}atla.onclick=gec.onclick=serbest,tekrar.onclick=()=>eylem.yenile(!0);function olay(e,s,ben){asama===2&&e.tur==="isabet"&&e.id===ben&&!s.askerler[ben].vekil&&s.askerler[e.hedef]?.
takim===-s.askerler[ben].takim&&(vurdu=!0)}function ciz(s,ben,oynuyor){if(kutu.hidden=!oynuyor||asama<0,gec.hidden=asama<0||s.sonuc!==null,kutu.hidden)return;if(!gordu){gordu=sokakDersKur.gordu=!0;try{
localStorage.setItem(anahtar,"1")}catch{}}const a=s.askerler[ben],an=s.an*s.kural.stepMs;if(asama===4){an-tamam>=650&&serbest();return}asama===2&&vurdu?asama++:!a.vekil&&a.can&&a.sonGirdi>0?asama===0&&
a.z*a.takim<s.plan.cikis&&a.hiz||asama===1&&a.siper?asama++:asama===3&&(!a.hiz&&s.bayraklar.some(f=>f.sahip===a.takim&&!f.cekisen&&(a.x-f.x)**2+(a.z-f.z)**2<=s.kural.flag.radius**2)?(durdu??=an,an-durdu>=
1e3&&(asama++,tamam=an)):durdu=null):durdu=null;const tus=ayar.telefon?"":asama===0?ayar.tusAdi?.("ileri")||"W":asama===1?ayar.tusAdi?.("siper")||\u00E7("tus::Bo\u015Fluk"):asama===2?\u00E7("Sa\u011F tu\u015F")+
": "+\u00E7("Ni\u015Fan al")+" \xB7 "+\u00E7("Sol tu\u015F")+": "+\u00E7("Ate\u015F et"):"";ipucu.textContent!==tus&&(ipucu.textContent=tus),ipucu.hidden=!tus;const metin=soz[asama]??\u00E7("Talim");mesaj.
textContent!==metin&&(mesaj.textContent=metin,sira.textContent=asama===4?"\u2713":asama+1+"/4")}function kapat(){kutu.remove(),gec.remove(),tekrar.remove(),stil.remove()}return{ciz,olay,sil,kapat,get asama(){
return asama}}}Parcalar.tamam("uc_43t_sokak_ogretici3b","2027-01-01-81ecfb07-e13b42f3");
