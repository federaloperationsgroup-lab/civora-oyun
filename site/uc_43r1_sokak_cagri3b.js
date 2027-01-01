// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43r1_sokak_cagri3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakCagriKur(THREE,kap){const soz=[\u00E7("Bayra\u011Fa!"),\u00E7("Siper al!"),\u00E7("Yard\u0131m!"),\u00E7("Sa\u011Fdan geliyorlar!"),\u00E7("Soldan geliyorlar!"),\u00E7("Aferin!")],teker=document.
createElement("div");teker.setAttribute("aria-label",\u00E7("\xC7a\u011Fr\u0131 tekeri")),teker.setAttribute("role","group"),teker.className="sk-cagri",teker.hidden=!0;const stil=document.createElement(
"style");stil.append(document.createTextNode(`
.sk-cagri{position:absolute;inset:0;display:grid;place-items:center;z-index:6;touch-action:none;background:radial-gradient(circle,#08132355 5%,#091225c4 32%,#0a102155 62%,transparent 85%)}
.sk-cagri button{position:absolute;max-width:min(29vw,230px);min-width:min(19vw,142px);min-height:48px;padding:7px 12px;font:inherit;font-size:max(15px,calc(21 * var(--u, 1px)));line-height:1.1;cursor\
:pointer;color:#fff5db;border-radius:14px;background:#121f34e8;border:1px solid #ffe2a988;box-shadow:0 4px 14px #03061777;overflow-wrap:anywhere}
.sk-cagri button[aria-pressed=true],.sk-cagri button:focus-visible{background:#ffda8a;color:#192134;border-color:white}
@media(max-height:490px){.sk-cagri button{padding:3px 7px;font-size:13px}}
`)),kap.append(stil,teker);let x=0,y=0,secili=0,siradaki=0;function sec(id){secili=id;for(const[i,b]of dugmeler.entries())b.setAttribute("aria-pressed",String(i+1===secili))}function kapat(id=0){id&&(siradaki=
id),teker.hidden=!0,x=y=secili=0}const dugmeler=soz.map((s,i)=>{const b=document.createElement("button"),aci=i*Math.PI/3-Math.PI/2;return b.type="button",b.textContent=s,b.style.transform="translate(c\
alc("+Math.cos(aci)+" * min(29vw,260px)),calc("+Math.sin(aci)+" * min(34vh,190px)))",b.onclick=()=>kapat(i+1),teker.append(b),b});teker.onpointerdown=e=>{e.target===teker&&!document.pointerLockElement&&
kapat()};function cagri(ac,dx=0,dy=0){if(!ac){secili&&kapat(secili);return}teker.hidden=!1;const aci=Math.atan2(dy,dx)+Math.PI/2;sec(Math.hypot(dx,dy)<9?0:1+(Math.round(aci*3/Math.PI)+6)%6)}function hareket(dx,dy){
x+=dx,y+=dy;const pay=Math.max(1,Math.hypot(x,y)/100);x/=pay,y/=pay,cagri(!0,x,y)}function tus(e,kod){return teker.hidden&&e.code!==kod?!1:e.code===kod?(e.type==="keydown"&&!e.repeat&&(teker.hidden?cagri(
!0):kapat()),e.type==="keyup"&&cagri(!1),!0):(e.type==="keydown"&&!e.repeat&&(/^Digit[1-6]$/.test(e.code)?kapat(Number(e.code[5])):e.code==="Escape"?kapat():e.code==="Enter"?kapat(secili):/^Arrow/.test(
e.code)&&sec(1+((secili||1)+(/Left|Up/.test(e.code)?4:6))%6)),!0)}return{soz,cagri,hareket,tus,kapat,get acik(){return!teker.hidden},secili(){kapat(secili)},oku(g){return siradaki&&(g.cagri=siradaki,siradaki=
0),g}}}Parcalar.tamam("uc_43r1_sokak_cagri3b","2027-01-01-81ecfb07-e13b42f3");
