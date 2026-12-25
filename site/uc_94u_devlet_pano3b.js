// Civora istemcisi 2026-12-25-4adcb9c2-62d8f064 (uc_94u_devlet_pano3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const YOL_PANO={en:8.3,boy:2.1,gen:1186,yuk:300},YOL_PANO_YAZI={700:b=>`700 ${b}px "Figtree", "Civora Arap", system-ui, sans-serif`,800:b=>`800 ${b}px "Figtree", "Civora Arap", system-ui, sans-serif`};
function devletPanosuCiz(g,W,H,p){const kar=(a,b,o)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((x,i)=>Math.round(x+(B[i]-x)*o)).join(",")})`},yaz=(metin,x,y,boy,renk,{
en=W-90,kalin=800,hiza="center"}={})=>{let b=boy;g.textAlign=hiza,g.textBaseline="middle",g.fillStyle=renk;do g.font=YOL_PANO_YAZI[kalin](b);while(g.measureText(metin).width>en&&(b-=2)>20);return g.fillText(
metin,x,y,en),g.measureText(metin).width},gok=g.createLinearGradient(0,0,W,0);gok.addColorStop(0,"#0E1B2E"),gok.addColorStop(.55,kar("#1C3350","#5E5E78",p.oran)),gok.addColorStop(1,kar("#33506B","#D99\
25F",p.oran)),g.fillStyle=gok,g.fillRect(0,0,W,H),g.fillStyle="rgba(255,246,223,0.75)";for(let i=0;i<40;i++)g.globalAlpha=(.25+i*7%10/16)*(1-.7*p.oran),g.beginPath(),g.arc(i*197%W,14+i*71%(H-40),1+i*13%
10/7,0,Math.PI*2),g.fill();if(g.globalAlpha=1,g.strokeStyle="#E7B24C",g.lineWidth=8,g.strokeRect(10,10,W-20,H-20),yaz(p.baslik.toLocaleUpperCase(DIL.yerel),W/2,62,62,"#FFE3A0"),p.basamak){g.font=YOL_PANO_YAZI[800](
34);const birim=p.basamak.map(([,b])=>g.measureText(b).width),sayiEn=p.basamak.reduce((n2,[s],i)=>n2+s.length*72+6+birim[i]+24,0)-24;g.font=YOL_PANO_YAZI[700](40);const yaziEn=Math.min(g.measureText(p.
yazi).width,W-110-sayiEn-30),toplam=yaziEn+30+sayiEn,sag=document.documentElement.dir==="rtl";let x=(W-toplam)/2;sag||(yaz(p.yazi,x,100+98/2,40,"#FFF6E4",{en:yaziEn,kalin:700,hiza:"left"}),x+=yaziEn+30),
p.basamak.forEach(([s,b],i)=>{for(const r of s){const z=g.createLinearGradient(0,100,0,198);z.addColorStop(0,"#FFF3D2"),z.addColorStop(.49,"#FBE9BF"),z.addColorStop(.5,"#B8935A"),z.addColorStop(.52,"#\
F2D9A0"),z.addColorStop(1,"#EFD295"),g.fillStyle="#7B5A25",g.beginPath(),g.roundRect(x,105,66,98,10),g.fill(),g.fillStyle=z,g.beginPath(),g.roundRect(x,100,66,98,10),g.fill(),yaz(r,x+66/2,100+98/2+4,82,
"#241604",{en:60}),x+=72}yaz(b,x+4,100+98/2+6,34,"#F2DFB4",{hiza:"left",en:200}),x+=6+birim[i]+24}),sag&&yaz(p.yazi,x+yaziEn+6,100+98/2,40,"#FFF6E4",{en:yaziEn,kalin:700,hiza:"right"})}else yaz(p.yazi,
W/2,152,58,"#FFF6E4",{kalin:700});const n=5,x0=W*.22,x1=W*.78,ly=H-48;g.lineCap="round",g.lineWidth=6,g.strokeStyle="rgba(255,246,228,0.3)",g.beginPath(),g.moveTo(x0,ly),g.lineTo(x1,ly),g.stroke(),g.strokeStyle=
"#E7B24C",g.beginPath(),g.moveTo(x0,ly),g.lineTo(x0+(x1-x0)*Math.min(n-1,p.sira)/(n-1),ly),g.stroke();for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1),hal=i<p.sira||p.bitti?0:i===p.sira?1:2;if(hal===1){
const h=g.createRadialGradient(x,ly,4,x,ly,40);h.addColorStop(0,"rgba(255,214,120,0.95)"),h.addColorStop(1,"rgba(255,214,120,0)"),g.fillStyle=h,g.beginPath(),g.arc(x,ly,40,0,Math.PI*2),g.fill()}g.fillStyle=
["#46B98A","#FFD564","#59616E"][hal],g.strokeStyle="#FFF6E4",g.lineWidth=4,g.beginPath(),g.arc(x,ly,hal===1?18:15,0,Math.PI*2),g.fill(),g.stroke()}}function devletPanosuKur(THREE,{kutu,tuvalDoku,ust,z,
ahsap}){const{en,boy,gen,yuk}=YOL_PANO,grup=new THREE.Group,y=ust-boy/2;grup.visible=!1,grup.add(kutu(en+.22,boy+.22,.07,ahsap,0,y-(boy+.22)/2,z-.045));for(const x of[-en*.36,en*.36])grup.add(kutu(.05,
.3,.05,ahsap,x,ust+.08,z-.045));let doku=null,mat=null,anahtar="",yol=null,dakika=-1;const yuz=new THREE.Mesh(new THREE.PlaneGeometry(en,boy),null);yuz.position.set(0,y,z),yuz.receiveShadow=!0,grup.add(
yuz);function ciz(){const p=DevletYolu.pano(yol,Date.now()),k=JSON.stringify([p,DIL.kod]);return k===anahtar?!1:(anahtar=k,doku||(doku=tuvalDoku(gen,yuk),mat=new THREE.MeshStandardMaterial({map:doku.t,
emissiveMap:doku.t,emissive:"#FFFFFF",emissiveIntensity:.3,roughness:.8}),yuz.material=mat),devletPanosuCiz(doku.g,gen,yuk,p),doku.t.needsUpdate=!0,!0)}return{grup,engeller:grup.children.filter(x=>x.isMesh),
yaz(v){yol=v??null,grup.visible=!!yol,dakika=-1,yol&&ciz()},gece(g){mat&&(mat.emissiveIntensity=.3+.55*g)},kare(){if(!grup.visible)return!1;const d=Math.floor(Date.now()/6e4);return d===dakika?!1:(dakika=
d,ciz())}}}Parcalar.tamam("uc_94u_devlet_pano3b","2026-12-25-4adcb9c2-62d8f064");
