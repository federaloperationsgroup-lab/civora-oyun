// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43u_sokak_telefon3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakCihazKur(THREE,kap,ayar,eylem){const tercih=ayar.tercih??{},telefon=ayar.telefon?sokakParmakKur(THREE,kap,eylem,tercih):null,kol=!telefon&&typeof navigator.getGamepads=="function"?ayar.kol?.
sokak(kap,eylem,tercih):null,rad=Math.PI*2/65536,aci=n=>Math.round(n)&65535,egim=n=>Math.max(-14500,Math.min(14500,Math.round(n)));let yukari=!1;function kamerayaGore(k,p){const x=p.x-k.x,z=k.z-p.z,t=k.
yon*rad,on=x*Math.sin(t)+z*Math.cos(t),yan=x*Math.cos(t)-z*Math.sin(t);return{on,yan,y:k.y+on*Math.tan(k.egim*rad)-p.y}}function hedef(s,a,g,dt,otomatik){const cek=SokakCekirdek;if(!a.can||a.atlama||a.
yuvarlanma||a.firlatma||a.dipcik||a.kurma||g.barikat||g.siper||g.bomba||g.dipcik||cek.guvende(s,a))return;const kamera=()=>cek.kamera(s,{...a,yon:g.yon,egim:g.egim,nisan:g.nisan}),k=kamera(),r=g.yon*rad,
namlu={x:a.x+Math.round(21*Math.cos(r)),z:a.z+Math.round(21*Math.sin(r)),y:134};let iyi=null,en=1/0;for(const h of s.askerler){if(!h.can||h.takim===a.takim||h.koruma||cek.guvende(s,h)||Math.hypot(h.x-
a.x,h.z-a.z)>s.kural.ai.visionCm||(h.x-a.x)*Math.sin(r)+(a.z-h.z)*Math.cos(r)<=0)continue;const boy=h.yuvarlanma?72:h.siper?104:184,ayak=h.atlama?s.kural.move.coverHeight:0,p={x:h.x,y:ayak+Math.round(
.6*boy),z:h.z},{on,yan,y}=kamerayaGore(k,p);if(on<=0)continue;const sapma=Math.hypot(yan,Math.max(0,Math.abs(y)-boy*.18))/on;sapma>=(g.nisan?.053:.075)||sapma>=en||cek.duvar(s,k,p)<=65536||cek.duvar(s,
namlu,p)<=65536||(iyi={on,yan,y,p,boy,ayak},en=sapma)}if(iyi){if(tercih.yardim!==!1){const pay=Math.min(1,dt*8),duzelt=(v,ust)=>Math.max(-ust,Math.min(ust,v*pay/rad));g.yon=aci(g.yon+duzelt(Math.atan2(
iyi.yan,iyi.on),140)),yukari||(g.egim=egim(g.egim-duzelt(Math.atan2(iyi.y,iyi.on),105)))}if(otomatik&&a.mermi&&!a.dolum){const v=kamerayaGore(kamera(),iyi.p),y=v.y+iyi.p.y-iyi.ayak,bas=y>iyi.boy*.78;v.
on>0&&y>=iyi.boy*.42&&y<=iyi.boy&&Math.abs(v.yan)<(bas?17:22)&&(!bas||yukari||tercih.yardim===!1)&&(g.ates=!0)}}}function oku(s,ben,g,dt){if(!eylem.oynuyor())return g;const tus=telefon?.oku()??kol?.oku();
if(!tus)return yukari=!1,g;const a=s.askerler[ben];for(const is of["bomba","siper","yuvarlan","ates","dipcik","doldur","barikat","kos","nisan"])tus[is]&&(g[is]=!0);(tus.x||tus.y)&&(g.ileri=Math.round(
-tus.y*1e3),g.sag=Math.round(tus.x*1e3)),g.siper&&(g.kos=g.nisan=!1,tus.atla&&(g.ileri=1e3));const sure=Math.max(0,Math.min(dt??s.kural.stepMs/1e3,.1)),nisanHizi=(tercih.nisan??100)/100,hiz=telefon?g.
nisan?.0023*nisanHizi:.0058:(g.nisan?1.1*nisanHizi:3.2)*sure;return tus.dy&&(yukari=tus.dy<0),!g.nisan&&!tus.bak&&(yukari=!1),g.yon=aci((g.yon??a.yon)+(tus.dx||0)*hiz/rad),g.egim=egim((g.egim??a.egim)-
(tus.dy||0)*hiz/rad),(tus.nisan||tus.bak)&&hedef(s,a,g,sure,!!telefon),eylem.bak(g.yon,g.egim),g}function sifirla(){yukari=!1,telefon?.sifirla(),kol?.sifirla()}function ciz(s,ben,dt,oyunda){telefon?.ciz(
s,ben,oyunda),kol?.ciz(oyunda)}function kapat(){telefon?.kapat(),kol?.kapat()}return{oku,ciz,sifirla,kapat,tetik:()=>telefon?.tetik()??kol?.tetik?.()}}function sokakParmakKur(THREE,kap,eylem,tercih){const signal=new AbortController,
kat=document.createElement("div");kat.className="sk-cihaz",kat.hidden=!0,kap.append(kat);const stil=document.createElement("style");stil.append(document.createTextNode(`
.sokak-perde .sk-cihaz { position:absolute; inset:0; pointer-events:none; direction:ltr;
  --sk-sol:min(env(safe-area-inset-left),calc(33.33vw - 145px));
  --sk-sag:min(env(safe-area-inset-right),calc(33.33vw - 198px));
  --sk-alt:max(env(safe-area-inset-bottom),4px) }
.sokak-perde .sk-cihaz button { position:absolute; touch-action:none; pointer-events:auto; padding:0;
  display:grid; place-items:center; width:50px; height:50px; min-width:48px; min-height:48px;
  border:1px solid #ffeec497; border-radius:50%; color:#fff8e8;
  background:radial-gradient(circle at 50% 30%,#1930498c,#04101cd4);
  box-shadow:0 2px 5px #02081077,inset 0 0 0 3px #0a162052;
  -webkit-tap-highlight-color:transparent }
.sokak-perde .sk-cihaz button:hover { outline:none; filter:none }
.sokak-perde .sk-cihaz button:focus-visible { outline:2px solid #fff }
.sokak-perde .sk-cihaz button[aria-pressed=true] { color:#fff2cd; background:#935b26bf;
  border-color:#ffdb84; box-shadow:0 0 0 2px #ffdb8440 }
.sokak-perde .sk-cihaz svg { width:26px; height:26px; pointer-events:none }
.sokak-perde .sk-cihaz .sk-t-mola { top:max(8px,env(safe-area-inset-top)); right:calc(8px + var(--sk-sag)); width:48px; height:48px }
.sokak-perde .sk-cihaz .sk-t-cagri { left:calc(26px + var(--sk-sol)); top:73px }
.sokak-perde .sk-cihaz .sk-t-bomba { right:calc(79px + var(--sk-sag)); bottom:calc(177px + var(--sk-alt)) }
.sokak-perde .sk-cihaz .sk-t-nisan { right:calc(12px + var(--sk-sag)); bottom:calc(147px + var(--sk-alt)) }
.sokak-perde .sk-cihaz .sk-t-yuvarlan { right:calc(144px + var(--sk-sag)); bottom:calc(122px + var(--sk-alt)) }
.sokak-perde .sk-cihaz .sk-t-ates { right:calc(72px + var(--sk-sag)); bottom:calc(98px + var(--sk-alt));
  width:64px; height:64px; color:#ffdf9d; border-color:#ffda8f; background:#371d17bc }
.sokak-perde .sk-cihaz .sk-t-ates svg { width:34px; height:34px }
.sokak-perde .sk-cihaz .sk-t-siper { right:calc(14px + var(--sk-sag)); bottom:calc(48px + var(--sk-alt)); width:54px; height:54px }
.sokak-perde .sk-cihaz .sk-t-barikat { right:calc(144px + var(--sk-sag)); bottom:calc(48px + var(--sk-alt)); color:#ffdf9d }
.sokak-perde .sk-cihaz .sk-t-yuru { left:calc(24px + var(--sk-sol)); bottom:calc(53px + var(--sk-alt));
  width:108px; height:108px; background:#0611214d; border-color:#f8ead280 }
.sokak-perde .sk-cihaz .sk-t-yuru:before { content:""; position:absolute;
  top:8px; left:45px; width:14px; height:14px; border:solid #fff3d1aa; border-width:2px 2px 0 0; transform:rotate(-45deg) }
.sokak-perde .sk-cihaz .sk-t-yuru i { width:44px; height:44px; border:2px solid #fff5d8;
  background:#dcc89866; border-radius:50%; box-shadow:0 1px 8px #060e1d; pointer-events:none }
`)),kat.append(stil);const simge={mola:[\u00E7("Duraklat"),"M9 5v14M15 5v14"],cagri:[\u00E7("\xC7a\u011Fr\u0131 tekeri"),"M4 5h16v11h-8l-5 4v-4H4ZM8 10h.1m3.9 0h.1m3.9 0h.1"],yuru:[\u00E7("Y\xFCr\xFC"),
""],bomba:[\u00E7("Bomba"),"M9 8V5h6v3m-4-3 3-2h5l2 5M12 8a6.5 6.5 0 1 1-.1 0ZM6 13h12M7 17h10M12 8v13"],nisan:[\u00E7("Ni\u015Fan al"),"M12 4a8 8 0 1 0 .1 0ZM12 2v5m0 10v5M2 12h5m10 0h5M12 12h.01"],ates:[
\u00E7("Ate\u015F et"),"M7 12V6l2.5-4L12 6v6ZM7 14h5v6H7ZM15 18V9l2.5-4 2.5 4v9M15 20h5M3 8v4m0 3v2"],dipcik:[\u00E7("Dip\xE7ik"),"m3 16 4 4 8-8-3-3ZM13 7l4-4 4 4-4 4ZM3 9l4 1M9 3l1 4M4 4l3 3"],yuvarlan:[
\u00E7("Yuvarlan"),"M5 8a8 8 0 1 1 0 9M4 4v6h6M12 10a3 3 0 1 0 .1 0Z"],siper:[\u00E7("Siper al"),"M12 3a3 3 0 1 0 .1 0ZM7 14a5 5 0 0 1 10 0M3 14h18v7H3Z"],kalk:[\u00E7("Kalk"),"M12 20V4m-6 6 6-6 6 6M3\
 20h4m10 0h4"],atla:[\u00E7("Siperden atla"),"M3 16Q10 0 21 11m-6 1 6-1-1-6M9 21v-7h6v7"],barikat:[\u00E7("Barikat kur (3 sn)"),"M3 8h18v8H3ZM6 16v5m12-5v5M6 8V4m12 4V4M4 14l6-6m-1 8 8-8m-1 8 5-5"]},dugme={},
yol={},parmak=new Map,basili=new Set,isaret="http://www.w3.org/2000/svg";function simgele(is,ad){const d=dugme[is];d.dataset.ad!==ad&&(d.dataset.ad=ad,d.setAttribute("aria-label",simge[ad][0]),d.title=
simge[ad][0],yol[is]?.setAttribute("d",simge[ad][1]))}const topuz=document.createElement("i");for(const is of["mola","cagri","yuru","bomba","nisan","ates","yuvarlan","siper","barikat"]){const d=dugme[is]=
document.createElement("button");if(d.type="button",d.className="sk-t-"+is,d.dataset.skTus=is,d.tabIndex=-1,is==="yuru")d.append(topuz);else{const svg=document.createElementNS(isaret,"svg");for(const[
k,v]of Object.entries({viewBox:"0 0 24 24",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none","aria-hidden":"true"}))svg.setAttribute(k,v);yol[is]=
document.createElementNS(isaret,"path"),svg.append(yol[is]),d.append(svg)}simgele(is,is),kat.append(d)}let tek={},x=0,y=0,dx=0,dy=0,nisan=!1,yavas=!1;function goster(is,bas2){const v=String(bas2);dugme[is]?.
getAttribute("aria-pressed")!==v&&dugme[is]?.setAttribute("aria-pressed",v)}function yuru(ox,oy){const d=Math.hypot(ox,oy),f=d>5?Math.min(1,(d-5)/36)/d:0;x=ox*f,y=oy*f,topuz.style.transform="translate\
("+x*33+"px,"+y*33+"px)",y>-.65&&(yavas=!1)}function bas(e){if(kat.hidden||!eylem.oynuyor()||e.pointerType==="mouse"&&e.button!==0)return;let is=e.target.closest("[data-sk-tus]")?.dataset.skTus;if(!is){
if(e.target!==kap&&e.target.localName!=="canvas")return;const r=kap.getBoundingClientRect();is=e.clientX-r.left<r.width/2?"yuru":"bak"}if(e.preventDefault(),basili.has(is)||parmak.has(e.pointerId))return;
if(is==="mola"){eylem.mola();return}const x0=e.clientX,y0=e.clientY;parmak.set(e.pointerId,{is,x0,y0,x:x0,y:y0});try{kap.setPointerCapture(e.pointerId)}catch{}basili.add(is),is==="nisan"?nisan=tercih.
gecis?!nisan:!0:is==="cagri"?eylem.cagri(!0,0,0):is==="siper"?(tek.siper=!0,tek.atla=dugme.siper.dataset.ad==="atla",nisan=!1,yavas=!0):is==="ates"?tek[dugme.ates.dataset.ad]=!0:is!=="bak"&&is!=="yuru"&&
(tek[is]=!0),goster(is,is==="nisan"?nisan:!0)}function hareket(e){const p=parmak.get(e.pointerId);p&&(e.preventDefault(),p.is==="yuru"&&yuru(e.clientX-p.x0,e.clientY-p.y0),p.is==="cagri"&&eylem.cagri(
!0,e.clientX-p.x0,e.clientY-p.y0),["bak","ates","nisan"].includes(p.is)&&(dx+=e.clientX-p.x,dy+=e.clientY-p.y),p.x=e.clientX,p.y=e.clientY)}function birak(e){const p=parmak.get(e.pointerId);p&&(parmak.
delete(e.pointerId),basili.delete(p.is),p.is==="yuru"&&yuru(0,0),p.is==="nisan"&&(!tercih.gecis||e.type!=="pointerup")&&(nisan=!1),p.is==="cagri"&&(e.type==="pointerup"?eylem.cagri(!1):eylem.esc()),e.
type!=="pointerup"&&(delete tek[p.is],p.is==="ates"&&delete tek.dipcik),goster(p.is,p.is==="nisan"&&nisan))}for(const[ad,f]of Object.entries({pointerdown:bas,pointermove:hareket,pointerup:birak,pointercancel:birak,
lostpointercapture:birak}))kap.addEventListener(ad,f,{signal:signal.signal,passive:!1});function sifirla(){const ids=[...parmak.keys()];parmak.clear(),basili.clear(),tek={},dx=dy=0,nisan=yavas=!1,yuru(
0,0);for(const id of ids)kap.hasPointerCapture(id)&&kap.releasePointerCapture(id);for(const is of Object.keys(dugme))goster(is,!1)}function oku(bak=!1){if(kat.hidden)return null;const g={...tek,x,y,dx,
dy,nisan,bak:basili.has("bak"),kos:y<-.8&&!yavas};return basili.has("ates")&&(g[dugme.ates.dataset.ad]=!0),bak||(tek={},dx=dy=0),g}function ciz(s,ben,oyunda){if(!oyunda){kat.hidden||(kat.hidden=!0,sifirla());
return}kat.hidden=!1;const a=s.askerler[ben],r=a.yon*Math.PI*2/65536,sin=Math.sin(r),cos=Math.cos(r),on=SokakCekirdek.engel(s,Math.round(a.x+80*sin),Math.round(a.z-80*cos)),pay=s.kural.move.radius+8,inis=on&&
(cos>0?on.alt-pay:on.ust+pay),atla=on?.alcak&&Math.abs(cos)>=4e4/65536&&on.ust-on.alt<=100&&a.x>=on.sol&&a.x<=on.sag&&Math.abs(inis-a.z)<=230&&-a.takim*inis<s.plan.cikis&&!SokakCekirdek.engel(s,a.x,inis);
simgele("siper",atla?"atla":a.siper?"kalk":"siper");const yakin=a.can&&!SokakCekirdek.guvende(s,a)&&s.askerler.some(h=>{if(!h.can||h.takim===a.takim||h.koruma||SokakCekirdek.guvende(s,h))return!1;const x2=h.
x-a.x,z=a.z-h.z,d=Math.hypot(x2,z);return d<=s.kural.melee.reach&&x2*sin+z*cos>=d/2&&SokakCekirdek.duvar(s,{x:a.x,z:a.z,y:90},{x:h.x,z:h.z,y:90})>65536});simgele("ates",yakin?"dipcik":"ates"),dugme.barikat.
hidden=!(a.can&&a.takim===-1&&a.barikat<s.kural.barricade.limit&&s.bayraklar.some(b=>Math.hypot(b.x-a.x,b.z-a.z)<=s.kural.flag.radius)),dugme.bomba.disabled=!a.bomba,goster("nisan",nisan),goster("bari\
kat",!!a.kurma)}function kapat(){signal.abort(),sifirla(),kat.remove()}return{oku,ciz,sifirla,kapat,tetik:()=>tek.ates?oku(!0):null}}Parcalar.tamam("uc_43u_sokak_telefon3b","2027-01-01-81ecfb07-e13b42\
f3");
