// Civora istemcisi 2026-12-24-2e3f1c6c-853f431b (uc_94l_sehir_sokak3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sehirSokakKur(THREE,grup,p,{G,M,kup,kalite,esya}){const mat=M("#FFFFFF"),cam=M("#FFFFFF",{roughness:.32,emissive:"#FFBD64",emissiveIntensity:0}),havuz=(g,m2=mat,golge=!1)=>({g,m:m2,golge,ag:null}),
turler={tas:havuz(kup),yakin:havuz(kup,mat,!0),cam:havuz(kup,cam),zemin:havuz(G(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2))),tac:havuz(G(new THREE.IcosahedronGeometry(.5,0).translate(0,.5,0))),kiremit:havuz(
G(sehirCatiKur(THREE)))},m=new THREE.Matrix4,renkler=new Map,kure=new THREE.Sphere;let b,c,s,yakin;function yer(yapi,golge){b=yapi,c=Math.cos(b.yon),s=Math.sin(b.yon),yakin=golge}function ekle(x,y,z,w,h,d,renk,tur="\
tas",don=0){const t=turler[tur==="tas"&&yakin?"yakin":tur];if(!t.ag||t.ag.count===t.ag.instanceMatrix.count){const eski=t.ag;t.ag=new THREE.InstancedMesh(t.g,t.m,eski?eski.count*2:256),t.ag.frustumCulled=
!1,t.ag.receiveShadow=!0,t.ag.castShadow=t.golge,t.ag.count=eski?.count??0,eski&&(t.ag.instanceMatrix.array.set(eski.instanceMatrix.array),t.ag.setColorAt(0,new THREE.Color),t.ag.instanceColor.array.set(
eski.instanceColor.array),grup.remove(eski),eski.dispose()),grup.add(t.ag)}const a=don?Math.cos(b.yon+don):c,u=don?Math.sin(b.yon+don):s;m.set(w*a,0,d*u,b.x+c*x+s*z,0,h,0,y,-w*u,0,d*a,b.z-s*x+c*z,0,0,
0,1),renkler.has(renk)||renkler.set(renk,new THREE.Color(renk)),t.ag.setMatrixAt(t.ag.count,m),t.ag.setColorAt(t.ag.count++,renkler.get(renk))}const metal="#365356",ahsap="#A65B31",acik="#FFE8B9",yaprak="\
#79984E",koy=(ad,x,z,olcek=1,don=0)=>yakin&&esya.koy(ad,b.x+c*x+s*z,-.03,b.z-s*x+c*z,b.yon+don,olcek);function bank(x,z){if(koy("meydan_bank",x,z,1.3)){koy("meydan_cop",x-1.55,z,1.02);return}for(const i of[
-1,1])ekle(x+i*.78,0,z,.14,.48,.48,metal);ekle(x,.46,z,2,.11,.56,ahsap),ekle(x,.6,z-.22,2,.38,.1,ahsap),ekle(x-1.6,0,z,.55,.92,.55,metal),ekle(x-1.6,.92,z,.61,.09,.61,"#D8A150")}function durak(bufe){if(bufe){
if(koy("meydan_bufe",0,0,1.05))return;ekle(0,0,0,3.2,2.5,1.6,"#287471"),ekle(0,1,.82,2.8,1.25,.06,"#274446"),ekle(0,.9,.96,2.95,.15,.48,acik);for(let i=-3;i<=3;i++)ekle(i*.5,2.26,1.1,.5,.24,.95,i%2?acik:
"#CE523B")}else{if(koy("ortak_durak",0,0))return;bank(0,0),ekle(0,.3,-.46,3.7,1.95,.09,"#87AFB6"),ekle(1.48,.78,-.39,.58,1.25,.05,acik);for(const i of[-1,1])ekle(i*1.85,0,0,.12,2.6,.12,metal)}ekle(0,2.5,
0,4.1,.22,1.9,metal),ekle(0,2.72,0,4.15,.09,1.95,"#E3A042")}function bahce(t,u){const w=t.w*.96,d=t.d*.96,tarla=["tarla","bag","bostan"].includes(t.tur);if((tarla||t.tur==="otopark")&&ekle(0,-.05,0,w,
1,d,t.tur==="otopark"?"#A59F94":"#B99862","zemin"),t.tur==="otopark")for(let i=-1;i<=1;i++)ekle(i*2.6,-.04,0,.13,1,5,acik,"zemin");else if(tarla)for(let i=-2;i<=2;i++)ekle(i*w/5.3,0,0,w/7,t.tur==="bag"?
1.1:.27,d*.92,i%2?"#799339":"#BFC35A");else if(t.tur==="oyun"){if(u<60&&esya.koy("ortak_oyun_parki",b.x,-.03,b.z,b.yon,1)){bank(0,-d*.36);return}for(const i of[-1,1])ekle(i*1.64,0,0,.2,2.7,.22,"#E28E4\
2");ekle(0,2.6,0,3.7,.2,.23,"#247C84");for(const i of[-1,1])ekle(i*.44,.55,0,.05,2.05,.06,metal);ekle(0,.5,0,1,.12,.45,"#BD533F"),bank(0,-d*.33)}else{if(t.tur==="park"){bank(0,-d*.36);return}for(const i of[
-1,1]){const x=i*w*.25,z=i*d*.25,cins=SEHIR_AGAC[sehirAgacTuru(p.palet,Math.abs(Math.sin(t.x*3.1+t.z*1.7+i)),!!p.kiyiZ)];esya.agacKoy(cins,b.x+c*x+s*z,b.z-s*x+c*z,i+t.x,.92,u)||(ekle(x,0,z,.36,2.8,.36,
"#74523B"),ekle(x,1.6,z,3.9,4.7,3.9,i>0?yaprak:"#537F5B","tac"))}u<50&&bank(0,0)}}const az=kalite==="dusuk",yolda=(x,z)=>p.yollar.halkalar.some(h=>Math.abs(Math.hypot(x,z)-h.r)<h.gen/2+.05)||p.yollar.
caddeler.some(a=>{const c2=Math.cos(a.a),s2=Math.sin(a.a),r=x*c2+z*s2;return r>a.r0&&r<a.r1&&Math.abs(z*c2-x*s2)<a.gen/2+.05}),bordur=new Map(p.araSokaklar.map(y=>[y,[-1,1].map(i=>{const c2=Math.cos(y.
yon),s2=Math.sin(y.yon),x=i*y.w/2,l=[];for(let z=-y.d/2;z<=y.d/2+.01;z+=.25)yolda(y.x+c2*x+s2*z,y.z-s2*x+c2*z)||l.push(z);return l.length>2?[l[0],l.at(-1)]:null})]));function basla(kam,koni,kus,gorus){
for(const t of Object.values(turler))t.ag&&(t.ag.count=0);const gor=(y,r,en)=>{const u=Math.hypot(y.x-kam.x,y.z-kam.z);return u>en+r||(kure.center.set(y.x,1,y.z),kure.radius=r+6+.18*u,koni&&!koni.intersectsSphere(
kure))?!1:(yer(y,!kus&&u<35),!0)};for(const y of p.yesil)gor(y,y.d,gorus)&&bahce(y,Math.hypot(y.x-kam.x,y.z-kam.z));for(const y of p.araSokaklar)if(gor(y,y.d*.55,gorus)){const gecit=y.tur==="gecit";if(ekle(
0,gecit?-.041:-.038,0,y.w+1.6,1,y.d,"#C2AE92","zemin"),ekle(0,gecit?-.036:-.034,0,y.w,1,y.d,"#E1D0B5","zemin"),Math.hypot(y.x-kam.x,y.z-kam.z)>(az?42:80))continue;bordur.get(y).forEach((a,i)=>{a&&ekle(
(i*2-1)*y.w/2,-.05,(a[0]+a[1])/2,.19,.125,a[1]-a[0],acik)});for(let z=-y.d/2;z<y.d/2;z+=1.25)ekle(0,-.031,z,y.w,1,.044,"#BBAA90","zemin");if(gecit){if(bank(-y.w/2-.35,1.4),koy("meydan_ciceklik",y.w/2,
-1.4,1.1,Math.PI/2))continue;ekle(y.w/2,0,-1.4,1,.57,2.2,"#B96442"),ekle(y.w/2,.55,-1.4,1.13,.77,2.36,yaprak,"tac")}}for(const a of p.yollar.caddeler)for(let r=a.r0+1;r<a.r1-1;r+=2){if(p.yollar.halkalar.
some(h=>Math.abs(h.r-r)<5))continue;const x=Math.cos(a.a)*r,z=Math.sin(a.a)*r;if(!(p.kiyiZ&&z>p.kiyiZ(x)-6||!gor({x,z,yon:Math.PI/2-a.a},9,az?40:76)))for(const yan of[-1,1])ekle(yan*4.61,-.04,0,.22,.105,
1.97,"#B4A490"),ekle(yan*6.02,-.018,.98,2.67,1,.035,"#9A8971","zemin")}for(const a of p.agaclar)if(gor({...a,yon:0},3,65)){ekle(0,-.019,0,1.62,1,1.62,"#947958","zemin"),ekle(0,-.016,0,1.35,1,1.35,"#67\
5344","zemin");for(let i=-2;i<=2;i++)ekle(i*.27,-.012,0,.09,1,1.32,metal,"zemin")}for(const[i,l]of p.lambalar.entries())if(i%3===0&&gor(l,4,az?48:96)){const yan={...l,x:l.x+Math.cos(l.yon)*3.6-Math.sin(
l.yon),z:l.z-Math.sin(l.yon)*3.6-Math.cos(l.yon)};if(sehirHucre(p.izgara,yan.x,yan.z)!==0)continue;yer(yan,yakin),i%4<2?bank(0,0):durak(i%4===2)}}function bitir(){for(const{ag}of Object.values(turler))
ag&&(ag.visible=ag.count>0,ag.instanceMatrix.needsUpdate=ag.instanceColor.needsUpdate=!0)}const yerel={x:0,z:0,yon:0};function avlu(yapi,u,yon){const cephe=yapi.cepheli,on=yapi.d/2,arka=yon!==yapi.yon;
yerel.x=yapi.x,yerel.z=yapi.z,yerel.yon=yon,yer(yerel,u<38);const yuz=yapi.kay+yapi.boy/2,w=yapi.w;if(yapi.ozel){ekle(0,-.049,0,w+1,1,yapi.d+1,"#CDBB9F","zemin");return}cephe&&!arka&&ekle(0,-.05,0,w+.1,
1,yapi.d+1.1,"#CDBB9F","zemin"),cephe&&ekle(0,-.045,yapi.kay,yapi.en+.7,1,yapi.boy+.8,"#A8967C","zemin");const bosluk=(w-yapi.en)/2,yuk=cephe?2.2:1.5,z=Math.min(on-.35,yuz-.5);if(bosluk>.7&&yapi.rol!==
"ibadet")for(const i of[-1,1]){if(yapi.acik?.[(arka?-i:i)>0?1:0])continue;const x=i*(yapi.en/2+bosluk/2);if(ekle(x,0,z,bosluk,yuk,.24,"#D3C3A3"),ekle(x,yuk,z,bosluk+.06,.12,.4,"#EADDC2"),u<60&&(yapi.duvar+
i)%2)for(const k of[-1,1])ekle(x+k*bosluk*.22,-.08,z+.42,bosluk*.4,.75+.2*k,.62,k>0?"#7DA94F":"#6A9A49","tac")}if(!cephe&&yapi.rol!=="ibadet"){const L=on-yuz;if(ekle(0,-.04,yuz+L/2,1.5,1,L+.4,"#D9C8A9",
"zemin"),L>1.2)for(const i of[-1,1]){const en=w/2-1.1,x=i*(1.1+en/2);ekle(x,0,on-.3,en,.42,.22,"#CDB894"),ekle(x,.42,on-.3,en+.05,.08,.32,"#E8D9BC");for(const k of[-1,1])ekle(x+k*(en/2-.12),0,on-.3,.34,
.72,.34,"#D8C6A4"),ekle(x+k*(en/2-.12),.72,on-.3,.42,.08,.42,"#EFE2C8");const cali=Math.max(3,Math.round(en/.8));for(let k=0;k<cali;k++)ekle(x+((k+.5)/cali-.5)*en*.94,-.08,on-.86,en/cali*1.32,.72+(k*7+
yapi.duvar)%3*.13,.78,["#7FAB52","#6D9C4A","#8DB65C"][(k+i+3)%3],"tac");if(u<34)for(let k=0;k<cali;k++)ekle(x+((k+.5)/cali-.5)*en*.94,.5,on-.62,.26,.24,.26,k%2?"#F0B94E":"#E06F5A","tac")}}}return{basla,
bitir,avlu,ufuk(yapi){yer(yapi,!1),ekle(0,0,0,yapi.gx,yapi.yuk,yapi.gz,yapi.duvarRenk)},cephe(yapi,u,kus){yer(yapi,!kus&&u<38),sehirCepheCiz(yapi,ekle,u,az,kus)},gece(oran){cam.emissiveIntensity=oran*
.94}}}Parcalar.tamam("uc_94l_sehir_sokak3b","2026-12-24-2e3f1c6c-853f431b");
