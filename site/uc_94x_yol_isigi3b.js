// Civora istemcisi 2026-12-29-051f7fae-d0c7a795 (uc_94x_yol_isigi3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanYolIsigiKur(THREE,kapi,ad,tabelaDokusu,engeller){const yuk={atolye:6.3,carsi:6.5,ev:7.2,kahvehane:5.65}[ad];if(!yuk)return null;let grup,cam,yazi;function kur(){const k=MEYDAN_KAPI[ad],
butik=ad==="carsi",doku=tabelaDokusu(k.renk,butik?"shirt":k.ik,butik?\u00E7("Butik"):k.ad),boya=(renk,metal=0)=>new THREE.MeshStandardMaterial({color:renk,roughness:.64,metalness:metal}),bronz=boya("#\
735038",.38),pirinc=boya("#E1B463",.5),mine=boya(k.renk);yazi=new THREE.MeshBasicMaterial({map:doku}),cam=boya("#FFE1A5"),cam.emissive.set("#FFBC63"),grup=new THREE.Group;const kasa=new THREE.Group,kutu=(kok,m,x,y,z,en,boy,derin)=>{
const o=new THREE.Mesh(new THREE.BoxGeometry(en,boy,derin),m);o.position.set(x,y,z),kok.add(o)},kemer=ad==="ev"||butik,taban=kemer?4.2:3.6;kutu(grup,bronz,.1,(yuk+taban)/2,0,.16,yuk-taban,.16),kutu(grup,
bronz,.66,yuk,0,1.24,.16,.16),kasa.position.set(1.3,yuk,0),kasa.rotation.set(.15,Math.atan2(-kapi.position.x,-kapi.position.z)-kapi.rotation.y,0,"YXZ"),kutu(kasa,bronz,0,0,0,3.27,1.41,.2),kutu(kasa,pirinc,
0,0,.105,3.18,1.32,.04);const levha=new THREE.Mesh(new THREE.PlaneGeometry(3.1,1.24),yazi);levha.position.z=.13,kasa.add(levha),kasa.userData.kamEngel=!0,engeller.push(kasa),grup.add(kasa);for(const s of[
-1,1]){const z=s*(kemer?1.9:1.45),x=kemer?.31:.23;kutu(grup,mine,x,1.93,z,.26,1.15,.33),kutu(grup,cam,x+.14,1.93,z,.22,.78,.24);for(const dy of[-.43,.43])kutu(grup,pirinc,x+.14,1.93+dy,z,.28,.08,.32)}
grup.traverse(o=>{o.userData.git=kapi.userData.git}),kapi.add(grup)}return(masa,acik,gece)=>{if(!masa){grup&&(grup.visible=!1);return}grup||kur(),grup.visible=!0,cam.emissiveIntensity=acik?.75+2.75*gece:
0,yazi.color.setScalar(acik?1.45+.55*gece:.36)}}Parcalar.tamam("uc_94x_yol_isigi3b","2026-12-29-051f7fae-d0c7a795");
