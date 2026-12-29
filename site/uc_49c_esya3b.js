// Civora istemcisi 2026-12-29-051f7fae-d0c7a795 (uc_49c_esya3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const ESYA_ONIZLEME_HIZ=.42;function esyaOnizleme3bKur(THREE,cizici){if(!cizici.kur())throw new Error("webgl-yok");const sahne=new THREE.Scene,kamera=new THREE.PerspectiveCamera(30,1,.05,60),A=magaza3bAraclar(
THREE);let w=1,h=1,kirli=!0,kapEl=null,kaliteAdi=typeof Gorunum=="object"?Gorunum.kalite():"orta",id=null,urun=null,aci=-.45,surukle=null,noktalar=[],canli={saat:null,sarkaclar:[],donenler:[]};sahne.background=
new THREE.Color("#E9E1D2"),sahne.add(new THREE.HemisphereLight(UC_RENK.gokIc,UC_RENK.yerIc,1.45));const isik=new THREE.DirectionalLight(UC_RENK.gunes,2);isik.position.set(-2.4,5.2,3.6),isik.castShadow=
!0,isik.shadow.mapSize.set(1024,1024),isik.shadow.bias=-4e-4,sahne.add(isik,isik.target);const tabla=new THREE.Group;tabla.add(A.silindir(1,1,-.05,.05,A.M("#D8CBB4",{roughness:.9}),0,0,56),A.silindir(
1.035,1.05,-.08,.04,A.M("#9C7B5B",{roughness:.6}),0,0,56)),sahne.add(tabla);const donen=new THREE.Group;sahne.add(donen);const modelGeldi=()=>{id&&(kur(),kirli=!0)};function temizle(){for(const c of[...donen.
children])donen.remove(c);canli={saat:null,sarkaclar:[],donenler:[]}}function kur(){if(temizle(),!id)return;const model=kaliteAdi!=="dusuk"&&typeof Modeller=="object"?Modeller.al(magazaModelAdi(id),modelGeldi):
null;let g=model?magazaModelEk(THREE,id,model.clone()):magazaEsya3b(THREE,id,urun);g||(g=A.kutu(.6,.6,.6,A.M(urun?.data?.color??"#8E6A4A"))),donen.rotation.y=0,donen.add(g),donen.updateMatrixWorld(!0);
const k=new THREE.Box3().setFromObject(g);g.position.x-=(k.min.x+k.max.x)/2,g.position.z-=(k.min.z+k.max.z)/2;const rx=(k.max.x-k.min.x)/2,rz=(k.max.z-k.min.z)/2,r=Math.max(.2,Math.hypot(rx,rz)),yuk=Math.
max(.2,k.max.y),tr=r*1.06+.04;tabla.scale.set(tr,1,tr),noktalar=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,x=Math.cos(a)*tr,z=Math.sin(a)*tr;noktalar.push(new THREE.Vector3(x,-.08,z),new THREE.Vector3(
Math.cos(a)*r,yuk,Math.sin(a)*r))}Object.assign(isik.shadow.camera,{left:-tr*1.3,right:tr*1.3,top:yuk+.4,bottom:-tr,near:.5,far:20}),isik.shadow.camera.updateProjectionMatrix();let akrep=null,yelkovan=null;
g.traverse(o=>{o.name==="akrep"?akrep=o:o.name==="yelkovan"?yelkovan=o:o.name==="sarkac"?canli.sarkaclar.push(o):(o.name==="plak"||o.name==="kure")&&canli.donenler.push(o)}),akrep&&yelkovan&&(canli.saat=
{akrep,yelkovan}),donen.rotation.y=aci,kameraKur()}const YON=new THREE.Vector3(.34,.5,1).normalize();function kameraKur(){kamera.aspect=w/h,noktalar.length&&kameraSigdir(THREE,kamera,noktalar,YON,{x:.9,
ust:.9,alt:-.9}),kirli=!0}function saatYaz(){if(!canli.saat)return;const s=new Date,dk=s.getMinutes()+s.getSeconds()/60;canli.saat.yelkovan.rotation.z=-(dk/60)*Math.PI*2,canli.saat.akrep.rotation.z=-((s.
getHours()%12+dk/60)/12)*Math.PI*2}const basildi=e=>{if(!(e.button!=null&&e.button!==0)){surukle={x:e.clientX,aci,kimlik:e.pointerId};try{kapEl?.setPointerCapture(e.pointerId)}catch{}}},surukledi=e=>{
!surukle||e.pointerId!==surukle.kimlik||(aci=surukle.aci+(e.clientX-surukle.x)*(Math.PI*2/Math.max(240,w)),donen.rotation.y=aci,kirli=!0)},birakti=e=>{surukle&&e.pointerId===surukle.kimlik&&(surukle=null)};
return{etiket:\u00E7("Ev e\u015Fyas\u0131 (3B \xF6nizleme): d\xF6ner tablada; s\xFCr\xFCkleyerek \xE7evir"),sahne,kamera,get kareMs(){return hareketAzalt?1e3:telefon()?33:0},get aci(){return aci},get model(){
return!!(id&&kaliteAdi!=="dusuk"&&typeof Modeller=="object"&&Modeller.al(magazaModelAdi(id)))},kapBagla(el){if(kapEl)for(const[o,f]of[["pointerdown",basildi],["pointermove",surukledi],["pointerup",birakti],
["pointercancel",birakti]])kapEl.removeEventListener(o,f);if(kapEl=el??null,surukle=null,kapEl)for(const[o,f]of[["pointerdown",basildi],["pointermove",surukledi],["pointerup",birakti],["pointercancel",
birakti]])kapEl.addEventListener(o,f);kirli=!0},goster(yeniId,yeniUrun){id=yeniId,urun=yeniUrun??null,aci=-.45,kur()},cevir(d){aci+=d,donen.rotation.y=aci,kirli=!0},kalite(k,golgeAcik=k!=="dusuk"){const eski=kaliteAdi;
kaliteAdi=k,isik.castShadow=golgeAcik,eski==="dusuk"!=(k==="dusuk")&&id&&kur(),kirli=!0},boyut(gen,yuk){w=gen,h=yuk,kameraKur()},etkinlestir(acik){acik&&(saatYaz(),kirli=!0)},guncelle(dt,t){if(saatYaz(),
!hareketAzalt){surukle||(aci+=dt*.42,donen.rotation.y=aci);for(const s of canli.sarkaclar)s.rotation.z=Math.sin(t*Math.PI)*.12;for(const o of canli.donenler)o.rotation.y+=dt*(o.name==="plak"?3.5:.6);kirli=
!0}},cizilmeli(){const c=kirli;return kirli=!1,c}}}Parcalar.tamam("uc_49c_esya3b","2026-12-29-051f7fae-d0c7a795");
