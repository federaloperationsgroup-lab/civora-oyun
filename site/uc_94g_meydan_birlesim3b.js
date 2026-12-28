// Civora istemcisi 2026-12-28-0f84fa32-440ec03b (uc_94g_meydan_birlesim3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanBirlesimKur(THREE,kaynak,kalite=()=>"orta",bolge=null){const cizim=new THREE.Scene;cizim.matrixWorldAutoUpdate=!1;for(const k of["environment","background","fog"])Object.defineProperty(
cizim,k,{get:()=>kaynak[k],set:x=>{kaynak[k]=x},configurable:!0});const gorus=new THREE.Frustum,pv=new THREE.Matrix4,kure=new THREE.Sphere,yerel=new THREE.Matrix4,dunya=new THREE.Matrix4,normal=new THREE.
Matrix3,renk=new THREE.Color,sinir=new WeakMap,grup=new Map,ortak=new Map,tekler=new Map,levhalar=new Set,atlas=meydanTabelaAtlasi(THREE),modeller=meydanModelAtlasi(THREE),bakis=new THREE.Vector3;let piksel=0,
giysiOlc=!1,golge=null,kare=0;function sade(o,m){return o.isMesh&&!Array.isArray(m)&&!o.isSkinnedMesh&&!o.morphTargetInfluences&&!o.userData.ayriCizim&&!m.userData.meydanBahce&&(m.isMeshBasicMaterial||
m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial)&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.wireframe&&m.depthFunc===THREE.LessEqualDepth&&!m.stencilWrite&&!m.alphaHash&&!m.
normalMap&&!m.bumpMap&&!m.alphaMap&&!m.aoMap&&!m.envMap&&!m.lightMap&&!m.roughnessMap&&!m.metalnessMap&&!m.emissiveMap&&!m.displacementMap&&!m.polygonOffset&&!m.alphaTest&&!m.flatShading&&m.depthTest&&
m.colorWrite&&m.blending===THREE.NormalBlending&&!o.customDepthMaterial}function gorunur(geo,matris,golgeVerir,hazirKure=null){const s=geo.attributes.position.version;return!hazirKure&&(!geo.boundingSphere||
sinir.get(geo)!==s)&&(geo.computeBoundingSphere(),sinir.set(geo,s)),kure.copy(hazirKure??geo.boundingSphere).applyMatrix4(matris),gorus.intersectsSphere(kure)||!!(golgeVerir&&golge?.intersectsSphere(kure))}
function tabela(o){const m=o.material,t=m?.map;return t?.isCanvasTexture&&t.image.width<=320&&t.image.height<=160&&t.wrapS===THREE.ClampToEdgeWrapping&&t.wrapT===THREE.ClampToEdgeWrapping&&t.flipY&&t.
colorSpace===THREE.SRGBColorSpace&&t.repeat.x===1&&t.repeat.y===1&&t.offset.x===0&&t.offset.y===0&&!t.rotation&&!m.transparent&&!o.isInstancedMesh&&o.geometry instanceof THREE.PlaneGeometry&&sade(o,m)}
function malzeme(m,dokulu){const side=!m.transparent&&m.side===THREE.DoubleSide?THREE.FrontSide:m.side,no=side+4*(+!!m.isMeshStandardMaterial+2*(+m.transparent+2*(+m.toneMapped+2*(+m.fog+2*(+m.depthWrite+
2*+dokulu)))));let tur=ortak.get(no);if(tur)return tur;const ayar={vertexColors:!0,side,fog:m.fog,transparent:m.transparent,depthWrite:m.depthWrite,toneMapped:m.toneMapped,map:dokulu?atlas.doku:null};
return m.isMeshStandardMaterial?(tur=new THREE.MeshStandardMaterial(ayar),tur.envMapIntensity=.38,tur.onBeforeCompile=sh=>{bolge&&bilgisayar()&&meydanGolgeKaris(THREE,sh);const degisken=`varying vec2 \
vKil; varying vec3 vParilti;
`;sh.vertexShader=degisken+`attribute vec2 kil; attribute vec3 parilti;
`+sh.vertexShader.replace(/#include <color_vertex>/,`$&
vKil = kil; vParilti = parilti;`),sh.fragmentShader=degisken+sh.fragmentShader.replace(/#include <roughnessmap_fragment>/,"float roughnessFactor = vKil.x;").replace(/#include <metalnessmap_fragment>/,
"float metalnessFactor = vKil.y;").replace(/#include <emissivemap_fragment>/,"totalEmissiveRadiance = vParilti;")}):(tur=new THREE.MeshBasicMaterial(ayar),tur.transparent&&side===THREE.DoubleSide&&(tur.
forceSinglePass=!0)),ortak.set(no,tur),tur}function havuzKur(m,o){const ag=new THREE.Mesh(new THREE.BufferGeometry,m);return ag.castShadow=o.castShadow,ag.receiveShadow=o.receiveShadow,ag.frustumCulled=
!1,ag.renderOrder=o.renderOrder,ag.layers.mask=o.layers.mask,ag.matrixAutoUpdate=!1,cizim.add(ag),{ag,dugum:[],sekil:[],arka:[],kayit:[],n:0,nv:0,ni:0,kapasite:0,dizin:0}}function buyut(p){p.kapasite=
Math.max(p.kapasite,THREE.MathUtils.ceilPowerOfTwo(p.nv)),p.dizin=Math.max(p.dizin,THREE.MathUtils.ceilPowerOfTwo(p.ni));const g=new THREE.BufferGeometry,m=p.ag.material;function alan(ad,n){g.setAttribute(
ad,new THREE.BufferAttribute(new Float32Array(n*p.kapasite),n).setUsage(THREE.DynamicDrawUsage))}alan("position",3),alan("color",m.transparent?4:3),m.map&&alan("uv",2),m.isMeshStandardMaterial&&(alan(
"normal",3),alan("kil",2),alan("parilti",3));const Dizin=p.kapasite>=65536?Uint32Array:Uint16Array;g.setIndex(new THREE.BufferAttribute(new Dizin(p.dizin),1).setUsage(THREE.DynamicDrawUsage)),p.ag.geometry.
dispose(),p.ag.geometry=g,p.kayit.length=0}function guncel(a,bas,adet){const r=a.updateRanges[0],x=bas*a.itemSize,y=(bas+adet)*a.itemSize;if(!r)a.addUpdateRange(x,y-x);else{const bit=Math.max(y,r.start+
r.count);r.start=Math.min(x,r.start),r.count=bit-r.start}a.needsUpdate=!0}function parcayiYaz(p,i,v,j){const o=p.dugum[i],g=p.sekil[i],m=o.material,arka=p.arka[i],a=g.attributes,hedef=p.ag.geometry,b=hedef.
attributes,s=p.kayit[i]??={matris:new THREE.Matrix4,renk:new THREE.Color,isik:new THREE.Color},eski=s.id===g.id&&s.v===v&&s.j===j&&s.arka===arka,n=a.position.count,mat=o.matrixWorld,oynadi=!eski||!mat.
equals(s.matris),ters=oynadi?mat.determinant()<0!==arka:s.ters;if(!eski||s.ters!==ters||s.dizin!==g.index?.version){const d=hedef.index.array,k=g.index,adet=k?k.count:n;for(let h=0;h<adet;h+=3)if(d[j+
h]=v+(k?k.getX(h):h),d[j+h+1]=v+(k?k.getX(h+1):h+1),d[j+h+2]=v+(k?k.getX(h+2):h+2),ters){const ilk=d[j+h];d[j+h]=d[j+h+2],d[j+h+2]=ilk}guncel(hedef.index,j,adet),s.ters=ters,s.dizin=k?.version}if(oynadi||
s.konum!==a.position.version||s.normal!==a.normal?.version){const pos=a.position,nor=a.normal,e=mat.elements,r=normal.getNormalMatrix(mat).elements;for(let h=0;h<n;h++){const x=pos.getX(h),y=pos.getY(
h),z=pos.getZ(h);if(b.position.setXYZ(h+v,e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]),b.normal){const yon=arka?-1:1,nx=yon*nor.getX(h),ny=yon*nor.getY(h),nz=yon*
nor.getZ(h);b.normal.setXYZ(h+v,r[0]*nx+r[3]*ny+r[6]*nz,r[1]*nx+r[4]*ny+r[7]*nz,r[2]*nx+r[5]*ny+r[8]*nz)}}guncel(b.position,v,n),b.normal&&guncel(b.normal,v,n),s.matris.copy(mat),s.konum=pos.version,s.
normal=nor?.version}const c=m.color,vc=m.vertexColors?a.color:null;if(!eski||!s.renk.equals(c)||s.alfa!==m.opacity||s.boya!==vc?.version){for(let h=0;h<n;h++)vc?b.color.setXYZ(v+h,vc.getX(h)*c.r,vc.getY(
h)*c.g,vc.getZ(h)*c.b):b.color.setXYZ(v+h,c.r,c.g,c.b),m.transparent&&b.color.setW(v+h,m.opacity*(vc?.itemSize===4?vc.getW(h):1));guncel(b.color,v,n),s.renk.copy(c),s.alfa=m.opacity,s.boya=vc?.version}
if(b.kil&&(!eski||s.puruz!==m.roughness||s.metal!==m.metalness||s.guc!==m.emissiveIntensity||!s.isik.equals(m.emissive))){const l=m.emissive,f=m.emissiveIntensity;for(let h=0;h<n;h++)b.kil.setXY(v+h,m.
roughness,m.metalness),b.parilti.setXYZ(v+h,l.r*f,l.g*f,l.b*f);guncel(b.kil,v,n),guncel(b.parilti,v,n),s.puruz=m.roughness,s.metal=m.metalness,s.guc=f,s.isik.copy(l)}if(b.uv){const yer=atlas.yer.get(m.
map);if(!eski||s.yer!==yer||s.uv!==a.uv.version){for(let h=0;h<n;h++)b.uv.setXY(v+h,yer.x+yer.w*a.uv.getX(h),yer.y+yer.h*a.uv.getY(h));guncel(b.uv,v,n),s.yer=yer,s.uv=a.uv.version}}s.id=g.id,s.v=v,s.j=
j,s.arka=arka}function havuzuCiz(p){if(p.ag.visible=p.n>0,p.dugum.length=p.sekil.length=p.arka.length=p.n,!p.n)return;p.kayit.length>p.n&&(p.kayit.length=p.n),(p.nv>p.kapasite||p.ni>p.dizin)&&buyut(p);
let v=0,j=0;for(let i=0;i<p.n;i++){const g=p.sekil[i];parcayiYaz(p,i,v,j),v+=g.attributes.position.count,j+=g.index?.count??g.attributes.position.count}p.ag.geometry.setDrawRange(0,j),p.n=p.nv=p.ni=0}
function ornekleriYaz(o,ag,m){const g=o.geometry;let n=0,cap=0;for(let i=0;i<o.count;i++)o.getMatrixAt(i,yerel),dunya.multiplyMatrices(o.matrixWorld,yerel),gorunur(g,dunya,o.castShadow)&&(o.userData.cepheAg&&
gorunenCap()<7.5||(o.userData.modelParca&&(cap=Math.max(cap,gorunenCap())),ag.setMatrixAt(n,dunya),(ag.instanceColor||o.instanceColor||m.isMeshStandardMaterial)&&(o.instanceColor?o.getColorAt(i,renk):
renk.setRGB(1,1,1),ag.material!==m&&renk.multiply(m.color),ag.setColorAt(n,renk)),n++));return ag.count=n,ag.visible=n>0,n&&(guncel(ag.instanceMatrix,0,n),ag.instanceColor&&guncel(ag.instanceColor,0,n)),
cap}function gorunenCap(){return piksel*kure.radius/Math.max(.01,kure.center.distanceTo(bakis))}const ornekMaddesi=new Map;function ornekMat(o,m){if(!sade(o,m)||m.map||m.transparent||!m.fog||!m.toneMapped||
!m.isMeshStandardMaterial||m.emissive.r||m.emissive.g||m.emissive.b||m.vertexColors||m.metalness)return m;const r=m.roughness>.66?.82:m.roughness<.42?.32:.55,id=m.side*10+r;return ornekMaddesi.has(id)||
ornekMaddesi.set(id,new THREE.MeshStandardMaterial({side:m.side,roughness:r,envMapIntensity:.38})),ornekMaddesi.get(id)}function tek(o){let a=tekler.get(o);const g=o.geometry,m=o.material;if(!a){let ag2;
o.isLight?(ag2=o.clone(!1),ag2.color=o.color,o.groundColor&&(ag2.groundColor=o.groundColor),o.target&&(ag2.target=o.target),o.shadow&&(ag2.shadow=o.shadow),Object.defineProperty(ag2,"intensity",{get:()=>o.
intensity,set:v=>{o.intensity=v}})):o.isInstancedMesh?(ag2=new THREE.InstancedMesh(g,m,o.instanceMatrix.count),ag2.instanceMatrix.setUsage(THREE.DynamicDrawUsage),(o.instanceColor||m.isMeshStandardMaterial)&&
ag2.setColorAt(0,renk.setRGB(1,1,1))):o.isSkinnedMesh?ag2=o.clone(!1):o.isMesh?ag2=new THREE.Mesh(g,m):o.isSprite?ag2=new THREE.Sprite(m):o.isPoints?ag2=new THREE.Points(g,m):o.isLineSegments?ag2=new THREE.
LineSegments(g,m):ag2=new THREE.Line(g,m),ag2.matrixAutoUpdate=!1,ag2.matrixWorldAutoUpdate=!1,ag2.frustumCulled=!!o.isSprite&&o.frustumCulled,ag2.userData=o.userData,ag2.name=o.name,cizim.add(ag2),a=
{ag:ag2,son:kare},tekler.set(o,a)}a.son=kare;const ag=a.ag;if(ag.visible=!0,ag.castShadow=o.castShadow,ag.receiveShadow=o.receiveShadow,ag.renderOrder=o.renderOrder,ag.layers.mask=o.layers.mask,o.isInstancedMesh||
(ag.matrix.copy(o.matrixWorld),ag.matrixWorld.copy(o.matrixWorld)),o.isSkinnedMesh&&(ag.bindMatrix.copy(o.bindMatrix),ag.bindMatrixInverse.copy(o.bindMatrixInverse)),o.isLight){o.isPointLight&&(ag.distance=
o.distance,ag.decay=o.decay);return}ag.geometry=g,ag.material=m,o.userData.karakter==="giysi"&&(ag.onBeforeRender=giysiOlc?o.onBeforeRender:THREE.Object3D.prototype.onBeforeRender),ag.customDepthMaterial=
o.customDepthMaterial,ag.customDistanceMaterial=o.customDistanceMaterial,o.morphTargetInfluences&&(ag.morphTargetInfluences=o.morphTargetInfluences);let cap=0;o.isInstancedMesh?(ag.material=ornekMat(o,
m),cap=ornekleriYaz(o,ag,m)):o.isSprite&&ag.center.copy(o.center),ag.visible&&m.map&&!m.map.flipY&&m.fog&&sade(o,m)&&(o.isInstancedMesh||(g.boundingSphere||g.computeBoundingSphere(),kure.copy(g.boundingSphere).
applyMatrix4(o.matrixWorld),cap=gorunenCap()),cap&&modeller.yaz(ag,cap))}const figurler=new WeakMap;function figurSekli(g,cap){const kureMi=g instanceof THREE.SphereGeometry;if(!kureMi&&!(g instanceof
THREE.CapsuleGeometry)||g.attributes.position.version)return g;const f=g.parameters,tam=kureMi?f.widthSegments:f.radialSegments,en=kureMi?cap:cap*(2*f.radius)/(f.length+2*f.radius),dilim=en<12?8:en<28?
12:en<60?20:tam;if(dilim>=tam)return g;let liste=figurler.get(g);if(liste||(liste=new Map,figurler.set(g,liste)),!liste.has(dilim)){const h=Math.ceil((kureMi?f.heightSegments:f.capSegments)*dilim/tam);
liste.set(dilim,kureMi?new THREE.SphereGeometry(f.radius,dilim,h,f.phiStart,f.phiLength,f.thetaStart,f.thetaLength):new THREE.CapsuleGeometry(f.radius,f.length,h,dilim))}return liste.get(dilim)}function ekle(o){
if(o.isLight){tek(o);return}const g=o.geometry,m=o.material;if(!g||!m||m.visible===!1||o.count===0||o.isSprite&&m.transparent&&!m.depthWrite&&m.opacity<=0)return;if(o.isInstancedMesh||o.isSprite){tek(
o);return}if(o.frustumCulled&&!gorunur(g,o.matrixWorld,o.castShadow,o.isSkinnedMesh?o.boundingSphere:null)||o.frustumCulled&&!o.isSkinnedMesh&&!m.transparent&&gorunenCap()<3.5)return;if(!sade(o,m)||m.
map&&!atlas.yer.has(m.map)||m.transparent&&!m.isMeshBasicMaterial||g.drawRange.start||g.drawRange.count!==1/0||m.isMeshStandardMaterial&&!g.attributes.normal||!m.fog){tek(o);return}const tur=malzeme(m,
!!m.map),kim=`${tur.id}:${o.renderOrder}:${o.layers.mask}:${2*+o.castShadow+ +o.receiveShadow}`;let p=grup.get(kim);p||(p=havuzKur(tur,o),grup.set(kim,p));const geo=o.userData.figur&&o.frustumCulled&&
!m.map&&!m.vertexColors?figurSekli(g,gorunenCap()):g,adet=tur.side===m.side?1:2;for(let i=0;i<adet;i++)p.dugum[p.n]=o,p.sekil[p.n]=geo,p.arka[p.n++]=i===1;p.nv+=geo.attributes.position.count*adet,p.ni+=
(geo.index?.count??geo.attributes.position.count)*adet}function hazirla(kamera,golgeli){kare++,giysiOlc=typeof bilgisayar=="function"&&bilgisayar(),kaynak.updateMatrixWorld(),kamera.updateMatrixWorld(),
bakis.setFromMatrixPosition(kamera.matrixWorld),piksel=kamera.projectionMatrix.elements[5]*(kalite()==="yuksek"?640:390),gorus.setFromProjectionMatrix(pv.multiplyMatrices(kamera.projectionMatrix,kamera.
matrixWorldInverse)),golge=null,levhalar.clear(),kaynak.traverseVisible(o=>{golgeli&&o.isDirectionalLight&&o.castShadow&&(o.shadow.updateMatrices(o),golge??=o.shadow.getFrustum()),tabela(o)&&levhalar.
add(o.material.map)}),atlas.yaz(levhalar),kaynak.traverseVisible(ekle);for(const p of grup.values())havuzuCiz(p);for(const[o,a]of tekler){if(a.son===kare)continue;a.ag.visible=!1;let k=o;for(;k&&k!==kaynak;)
k=k.parent;k||(cizim.remove(a.ag),a.ag.isInstancedMesh&&a.ag.dispose(),tekler.delete(o))}modeller.birak(tekler)}return cizim.hazirla=hazirla,cizim.programlariBirak=()=>{for(const m of ortak.values())m.
dispose();for(const m of ornekMaddesi.values())m.dispose()},cizim.onBeforeRender=(renderer,s,kamera)=>{hazirla(kamera,renderer.shadowMap.enabled),bolge?.yenile(renderer,cizim)},cizim}function meydanTabelaAtlasi(THREE){
const yer=new Map,onceki=new Set,boy=1024,bos=4;let ctx,doku;function yaz(liste){if(!liste.size){yer.clear(),onceki.clear();return}if(!ctx){const c=document.createElement("canvas");c.width=c.height=boy,
ctx=c.getContext("2d"),doku=new THREE.CanvasTexture(c),doku.colorSpace=THREE.SRGBColorSpace,doku.anisotropy=4}let yeni=liste.size!==onceki.size;if(!yeni){for(const t of liste)if(!onceki.has(t)){yeni=!0;
break}}if(yeni){yer.clear(),onceki.clear();for(const t of liste)onceki.add(t);let x=0,y=0,satir=0;for(const t of[...liste].sort((a,b)=>b.image.height-a.image.height)){const w=t.image.width,h=t.image.height;
x+w+2*bos>boy&&(x=0,y+=satir,satir=0),!(y+h+2*bos>boy)&&(yer.set(t,{sol:x+bos,ust:y+bos,x:(x+bos)/boy,y:1-(y+h+bos)/boy,w:w/boy,h:h/boy}),x+=w+2*bos,satir=Math.max(satir,h+2*bos))}}let degisti=!1;for(const[
t,k]of yer){if(k.surum===t.version)continue;k.surum=t.version;const c=t.image,w=c.width,h=c.height,x=k.sol,y=k.ust;ctx.clearRect(x-bos,y-bos,w+2*bos,h+2*bos),ctx.drawImage(c,x,y),ctx.drawImage(c,0,0,w,
1,x,y-bos,w,bos),ctx.drawImage(c,0,h-1,w,1,x,y+h,w,bos),ctx.drawImage(c,0,0,1,h,x-bos,y,bos,h),ctx.drawImage(c,w-1,0,1,h,x+w,y,bos,h),degisti=!0}degisti&&(doku.needsUpdate=!0)}return{yer,yaz,get doku(){
return doku}}}function meydanSehirModelleri(kalite,modeller){const etkin=()=>kalite()==="dusuk"?null:modeller();return{al(k,bitince){return etkin()?.al(k,bitince)??null},hazir(k){return etkin()?.hazir(
k)??null},var(k){return etkin()?.vardir(k)??!1}}}function meydanModelAtlasi(THREE){const sayfalar=new Map,kayit=new Map;function yuva(t){const n=t.image.width;if(n!==256&&n!==512||t.image.height!==n)return null;
let s=sayfalar.get(n);if(!s){const c2=document.createElement("canvas");c2.width=c2.height=n*4;const doku=new THREE.CanvasTexture(c2);doku.flipY=!1,doku.colorSpace=THREE.SRGBColorSpace,doku.anisotropy=
4,s={m:new THREE.MeshStandardMaterial({side:THREE.DoubleSide,map:doku,roughness:.85,envMapIntensity:.38}),ctx:c2.getContext("2d"),dolu:new Set},sayfalar.set(n,s)}if(s.dolu.size===16)return null;let i=0;
for(;s.dolu.has(i);)i++;s.dolu.add(i);const x=i%4*n,y=Math.floor(i/4)*n,c=s.ctx,a=t.image;return c.drawImage(a,x+4,y+4,n-8,n-8),c.drawImage(a,0,0,n,1,x,y,n,4),c.drawImage(a,0,n-1,n,1,x,y+n-4,n,4),c.drawImage(
a,0,0,1,n,x,y+4,4,n-8),c.drawImage(a,n-1,0,1,n,x+n-4,y+4,4,n-8),s.m.map.needsUpdate=!0,{s,i,x:(x+4)/(4*n),y:(y+4)/(4*n),pay:(n-8)/(4*n)}}function yaz(ag,cap){const g=ag.geometry,m=ag.material,t=m.map;
if(!m.isMeshStandardMaterial||m.side!==THREE.DoubleSide||m.transparent||m.vertexColors||m.metalness||m.roughness!==.85||m.emissive.r||m.emissive.g||m.emissive.b||m.color.r!==1||m.color.g!==1||m.color.
b!==1||!g.index||!g.attributes.uv?.normalized||t.colorSpace!==THREE.SRGBColorSpace||t.offset.x||t.offset.y||t.repeat.x!==1||t.repeat.y!==1||t.rotation)return;kayit.has(g)||kayit.set(g,{m,yer:yuva(t),kat:new Map});
const k=kayit.get(g);if(k.m!==m)return;const n=ag.userData.kume??(cap<39?24:cap<73?40:cap<110?64:0);if(!(!n&&!k.yer)){if(!k.kat.has(n)){const geo=g.clone();if(n&&meydanUzakModel(geo,n),k.yer){const uv=geo.
attributes.uv,a=k.yer;for(let i=0;i<uv.count;i++)uv.setXY(i,a.x+a.pay*uv.getX(i),a.y+a.pay*uv.getY(i))}k.kat.set(n,geo)}ag.geometry=k.kat.get(n),k.yer&&(ag.material=k.yer.s.m)}}const kullanim=new Set;
function birak(tekler){kullanim.clear();for(const{ag}of tekler.values())kullanim.add(ag.geometry);for(const[g,k]of kayit){for(const[n,geo]of k.kat)kullanim.has(geo)||(geo.dispose(),k.kat.delete(n));k.
kat.size||(k.yer&&k.yer.s.dolu.delete(k.yer.i),kayit.delete(g))}for(const[n,s]of sayfalar)s.dolu.size||(s.m.map.dispose(),s.m.dispose(),sayfalar.delete(n))}return{yaz,birak}}function meydanUzakModel(g,n){
const p=g.attributes.position,d=g.index.array,kutu=new Map,carpan=n/(2*g.boundingSphere.radius),hucre=new Array(p.count);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),no=(Math.round(
x*carpan)*128+Math.round(y*carpan))*128+Math.round(z*carpan);let h=kutu.get(no);h||(h={x:0,y:0,z:0,n:0},kutu.set(no,h)),h.x+=x,h.y+=y,h.z+=z,h.n++,hucre[i]=h}let j=0;for(let i=0;i<d.length;i+=3){const a=hucre[d[i]],
b=hucre[d[i+1]],c=hucre[d[i+2]];a===b||b===c||c===a||(d[j++]=d[i],d[j++]=d[i+1],d[j++]=d[i+2])}for(let i=0;i<p.count;i++){const h=hucre[i];h.n>1&&p.setXYZ(i,h.x/h.n,h.y/h.n,h.z/h.n)}g.setDrawRange(0,j)}
Parcalar.tamam("uc_94g_meydan_birlesim3b","2026-12-28-0f84fa32-440ec03b");
