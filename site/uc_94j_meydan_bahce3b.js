// Civora istemcisi 2026-12-28-92fd4ee1-7f39cbe0 (uc_94j_meydan_bahce3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanBahceKur(THREE,Y,meydanYuva,meydanModeli){const turler={cinar:{boy:[5.4,6,3.8],kabuk:"#987456",renk:["#39622e","#618739","#8fab47","#b4c963"]},ihlamur:{boy:[4.6,5.6,3.7],kabuk:"#765337",
renk:["#28573c","#438049","#70a647","#b5c758"]},servi:{boy:[2.3,5.8,2.3],kabuk:"#755234",renk:["#164039","#275f49","#427d54","#77a963"]},zeytin:{boy:[4.6,4.5,3],kabuk:"#846752",renk:["#435b43","#69866\
1","#95a765","#bdca8e"]}};function turSec(d,i){const b=d.bolge??"";return/^(TUR-(EGE|AKD)|GRC-(01|03))$/.test(b)?["zeytin","servi","cinar","zeytin"][i]:b.startsWith("GRC-")||!b&&/^GRC$/.test(d.ulke)?[
"servi","cinar","zeytin","ihlamur"][i]:b==="TUR-KAR"||b==="TUR-DAN"?["ihlamur","cinar","ihlamur","servi"][i]:b==="TUR-GDA"?["cinar","zeytin","servi","zeytin"][i]:b==="TUR-ICA"?["cinar","servi","ihlamu\
r","cinar"][i]:["cinar","ihlamur","servi","cinar"][i]}const zaman={value:0},bitki=new THREE.MeshStandardMaterial({vertexColors:!0,roughness:.91,envMapIntensity:.48}),yuzey=new THREE.MeshStandardMaterial(
{vertexColors:!0,roughness:.16,metalness:.23,envMapIntensity:1.26}),akinti=new THREE.MeshStandardMaterial({vertexColors:!0,roughness:.21,metalness:.08,emissive:"#509caa",emissiveIntensity:.32,envMapIntensity:.86});
for(const[tur,m]of[bitki,yuzey,akinti].entries())m.userData.meydanBahce=!0,m.customProgramCacheKey=()=>"meydan-bahce",m.onBeforeCompile=s=>{s.uniforms.mBahceT=zaman,s.uniforms.mBahceTur={value:tur},s.
vertexShader=`uniform float mBahceT;
uniform int mBahceTur;
`+s.vertexShader.replace(/#include <beginnormal_vertex>/,`$&
          vec3 bahceKayma = vec3(0.0);
          if (mBahceTur == 0) {
            float salinim = sin(mBahceT * 1.37 + modelMatrix[3].x + position.y * 0.62);
            float esinti = sin(mBahceT * 2.13 + position.z * 1.6 + position.x * 1.2);
            bahceKayma.xz = vec2(0.063 * salinim + 0.028 * esinti, 0.037 * esinti) * smoothstep(2.55, 5.7, position.y);
          } else if (mBahceTur == 1) {
            vec2 p = position.xz;
            float r = length(p);
            float halka = 12.0 * r - mBahceT * 3.1;
            float dalga = dot(vec2(4.8, 7.3), p) + mBahceT * 2.3;
            vec2 egim = p / max(r, 0.02) * (0.14 * cos(halka)) + vec2(0.055, 0.082) * cos(dalga);
            objectNormal = normalize(vec3(-egim.x, 1.0, -egim.y));
            vColor.rgb *= 1.0 + 0.12 * sin(halka + sin(dalga));
            bahceKayma.y = 0.012 * (sin(halka) + sin(dalga));
          } else {
            vColor.rgb *= 1.0 + 0.24 * sin(21.0 * position.y + mBahceT * 8.5);
          }`).replace(/#include <begin_vertex>/,`$&
          transformed += bahceKayma;`)};const yukari=new THREE.Vector3(0,1,0),tam=Math.PI*2,kucuk=new THREE.IcosahedronGeometry(1,0),iri=new THREE.IcosahedronGeometry(1,1),kutu=new THREE.BoxGeometry(1,
1,1),cubuk=new THREE.CylinderGeometry(1,1,1,7,1,!0);function derle(){const noktalar=[],normaller=[],renkler=[],indis=[],p=new THREE.Vector3,n=new THREE.Vector3,yon=new THREE.Vector3,q=new THREE.Quaternion,
e=new THREE.Euler,renk=new THREE.Color;function ekle(g,c,x,y,z,a,b,h,aci=0,daralma=0){const ilk=noktalar.length/3,{position,normal}=g.attributes;typeof aci=="number"?q.setFromEuler(e.set(0,aci,0)):q.setFromUnitVectors(
yukari,aci),renk.set(c);for(let i=0;i<position.count;i++){p.fromBufferAttribute(position,i);const f=1-p.y*daralma;p.set(p.x*a*f,p.y*b,p.z*h*f).applyQuaternion(q),noktalar.push(x+p.x,y+p.y,z+p.z),n.fromBufferAttribute(
normal,i),n.set(n.x/a,n.y/b,n.z/h).normalize().applyQuaternion(q),normaller.push(n.x,n.y,n.z);const isik=.87+.24*Math.max(-1,Math.min(1,p.y/b))+.11*n.y;renkler.push(renk.r*isik,renk.g*isik,renk.b*isik)}
if(g.index)for(const i of g.index.array)indis.push(ilk+i);else for(let i=0;i<position.count;i++)indis.push(ilk+i)}function dal(c,a,b,r,daralma=.4){yon.subVectors(b,a);const uzun=yon.length();ekle(cubuk,
c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,uzun,r,yon.normalize(),daralma)}function bitir(){const geo=new THREE.BufferGeometry;return geo.setAttribute("position",new THREE.Float32BufferAttribute(noktalar,
3)),geo.setAttribute("normal",new THREE.Float32BufferAttribute(normaller,3)),geo.setAttribute("color",new THREE.Float32BufferAttribute(renkler,3)),geo.setIndex(indis),geo}return{ekle,dal,bitir}}function agacSekli(tur,kalite,i){
const{ekle,dal,bitir}=derle(),r=rastgele(631+277*i),sik=kalite==="yuksek"&&typeof bilgisayar=="function"&&bilgisayar(),dusuk=kalite==="dusuk",yuksek=kalite==="yuksek",tac=dusuk?kucuk:iri,{renk,kabuk}=turler[tur],
zeytin=tur==="zeytin",servi=tur==="servi",kiremit=zeytin||servi,halka=new THREE.CylinderGeometry(1,1,1,dusuk?12:20);ekle(halka,"#826144",0,.055,0,1,.11,1),ekle(halka,kiremit?"#cb7a4c":"#d8bd94",0,.23,
0,.94,.32,.94,0,-.08),ekle(halka,kiremit?"#f1a868":"#f6d8a6",0,.39,0,1,.11,1),ekle(halka,"#563920",0,.44,0,.88,.03,.88);const cicek=kiremit?["#dc5d84","#ffd4ca","#f482a7"]:["#fe9b3b","#ef5034","#fee59\
9"];for(let j=0;j<16;j++){const a=tam*j/16,x=Math.sin(a),z=Math.cos(a);dusuk||ekle(kutu,"#9c6b45",x*.94,.23,z*.94,.017,.22,.05,a),ekle(kucuk,renk[j%2],x*.62,.51,z*.62,.28,.16+r()*.19,.36,a);const y=.69+
r()*.13;ekle(kucuk,cicek[j%3],x*.73,y,z*.73,.105,.095,.108,a),dusuk||(ekle(kucuk,cicek[(j+1)%3],x*.85,y-.05,z*.85,.07,.06,.08),ekle(kucuk,"#739349",x*.93,.5-r()*.11,z*.93,.11,.17,.12,a))}const v=(x,y,z)=>new THREE.
Vector3(x,y,z),cember=(a,y,yaricap)=>v(Math.sin(a)*yaricap,y,Math.cos(a)*yaricap),dip=v(0,.42,0),dirsek=v(zeytin?.19:.03,1.27,.03),ayrim=v(zeytin?-.09:-.02,zeytin?1.86:2.2,0),cap=servi?.14:zeytin?.26:
.23;dal(kabuk,dip,dirsek,cap*1.08),dal(kabuk,dirsek,ayrim,cap*.84),ekle(kucuk,kabuk,dirsek.x,dirsek.y,dirsek.z,cap,.3,cap);let onceki=dip;for(let j=0;j<(dusuk?9:20);j++){const h=j/(dusuk?9:20),a=h*9,yaprak=cember(
a,.58+h*1.27,cap*(1.24-h*.58));yaprak.x+=dirsek.x*Math.sin(h*Math.PI),dal("#567336",onceki,yaprak,.019),ekle(kucuk,renk[1+j%2],yaprak.x,yaprak.y,yaprak.z,.13,.09,.08,a),onceki=yaprak}if(servi)for(let j=0;j<
9;j++){const h=j/8,yaricap=.84*(1-.78*h*h);ekle(tac,renk[j<2?0:j<7?1:2],0,2.12+h*4.02,0,yaricap,.73,yaricap,j,.28);for(let n=0;n<(sik?9:dusuk?3:6);n++){const a=n*2.4+j,p=cember(a,2.21+h*3.97+r()*.21,yaricap*
.81);ekle(kucuk,renk[1+n%2],p.x,p.y,p.z,yaricap*.32,.58,yaricap*.34,a,.48)}}else{const gen=zeytin?1.37:tur==="cinar"?1.44:1.04,yuk=zeytin?2.8:3.45;for(let j=0;j<11;j++){const a=j*2.4,alt=j<7,u=cember(
a,yuk+(alt?0:zeytin?.7:1.05)+r()*.42,gen*(alt?1:.55)),ara=cember(a+.22,u.y-.66,gen*.58);dal(kabuk,ayrim,ara,.115,.87),dal(kabuk,ara,u,.065,.76);const h=zeytin?.57:.98,b=alt?j%2:1+j%2;ekle(tac,renk[b],
u.x,u.y,u.z,1.04,h,1.02,a);for(let n=0;n<(sik?13:dusuk?3:yuksek?9:6);n++){const p=cember(a+n*2.4,.03+r()*h*.67,.6+r()*.18).add(u);ekle(kucuk,renk[Math.min(3,b+1+n%2)],p.x,p.y,p.z,.42,h*.48,.46,a),yuksek&&
ekle(kucuk,renk[3],p.x+.2,p.y+.21,p.z,.13,.12,.14,a)}}}return bitir()}const son=[];function agac(grup,d,kalite,i){const[x,z]=Y.agac[i],tur=turSec(d,i),ad="meydan_"+tur,yer=meydanYuva(ad,grup,turler[tur].
boy,x,0,z,i*1.7);if(yer){const ortak=kalite==="dusuk"?null:meydanModeli?.("meydan_agac");if(ortak)yer.userData.model=ortak.userData.model,yer.add(ortak.clone());else{const anahtar=tur+"/"+kalite+"/"+(typeof bilgisayar==
"function"&&bilgisayar());son[i]?.anahtar!==anahtar&&(son[i]={anahtar,geo:agacSekli(tur,kalite,i)});const m=new THREE.Mesh(son[i].geo,bitki);m.receiveShadow=m.castShadow=!0,yer.add(m)}}const kok=yer??
grup.children[grup.children.length-1];kok.userData.meydanAgac=!0,kok.userData.tur=tur}let serpinti=null;const damlaGeometri=new THREE.IcosahedronGeometry(1,0);damlaGeometri.setAttribute("color",new THREE.
BufferAttribute(new Float32Array(damlaGeometri.attributes.position.count*3).fill(1),3));const damla=new THREE.Matrix4;function guncelle(t){if(zaman.value=t,!serpinti)return;const{im,izler}=serpinti;for(let i=0;i<
izler.length;i++){const p=izler[i],u=(p.bas+t*p.hiz)%1,r=p.r+p.mesafe*u,y=p.y+u*(p.son-p.y)+p.yuk*4*u*(1-u),sy=p.boy*(1+Math.abs(1-2*u));damla.makeScale(p.boy,sy,p.boy),damla.setPosition(r*p.x,y,r*p.z),
im.setMatrixAt(i,damla)}im.instanceMatrix.needsUpdate=!0}function bordur(grup,R,dusuk,model,tepe){const halka=meydanYuva("meydan_havuz_borduru",grup,[2*R+.56,.53,2*R+.56],0,0,0,0);if(!halka)return;const{
ekle,bitir}=derle(),govde=new THREE.CylinderGeometry(1,1,1,48,1,!0),kama=kutu.clone(),p=kama.attributes.position;for(let j=0;j<p.count;j++)p.setX(j,p.getX(j)*(1+p.getZ(j)*.13));const tas=["#eddbb6","#\
e1cda4","#f2deb9","#e5c8a1"];ekle(govde,"#b38259",0,.061,0,R+.21,.12,R+.21),ekle(govde,"#cda370",0,.17,0,R+.16,.12,R+.16),ekle(govde,"#19868b",0,.3,0,R+.14,.16,R+.14),ekle(govde,"#ae784f",0,.407,0,R+.19,
.078,R+.19);for(let j=0;j<48;j++){const a=(j+.5)*tam/48,x=Math.sin(a),z=Math.cos(a);ekle(kama,tas[j%4],x*R,.485,z*R,.508,.09,.51,a),(!dusuk||j%2===0)&&ekle(kucuk,"#f6de9c",x*(R+.145),.3,z*(R+.145),.124,
.075,.041,a),!model&&j%2===0&&(ekle(kucuk,"#e3c28e",x*.81,.84,z*.81,.092,.48,.11,a),ekle(kutu,j%4?"#3a868c":"#368082",x*1.68,1.58,z*1.68,.405,.083,.035,a))}!model&&tepe>2&&ekle(govde,"#338388",0,tepe-
.04,0,1,.096,1);const m=new THREE.Mesh(bitir(),bitki);m.receiveShadow=!0,halka.add(m)}function havuz(grup,R,tepe,kalite,model){const dusuk=kalite==="dusuk",yuksek=kalite==="yuksek",geo=new THREE.RingGeometry(
.12,R-.24,dusuk?48:80,dusuk?14:28).rotateX(-Math.PI/2),konum=geo.attributes.position,renk=[],derin=new THREE.Color("#237988"),acik=new THREE.Color("#58cfc9"),c=new THREE.Color;for(let i=0;i<konum.count;i++){
const r2=Math.hypot(konum.getX(i),konum.getZ(i));c.copy(derin).lerp(acik,Math.min(1,Math.max(0,(r2-.6)/2),(R-.24-r2)*2.7)),renk.push(c.r,c.g,c.b)}geo.setAttribute("color",new THREE.Float32BufferAttribute(
renk,3));const su=new THREE.Mesh(geo,yuzey);su.position.y=.36,su.receiveShadow=!0,grup.add(su);const{ekle,dal,bitir}=derle(),izler=[],r=rastgele(181),tepeY=model?3.45:tepe,katY=model?2.77:tepe,altY=model?
1.27:1.62,tas=new THREE.CylinderGeometry(1,1,1,36);ekle(tas,"#59bdc6",0,altY,0,model?1.66:1.63,.037,model?1.66:1.63),tepe>2&&ekle(tas,"#71cfda",0,katY,0,.93,.037,.93);function jet(adet,bas,son2,basR,sonR,yuk,kalinlik){
for(let j=0;j<adet;j++){const a=(j+.5)*tam/adet,x=Math.sin(a),z=Math.cos(a),N=dusuk?6:10,nokta=u=>{const yaricap=basR+(sonR-basR)*u;return new THREE.Vector3(x*yaricap,bas+(son2-bas)*u+yuk*4*u*(1-u),z*
yaricap)};let onceki=nokta(0);for(let k=1;k<=N;k++){const p=nokta(k/N);dal(k<N/2?"#98e7ed":"#60bccb",onceki,p,kalinlik,0),onceki=p}ekle(kucuk,"#e0f8f2",onceki.x,son2+.022,onceki.z,.12,.069,.16,a);for(let k=0;k<
(dusuk?2:yuksek?7:4);k++)izler.push({bas:r(),hiz:1.05+r()*.52,x,z,r:basR,mesafe:sonR-basR+r()*.2,y:bas,son:son2,yuk:yuk+r()*.18,boy:.024+r()*.024})}}jet(dusuk?4:7,tepeY,katY,0,.72,.85,.042),tepe>2&&jet(
dusuk?4:8,katY,altY,.92,1.45,.44,.029),jet(dusuk?6:12,altY,.36,model?1.66:1.61,2.53,.47,.037),grup.add(new THREE.Mesh(bitir(),akinti)),serpinti?.im.dispose();const im=new THREE.InstancedMesh(damlaGeometri,
akinti,izler.length);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage),im.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,2.3,0),3.6),serpinti={im,izler},guncelle(zaman.value),grup.add(im),bordur(
grup,R,dusuk,model,tepe)}function cesme(grup,model){const{ekle,dal,bitir}=derle(),bas=model?.86:.72,son2=model?.54:.31,z=model?.295:.28;let onceki=new THREE.Vector3(0,bas,z);for(let i=1;i<=8;i++){const u=i/
8,p=new THREE.Vector3(0,bas-u*u*(bas-son2),z+u*.072);dal(i<4?"#a9eeff":"#70ced8",onceki,p,.029,0),onceki=p}ekle(kutu,"#50bec5",0,son2,z,.86,.014,.212),ekle(kucuk,"#dcfdf8",0,son2+.014,z+.072,.066,.046,
.043);const su=new THREE.Mesh(bitir(),akinti);su.position.set(Y.cesme.x,.02,Y.cesme.z),su.rotation.y=Y.cesme.yon,grup.add(su)}return{agac,havuz,cesme,guncelle}}Parcalar.tamam("uc_94j_meydan_bahce3b","\
2026-12-28-92fd4ee1-7f39cbe0");
