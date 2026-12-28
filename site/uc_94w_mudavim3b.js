// Civora istemcisi 2026-12-28-92fd4ee1-7f39cbe0 (uc_94w_mudavim3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function mudavim3bKur(THREE,tiklanir,dinleyici){const yuvalar=Array.from({length:3},()=>{const nesne=new THREE.Object3D,kutu=new THREE.Box3,p=new THREE.Vector3;return nesne.visible=!1,nesne.raycast=(isin,vuruslar)=>{
if(!nesne.visible||!isin.ray.intersectBox(kutu,p))return;const distance=p.distanceTo(isin.ray.origin);distance>=isin.near&&distance<=isin.far&&vuruslar.push({object:nesne,distance,point:p.clone()})},tiklanir.
push(nesne),{nesne,kutu,kisi:null,el:null}});function yaz(liste,gelen,tip){yuvalar.forEach((y,i)=>{const k=gelen?.[i];if(y.nesne.visible=!!k,(k?.id!==y.kisi?.id||k?.ad!==y.kisi?.ad)&&(y.el?.remove(),y.
el=null),y.kisi=k,!k)return;const{x,z,yon,otur}=k;y.nesne.userData.ad=k.ad,y.nesne.userData.git="mudavim:"+k.id,y.kutu.min.set(x-.32,otur?.46:.06,z-.32),y.kutu.max.set(x+.32,otur?1.16:1.4,z+.32),liste.
push({x,z,yon,y:otur?.47:.03,eylem:otur?"otur":"bekle",tip,kadin:!1,tohum:y.nesne.userData.git,giysi:["#2e766a","#a74c46","#3b6387"][Number(k.id)%3]})})}function konumla(kap,yerlestir,nokta){for(const y of yuvalar){
const k=y.kisi;if(k){if(y.el?.parentNode!==kap){y.el?.remove();const el=y.el=document.createElement("button");if(el.type="button",el.className="meydan-rehber",el.dataset.mudavim=k.id,el.style.pointerEvents=
"auto",el.innerHTML=`<b>${esc(k.ad)}</b><small>${esc(\u00E7("M\xFCdavim"))}</small>`,bilgisayar())for(const satir of el.children)satir.style.fontSize="max(15px, 18 * var(--u))";el.addEventListener("cl\
ick",e=>{e.stopPropagation(),dinleyici.git?.(y.nesne.userData.git)}),kap.appendChild(el)}yerlestir(y.el,nokta.set(k.x,k.otur?1.27:1.54,k.z),"rehber")}}}return{yaz,konumla,yer:id=>yuvalar.find(y=>y.kisi?.
id===id)?.kisi}}Parcalar.tamam("uc_94w_mudavim3b","2026-12-28-92fd4ee1-7f39cbe0");
