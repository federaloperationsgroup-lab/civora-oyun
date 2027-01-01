// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_66_carsi3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function carsi3bKur(THREE,cizici){if(!cizici.kur())throw new Error("webgl-yok");const tuval=cizici.renderer.domElement,sahne=new THREE.Scene,kamera=new THREE.PerspectiveCamera(32,1,.1,90);let w=1,h=1,
kirli=!0,kapEl=null,gorunur=!0,gozcu=null,d={urunler:[],secili:null,alisveris:[],kamyon:null,musteri:0,gece:0};const dinleyici={},etkinMi=()=>cizici.etkin===api,M=(renk,ek={})=>new THREE.MeshStandardMaterial(
{color:renk,roughness:.8,...ek}),golgeli=m=>(m.castShadow=!0,m.receiveShadow=!0,m),kutu=(gx,gy,gz,mat,x=0,y=0,z=0)=>{const m=golgeli(new THREE.Mesh(new THREE.BoxGeometry(gx,gy,gz),mat));return m.position.
set(x,y+gy/2,z),m},tuvalDoku=(gen,yuk)=>{const c=document.createElement("canvas");c.width=gen,c.height=yuk;const t=new THREE.CanvasTexture(c);return t.colorSpace=THREE.SRGBColorSpace,{c,t,g:c.getContext(
"2d")}},tahtaMat=M("#A87C52"),tahtaKoyu=M("#7C5333",{roughness:.85}),demir=M("#5B6168",{roughness:.4,metalness:.3}),KG=12.4,KD=5.8,ISIK={tonlama:"aces",pozlama:1.15,ortam:"ic",ortamPay:.6,yari:.75},yari=new THREE.
HemisphereLight(UC_RENK.gokIc,UC_RENK.yerIc,1.25*ISIK.yari),gunes=new THREE.DirectionalLight(UC_RENK.gunes,2.2);gunes.position.set(3.5,8,6),gunes.castShadow=!0,gunes.shadow.mapSize.set(1024,1024),Object.
assign(gunes.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:1,far:26}),gunes.shadow.camera.updateProjectionMatrix(),gunes.shadow.bias=-6e-4,sahne.add(yari,gunes,gunes.target);const MODEL_TEZGAH={
ust:.68,z:.38},MODEL_SATICI=[.98,.97];let kuruldu=!1;const modelli=yerModelleri(THREE,{kalite:typeof Gorunum=="object"?Gorunum.kalite():"orta",ortamPay:ISIK.ortamPay,kirlet:()=>{kirli=!0,kuruldu&&kisileriYaz()}}),
saticiYani=i=>i<6?Math.sign(CARSI_TEZGAH[i][0])||1:CARSI_TEZGAH[i][0]<0?1:-1,TENTE={koseYerShader:"#include <begin_vertex>",koseTanimShader:`varying float vTenteY;
`,koseShader:`#include <begin_vertex>
  vTenteY = (modelMatrix * vec4(transformed, 1.0)).y;`,renkYerShader:"#include <map_fragment>",renkTanimShader:`uniform vec3 tenteRenk;
varying float vTenteY;
`,renkShader:`#include <map_fragment>
  {
    float tk = (1.0 - smoothstep(0.08, 0.16, diffuseColor.g / max(diffuseColor.r, 1e-3))) * smoothstep(0.08, 0.16, diffuseColor.r) * smoothstep(1.1, 1.22, vTenteY);
    diffuseColor.rgb = mix(diffuseColor.rgb, tenteRenk * (diffuseColor.r / 0.6), tk);
  }`};function tenteBoya(model,renk){if(!model||model.userData.tente)return;model.userData.tente=!0;const hedef={value:new THREE.Color(renk)};model.traverse(o=>{if(!o.isMesh)return;const m=o.material.
clone();m.onBeforeCompile=s=>{s.uniforms.tenteRenk=hedef,s.vertexShader=TENTE.koseTanimShader+s.vertexShader.replace(TENTE.koseYerShader,TENTE.koseShader),s.fragmentShader=TENTE.renkTanimShader+s.fragmentShader.
replace(TENTE.renkYerShader,TENTE.renkShader)},m.customProgramCacheKey=()=>"carsi-tente",o.material=m})}const tas=tuvalDoku(256,256);tas.g.fillStyle="#B9AA92",tas.g.fillRect(0,0,256,256);const r=rastgele(
31);for(let y=0;y<256;y+=16)for(let x=y/16%2?-8:0;x<256;x+=16){const k=170+Math.floor(r()*30);tas.g.fillStyle=`rgb(${k}, ${k-12}, ${k-30})`,tas.g.beginPath(),tas.g.roundRect(x+1,y+1,14,14,4),tas.g.fill()}
tas.t.wrapS=tas.t.wrapT=THREE.RepeatWrapping,tas.t.repeat.set(6.4,3),sahne.add(kutu(KG,.14,KD,new THREE.MeshStandardMaterial({map:tas.t,roughness:.95}),0,-.14,0));const cesme=new THREE.Group;cesme.position.
set(0,0,.75);const havuz=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.7,.75,.32,24),M("#C8BCA6")));havuz.position.y=.16;const su=new THREE.Mesh(new THREE.CircleGeometry(.62,24),new THREE.MeshStandardMaterial(
{color:"#5FA8C8",roughness:.2,metalness:.1}));su.rotation.x=-Math.PI/2,su.position.y=.3;const sutun=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,.8,12),M("#C8BCA6")));sutun.position.y=.6;const fiskiye=new THREE.
Mesh(new THREE.SphereGeometry(.16,12,8),new THREE.MeshStandardMaterial({color:"#BFE6F4",transparent:!0,opacity:.7}));fiskiye.position.y=1.05,cesme.add(havuz,su,sutun,fiskiye),sahne.add(cesme);const pano=tuvalDoku(
512,300),panoM=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.35),new THREE.MeshStandardMaterial({map:pano.t,roughness:.7}));panoM.position.set(0,2.75,-KD/2+.25),sahne.add(panoM,kutu(2.45,1.5,.06,tahtaKoyu,
0,2,-KD/2+.2),kutu(.1,2.1,.1,tahtaKoyu,-1,0,-KD/2+.2),kutu(.1,2.1,.1,tahtaKoyu,1,0,-KD/2+.2));let panoYazili="";function panoCiz(){const satirlar=d.urunler.slice(0,7).map(u=>[URUN[u.asset.split("@")[0]]?
varlikAdi(u.asset):u.asset,u.fiyat!=null?\u00E7("{kr} kr",{kr:kr(u.fiyat)}):"\u2014",u.son??0]),anahtar=JSON.stringify(satirlar);if(anahtar===panoYazili)return;panoYazili=anahtar;const g=pano.g;g.fillStyle=
"#2E3B33",g.fillRect(0,0,512,300),g.fillStyle="#E9C46A",g.textAlign="center",g.textBaseline="middle",g.font='700 30px Georgia, "Times New Roman", serif',g.fillText(\u00E7("\xC7ar\u015F\u0131 fiyatlar\u0131"),
256,30),g.font='600 24px Georgia, "Times New Roman", serif',satirlar.forEach(([ad,fiyat,son],i)=>{const y=72+i*32;g.textAlign="left",g.fillStyle="#EDEBDF",g.fillText(ad,26,y,300),g.textAlign="right",g.
fillStyle=son>0?"#9BE39B":"#EDEBDF",g.fillText(fiyat,486,y,160)}),satirlar.length||(g.textAlign="center",g.fillStyle="#EDEBDF",g.fillText(\u00E7("\u015Eu an ilan yok"),256,150)),pano.t.needsUpdate=!0}
const yukleyici=new THREE.TextureLoader,etiketMat=new Map,urunEtiketi=urun=>{if(!URUN[urun])return null;if(!etiketMat.has(urun)){const t=yukleyici.load(urunResim(urun),()=>{kirli=!0});t.colorSpace=THREE.
SRGBColorSpace,etiketMat.set(urun,new THREE.MeshBasicMaterial({map:t,transparent:!0,alphaTest:.05}))}return etiketMat.get(urun)},sandikMat=M("#B07A4A",{roughness:.85}),etiketGeo=new THREE.PlaneGeometry(
.26,.26);function sandik(urun,x,y,z,s=.36){const g=new THREE.Group;g.position.set(x,y,z),g.add(kutu(s,s,s,sandikMat),kutu(s+.02,.04,s+.02,tahtaKoyu,0,s*.7,0));const mat=urunEtiketi(urun);if(mat){const e=new THREE.
Mesh(etiketGeo,mat);e.scale.setScalar(s/.36),e.position.set(0,s/2,s/2+.012),g.add(e)}return g}const kademe=(n,en)=>n>0?Math.min(en,1+Math.floor(Math.log2(n)/2)):0,tezgahlar=CARSI_TEZGAH.map(([x,z,yon],i)=>{
const g=new THREE.Group;g.position.set(x,0,z),g.rotation.y=yon;const sandiklar=new THREE.Group,fener=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),new THREE.MeshStandardMaterial({color:"#FFF1C8",emissive:"\
#FFC56E",emissiveIntensity:0})),vurgu=new THREE.Mesh(new THREE.TorusGeometry(.95,.03,6,40),new THREE.MeshBasicMaterial({color:"#E2B54A"}));vurgu.rotation.x=-Math.PI/2,vurgu.position.y=.02;const t={g,sandiklar,
fener,vurgu,urun:null,n:-1,model:!1};return modelli.kur(g,"carsi_tezgah",k=>{k.add(kutu(1.5,.08,.7,tahtaMat,0,.78,0));for(const[a,b]of[[-.68,-.28],[.68,-.28],[-.68,.28],[.68,.28]])k.add(kutu(.07,.78,.07,
tahtaKoyu,a,0,b));k.add(kutu(1.5,.5,.04,tahtaMat,0,.28,.33));for(const ax of[-.72,.72])k.add(kutu(.06,1.95,.06,tahtaKoyu,ax,0,-.42));const tente=tuvalDoku(128,64);for(let j=0;j<8;j++)tente.g.fillStyle=
j%2?"#F4EFE3":CARSI_TENTE[i%CARSI_TENTE.length],tente.g.fillRect(j*16,0,16,64);const tenteM=golgeli(new THREE.Mesh(new THREE.PlaneGeometry(1.7,1),new THREE.MeshStandardMaterial({map:tente.t,roughness:.85,
side:THREE.DoubleSide})));tenteM.position.set(0,1.86,-.05),tenteM.rotation.x=-Math.PI/2+.38,k.add(tenteM)},(m,model)=>{t.model=m,m&&tenteBoya(model,CARSI_TENTE[i%CARSI_TENTE.length]),sandiklar.position.
set(0,m?MODEL_TEZGAH.ust-.82:0,m?MODEL_TEZGAH.z-.02:0),m?fener.position.set(0,1.2,.62):fener.position.set(.62,1.62,.2),vurgu.scale.set(m?1.12:1,m?.9:.62,1)}),g.add(sandiklar,fener,vurgu),sahne.add(g),
t}),KOSE_Z=1.45,KOSE_X=2.8,KOSE_OLCEK=1.15,pirinc=M("#C9A06A",{metalness:.55,roughness:.32}),levhaDoku=(yazi,zemin,renk,kenar)=>{const l=tuvalDoku(320,96),g=l.g;g.fillStyle=zemin,g.fillRect(0,0,320,96),
g.strokeStyle=kenar,g.lineWidth=6,g.strokeRect(4,4,312,88),g.fillStyle=renk,g.textAlign="center",g.textBaseline="middle";let boy=46;for(g.font=`700 ${boy}px Georgia, "Times New Roman", serif`;g.measureText(
yazi).width>280&&boy>16;)boy-=2,g.font=`700 ${boy}px Georgia, "Times New Roman", serif`;return g.fillText(yazi,160,52),l.t.needsUpdate=!0,new THREE.MeshStandardMaterial({map:l.t,roughness:.55})},giysiSekli=(()=>{
const sk=new THREE.Shape;return sk.moveTo(-.07,.24),sk.lineTo(-.15,.2),sk.lineTo(-.22,.06),sk.lineTo(-.16,.03),sk.lineTo(-.12,.1),sk.lineTo(-.12,-.24),sk.lineTo(.12,-.24),sk.lineTo(.12,.1),sk.lineTo(.16,
.03),sk.lineTo(.22,.06),sk.lineTo(.15,.2),sk.lineTo(.07,.24),sk.quadraticCurveTo(0,.17,-.07,.24),new THREE.ExtrudeGeometry(sk,{depth:.035,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2})})(),
butikKose=new THREE.Group;butikKose.position.set(-KOSE_X,0,KOSE_Z),butikKose.rotation.y=.2,butikKose.scale.setScalar(KOSE_OLCEK);{const hali=tuvalDoku(256,256);{const g=hali.g;g.fillStyle="#6B2A3A",g.
beginPath(),g.arc(128,128,126,0,Math.PI*2),g.fill(),g.strokeStyle="#D9B865",g.lineWidth=8,g.beginPath(),g.arc(128,128,112,0,Math.PI*2),g.stroke(),g.lineWidth=3,g.beginPath(),g.arc(128,128,98,0,Math.PI*
2),g.stroke(),g.fillStyle="#C98A4B";for(let k=0;k<12;k++){const a=k/12*Math.PI*2;g.beginPath(),g.arc(128+Math.cos(a)*70,128+Math.sin(a)*70,6,0,Math.PI*2),g.fill()}g.fillStyle="#D9B865",g.beginPath(),g.
arc(128,128,22,0,Math.PI*2),g.fill(),hali.t.needsUpdate=!0}const haliM=new THREE.Mesh(new THREE.CircleGeometry(.8,40),new THREE.MeshStandardMaterial({map:hali.t,roughness:.95,transparent:!0}));haliM.rotation.
x=-Math.PI/2,haliM.position.y=.012,haliM.receiveShadow=!0,butikKose.add(haliM);for(const x of[-.52,.52]){const d2=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.024,.028,1.62,12),pirinc));d2.position.
set(x,.81,-.3),butikKose.add(d2),butikKose.add(kutu(.22,.03,.22,pirinc,x,0,-.3))}const cubuk=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.1,10),pirinc));cubuk.rotation.z=Math.PI/2,cubuk.
position.set(0,1.6,-.3),butikKose.add(cubuk),["#B24A5A","#23395B","#E0B04C","#4E7A5A","#F4EFE3"].forEach((renk,i)=>{const x=-.4+i*.2,kanca=new THREE.Mesh(new THREE.TorusGeometry(.03,.007,6,14,Math.PI*
1.4),pirinc);kanca.position.set(x,1.62,-.3),kanca.rotation.z=-.4;const govde2=golgeli(new THREE.Mesh(giysiSekli,M(renk,{roughness:.85})));govde2.scale.setScalar(1.3),govde2.position.set(x,1.28,-.33),govde2.
rotation.y=(i-2)*.1,butikKose.add(kanca,govde2)});const ayna=new THREE.Group;ayna.position.set(-.8,.02,.05),ayna.rotation.y=.45,ayna.add(kutu(.42,1.4,.05,pirinc,0,0,0));const yuz=new THREE.Mesh(new THREE.
PlaneGeometry(.34,1.3),new THREE.MeshStandardMaterial({color:"#CFE3EE",metalness:.85,roughness:.12}));yuz.position.set(0,.7,.027),ayna.add(yuz,kutu(.52,.05,.26,pirinc,0,0,.02)),butikKose.add(ayna);const manken=new THREE.
Group;manken.position.set(.62,.02,.28),manken.rotation.y=-.35;const ten=M("#E8D6BE",{roughness:.6});manken.add(kutu(.3,.03,.3,M("#5B4A3A"),0,0,0));const ayak=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(
.018,.018,.56,8),pirinc));ayak.position.y=.3;const etek=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.11,.26,.64,18),M("#7D5FA0",{roughness:.8})));etek.position.y=.87;const govde=golgeli(new THREE.
Mesh(new THREE.CylinderGeometry(.135,.1,.36,16),M("#7D5FA0",{roughness:.8})));govde.position.y=1.35;const kemer=new THREE.Mesh(new THREE.CylinderGeometry(.104,.104,.035,16),pirinc);kemer.position.y=1.18;
const omuz=golgeli(new THREE.Mesh(new THREE.SphereGeometry(.14,16,10,0,Math.PI*2,0,Math.PI/2),ten));omuz.position.y=1.51,omuz.scale.set(1.15,.42,.85);const boyun=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(
.035,.04,.1,10),ten));boyun.position.y=1.59;const bas=golgeli(new THREE.Mesh(new THREE.SphereGeometry(.095,16,12),ten));bas.position.y=1.73,bas.scale.set(.9,1.08,.95),manken.add(ayak,etek,govde,kemer,
omuz,boyun,bas),butikKose.add(manken);const levha=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.39),levhaDoku(\u00E7("Butik"),"#2F4A3E","#F4E7C8","#D9B865"));levha.position.set(0,2.06,-.28),levha.rotation.
x=-.32,butikKose.add(levha,kutu(.006,.22,.006,demir,-.4,1.66,-.3),kutu(.006,.22,.006,demir,.4,1.66,-.3))}sahne.add(butikKose);const magazaKose=new THREE.Group;magazaKose.position.set(KOSE_X,0,KOSE_Z),
magazaKose.rotation.y=-.34,magazaKose.scale.setScalar(KOSE_OLCEK);const kasaEkran=new THREE.MeshStandardMaterial({color:"#123826",emissive:"#5FE08A",emissiveIntensity:.55,roughness:.4}),kulubeFener=new THREE.
Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshStandardMaterial({color:"#FFF1C8",emissive:"#FFC56E",emissiveIntensity:0}));{const mor=M("#4B2E6F",{roughness:.7});magazaKose.add(kutu(1.14,.86,.56,
mor,0,0,0),kutu(1.18,.05,.6,tahtaMat,0,.86,0));for(const y of[.08,.74])magazaKose.add(kutu(1.15,.035,.57,pirinc,0,y,0));const yildiz=new THREE.Shape;for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/
5,r2=i%2?.055:.13;i?yildiz.lineTo(Math.cos(a)*r2,-Math.sin(a)*r2):yildiz.moveTo(Math.cos(a)*r2,-Math.sin(a)*r2)}const yGeo=new THREE.ExtrudeGeometry(yildiz,{depth:.02,bevelEnabled:!1});for(const x of[
-.44,.44]){const y1=new THREE.Mesh(yGeo,pirinc);y1.scale.setScalar(.62),y1.position.set(x,.42,.281),magazaKose.add(y1)}magazaKose.add(kutu(.7,.2,.012,M("#3A2355",{roughness:.6}),0,.32,.285));const kasa=new THREE.
Group;kasa.position.set(.27,.885,.02);const koyu=M("#2E2A26",{roughness:.45,metalness:.2});kasa.add(kutu(.36,.13,.3,koyu,0,0,0),kutu(.32,.03,.025,pirinc,0,.04,.152));const tus=kutu(.3,.05,.16,M("#3B36\
32",{roughness:.5}),0,.13,.05);tus.rotation.x=-.42,kasa.add(tus);for(let i=0;i<6;i++)kasa.add(kutu(.04,.02,.035,pirinc,-.08+i%3*.08,.175-Math.floor(i/3)*.03,.04+Math.floor(i/3)*.06));const ekranKol=kutu(
.03,.12,.03,koyu,0,.13,-.1),ekran=kutu(.2,.1,.03,kasaEkran,0,.25,-.1);ekran.rotation.x=-.25,kasa.add(ekranKol,ekran),magazaKose.add(kasa);for(const[x,z,b,renk,kurdele]of[[-.3,.05,.2,"#C65A3B","#F2D16B"],
[-.08,-.08,.15,"#367F70","#F4EFE3"]]){const pk=new THREE.Group;pk.position.set(x,.885,z),pk.rotation.y=x*1.4,pk.add(kutu(b,b,b,M(renk,{roughness:.6}),0,0,0),kutu(b+.008,b+.008,.03,M(kurdele,{roughness:.5}),
0,-.004,0),kutu(.03,b+.008,b+.008,M(kurdele,{roughness:.5}),0,-.004,0));const fiyonk=new THREE.Mesh(new THREE.TorusGeometry(.035,.012,6,12),M(kurdele,{roughness:.5}));fiyonk.position.set(0,b+.03,0),fiyonk.
rotation.x=Math.PI/2-.3,pk.add(fiyonk),magazaKose.add(pk)}for(const x of[-.6,.6])magazaKose.add(kutu(.05,2.05,.05,tahtaKoyu,x,0,-.34));magazaKose.add(kutu(1.2,.04,.2,tahtaMat,0,1.32,-.3));const sapka=new THREE.
Group;sapka.position.set(-.3,1.36,-.3);const sapkaMat=M("#23395B",{roughness:.75}),kenar=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.02,20),sapkaMat)),tepe=golgeli(new THREE.Mesh(new THREE.
CylinderGeometry(.085,.095,.12,18),sapkaMat));tepe.position.y=.07;const serit=new THREE.Mesh(new THREE.CylinderGeometry(.097,.097,.025,18),M("#B24A5A"));serit.position.y=.025,sapka.add(kenar,tepe,serit);
const cerceve=new THREE.Group;cerceve.position.set(.25,1.36,-.32),cerceve.rotation.x=-.12,cerceve.add(kutu(.26,.3,.03,pirinc,0,0,0));const resim=new THREE.Mesh(new THREE.PlaneGeometry(.19,.22),M("#8FB\
8D8",{roughness:.6}));resim.position.set(0,.15,.017),cerceve.add(resim),magazaKose.add(sapka,cerceve);const tente=tuvalDoku(128,64);for(let k=0;k<8;k++)tente.g.fillStyle=k%2?"#F2D16B":"#5E3B8C",tente.
g.fillRect(k*16,0,16,64);const tenteM=golgeli(new THREE.Mesh(new THREE.PlaneGeometry(1.36,.86),new THREE.MeshStandardMaterial({map:tente.t,roughness:.85,side:THREE.DoubleSide})));tenteM.position.set(0,
2,-.02),tenteM.rotation.x=-Math.PI/2+.36,kulubeFener.position.set(.52,1.62,.16);const levha=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.36),levhaDoku(\u00E7("Ma\u011Faza"),"#3A2355","#FFE3A0","#D9B865"));
levha.position.set(0,2.44,-.22),levha.rotation.x=-.32,magazaKose.add(tenteM,kulubeFener,levha,kutu(.03,.4,.03,tahtaKoyu,-.45,2.02,-.3),kutu(.03,.4,.03,tahtaKoyu,.45,2.02,-.3))}sahne.add(magazaKose);const dokunmaMat=new THREE.
MeshBasicMaterial({visible:!1}),dokunmaKutusu=(gx,gy,gz,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(gx,gy,gz),dokunmaMat);return m.position.set(0,gy/2,z),m};butikKose.add(dokunmaKutusu(1.9,2.3,1.3,
-.05)),magazaKose.add(dokunmaKutusu(1.35,2.65,.95,-.05));const tiklanir=[{nesne:butikKose,git:"butik"},{nesne:magazaKose,git:"magaza"},{nesne:panoM,git:"pano"}],kalabalik=kalabalikKur(THREE,26);sahne.
add(kalabalik.grup);let kalabalikAnahtar="";const tezgahNoktasi=(i,lx,lz)=>{const[x,z,yon]=CARSI_TEZGAH[i];return[x+Math.cos(yon)*lx+Math.sin(yon)*lz,z-Math.sin(yon)*lx+Math.cos(yon)*lz]};function kisileriYaz(){
const liste=[];tezgahlar.forEach((t,i)=>{if(!t.urun||!t.ilanVar)return;const yan=saticiYani(i),[x,z]=t.model?tezgahNoktasi(i,yan*MODEL_SATICI[0],MODEL_SATICI[1]):tezgahNoktasi(i,0,-.62);liste.push({x,
z,yon:CARSI_TEZGAH[i][2]-(t.model?yan*.35:0),eylem:"bekle",olcek:.9,tip:"esnaf",giysi:CARSI_TENTE[(i+3)%8],faz:i*.21})}),d.alisveris.slice(0,6).forEach((a,k)=>{const i=tezgahlar.findIndex(t=>t.urun===
a.asset),[x0,z0]=i<0?[0,-.8]:tezgahlar[i].model?tezgahNoktasi(i,-.3,.95):tezgahNoktasi(i,0,.75),yan=x0<0?-1:1,ara=a.yabanci?[-3.9,.9]:[yan*(1.2+k%3*.14),.95],cikis=a.yabanci?[-KG/2+2.3,2]:[ara[0],KD/2-
.2];liste.push({eylem:"tasi",yol:[[x0,z0],ara,cikis,ara,[x0,z0]],hiz:.5,olcek:.85,tip:"isci",giysi:"#8B6B4A",faz:k*.29})});for(let k=0;k<Math.min(10,d.musteri);k++){const a=k/10*Math.PI*2,rr=1+k%3*.15,
yol=Array.from({length:13},(_,j)=>{const b=a+j/12*Math.PI*2*(k%2?1:-1);return[Math.cos(b)*rr*1.5,.7+Math.sin(b)*rr*.95]});liste.push({eylem:"yuru",yol,hiz:.32+k%4*.05,olcek:.85,faz:k*.137})}const ka=JSON.
stringify(liste.map(x=>[x.x,x.z,x.eylem,x.yol?.[0]]));ka!==kalabalikAnahtar&&(kalabalikAnahtar=ka,kalabalik.yaz(liste))}const fp=figurParcasi(THREE),figur=fp.grup;figur.scale.setScalar(.78),figur.visible=
!1,sahne.add(figur);const benHalka=new THREE.Mesh(new THREE.RingGeometry(.26,.34,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:"#E2B54A",transparent:!0,opacity:.9,depthWrite:!1}));benHalka.
visible=!1,sahne.add(benHalka);const BEN_GIRIS=[.6,KD/2+.6],BEN_HIZ=1.4;let benYol=null,benYolI=0,benYon=Math.PI,benYonHedef=Math.PI,benIlk=!0,benAnahtar="";function benYeri(){const i=tezgahlar.findIndex(
t=>t.urun&&t.urun===d.secili);return i<0?{yer:[1.05,2.35],yon:Math.PI*.85}:{yer:tezgahNoktasi(i,.32,1),yon:CARSI_TEZGAH[i][2]+Math.PI}}function benYolu(a,b){const on=a[1]>1.3&&b[1]<1.3?[b[0]<0?-1.25:1.25,
1.2]:null,s=on??a,[cx,cz]=[0,.75],dx=b[0]-s[0],dz=b[1]-s[1],L2=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((cx-s[0])*dx+(cz-s[1])*dz)/L2)),yakin=Math.hypot(s[0]+dx*u-cx,s[1]+dz*u-cz)<1.05;return[a,...on?[
on]:[],...yakin?[[s[0]+b[0]<0?-.5:.5,-.55]]:[],b]}function benYaz(){const ben=d.ben;if(figur.visible=benHalka.visible=!!ben,!ben)return;fp.kur({anahtar:ben.anahtar,ad:ben.ad,gorunus:ben.gorunus,ulke:ben.
ulke,rutbe:ben.rutbe,ek:null});const{yer,yon}=benYeri(),k=JSON.stringify(yer);k===benAnahtar&&!benIlk||(benAnahtar=k,benYonHedef=yon,benIlk&&(figur.position.set(BEN_GIRIS[0],0,BEN_GIRIS[1]),benIlk=!1),
hareketAzalt?(figur.position.set(yer[0],0,yer[1]),benYol=null,benYon=yon):(benYol=benYolu([figur.position.x,figur.position.z],yer),benYolI=0))}function benGuncelle(dt,t){if(!figur.visible)return;if(benYol){
let kalan=Math.min(dt,.25)*BEN_HIZ;for(;benYol&&kalan>0;){const[hx,hz]=benYol[benYolI+1],dx=hx-figur.position.x,dz=hz-figur.position.z,u=Math.hypot(dx,dz);u>.001&&(benYon=aciYaklas(benYon,Math.atan2(dx,
dz),Math.min(1,dt*9))),u<=kalan?(figur.position.x=hx,figur.position.z=hz,kalan-=u,++benYolI>=benYol.length-1&&(benYol=null)):(figur.position.x+=dx/u*kalan,figur.position.z+=dz/u*kalan,kalan=0)}}else benYon=
aciYaklas(benYon,benYonHedef,Math.min(1,dt*6));figur.rotation.y=benYon,benHalka.position.set(figur.position.x,.02,figur.position.z);const ad=benYol?"yuru":"bekle",s=fp.eylemSuresi(ad)||2;fp.pozla(ad,t%
s/s,t,hareketAzalt,!hareketAzalt),hareketAzalt||fp.canli(t)}const aciYaklas=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u,KAMYON_OLCEK=2.2/1.9,MODEL_KASA=.437*KAMYON_OLCEK,kamyon=new THREE.Group,
bayrakMat=new THREE.MeshStandardMaterial({color:"#C65A3B",side:THREE.DoubleSide,roughness:.7}),bayrak=new THREE.Mesh(new THREE.PlaneGeometry(.5,.32),bayrakMat),direk=golgeli(new THREE.Mesh(new THREE.BoxGeometry(
.03,1,.03).translate(0,.5,0),demir)),kamyonSandiklar=new THREE.Group,kamyonGovde=new THREE.Group;kamyonGovde.rotation.y=Math.PI,kamyon.add(kamyonGovde,bayrak,direk,kamyonSandiklar),modelli.kur(kamyonGovde,
"yol_kamyon",k=>{k.add(kutu(.9,.62,.8,M("#C65A3B"),.55,.22,0),kutu(1.3,.75,.86,M("#E9E0CE"),-.55,.22,0)),k.add(kutu(.5,.28,.82,new THREE.MeshStandardMaterial({color:"#A9D8EE",roughness:.2}),.68,.56,0));
for(const[x,z]of[[.6,-.42],[.6,.42],[-.75,-.42],[-.75,.42]]){const t=golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.12,14),M("#2E2A26")));t.rotation.x=Math.PI/2,t.position.set(x,.2,z),k.add(
t)}},m=>{kamyonSandiklar.position.set(m?.47:.55,m?MODEL_KASA:.98,0),direk.position.set(m?-.08:.04,m?MODEL_KASA:.97,0),direk.scale.y=m?1.25:.75,bayrak.position.set(m?.18:.3,m?1.55:1.45,.02)},KAMYON_OLCEK),
kamyon.rotation.y=-.15,kamyon.visible=!1,sahne.add(kamyon);const KAMYON_DUR=new THREE.Vector3(-KG/2+1.15,0,2.42),KAMYON_GEL=new THREE.Vector3(-KG/2-3.5,0,2.42);let kamyonAnahtar="",kamyonBas=0;const karis=(a,b,t)=>"\
#"+[0,2,4].map(i=>Math.round(parseInt(a.slice(1+i,3+i),16)*(1-t)+parseInt(b.slice(1+i,3+i),16)*t).toString(16).padStart(2,"0")).join(""),lambaIsik=new THREE.PointLight("#FFD08A",0,16,1.4);lambaIsik.position.
set(0,3.2,0),sahne.add(lambaIsik);function geceUygula(){const g=d.gece??0;gunes.intensity=2.2*(1-g*.85),yari.intensity=(1.25-g*.42)*ISIK.yari;const yan=g>.45?Math.min(1,(g-.45)/.3):0;lambaIsik.intensity=
yan*3.2;for(const t of tezgahlar)t.fener.material.emissiveIntensity=t.urun?yan*1.8:0;kulubeFener.material.emissiveIntensity=yan*1.8,kasaEkran.emissiveIntensity=.55+yan*.6,su.material.color.set(karis("\
#5FA8C8","#2C4C66",g))}function yaz(){tezgahlar.forEach((t,i)=>{const u=d.urunler[i]??null;t.urun=u?.asset??null,t.ilanVar=(u?.miktar??0)>0,t.g.visible=!0;const n=u?kademe(u.miktar,4):0;if(t.n!==n||t.
sandikUrun!==t.urun){t.n=n,t.sandikUrun=t.urun,t.sandiklar.clear();for(let k2=0;k2<n;k2++)t.sandiklar.add(sandik(t.urun.split("@")[0],-.54+k2*.36,.82,.02))}t.vurgu.visible=!!t.urun&&t.urun===d.secili}),
panoCiz(),kisileriYaz(),benYaz();const k=d.kamyon,ka=k?`${k.ulke}|${k.asset}|${k.at}`:"";if(ka!==kamyonAnahtar&&(kamyonAnahtar=ka,kamyon.visible=!!k,k)){bayrakMat.color.set(ulkeRenk(k.ulke)),kamyonSandiklar.
clear();for(let i=0;i<3;i++)kamyonSandiklar.add(sandik(k.asset.split("@")[0],-.32+i*.32,0,0,.3));kamyonBas=performance.now()}geceUygula(),kapEl&&Object.assign(kapEl.dataset,{tezgah:String(tezgahlar.filter(
t=>t.urun).length),hamal:String(Math.min(6,d.alisveris.length)),musteri:String(Math.min(10,d.musteri)),kamyon:k?k.ulke:"",secili:d.secili??"",ben:d.ben?"1":"0"}),kirli=!0}const YON=new THREE.Vector3(0,
.72,1).normalize(),YON_DAR=new THREE.Vector3(0,1.05,1).normalize();let odakX=[-1,1],odakUst=.95;function kameraKur(){kamera.aspect=w/h,kamera.clearViewOffset();const pay=Math.max(.2,(odakX[1]-odakX[0])/
2),mer=(odakX[0]+odakX[1])/2,dar=w*pay/h<1.5,[x0,x1]=dar?[-3.9,3.9]:[-KG/2,KG/2],n=[[x0,-.14,KD/2],[x1,-.14,KD/2],[x0,2,-KD/2],[x1,2,-KD/2],[0,3.45,-KD/2+.25]].map(([x,y,z])=>new THREE.Vector3(x,y,z));
kameraSigdir(THREE,kamera,n,dar?YON_DAR:YON,{x:.97*pay,ust:odakUst,alt:-.95}),Math.abs(mer)>.001&&kamera.setViewOffset(w,h,-mer/2*w,0,w,h),kirli=!0}const isin=new THREE.Raycaster,imlec=new THREE.Vector2;
tuval.addEventListener("pointerup",e=>{if(!etkinMi())return;const rr=tuval.getBoundingClientRect();imlec.set((e.clientX-rr.left)/rr.width*2-1,-((e.clientY-rr.top)/rr.height)*2+1),isin.setFromCamera(imlec,
kamera);let o=isin.intersectObjects([...tiklanir.map(x=>x.nesne),...tezgahlar.filter(t=>t.urun).map(t=>t.g)],!0)[0]?.object;for(;o&&o!==sahne;){const k=tiklanir.find(x=>x.nesne===o);if(k){tepkiVer(k.nesne),
dinleyici.sec?.(k.git);return}const t=tezgahlar.find(x=>x.g===o);if(t){tepkiVer(t.g),dinleyici.sec?.(t.urun);return}o=o.parent}});const fareS=sahneFare3b(THREE,{tuval,kamera,sahne,kirlet:()=>{kirli=!0},
ad:h2=>dinleyici.fareAdi?.(h2.git),bul:isin2=>{const l=[...tiklanir,...tezgahlar.filter(t2=>t2.urun).map(t2=>({nesne:t2.g,git:t2.urun}))],t=fareSahibi3b(isin2.intersectObjects(l.map(x=>x.nesne),!0)[0],
l,sahne);return t&&{anahtar:t.git,git:t.git,nesneler:[t.nesne]}}});let tepki=null;function tepkiVer(o){hareketAzalt||!o||(tepki&&tepki.o!==o&&tepki.o.scale.copy(tepki.s),tepki={o,t0:performance.now(),
s:tepki?.o===o?tepki.s:o.scale.clone()},kirli=!0)}function tepkiGuncelle(p){if(!tepki)return;const k=(p-tepki.t0)/520,{o,s:s0}=tepki;if(k>=1){o.scale.copy(s0),tepki=null;return}const y=1-.07*Math.sin(
Math.min(1,k*2.2)*Math.PI)+.04*Math.sin(Math.max(0,k*2.2-1)/1.2*Math.PI);o.scale.set(s0.x*(1+(1-y)*.5),s0.y*y,s0.z*(1+(1-y)*.5))}const _m=new THREE.Vector3,api={get etiket(){return \u00E7("Canl\u0131 \xE7ar\u015F\u0131\
 (3B): tezg\xE2hlar, fiyat panosu, al\u0131\u015Fveri\u015Fler")},sahne,kamera,surekli:!0,get kareMs(){return!gorunur||hareketAzalt?1e3:telefon()?50:33},dinle(ad,fn){dinleyici[ad]=fn},fare:fareS.fare,
fareBirak:fareS.fareBirak,kapBagla(el){kapEl=el??null,benIlk=!0,gozcu?.disconnect(),gozcu=null,kapEl&&typeof IntersectionObserver<"u"&&(gozcu=new IntersectionObserver(g=>{gorunur=g.some(x=>x.isIntersecting),
kirli=!0}),gozcu.observe(kapEl)),kirli=!0},get durum(){return{tezgah:tezgahlar.filter(t=>t.urun).length,hamal:Math.min(6,d.alisveris.length),musteri:Math.min(10,d.musteri),kamyon:d.kamyon?.ulke??"",ben:d.
ben?"1":"0"}},get cizimSayisi(){let n=0;return sahne.traverseVisible(o=>{o.isMesh&&n++}),n},yerEkran(git){const n=tiklanir.find(x=>x.git===git)?.nesne??tezgahlar.find(t=>t.urun&&t.urun===git)?.g??null;
if(!n)return null;const m=new THREE.Box3().setFromObject(n).getCenter(_m).project(kamera);return{x:Math.round((m.x*.5+.5)*w),y:Math.round((-m.y*.5+.5)*h),disarida:m.z>1||Math.abs(m.x)>1||Math.abs(m.y)>
1}},get tepki(){return tepki?tiklanir.find(x=>x.nesne===tepki.o)?.git??tezgahlar.find(t=>t.g===tepki.o)?.urun??null:null},durumYaz(y){d={...d,...y},yaz()},kalite(k,golgeAcik=k!=="dusuk"){gunes.castShadow=
golgeAcik,modelli.kalite(k),kirli=!0},boyut(gen,yuk){w=gen,h=yuk,kameraKur()},odak(x0=-1,x1=1,ust=.95){const y=[Math.max(-1,x0),Math.min(1,x1)],u=Math.max(.2,Math.min(.95,ust));y[0]===odakX[0]&&y[1]===
odakX[1]&&u===odakUst||(odakX=y,odakUst=u,kameraKur())},tonlama:ISIK.tonlama,pozlama:ISIK.pozlama,etkinlestir(acik){acik&&(sahne.environment=cizici.ortam(ISIK.ortam),ortamPayi(sahne,ISIK.ortamPay),kirli=
!0)},guncelle(dt,t){if(gorunur){if(fareS.guncelle(dt,hareketAzalt)&&(kirli=!0),hareketAzalt||(kalabalik.guncelle(t),fiskiye.scale.set(1,1+Math.sin(t*5)*.15,1),bayrak.rotation.y=Math.sin(t*3)*.25),benGuncelle(
dt,t),tepkiGuncelle(performance.now()),kamyon.visible){const u=hareketAzalt?1:Math.min(1,(performance.now()-kamyonBas)/3e3);kamyon.position.lerpVectors(KAMYON_GEL,KAMYON_DUR,1-Math.pow(1-u,3))}kirli=!0}},
cizilmeli(){const c=kirli;return kirli=!1,c}};return kuruldu=!0,api}Parcalar.tamam("uc_66_carsi3b","2027-01-01-81ecfb07-e13b42f3");
