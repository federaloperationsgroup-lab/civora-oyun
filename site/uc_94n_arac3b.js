// Civora istemcisi 2026-12-23-203279da-9f2e871a (uc_94n_arac3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const ARAC_SINIR={dusuk:[0,42],orta:[24,65],yuksek:[34,95]},ARAC_GLSL={renk:`aM = texture2D(uMaske, vMapUv).rgb; aD = floor(vColor.rg * 0.5 + 0.002); vec3 aBoya = max(vColor - vec3(aD * 2.0, 0.0), 0.0\
);
  if (aD.y > 0.5) { float yan = step(0.6, abs(vYer.x)) * (1.0 - step(1.86, abs(vYer.z))), f = max(fwidth(vYer.y), 0.002);
    if (aD.y < 1.5) aBoya = mix(aBoya, vec3(0.018, 0.07, 0.3), yan * (1.0 - smoothstep(0.075, 0.075 + f, abs(vYer.y - 0.66))));
    else { vec2 q = vec2(vYer.z, vYer.y - 0.66) / 0.052; float g = clamp(1.0 - fwidth(q.x) * 1.4, 0.0, 1.0), kare = mod(floor(q.x) + floor(q.y), 2.0);
      aBoya = mix(aBoya, vec3(mix(0.5, kare, g) * 0.85 + 0.015), yan * (1.0 - smoothstep(1.0, 1.0 + f / 0.052, abs(q.y)))); } }
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 2.0 * aBoya, aM.r);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0, 0.4, 0.35), aM.b * step(diffuseColor.g * 2.2, diffuseColor.r));`,lamba:`{ vec3 l = diffuseColor.rgb; float kir = step(l.g * 2.2, l.r), acik = step(0.5, a\
D.x), fren = step(1.5, aD.x);
    totalEmissiveRadiance += aM.b * acik * mix(l * vec3(1.0, 0.93, 0.74) * (0.25 + 1.5 * uGece), vec3(1.0, 0.045, 0.03) * (0.06 + 0.75 * uGece + fren * 1.1), kir); }`};function aracMalzemesi(THREE,parca,uGece,olcek){
const m=new THREE.MeshStandardMaterial({map:parca.doku,roughness:.3,metalness:0});return m.onBeforeCompile=s=>{s.uniforms.uMaske={value:parca.maske},s.uniforms.uGece=uGece,s.vertexShader=`varying vec3\
 vYer;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vYer = position * ${olcek.toFixed(3)};`),s.fragmentShader=`uniform sampler2D uMaske;
uniform float uGece;
varying vec3 vYer;
vec3 aM;
vec2 aD;
`+s.fragmentShader.replace("#include <color_fragment>",ARAC_GLSL.renk).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(mix(0.66, roughness, aM.r), 0.07, aM.g);").replace("#incl\
ude <metalnessmap_fragment>","float metalnessFactor = metalness;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
  material.specularColor = mix(material.specularColor, vec3(0.3, 0.32, 0.36), aM.g);`).replace("#include <emissivemap_fragment>",ARAC_GLSL.lamba)},m.customProgramCacheKey=()=>"arac"+olcek,m}function aracAyna(THREE,g){
const o=new THREE.BufferGeometry,p=g.attributes.position,n=g.attributes.normal,t=g.attributes.uv,N=p.count,P=new Float32Array(N*3),S=new Float32Array(N*3),U=new Float32Array(N*2);for(let i=0;i<N;i++)P[i*
3]=-p.getX(i),P[i*3+1]=p.getY(i),P[i*3+2]=p.getZ(i),S[i*3]=-n.getX(i),S[i*3+1]=n.getY(i),S[i*3+2]=n.getZ(i),U[i*2]=t.getX(i),U[i*2+1]=t.getY(i);o.setAttribute("position",new THREE.BufferAttribute(P,3)),
o.setAttribute("normal",new THREE.BufferAttribute(S,3)),o.setAttribute("uv",new THREE.BufferAttribute(U,2));const ix=Array.from(g.index.array);for(let i=0;i<ix.length;i+=3){const x=ix[i+1];ix[i+1]=ix[i+
2],ix[i+2]=x}return o.setIndex(ix),o}function aracTeker(THREE,ince){const n=ince?22:10,H=ince?[[-.44,0,.93],[-.5,.92,.96],[-.42,1,.97],[.36,1,.97],[.5,.9,.9],[.46,.665,.665],[.4,.63,.63],[.16,.5,.5],[
.24,.3,.3],[.3,.12,.12],[.3,0,0]]:[[-.5,0,.93],[-.5,1,.97],[.4,1,.97],[.36,0,0]],pos=[],uv=[],ix=[];for(const[x,r,d]of H)for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);pos.push(
x,c*r,s*r),uv.push(.5+s*d*.5,.5-c*d*.5)}for(let j=0;j<H.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,e=c+1;H[j][1]>0&&ix.push(a,b,c),H[j+1][1]>0&&ix.push(b,e,c)}const g=new THREE.
BufferGeometry;if(g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)),g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)),g.setIndex(ix),g.computeVertexNormals(),g.attributes.normal.
getY(2*(n+1))<0){for(let i=0;i<ix.length;i+=3){const x=ix[i+1];ix[i+1]=ix[i+2],ix[i+2]=x}g.setIndex(ix),g.computeVertexNormals()}return g}function aracKumesi(THREE,grup,{sayilar,yan=1,kalite="orta",kendi,
hazirOl=()=>{}}){const V=karakterVar()?KARAKTER_VERI.arac:null;if(!V)return null;const OLCEK=KARAKTER_VERI.olcek*V.olcek,SINIR=ARAC_SINIR[kalite]??ARAC_SINIR.orta,uGece={value:0},turler={},hepsi=[];let birakildi=!1;
const _M=new THREE.Matrix4,_m=new THREE.Matrix4,_m2=new THREE.Matrix4,_q=new THREE.Quaternion,_q2=new THREE.Quaternion,_v=new THREE.Vector3,_s=new THREE.Vector3,_c=new THREE.Color,_x=new THREE.Vector3(
1,0,0),_y=new THREE.Vector3(0,1,0),toplam=Object.values(sayilar).reduce((t,n)=>t+n,0),kume=(geo,mat,n,ad,golge)=>{const im=new THREE.InstancedMesh(geo,mat,Math.max(1,n));im.name="trafik_"+ad,im.count=
0,im.frustumCulled=!1,im.castShadow=golge,im.receiveShadow=!0,im.raycast=()=>{},im.instanceMatrix.setUsage(THREE.DynamicDrawUsage),grup.add(im);const k={im,i:0,park:0};return hepsi.push(k),k};function surumAl(t,ek){
if(t.surum[ek])return t.surum[ek];if(t.yok||birakildi)return null;const ad="arac_"+t.ad+ek,p=karakterParca(THREE,ad,()=>{birakildi||(surumAl(t,ek),hazirOl())});if(p===!1)return t.yok=!0,null;if(!p)return null;
const ayna=yan<0,geo=ayna?aracAyna(THREE,p.geo):new THREE.BufferGeometry;if(!ayna){geo.setIndex(p.geo.index);for(const k2 of["position","normal","uv"])geo.setAttribute(k2,p.geo.attributes[k2])}const mat=aracMalzemesi(
THREE,p,uGece,OLCEK),k=kume(geo,mat,t.n,t.ad+(ek||"_yakin"),ek!=="_uzak");return k.renk=k.im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,t.n)*3),3),k.renk.setUsage(THREE.
DynamicDrawUsage),p.kullanan++,Object.assign(k,{ad,p,geo,mat,ayna}),t.surum[ek]=k}for(const[ad,n]of Object.entries(sayilar))n&&V.araclar[ad]&&(turler[ad]={ad,n,v:V.araclar[ad],surum:{},yok:!1});if(!Object.
keys(turler).length)return null;const tekerMat=new THREE.MeshStandardMaterial({roughness:.72,color:"#2A2B2D"}),g1=aracTeker(THREE,!0),g2=aracTeker(THREE,!1),ince=kume(g1,tekerMat,kalite==="dusuk"?1:Math.
min(toplam,40)*4,"teker",!1),kaba=kume(g2,tekerMat,toplam*4,"teker_uzak",!1);karakterDoku(THREE,"arac_teker_doku.webp",!0)?.then(d=>{!d||birakildi||(tekerMat.map=d,tekerMat.color.set("#FFFFFF"),tekerMat.
needsUpdate=!0,hazirOl())}).catch(()=>{});const temasDoku=(()=>{const c=document.createElement("canvas");c.width=64,c.height=128;const g=c.getContext("2d");g.filter="blur(7px)",g.fillStyle="#000",g.fillRect(
13,13,38,102);const t=new THREE.CanvasTexture(c);return t.colorSpace=THREE.SRGBColorSpace,t})(),temasGeo=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),temasMat=new THREE.MeshBasicMaterial({map:temasDoku,
transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),temas=kume(temasGeo,temasMat,toplam,"temas",!1);temas.im.receiveShadow=!1,temas.im.
renderOrder=1,kendi.geo.add(g1),kendi.geo.add(g2),kendi.geo.add(temasGeo),kendi.mat.add(tekerMat),kendi.mat.add(temasMat),kendi.doku.add(temasDoku);for(const t of Object.values(turler))for(const ek of[
"_orta","_uzak"])surumAl(t,ek);return{hazir:ad=>{const t=turler[ad];return!!t&&!!t.surum._orta&&!!t.surum._uzak},olcu:ad=>turler[ad]?.v??null,basla(kaldi){for(const k of hepsi)k.i=kaldi?k.park:0},parkBitti(){
for(const k of hepsi)k.park=k.i},yaz(ad,renk,x,z,hx,hz,u,tekerVar,isik,tur,donme,direksiyon){const t=turler[ad];if(!t?.surum._orta||!t.surum._uzak)return!1;u<SINIR[0]&&!t.yakinIstek&&(t.yakinIstek=!0,
surumAl(t,""));const k=u<SINIR[0]?t.surum[""]??t.surum._orta:u<SINIR[1]?t.surum._orta:t.surum._uzak,v=t.v;if(k.i>=t.n)return!0;if(_M.compose(_v.set(x,0,z),_q.setFromAxisAngle(_y,Math.atan2(hx,hz)),_s.
set(1,1,1)),k.im.setMatrixAt(k.i,_m.copy(_M).scale(_s.set(OLCEK,OLCEK,OLCEK))),_c.set(renk),_c.toArray(k.renk.array,k.i*3),k.renk.array[k.i*3]+=isik*2,k.renk.array[k.i*3+1]+=tur*2,k.i++,u<SINIR[1]*1.4&&
temas.i<temas.im.instanceMatrix.count&&temas.im.setMatrixAt(temas.i++,_m.multiplyMatrices(_M,_m2.compose(_v.set(0,-.018,0),_q2.identity(),_s.set(v.en*1.42,1,v.boy*1.16)))),tekerVar){const w=u<SINIR[0]&&
ince.i+4<=ince.im.instanceMatrix.count?ince:kaba;for(let e=0;e<2;e++)for(const sg of[1,-1]){if(w.i>=w.im.instanceMatrix.count)break;_q.setFromAxisAngle(_y,(sg>0?0:Math.PI)+(e===1?direksiyon:0)),_q2.setFromAxisAngle(
_x,donme*sg/v.r),_q.multiply(_q2),_m2.compose(_v.set(sg*v.iz[e],v.r,v.akslar[e]),_q,_s.set(v.tekerEn,v.r,v.r)),w.im.setMatrixAt(w.i++,_m.multiplyMatrices(_M,_m2))}}return!0},bitir(){for(const k of hepsi)
k.im.count=k.i,k.im.visible=k.i>0,k.im.instanceMatrix.needsUpdate=!0,k.renk&&(k.renk.needsUpdate=!0)},gece(oran){uGece.value=oran},get sayi(){return Object.fromEntries(hepsi.map(k=>[k.im.name.slice(7),
k.i]))},birak(){birakildi=!0;for(const t of Object.values(turler))for(const k of Object.values(t.surum)){if(!k.ayna){for(const a of["position","normal","uv"])k.geo.deleteAttribute(a);k.geo.index=null}
k.geo.dispose(),k.mat.dispose(),k.im.dispose(),karakterBirak(k.ad,k.p)}for(const k of[ince,kaba,temas])k.im.dispose()}}}Parcalar.tamam("uc_94n_arac3b","2026-12-23-203279da-9f2e871a");
