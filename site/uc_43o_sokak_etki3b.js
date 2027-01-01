// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43o_sokak_etki3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakEtkiKur(THREE,sahne,takim,ben){const T=THREE,orta=new T.Object3D,bas=new T.Vector3,son=new T.Vector3,eksen=new T.Vector3(0,0,1),renk=new T.Color,beyaz=new T.Color(16777215),aydinlik=new T.
PointLight(16757349,0,6,1.7);sahne.add(aydinlik);function kume(geo,m,n){const k=new T.InstancedMesh(geo,m,n);return k.frustumCulled=!1,k.instanceMatrix.setUsage(T.DynamicDrawUsage),k.count=0,sahne.add(
k),k}function ekle(k,boya){k.count>=k.instanceMatrix.count||(orta.updateMatrix(),k.setMatrixAt(k.count,orta.matrix),boya&&k.setColorAt(k.count,boya),k.count++)}const iz=kume(new T.BoxGeometry(1,1,1),new T.
MeshBasicMaterial({color:16777215,transparent:!0,opacity:.72,depthWrite:!1,blending:T.AdditiveBlending}),48),kesit=new T.CylinderGeometry(.45,.5,1,6),ton=[];for(let i=0;i<kesit.attributes.normal.count;i++){
const n=kesit.attributes.normal,c=n.getY(i)>.9?.16:.78+.27*n.getX(i);ton.push(c,c,c)}kesit.setAttribute("color",new T.Float32BufferAttribute(ton,3));const parcacik=kume(kesit,new T.MeshBasicMaterial({
vertexColors:!0}),160),bomba=kume(new T.IcosahedronGeometry(.107,1),new T.MeshStandardMaterial({color:4277556,emissive:2495759}),12),uyar=kume(new T.RingGeometry(.974,1,90).rotateX(-Math.PI/2),new T.MeshBasicMaterial(
{transparent:!0,depthWrite:!1,opacity:.86,side:T.DoubleSide}),32);function bulut(parlak){const geo=new T.PlaneGeometry(2,2),n=192;return geo.setAttribute("guc",new T.InstancedBufferAttribute(new Float32Array(
n),1).setUsage(T.DynamicDrawUsage)),kume(geo,new T.ShaderMaterial({transparent:!0,depthWrite:!1,blending:parlak?T.AdditiveBlending:T.NormalBlending,vertexShader:`
        attribute float guc;
        varying vec2 yer;
        varying vec4 boya;
        void main() {
          vec4 p=modelViewMatrix*instanceMatrix[3];
          p.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
          yer=position.xy;
          boya=vec4(instanceColor,guc);
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        varying vec2 yer;
        varying vec4 boya;
        void main() {
          float r=length(yer);
          float kor=1.-smoothstep(0.,1.,r);
          #ifdef SICAK
            float yildiz=pow(max(.0001,1.-min(abs(yer.x),abs(yer.y))),27.);
            kor=kor*kor*(1.+yildiz*.92);
            vec3 c=mix(boya.rgb,vec3(1.,.92,.59),smoothstep(.75,1.56,kor));
          #else
            float kenar=sin(yer.x*8.+yer.y*3.)*cos(yer.y*7.-yer.x*2.);
            kor*=.74+.25*kenar;
            vec3 c=boya.rgb;
          #endif
          gl_FragColor=vec4(c,clamp(kor*boya.a,0.,1.));
          #include <colorspace_fragment>
        }`,defines:parlak?{SICAK:1}:{}}),n)}const toz=bulut(!1),alev=bulut(!0);function hale(k,x,y,z,r,oran,boya,yariBoy=r){k.count>=k.instanceMatrix.count||(orta.position.set(x,y,z),orta.scale.set(r,
yariBoy,r),orta.quaternion.identity(),k.geometry.attributes.guc.setX(k.count,oran),ekle(k,renk.setHex(boya)))}const kumeler=[toz,alev,iz,parcacik,bomba,uyar],havuz=Array.from({length:256},()=>({son:-1}));
let sira=0;const ek=(tur,x,y,z,t,omur)=>{const p=havuz[sira++%havuz.length];return p.tur=tur,p.x=x,p.y=y,p.z=z,p.bas=t,p.son=t+omur,p},yuva=new T.Vector3,hiz=new T.Vector3;function ates(id,t,konum){const p=ek(
"alev",konum.x,konum.y,konum.z,t,.04);p.id=id,takim.kovan(id,yuva,hiz);const k=ek("kovan",yuva.x,yuva.y,yuva.z,t,.72);k.dx=hiz.x,k.dy=hiz.y,k.dz=hiz.z}function onAtes(t){const konum=takim.namlu(ben);konum&&
ates(ben,t,konum)}function olay(e,t,yakin=!1,onGosterildi=!1){const x=e.x/100,y=e.y/100,z=e.z/100;if(e.tur==="ates"){const konum=takim.namlu(e.id);if(!konum)return;onGosterildi||ates(e.id,t,konum);const p=ek(
yakin?"yakin":"iz",konum.x,konum.y,konum.z,t,yakin?.2:.16);p.id=e.id,p.dx=x,p.dy=y,p.dz=z}if(e.tur==="cekil"||e.tur==="isabet"||e.tur==="patlama"||e.tur==="ates"&&e.hedef===-1&&y<2){const pat=e.tur===
"patlama",cek=e.tur==="cekil",vur=e.tur==="isabet";pat&&ek("patlama",x,y+.32,z,t,.37);for(let i=0;i<(pat?35:cek?11:4);i++){const a=i*2.399+t*17,n=pat?1.8:cek?.9:.38,parca=pat?i%3!==0:!cek&&i===1,p=ek(
parca?"tas":"toz",x,y+(cek?.24:0),z,t,vur?.12:(parca?.45:.85)*(1+.16*(i%5))*n);p.dx=Math.sin(a)*n*(parca?2:1),p.dy=(.45+.86*(i%5))*n,p.dz=Math.cos(a)*n*(parca?2:1),p.r=n,p.boya=parca?i%2?16757845:7755331:
pat?i%2?6772556:9930876:vur?16768686:13809045}}}function sil(){for(const p of havuz)p.son=-1;sira=0,aydinlik.intensity=0}function ciz(d,t){for(const k of kumeler)k.count=0;aydinlik.intensity=0;for(const a of d.
askerler)if(a.parilti&&a.takim!==d.askerler[ben].takim&&!a.cekilme){const konum=takim.namlu(a.id);if(!konum)continue;bas.copy(konum);const pay=Math.min(1,a.uyari/d.kural.ai.warningSteps),guc=.68+.38*pay+
.09*Math.cos(t*39);hale(alev,bas.x,bas.y,bas.z,.22+.12*pay,guc,16758108),hale(alev,bas.x,bas.y,bas.z,.43+.2*pay,guc,16770221,.057)}for(const b of d.bombalar){orta.quaternion.identity(),orta.scale.setScalar(
1),orta.position.set(b.x/100,Math.max(.1,b.y/100),b.z/100),ekle(bomba);const r=d.kural.bomb.radius/100,kalan=b.kalan/d.kural.bomb.fuse;orta.position.set(b.hedef.x/100,.064,b.hedef.z/100),orta.scale.setScalar(
r),ekle(uyar,renk.setHex(16737325).multiplyScalar(.91+.29*Math.cos(t*(kalan<.25?32:16)))),orta.scale.setScalar(r*kalan),ekle(uyar,renk.setHex(16762733)),hale(alev,b.x/100,Math.max(.14,b.y/100),b.z/100,
.25,.98,16735767)}for(const p of havuz){if(t>=p.son||t<p.bas)continue;const dt=t-p.bas,u=dt/(p.son-p.bas),k=1-u;switch(p.tur){case"alev":{const m=takim.namlu(p.id)??p;hale(alev,m.x,m.y,m.z,.37+.1*k,.75+
.23*k,16749880),hale(alev,m.x,m.y,m.z,.17,1.15,16772520,.11),p.id===ben&&aydinlik.intensity<4*k&&(aydinlik.position.set(m.x,m.y,m.z),aydinlik.intensity=4*k);break}case"yakin":case"iz":{bas.set(p.x,p.y,
p.z),son.set(p.dx,p.dy,p.dz).sub(bas);const l=son.length();if(l<.3)break;son.divideScalar(l);let h=Math.min(l,.4+u*(l+2)),q=Math.min(h,Math.min(5,l*.28+1)*k);const yakin=p.tur==="yakin";if(yakin){const a=d.
askerler[ben],gecis=(a.x/100-bas.x)*son.x+(1.28-bas.y)*son.y+(a.z/100-bas.z)*son.z,enYakin=Math.min(l,Math.max(0,gecis));h=Math.min(l,enYakin+1.4+u*4),q=Math.min(h,(5.6+u*4)*Math.sqrt(k))}orta.position.
copy(bas).addScaledVector(son,h-.5*q);const en=yakin?.007+.012*k:.014;orta.scale.set(en,en,q),orta.quaternion.setFromUnitVectors(eksen,son),renk.set(takim.izRenk(p.id)??16768406);const parlak=.2126*renk.
r+.7152*renk.g+.0722*renk.b;parlak<.52&&renk.lerp(beyaz,(.52-parlak)/(1-parlak)),yakin&&renk.multiplyScalar(Math.min(1.28,2.6*k)),ekle(iz,renk);break}case"patlama":hale(alev,p.x,p.y+.54*u,p.z,.65+Math.
sin(Math.sqrt(u)*Math.PI)*3.4,k*1.24,16746029),aydinlik.intensity<87*k*k&&(aydinlik.position.set(p.x,p.y+.52,p.z),aydinlik.intensity=87*k*k),orta.position.set(p.x,.066,p.z),orta.scale.setScalar(d.kural.
bomb.radius/100*Math.sqrt(u)),ekle(uyar,renk.setHex(16768406).multiplyScalar(k*k));break;case"toz":hale(toz,p.x+p.dx*u,p.y+p.dy*u*.52,p.z+p.dz*u,p.r*(.32+1.6*Math.sqrt(u)),k*.86,p.boya);break;case"kov\
an":case"tas":{const metal=p.tur==="kovan",y=p.y+p.dy*dt-4.9*dt*dt;if(y<0)break;orta.position.set(p.x+p.dx*dt,y,p.z+p.dz*dt),orta.rotation.set(u*7,p.z+u*5,u*13),metal?orta.scale.set(.018,.047,.018):orta.
scale.set(.035*k,.1*k,.032*k),ekle(parcacik,renk.setHex(metal?14461269:p.boya))}}}for(const k of kumeler)k.visible=!!k.count,k.count&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.
needsUpdate=!0),k.geometry.attributes.guc&&(k.geometry.attributes.guc.needsUpdate=!0))}function kapat(){for(const k of kumeler)sahne.remove(k),k.geometry.dispose(),k.material.dispose(),k.dispose();sahne.
remove(aydinlik)}return{ciz,olay,onAtes,sil,kapat}}Parcalar.tamam("uc_43o_sokak_etki3b","2027-01-01-81ecfb07-e13b42f3");
