// Civora istemcisi 2026-12-28-92fd4ee1-7f39cbe0 (uc_49e_karakter_kume3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const KUME_EN=66,KUME_KARE=32,KUME_YAKIN=6,KUME_GECIS=.28,KUME_KLIP=new Map;let kumeKumanda=null;const kumeOturAyak=(A,one=0)=>{const yer=KARAKTER_VERI.iskelet.ayakSol[1]-A,fazla=A-.11,e=Math.min(.34,
Math.max(0,fazla/.35)),z=fazla<0?.36-fazla*1.5:.36*Math.sqrt(1-e*e),y=Math.max(yer,fazla<0?yer:.062-.35*e);return{ayak:[[-.135,y,z+one],[.14,y,z+.02+one*.4]],ayakDon:Math.min(.3,(y-yer)*2.5)}},KUME_DURUS={
bekle:{sure:5.2,poz:p=>({nefes:Math.sin(p*2)*.012,egim:.012,yat:Math.sin(p)*.018,bas:[.03*Math.sin(p*2),.2*Math.sin(p),0],kolS:[.03*Math.sin(p)-.02,-.13],kolD:[-.03*Math.sin(p)-.02,.13],bacS:[0,-.035],
bacD:[0,.035]})},bekle2:{sure:6.1,poz:p=>({nefes:Math.sin(p*2)*.014,egim:0,yat:-.02+Math.sin(p)*.014,bas:[.02,.24*Math.sin(p),0],el:{Sol:[-.02,-.67,.215],Sag:[.035,-.65,.23]},bacS:[0,-.05],bacD:[.03,.06]})},
bekle3:{sure:5.6,poz:p=>({nefes:Math.sin(p*2)*.012,egim:0,yat:.03+Math.sin(p)*.012,bas:[.02,-.16+.2*Math.sin(p),.03],kolS:[.02*Math.sin(p),-.14],kolD:[0,-1.35,.5],el:{Sag:[.225,-.63,.05]},kutup:{Sag:[
1,.05,-.35]},bacS:[.03,-.02],bacD:[-.05,.09]})},bekle4:{sure:5.9,poz:p=>({nefes:Math.sin(p*2)*.012,egim:-.015,yat:Math.sin(p)*.012,bas:[0,.26*Math.sin(p),0],kolS:[.42,-1.2,.1],kolD:[.42,1.2,-.1],el:{Sol:[
-.04,-.68,-.21],Sag:[.05,-.66,-.23]},kutup:{Sol:[-1,0,-.2],Sag:[1,0,-.2]},bacS:[0,-.05],bacD:[0,.05]})},yuru:{sure:1,adimli:!0,poz:(p,A)=>{const s=Math.sin(p);return{zip:0,egim:.03+A*.05,yon:s*A*.16,bas:[
-.02,-s*A*.12,0],kolS:[-s*A*.95-.04,-.11],kolD:[s*A*.95-.04,.11],bacS:[s*A,-.012],bacD:[-s*A,.012],adim:[1,Math.min(.78,.36+A*.8)],e:1,buk:.02+A*.06}}},kos:{sure:1,adimli:!0,poz:(p,A)=>{const s=Math.sin(
p);return{zip:.03+Math.abs(Math.cos(p))*.06,egim:.17,yon:s*.12,bas:[-.1,-s*.08,0],kolS:[-s*.95-.35,0,-.14],kolD:[s*.95-.35,0,.14],bacS:[s*A,0],bacD:[-s*A,0],adim:[1,1.15],e:1,buk:.27}}},tasi:{sure:1,adimli:!0,
poz:(p,A)=>{const s=Math.sin(p);return{egim:-.05,bas:[.03,0,0],kolS:[-1,.2,-.1],kolD:[-1,-.2,.1],el:{Sol:[-.185,-.52,.36],Sag:[.185,-.52,.36]},bacS:[s*A,-.012],bacD:[-s*A,.012],adim:[1,.55],e:1}}},calis:{
sure:.8,poz:p=>{const c=(1+Math.sin(p))/2;return{egim:.16+(1-c)*.04,bas:[.1,0,0],kolS:[-.75,.1,-.05],kolD:[-(.62+1.05*c),-.1,.06],buk:.1,bacS:[-.06,-.06],bacD:[.08,.06]}}},selam:{sure:.62,poz:p=>({egim:0,
yat:-.03,bas:[-.03,.12,-.04],kolS:[.02,-.13],kolD:[-.12,0,2.62+Math.sin(p)*.26],buk:.07,bacS:[0,-.04],bacD:[0,.05]})},konus:{sure:3.4,poz:p=>({nefes:Math.sin(p*2)*.014,egim:.03,yon:Math.sin(p)*.08,bas:[
.02+Math.sin(p*2)*.03,Math.sin(p)*.22,0],kolS:[-.05,-.15],kolD:[-.8,-.2,.2],el:{Sag:[.27+.05*Math.sin(p*2),-.42+.07*Math.sin(p*3),.3]},bacS:[0,-.05],bacD:[0,.05]})},oy:{sure:2,poz:p=>({egim:-.01,bas:[
-.04,.06,0],kolS:[.02,-.12],kolD:[-.14,0,2.88+Math.sin(p)*.03],buk:.03,bacS:[0,-.04],bacD:[0,.04]})},otur_oy:{sure:2,varsay:0,poz:(p,A)=>({kalca:.3,...kumeOturAyak(A),egim:0,bas:[-.04,.06,0],kolS:[-.8,
.3,-.12],kolD:[-.14,0,2.88+Math.sin(p)*.03],buk:.03,el:{Sol:[-.13,-.6,.27]},bacS:[-1.32,-.07],bacD:[-1.32,.07]})},alkis:{sure:.52,poz:p=>{const c=(1-Math.cos(p))/2;return{egim:.02,bas:[-.05,0,0],kolS:[
-1,.45,-.2],kolD:[-1,-.45,.2],el:{Sol:[-(.032+.12*c),-.42,.36],Sag:[.032+.12*c,-.4,.36]},zip:.006*c,bacS:[0,-.04],bacD:[0,.04]}}},sevinc:{sure:.78,poz:p=>{const c=Math.abs(Math.sin(p/2));return{zip:c*
.2,egim:-.05,bas:[-.12,0,0],kolS:[-.1,0,-(2.66+c*.24)],kolD:[-.1,0,2.66+c*.24],buk:.08*(1-c),bacS:[-c*.34,-.05],bacD:[-c*.2,.05],adim:null}}},uzgun:{sure:5,poz:p=>({nefes:Math.sin(p)*.012,egim:.17,bas:[
.34+Math.sin(p)*.02,0,0],kolS:[-.12,-.06],kolD:[-.12,.06],bacS:[0,-.03],bacD:[0,.03]})},talim:{sure:1.57,poz:p=>{const s=Math.sin(p),a=Math.max(0,s),b=Math.max(0,-s);return{egim:-.02,bas:[-.03,0,0],kolS:[
-s*.55,-.1],kolD:[-.42,-.3,.24],buk:.16,bacS:[-a*.95,-.02],bacD:[-b*.95,.02],diz:[a,b]}}},otur:{sure:5.4,varsay:0,poz:(p,A)=>({kalca:.3,...kumeOturAyak(A),nefes:Math.sin(p*2)*.012,egim:.03,yat:Math.sin(
p)*.012,bas:[.02,.2*Math.sin(p),0],kolS:[-.8,.3,-.12],kolD:[-.8,-.3,.12],el:{Sol:[-.13,-.6,.27],Sag:[.13,-.6,.27]},bacS:[-1.32,-.07],bacD:[-1.32,.07]})},otur_bekle:{sure:2.1,varsay:0,poz:(p,A)=>({kalca:.3,
...kumeOturAyak(A,-.03),egim:.07,yat:Math.sin(p)*.01,bas:[.03,.14*Math.sin(p),0],kolS:[-.9,.3,-.12],kolD:[-1,-.3,.12],el:{Sol:[-.13,-.55,.31],Sag:[.14,-.475-.035*Math.max(0,Math.sin(p*2)),.38]},bacS:[
-1.32,-.07],bacD:[-1.32,.07]})},tokalas:{sure:.6,poz:p=>({egim:.05,bas:[0,0,0],kolS:[.03,-.12],kolD:[-1.12+Math.sin(p)*.08,0,-.05],buk:.07,bacS:[-.1,-.03],bacD:[.12,.03]})},dans:{sure:1,poz:p=>{const s=Math.
sin(p);return{zip:-.03+Math.abs(s)*.05,yat:s*.07,yon:s*.16,bas:[.02,0,-s*.1],kolS:[-.3,.2,-(.45+1.75*Math.max(0,s))],kolD:[-.3,-.2,.45+1.75*Math.max(0,-s)],buk:.12,bacS:[-Math.max(0,s)*.34,-.08],bacD:[
-Math.max(0,-s)*.34,.08],diz:[Math.max(0,s)*.5,Math.max(0,-s)*.5]}}},yerde:{sure:5.6,poz:p=>({kalca:.14,ayak:[[-.17,.13,.7],[.15,.13,.62]],ayakDon:-1.05,nefes:Math.sin(p*2)*.012,egim:-.16,bas:[.1,.22*
Math.sin(p),0],kolS:[.55,-.32],kolD:[.55,.32],bacS:[-1.5,-.1],bacD:[-1.5,.1]})},cal:{sure:.7,poz:p=>({egim:.05+Math.sin(p)*.015,yat:Math.sin(p)*.02,bas:[.1,.12,.05],kolS:[-1,0,-.45],kolD:[-.7,-.5,0],el:{
Sol:[-.34,-.36,.34],Sag:[.05,-.55+Math.sin(p)*.045,.26]},bacS:[0,-.05],bacD:[-.06,.07]})},saygi:{sure:6.5,poz:p=>({nefes:Math.sin(p*2)*.01,egim:.03,bas:[.3+Math.sin(p)*.012,0,0],kolS:[-.3,.5,.1],kolD:[
-.3,-.5,-.1],el:{Sol:[-.02,-.72,.2],Sag:[.035,-.7,.215]},bacS:[0,-.02],bacD:[0,.02]})},nobet:{sure:4.6,poz:p=>({nefes:Math.sin(p*2)*.012,egim:.05,yon:-.12,bas:[0,.12+.2*Math.sin(p),0],kolS:[-.7,.4,-.1],
kolD:[-.5,-.5,.1],el:{Sag:[.13,-.6,.16],Sol:[-.02,-.47,.34]},bacS:[-.1,-.07],bacD:[.12,.08]})},nisan:{sure:1.2,poz:p=>({egim:.12,yon:-.32,bas:[.03,.3,-.06],kolS:[-1.3,.4,0],kolD:[-1.1,-.4,.2],el:{Sag:[
.13,-.24+.004*Math.sin(p),.24],Sol:[.03,-.245+.004*Math.sin(p),.47]},bacS:[-.34,-.05],bacD:[.36,.07],alcal:.06})},hucum:{sure:1,adimli:!0,poz:(p,A)=>{const s=Math.sin(p);return{zip:.02+Math.abs(Math.cos(
p))*.05,egim:.24,yon:-.1+s*.08,bas:[-.16,.06,0],kolS:[-.9,.4,0],kolD:[-.7,-.4,.1],el:{Sag:[.14,-.56+Math.abs(s)*.02,.2],Sol:[0,-.46+Math.abs(s)*.02,.4]},bacS:[s*A,0],bacD:[-s*A,0],adim:[1,1.05],e:1}}}},
KUME_AYAKTA=["bekle","bekle","bekle2","bekle3","bekle4"];function kumeKlip(THREE,ad,kadin,beden){const k=ad+(kadin?"|k|":"|e|")+(beden??"orta");let c=KUME_KLIP.get(k);if(c)return c;const[govde,ek]=ad.
split("+"),[tur,a]=govde.split(":"),D=KUME_DURUS[tur]??KUME_DURUS.bekle,A=a!=null?Number(a):D.varsay??.32;if(!kumeKumanda){const O=()=>new THREE.Object3D,P2={kok:O(),ust:O(),govde:O(),bas:O(),kolSol:O(),
kolSag:O(),bacakSol:O(),bacakSag:O(),hareket:null};kumeKumanda={kr:karakterKur(THREE,()=>{}),P:P2}}const{kr,P}=kumeKumanda,S=KARAKTER_VERI.kemikler,veri=new Float32Array(32*S.length*12),m=new THREE.Matrix4,
HK=KARAKTER_VERI.iskelet.uylukSag[1];kr.bedenVer(karakterBedeni(beden??"orta",0,0,kadin));for(let i=0;i<32;i++){const p=i/32*Math.PI*2,d=D.poz(p,A),z3=v=>v?.length===3?v:[v?.[0]??0,0,v?.[1]??0],kal=d.
kalca?d.kalca/KUME_OLCEK:KARAKTER_KALCA,bS=z3(d.bacS),bD=z3(d.bacD),inis=d.kalca?0:HK*(1-Math.max(Math.cos(bS[0]),Math.cos(bD[0])))*(D.adimli||d.alcal?1:0)+(d.alcal??0);P.kok.position.y=(d.zip??0)-inis,
P.ust.position.set(0,kal,0),P.ust.rotation.set(d.egim??0,d.yon??0,d.yat??0),P.govde.scale.y=1+(d.nefes??0),P.bas.rotation.set((d.bas?.[0]??0)-(d.egim??0)*.5,(d.bas?.[1]??0)-(d.yon??0)*.7,(d.bas?.[2]??
0)-(d.yat??0));const sem=ek==="s",kD=sem?[-.9,-.2,.1]:z3(d.kolD);P.kolSol.rotation.set(...z3(d.kolS)),P.kolSag.rotation.set(...kD),P.bacakSol.rotation.set(...bS),P.bacakSag.rotation.set(...bD),P.bacakSol.
position.set(-.14,kal,0),P.bacakSag.position.set(.14,kal,0);const el=sem?{...d.el??{},Sag:[.21,-.42,.25]}:d.el,kt=d.kutup||el?{Sol:d.kutup?.Sol??[-.8,-.5,-.3],Sag:d.kutup?.Sag??[.8,-.5,-.3]}:null;kt&&
!el?.Sol&&(kt.Sol=null),kt&&!el?.Sag&&(kt.Sag=null),P.hareket={ad:null,t:p,e:1,kutup:kt,adim:d.adim??null,diz:d.diz??null,ayak:d.ayak??null,ayakDon:d.ayakDon??0,taban:!!d.alcal,buk:d.buk??.03,el:el&&Object.
fromEntries(Object.entries(el).map(([y,v])=>[y,()=>v]))},kr.tazele(),kr.coz(P),S.forEach((b,j)=>{const e=m.multiplyMatrices(kr.kem[b].matrix,kr.ters[j]).elements,h=(i*S.length+j)*12;for(let r=0;r<3;r++)
for(let q=0;q<4;q++)veri[h+r*4+q]=e[q*4+r]})}return c={sure:D.sure,veri,adim:D.adimli?4*HK*Math.sin(A)*(tur==="yuru"||tur==="tasi"?1:1.25):0},KUME_KLIP.set(k,c),c}const KUME_OLCEK=.73,KUME_YAZI={en:256,
boy:80,satir:24,doku:null,sira:new Map};function kumeYaziSirasi(THREE,yazi){const Y=KUME_YAZI,k=karakterYaziAnahtar(yazi);if(Y.sira.has(k))return Y.sira.get(k);if(Y.sira.size>=Y.satir)return 0;if(!Y.doku){
const c=document.createElement("canvas");c.width=Y.en,c.height=Y.boy*Y.satir,c.getContext("2d").fillRect(0,0,c.width,c.height),Y.doku=new THREE.CanvasTexture(c),Y.doku.anisotropy=4}const n=Y.sira.size+
1;return Y.sira.set(k,n),karakterYaziHazir(yazi.metin,()=>{karakterYaziCiz(Y.doku.image.getContext("2d"),0,(n-1)*Y.boy,Y.en,Y.boy,yazi),Y.doku.needsUpdate=!0}),n}function karakterKume(THREE,en,{hazirOl=()=>{},
yakinVar=!0,golge=!0,sol=!1}={}){const K=KARAKTER_VERI,S=K.kemikler,NB=S.length*12,grup=new THREE.Group;grup.name="karakter-kumesi";const satir=264,D=new Float32Array(satir*Math.max(1,en)),doku=new THREE.
DataTexture(D,66,Math.max(1,en),THREE.RGBAFormat,THREE.FloatType);doku.needsUpdate=!0;const uKisiler={value:doku},aglar=new Map,golgeler=new Map;let G=[],yakin=new Set,durum=!1,kirli=!1,birakildi=!1,solVar=!1;
const durus=[],golgeMat=ad=>(golgeler.has(ad)||golgeler.set(ad,karakterGolgeMalzemesi(THREE,uKisiler,ad)),golgeler.get(ad));function agAl(ad,yer,parca,g){let a=aglar.get(ad);if(a)return a;const geo=new THREE.
InstancedBufferGeometry,sira=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,en)),1);geo.setIndex(parca.geo.index);for(const[k,v]of Object.entries(parca.geo.attributes))geo.setAttribute(
k,v);geo.setAttribute("aKisi",sira),geo.boundingSphere=parca.geo.boundingSphere,geo.instanceCount=0;const basa=yer!=="giysi"&&yer!=="yuz"&&yer!=="boyun",mat=karakterMalzemesi(THREE,yer==="yuz"?"yuz":yer===
"sac"||yer==="sakal"?"tek":"giysi",parca,{kume:{uKisiler,yer,basa,sol},goz:K.yuzler[g.yuz].goz,...yer==="giysi"&&g.yazi&&KUME_YAZI.doku?{yazi:{doku:KUME_YAZI.doku,yer:KARAKTER_YAZI_YER,satir:KUME_YAZI.
satir}}:{},puruz:{yuz:.6,sac:.62,sakal:.75,sapka:.72}[yer]??.76});sol&&(mat.alphaToCoverage=solVar);const m=new THREE.Mesh(geo,mat);return m.frustumCulled=!1,m.raycast=()=>{},m.receiveShadow=!0,m.castShadow=
golge&&yer!=="sakal"&&yer!=="boyun",m.customDepthMaterial=golgeMat(basa?yer==="sac"?"sac":"bas":"beden"),m.name="kume-"+ad,m.userData.karakter=yer,yer==="giysi"&&(m.onBeforeRender=olcul),parca.kullanan++,
a={m,ad,parca,sira,n:0},aglar.set(ad,a),grup.add(m),a}function agBirak(a){a.m.removeFromParent();for(const k of Object.keys(a.parca.geo.attributes))a.m.geometry.deleteAttribute(k);a.m.geometry.index=null,
a.m.geometry.dispose(),a.m.material.dispose(),karakterBirak(a.ad,a.parca),aglar.delete(a.ad)}const _c=new THREE.Color;function kumeRenk(i,g){const o=i*satir,yaz=(h,r,w=0)=>{D[o+h*4]=r[0],D[o+h*4+1]=r[1],
D[o+h*4+2]=r[2],D[o+h*4+3]=w},R=x=>(_c.set(x??"#FFFFFF"),[_c.r,_c.g,_c.b]),oran=ref=>{const r=R(g.ten);return ref?r.map((v,k)=>v/ref[k]):[1,1,1]},GV=K.giysiler[g.giysi],YV=K.yuzler[g.yuz],kes=g.sapka?.
model?K.sapkalar[g.sapka.model].kes:null;yaz(54,R(g.renk1),g.kadin?.034:0),yaz(55,R(g.renk2),g.yazi?kumeYaziSirasi(THREE,g.yazi):0),yaz(56,oran(GV.ten)),yaz(57,oran(YV.ten),g.allik??0),yaz(58,R(g.sacRenk),
g.duz?-1:g.sac||g.kirpik?1:0),yaz(59,R(g.ten),g.kirpik?1.25:.9);const pay=g.boyun&&GV.pay?.[g.boyun.model]||[0,0,0];yaz(60,R(g.sapka?.renk1),pay[2]),yaz(61,R(g.sapka?.renk2)),yaz(62,kes?[kes[0],kes[1],
0]:[99,0,0]),yaz(63,R(g.boyun?.renk1),pay[0]),yaz(64,R(g.boyun?.renk2),pay[1]),yaz(65,R(g.kusak),g.kusak?1:0)}function duzenle(){const kutular=new Map;let bekle=!1;for(let i=0;i<G.length;i++)for(const[
yer,ad,o]of karakterParcaAdlari(G[i],yakin.has(i)?"":"_uzak")){let p=karakterParca(THREE,ad,tazele,o),a=ad;if(p===!1)return durum=!1;if(!p&&yakin.has(i)){a=ad+"_uzak";const o2=o?.doku?{...o,doku:o.doku+
"_uzak"}:o;if(p=karakterParca(THREE,a,tazele,o2),p===!1)return durum=!1}if(!p){bekle=!0;continue}yer==="giysi"&&G[i].yazi&&(a+="#yazi"),kutular.has(a)||kutular.set(a,{yer,p,l:[],g:G[i]}),kutular.get(a).
l.push(i)}if(bekle)return durum=null;for(const[ad,k]of kutular){const a=agAl(ad,k.yer,k.p,k.g);k.l.forEach((i,j)=>{a.sira.array[j]=i}),a.sira.needsUpdate=!0,a.n=k.l.length,a.m.geometry.instanceCount=a.
n,a.m.visible=!0}for(const a of[...aglar.values()])kutular.has(a.ad)||agBirak(a);return durum=!0}function tazele(){if(birakildi)return;const once=durum;duzenle(),(durum!==once||durum===!0)&&hazirOl(durum)}
let sonKare=-99,sonAna=-1,anaSayi=0;const _v=new THREE.Vector3,_k=new THREE.Vector3;function olcul(renderer,sahne,kamera){const kare=renderer.info.render.frame,hedef=renderer.getRenderTarget();if(!yakinVar||
!durum||hedef&&!hedef.civoraAna)return;const pc=typeof bilgisayar=="function"&&bilgisayar();if(pc){if(sonAna===kare||(sonAna=kare,anaSayi++%20))return}else{if(kare-sonKare<20)return;sonKare=kare}const H=hedef?.
height??renderer.domElement.height,dusuk=Gorunum.kalite()==="dusuk",me=grup.matrixWorld.elements,go=Math.hypot(me[4],me[5],me[6]),aday=[];if(!dusuk)for(let i=0;i<G.length;i++){const o=i*satir+204,boy=D[o+
5]*go*K.boy;if(!(boy>.02))continue;_v.set(D[o+3],D[o+7]+D[o+5]*K.boy/2,D[o+11]).applyMatrix4(grup.matrixWorld);const uz=_v.distanceTo(_k.setFromMatrixPosition(kamera.matrixWorld)),px=(kamera.isOrthographicCamera?
boy*kamera.zoom/(kamera.top-kamera.bottom):boy*kamera.projectionMatrix.elements[5]/(2*Math.max(.05,uz)))*H;px<KARAKTER_YAKIN_PX*(yakin.has(i)?.8:1)||(_v.project(kamera),Math.abs(_v.x)<1.15&&Math.abs(_v.
y)<1.25&&_v.z<1&&aday.push([px,i]))}const sinir=pc&&typeof GoruntuAyari=="object"?GoruntuAyari.deger().kalabalik:6,yeni=new Set(aday.sort((a,b)=>b[0]-a[0]).slice(0,sinir).map(a=>a[1]));yeni.size===yakin.
size&&[...yeni].every(i=>yakin.has(i))||queueMicrotask(()=>{birakildi||(yakin=yeni,duzenle(),hazirOl(durum))})}return{grup,get durum(){return durum},get sayi(){return G.length},get cizim(){return aglar.
size},get yakinlar(){return[...yakin]},yaz(tarifler){return G=tarifler.slice(0,en),yakin=new Set([...yakin].filter(i=>i<G.length)),G.some(g=>!g||!K.giysiler[g.giysi]||!K.yuzler[g.yuz])?durum=!1:(G.forEach(
(g,i)=>kumeRenk(i,g)),durus.length=G.length,kirli=!0,duzenle())},gorunus:i=>G[i],koy(i,x,y,z,yon,olcek,klip,faz,t,kirp=0){const o=i*satir,V=klip.veri,u=(faz-Math.floor(faz))*32,a=Math.floor(u)%32,f=u-
Math.floor(u),h0=a*NB,h1=(a+1)%32*NB,q=durus[i]??={klip,faz,eski:null,t0:0};q.klip!==klip&&(t>0?(q.eski={klip:q.klip,faz:q.faz},q.t0=t):q.eski=null,q.klip=klip),q.faz=faz;for(let j=0;j<NB;j++)D[o+j]=V[h0+
j]+(V[h1+j]-V[h0+j])*f;if(q.eski){const g=(t-q.t0)/.28;if(g>=1||g<0)q.eski=null;else{const w=1-g*g*(3-2*g),E=q.eski.klip.veri,b=Math.floor((q.eski.faz-Math.floor(q.eski.faz))*32)%32*NB;for(let j=0;j<NB;j++)
D[o+j]+=(E[b+j]-D[o+j])*w}}const s=Math.sin(yon)*olcek,c=Math.cos(yon)*olcek,m=o+NB;D[m]=c,D[m+1]=0,D[m+2]=s,D[m+3]=x,D[m+4]=0,D[m+5]=olcek,D[m+6]=0,D[m+7]=y,D[m+8]=-s,D[m+9]=0,D[m+10]=c,D[m+11]=z,D[o+
224+3]=kirp,kirli=!0},kemik(i,ad,m){const o=i*satir+S.indexOf(ad)*12,k=i*satir+NB,e=m.elements;for(let q=0;q<4;q++)for(let r=0;r<3;r++)e[q*4+r]=D[k+r*4]*D[o+q]+D[k+r*4+1]*D[o+4+q]+D[k+r*4+2]*D[o+8+q]+
(q===3?D[k+r*4+3]:0);return e[3]=e[7]=e[11]=0,e[15]=1,m},bitir(){kirli&&(doku.needsUpdate=!0,kirli=!1)},solma(i,v){D[i*satir+244+3]=v,kirli=!0},solAc(v){if(v!==solVar){solVar=v;for(const a of aglar.values())
a.m.material.alphaToCoverage=v}},golgeVer(v){golge=v;for(const a of aglar.values()){const y=a.m.userData.karakter;a.m.castShadow=v&&y!=="sakal"&&y!=="boyun"}},isin(ray,ters){const r=ray.clone().applyMatrix4(
ters),a=new THREE.Vector3,b=new THREE.Vector3,n=new THREE.Vector3,eni={i:-1,u:1/0};for(let i=0;i<G.length;i++){const k=i*satir+NB,s=D[k+5];if(!(s>.01))continue;a.set(D[k+3],D[k+7]+.25*s,D[k+11]),b.set(
D[k+3],D[k+7]+1.95*s,D[k+11]);const d2=r.distanceSqToSegment(a,b,n),u=n.distanceTo(r.origin);d2<(.34*s)**2&&u<eni.u&&(eni.i=i,eni.u=u)}return eni.i<0?null:eni},birak(){if(!birakildi){birakildi=!0;for(const a of[
...aglar.values()])agBirak(a);for(const g of golgeler.values())g.dispose();doku.dispose(),grup.removeFromParent()}}}}function kumeTufekGeo(THREE){const konum=[],normal=[],renk=[],C=new THREE.Color,ekle=(g2,x,y,z,r,don=0)=>{
g2.rotateX(don),g2.translate(x,y,z);const n=g2.toNonIndexed(),p=n.attributes.position,k=n.attributes.normal;C.set(r);for(let i=0;i<p.count;i++)konum.push(p.getX(i),p.getY(i),p.getZ(i)),normal.push(k.getX(
i),k.getY(i),k.getZ(i)),renk.push(C.r,C.g,C.b);g2.dispose(),n.dispose()},ahsap="#6B4A2E",celik="#2B2D30";ekle(new THREE.BoxGeometry(.045,.085,.3),0,.015,.02,celik),ekle(new THREE.BoxGeometry(.04,.095,
.24),0,-.012,-.23,ahsap,.12),ekle(new THREE.BoxGeometry(.044,.055,.24),0,.01,.28,ahsap),ekle(new THREE.CylinderGeometry(.012,.012,.34,7),0,.028,.5,celik,Math.PI/2),ekle(new THREE.BoxGeometry(.03,.12,.05),
0,-.07,.12,celik,-.18),ekle(new THREE.BoxGeometry(.012,.035,.012),0,.055,.63,celik),ekle(new THREE.BoxGeometry(.03,.09,.04),0,-.06,-.03,celik,.3);const g=new THREE.BufferGeometry;return g.setAttribute(
"position",new THREE.Float32BufferAttribute(konum,3)),g.setAttribute("normal",new THREE.Float32BufferAttribute(normal,3)),g.setAttribute("color",new THREE.Float32BufferAttribute(renk,3)),g}function karakterGolgeMalzemesi(THREE,uKisiler,ad){
const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide}),O=KARAKTER_VERI.olcek.toFixed(4),ortak=ad!=="beden"&&typeof bilgisayar=="function"&&!bilgisayar();return m.
defines={K_KUME:"",...ad==="beden"?{}:{K_BASA:KARAKTER_VERI.kemikler.indexOf("bas")},...ad==="sac"&&!ortak?{K_SAC:""}:{}},m.onBeforeCompile=g=>{g.uniforms.uKisiler=uKisiler,ortak&&(g.uniforms.uSac={value:ad===
"sac"}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
`+KARAKTER_GLSL.kume+(ortak?`
uniform bool uSac;
`:"")).replace("#include <skinning_vertex>",`kIs = kumeKemik(); transformed = (kIs * vec4(transformed * ${O}, 1.0)).xyz;
#ifdef K_SAC
  if (kK(62).x < 90.0) transformed = vec3(0.0);
#endif
${ortak?"  if (uSac && kK(62).x < 90.0) transformed = vec3(0.0);":""}`)},m.customProgramCacheKey=()=>"karakter-golge-"+(ortak?"ortak":ad),m}Parcalar.tamam("uc_49e_karakter_kume3b","2026-12-28-92fd4ee1\
-7f39cbe0");
