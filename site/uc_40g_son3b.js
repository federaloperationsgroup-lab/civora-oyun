// Civora istemcisi 2026-12-28-92fd4ee1-7f39cbe0 (uc_40g_son3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";const SON_ISIK={gunduz:{poz:.8,g1:1.6,g2:1.5,r2:3.4,bloom:.25,esik:3,kon:.42,doy:1.18,yansi:.85,puruz:.05,gok:[.45,.58,.72],sis:.28,sisBas:20,sisBoy:80,sisRenk:[.8,.92,1.08],fener:0,ayir:.7},batim:{poz:.85,
g1:1.6,g2:1.5,r2:3.4,bloom:.45,esik:1.6,kon:.42,doy:1.15,yansi:.9,puruz:.05,gok:[.95,.62,.4],sis:.45,sisBas:14,sisBoy:70,sisRenk:[1,.7,.46],fener:0,ayir:.9},gece:{poz:1.05,g1:1.5,g2:1.3,r2:3,bloom:.9,
esik:.8,kon:.35,doy:1.15,yansi:1,puruz:.04,gok:[.03,.05,.11],sis:.3,sisBas:16,sisBoy:60,sisRenk:[.05,.07,.14],fener:8,ayir:.7},kisla:{poz:.92,g1:1.5,g2:1.3,r2:3.2,bloom:.2,esik:3,kon:.32,doy:1.12,yansi:0,
puruz:0,sis:.18,sisBas:26,sisBoy:80,sisRenk:[.8,.92,1.08],fener:0,ayir:.6},r1:.55,golge:[.3,.27,.36],fenerY:3,fenerErisim:13};function sonGecisKur(THREE,renderer){const gl=renderer.getContext();if(!(renderer.
capabilities.isWebGL2&&renderer.extensions.has("EXT_color_buffer_float")&&[gl.RGBA16F,gl.DEPTH_COMPONENT24].every(bicim=>gl.getInternalformatParameter(gl.RENDERBUFFER,bicim,gl.SAMPLES)?.includes(4))))
return{ciz:()=>!1,yokEt(){}};const boy=new THREE.Vector2,ekran=new THREE.Scene,dik=new THREE.OrthographicCamera(-1,1,1,-1,0,1),malzemeler=[],hedefler=[];function hedef(bolen,ana2=!1,tek=!1){const h=new THREE.
WebGLRenderTarget(1,1,{type:tek?THREE.UnsignedByteType:THREE.HalfFloatType,format:tek?THREE.RedFormat:THREE.RGBAFormat,depthBuffer:ana2,samples:ana2?4:0});return ana2&&(h.civoraAna=!0,h.depthTexture=new THREE.
DepthTexture(1,1,THREE.UnsignedIntType)),hedefler.push({h,bolen}),h}const ana=hedef(1,!0),kucuk=hedef(2,!1,!0),kucukSon=hedef(2,!1,!0),buyuk=hedef(4,!1,!0),buyukSon=hedef(4,!1,!0),parlak=hedef(2),ara1=hedef(
4),par1=hedef(4),ara2=hedef(8),par2=hedef(8),v=value=>({value}),u={tR:v(ana.texture),tD:v(ana.depthTexture),tA:v(null),tKucuk:v(null),tBuyuk:v(null),tPar1:v(null),tPar2:v(null),tYansi:v(null),uCW:v(new THREE.
Matrix4),uSinir:v(new THREE.Vector4),uYansi:v(0),uPuruz:v(0),uPx:v(new THREE.Vector2),uY:v(new THREE.Vector2),uPI:v(new THREE.Matrix4),uP:v(new THREE.Matrix4),uR:v(0),uGuc:v(0),uEsik:v(0),uKucuk:v(!1),
uBuyuk:v(!1),uBloom:v(0),uGolge:v(new THREE.Vector3(...SON_ISIK.golge)),uSis:v(0),uSisBas:v(0),uSisBoy:v(0),uSisRenk:v(new THREE.Vector3),uFener:v(0),uFenerN:v(0),uLamba:v(Array.from({length:24},()=>new THREE.
Vector4)),uDoy:v(0),uKon:v(0),uAyir:v(0),uTon:v(0),toneMappingExposure:v(1),uFoto:v(new THREE.Vector2),uCevre:v(!1)};function program(kod){const m=new THREE.ShaderMaterial({vertexShader:"varying vec2 \
vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv;
`+kod,uniforms:u,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:THREE.NoBlending});return malzemeler.push(m),m}const konum=`
    uniform sampler2D tD;
    uniform mat4 uPI;
    uniform vec2 uPx;
    vec3 yer(vec2 q) {
      q = (floor(q / uPx) + 0.5) * uPx;
      vec4 p = uPI * vec4(vec3(q, texture2D(tD, q).x) * 2. - 1., 1.);
      return p.xyz / p.w;
    }
    vec3 normalBul(vec3 p) {
      vec3 r=yer(vUv+vec2(uPx.x,0.))-p, l=p-yer(vUv-vec2(uPx.x,0.));
      vec3 a=yer(vUv+vec2(0.,uPx.y))-p, b=p-yer(vUv-vec2(0.,uPx.y));
      vec3 n=cross(abs(r.z)<abs(l.z)?r:l, abs(a.z)<abs(b.z)?a:b);
      return n / max(length(n),1.e-10);
    }`,temas=program(konum+`
    uniform mat4 uP;
    uniform float uR,uGuc;
    void main(){
      if(texture2D(tD,vUv).x >= 0.99999){ gl_FragColor=vec4(1.); return; }
      vec3 p=yer(vUv), n=normalBul(p);
      float rp=clamp(uR*uP[1][1]*0.5/max(0.05,(uP*vec4(p,1.)).w)/uPx.y,3.,260.);
      float ilk=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
      float toplam=0.;
      for(int i=0;i<8;i++){
        float aci=ilk+float(i)*2.3999632, t=(float(i)+0.5)/8.;
        vec2 uv=vUv+vec2(cos(aci),sin(aci))*(1.5+t*t*rp)*uPx;
        if(uv.x<0. || uv.y<0. || uv.x>1. || uv.y>1.) continue;
        vec3 q=yer(uv)-p;
        float m=length(q);
        toplam+=max(dot(q,n)/(m+1.e-5)-0.13,0.)*max(0.,1.-m*m/(uR*uR));
      }
      gl_FragColor=vec4(vec3(clamp(1.-toplam*uGuc/8.,0.,1.)),1.);
    }`),yumusat=program(konum+`
    uniform sampler2D tA;
    uniform vec2 uY;
    void main(){
      float z=-yer(vUv).z, s=0., agirlik=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){
        vec2 q=vUv+vec2(float(x),float(y))*uY;
        float k=exp(-abs(yer(q).z+z)/(0.015*z+0.02))*(x==0?2.:1.)*(y==0?2.:1.);
        s+=texture2D(tA,q).x*k;
        agirlik+=k;
      }
      gl_FragColor=vec4(vec3(s/agirlik),1.);
    }`),isik=program(`
    uniform sampler2D tR;
    uniform float uEsik;
    void main(){
      vec3 c=texture2D(tR,vUv).rgb;
      float l=max(c.r,max(c.g,c.b));
      gl_FragColor=vec4(min(c,vec3(3.))*smoothstep(uEsik,uEsik+0.35,l),1.);
    }`),yay=program(`
    uniform sampler2D tA;
    uniform vec2 uY;
    void main(){
      vec3 x=texture2D(tA,vUv).rgb*0.227027;
      x+=0.316216*(texture2D(tA,vUv+uY*1.384615).rgb+texture2D(tA,vUv-uY*1.384615).rgb);
      x+=0.070270*(texture2D(tA,vUv+uY*3.230769).rgb+texture2D(tA,vUv-uY*3.230769).rgb);
      gl_FragColor=vec4(x,1.);
    }`),son=program(konum+`
    ${THREE.ShaderChunk.tonemapping_pars_fragment}
    uniform sampler2D tR,tKucuk,tBuyuk,tPar1,tPar2;
    uniform bool uKucuk,uBuyuk;
    uniform mat4 uCW;
    uniform vec4 uSinir;
    uniform float uYansi,uPuruz;
    uniform sampler2D tYansi;
    vec3 yansima(vec3 x, vec3 p) {
      vec3 w=(uCW*vec4(p,1.)).xyz;
      if(abs(w.y)>0.12 || any(lessThan(w.xz,uSinir.xy)) || any(greaterThan(w.xz,uSinir.zw))) return x;
      vec3 yukari=vec3(uCW[0].y,uCW[1].y,uCW[2].y);
      if(dot(normalBul(p),yukari)<0.8) return x;
      float F=0.04+0.96*pow(1.-clamp(dot(-normalize(p),yukari),0.,1.),5.);
      vec2 q=vec2(vUv.x,1.-vUv.y);
      vec2 r=uPx*(1.+min(4.,uPuruz*length(p)*3.));
      vec3 renk=0.4*texture2D(tYansi,q).rgb;
      renk+=0.15*(texture2D(tYansi,q+r).rgb+texture2D(tYansi,q-r).rgb);
      r.y=-r.y;
      renk+=0.15*(texture2D(tYansi,q+r).rgb+texture2D(tYansi,q-r).rgb);
      return mix(x,min(renk,vec3(4.)),min(F*uYansi,0.72));
    }
    uniform vec3 uGolge,uSisRenk;
    uniform vec4 uLamba[24];
    uniform int uTon,uFenerN;
    uniform float uBloom,uFener,uSis,uSisBas,uSisBoy,uDoy,uKon,uAyir;
    uniform vec2 uFoto;
    uniform bool uCevre;
    vec3 fotograf(vec3 renk) {
      float yaricap = uFoto.y * smoothstep(uFoto.x, uFoto.x + 12., -yer(vUv).z);
      if (yaricap < 0.3) return renk;
      float agirlik = 1.;
      for (int i=1; i<=16; i++) {
        float a = float(i)*2.3999632;
        vec2 q = vUv + uPx * vec2(cos(a),sin(a)) * (sqrt(float(i)/16.) * yaricap);
        float w = smoothstep(uFoto.x,uFoto.x+1.,-yer(q).z);
        renk += texture2D(tR,q).rgb*w;
        agirlik += w;
      }
      return renk/agirlik;
    }
    void main(){
      vec4 c=texture2D(tR,vUv);
      if(uCevre && texture2D(tD,vUv).x>=0.99999){ gl_FragColor=linearToOutputTexel(vec4(c.rgb,1.)); return; }
      vec3 x=uFoto.y > 0. ? fotograf(c.rgb) : c.rgb;
      if((uSis>0. || uFenerN>0 || uYansi>0.) && texture2D(tD,vUv).x<0.99999){
        vec3 p=yer(vUv);
        if(uYansi>0.) x=yansima(x,p);
        if(uFenerN>0){
          vec3 n=normalBul(p);
          float top=0.;
          for(int i=0;i<24;i++){
            if(i>=uFenerN) break;
            vec3 l=uLamba[i].xyz-p;
            float m=length(l);
            top+=uLamba[i].w*max(0.,dot(n,l/max(m,0.0001))*0.8+0.2)*(1.-smoothstep(4.,13.,m))/(1.+m*m*0.16);
          }
          x*=1.+vec3(1.,0.66,0.30)*top*uFener;
        }
        float pus=(1.-exp(-max(length(p)-uSisBas,0.)/uSisBoy))*uSis;
        x=mix(x,uSisRenk,pus);
      }
      float a=uKucuk?texture2D(tKucuk,vUv).x:1.;
      if(uBuyuk) a*=mix(1.,texture2D(tBuyuk,vUv).x,0.85);
      x*=mix(uGolge,vec3(1.),a);
      if(uBloom>0.) x+=(texture2D(tPar1,vUv).rgb*0.55+texture2D(tPar2,vUv).rgb*0.45)*uBloom;
      if(uTon==1) x=ACESFilmicToneMapping(x);
      else if(uTon==2) x=AgXToneMapping(x);
      else x*=toneMappingExposure;
      x=linearToOutputTexel(vec4(max(x,vec3(0.)),1.)).rgb;
      const vec3 parlaklik=vec3(0.299,0.587,0.114);
      x=clamp(mix(vec3(dot(x,parlaklik)),x,uDoy),0.,1.);
      x=mix(x,x*x*(3.-2.*x),uKon);
      vec3 ton=mix(vec3(0.93,0.98,1.09),vec3(1.05,1.01,0.93),smoothstep(0.12,0.72,dot(x,parlaklik)));
      x=clamp(x*mix(vec3(1.),ton,uAyir),0.,1.);
      vec2 q=vUv-0.5;
      gl_FragColor=vec4(x*(1.-dot(q,q)*0.28)*c.a,c.a);
    }`),perde=new THREE.Mesh(new THREE.PlaneGeometry(2,2),son);perde.frustumCulled=!1,ekran.add(perde);function gec(m,h){perde.material=m,renderer.setRenderTarget(h),renderer.render(ekran,dik)}function temasYaz(r,guc,ham,sonuc){
u.uR.value=r,u.uGuc.value=guc,gec(temas,ham),u.tA.value=ham.texture,u.uY.value.set(1/ham.width,1/ham.height),gec(yumusat,sonuc)}function isikYay(kaynak,ara,sonuc,pay){u.tA.value=kaynak.texture,u.uY.value.
set(pay/ara.width,0),gec(yay,ara),u.tA.value=ara.texture,u.uY.value.set(0,pay/sonuc.height),gec(yay,sonuc)}const kesit=new THREE.Frustum,matris=new THREE.Matrix4,kure=new THREE.Sphere;kure.radius=SON_ISIK.
fenerErisim;const goz=new THREE.Vector3,uzaklik=new Float64Array(24);function fenerEkle(f){if(!Array.isArray(f))return;const p=kure.center.set(f[0],SON_ISIK.fenerY,f[1]);if(!kesit.intersectsSphere(kure))
return;const liste=u.uLamba.value,n=u.uFenerN.value,d=p.distanceToSquared(goz);let i=0;for(;i<n;i++){if(liste[i].x===p.x&&liste[i].z===p.z)return;if(d<uzaklik[i])break}if(i!==liste.length){for(let j=Math.
min(n,liste.length-1);j>i;j--)liste[j].copy(liste[j-1]),uzaklik[j]=uzaklik[j-1];liste[i].set(p.x,p.y,p.z,f[2]??1),uzaklik[i]=d,u.uFenerN.value=Math.min(liste.length,n+1)}}function fenerleriBul(o){fenerEkle(
o.userData.fener)}const{gunduz,batim,gece,kisla}=SON_ISIK;let a,b,g,k;function karis(ad){return a*gunduz[ad]+b*batim[ad]+g*gece[ad]+k*kisla[ad]}function ayarla(sahne,kamera,ayar){k=ayar.kisla?1:0,g=k?
0:THREE.MathUtils.clamp(ayar.gece??0,0,1),b=k?0:THREE.MathUtils.clamp(ayar.batim??0,0,1-g),a=1-k-g-b;const dusuk=ayar.kademe==="dusuk",yuksek=ayar.kademe==="yuksek"||ayar.kademe==="ultra";u.uKucuk.value=
ayar.temas??!dusuk,u.uBuyuk.value=yuksek&&u.uKucuk.value,u.uBloom.value=ayar.parilti??!dusuk?karis("bloom"):0,u.uEsik.value=karis("esik"),u.uKon.value=karis("kon"),u.uDoy.value=karis("doy"),u.uAyir.value=
karis("ayir"),u.toneMappingExposure.value=renderer.toneMappingExposure*karis("poz"),u.uTon.value=renderer.toneMapping===THREE.ACESFilmicToneMapping?1:renderer.toneMapping===THREE.AgXToneMapping?2:0,u.
uSis.value=dusuk?0:karis("sis"),u.uSisBas.value=karis("sisBas"),u.uSisBoy.value=karis("sisBoy");for(let i=0;i<3;i++)u.uSisRenk.value.setComponent(i,a*gunduz.sisRenk[i]+b*batim.sisRenk[i]+g*gece.sisRenk[i]+
k*kisla.sisRenk[i]);if(u.uFener.value=yuksek?karis("fener"):0,u.uFenerN.value=0,u.uPI.value.copy(kamera.projectionMatrixInverse),u.uCevre.value=!!ayar.cevre,u.uFoto.value.set(ayar.foto?.odak??0,(ayar.
foto?.bulanik??0)*boy.y/110),u.uP.value.copy(kamera.projectionMatrix),u.uFener.value>0){goz.setFromMatrixPosition(kamera.matrixWorld),kesit.setFromProjectionMatrix(matris.multiplyMatrices(kamera.projectionMatrix,
kamera.matrixWorldInverse)),sahne.userData.fenerler?sahne.userData.fenerler.forEach(fenerEkle):sahne.traverseVisible(fenerleriBul);for(let i=0;i<u.uFenerN.value;i++){const l=u.uLamba.value[i],p=kure.center.
copy(l).applyMatrix4(kamera.matrixWorldInverse);l.set(p.x,p.y,p.z,l.w)}}}const ayna=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType}),yansiSahne=new THREE.Scene,perspektif=new THREE.PerspectiveCamera,
dikBakis=new THREE.OrthographicCamera;yansiSahne.matrixWorldAutoUpdate=!1;const gok=new THREE.Vector3;yansiSahne.background=new THREE.Color;const ters=new THREE.Matrix4().makeScale(1,-1,1),yansiKesit=new THREE.
Frustum,duzlem=new THREE.Plane,kes=new THREE.Vector4,kose=new THREE.Vector4;function yansiKamera(kamera){if(kamera.matrixWorld.elements[13]<=.02)return null;const kam=kamera.isOrthographicCamera?dikBakis:
perspektif;kam.matrixAutoUpdate=!1,kam.matrix.multiplyMatrices(ters,kamera.matrixWorld).multiply(ters),kam.updateMatrixWorld(!0),kam.layers.mask=kamera.layers.mask,kam.near=kamera.near,kam.far=kamera.
far;const P=kam.projectionMatrix.multiplyMatrices(ters,kamera.projectionMatrix).multiply(ters),PI=kam.projectionMatrixInverse.copy(P).invert();duzlem.setComponents(0,1,0,-.005).applyMatrix4(kam.matrixWorldInverse);
const n=duzlem.normal;kes.set(n.x,n.y,n.z,duzlem.constant),kose.set(Math.sign(n.x),Math.sign(n.y),1,1).applyMatrix4(PI);const d=kes.dot(kose);if(d<1e-6)return null;kes.multiplyScalar(2/d);for(let i=0;i<
4;i++)P.elements[4*i+2]=kes.getComponent(i)-P.elements[4*i+3];return PI.copy(P).invert(),yansiKesit.setFromProjectionMatrix(matris.multiplyMatrices(P,kam.matrixWorldInverse)),kam}const uzaklar=new Map,
kopyalar=[];let hazirlandi=!1,kopya=0,ucgen=0,cagri=0,yansiTur=0;function uzakAg(o){const g2=o.geometry;if(!o.userData.model||o.isInstancedMesh||o.isSkinnedMesh||!g2.index||g2.index.count<7500||!g2.attributes.
position||!g2.boundingSphere?.radius)return o;let kayit=uzaklar.get(g2);if(!kayit){if(hazirlandi||uzaklar.size>=40)return null;const geo=g2.clone();meydanUzakModel(geo,24),uzaklar.set(g2,kayit={geo,tur:yansiTur}),
hazirlandi=!0}kayit.tur=yansiTur;const m=kopyalar[kopya++]??=new THREE.Mesh(kayit.geo,o.material);return m.geometry=kayit.geo,m.material=o.material,m.matrixWorld.copy(o.matrixWorld),m}function yansit(o){
if(!o.isMesh||o.children.length||!o.material.visible||o.material.transparent||o.material.isShaderMaterial||!o.material.depthWrite||cagri<=0||o.frustumCulled&&!yansiKesit.intersectsObject(o))return;const m=uzakAg(
o);if(!m)return;const g2=m.geometry,n=(m.isInstancedMesh?m.count:g2.isInstancedBufferGeometry?g2.instanceCount:1)*Math.min(g2.drawRange.count,g2.index?.count??g2.attributes.position.count)/3;n<=0||n>ucgen||
(ucgen-=n,cagri--,yansiSahne.children.push(m))}function kisiVeIsik(o){o.isLight&&!o.children.length?yansiSahne.children.push(o):(o.userData.karakter||o.userData.yansir)&&yansit(o)}function yansiBirak(){
for(const{geo}of uzaklar.values())geo.dispose();uzaklar.clear(),ayna.dispose()}const agacMi=o=>!!o.userData.meydanAgac;function yansimaCiz(sahne,kamera,ayar){if(u.uYansi.value=0,u.tYansi.value=null,!ayar.
yansima||!(ayar.kademe==="yuksek"||ayar.kademe==="ultra")||ayar.kisla){yansiTur&&(yansiBirak(),yansiTur=0);return}const kam=yansiKamera(kamera);if(!kam)return;const sinir=sahne.yansiSinir;sinir?u.uSinir.
value.set(sinir.minX,sinir.minZ,sinir.maxX,sinir.maxZ):u.uSinir.value.set(-1e5,-1e5,1e5,1e5);const bol=ayar.kademe==="ultra"?1:2;ayna.setSize(Math.ceil(boy.x/bol),Math.ceil(boy.y/bol));for(let i=0;i<3;i++)
gok.setComponent(i,a*gunduz.gok[i]+b*batim.gok[i]+g*gece.gok[i]);yansiSahne.background.setRGB(gok.x,gok.y,gok.z);const golge=renderer.shadowMap.enabled;hazirlandi=!1,kopya=0,yansiTur++,ucgen=Math.min(
2e5,3e6-renderer.info.render.triangles-32),cagri=Math.min(96,800-renderer.info.render.calls-12);for(const[asli,kayit]of uzaklar)yansiTur-kayit.tur>120&&(kayit.geo.dispose(),uzaklar.delete(asli));try{if(sahne.
traverseVisible(kisiVeIsik),sahne.yansiKokleri)for(const kok of sahne.yansiKokleri){if(!kok.visible)continue;const bahce=kok.children.some(agacMi);for(const c of kok.children)(!bahce||agacMi(c))&&c.traverseVisible(
yansit)}yansiSahne.environment=sahne.environment,renderer.shadowMap.enabled=!1,renderer.setRenderTarget(ayna),renderer.render(yansiSahne,kam),u.uCW.value.copy(kamera.matrixWorld),u.tYansi.value=ayna.texture,
u.uYansi.value=karis("yansi"),u.uPuruz.value=karis("puruz")}finally{renderer.shadowMap.enabled=golge,yansiSahne.children.length=0,yansiSahne.environment=null;for(let i=0;i<kopya;i++)kopyalar[i].geometry=
kopyalar[i].material=null}}function ciz(sahne,kamera,ayar){if(renderer.getRenderTarget()||gl.isContextLost()||(renderer.getDrawingBufferSize(boy),boy.x<1||boy.y<1||boy.x>renderer.capabilities.maxTextureSize||
boy.y>renderer.capabilities.maxTextureSize))return!1;if(ana.width!==boy.x||ana.height!==boy.y)for(const{h,bolen}of hedefler)h.setSize(Math.ceil(boy.x/bolen),Math.ceil(boy.y/bolen));u.uPx.value.set(1/boy.
x,1/boy.y);const sifirla=renderer.info.autoReset;try{return sifirla&&renderer.info.reset(),renderer.info.autoReset=!1,renderer.setRenderTarget(ana),renderer.render(sahne,kamera),ayarla(sahne,kamera,ayar),
yansimaCiz(sahne,kamera,ayar),u.uKucuk.value&&temasYaz(SON_ISIK.r1,karis("g1"),kucuk,kucukSon),u.uBuyuk.value&&temasYaz(karis("r2"),karis("g2"),buyuk,buyukSon),u.uBloom.value>0&&(gec(isik,parlak),isikYay(
parlak,ara1,par1,1),isikYay(par1,ara2,par2,2)),u.tKucuk.value=u.uKucuk.value?kucukSon.texture:null,u.tBuyuk.value=u.uBuyuk.value?buyukSon.texture:null,u.tPar1.value=u.uBloom.value?par1.texture:null,u.
tPar2.value=u.uBloom.value?par2.texture:null,gec(son,null),!0}finally{renderer.setRenderTarget(null),renderer.info.autoReset=sifirla}}function yokEt(){for(const{h}of hedefler)h.dispose();for(const m of malzemeler)
m.dispose();yansiBirak(),perde.geometry.dispose()}return{ana,ciz,yokEt}}Parcalar.tamam("uc_40g_son3b","2026-12-28-92fd4ee1-7f39cbe0");
