// Civora istemcisi 2026-12-24-6b7a6306-a55432e1 (uc_94c_anitkabir3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const COL_PIRAMITLERI=[{ad:"buyuk",x:-640,z:-110,taban:236,boy:162,altin:.11},{ad:"basamakli",x:-500,z:250,taban:168,boy:92,basamak:6},{ad:"ak",x:-455,z:-390,taban:104,boy:82,ak:!0}],COL_DIKILITAS={x:30,
z:[-88,-32],taban:4.4,boy:38},COL_PLATO={x:-470,z:-60,rx:600,rz:620,boy:1.6};function piramitlerKur(THREE){const grup=new THREE.Group,malzemeler=[],M=o=>{const m=new THREE.MeshStandardMaterial({roughness:1,
...o});return m.userData.berrak=.55,malzemeler.push(m),m},N=256,tuval=document.createElement("canvas");tuval.width=tuval.height=N;const c=tuval.getContext("2d");let t=20261224;const r=()=>(t=t*1664525+
1013904223>>>0,t/4294967296);c.fillStyle="#CDB488",c.fillRect(0,0,N,N);const SIRA=N/24;for(let i=0;i<24;i++){let x=-r()*20;for(;x<N;){const en=7+r()*16,k=.78+r()*.34;c.fillStyle=`rgb(${Math.round(205*
k)}, ${Math.round(180*k)}, ${Math.round(136*k)})`,c.fillRect(x,i*SIRA,en-.8,SIRA-.9),x+=en}}for(let i=0;i<26;i++){const x=r()*N,y=r()*N,R=14+r()*40,g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(
0,`rgba(104, 80, 50, ${.1+r()*.16})`),g.addColorStop(1,"rgba(104, 80, 50, 0)"),c.fillStyle=g,c.fillRect(x-R,y-R,R*2,R*2)}const doku=new THREE.CanvasTexture(tuval);doku.colorSpace=THREE.SRGBColorSpace,
doku.wrapS=doku.wrapT=THREE.RepeatWrapping,doku.anisotropy=4;const tas=M({map:doku,color:"#FFE3B0"}),ak=M({color:"#F4EAD2",roughness:.78}),kum=M({color:"#DDBF86"}),pembe=M({color:"#D98C62",roughness:.7}),
altin=M({color:"#FFC62E",roughness:.4,metalness:.1});for(const m of[pembe,altin])m.userData.berrak=.25;function kesik(alt,ust,boy){const A=alt/2,U=ust/2,k=[[-1,1],[1,1],[1,-1],[-1,-1]],p=[],uv=[],egik=Math.
hypot(boy,A-U);for(let i=0;i<4;i++){const a=k[i],b=k[(i+1)%4],u0=i*.37,u1=u0+alt/120,c0=u0+(A-U)/120,c1=c0+ust/120,v=egik/120;p.push(a[0]*A,0,a[1]*A,b[0]*A,0,b[1]*A,b[0]*U,boy,b[1]*U),uv.push(u0,0,u1,
0,c1,v),ust&&(p.push(a[0]*A,0,a[1]*A,b[0]*U,boy,b[1]*U,a[0]*U,boy,a[1]*U),uv.push(u0,0,c1,v,c0,v))}if(ust)for(const[x,y,z]of[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,1],[1,1,-1],[-1,1,-1]])p.push(x*U,boy,z*U),
uv.push(x*U/120,z*U/120);const g=new THREE.BufferGeometry;return g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)),g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)),g.computeVertexNormals(),
g}const koy=(geo,mat,ad,x,y,z)=>{const m=new THREE.Mesh(geo,mat);return ad&&(m.name=ad),m.position.set(x,y,z),grup.add(m),m},P=COL_PLATO,yer=P.boy-.25;koy(new THREE.CylinderGeometry(.95,1,P.boy,64,1).
scale(P.rx,1,P.rz),kum,"",P.x,P.boy/2-.25,P.z);for(const x of COL_PIRAMITLERI){if(x.basamak){const h=x.boy/x.basamak,dar=x.taban/(x.basamak+.6);for(let i=0;i<x.basamak;i++)koy(kesik(x.taban-i*dar,x.taban-
i*dar-h*.34,h),tas,i?"":`piramit_${x.ad}`,x.x,yer+i*h,x.z);continue}if(koy(kesik(x.taban,0,x.boy),x.ak?ak:tas,`piramit_${x.ad}`,x.x,yer,x.z),x.altin){const h=x.boy*x.altin;koy(kesik(x.taban*x.altin*1.12,
0,h*1.1),altin,`piramit_${x.ad}_tepe`,x.x,yer+x.boy-h,x.z)}}const D=COL_DIKILITAS;for(const z of D.z)koy(kesik(D.taban,D.taban*.7,D.boy*.92),pembe,"dikilitas",D.x,yer,z),koy(kesik(D.taban*.7,0,D.boy*.08),
altin,"",D.x,yer+D.boy*.92,z);return grup.userData.malzemeler=malzemeler,grup.userData.hedef=new THREE.Vector3(-540,84,-70),grup.userData.birak=()=>doku.dispose(),grup}const SUVEYS={yari:102.5,uc:950,
set:4,setAlt:40,setUst:16,hiz:3.9,menzil:760,batik:9,olcek:1.2,gemi:[0,.5]};function suveysGemi(ms,i){const M=SUVEYS.menzil,t=ms/1e3*SUVEYS.hiz/(2*M)+SUVEYS.gemi[i],z=(t%1+1)%1*2*M-M,k=Math.min(1,Math.
max(0,(Math.abs(z)-.62*M)/(.38*M)));return{z,uzak:k*k*(3-2*k)}}function suveysKur(THREE,modelAl,yenile){const grup=new THREE.Group,malzemeler=[],S=SUVEYS,dokular=[],ekle=(geo,mat,x=0,y=0,z=0)=>{const m=new THREE.
Mesh(geo,mat);return m.position.set(x,y,z),grup.add(m),m},M=(o,berrak=.6)=>{const m=new THREE.MeshStandardMaterial({roughness:1,...o});return m.userData.berrak=berrak,malzemeler.push(m),m},solgun=(()=>{
const c=document.createElement("canvas");c.width=4,c.height=256;const k=c.getContext("2d"),g=k.createLinearGradient(0,0,0,256);for(const[t,r]of[[0,"#000"],[.24,"#fff"],[.76,"#fff"],[1,"#000"]])g.addColorStop(
t,r);k.fillStyle=g,k.fillRect(0,0,4,256);const d=new THREE.CanvasTexture(c);return dokular.push(d),d})(),su=ekle(new THREE.PlaneGeometry(S.yari*2,S.uc*2).rotateX(-Math.PI/2),M({color:"#1F7FA6",roughness:.35,
transparent:!0,depthWrite:!1,alphaMap:solgun},.45),0,.3);su.name="suveys_su";const kesit=new THREE.Shape;kesit.moveTo(-S.setAlt/2,0),kesit.lineTo(-S.setUst/2,S.set),kesit.lineTo(S.setUst/2,S.set),kesit.
lineTo(S.setAlt/2,0);const setGeo=new THREE.ExtrudeGeometry(kesit,{depth:S.uc*2,bevelEnabled:!1,steps:1}).translate(0,0,-S.uc),kum=simgePusu(M({color:"#D9BC84"}),2.6);for(const yan of[-1,1])ekle(setGeo,
kum,yan*(S.yari+S.setAlt/2-2)).name="suveys_set";const tepe=new THREE.IcosahedronGeometry(1,3),tepeler=[[250,-420,150,15,190],[330,-90,190,22,230],[270,240,130,13,170],[360,520,210,19,220]],tepeMat=simgePusu(
M({color:"#D3B478"}),9);for(const[x,z,rx,ry,rz]of tepeler)ekle(tepe,tepeMat,x,0,z).scale.set(rx,ry,rz);const samandira=new THREE.InstancedMesh(new THREE.ConeGeometry(1.7,4.4,8).translate(0,2.2,0),M({color:"\
#FFFFFF",roughness:.6},.4),12),m4=new THREE.Matrix4,renk=new THREE.Color;for(let i=0;i<12;i++)samandira.setMatrixAt(i,m4.makeTranslation((i%2?1:-1)*74,.2,-500+Math.floor(i/2)*200)),samandira.setColorAt(
i,renk.set(i%2?"#2E9E57":"#D8402F"));grup.add(samandira);const palmiye=modelAl("agac_palmiye_cokuzak",yenile);if(palmiye){const q=new THREE.Quaternion,yukari=new THREE.Vector3(0,1,0),yer=new THREE.Vector3,
boy=new THREE.Vector3;palmiye.updateMatrixWorld(!0),palmiye.traverse(o=>{if(!o.isMesh)return;const mat=o.material.clone();mat.userData.berrak=.5,malzemeler.push(mat);const im=new THREE.InstancedMesh(o.
geometry,mat,30);for(let i=0;i<30;i++){const a=Math.sin(i*78.233)*43758.5453,r=a-Math.floor(a),k=.85+.45*r;m4.compose(yer.set(-(S.yari+S.setAlt/2-2)-3+6*r,0,-430+i*30+14*(r-.5)),q.setFromAxisAngle(yukari,
r*6.28),boy.set(k,k,k)).multiply(o.matrixWorld),im.setMatrixAt(i,m4)}im.position.y=S.set-.1,im.userData.modelParca=!0,grup.add(im)})}const gemiler=[],model=modelAl("eg_konteyner_gemisi",yenile),kopuk=suSolugu(
THREE);if(dokular.push(kopuk),model)for(let i=0;i<S.gemi.length;i++){const g=new THREE.Group,k=model.clone(!0),mats=[];k.traverse(o=>{o.isMesh&&(o.material=o.material.clone(),o.material.userData.berrak=
.5,o.userData.modelParca=!0,mats.push(o.material),malzemeler.push(o.material))}),k.scale.setScalar(S.olcek),k.rotation.y=Math.PI/2,k.position.y=-S.batik,g.add(k);const iz=new THREE.Mesh(new THREE.PlaneGeometry(
74,300).rotateX(-Math.PI/2),M({color:"#E6F3F6",transparent:!0,opacity:.5,depthWrite:!1,alphaMap:kopuk},.4));iz.position.set(0,.45,-38),g.add(iz),g.name=`suveys_gemi_${i}`,grup.add(g),gemiler.push({g,mats,
iz:iz.material})}let son=null;const kaybol=(x,uzak)=>{if(son){for(const m of x.mats){const o=son.oran(m),t=o+(1-o)*uzak;m.color.copy(m.userData.temel).multiplyScalar(1-t),m.emissive.copy(son.gok).multiplyScalar(
t*(1-.55*son.gece*(1-uzak)))}x.iz.opacity=.5*(1-uzak)}},guncelle=ms=>(gemiler.forEach((x,i)=>{const y=suveysGemi(ms,i);x.g.position.z=y.z,x.g.visible=y.uzak<.985,kaybol(x,y.uzak)}),gemiler.length>0);return grup.
userData={malzemeler,guncelle,pus:v=>{son=v,guncelle(Date.now())},hedef:()=>{const z=gemiler.length?gemiler.map(x=>x.g.position.z).sort((a,b)=>Math.abs(a)-Math.abs(b))[0]:0;return new THREE.Vector3(0,
26,z)},birak:()=>{for(const x of dokular)x.dispose()}},guncelle(Date.now()),grup}function suSolugu(THREE){const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d"),r=g.createRadialGradient(
32,32,4,32,32,32);return r.addColorStop(0,"#fff"),r.addColorStop(.45,"#cfcfcf"),r.addColorStop(1,"#000"),g.fillStyle=r,g.fillRect(0,0,64,64),new THREE.CanvasTexture(c)}function simgePusu(m,ust,anit=!1){
const u={pusUst:{value:ust},pusUzak:{value:0},anitIsik:{value:anit?1:0}};return m.fog=!0,m.userData.dipPus=!0,anit&&(m.userData.anit=u),m.onBeforeCompile=g=>{Object.assign(g.uniforms,u),g.vertexShader=
`varying float vPusY, vDik;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
    mat4 pusYer = modelMatrix * instanceMatrix;
  #else
    mat4 pusYer = modelMatrix;
  #endif
  vPusY = (pusYer * vec4(transformed, 1.0)).y;
  vDik = 1.0 - abs(normalize(mat3(pusYer) * objectNormal).y);`),g.fragmentShader=`uniform float pusUst, pusUzak, anitIsik;
varying float vPusY, vDik;
`+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance *= mix(vec3(1.0), diffuseColor.rgb * (0.16 + 0.84 * vDik) * (0.4 + 0.75 * exp(-0.07 * max(0.0, vPusY - 4.0))), anitIsik);`).replace("#include <fog_fragment>",`#ifdef USE_FOG
    gl_FragColor.rgb = mix(fogColor, gl_FragColor.rgb, max(smoothstep(0.0, pusUst, vPusY), 1.0 - smoothstep(fogNear, fogFar, vFogDepth)));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, pusUzak * smoothstep(40.0, 620.0, vFogDepth));
  #endif`)},m.customProgramCacheKey=()=>"simge_pus",m}function kayaSirtiKur(THREE,{en,boy,renk}){const grup=new THREE.Group,mat=new THREE.MeshStandardMaterial({color:renk,roughness:1,flatShading:!0});
grup.name="kaya_sirti";const oynat=(x,y,z)=>Math.sin(x*1.71+z*.93)*.5+Math.sin(y*1.13-x*.67)*.3+Math.sin(z*2.17+y*.41)*.2;for(const[x,z,w,h,d]of[[0,-.95,1.9,1.22,1.2],[-1.02,-.5,1.15,1.04,.95],[1.05,-.55,
1.25,.9,1.05],[-2.05,-.75,1.3,.72,1.2],[2.15,-.8,1.35,.6,1.25],[-3.15,-1,1.35,.42,1.3],[3.3,-1.05,1.4,.34,1.35]]){const g=new THREE.BoxGeometry(w*en,h*boy,d*en,7,9,5),k=g.attributes.position;for(let i=0;i<
k.count;i++){const yx=k.getX(i),yy=k.getY(i)+h*boy/2,yz=k.getZ(i),t=yy/(h*boy),dar=1-.3*t*t-.05*(Math.floor(t*6)%2),o=oynat(yx+x*en,yy,yz)*.055*en;k.setXYZ(i,x*en+yx*dar+o,yy+(t>.9?o*1.4:0),z*en+yz*dar+
o*.8)}const duz=g.toNonIndexed();g.dispose(),duz.computeVertexNormals(),grup.add(new THREE.Mesh(duz,mat))}return grup.userData.malzeme=mat,grup}function bolgeSimgeleriKur(THREE,liste,modelAl,yenile,deniz=null,anit=null){
const grup=new THREE.Group;grup.name="bolge_simgeleri";const tepeMat=new THREE.MeshStandardMaterial({color:"#9DAE7C",roughness:1}),kayaMat=new THREE.MeshStandardMaterial({color:"#B9AC93",roughness:1}),
kumMat=new THREE.MeshStandardMaterial({color:"#D8BE8C",roughness:1}),malzemeler=new Set([tepeMat,kayaMat,kumMat]),simgeler=[],yurunen=[];let anitG=null;for(const s of liste){const n=new THREE.Group;n.
position.set(s.x,0,s.z),n.rotation.y=s.yon??0;const olcek=s.olcek??1;if(s.tepe&&s.kod!=="anitkabir"){const[rx,rz]=s.tepeEn??[110,110],[ox,oz]=s.tepeOrta??[0,0];let mat=s.kaya?kayaMat:s.kum?kumMat:tepeMat;
s.pus&&malzemeler.add(mat=simgePusu(mat.clone(),Math.max(s.pus,s.tepe*3.2)));const kesit=Array.from({length:11},(_,i)=>{const t=i/10;return new THREE.Vector2(1.35-.63*(t*t*(3-2*t)),(t-.5)*s.tepe)}),tepe=new THREE.
Mesh(s.pus?new THREE.LatheGeometry([...kesit,new THREE.Vector2(0,s.tepe/2)],36):new THREE.CylinderGeometry(.72,1,s.tepe,36,1),mat);tepe.scale.set(rx*olcek,1,rz*olcek),tepe.position.set(ox*olcek,s.tepe/
2-.25,oz*olcek),n.add(tepe)}if(s.su){const suMat=new THREE.MeshStandardMaterial({color:"#1B6F9C",roughness:.6,transparent:!0,depthWrite:!1,alphaMap:suSolugu(THREE)});malzemeler.add(suMat);const su=new THREE.
Mesh(new THREE.PlaneGeometry(s.su*2,s.su*2).rotateX(-Math.PI/2),suMat);su.position.y=.06,n.add(su)}const ust=new THREE.Group;if(ust.position.y=s.tepe??0,ust.scale.setScalar(olcek),n.add(ust),s.kod==="\
anitkabir"){const a=anitG=anit??anitkabirKur(THREE,{modelAl,yenile});ust.add(a),yurunen.push(...a.userData.yurunen),n.userData.gece=a.userData.gece,n.userData.hedefYerel=a.userData.hedef,anit||(n.userData.
birak=a.userData.birak)}else if(s.kod==="piramitler"){const a=piramitlerKur(THREE);ust.add(a);for(const m of a.userData.malzemeler)malzemeler.add(s.pus?simgePusu(m,s.pus):m);n.userData.hedefYerel=a.userData.
hedef,n.userData.birak=a.userData.birak}else if(s.kod==="suveys"){const a=suveysKur(THREE,modelAl,yenile);ust.add(a);for(const m of a.userData.malzemeler)malzemeler.add(m);Object.assign(n.userData,{hedefYerel:a.
userData.hedef,birak:a.userData.birak,guncelle:a.userData.guncelle,pusBildir:a.userData.pus})}else{const model=modelAl(s.model,yenile);if(model){const kopya=model.clone(!0);if(kopya.traverse(o=>{o.isMesh&&
(o.castShadow=!1,o.receiveShadow=!1,o.material=o.material.clone(),s.pus&&(simgePusu(o.material,s.pus),o.material.userData.berrak=.5),o.userData.modelParca=!0,malzemeler.add(o.material))}),ust.add(kopya),
s.sirt){const k=kayaSirtiKur(THREE,s.sirt),m=k.userData.malzeme;malzemeler.add(s.pus?simgePusu(m,s.pus):m),m.userData.berrak=.5,ust.add(k)}}}n.traverse(o=>{o.userData.yurunur||(o.userData.git=`simge:${s.
id}`),o.castShadow=!!o.userData.golge,o.receiveShadow=!!(o.userData.golge||o.userData.golgeAl)}),grup.add(n),simgeler.push({id:s.id,nesne:n,veri:s})}if(deniz){const denizMat=new THREE.MeshStandardMaterial(
{color:"#3E7EA3",roughness:.35,metalness:.1}),su=new THREE.Mesh(new THREE.PlaneGeometry(3e3,1500).rotateX(-Math.PI/2),denizMat);su.position.set(0,-.02,deniz.z+750),grup.add(su),malzemeler.add(denizMat)}
for(const m of malzemeler)m.userData.dipPus||(m.fog=!1),m.userData.temel=m.color.clone();const pus=(gok,gece,kalin=0)=>{const oran=Math.min(.94,.34+.06*gece+.4*kalin);for(const m of malzemeler){const o=oran*
(m.userData.berrak??1);m.color.copy(m.userData.temel).multiplyScalar(1-o),m.emissive.copy(gok).multiplyScalar(o*(1-.55*gece)),m.emissiveIntensity=1}if(anitG)for(const m of anitG.userData.malzemeler)m.
userData.anit.pusUzak.value=Math.min(.97,.5+.08*gece+.45*kalin);for(const s of simgeler)s.nesne.userData.gece?.(gece),s.nesne.userData.pusBildir?.({gok:gok.clone(),gece,oran:m=>oran*(m.userData.berrak??
1)})},hedef=id=>{const s=simgeler.find(x=>x.id===id);if(!s)return null;const v=s.veri,olcek=v.olcek??1,y=s.nesne.userData.hedefYerel,p=y?(typeof y=="function"?y():y.clone()).multiplyScalar(olcek):new THREE.
Vector3(0,(v.boy??20)*(v.boy>200?.42:.6)*Math.min(olcek,1.4),0);return p.y+=v.tepe??0,p.applyAxisAngle(new THREE.Vector3(0,1,0),v.yon??0).add(new THREE.Vector3(v.x,0,v.z))},aci=(id,x,z,oran,enAz)=>{const v=simgeler.
find(y=>y.id===id)?.veri;if(!v?.boy)return enAz;const u=Math.max(1,Math.hypot(v.x-x,v.z-z)),D=180/Math.PI;return Math.min(52,Math.max(enAz,2*Math.atan(v.boy*.62/u)*D,2*Math.atan((v.en??0)*.58/u/Math.max(
.5,oran))*D))},birak=()=>{anit&&anit.removeFromParent(),grup.traverse(o=>{o.isMesh&&!o.userData.modelParca&&o.geometry?.dispose()});for(const m of malzemeler)m.alphaMap?.dispose(),m.dispose();grup.traverse(
o=>{o.isInstancedMesh&&o.dispose()});for(const s of simgeler)s.nesne.userData.birak?.()},hareketli=simgeler.filter(s=>s.nesne.userData.guncelle);return{grup,simgeler,yurunen,pus,hedef,aci,birak,guncelle:ms=>{
for(const s of hareketli)s.nesne.userData.guncelle(ms);return hareketli.length>0},yakinla:kamera=>!!anitG?.userData.guncelle(kamera),gezi:(id,k)=>id==="anitkabir"&&anitG?anitG.userData.gezi(k):null}}Parcalar.
tamam("uc_94c_anitkabir3b","2026-12-24-6b7a6306-a55432e1");
