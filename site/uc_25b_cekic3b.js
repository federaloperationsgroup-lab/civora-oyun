// Civora istemcisi 2026-12-24-2e3f1c6c-853f431b (uc_25b_cekic3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function cekic3bKur(THREE,cizici){if(!cizici.kur())throw new Error("webgl-yok");const sahne=new THREE.Scene,kamera=new THREE.PerspectiveCamera(30,1,.1,40);let w=1,h=1,kirli=!0,kapEl=null,d={anahtar:"",
ad:"",gorunus:null,ulke:null,rutbe:{sira:0,sayi:12}};const M=(renk,ek={})=>new THREE.MeshStandardMaterial({color:renk,roughness:.8,...ek}),kutu=(gx,gy,gz,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(new THREE.
BoxGeometry(gx,gy,gz),mat);return m.position.set(x,y+gy/2,z),m.castShadow=!0,m.receiveShadow=!0,m};sahne.background=new THREE.Color("#1E1410"),sahne.fog=new THREE.Fog("#1E1410",6,14);const yari=new THREE.
HemisphereLight("#FFE2B8","#4A3020",1.45),lamba=new THREE.DirectionalLight("#FFE9C8",2.4);lamba.position.set(1.6,4.2,3.2),lamba.castShadow=!0,lamba.shadow.mapSize.set(1024,1024),Object.assign(lamba.shadow.
camera,{left:-2,right:2,top:2.4,bottom:-1,near:.5,far:10}),lamba.shadow.camera.updateProjectionMatrix(),lamba.shadow.bias=-6e-4;const ocakIsik=new THREE.PointLight("#FF7A2E",3.2,6,1.6);ocakIsik.position.
set(-1.45,.75,-.7);const demirIsik=new THREE.PointLight("#FF9A3C",1.4,2.6,1.8);sahne.add(yari,lamba,lamba.target,ocakIsik,demirIsik);const tuval=(gen,yuk,ciz)=>{const c=document.createElement("canvas");
c.width=gen,c.height=yuk,ciz(c.getContext("2d"));const t=new THREE.CanvasTexture(c);return t.colorSpace=THREE.SRGBColorSpace,t.wrapS=t.wrapT=THREE.RepeatWrapping,t},tugla=tuval(256,256,g=>{g.fillStyle=
"#4A2A20",g.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let k=-1;k<5;k++){const x=k*64+r%2*32,y=r*32;g.fillStyle=["#7A3D2B","#6E3526","#844632","#733A2A"][(r*7+k*3+8)%4],g.fillRect(x+2,y+2,60,28)}});
tugla.repeat.set(8.3,1.6);const duvar=new THREE.Mesh(new THREE.PlaneGeometry(20,3.4),new THREE.MeshStandardMaterial({map:tugla,roughness:.95}));duvar.position.set(0,1.7,-1.6),duvar.receiveShadow=!0;const tahta=tuval(
128,128,g=>{for(let i=0;i<4;i++)g.fillStyle=i%2?"#5E4030":"#6A4836",g.fillRect(0,i*32,128,32),g.fillStyle="rgba(20,10,5,.3)",g.fillRect(0,i*32,128,2)});tahta.repeat.set(11.7,5.1);const doseme=new THREE.
Mesh(new THREE.PlaneGeometry(20,9),new THREE.MeshStandardMaterial({map:tahta,roughness:.9}));doseme.rotation.x=-Math.PI/2,doseme.receiveShadow=!0,sahne.add(duvar,doseme);const tas=M("#5A524C",{roughness:.95}),
ocak=new THREE.Group;ocak.position.set(-1.55,0,-1.15),ocak.add(kutu(1.1,.9,.8,tas),kutu(.8,1.6,.5,tas,0,.9,-.12));const agizMat=new THREE.MeshBasicMaterial({color:"#FF7A22"}),agiz=new THREE.Mesh(new THREE.
PlaneGeometry(.62,.34),agizMat);agiz.position.set(0,.5,.405),ocak.add(agiz),sahne.add(ocak);const demirKoyu=M("#3A3F45",{roughness:.45,metalness:.6});for(const[x,a]of[[.9,.1],[1.15,-.08],[1.4,.05]]){const s=kutu(
.03,.5,.03,M("#6B4A32"),x,1.25,-1.57);s.rotation.z=a,sahne.add(s,kutu(.12,.06,.05,demirKoyu,x-Math.sin(a)*.5,1.72,-1.56))}const ors=new THREE.Group,kutuk=new THREE.Mesh(new THREE.CylinderGeometry(.22,
.25,1,18),M("#7C5333",{roughness:.9}));kutuk.castShadow=!0,kutuk.receiveShadow=!0;const govde=new THREE.Group;govde.add(kutu(.36,.05,.22,demirKoyu,0,0,0),kutu(.2,.1,.14,demirKoyu,0,.05,0),kutu(.52,.1,
.2,demirKoyu,-.02,.15,0));const boynuz=new THREE.Mesh(new THREE.ConeGeometry(.07,.24,14),demirKoyu);boynuz.rotation.z=Math.PI/2,boynuz.position.set(-.4,.2,0),boynuz.castShadow=!0,govde.add(boynuz),ors.
add(kutuk,govde);const demirMat=new THREE.MeshStandardMaterial({color:"#FFB14A",emissive:"#FF7A1A",emissiveIntensity:1.2,roughness:.5}),demir=new THREE.Mesh(new THREE.BoxGeometry(.26,.035,.06),demirMat);
govde.add(demir),sahne.add(ors);let orsUst=.75;const KIV_N=72,kivGeo=new THREE.BoxGeometry(.012,.012,.03),kivMat=new THREE.MeshBasicMaterial({color:"#FFD27A"}),kiv=new THREE.InstancedMesh(kivGeo,kivMat,
KIV_N);kiv.count=0,kiv.frustumCulled=!1,sahne.add(kiv);const parcacik=Array.from({length:KIV_N},()=>({yas:0,omur:0,p:new THREE.Vector3,v:new THREE.Vector3}));let kivSira=0,kivAktif=0;const m4=new THREE.
Matrix4,q4=new THREE.Quaternion,olc=new THREE.Vector3,yukari=new THREE.Vector3(0,0,1),yon=new THREE.Vector3;let tohum=7;const rnd=()=>(tohum=tohum*16807%2147483647,tohum/2147483647);function kivilcimSac(n){
const kaynak=demir.getWorldPosition(new THREE.Vector3);kaynak.y+=.03;for(let i=0;i<n;i++){const k=parcacik[kivSira];kivSira=(kivSira+1)%KIV_N,k.p.copy(kaynak).add(olc.set((rnd()-.5)*.1,0,(rnd()-.5)*.04)),
k.v.set((rnd()-.5)*2.6,1.1+rnd()*2.2,(rnd()-.3)*1.6),k.omur=.35+rnd()*.4,k.yas=0}}function kivilcimYaz(dt){let n=0;for(const k of parcacik){if(k.yas>=k.omur||(k.yas+=dt,k.yas>=k.omur))continue;k.v.y-=
9.8*dt,k.p.addScaledVector(k.v,dt),k.p.y<.01&&(k.p.y=.01,k.v.y*=-.3,k.v.x*=.5,k.v.z*=.5);const s=1-k.yas/k.omur;yon.copy(k.v).normalize(),q4.setFromUnitVectors(yukari,yon),m4.compose(k.p,q4,olc.set(s,
s,.6+s*1.4)),kiv.setMatrixAt(n++,m4)}kiv.count=n,kivAktif=n,n&&(kiv.instanceMatrix.needsUpdate=!0)}const fp=figurParcasi(THREE),figur=fp.grup;sahne.add(figur);const tVur=k=>Math.asin(Math.max(-1,Math.
min(1,2*k-1)))/8,V=new THREE.Vector3;let aletGor="cekic_demir";const gorMat=new Map;function gorMatOf(id){if(!gorMat.has(id)){const g=ALET_GORUNUS[id]??ALET_GORUNUS.cekic_demir;gorMat.set(id,{sap:M(g.
sap),bas:M(g.bas,{metalness:g.metal??.6,roughness:g.puruz??.4,...g.isik?{emissive:g.isik,emissiveIntensity:g.kivilcim?.7:.22}:{}})})}return gorMat.get(id)}function aletGorunusTak(){const c=fp.parcalar?.
esya?.cekic;if(!c)return;const m=gorMatOf(aletGor);c.children[0]?.isMesh&&(c.children[0].material=m.sap),c.children[1]?.isMesh&&(c.children[1].material=m.bas),kirli=!0}function yerlestir(){fp.pozla("c\
alis",.5,tVur(0),!1,!0),figur.updateMatrixWorld(!0);const bas=fp.parcalar?.esya?.cekic?.children?.[1];bas?bas.getWorldPosition(V):V.set(-.12,.8,.42),orsUst=Math.max(.5,V.y-.1),ors.position.set(V.x-.05,
0,V.z),kutuk.scale.y=orsUst-.25,kutuk.position.y=(orsUst-.25)/2,govde.position.y=orsUst-.25,demir.position.set(.05,.25+.0175,0),demirIsik.position.set(V.x,orsUst+.25,V.z+.25),kameraKur()}const YON=new THREE.
Vector3(.28,.42,1).normalize(),YON_DAR=new THREE.Vector3(.22,.55,1).normalize();let kamTaban=new THREE.Vector3,kay={x:0,y:0},kayHedef={x:0,y:0};function kameraKur(){kamera.aspect=w/h,kamera.clearViewOffset();
const dar=w/h<1.1;kamera.fov=dar?42:30;const n=[[-.42,0,.1],[.42,0,.1],[0,1.74,0],[ors.position.x-.45,orsUst,ors.position.z],[ors.position.x+.35,orsUst,ors.position.z+.15],[ors.position.x,0,ors.position.
z+.25]].map(([x,y,z])=>new THREE.Vector3(x,y,z));kameraSigdir(THREE,kamera,n,dar?YON_DAR:YON,dar?{x:.8,ust:.48,alt:-.12}:{x:.5,ust:.1,alt:-.95}),kamTaban=kamera.position.clone();const uz=kamera.position.
distanceTo(ors.position);sahne.fog.near=uz+1.2,sahne.fog.far=uz+8,kaydirUygula()}function kaydirUygula(){Math.abs(kay.x)<1e-4&&Math.abs(kay.y)<1e-4?kamera.clearViewOffset():kamera.setViewOffset(w,h,kay.
x*w,kay.y*h,w,h),kirli=!0}let mod="hazir",vurus=null,vurusSay=0,parla=0,sars=0,soguma=0,yassi=0;const KIV={kusursuz:26,yesil:16,sari:7,iska:0},PARLA={kusursuz:1,yesil:.7,sari:.4,iska:.1},sicak=new THREE.
Color("#FFD27A"),soguk=new THREE.Color("#B8321C"),sicakI=new THREE.Color("#FF8A2A"),sogukI=new THREE.Color("#7A140A");return{etiket:\u00E7("\xC7eki\xE7 (3B): \xF6rs, k\u0131zg\u0131n demir ve \xE7ekicin"),
sahne,kamera,surekli:!0,get kareMs(){return hareketAzalt?50:telefon()?33:16},kapBagla(el){kapEl=el??null,kirli=!0},durumYaz(y){d={...d,...y},fp.kur({anahtar:d.anahtar,ad:d.ad,gorunus:d.gorunus,ulke:d.
ulke,rutbe:d.rutbe}),figur.position.set(0,0,0),figur.rotation.y=0,aletGorunusTak(),yerlestir()},aletGorunus(id){aletGor=ALET_GORUNUS[id]&&id.startsWith("cekic_")?id:"cekic_demir",aletGorunusTak()},mod(m){
mod=m,kirli=!0,m==="hazir"&&(soguma=0,yassi=0,vurusSay=0)},kaydir(x=0,y=0){kayHedef={x,y},hareketAzalt&&(kay={...kayHedef},kaydirUygula())},sogu(x){soguma=Math.max(0,Math.min(1,x))},vur(bolge){vurus={
t0:performance.now()/1e3,bolge,sacti:!1},kirli=!0},get durum(){const bas=fp.parcalar?.esya?.cekic?.children?.[1];return{mod,vurus:vurusSay,kivilcim:kivAktif,yassi:Math.round(yassi*100)/100,gorunus:aletGor,
basRenk:bas?.material?.color?"#"+bas.material.color.getHexString():null}},get cizimSayisi(){let n=0;return sahne.traverseVisible(o=>{o.isMesh&&n++}),n},kalite(k){lamba.castShadow=k!=="dusuk",kirli=!0},
boyut(gen,yuk){w=gen,h=yuk,kameraKur()},etkinlestir(acik){acik&&(kirli=!0)},guncelle(dt,t){const simdi=performance.now()/1e3;dt=Math.min(.05,Math.max(0,dt));let k=mod==="oyun"?.95+Math.sin(t*2.2)*.03:
.72+Math.sin(t*1.6)*.06;if(vurus){const s=simdi-vurus.t0;if(s<.06)k=1-(s/.06)**2;else{vurus.sacti||(vurus.sacti=!0,vurusSay++,parla=PARLA[vurus.bolge]??.3,vurus.bolge!=="iska"&&(yassi=Math.min(1,yassi+
.04)),hareketAzalt||(kivilcimSac(Math.round((KIV[vurus.bolge]??0)*(ALET_GORUNUS[aletGor]?.kivilcim?1.6:1))),vurus.bolge==="kusursuz"&&(sars=1)));const u=Math.min(1,(s-.06)/.26);k=u*u*(3-2*u)*(mod==="o\
yun"?.95:.72),s>.6&&(vurus=null)}}fp.pozla("calis",.5,tVur(k),!1,!0),hareketAzalt||fp.canli(t),demirMat.color.copy(sicak).lerp(soguk,soguma*.85),demirMat.emissive.copy(sicakI).lerp(sogukI,soguma*.85),
demirMat.emissiveIntensity=.9+parla*2.6,demir.scale.set(1+yassi*.5,1-yassi*.45,1+yassi*.2),demirIsik.intensity=1.1*(1-soguma*.6)+parla*5,parla*=Math.exp(-dt/.12),ALET_GORUNUS[aletGor]?.kivilcim&&(gorMatOf(
aletGor).bas.emissiveIntensity=(hareketAzalt?.7:.55+Math.sin(t*3.1)*.2)+parla*.8);const titre=hareketAzalt?0:Math.sin(t*9.3)*.18+Math.sin(t*23.1)*.08;if(ocakIsik.intensity=3.2*(1+titre),agizMat.color.
setRGB(1,.48+titre*.2,.13),kivilcimYaz(dt),Math.abs(kay.x-kayHedef.x)>1e-4||Math.abs(kay.y-kayHedef.y)>1e-4){const a=1-Math.exp(-dt/.12);kay.x+=(kayHedef.x-kay.x)*a,kay.y+=(kayHedef.y-kay.y)*a,Math.abs(
kay.x-kayHedef.x)<.002&&Math.abs(kay.y-kayHedef.y)<.002&&(kay={...kayHedef}),kaydirUygula()}sars>.01?(kamera.position.copy(kamTaban).add(olc.set((rnd()-.5)*.02*sars,(rnd()-.5)*.02*sars,0)),sars*=Math.
exp(-dt/.06)):sars&&(sars=0,kamera.position.copy(kamTaban)),kapEl&&Object.assign(kapEl.dataset,{mod,vurus:String(vurusSay)}),kirli=!0},cizilmeli(){const c=kirli;return kirli=!1,c}}}Parcalar.tamam("uc_\
25b_cekic3b","2026-12-24-2e3f1c6c-853f431b");
