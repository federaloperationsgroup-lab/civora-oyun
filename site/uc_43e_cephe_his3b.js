// Civora istemcisi 2026-12-25-d61528c6-f8732f5d (uc_43e_cephe_his3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function cepheHis3b(THREE,sahne,kamera,birlestir,serit){const renk=new THREE.Color,matris=new THREE.Matrix4,nokta=new THREE.Vector3,aci=new THREE.Euler,donus=new THREE.Quaternion,boy=new THREE.Vector3,
kanatlar=Object.keys(serit),say={seri:0,sarsinti:0,sarsintiMs:0,final:0,isik:0,parcacik:0},sancak={},aglar=[];function ornek(g,m,n){const ag2=new THREE.InstancedMesh(g,m,n);return ag2.instanceMatrix.setUsage(
THREE.DynamicDrawUsage),ag2.frustumCulled=!1,aglar.push(ag2),sahne.add(ag2),ag2}const direk=ornek(birlestir([new THREE.CylinderGeometry(.035,.052,2.1,7).translate(0,1.05,0),new THREE.SphereGeometry(.092,
8,6).translate(0,2.13,0),new THREE.CylinderGeometry(.12,.16,.32,7).translate(0,.16,0)]),new THREE.MeshLambertMaterial({color:"#E5B25A"}),3),kumas=new THREE.PlaneGeometry(1,.63,6,2).translate(.55,1.69,
0),p=kumas.attributes.position;for(let i=0;i<p.count;i++){const u=i%7/6;p.setXYZ(i,p.getX(i)-(i===13?.23:0),p.getY(i)-.1*u,.085*Math.sin(u*7))}kumas.computeVertexNormals();const bez=ornek(kumas,new THREE.
MeshLambertMaterial({side:THREE.DoubleSide}),3);let gok=!1;function durum(y,azalt,kap,yari){let degisti=gokYaz(azalt,!!y.sonHucum,kap,yari);for(let i=0;i<kanatlar.length;i++){const k=kanatlar[i],r=y[y.
sahip?.[k]]?.renk??null;sancak[k]!==r&&(sancak[k]=r,bez.setColorAt(i,renk.set(r??"#F0D59F")),degisti=!0)}return degisti&&(bez.instanceColor.needsUpdate=!0),degisti}function engel(k,z,ekran){const p2=ekran(
nokta.set(serit[k]-1.77+.55,1.69,z));return{x:p2.x,y:p2.y,gen:28}}function yerlestir(hat){for(let i=0;i<kanatlar.length;i++){const k=kanatlar[i];matris.makeTranslation(serit[k]-1.77,0,hat[k]),direk.setMatrixAt(
i,matris),bez.setMatrixAt(i,matris)}bez.instanceMatrix.needsUpdate=direk.instanceMatrix.needsUpdate=!0}let bak=null,basla=0,bakMs=1100,vur=-1/0,siddet=0,tabanY=0,oynadi=!1;function boyut(){tabanY=kamera.
position.y}function cevir(kesim,ms,sure=1100){bak=kesim,basla=ms,bakMs=sure}function dur(){bak=null,vur=-1/0,kamera.position.set(0,tabanY,kamera.position.z),kamera.zoom=1,kamera.updateProjectionMatrix(),
kamera.updateMatrixWorld(),oynadi=!1}function kamerayiOynat(ms){if(ms-basla>=bakMs&&(bak=null),!bak&&ms-vur>=110)return oynadi?(dur(),!0):!1;const u=Math.max(0,(ms-basla)/bakMs),pay=bak?Math.sin(Math.
PI*Math.min(1,u))**2:0,t=Math.min(110,Math.max(0,ms-vur)),guc=siddet*Math.max(0,1-t/110)**2;return kamera.position.x=(serit[bak]??0)*.4*pay+guc*Math.cos(t*.14),kamera.position.y=tabanY+guc*.65*Math.cos(
t*.19),kamera.zoom=1+pay*.105,kamera.updateProjectionMatrix(),kamera.updateMatrixWorld(),oynadi=!0,!0}const ag=ornek(new THREE.OctahedronGeometry(1),new THREE.MeshBasicMaterial({}),192);ag.count=0;const parcalar=Array.
from({length:192},()=>({o:new THREE.Vector3,renk:new THREE.Color,kalan:0})),cek=rastgele(313);let sirada=0,etkin=!1;function ekle(y,sure,ton,gen,boy2,vx,vy,vz,isik){const a=parcalar[sirada];sirada=(sirada+
1)%parcalar.length,a.kalan=a.sure=sure,a.o.copy(y),a.renk.set(ton),a.gen=gen,a.boy=boy2,a.vx=vx,a.vy=vy,a.vz=vz,a.isik=isik,etkin=!0}function atis(y,seri,final,ms,azalt){say.seri=seri,final&&say.final++,
say.sarsintiMs=azalt?0:110,!azalt&&(say.isik++,say.sarsinti++,vur=ms,siddet=final?.21:.117,ekle(y,.14,"#FFAB33",.19,.46,0,0,-1.4,!0),ekle(y,.11,"#FFFBCA",.225,.22,0,0,0,!0))}function carpma(y,final,dusuk){
const n=(dusuk?6:11)*(final?3:1);say.parcacik+=n;for(let i=0;i<n;i++){const a=Math.PI*2*(i+cek())/n,hiz=(1.35+cek()*2.7)*(final?1.48:1),yukari=(2.2+3.7*cek())*(final?1.55:1),boy2=(.055+cek()*.065)*(final?
1.45:1),ton=i%3===0?"#FFEF80":i%3===1?"#F68B32":"#AA532C";ekle(y,.38+.2*cek()+(final?.22:0),ton,boy2,boy2*2.3,hiz*Math.cos(a),yukari,hiz*Math.sin(a),!1)}}function gokYaz(azalt,sonHucum,kap,yari){let degisti=!1;
return gok!==(!azalt&&sonHucum)&&(gok=!azalt&&sonHucum,yari.color.set(gok?"#FFB397":yari.userData.renk??"#D6E8FF"),degisti=!0),kap&&gok!==(kap.dataset.hucumGok==="1")&&(kap.dataset.hucumGok=gok?"1":"0",
kap.style.backgroundImage=gok?"radial-gradient(ellipse at 39% 48%, #F7B35B 0%, #BF5349 37%, #602C44 70%, #27233A)":""),degisti}function guncelle(dt,ms,azalt,sonHucum,kap,yari){let degisti=gokYaz(azalt,
sonHucum,kap,yari);if(azalt&&(bak||oynadi||vur!==-1/0)&&(dur(),degisti=!0),kamerayiOynat(ms)&&(degisti=!0),!etkin)return degisti;ag.count=0;for(const a of parcalar){if(a.kalan<=0)continue;if(azalt){a.
kalan=0;continue}const t=a.sure-a.kalan,s=a.kalan/a.sure;a.kalan-=dt;const y=a.o.y+t*(a.vy-(a.isik?0:11*t));if(y<0){a.kalan=0;continue}nokta.set(a.o.x+a.vx*t,y,a.o.z+a.vz*t),boy.set(a.gen*s,a.gen*s,a.
boy*s),a.isik?donus.identity():donus.setFromEuler(aci.set(t*8,a.vx+t*7,a.vz)),ag.setMatrixAt(ag.count,matris.compose(nokta,donus,boy)),ag.setColorAt(ag.count++,a.renk)}return etkin=ag.count>0,etkin&&(ag.
instanceColor.needsUpdate=ag.instanceMatrix.needsUpdate=!0),!0}function birak(kap,yari){dur(),gokYaz(!1,!1,kap,yari);for(const a of aglar)a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),
a.dispose()}return{durum,yerlestir,engel,cevir,dur,boyut,atis,carpma,guncelle,birak,hucumGok:()=>gok,olc:()=>({...say,sancak:{...sancak},gok,kamera:bak})}}function cepheMagaza3b(THREE,sahne,adet){const kaynak=new THREE.
Group,fx=magazaVurus3b(THREE,kaynak,adet),aglar=new Map;function ornek(m){const k=m.geometry.id+"/"+m.material.blending;if(aglar.has(k))return aglar.get(k);const n=fx.havuz.length*fx.havuz[0].parcalar.
length,g=m.geometry.clone();g.setAttribute("color",new THREE.InstancedBufferAttribute(new Float32Array(n*4),4));const mal=new THREE.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,side:THREE.
DoubleSide,blending:m.material.blending});mal.forceSinglePass=!0;const a=new THREE.InstancedMesh(g,mal,n);return a.count=0,a.renderOrder=m.renderOrder,a.frustumCulled=!1,a.instanceMatrix.setUsage(THREE.
DynamicDrawUsage),aglar.set(k,a),sahne.add(a),a}function guncelle(dt){if(!fx.guncelle(dt)&&!kaynak.children.some(x=>x.visible)){let sil=!1;for(const a of aglar.values())a.count&&(a.count=0,sil=!0);return sil}
for(const a of aglar.values())a.count=0;kaynak.updateMatrixWorld(),kaynak.traverseVisible(m=>{if(!m.isMesh)return;const a=ornek(m),c=m.material.color;a.setMatrixAt(a.count,m.matrixWorld),a.geometry.attributes.
color.setXYZW(a.count++,c.r,c.g,c.b,m.material.opacity)});for(const a of aglar.values())a.count&&(a.geometry.attributes.color.needsUpdate=a.instanceMatrix.needsUpdate=!0);return!0}function temizle(){fx.
temizle();for(const a of aglar.values())a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a.dispose();aglar.clear()}return{patlat:fx.patlat,guncelle,temizle}}Parcalar.tamam("uc_43e_cephe_\
his3b","2026-12-25-d61528c6-f8732f5d");
