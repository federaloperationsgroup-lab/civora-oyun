// Civora istemcisi 2026-12-28-2dcd656c-8cc337a3 (uc_40d_doga3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const DOGA_GOK=[{ust:"#3A7FC2",orta:"#86BFE8",ufuk:"#E9F1E6",bulut:"#FFFFFF",uzak:"#93B4C4",yakin:"#86AC80",hat:"#6C935C",gunes:"#FFF3D2"},{ust:"#3B3F7A",orta:"#BE7189",ufuk:"#FFBB7C",bulut:"#FFCDA8",
uzak:"#93748C",yakin:"#77705F",hat:"#50583F",gunes:"#FFC27A"},{ust:"#070D20",orta:"#14203F",ufuk:"#2E3E66",bulut:"#31426A",uzak:"#223053",yakin:"#1B2A40",hat:"#13202C",gunes:"#DCE6FF"}],DOGA_ISIK=[{gok:"\
#D6E8FF",yer:"#75804F",yari:1.7,gunes:"#FFF0D2",guc:2.9},{gok:"#F2BFA6",yer:"#5A5240",yari:1.25,gunes:"#FFB36B",guc:2.1},{gok:"#8FA5DC",yer:"#2E3848",yari:1.25,gunes:"#BFD0FF",guc:.95}],dogaKarisim=gece=>{
const g=Math.max(0,Math.min(1,Number(gece)||0))*2,i=g<1?0:1;return[i,i+1,g-i]};function dogaIsigi(THREE,gece){const[i,j,u]=dogaKarisim(gece),a=DOGA_ISIK[i],b=DOGA_ISIK[j],renk=k=>new THREE.Color(a[k]).
lerp(new THREE.Color(b[k]),u),sayi_=k=>a[k]+(b[k]-a[k])*u;return{gok:renk("gok"),yer:renk("yer"),yari:sayi_("yari"),gunes:renk("gunes"),guc:sayi_("guc")}}function dogaDokusu(THREE,tur,yineleX=1,yineleZ=1){
const c=document.createElement("canvas"),r=rastgele(tur.length*97+5);c.width=c.height=256;const x=c.getContext("2d");if(x.fillStyle=tur==="asfalt"?"#D6D6D8":tur==="cakil"?"#A79F93":"#F1EDE4",x.fillRect(
0,0,256,256),tur==="cakil")for(let i=0;i<1500;i++){const u=r()*256,w=r()*256,b=3+r()*6,t2=Math.round(120+r()*125);for(const dx of u<9?[0,256]:u>247?[0,-256]:[0])for(const dy of w<9?[0,256]:w>247?[0,-256]:
[0])x.fillStyle=`rgb(${t2},${Math.round(t2*.97)},${Math.round(t2*.92)})`,x.beginPath(),x.ellipse(u+dx,w+dy,b,b*(.6+r()*.3),r()*3,0,6.29),x.fill(),x.strokeStyle="rgba(60,54,46,0.5)",x.lineWidth=1,x.stroke()}else{
for(let i=0;i<5200;i++){const t2=r()<.5?255:90;x.fillStyle=`rgba(${t2},${t2},${t2},${tur==="asfalt"?.12:.055})`,x.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}if(tur==="beton"){for(let a=0;a<2;a++)for(let b=0;b<
2;b++)x.fillStyle=`rgba(${r()<.5?"255,250,238":"150,138,120"},${.05+r()*.09})`,x.fillRect(a*128,b*128,128,128);x.strokeStyle="rgba(96,86,70,0.5)",x.lineWidth=2.5;for(const k of[1,129])x.beginPath(),x.
moveTo(k,0),x.lineTo(k,256),x.moveTo(0,k),x.lineTo(256,k),x.stroke()}}const t=new THREE.CanvasTexture(c);return t.colorSpace=THREE.SRGBColorSpace,t.wrapS=t.wrapT=THREE.RepeatWrapping,t.repeat.set(yineleX,
yineleZ),t.anisotropy=typeof bilgisayar=="function"&&bilgisayar()?16:4,t}const DOGA_AGAC={cinar:["meydan_cinar",6,.95],ihlamur:["meydan_ihlamur",5.6,.9],servi:["meydan_servi",5.8,.85],zeytin:["meydan_\
zeytin",4.5,.8]};function doga3bKur(THREE,o={}){const g=new THREE.Group,r=rastgele(o.tohum??404),YAR=o.yaricap??46,UFUK=o.ufuk??44;let kaliteAdi=typeof Gorunum=="object"?Gorunum.kalite():"orta",geceSimdi=-1,
zaman=0;o.kalite&&(kaliteAdi=o.kalite);const kirlet=()=>o.kirlet?.(),tuval=(en,boy)=>{const c=document.createElement("canvas");return c.width=en,c.height=boy,c},doku=(c,yinele=!1)=>{const t=new THREE.
CanvasTexture(c);return t.colorSpace=THREE.SRGBColorSpace,yinele&&(t.wrapS=t.wrapT=THREE.RepeatWrapping),t.anisotropy=4,t},gokMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:!1,depthTest:!1,
fog:!1,toneMapped:!1,uniforms:{uUst:{value:new THREE.Color},uOrta:{value:new THREE.Color},uUfuk:{value:new THREE.Color},uBulut:{value:new THREE.Color},uGunes:{value:new THREE.Color},uYon:{value:new THREE.
Vector3(...o.gunesYon??[-.45,.42,-.79]).normalize()},uGece:{value:0},uBulutPay:{value:1},uKay:{value:0}},vertexShader:"varying vec3 vYon; void main() { vYon = position; gl_Position = projectionMatrix \
* modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vYon; uniform vec3 uUst, uOrta, uUfuk, uBulut, uGunes, uYon; uniform float uGece, uBulutPay, uKay;
      float kar(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float gur(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(kar(i), kar(i + vec2(1.0, 0.0)), f.x), mix(kar(i + vec2(0.0, 1.0)), kar(i + vec2(1.0, 1.0)), f.x)\
, f.y); }
      void main() {
        vec3 y = normalize(vYon); float h = max(y.y, 0.0);
        vec3 c = mix(uUfuk, uOrta, smoothstep(0.0, 0.2, h)); c = mix(c, uUst, smoothstep(0.14, 0.68, h));
        float k = max(dot(y, uYon), 0.0);
        c += uGunes * (pow(k, 7.0) * 0.16 + pow(k, 60.0) * 0.22) * (1.0 - uGece * 0.75);
        c = mix(c, uGunes * 1.15, smoothstep(0.9986, 0.9992, k));
        if (uGece > 0.55) { vec2 s = vec2(atan(y.x, y.z) * 46.0, y.y * 60.0), i = floor(s); float a = kar(i); vec2 f = fract(s) - 0.5; c += vec3(0.85, 0.9, 1.0) * step(0.975, a) * smoothstep(0.16, 0.0\
, length(f)) * smoothstep(0.05, 0.3, h) * (uGece - 0.55) * 2.0; }
        if (uBulutPay > 0.0) {
          vec2 p = y.xz / (y.y + 0.16) * 0.95 + vec2(uKay, uKay * 0.35);
          float b = gur(p) * 0.52 + gur(p * 2.1 + 7.3) * 0.28 + gur(p * 4.3 + 1.7) * 0.14 + gur(p * 8.7) * 0.06;
          float ort = smoothstep(0.5, 0.74, b) * smoothstep(0.03, 0.2, h) * uBulutPay, ici = smoothstep(0.56, 0.86, b);
          c = mix(c, mix(uBulut, uOrta, ici * 0.35), ort * 0.88);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),gok=new THREE.Mesh(new THREE.SphereGeometry(UFUK*2.1,32,20),gokMat);gok.renderOrder=-20,gok.frustumCulled=!1,gok.userData.ufuk=!0,g.add(gok);const egri=(a,t)=>.5+.22*Math.sin(a*3+t)+.16*Math.
sin(a*5+t*2.3)+.09*Math.sin(a*11+t*1.7)+.05*Math.sin(a*23+t),dis=(a,f,t)=>Math.abs(((a*f+t)%1+1)%1-.5)*2;function daglar(R,tavan,faz,renkAdi,sira){const p=[],c=[],ix=[];for(let i=0;i<=260;i++){const u=i/
260,a=u*Math.PI*2,y=tavan*(.3+.4*dis(u,9,faz)+.22*dis(u,23,faz*1.7)+.1*dis(u,57,faz*2.3));for(let k=0;k<=7;k++){const o2=k/7,kir=o2>0&&o2<1?(dis(u,71+k*13,faz+k*.37)-.5)*tavan*.05:0,h=-2+(y+2)*o2+kir,
rr=R*(1+(o2-.5)*.02);p.push(Math.sin(a)*rr,h,Math.cos(a)*rr);const yuz=.8+.34*(dis(u,23,faz*1.7+k*.11)-.5),kar=h>tavan*(.56+.1*dis(u,41,faz))?1:0;if(c.push(kar?1.42*(.92+yuz*.1):yuz*1.02,kar?1.3*(.92+
yuz*.1):yuz*.94,kar?1.24*(.92+yuz*.1):yuz*.86),i<260&&k<7){const q=i*8+k;ix.push(q,q+7+1,q+1,q+1,q+7+1,q+7+2)}}}const geo=new THREE.BufferGeometry;geo.setAttribute("position",new THREE.Float32BufferAttribute(
p,3)),geo.setAttribute("color",new THREE.Float32BufferAttribute(c,3)),geo.setIndex(ix);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:!0,side:THREE.DoubleSide,fog:!1,toneMapped:!1}));
return m.renderOrder=sira,m.userData.renk=renkAdi,m.frustumCulled=!1,m.userData.ufuk=!0,g.add(m),m}function tepeler(R,tavan,faz,renkAdi,sira){const p=[],c=[],ix=[];for(let i=0;i<=120;i++){const a=i/120*
Math.PI*2,y=Math.max(.6,tavan*egri(a,faz)),x=Math.sin(a)*R,z=Math.cos(a)*R;if(p.push(x,-2,z,x,y,z),c.push(1,1,1,.86,.86,.86),i<120){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}const geo=new THREE.BufferGeometry;
geo.setAttribute("position",new THREE.Float32BufferAttribute(p,3)),geo.setAttribute("color",new THREE.Float32BufferAttribute(c,3)),geo.setIndex(ix);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial(
{vertexColors:!0,side:THREE.DoubleSide,fog:!1,toneMapped:!1}));return m.renderOrder=sira,m.userData.renk=renkAdi,m.frustumCulled=!1,m.userData.ufuk=!0,g.add(m),m}const uzaklar=o.dag?[daglar(UFUK*1.7,UFUK*
.62,1.3,"uzak",-19),daglar(UFUK*1.35,UFUK*.3,4.1,"yakin",-18)]:[tepeler(UFUK*1.7,UFUK*.34,1.3,"uzak",-19),tepeler(UFUK*1.35,UFUK*.17,4.1,"yakin",-18)];let hat=null;if(o.hat!==!1){const c=tuval(1024,128),
x=c.getContext("2d");for(let kat=0;kat<3;kat++)for(let i=0;i<46;i++){const u=r()*1024,boy=40+r()*46-kat*9,ton=Math.round(150+kat*34+r()*24),cam=r()<.34;for(const dx of u<80?[0,1024]:u>944?[0,-1024]:[0]){
const X=u+dx;if(cam)for(let s=0;s<4;s++){const yy=128-boy*(.18+s*.24),en=boy*(.3-s*.062),t2=ton-14+s*8;x.fillStyle=`rgb(${t2},${t2},${t2})`,x.beginPath(),x.moveTo(X,yy-boy*.38),x.lineTo(X+en,yy),x.lineTo(
X-en,yy),x.fill()}else for(let s=0;s<8;s++){const a=r()*6.28,m=r()*boy*.24,yar=boy*(.2+r()*.14),t2=ton-12+Math.round(r()*26);x.fillStyle=`rgb(${t2},${t2},${t2})`,x.beginPath(),x.arc(X+Math.cos(a)*m,128-
boy*.56+Math.sin(a)*m*.8,yar,0,6.29),x.fill()}}}x.fillStyle="rgb(150,150,150)",x.fillRect(0,108,1024,20);const t=doku(c);t.wrapS=THREE.RepeatWrapping,t.repeat.set(5,1),hat=new THREE.Mesh(new THREE.CylinderGeometry(
UFUK,UFUK,UFUK*.125,72,1,!0),new THREE.MeshBasicMaterial({map:t,alphaTest:.5,side:THREE.BackSide,fog:!1,toneMapped:!1})),hat.position.y=UFUK*.0625-.35,hat.renderOrder=-17,hat.userData.renk="hat",hat.frustumCulled=
!1,hat.userData.ufuk=!0,g.add(hat),uzaklar.push(hat)}const cimC=tuval(512,512);{const x=cimC.getContext("2d");x.fillStyle="#8FA85C",x.fillRect(0,0,512,512);const ton=["#7C9A4E","#9DB767","#86A354","#A\
FC476","#6E8C46","#A4B565"];for(let i=0;i<9e3;i++){const u=r()*512,w=r()*512,b=5+r()*11,e=(r()-.5)*6;x.strokeStyle=ton[Math.floor(r()*ton.length)],x.globalAlpha=.5+r()*.5,x.lineWidth=1+r()*1.3,x.beginPath(),
x.moveTo(u,w),x.lineTo(u+e,w-b),x.stroke(),w<16&&(x.beginPath(),x.moveTo(u,w+512),x.lineTo(u+e,w+512-b),x.stroke())}x.globalAlpha=1}const cimT=doku(cimC,!0);if(cimT.repeat.set(YAR/1.9,YAR/1.9),typeof bilgisayar==
"function"&&bilgisayar()&&(cimT.anisotropy=16),o.zemin!==!1){const zeminG=new THREE.PlaneGeometry(YAR*2,YAR*2,40,40).rotateX(-Math.PI/2);{const p=zeminG.attributes.position,c=new Float32Array(p.count*
3),a1=r()*6,a2=r()*6;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),n=.5+.25*Math.sin(x*.31+a1)*Math.cos(z*.27+a2)+.25*Math.sin(x*.11-z*.17+a2),u=Math.min(1,Math.hypot(x,z)/YAR),k=.86+n*.26-
u*u*.1;c[i*3]=k*(1+(n-.5)*.12),c[i*3+1]=k,c[i*3+2]=k*(.96-(n-.5)*.1)}zeminG.setAttribute("color",new THREE.BufferAttribute(c,3))}const cimMat=new THREE.MeshStandardMaterial({color:o.cimen??"#FFFFFF",map:cimT,
vertexColors:!0,roughness:1,metalness:0});cimMat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>","vec4 cA = texture2D(map, vMapUv); vec4 cB = texture2D(map, vMa\
pUv * 0.17 + 0.31); diffuseColor.rgb *= cA.rgb * mix(0.78, 1.34, smoothstep(0.24, 0.52, cB.g));")};const zemin=new THREE.Mesh(zeminG,cimMat);zemin.position.y=-.012,zemin.receiveShadow=!0,zemin.userData.
ufuk=!0,g.add(zemin)}if(o.toprak?.length){const c=tuval(256,256),x=c.getContext("2d"),im=x.createImageData(256,256),h=Array.from({length:64},()=>r()*6.28);for(let yy=0;yy<256;yy++)for(let xx=0;xx<256;xx++){
const u=(xx-128)/128,v=(yy-128)/128,a=Math.atan2(v,u),d=Math.hypot(u,v),kenar=.8+.07*Math.sin(a*5+h[0])+.05*Math.sin(a*9+h[1])+.03*Math.sin(a*17+h[2]),n=r(),t2=.5+.5*Math.sin(u*13+h[3])*Math.cos(v*11+
h[4]),k=226-n*34-t2*16,i=(yy*256+xx)*4;im.data[i]=k,im.data[i+1]=k,im.data[i+2]=k,im.data[i+3]=Math.max(0,Math.min(1,(kenar-d)/.34))*(.72+.28*n)*255}x.putImageData(im,0,0);const t=doku(c),geo=new THREE.
PlaneGeometry(1,1).rotateX(-Math.PI/2),kume=new Map;o.toprak.forEach((y,i)=>{const k=String(y.koyu??.9);kume.has(k)||kume.set(k,[]),kume.get(k).push([y,i])});let sira=1;for(const[koyu,l]of kume){const m=new THREE.
InstancedMesh(geo,new THREE.MeshStandardMaterial({map:t,transparent:!0,opacity:Number(koyu),roughness:1,depthWrite:!1}),l.length),mm=new THREE.Matrix4,q=new THREE.Quaternion,v=new THREE.Vector3,b=new THREE.
Vector3,yy=new THREE.Vector3(0,1,0),rk=new THREE.Color;l.forEach(([y,i],n)=>{m.setMatrixAt(n,mm.compose(v.set(y.x??0,.004+i*.0015,y.z??0),q.setFromAxisAngle(yy,y.yon??0),b.set(y.en,1,y.boy))),m.setColorAt(
n,rk.set(y.renk??"#B79A6C"))}),m.receiveShadow=!0,m.renderOrder=sira++,m.frustumCulled=!1,g.add(m)}}const uZaman={value:0},uGeceSu={value:0},sular=[];for(const y of o.su??[]){const mat=new THREE.MeshStandardMaterial(
{color:y.renk??"#4F9DB8",roughness:.32,metalness:.05});mat.onBeforeCompile=s2=>{s2.uniforms.uZaman=uZaman,s2.uniforms.uGeceSu=uGeceSu,s2.uniforms.uYari={value:new THREE.Vector2(y.en/2,y.boy/2)},s2.uniforms.
uKiyi={value:new THREE.Vector4(...y.kiyi??[0,0,0,0])},s2.vertexShader=`varying vec2 vSu;
`+s2.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSu = vec2(position.x, position.z);`),s2.fragmentShader=`varying vec2 vSu; uniform float uZaman, uGeceSu; uniform vec2 uYari; uniform vec4 uKiyi;
`+s2.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 yp = vSu, dq = yp + 0.4 * vec2(sin(yp.y * 1.9 + uZaman * 0.8), sin(yp.x * 1.6 - uZaman * 0.7));
        float dl = sin(dq.y * 4.6 + sin(dq.x * 1.25 + uZaman * 0.6) * 1.9 + uZaman * 1.3), mk = 0.5 + 0.5 * sin(dq.x * 1.1 + dq.y * 0.7 - uZaman * 0.5), gn = sin(yp.x * 0.33 + uZaman * 0.2) * cos(yp.y\
 * 0.41 - uZaman * 0.15);
        float sirt = smoothstep(0.84, 1.0, dl) * smoothstep(0.42, 0.95, mk);
        diffuseColor.rgb *= 0.95 + 0.05 * dl + 0.08 * gn; diffuseColor.rgb += vec3(0.26, 0.31, 0.32) * sirt;
        vec4 uz = vec4(uYari.x + yp.x, uYari.x - yp.x, uYari.y + yp.y, uYari.y - yp.y), kk = mix(vec4(99.0), uz, step(vec4(0.5), uKiyi));
        float k = min(min(kk.x, kk.y), min(kk.z, kk.w));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.78, 0.74), smoothstep(3.6, 0.2, k) * 0.62);
        float kop = smoothstep(0.5, 0.05, abs(k - 0.35 - 0.22 * sin(uZaman * 0.9 + yp.x * 0.8 + yp.y * 0.8)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.98, 0.97), kop * 0.85);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.5, 0.62), uGeceSu);`)};const m=new THREE.Mesh(new THREE.PlaneGeometry(y.en,y.boy).rotateX(-Math.PI/2),mat);if(m.position.
set(y.x,y.y??.02,y.z),m.receiveShadow=!0,m.renderOrder=3,g.add(m),sular.push(m),y.kum){const[sol,sag,arka,on]=y.kiyi??[],K=y.kum,km=new THREE.MeshStandardMaterial({color:y.kumRenk??"#E4D3A2",roughness:1}),
serit=[];sol&&serit.push([y.x-y.en/2-K/2+.3,y.z,K,y.boy+(on||arka?K:0)]),sag&&serit.push([y.x+y.en/2+K/2-.3,y.z,K,y.boy+(on||arka?K:0)]),arka&&serit.push([y.x,y.z-y.boy/2-K/2+.3,y.en,K]),on&&serit.push(
[y.x,y.z+y.boy/2+K/2-.3,y.en,K]);for(const[x2,z2,en,boy]of serit){const q=new THREE.Mesh(new THREE.PlaneGeometry(en,boy).rotateX(-Math.PI/2),km);q.position.set(x2,(y.y??.02)-.008,z2),q.receiveShadow=!0,
q.renderOrder=2,g.add(q)}}}const capraz=(en,boy)=>{const geo=new THREE.BufferGeometry,p=[],uv=[],n=[],ix=[];for(let k=0;k<2;k++){const a=k*Math.PI/2+.4,cx=Math.cos(a)*en/2,cz=Math.sin(a)*en/2,b=k*4;p.
push(-cx,0,-cz,cx,0,cz,cx,boy,cz,-cx,boy,-cz),uv.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)n.push(0,1,0);ix.push(b,b+1,b+2,b,b+2,b+3)}return geo.setAttribute("position",new THREE.Float32BufferAttribute(
p,3)),geo.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)),geo.setAttribute("normal",new THREE.Float32BufferAttribute(n,3)),geo.setIndex(ix),geo},salinir=m=>(m.onBeforeCompile=s=>{s.uniforms.
uZaman=uZaman,s.vertexShader=`uniform float uZaman;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.x += sin(uZaman * 1.7 + instanceMatrix[3].x * 0.9 + instanceMatrix[3].z * 0.6) * 0.09 * position.y;
#endif`),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`)},m),otlar=[];function serp(geo,mat,adet,boyA,boyB,renkler){const im=new THREE.InstancedMesh(geo,mat,adet),m42=new THREE.Matrix4,q=new THREE.Quaternion,v=new THREE.Vector3,
s=new THREE.Vector3,yy=new THREE.Vector3(0,1,0),c=new THREE.Color,ic=o.ot?.ic??0,dis2=o.ot?.dis??YAR*.6;let n=0;for(let i=0;i<adet*6&&n<adet;i++){const a=r()*Math.PI*2,u=ic+(dis2-ic)*Math.sqrt(r()),x=Math.
sin(a)*u+(o.ot?.x??0),z=Math.cos(a)*u+(o.ot?.z??0);if(o.bos?.(x,z))continue;const b=boyA+r()*(boyB-boyA);m42.compose(v.set(x,-.01,z),q.setFromAxisAngle(yy,r()*6.28),s.set(b*(.85+r()*.4),b,b)),im.setMatrixAt(
n,m42),im.setColorAt(n,c.set(renkler[Math.floor(r()*renkler.length)]).multiplyScalar(.86+r()*.26)),n++}return im.count=n,im.userData.tam=n,im.receiveShadow=!0,im.frustumCulled=!1,g.add(im),otlar.push(
im),im}if(o.ot!==!1){const siyah=en=>{const c2=tuval(en,en),x2=c2.getContext("2d");return x2.fillStyle="#000",x2.fillRect(0,0,en,en),[c2,x2]},bicim=c2=>{const t=new THREE.CanvasTexture(c2);return t.anisotropy=
2,t},[c,x]=siyah(128),rc=tuval(4,64),rx=rc.getContext("2d"),gr=rx.createLinearGradient(0,0,0,64);gr.addColorStop(0,"#FFFFFF"),gr.addColorStop(1,"#A9B48C"),rx.fillStyle=gr,rx.fillRect(0,0,4,64),x.fillStyle=
"#FFFFFF";for(let i=0;i<30;i++){const u=12+r()*104,b=60+r()*62,e=(r()-.5)*48;x.beginPath(),x.moveTo(u-5,128),x.quadraticCurveTo(u+e*.3-3,128-b*.6,u+e,128-b),x.quadraticCurveTo(u+e*.3+4,128-b*.55,u+5,128),
x.fill()}const ot=ek=>salinir(new THREE.MeshStandardMaterial({alphaTest:.32,side:THREE.DoubleSide,roughness:1,...ek}));serp(capraz(1.25,1),ot({map:doku(rc),alphaMap:bicim(c)}),o.ot?.adet??620,.28,.62,
["#9DB667","#AFC679","#8FA95B","#BCCB85"]);const[k,y]=siyah(64),kr=tuval(64,64),z=kr.getContext("2d");y.fillStyle="#FFFFFF",y.fillRect(30,24,4,40),z.fillStyle="#FFFFFF",z.fillRect(0,0,64,34),z.fillStyle=
"#8FAA5C",z.fillRect(0,34,64,30);for(let i=0;i<6;i++){const a=i*Math.PI/3;y.beginPath(),y.arc(32+Math.cos(a)*11,21+Math.sin(a)*11,8,0,6.29),y.fill()}z.fillStyle="#F2C23E",z.beginPath(),z.arc(32,21,6.5,
0,6.29),z.fill(),serp(capraz(1,1),ot({map:doku(kr),alphaMap:bicim(k)}),Math.round((o.ot?.adet??620)*.2),.24,.4,["#FFFFFF","#FFE27A","#F3A9C4","#C9B4F2"])}const birles=l=>{const p=[],n=[],c=[];for(const{
geo,renk}of l){const d=geo.index?geo.toNonIndexed():geo;d.computeVertexNormals();const P=d.attributes.position,N=d.attributes.normal;for(let i=0;i<P.count;i++){p.push(P.getX(i),P.getY(i),P.getZ(i)),n.
push(N.getX(i),N.getY(i),N.getZ(i));const k=renk(P.getX(i),P.getY(i),P.getZ(i),N.getY(i));c.push(k.r,k.g,k.b)}}const b=new THREE.BufferGeometry;return b.setAttribute("position",new THREE.Float32BufferAttribute(
p,3)),b.setAttribute("normal",new THREE.Float32BufferAttribute(n,3)),b.setAttribute("color",new THREE.Float32BufferAttribute(c,3)),b},RK=(a,b)=>{const A=new THREE.Color(a),B=new THREE.Color(b),t=new THREE.
Color;return u=>t.copy(A).lerp(B,Math.max(0,Math.min(1,u)))},oynat=(geo,m,tohum)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+m*Math.sin(x*
5.1+tohum)*Math.cos(z*4.3+tohum*2)+m*.6*Math.sin(y*6.7+tohum);p.setXYZ(i,x*k,y*k,z*k)}return geo},camGeo=()=>{const kabuk=RK("#5A4030","#7A5A42"),yap=RK("#2F5A3C","#7FA45E"),l=[{geo:new THREE.CylinderGeometry(
.1,.17,1.1,7).translate(0,.5,0),renk:(x,y)=>kabuk(y)}];for(let k=0;k<5;k++){const yar=1.28-k*.235,yuk=1.55-k*.12,y0=.75+k*.82,geo=new THREE.ConeGeometry(yar,yuk,11,1,!0),p=geo.attributes.position;for(let i=0;i<
p.count;i++)if(p.getY(i)<0){const j=i%12,u=j%2?.8:1.08;p.setX(i,p.getX(i)*u),p.setZ(i,p.getZ(i)*u),p.setY(i,p.getY(i)+(j%2?.16:-.05))}geo.rotateY(k*.7),geo.translate(0,y0+yuk/2,0),l.push({geo,renk:(x,y,z)=>yap(
Math.hypot(x,z)/yar*.62+k*.06)})}return birles(l)},agacGeo=()=>{const kabuk=RK("#5E4636","#80624A"),yap=RK("#456B3A","#96B764"),l=[{geo:new THREE.CylinderGeometry(.13,.22,2.3,8).translate(0,1.15,0),renk:(x,y)=>kabuk(
y/2)}];for(const[x,y,z,k]of[[0,3.6,0,1.45],[1,3.1,.3,1],[-.95,3.2,.25,1.05],[.2,3,-.95,1],[-.1,4.5,.15,.98],[.45,2.85,.95,.85]]){const geo=oynat(new THREE.IcosahedronGeometry(k,2),.09,x*3+z);geo.translate(
x,y,z),l.push({geo,renk:(a,b,c2,ny)=>yap(.42+ny*.42+(b-3.4)*.12)})}return birles(l)},caliGeo=()=>{const yap=RK("#476A38","#9DBB66"),l=[];for(const[x,y,z,k]of[[0,.42,0,.55],[.5,.32,.12,.42],[-.48,.34,.05,
.44],[.08,.3,.42,.4]]){const geo=oynat(new THREE.IcosahedronGeometry(k,1),.1,x*5);geo.translate(x,y,z),l.push({geo,renk:(a,b,c2,ny)=>yap(.4+ny*.45)})}return birles(l)},kayaGeo=()=>{const tas=RK("#726C\
62","#BDB6A6"),yosun=new THREE.Color("#8A9A5C"),geo=oynat(new THREE.IcosahedronGeometry(.62,1),.2,2.1);return geo.scale(1.15,.78,.95),geo.translate(0,.26,0),birles([{geo,renk:(x,y,z,ny)=>{const k=tas(
.35+ny*.5);return ny>.78?k.lerp(yosun,.35):k}}])},bitkiMat=new THREE.MeshStandardMaterial({vertexColors:!0,roughness:.95}),kayaMat=new THREE.MeshStandardMaterial({vertexColors:!0,roughness:.92,flatShading:!0}),
m4=new THREE.Matrix4,qq=new THREE.Quaternion,vv=new THREE.Vector3,ss=new THREE.Vector3,YY=new THREE.Vector3(0,1,0);function dik(geo,mat,yerler,golge=!0){if(!yerler?.length)return null;const im=new THREE.
InstancedMesh(geo,mat,yerler.length);return yerler.forEach((y,i)=>{const k=y.olcek??1;im.setMatrixAt(i,m4.compose(vv.set(y.x,y.y??0,y.z),qq.setFromAxisAngle(YY,y.yon??i*2.399%6.28),ss.set(k*(y.genis??
1),k,k*(y.genis??1))))}),im.castShadow=golge,im.receiveShadow=!0,im.frustumCulled=!1,g.add(im),im}dik(caliGeo(),bitkiMat,o.calilar),dik(kayaGeo(),kayaMat,o.kayalar),dik(camGeo(),bitkiMat,(o.agaclar??[]).
filter(a=>a.tur==="cam"));const turler=[];for(const[tur,[esya,boy,saksi]]of Object.entries(DOGA_AGAC)){const yer=(o.agaclar??[]).filter(a=>a.tur===tur);yer.length&&turler.push({esya,yer,kod:null,model:null,
oran:boy/5.5,saksi})}let kodAgacGeo=null;function agacYaz(){for(const t of turler){const m=kaliteAdi!=="dusuk"&&typeof Modeller=="object"?Modeller.al(t.esya,()=>{agacYaz(),kirlet()}):null;if(m&&!t.model){
t.model=new THREE.Group,m.updateMatrixWorld(!0);const ters=new THREE.Matrix4().copy(m.matrixWorld).invert();m.traverse(n=>{if(!n.isMesh)return;const yerel=new THREE.Matrix4().multiplyMatrices(ters,n.matrixWorld),
im=new THREE.InstancedMesh(n.geometry,n.material,t.yer.length);t.yer.forEach((y,i)=>{const k=y.olcek??1;im.setMatrixAt(i,m4.compose(vv.set(y.x,(y.y??0)-t.saksi*k,y.z),qq.setFromAxisAngle(YY,y.yon??i*2.399%
6.28),ss.setScalar(k)).multiply(yerel))}),im.castShadow=im.receiveShadow=!0,im.frustumCulled=!1,t.model.add(im)}),g.add(t.model)}!m&&!t.kod&&(t.kod=dik(kodAgacGeo??=agacGeo(),bitkiMat,t.yer.map(y=>({...y,
olcek:(y.olcek??1)*t.oran})))),t.model&&(t.model.visible=!!m),t.kod&&(t.kod.visible=!m)}}agacYaz();const _a=new THREE.Color,_b=new THREE.Color,karis=(hedef,k,i,j,u)=>hedef.copy(_a.set(DOGA_GOK[i][k])).
lerp(_b.set(DOGA_GOK[j][k]),u);let kizilHedef=0,kizilSimdi=0;const KIZIL={uUst:["#4A2138",.62],uOrta:["#B8432F",.66],uUfuk:["#F08A42",.7],uBulut:["#F2A071",.6]};function gece(x){const y=Math.max(0,Math.
min(1,Number(x)||0));Math.abs(y-geceSimdi)<.004||(geceSimdi=y,renkYaz())}function renkYaz(){const y=geceSimdi,[i,j,u]=dogaKarisim(y),un=gokMat.uniforms;karis(un.uUst.value,"ust",i,j,u),karis(un.uOrta.
value,"orta",i,j,u),karis(un.uUfuk.value,"ufuk",i,j,u),karis(un.uBulut.value,"bulut",i,j,u),karis(un.uGunes.value,"gunes",i,j,u),un.uGece.value=y,uGeceSu.value=Math.max(0,y*1.4-.4);for(const m of uzaklar)
karis(m.material.color,m.userData.renk,i,j,u);if(kizilSimdi>0){for(const[ad,[renk,pay]]of Object.entries(KIZIL))un[ad].value.lerp(_a.set(renk),pay*kizilSimdi*(1-y*.35));for(const m of uzaklar)m.material.
color.lerp(_a.set("#8A4A3C"),.4*kizilSimdi)}kirlet()}function kalite(k){kaliteAdi=k,gokMat.uniforms.uBulutPay.value=k==="dusuk"?0:1;for(const m of otlar)m.visible=k!=="dusuk",m.count=k==="yuksek"?m.userData.
tam:Math.round(m.userData.tam*.6);agacYaz(),kirlet()}return kalite(kaliteAdi),gece(o.gece??0),{g,gece,kalite,sular,ufukRengi:hedef=>hedef.copy(gokMat.uniforms.uUfuk.value),kizil(pay){kizilHedef=pay},guncelle(t){
const dt=Math.max(0,Math.min(.1,t-zaman)),eski=kizilSimdi;return kizilSimdi!==kizilHedef&&(kizilSimdi=kizilHedef>kizilSimdi?Math.min(kizilHedef,kizilSimdi+dt/2):Math.max(kizilHedef,kizilSimdi-dt/2),renkYaz()),
zaman=t,typeof hareketAzalt<"u"&&hareketAzalt||(uZaman.value=zaman,gokMat.uniforms.uKay.value=t*.004),eski!==kizilSimdi},birak(){g.removeFromParent();const model=new Set;for(const t of turler)t.model?.
traverse(n=>model.add(n));g.traverse(n=>{if(n.isMesh){if(model.has(n)){n.dispose?.();return}n.geometry.dispose(),n.dispose?.();for(const ad of["map","alphaMap"])n.material[ad]?.dispose?.();n.material.
dispose()}})}}}function dogaSahne3b(THREE,sahne,{yari,gunes,yariPay=.85,gunesPay=.8,y=-.012,sis=[30,104],...o}){const d=doga3bKur(THREE,o);return d.g.position.y=y,sahne.add(d.g),sahne.background=new THREE.
Color("#E9F1E6"),sahne.fog=new THREE.Fog("#E9F1E6",...sis),{...d,saat(gece,pay=1){const i=dogaIsigi(THREE,gece);d.gece(gece),d.ufukRengi(sahne.fog.color),sahne.background.copy(sahne.fog.color),yari.color.
copy(i.gok),yari.groundColor.copy(i.yer),yari.intensity=i.yari*yariPay*pay,gunes.color.copy(i.gunes),gunes.intensity=i.guc*gunesPay*pay}}}function dogaAgaclari(tohum,{ic=8,dis=20,adet=22,turler=["cina\
r","ihlamur","cam","cinar"],olcek=[.5,.85],en=1.15,on=1.5,bos=null}={}){const r=rastgele(tohum),l=[];for(let i=0;i<adet;i++){const a=-Math.PI*1.04+(i+r()*.8)/adet*Math.PI*1.08,u=ic+(dis-ic)*Math.pow(r(),
1.5),x=Math.cos(a)*u*en,z=Math.min(on,Math.sin(a)*u*.85);bos?.(x,z)||l.push({x,z,tur:turler[Math.floor(r()*turler.length)],olcek:olcek[0]+r()*(olcek[1]-olcek[0]),yon:r()*6.28})}return l}Parcalar.tamam(
"uc_40d_doga3b","2026-12-28-2dcd656c-8cc337a3");
