// Civora istemcisi 2026-12-20-8991114e-70611b1b (uc_43b_cephe_kalabalik3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const cepheSekiller=new WeakMap;function cepheSekli(THREE,g){if(cepheSekiller.has(g))return cepheSekiller.get(g);const p=g.parameters,en=g instanceof THREE.SphereGeometry?p.widthSegments:g instanceof THREE.
TorusGeometry?p.tubularSegments:g instanceof THREE.CapsuleGeometry?g.attributes.position.count/(p.radialSegments+1)-1:0;if(!g.index||en<10||!Number.isInteger(en))return g;const boy=g.attributes.position.
count/(en+1)-1;if(!Number.isInteger(boy)||boy<6)return g;const adim=(x,n)=>x===n?x:x-x%2,yeni=new Map,dizin=[];function esle(j){const i=adim(Math.floor(j/(en+1)),boy)*(en+1)+adim(j%(en+1),en);return yeni.
has(i)||yeni.set(i,yeni.size),yeni.get(i)}for(let j=0;j<g.index.count;j+=3){const a=esle(g.index.getX(j)),b=esle(g.index.getX(j+1)),c=esle(g.index.getX(j+2));a!==b&&a!==c&&b!==c&&dizin.push(a,b,c)}const kop=attr=>{
const array=new Float32Array(yeni.size*3);for(const[i,j]of yeni)array.set(attr.array.subarray(3*i,3*i+3),3*j);return{array,count:yeni.size}},sekil={attributes:{position:kop(g.attributes.position),normal:kop(
g.attributes.normal)},index:{count:dizin.length,getX:i=>dizin[i]}};return cepheSekiller.set(g,sekil),sekil}function cepheAskerFigur(THREE,kisi,malzeme){const fp=figurParcasi(THREE),gorunus={...kisi.look??
varsayilanGorunus(kisi.name),kiyafet:"uniforma",giysi:null,forma:null};fp.kur({ad:kisi.name,anahtar:kisi.character_id,gorunus,ulke:kisi.country_id,rutbe:{sira:kisi.rank,sayi:12}}),fp.dinlen();const kemik=[];
fp.grup.traverseVisible(o=>{o.isMesh&&kemik.push(o)});const kumas=kemik.some(o=>o.material.map)?new THREE.Color(uniformaRenkleri(gorunusUrunleri(gorunus)).kumas):null,geo=new THREE.BufferGeometry,n=kemik.
reduce((s,o)=>s+cepheSekli(THREE,o.geometry).attributes.position.count,0),konum=new Float32Array(n*3),normal=new Float32Array(n*3),renk=new Float32Array(n*3),sira=new Uint16Array(n*4),agirlik=new Uint8Array(
n*4),dizin=[];let bas=0;kemik.forEach((o,i)=>{const g=cepheSekli(THREE,o.geometry),sayi=g.attributes.position.count;konum.set(g.attributes.position.array,bas*3),normal.set(g.attributes.normal.array,bas*
3);const ton=o.material.map?kumas:o.material.color;for(let j=bas;j<bas+sayi;j++)ton.toArray(renk,j*3),sira[j*4]=i,agirlik[j*4]=1;for(let j=0;j<(g.index?.count??sayi);j++)dizin.push(bas+(g.index?g.index.
getX(j):j));bas+=sayi});for(const[ad,veri,boy]of[["position",konum,3],["normal",normal,3],["color",renk,3],["skinIndex",sira,4],["skinWeight",agirlik,4]])geo.setAttribute(ad,new THREE.BufferAttribute(
veri,boy));geo.setIndex(dizin);const ag=new THREE.SkinnedMesh(geo,malzeme);return ag.bindMode=THREE.DetachedBindMode,ag.bind(new THREE.Skeleton(kemik,kemik.map(()=>new THREE.Matrix4)),new THREE.Matrix4),
ag.frustumCulled=!1,{ag,poz(ad,t,azalt){ad==="bekle"?fp.dinlen():fp.pozla(ad,.5,t,azalt,!0),fp.grup.updateMatrixWorld(!0)},birak(){ag.removeFromParent(),geo.dispose(),ag.skeleton.dispose()}}}function cepheSaf(THREE,yakin,sinir){
const konum=[],renk=[];function parca(g2,x,y,z,ton){const p=g2.attributes.position;for(let i=0;i<(g2.index?.count??p.count);i++){const j=g2.index?g2.index.getX(i):i;konum.push(x+p.getX(j),y+p.getY(j),
z+p.getZ(j)),renk.push(...ton)}g2.dispose()}const ten=[1,.8,.62],kumas=[.85,.85,.85],koyu=[.23,.22,.21];if(yakin){for(const yan of[-1,1])parca(new THREE.BoxGeometry(.092,.24,.12),yan*.066,.12,0,koyu),
parca(new THREE.BoxGeometry(.08,.18,.1).rotateX(-.6),yan*.14,.36,.04,kumas);parca(new THREE.CylinderGeometry(.115,.14,.29,8),0,.36,0,kumas),parca(new THREE.SphereGeometry(.14,8,5),0,.61,0,ten),parca(new THREE.
CylinderGeometry(.145,.16,.09,8),0,.728,0,kumas),parca(new THREE.BoxGeometry(.19,.023,.1),0,.69,.133,koyu),parca(new THREE.BoxGeometry(.043,.045,.39),.09,.38,.2,koyu)}else parca(new THREE.BoxGeometry(
.24,.51,.17),0,.255,0,kumas),parca(new THREE.OctahedronGeometry(.175),0,.604,0,ten),parca(new THREE.CylinderGeometry(.12,.18,.1,4),0,.71,0,kumas);const g=new THREE.BufferGeometry;g.setAttribute("posit\
ion",new THREE.Float32BufferAttribute(konum,3)),g.setAttribute("color",new THREE.Float32BufferAttribute(renk,3)),g.computeVertexNormals();const m=new THREE.MeshLambertMaterial({vertexColors:!0});if(yakin){
const saat={value:0};m.userData.saat=saat,g.setAttribute("evre",new THREE.InstancedBufferAttribute(new Float32Array(sinir*2),2)),m.onBeforeCompile=s=>{s.uniforms.cepheAn=saat;const ek={yerShader:"#inc\
lude <begin_vertex>",tanimShader:`attribute vec2 evre; uniform float cepheAn;
`};s.vertexShader=ek.tanimShader+s.vertexShader.replace(ek.yerShader,`${ek.yerShader}
        if (cepheAn > 0.) {
          transformed.y *= 1. + .022 * sin(cepheAn * 4. + evre.x);
          transformed.z -= .23 * position.y * clamp(1. - (cepheAn - evre.y) * 4., 0., 1.);
        }`)}}const ag=new THREE.InstancedMesh(g,m,sinir);return ag.count=0,ag.frustumCulled=!1,ag.instanceMatrix.setUsage(THREE.DynamicDrawUsage),ag}function cepheKalabalik3b(THREE,sahne,simdiZ,izAt){
const kok=new THREE.Group;sahne.add(kok);const mat=new THREE.MeshLambertMaterial({vertexColors:!0}),halka=new THREE.Mesh(new THREE.RingGeometry(.47,.55,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(
{color:"#FFD46B"}));halka.visible=!1,kok.add(halka);const v=new THREE.Vector3,m=new THREE.Matrix4,c=new THREE.Color,beyaz=new THREE.Color("#FFEFCC"),ulkeRenkC=new THREE.Color,aglar={},yakin=new Map,adlar=new Map;
let yerler=[],kim=new Map,ben=null,veri=null,once="",kalite="",son=-1/0,yayin=null,dakika=null,plan=[],sira=0,ates=0,kipir=!1,birakildi=!1;const bekleyen=new Map,sinirDisi=new Set,izUygun=CepheKalabalik.
izButcesi();let secim,renkler,seviye,hareketSon=0,kameraX=0;function yaz(o,kesim,k,r,x=0){birakildi||(veri=o,secim=kesim,seviye=k,renkler=r,kameraX=x)}function agKur(){const kademe=veri.kural.crowd,[orta,
uzak]=[1,2].map(i=>Math.max(...Object.values(kademe).map(a=>a[i])));aglar.orta=cepheSaf(THREE,!0,orta),aglar.uzak=cepheSaf(THREE,!1,uzak),aglar.isik=new THREE.InstancedMesh(new THREE.OctahedronGeometry(
1),new THREE.MeshBasicMaterial({color:"#FFEE96"}),orta+uzak+kademe.yuksek[0]),aglar.isik.frustumCulled=!1,aglar.isik.count=0,kok.add(...Object.values(aglar))}function sil(id){yakin.get(id)?.birak(),yakin.
delete(id),adlar.get(id)?.remove(),adlar.delete(id)}function diz(t,azalt){const anahtar=[veri.surum,secim,seviye,kameraX].join("/");if(anahtar===once||t-son<1&&yerler.length)return!1;once=anahtar,son=
t,kalite=seviye,aglar.orta||agKur(),yerler=CepheKalabalik.yerlestir({...veri,kesim:secim,kalite,kameraX});const eski=kim;if(kim=new Map(yerler.map(a=>[a.id,a])),sinirDisi.clear(),yerler.length<veri.kisiler.
size)for(const id of veri.kisiler.keys())kim.has(id)||sinirDisi.add(id);ben=yerler.find(a=>a.ben);for(const id of yakin.keys())kim.get(id)?.kademe!=="yakin"&&sil(id);aglar.orta.count=aglar.uzak.count=
0;for(const a of yerler){const b=eski.get(a.id);if(a.ates=b?.ates??-10,!azalt&&b&&a.kesim!==b.kesim&&(a.yuru={x:b.px,z:b.pz,t},hareketSon=t+.85),a.kademe==="yakin"){if(!yakin.has(a.id)){const f=cepheAskerFigur(
THREE,a,mat);yakin.set(a.id,f),kok.add(f.ag)}const ag=yakin.get(a.id).ag;ag.castShadow=kalite==="yuksek",ag.scale.setScalar(.35*a.olcek),ag.rotation.y=a.taraf==="biz"?Math.PI:0,!a.arkadas&&!a.ilk5&&(adlar.
get(a.id)?.remove(),adlar.delete(a.id))}else{const ag=aglar[a.kademe];a.i=ag.count++,c.set(renkler[a.taraf].renk).lerp(beyaz,.09+a.id%7*.014),a.kademe==="orta"&&(c.lerp(ulkeRenkC.set(DUNYA.ulkeler?.[a.
country_id]?.renk??"#9C944F"),.32),ag.geometry.attributes.evre.setXY(a.i,a.id%41,a.ates)),ag.setColorAt(a.i,c)}}for(const ag of[aglar.orta,aglar.uzak])ag.instanceColor&&(ag.instanceColor.needsUpdate=!0);
return aglar.orta.geometry.attributes.evre.needsUpdate=!0,!0}function planla(t,azalt,degisti){const d=veri.canli;if(!d||!degisti&&yayin===d.at)return;if(d.tick!==dakika&&(dakika=d.tick,bekleyen.clear()),
yayin!==d.at){yayin=d.at;for(const[id,n]of d.fark)bekleyen.set(id,(bekleyen.get(id)??0)+n)}if(azalt){for(const id of yakin.keys())bekleyen.has(id)&&(kim.get(id).sabit=!0);bekleyen.clear();return}for(const id of sinirDisi)
bekleyen.delete(id);if(!bekleyen.size)return;const ek=CepheKalabalik.atislar(yerler,bekleyen,kalite);for(const a of yerler)bekleyen.delete(a.id);for(const e of ek)e.gecikme+=t;plan=plan.slice(sira).concat(
ek).sort((a,b)=>a.gecikme-b.gecikme),sira=0}function nokta(a){return new THREE.Vector3(a.px,a.olcek*.48,a.pz+(a.taraf==="biz"?-1:1)*.27*a.olcek)}function kendi(t){return ben?(ben.ates=t,hareketSon=Math.
max(hareketSon,t+.55),nokta(ben)):null}function guncelle(t,azalt,hatDegisti=!1){if(!veri)return!1;const degisti=diz(t,azalt);planla(t,azalt,degisti),azalt&&(plan=[],sira=0);const bas=sira;for(;sira<plan.
length&&plan[sira].gecikme<=t;)sira++;const hareket=!azalt&&(bas<sira||hareketSon>t);if(!hareket&&!kipir&&!degisti&&!hatDegisti)return!1;kipir=hareket;const{orta,uzak,isik}=aglar;orta.material.userData.
saat.value=hareket?t:0,isik.count=0;for(const a of yerler){const z=CepheKalabalik.z(a,simdiZ[a.kesim]),u=!azalt&&a.yuru?Math.min(1,(t-a.yuru.t)/.85):1;if(a.px=u===1?a.x:a.yuru.x+(a.x-a.yuru.x)*u,a.pz=
u===1?z:a.yuru.z+(z-a.yuru.z)*u,u===1&&(a.yuru=null),a.kademe==="yakin")yakin.get(a.id).ag.position.set(a.px,.03,a.pz);else if(degisti||hatDegisti||a.yuruyor||a.yuru){const ag=aglar[a.kademe];a.yuruyor=
!!a.yuru;const s=a.olcek;m.makeScale(s,s,s),a.taraf==="biz"&&(m.elements[0]=m.elements[10]=-s),ag.setMatrixAt(a.i,m.setPosition(a.px,.03,a.pz)),ag.instanceMatrix.needsUpdate=!0}}halka.visible=!!ben,ben&&
halka.position.set(ben.px,.056,ben.pz);for(let i=bas;i<sira;i++){const e=plan[i],a=kim.get(e.id);a&&(a.ates=t,ates++,hareketSon=Math.max(hareketSon,t+.55),a.kademe==="orta"&&(orta.geometry.attributes.
evre.setY(a.i,t),orta.geometry.attributes.evre.needsUpdate=!0),e.iz&&izUygun(t,kalite,a.kademe)&&izAt(a,nokta(a)))}for(const a of yerler){const dt=t-a.ates;if(!azalt&&dt<.14){const s=a.olcek*.13*(1-dt/
.14);isik.setMatrixAt(isik.count++,m.makeScale(s,s,s*2).setPosition(a.px,a.olcek*.48,a.pz+(a.taraf==="biz"?-1:1)*.27*a.olcek))}if(a.kademe!=="yakin")continue;const ad=azalt?a.sabit?"mevzi":"bekle":a.yuru?
"yuru":dt<.28?"taarruz":dt<.55?"mevzi":"bekle";(a.poz!==ad||ad!=="bekle")&&yakin.get(a.id).poz(ad,t,azalt),a.poz=ad}return isik.count&&(isik.instanceMatrix.needsUpdate=!0),!0}function sozYeri(id,ekran){
let a=kim.get(id);if(!a&&typeof id=="string"){for(const i of yakin.keys())if(kim.get(i).character_id===id){a=kim.get(i);break}}if(!a){const kesim=veri?.canli?.kanatlar.get(id)??["left","center","right"][veri?.
kisiler.get(id)?.sector];return kesim?{kesim,bas:null}:null}const bas=a.kademe==="yakin"?ekran(v.set(a.px,a.olcek*.97,a.pz)):null;return{kesim:a.kesim,bas:bas?.arkada||bas?.disarida?null:bas}}function etiketler(kap,ekran,sinir,engeller){
if(!kap)return;const dolu=[...engeller];for(const[id]of yakin){const a=kim.get(id);if(!a.arkadas&&!a.ilk5)continue;let el=adlar.get(id);el||(el=document.createElement("div"),el.style.cssText="position\
:absolute;left:0;top:0;max-width:88px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#17222dec;color:white;font:bold 11px/15px system-ui;padding:0 4px;border-radius:5px;pointer-e\
vents:none",el.textContent=a.name,adlar.set(id,el)),el.parentElement!==kap&&kap.appendChild(el);const p=ekran(v.set(a.px,a.olcek*.87,a.pz)),gen=Math.min(98,12+a.name.length*8);let y=p.y-9;for(;y>sinir.
ust&&dolu.some(b=>Math.abs(b.x-p.x)<(gen+b.gen)/2&&Math.abs(b.y-y)<9+(b.boy??16)/2);)y-=17;el.hidden=p.disarida||p.arkada||y<=sinir.ust||y>sinir.alt||p.y-y>49,el.hidden||(dolu.push({x:p.x,y,gen}),el.style.
transform=`translate(${p.x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`)}}function birak(){if(!birakildi){birakildi=!0;for(const id of yakin.keys())sil(id);for(const[ad,ag]of Object.entries(
aglar))ag.geometry.dispose(),ag.material.dispose(),ag.dispose(),delete aglar[ad];halka.geometry.dispose(),halka.material.dispose(),mat.dispose(),kok.removeFromParent(),kok.clear(),veri=ben=null,kim.clear(),
bekleyen.clear(),sinirDisi.clear(),yerler=[],plan=[]}}function olc(){return{toplam:veri?.kisiler.size??0,cizilen:yerler.length,benYakin:!!ben&&yakin.has(ben.id),ates,kalite,yakin:yakin.size,orta:aglar.
orta?.count??0,uzak:aglar.uzak?.count??0}}return{yaz,guncelle,etiketler,sozYeri,kendi,olc,birak}}Parcalar.tamam("uc_43b_cephe_kalabalik3b","2026-12-20-8991114e-70611b1b");
