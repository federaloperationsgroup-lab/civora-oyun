// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_94i_meydan_zemin3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanZeminPaleti(bolge,ulke){const takim=sehirTakimi(bolge,ulke)?.takim??"",ege=takim.startsWith("gr_");return ege?{ege,toprak:"#d1b28e",kenar:"#507391",sir:"#8cc4c5",tas:takim==="gr_atina"?
["#d4c9b8","#d1bda3","#e8d6c0","#ebdfce","#cdbaa8"]:takim==="gr_selanik"?["#bbc1bd","#cbbfb7","#d1d0c8","#c2b4a3","#e1d6c7"]:["#d7d8d3","#cacdc4","#b9c3c6","#d6ccba","#ebe4d9"]}:takim==="tr_istanbul"?
{ege,toprak:"#c49d76",kenar:"#963f30",sir:"#468788",tas:["#cab39d","#c4b4a0","#d9c2a8","#b5aba0","#d5c8b7"]}:takim==="tr_ankara"?{ege,toprak:"#c9936b",kenar:"#8c483b",sir:"#eab36b",tas:["#ca9e86","#de\
b999","#d8ae99","#daa68a","#c0957d"]}:{ege,toprak:"#c79f72",kenar:"#9d5038",sir:"#628c83",tas:["#d8bfa2","#ccaf8e","#e0cab0","#c8b19d","#ccb89f"]}}function meydanZeminKur(THREE,sahne){const D=MEYDAN_DOSEME,
Y=MEYDAN_YER,en=D.maxX-D.minX,boy=D.maxZ-D.minZ,tur=2*Math.PI,r=tohum=>rastgele(ozet(tohum)),doku=new THREE.CanvasTexture(document.createElement("canvas"));doku.colorSpace=THREE.SRGBColorSpace;const maske=new THREE.
CanvasTexture(document.createElement("canvas")),mat=new THREE.MeshStandardMaterial({map:doku,roughnessMap:maske,envMapIntensity:.58,roughness:.9}),yer=new THREE.Mesh(new THREE.PlaneGeometry(en,boy).rotateX(
-Math.PI/2),mat);yer.name="meydan-doseme",yer.position.set((D.minX+D.maxX)/2,0,(D.minZ+D.maxZ)/2),yer.receiveShadow=!0,sahne.add(yer);const hava={value:new THREE.Vector3};mat.customProgramCacheKey=()=>"\
meydan-doseme-1",mat.onBeforeCompile=s=>{typeof bilgisayar=="function"&&bilgisayar()&&meydanGolgeKaris(THREE,s),s.uniforms.meydanHava=hava,s.fragmentShader=`uniform vec3 meydanHava;
`+s.fragmentShader.replace(/#include <roughnessmap_fragment>/,`
      vec3 iz = texture2D(roughnessMap, vRoughnessMapUv).rgb;
      float golcuk = smoothstep(0.38, 0.65, iz.g) * meydanHava.y;
      float kar = meydanHava.z * iz.b;
      float roughnessFactor = mix(roughness, 0.44, meydanHava.y) - golcuk * 0.33;
      diffuseColor.rgb *= 1.0 - 0.32 * meydanHava.y;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.23, 0.28), golcuk * 0.75);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.81, 0.89, 0.97), kar * 0.9);
      totalEmissiveRadiance += vec3(0.21, 0.104, 0.032) * iz.r * meydanHava.x * (1.0 + golcuk);
    `)};function tuval(t,gen){const c=t.image;c.width!==gen&&(t.dispose(),c.width=gen,c.height=gen*3/4);const g=c.getContext("2d");return g.setTransform(c.width/en,0,0,c.height/boy,-D.minX*c.width/en,
-D.minZ*c.height/boy),t.needsUpdate=!0,g}function leke(g,x,z,a,b,renk,guc,yon=0){g.save(),g.translate(x,z),g.rotate(yon),g.scale(a,b);const golge=g.createRadialGradient(0,0,0,0,0,1);golge.addColorStop(
0,renk),golge.addColorStop(1,renk+"00"),g.globalAlpha=guc,g.fillStyle=golge,g.fillRect(-1,-1,2,2),g.restore()}function yuvarlak(g,x,z,yaricap,renk){g.fillStyle=renk,g.beginPath(),g.arc(x,z,yaricap,0,tur),
g.fill()}function cizgi(g,x,z,a,b,renk,gen){g.lineWidth=gen,g.strokeStyle=renk,g.beginPath(),g.moveTo(x,z),g.lineTo(a,b),g.stroke()}function izler(kapilar=[]){const g=tuval(maske,512);g.globalCompositeOperation=
"source-over",g.fillStyle="#0000ef",g.fillRect(D.minX,D.minZ,en,boy),g.lineCap="round";for(const[x,z,a,b]of[[0,4,0,16],[-21,3,21,3],[-21,-7,21,-7],[0,-16,0,-4]])for(const gen of[3,1.9,1])cizgi(g,x,z,a,
b,"#00000046",gen);const u=r("meydan-iz");for(let i=0;i<360;i++)leke(g,u()*en+D.minX,u()*boy+D.minZ,u()*2+.5,u()+.3,"#000000",u()*.5);for(const[x,z]of Y.fener)leke(g,x,z,2.5,2.5,"#000000",.65);g.globalCompositeOperation=
"lighter";for(const[x,z]of Y.fener)leke(g,x,z,4.35,4.35,"#ff0000",.6),leke(g,x,z,2.4,2.4,"#ff0000",.49);for(const[x,z]of kapilar){const yan=Math.abs(x)>18;leke(g,x,z,yan?4:2.45,yan?2.45:4,"#ff0000",.78)}
for(let i=0;i<72;i++){const x=D.minX+u()*en,z=D.minZ+u()*boy,boyut=u()+.6;for(let j=0;j<8;j++)leke(g,x+(u()-.5)*1.7,z+(u()-.5)*1.15,boyut*.8,u()*.6+.28,"#00ff00",.54,u()-.5)}}izler();let sonKapilar="";
function girisler(kapilar){const imza=kapilar.join("|");imza!==sonKapilar&&(sonKapilar=imza,izler(kapilar))}function tas(g,x,z,a,b,renk,k){const y=z+b,s=x+a;g.fillStyle=renk,g.beginPath(),g.moveTo(x+k,
z),g.lineTo(s-k,z),g.lineTo(s,z+k),g.lineTo(s,y-k),g.lineTo(s-k,y),g.lineTo(x+k,y),g.lineTo(x,y-k),g.lineTo(x,z+k),g.closePath(),g.fill(),cizgi(g,x+k,y-.016,s-k,y-.016,"#4a362942",.032),cizgi(g,x+k,z+
.014,s-k,z+.014,"#fffbe283",.028)}function ser(g,renk,u){g.fillStyle=renk.ege?"#858381":"#8f7662",g.fillRect(D.minX,D.minZ,en,boy);for(let z=D.minZ;z<D.maxZ;){const kaldirim=z>12||z<-12,h=(kaldirim?.29:
.43)+u()*.15;for(let x=D.minX-u();x<D.maxX;){const w=(kaldirim||Math.abs(x)>17.5?.39:.68)+u()*.33;tas(g,x+.01,z+.014,w-.026,h-.027,renk.tas[Math.floor(u()*renk.tas.length)],.028+u()*.046),x+=w}z+=h}}function toprak(g,renk,u){
g.fillStyle=renk.toprak,g.fillRect(D.minX,D.minZ,en,boy),g.lineCap="round";for(const[x,z,a,b]of[[-4,16,-3,5],[3,16,3,5],[-20,3,21,3],[-20,-7,20,-7],[-20,11,0,13]]){for(const gen of[3.6,2.7,1.9])cizgi(
g,x,z,a,b,"#f9e6ba1c",gen);for(const j of[-.6,.6])cizgi(g,x+j,z+j,a+j,b+j,"#8c603c20",.11)}g.lineCap="butt";for(let i=0;i<1300;i++){const x=D.minX+u()*en,z=D.minZ+u()*boy,k=.02+u()*.07;yuvarlak(g,x,z+
.032,k,"#73533781"),yuvarlak(g,x,z,k,i%3?"#e7c894":"#a5815f")}}function bordur(g,p,x,z,aci,uzun,dar=!1){g.save(),g.translate(x,z),g.rotate(aci),g.fillStyle="#785c49",g.fillRect(0,-.28,uzun,.56);const n=Math.
round(uzun/.66),adim=uzun/n;for(let i=0;i<n;i++){const a=i*adim;tas(g,a+.015,-.25,adim-.03,.5,p.tas[i%p.tas.length],.04),!dar&&(p.ege?(g.beginPath(),g.moveTo(a,.16),g.lineTo(a+.13,.16),g.lineTo(a+.13,
-.16),g.lineTo(a+adim-.13,-.16),g.lineTo(a+adim-.13,.01),g.lineTo(a+.27,.01),g.lineTo(a+.27,.16),g.lineTo(a+adim,.16),g.lineWidth=.072,g.strokeStyle=p.kenar,g.stroke()):(g.fillStyle=i%2?p.kenar:p.sir,
g.beginPath(),g.moveTo(a+.055,0),g.lineTo(a+adim/2,-.18),g.lineTo(a+adim-.055,0),g.lineTo(a+adim/2,.18),g.fill(),g.fillStyle="#f9e5be",g.fillRect(a+adim/2-.055,-.055,.11,.11)))}g.restore()}function yay(g,p,u,x,z,ic,dis,bas,son2,kat){
g.save(),g.translate(x,z);const h=(dis-ic)/kat;for(let j=0;j<kat;j++){const R=ic+h*j,n=Math.round((son2-bas)*R/(.58+j%2*.1)),adim=(son2-bas)/n,sus=j===kat-1;g.lineWidth=h+.012,g.strokeStyle="#867364",
g.beginPath(),g.arc(0,0,R+h/2,bas,son2),g.stroke();for(let i=0;i<n;i++){const a=bas+adim*i,b=a+adim-.027/R;g.lineWidth=h-.035,g.strokeStyle=sus&&i%2?p.sir:j%2?"#e8d5b8":p.tas[Math.floor(u()*p.tas.length)],
g.beginPath(),g.arc(0,0,R+h/2,a,b),g.stroke(),g.lineWidth=.024,g.strokeStyle="#fff5ce91",g.beginPath(),g.arc(0,0,R+.045,a,b),g.stroke()}}g.restore()}function giderler(g){for(const[x,z]of[[-6,11.6],[8.8,
-7],[-14,1.3],[15.2,3.6]]){yuvarlak(g,x,z,.46,"#a48b6f"),yuvarlak(g,x,z,.42,"#544b43"),yuvarlak(g,x,z,.37,"#8c8476"),yuvarlak(g,x,z,.31,"#484442");for(let i=-2;i<=2;i++){const a=Math.sqrt(.09-i*i/100);
cizgi(g,x-a,z+i/10,x+a,z+i/10,"#8c8476",.05)}}for(const x of[-18.65,18.65])for(const z of[-11,-1,8]){g.fillStyle="#524838",g.fillRect(x-.21,z,.42,.98);for(let i=1;i<10;i++)cizgi(g,x-.21,z+i/10,x+.21,z+
i/10,"#8d8374",.05)}}function dose(g,p,u,seviye){seviye.tas?ser(g,p,u):toprak(g,p,u);for(const yon of[-1,1])bordur(g,p,yon*20.85,D.minZ,Math.PI/2,boy,!0),bordur(g,p,yon*5.85,2.6,Math.PI/2,13.2,!seviye.
tas),seviye.tas&&bordur(g,p,yon*5.85,-15.6,Math.PI/2,13);bordur(g,p,D.minX,15.51,0,en,!0),bordur(g,p,-5.55,13.2,0,11.1),bordur(g,p,D.minX,-15.28,0,en,!0),yay(g,p,u,Y.havuz.x,Y.havuz.z,Y.havuz.r,6.4,0,
tur,7),yay(g,p,u,Y.kursu.x,Y.kursu.z+.4,1.6,4.2,Math.PI*.1,Math.PI*.9,6),giderler(g);for(let i=0;i<580;i++)leke(g,D.minX+u()*en,D.minZ+u()*boy,.3+2.3*u(),.2+u(),i%2?"#744328":"#ffedbb",.09+u()*.16,u()*
tur);for(let i=0;i<8600;i++){const k=.018+u()*.042;g.fillStyle=i%3?"#602f202b":"#fff8e857",g.fillRect(D.minX+u()*en,D.minZ+u()*boy,k*1.3,k)}const taban=(x,z,a,b,yon=0)=>leke(g,x,z,a,b,"#412922",.62,yon);
for(const[x,z]of Y.fener)taban(x,z,.72,.72);for(const[x,z]of Y.agac.slice(0,seviye.agac)){taban(x,z,2.15,2.15);const a=Math.atan2(-x,-z);for(const s of[-1,1]){const bx=x+Math.cos(a+s*1.2)*1.55,bz=z-Math.
sin(a+s*1.2)*1.55;taban(bx,bz,1.45,.66,-a)}}for(const[x,z]of MEYDAN_MASA)taban(x,z,.81,1.32);for(const p2 of[Y.simit,Y.cesme,Y.kursu,Y.sahne])taban(p2.x,p2.z,p2.yx*1.55,p2.yz*2.05,-(p2.yon||0));taban(
Y.pano.x,Y.pano.z,Y.pano.en*.7,.82),taban(Y.bufe.x,Y.bufe.z,2.4,1.7),taban(Y.havuz.x,Y.havuz.z,5.4,5.4);for(const[x,z]of[[0,-15.6],[21.2,0],[-21.2,0]])leke(g,x,z,x?3:37,x?34:3.8,"#503e32",.38)}let son="";
function yaz(d,kalite){const yagis=d.havaGuclu?1:.9,ortu=Number(d.karOrtu??0)>=.18?Math.min(.75,.32+Number(d.karOrtu)):0;hava.value.set(d.gece??0,d.hava==="yagmur"?yagis:0,d.hava==="kar"?yagis:ortu),mat.
envMapIntensity=d.hava==="yagmur"?1.04:.58;const boyut=kalite==="yuksek"?2048:kalite==="orta"?1536:1024,seviye=meydanSeviye(d.seviye),ulke=typeof DUNYA=="object"&&DUNYA?.bolgeler?.[d.bolge]?.ulke||d.ulke,
keskinlik=kalite==="dusuk"?1:typeof bilgisayar=="function"&&bilgisayar()?16:4,anahtar=`${d.bolge}|${ulke}|${seviye.tas}|${boyut}|${keskinlik}`;anahtar!==son&&(doku.anisotropy=keskinlik,dose(tuval(doku,
boyut),meydanZeminPaleti(d.bolge,ulke),r(d.bolge||ulke||"meydan"),seviye),son=anahtar)}return{yaz,girisler}}Parcalar.tamam("uc_94i_meydan_zemin3b","2027-01-01-81ecfb07-e13b42f3");
