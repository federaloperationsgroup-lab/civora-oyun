// Civora istemcisi 2026-12-28-0f84fa32-440ec03b (uc_94v_fare3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function fareParilti3b(THREE,sahne){const renk=new THREE.Color().setStyle("#FFD27A",THREE.LinearSRGBColorSpace),isik=new THREE.ShaderMaterial({uniforms:{renk:{value:renk},guc:{value:0}},vertexShader:`\
#include <common>
#include <skinning_pars_vertex>
varying vec3 vNor;
varying vec3 vBak;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  vNor = transformedNormal;
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vBak = -mvPosition.xyz;
}`,fragmentShader:`uniform vec3 renk;
uniform float guc;
varying vec3 vNor;
varying vec3 vBak;
void main() {
  float k = 1.0 - abs(dot(normalize(vNor), normalize(vBak)));
  gl_FragColor = vec4(renk * guc * (0.13 + 0.62 * k * k), 1.0);
}`,blending:THREE.AdditiveBlending,transparent:!0,depthWrite:!1,side:THREE.DoubleSide,toneMapped:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),kesikler=new WeakMap;function isikSec(m){
const d=m?.map&&(m.transparent||m.alphaTest>0)?m.map:null;if(!d)return isik;if(!kesikler.has(d)){const k=isik.clone();k.uniforms={...isik.uniforms,harita:{value:d}},k.vertexShader=isik.vertexShader.replace(
"void main() {",`varying vec2 vDoku;
void main() {
  vDoku = uv;`),k.fragmentShader=isik.fragmentShader.replace("void main() {",`uniform sampler2D harita;
varying vec2 vDoku;
void main() {
  if (texture2D(harita, vDoku).a < 0.4) discard;`),kesikler.set(d,k)}return kesikler.get(d)}const yerMat=new THREE.MeshBasicMaterial({color:"#FFD27A",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,
fog:!1,side:THREE.DoubleSide}),kok=new THREE.Group;kok.name="fare_parilti",kok.visible=!1,sahne.add(kok);const vurulmaz=()=>{},agEkle=m=>(m.castShadow=m.receiveShadow=!1,m.raycast=vurulmaz,m.renderOrder=
6,kok.add(m),m),halka=agEkle(new THREE.Mesh(new THREE.RingGeometry(.86,1,40).rotateX(-Math.PI/2),yerMat)),kenar=Array.from({length:4},()=>agEkle(new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.
PI/2),yerMat)));halka.visible=!1;for(const k of kenar)k.visible=!1;let ciftler=[],anahtar=null,acikMi=!1,guc=0,halkaYer=null;function halkaYaz(){const y=halkaYer?.()??null;halka.visible=!!y,y&&(halka.
position.set(y.x,(y.y??0)+.05,y.z),halka.scale.setScalar(y.r??.62))}function bosalt(){for(const[,k]of ciftler)kok.remove(k);ciftler=[],halkaYer=null,halka.visible=!1;for(const k of kenar)k.visible=!1}
function agTopla(o){if(!o.visible||ciftler.length>=60)return;const m=o.material;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(m)&&m?.visible!==!1&&!(m?.transparent&&m.opacity<.05)){let k;const i=isikSec(
m);o.isSkinnedMesh?(k=new THREE.SkinnedMesh(o.geometry,i),k.bindMode=o.bindMode,k.bind(o.skeleton,o.bindMatrix)):k=new THREE.Mesh(o.geometry,i),k.matrixAutoUpdate=!1,k.frustumCulled=!1,ciftler.push([o,
agEkle(k)])}for(const c of o.children)agTopla(c)}function ver(i){if(acikMi=!!i,!i)return;if(i.anahtar!==anahtar||!kok.visible){anahtar=i.anahtar,guc=kok.visible?Math.min(guc,.35):0,bosalt();for(const o of i.
nesneler??[])agTopla(o);kok.visible=!0}halkaYer=i.halka??null,halkaYaz();const c=i.cerceve,en=.14;kenar.forEach((k,n)=>{if(k.visible=!!c,!c)return;const yan=n%2===1,yon=n<2?1:-1,gx=c.gx/2+.22,gz=c.gz/
2+.22,s=Math.sin(c.yon),k2=Math.cos(c.yon),lx=yan?yon*gx:0,lz=yan?0:yon*gz;k.position.set(c.x+lx*k2+lz*s,.07,c.z-lx*s+lz*k2),k.rotation.y=c.yon,k.scale.set(yan?en:gx*2+en,1,yan?gz*2+en:en)})}function guncelle(dt,hareketsiz=!1){
if(!kok.visible)return!1;const hedef=acikMi?1:0,once=guc;if(guc=hareketsiz?hedef:hedef>guc?Math.min(1,guc+dt/.14):Math.max(0,guc-dt/.1),!acikMi&&guc<=0)return bosalt(),kok.visible=!1,anahtar=null,!0;if(isik.
uniforms.guc.value=guc,yerMat.opacity=.85*guc,halkaYer&&halkaYaz(),ciftler.length){let p=ciftler[0][0];for(;p&&p!==sahne;)p=p.parent;p||(bosalt(),anahtar=null)}for(const[o,k]of ciftler)k.matrix.copy(o.
matrixWorld),k.visible=o.visible;return guc!==once||ciftler.length>0||!!halkaYer}return{ver,guncelle,kok,get acik(){return acikMi},get sayi(){return ciftler.length},get anahtar(){return acikMi?anahtar:
null}}}function sahneFare3b(THREE,{tuval,kamera,sahne,bul,ad,kirlet}){const p=fareParilti3b(THREE,sahne),isin=new THREE.Raycaster,imlec=new THREE.Vector2;return{fare(cx,cy){const r=tuval.getBoundingClientRect();
imlec.set((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height)*2+1),isin.setFromCamera(imlec,kamera);const h=bul(isin),a=h?ad(h)??null:null;return p.ver(a?h:null),kirlet(),a?{...a,anahtar:h.anahtar}:null},fareBirak(){
p.ver(null),kirlet()},guncelle:(dt,hareketsiz)=>p.guncelle(dt,hareketsiz),get parilti(){return{anahtar:p.anahtar,ag:p.sayi}}}}function fareSahibi3b(vurus,l,sahne){for(let o=vurus?.object;o&&o!==sahne;o=
o.parent){const x=l.find(y=>y.nesne===o);if(x)return x}return null}function listeFare3b(THREE,tuval,modul){let kirli=!1;const f=sahneFare3b(THREE,{tuval,kamera:modul.kamera,sahne:modul.sahne,kirlet:()=>{
kirli=!0},ad:h=>h.yaz,bul:isin=>{const l=modul.tiklanir,t=fareSahibi3b(isin.intersectObjects(l.map(x=>x.nesne),!0)[0],l,modul.sahne),a=t?modul.fareAd?modul.fareAd(t):"":null;return a==null?null:{anahtar:t.
nesne.uuid,nesneler:[t.nesne],yaz:Array.isArray(a)?{ad:a[0]??"",tur:a[1]}:{ad:a,tur:"el"}}}});return{fare:f.fare,fareBirak:f.fareBirak,get parilti(){return f.parilti},get acik(){return!!f.parilti.anahtar},
guncelle(dt,hareketsiz){const g=f.guncelle(dt,hareketsiz),k=kirli;return kirli=!1,g||k}}}Parcalar.tamam("uc_94v_fare3b","2026-12-28-0f84fa32-440ec03b");
