// Civora istemcisi 2026-12-28-2dcd656c-8cc337a3 (uc_94y_esya3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanEsyaKur(THREE){const kutular=new WeakMap;function degiyor(isin,o){return!o.userData.esya||!o.visible?!1:(kutular.has(o)||kutular.set(o,new THREE.Box3().setFromObject(o)),isin.ray.intersectsBox(
kutular.get(o)))}return(isin,agac,donati,gorunur,n)=>{if(n&&n.tur!=="yer")return null;const esyalar=[...agac.children,...donati.children].filter(o2=>degiyor(isin,o2)),vur=isin.intersectObjects(esyalar,
!0).find(v=>v.distance<(n?.vur?.distance??1/0)&&gorunur(v.object));if(!vur)return null;let o=vur.object;for(;o&&!o.userData.esya;)o=o.parent;if(!o)return null;const bank=o.userData.esya==="bank",anahtar="\
esya:"+o.id,su=typeof Ses=="object"&&Ses.ortamSecim==="kapali"?\u00E7("Ortam sesi")+" \xB7 "+\u00E7("Sesi a\xE7"):\u00E7("Su sesi");return{parilti:{anahtar,nesneler:[o]},bilgi:{anahtar,tur:"el",yakin:!1,
ad:bank?\u00E7("Bank"):\u00E7("\xC7e\u015Fme"),ne:bank?\u00E7("Hareketler")+" \xB7 "+\u00E7("Otur"):su}}}}function meydanArabaNe(c,r,m){if(!c)return"";if(c.engel)return c.engel;const metin=[c.al,c.fiyat],
kova=r?.sources?.cart;if(kova&&m?.today&&m.points!=null){const n=Math.min(r.gains?.cart,r.caps?.[kova]-(m.today[kova]??0),r.max-m.points);n>0&&metin.push(\u00E7("+{n} keyif",{n:sayi(n)}))}return metin.
join(" \xB7 ")}Parcalar.tamam("uc_94y_esya3b","2026-12-28-2dcd656c-8cc337a3");
