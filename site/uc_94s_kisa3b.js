// Civora istemcisi 2026-12-25-9afaa370-749d3371 (uc_94s_kisa3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const KISA_KISI_EN=3;function kisaPozla(fp,D,t){fp.dinlen();const P=fp.parcalar;if(!P)return;P.kok.position.set(D.x,D.y,D.z),P.kok.rotation.y=D.don,P.ust.rotation.set(...D.govde),P.bas.rotation.set(...D.
bas);const c=Math.cos(-D.don),s=Math.sin(-D.don),dx=D.x*c+D.z*s,dz=-D.x*s+D.z*c,ayak=(a,k)=>[a[0]-dx,.1706+a[1]+.13*Math.sin(k)-D.y,a[2]-dz+.05*k];P.hareket={ad:"kisa",t,e:1,buk:0,elGovde:[D.elSol,D.elSag],
ayak:[ayak(D.ayakSol,D.topuk[0]),ayak(D.ayakSag,D.topuk[1])],ayakDon:[D.topuk[0]*.9,D.topuk[1]*.9],kutup:D.kutup??{Sol:[-.9,-.55,-.35],Sag:[.9,-.55,-.35]}},P.etek&&(P.etek.position.y=P.ust.position.y,
P.etek.rotation.x=Math.min(0,D.y*.8))}function kisaSahnesiKur(THREE){const tuval=document.createElement("canvas"),cizer=new THREE.WebGLRenderer({canvas:tuval,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,
powerPreference:"high-performance"});cizer.setClearColor(0,0),cizer.setPixelRatio(1),cizer.outputColorSpace=THREE.SRGBColorSpace,cizer.shadowMap.enabled=!0,cizer.shadowMap.type=THREE.PCFSoftShadowMap;
const sahne=new THREE.Scene,kamera=new THREE.PerspectiveCamera(24,9/16,.1,40),gok=new THREE.HemisphereLight("#FFF4E2","#8C7A6A",1.5),ana=new THREE.DirectionalLight("#FFF0D8",2.6),arka=new THREE.DirectionalLight(
"#FFFFFF",1.4);ana.position.set(-2.6,4.6,4.2),ana.castShadow=!0,ana.shadow.mapSize.set(1024,1024),ana.shadow.radius=5,ana.shadow.bias=-4e-4,ana.shadow.normalBias=.02,Object.assign(ana.shadow.camera,{left:-2.6,
right:2.6,top:2.6,bottom:-1.2,near:.5,far:14}),arka.position.set(2.2,3,-4),sahne.add(gok,ana,ana.target,arka);const yer=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.ShadowMaterial({opacity:.42}));
yer.rotation.x=-Math.PI/2,yer.receiveShadow=!0,sahne.add(yer);const lc=document.createElement("canvas");lc.width=lc.height=64;{const c=lc.getContext("2d"),g=c.createRadialGradient(32,32,2,32,32,31);g.
addColorStop(0,"rgba(0,0,0,0.6)"),g.addColorStop(.55,"rgba(0,0,0,0.24)"),g.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=g,c.fillRect(0,0,64,64)}const lekeDoku=new THREE.CanvasTexture(lc),kisiler=Array.
from({length:3},()=>{const fp=figurParcasi(THREE),leke=new THREE.Mesh(new THREE.PlaneGeometry(.62,.34),new THREE.MeshBasicMaterial({map:lekeDoku,transparent:!0,depthWrite:!1}));return fp.grup.visible=
!1,fp.grup.scale.setScalar(.6),leke.rotation.x=-Math.PI/2,leke.position.y=.004,leke.visible=!1,sahne.add(fp.grup,leke),{fp,leke,yer:[0,0]}});let G=0,Y=0,n=0;function boyut(g,y){g===G&&y===Y||(G=g,Y=y,
cizer.setSize(g,y,!1),kamera.aspect=g/y,kamera.updateProjectionMatrix())}function uzaklik(k=1){const z=5.3*k,gorunen=2*z*Math.tan(kamera.fov*Math.PI/360);kamera.position.set(0,.355*gorunen,z),kamera.lookAt(
0,.355*gorunen,0)}uzaklik();function kisiVer(l,yerler=[[0,0],[-.78,-.55],[.78,-.55]]){n=Math.min(l.length,3),kisiler.forEach((k,i)=>{if(k.fp.grup.visible=k.leke.visible=i<n,i>=n)return;const f=l[i];k.
yer=yerler[i]??[0,0],k.fp.kur({anahtar:f.character_id??"",ad:f.name??"?",gorunus:f.look??null,ulke:f.country_id??null,rutbe:{sira:0,sayi:12},ek:null}),k.fp.grup.position.set(k.yer[0],0,k.yer[1])})}function isikVer({
ana:a="#FFF0D8",guc=2.6,gok:g="#FFF4E2",yerden="#8C7A6A",gokGuc=1.5,arka:r="#FFFFFF",arkaGuc=1.4,golge=.42}={}){ana.color.set(a),ana.intensity=guc,gok.color.set(g),gok.groundColor.set(yerden),gok.intensity=
gokGuc,arka.color.set(r),arka.intensity=arkaGuc,yer.material.opacity=golge}function ciz(duruslar,t,kadraj={x:.5,y:.5,b:1}){for(let i=0;i<n;i++){const k=kisiler[i],D=duruslar[i]??duruslar[0];kisaPozla(
k.fp,D,t+i*1e-4),k.leke.position.set(k.yer[0]+D.x*.6,.004,k.yer[1]+D.z*.6),k.leke.material.opacity=Math.max(.15,1-Math.max(0,D.y)*2.4)}const w=G/kadraj.b,h=Y/kadraj.b;return kadraj.b===1&&kadraj.x===.5&&
kadraj.y===.5?kamera.clearViewOffset():kamera.setViewOffset(G,Y,kadraj.x*G-w/2,kadraj.y*Y-h/2,w,h),cizer.render(sahne,kamera),tuval}async function hazir(sn=10){const bekle=async(f,s)=>{const t0=performance.
now();for(;!f()&&performance.now()-t0<s*1e3;)await new Promise(r=>setTimeout(r,40));return f()},l=kisiler.slice(0,n).map(k=>k.fp);await bekle(()=>l.every(f=>f.karakter&&f.karakter!=="bekliyor"),sn);for(let i=0;i<
14;i++)cizer.render(sahne,kamera);return await bekle(()=>l.every(f=>f.karakter!=="uzak"||(f.kr?.px??0)<KARAKTER_YAKIN_PX),sn/2),l.every(f=>f.karakter&&f.karakter!=="bekliyor")}return{tuval,boyut,kisiVer,
isikVer,uzaklik,ciz,hazir,get kisiler(){return kisiler.slice(0,n).map(k=>k.fp)},birak(){for(const k of kisiler)k.fp.kr?.birak?.();lekeDoku.dispose(),cizer.dispose(),cizer.forceContextLoss?.()}}}Parcalar.
tamam("uc_94s_kisa3b","2026-12-25-9afaa370-749d3371");
