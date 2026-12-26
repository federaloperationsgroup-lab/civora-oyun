// Civora istemcisi 2026-12-26-3bea499b-3898e3c7 (uc_94n_sehir_atlas3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sehirAtlasKur(THREE,sahne){const sayfalar=new Set,yuvalar=new Map,kopyalar=new Map,sahip=new WeakMap;let kare=0;function sayfa(renkli,boy){const c=document.createElement("canvas");c.width=c.height=
boy;const ctx=c.getContext("2d"),doku=new THREE.CanvasTexture(c);doku.flipY=!1,doku.anisotropy=4,doku.colorSpace=renkli?THREE.SRGBColorSpace:THREE.NoColorSpace;const bos=[{x:0,y:0,n:boy===1536?1024:boy}];
if(boy===1536){for(const y of[0,512,1024])bos.push({x:1024,y,n:512});for(const x of[0,512])bos.push({x,y:1024,n:512})}const s={ctx,doku,renkli,boy,bos,dolu:0};return sayfalar.add(s),s}function al(t){if(yuvalar.
has(t))return yuvalar.get(t);const n=t.image.width,renkli=t.colorSpace===THREE.SRGBColorSpace;let s=null,i=0,boy=1/0;for(const a2 of sayfalar)if(a2.renkli===renkli)for(let j=0;j<a2.bos.length;j++){const en=a2.
bos[j].n;en>=n&&en<boy&&(s=a2,i=j,boy=en)}if(!s){let buyuk=0;for(const a2 of sayfalar)a2.boy===2048&&buyuk++;const boy2=n<512?1024:buyuk<4?2048:n===512?1536:1024;s=sayfa(renkli,boy2)}const yer=s.bos.splice(
i,1)[0],{x,y}=yer;for(;yer.n>n;){const k2=yer.n/=2;s.bos.push({x:x+k2,y,n:k2},{x,y:y+k2,n:k2},{x:x+k2,y:y+k2,n:k2})}const a=t.image,c=s.ctx,r=n>=256?4:2;c.drawImage(a,x+r,y+r,n-r*2,n-r*2);for(const yon of[
0,1])c.drawImage(a,0,(n-1)*yon,n,1,x,y+(n-r)*yon,n,r),c.drawImage(a,(n-1)*yon,0,1,n,x+(n-r)*yon,y+r,r,n-2*r);s.dolu++,s.doku.needsUpdate=!0;const uv=new THREE.Vector3((x+r)/s.boy,(y+r)/s.boy,(n-2*r)/s.
boy),k={s,yer,uv,t,adet:0};return yuvalar.set(t,k),k}function birak(k){if(!k||--k.adet)return;yuvalar.delete(k.t);const{s,yer}=k;s.bos.push(yer),--s.dolu||(s.doku.dispose(),sayfalar.delete(s))}const uygun=t=>t&&
!t.isCanvasTexture&&!t.isDataTexture&&!t.flipY&&t.image?.width===t.image?.height&&[64,128,256,512,1024].includes(t.image?.width)&&!t.offset.x&&!t.offset.y&&t.repeat.x===1&&t.repeat.y===1&&!t.rotation,
mapKod=THREE.ShaderChunk.map_fragment.replace(/\bvMapUv\b/g,"(sRenk.xy + sRenk.z * vMapUv)");function kopyala(m,tuval=!1){const renk=m.map.isCanvasTexture?null:al(m.map);renk&&renk.adet++;const kay=Object.
create(m);kay.userData={};const k=new THREE.MeshStandardMaterial().copy(kay);k.defines={...m.defines},k.fog=!0,(renk||tuval)&&k.side===THREE.FrontSide&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&
(k.side=THREE.DoubleSide),renk&&(k.map=renk.s.doku);const parca={k,renk,maske:null,kaynak:m.map,son:kare};return k.onBeforeCompile=(g,r)=>{m.onBeforeCompile(g,r),g.uniforms.sRenk={value:renk?.uv??new THREE.
Vector3(0,0,1)},g.uniforms.sSis={value:m.fog},g.fragmentShader=`uniform vec3 sRenk; uniform bool sSis;
`+g.fragmentShader.replace("#include <map_fragment>",mapKod).replace("#include <fog_fragment>",`if (sSis) {
#include <fog_fragment>
}`);const maske=g.uniforms.uMaske?.value;!uygun(maske)||!g.fragmentShader.includes("texture2D(uMaske, vMapUv)")||(parca.maske||(parca.maske=al(maske),parca.maske.adet++),g.uniforms.uMaske={value:k.karakterMaske=
parca.maske.s.doku},g.uniforms.sMaske={value:parca.maske.uv},g.fragmentShader=`uniform vec3 sMaske;
`+g.fragmentShader.replaceAll("texture2D(uMaske, vMapUv)","texture2D(uMaske, sMaske.xy + sMaske.z * vMapUv)"))},k.customProgramCacheKey=()=>"sokak/"+m.customProgramCacheKey(),kopyalar.set(m,parca),sahip.
set(k,m),parca}function kaldir(m,p){birak(p.renk),birak(p.maske),p.k.dispose(),kopyalar.delete(m)}const beyaz=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);beyaz.needsUpdate=!0;const duz=new Map,
ornek=new Map,geri=new Map;function duzYaz(o,m){const havuz=o.isInstancedMesh?ornek:duz;let p=havuz.get(m);if(!p){const k=m.isMeshStandardMaterial?new THREE.MeshStandardMaterial:new THREE.MeshBasicMaterial,
kaynak=Object.create(m);kaynak.userData={},k.copy(kaynak),o.isInstancedMesh?(k.vertexColors=!0,k.defaultAttributeValues={color:[1,1,1]}):(k.map=beyaz,k.defaultAttributeValues={uv:[0,0]}),k.color=m.color,
m.emissive&&(k.emissive=m.emissive),k.onBeforeCompile=m.onBeforeCompile,k.customProgramCacheKey=()=>m.customProgramCacheKey(),havuz.set(m,p={k})}p.son=kare,p.k.opacity=m.opacity,m.isMeshStandardMaterial&&
(p.k.roughness=m.roughness,p.k.metalness=m.metalness,p.k.emissiveIntensity=m.emissiveIntensity),geri.set(o,m),o.material=p.k}const taclar=new WeakMap;function tacYaz(o,m){const g=o.geometry;let t=taclar.
get(g);if(!t){const geo=g.index?g.toNonIndexed():g.clone();geo.computeVertexNormals();const k=m.clone();k.flatShading=!1,k.vertexColors=!0,k.defaultAttributeValues={color:[1,1,1]},taclar.set(g,t={geo,
k}),g.addEventListener("dispose",()=>{geo.dispose(),k.dispose(),taclar.delete(g)})}t.k.color.copy(m.color),o.geometry=t.geo,o.material=t.k}function golge(r,o,kamera,isik,geo,derinlik){o.customDepthMaterial||
derinlik.alphaTest||derinlik.alphaHash||derinlik.displacementMap||(derinlik.map=null,derinlik.side=THREE.DoubleSide)}function yaz(){kare++;for(const o of sahne.children){o.isMesh&&o.castShadow&&!o.customDepthMaterial&&
o.onBeforeShadow===THREE.Object3D.prototype.onBeforeShadow&&(o.onBeforeShadow=golge);const m=sahip.get(o.material)??o.material;if(o.isInstancedMesh&&m?.flatShading&&m.isMeshStandardMaterial&&!m.map&&(o.
geometry instanceof THREE.IcosahedronGeometry||o.geometry instanceof THREE.ConeGeometry)){tacYaz(o,m);continue}if(o.isInstancedMesh&&o.instanceColor&&!o.geometry.attributes.color&&m?.isMeshStandardMaterial&&
!m.map&&!m.transparent&&!m.vertexColors&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile){duzYaz(o,m);continue}if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&m&&!m.map&&!m.isMeshPhysicalMaterial&&
!m.alphaTest&&!m.alphaHash&&m.side===THREE.FrontSide&&(m.isMeshStandardMaterial&&(o.geometry.attributes.kil||m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile)||m.isMeshBasicMaterial&&!m.transparent&&
m.vertexColors&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile)){duzYaz(o,m);continue}if(!m?.isMeshStandardMaterial||m.transparent)continue;let p=kopyalar.get(m);if(p&&p.kaynak!==m.map&&
(kaldir(m,p),p=null),!p){const hazir=m.map?.isCanvasTexture&&!m.map.flipY&&m.side===THREE.DoubleSide,tuval=!!m.map?.isCanvasTexture&&o.isInstancedMesh&&!!o.instanceColor&&!m.vertexColors&&!m.emissiveMap&&
m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile;if(!hazir&&!tuval&&!uygun(m.map)){o.material=m;continue}p=kopyala(m,tuval)}p.son=kare,p.k.alphaToCoverage=m.alphaToCoverage,o.material=p.k}
for(const[m,p]of kopyalar)p.son!==kare&&kaldir(m,p);for(const havuz of[duz,ornek])for(const[m,p]of havuz)p.son!==kare&&(p.k.dispose(),havuz.delete(m))}function hazirla(fn){return(...args)=>{for(const[
o,m]of geri)o.material=m;geri.clear(),fn(...args),yaz()}}sahne.hazirla=hazirla(sahne.hazirla),sahne.onBeforeRender=hazirla(sahne.onBeforeRender);const birakProgram=sahne.programlariBirak;sahne.programlariBirak=
()=>{birakProgram();for(const p of kopyalar.values())p.k.dispose();for(const p of duz.values())p.k.dispose();for(const p of ornek.values())p.k.dispose();beyaz.dispose()}}Parcalar.tamam("uc_94n_sehir_a\
tlas3b","2026-12-26-3bea499b-3898e3c7");
