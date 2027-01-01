// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43l_sokak3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sokakGeceEvleri(s,ayar){if(ayar.evler)return ayar.evler;const takim=sehirTakimi(s.bolge,s.bolge.split("-")[0]);return["apartman","ev","dukkan"].map((rol,i)=>{const sans=(s.plan.tohum+i*1193)%
65536/65536,ad=sehirModelSec({rol,w:11,d:10},takim,sans).model;return ad&&MODEL_DOSYALARI[ad+"_uzak"]?ad+"_uzak":null})}function sokakGeceModelleri(s,ayar={}){const adlar=[...sokakGeceEvleri(s,ayar),"\
meydan_fener","meydan_servi","yol_kamyon"];return[...new Set(adlar.filter(Boolean))].map(ad=>"model/"+ad+".glb")}async function sokakGeceKur(THREE,sahne,varlik,s,ben,ayar={}){const T=THREE,evler=sokakGeceEvleri(
s,ayar),modeller=new Map(await Promise.all(sokakGeceModelleri(s,ayar).map(async yol=>{const ad=yol.slice(6,-4);try{return[ad,await varlik.glb(yol)]}catch{return[ad,null]}}))),telefon=ayar.telefon||ayar.
kalite==="dusuk",PLAN={en:s.plan.en/100,boy:s.plan.boy/100,yol:s.plan.yol/100,yaricap:s.kural.flag.radius/100},kok=new T.Group;kok.name="sokak_gece";const ortakAg=new Set,cikti=`
    vec4 geceRengi(vec3 ton, float a) {
      vec3 c = max(ton, vec3(0.));
      vec3 d = mix(c/12.92, pow((c+.055)/1.055,vec3(2.4)), step(vec3(.04045),c));
      return linearToOutputTexel(vec4(d,a));
    }
  `,YARI=Math.PI/2,FENER_X=PLAN.en+.45,FENER_Y=3.13,ARALIK=12,PUS=4740980;function gurultuKur(){let tohum=441;const dizi=new Uint8Array(256*256*4);for(let i=0;i<dizi.length;i++)tohum=Math.imul(tohum,1664525)+
1013904223>>>0,dizi[i]=tohum>>>24;const doku=new T.DataTexture(dizi,256,256);return doku.wrapS=doku.wrapT=T.RepeatWrapping,doku.generateMipmaps=!0,doku.minFilter=T.LinearMipmapLinearFilter,doku.magFilter=
T.LinearFilter,doku.needsUpdate=!0,{value:doku}}const ortak=cikti+`
    uniform sampler2D tane;
    varying vec3 yer;
    varying float uzak;
    const vec3 pus = vec3(.282, .341, .455);
    vec3 sis(vec3 renk) {
      return mix(renk, pus, smoothstep(23., 110., uzak));
    }
    vec3 fener(vec3 p) {
      return vec3(abs(p.x)-${FENER_X}, p.y-${FENER_Y}, mod(p.z,${ARALIK}.0)-${ARALIK/2}.0);
    }
  `;function yolKur(sahne2,tane2){const malzeme=new T.ShaderMaterial({uniforms:{tane:tane2},vertexShader:`
        varying vec3 yer;
        varying float uzak;
        void main() {
          yer = (modelMatrix * vec4(position,1.)).xyz;
          vec4 v = viewMatrix * vec4(yer,1.);
          uzak = -v.z;
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:ortak+`
        void main() {
          vec2 p = yer.xz;
          vec3 akis = texture2D(tane, p * vec2(.06,.4)).rgb - .5;
          vec3 tas = texture2D(tane, p * .122).rgb - .5;
          vec3 kir = texture2D(tane, p * .0035).rgb - .5;
          vec3 nem = texture2D(tane, p * .012).rgb - .5;
          float su = smoothstep(.02,.23,kir.x+.44*nem.x+.12*tas.x);
          float benek = .087*tas.r+.061*nem.g+.072*kir.b;
          vec3 renk = vec3(.133,.163,.216) + benek;
          float yan = abs(p.x);
          float dz = min(abs(p.y), abs(abs(p.y)-${s.plan.bayraklar[0].z.toFixed(1)}*.01));
          float yol = ${PLAN.yol.toFixed(2)};
          float kenar = smoothstep(yol-.02,yol,yan);
          float asinti = smoothstep(-.2,.3,tas.r+.6*nem.y+.55*kir.r);
          float serit = step(9.4,dz)*step(1.6,mod(dz,4.))*step(yan,.069);
          float gecit = step(7.,dz)*step(dz,8.8)*step(.39,fract(yan))*step(yan,yol-.8);
          float dis = step(abs(yan-yol+.48),.06);
          renk += (vec3(.34,.26,.12)*serit+vec3(.23,.24,.25)*(gecit+dis))*asinti;
          float oluk = smoothstep(yol-.35,yol-.04,yan);
          renk *= 1.-.32*oluk;
          vec2 parca = p*vec2(1.6,2.2);
          parca.x += .5*mod(floor(parca.y),2.);
          vec2 d = abs(fract(parca)-.5);
          float derz = smoothstep(.455,.499,max(d.x,d.y));
          vec3 kaldirim = vec3(.225,.237,.277) + benek - .087*derz;
          if (yan < yol+.23) kaldirim = vec3(.365,.37,.395)+benek-.11*step(.96,fract(p.y));
          renk = mix(renk,kaldirim,kenar);
          renk *= 1.-.42*smoothstep(10.4,12.1,yan);
          vec3 bak = normalize(yer-cameraPosition);
          float ay = bak.x + .116 * abs(bak.z) + akis.r*.16 + tas.g*.12;
          renk += vec3(.12,.16,.235)*(.23+1.06*su+.64*akis.b) /
            (1.+ay*ay*75.+12.*bak.y*bak.y);
          vec3 a = fener(yer);
          renk += vec3(.39,.214,.074)*exp(-.097*dot(a.xz,a.xz))*(1.+benek);
          vec3 yansi = fener(yer - bak * (${FENER_Y} / min(-.05,bak.y)));
          vec2 iz = yansi.xz + akis.rg*vec2(1.12,3.) + nem.rb;
          float islak = (su*.87+.28)*(.94+1.49*akis.y);
          renk += vec3(.78,.455,.181)*islak / (1.+iz.x*iz.x*.83+iz.y*iz.y*.085);
          gl_FragColor = geceRengi(sis(renk),1.);
        }`}),yol=new T.Mesh(new T.PlaneGeometry(96,192),malzeme);yol.rotation.x=-YARI,sahne2.add(yol)}function gokKur(sahne2,tane2){const gok=new T.Mesh(new T.SphereGeometry(1,20,12),new T.ShaderMaterial(
{uniforms:{tane:tane2},depthWrite:!1,side:T.BackSide,vertexShader:`
        varying vec3 yon;
        void main() {
          yon = position;
          vec4 q = projectionMatrix * viewMatrix * vec4(position,0.);
          gl_Position = q.xyww;
        }`,fragmentShader:cikti+`
        uniform sampler2D tane;
        varying vec3 yon;
        void main() {
          vec3 d = normalize(yon);
          vec2 duz = d.xz / max(.1,d.y+.18);
          float sis = texture2D(tane,duz*.019).r*.6+texture2D(tane,duz*.043).b*.4;
          vec3 renk = mix(vec3(.318,.388,.516),vec3(.0784,.102,.18),
            smoothstep(.0,.51,d.y+.21*(sis-.5)));
          float ay = length(d-normalize(vec3(-.116,.269,-1.)));
          renk += vec3(.368,.436,.48)*(.64/(1.+ay*ay*125.)+.71*(1.-smoothstep(.018,.02,ay)));
          vec2 nokta = d.xy*55.;
          float yildiz = texture2D(tane,(floor(nokta)+.5)/256.).r;
          renk += vec3(.25)*(1.-smoothstep(.0,.089,length(fract(nokta)-.5)))*step(.958,yildiz);
          gl_FragColor = geceRengi(renk,1.);
        }`}));gok.frustumCulled=!1,gok.renderOrder=90,sahne2.add(gok)}function atelye(sahne2,tane2,modeller2){const kutular=[],torbalar=[],camlar=[],golgeler=[],gruplar=new Map,nesne=new T.Object3D;function ekle(liste,renk,x,y,z,w,h,d,ry=0,rx=0,rz=0){
nesne.position.set(x,y,z),nesne.rotation.set(rx,ry,rz,"YXZ"),nesne.scale.set(w,h,d),nesne.updateMatrix(),liste.push({renk,matris:nesne.matrix.clone()})}function bina(ad,x,z,w,h,d,yon,devrik=!1){const m=modeller2.
get(ad);if(!m)return;gruplar.has(ad)||gruplar.set(ad,[]);const liste=gruplar.get(ad),kutu=new T.Box3().setFromObject(m),boy=kutu.getSize(new T.Vector3),orta=kutu.getCenter(new T.Vector3);ekle(liste,16777215,
x,h/2,z,w/boy.x,(devrik?d:h)/boy.y,(devrik?h:d)/boy.z,yon,devrik?YARI:0),liste.at(-1).matris.multiply(new T.Matrix4().makeTranslation(-orta.x,-orta.y,-orta.z))}function ciz2(liste,sekil,malzeme,matris){
if(!liste.length)return;const grup=new T.InstancedMesh(sekil,malzeme,liste.length);liste.forEach(({renk,matris:m},i)=>{grup.setMatrixAt(i,matris?m.clone().multiply(matris):m),grup.setColorAt(i,new T.Color(
renk))}),sahne2.add(grup)}function boya2(doku,tur=""){return new T.ShaderMaterial({uniforms:{tane:tane2,resim:{value:doku}},defines:{...doku&&{DOKU:1},...tur&&{[tur]:1}},vertexShader:`
          varying vec3 yer, yuz, ton;
          varying vec2 st;
          varying float uzak;
          void main() {
            yer = (instanceMatrix * vec4(position,1.)).xyz;
            mat3 m = mat3(instanceMatrix);
            vec3 n = normal / vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
            yuz = normalize(m*n);
            st = uv;
            ton = instanceColor;
            vec4 v = viewMatrix*vec4(yer,1.);
            uzak = -v.z;
            gl_Position = projectionMatrix * v;
          }`,fragmentShader:ortak+`
          varying vec3 yuz, ton;
          varying vec2 st;
          uniform sampler2D resim;
          void main() {
            vec3 taban = ton;
            #ifdef DOKU
              taban *= texture2D(resim,st).rgb;
            #endif
            taban = sqrt(taban);
            vec3 n = normalize(yuz);
            vec3 f = fener(yer);
            float ay = max(0.,dot(n,vec3(-.52,.73,-.44)));
            float gok = n.y*.14 + n.z*.066;
            vec3 soguk = vec3(.319,.395,.566) * (.86+gok+.43*ay);
            vec3 lamba = vec3(1.,.602,.25) * (7.2 / (dot(f,f)+6.));
            #ifdef SK_CAM
              float t = abs(st.x-.5);
              float perde = smoothstep(.21,.46,t)*(.31+.1*cos(st.x*67.));
              float ic = .99-.43*pow(abs(st.y-.45)*2.,3.)-.49*t*t;
              vec3 renk = taban*1.4*(ic-perde);
              gl_FragColor = geceRengi(sis(renk),1.);
            #else
              #ifdef SK_KAMYON
                taban = mix(taban,vec3(.29,.32,.32),smoothstep(.02,.29,taban.b-taban.r));
              #endif
              vec3 renk = taban*(soguk+lamba) + vec3(.035,.04,.06);
              #ifdef SK_TORBA
                vec2 p = (yer.xy+yer.z)*vec2(.67,.42);
                renk *= .94+.19*texture2D(tane,p).r;
                renk *= .78+.22*smoothstep(.08,.38,st.y);
                renk *= 1.-.27*(1.-smoothstep(.0,.038,abs(st.y-.50)));
              #endif
              #ifdef SK_AHSAP
                vec3 t = texture2D(tane,vec2(yer.x+yer.z,yer.y*18.)*.012).rgb;
                renk *= .89+t.r*.18;
                if (abs(yer.x)>11.) {
                  float kat = mod(yer.y-.38,3.);
                  renk *= .76+.24*smoothstep(.0,.64,3.-kat);
                }
              #endif
              #ifdef SK_LAMBA
                float cam = (1.-smoothstep(.19,.37,abs(f.y)))*smoothstep(.21,.52,taban.r);
                renk += vec3(1.,.773,.432)*cam*1.6;
              #endif
              renk *= .63+.37*smoothstep(-.04,.63,yer.y);
              gl_FragColor = geceRengi(sis(renk),1.);
            #endif
          }`})}function yerlestir(){for(const[ad,liste]of gruplar){const kok2=modeller2.get(ad);kok2.updateMatrixWorld(!0),kok2.traverse(o=>{if(!o.isMesh)return;const tur=ad==="meydan_fener"?"SK_LAMBA":
ad==="yol_kamyon"?"SK_KAMYON":"";ortakAg.add(o.geometry),ciz2(liste,o.geometry,boya2(o.material.map,tur),o.matrixWorld)})}const kutu=new T.BoxGeometry;ciz2(kutular,kutu,boya2(null,"SK_AHSAP")),ciz2(camlar,
kutu,boya2(null,"SK_CAM"));const torba=new T.SphereGeometry(.5,telefon?6:8,4),konum=torba.attributes.position,sisir=v=>Math.sign(v)*.5*Math.pow(Math.abs(v)*2,.39);for(let i=0;i<konum.count;i++)konum.setXYZ(
i,sisir(konum.getX(i)),sisir(konum.getY(i)),sisir(konum.getZ(i)));torba.computeVertexNormals(),ciz2(torbalar,torba,boya2(null,"SK_TORBA")),ciz2(golgeler,new T.PlaneGeometry().rotateX(-YARI),new T.ShaderMaterial(
{transparent:!0,depthWrite:!1,vertexShader:`
          varying vec2 p;
          void main() {
            p = (uv-.5)*2.;
            gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
          }`,fragmentShader:cikti+`
          varying vec2 p;
          void main() {
            vec2 q = max(vec2(0.),abs(p)-.36);
            gl_FragColor = geceRengi(vec3(.024,.033,.058),.73*(1.-smoothstep(.04,.64,length(q))));
          }`}))}return{yerlestir,bina,kutu:(...p)=>ekle(kutular,...p),torba:(...p)=>ekle(torbalar,...p),cam:(...p)=>ekle(camlar,...p),golge:(x,z,w,d)=>ekle(golgeler,0,x,.012,z,w,1,d)}}function siperler({
kutu,torba,bina,golge}){const cuval=[12888440,11967336,13021069,11179371,11838336];for(const e of s.plan.engeller){const{tur}=e,x=(e.sol+e.sag)/200,z=(e.alt+e.ust)/200,w=(e.sag-e.sol)/100,d=(e.ust-e.alt)/
100,h=e.h/100;if(golge(x,z,w*1.56,d*1.65),tur==="arac"){const boyuna=d>w,devrik=!boyuna&&Math.abs(x)<2,yan=z<0?-1:1,aci=boyuna?Math.sign(x)*YARI:yan===1?0:Math.PI,uzun=Math.max(w,d),dar=Math.min(w,d);
bina("yol_kamyon",x,z,uzun,h,dar,aci,devrik);const yuk=(renk,yukseklik,kay,en,boy,derinlik)=>{const a=kay*uzun,b=devrik?(yukseklik-.5)*dar:0;kutu(renk,x+a*Math.cos(aci)+b*Math.sin(aci),devrik?h/2:h*yukseklik,
z-a*Math.sin(aci)+b*Math.cos(aci),en*uzun,boy*(devrik?dar:h),derinlik*(devrik?h:dar),aci,devrik?YARI:0)};modeller.get("yol_kamyon")||(yuk(2633273,.36,0,.98,.52,.92),yuk(4345953,.66,.29,.36,.63,.91),yuk(
1383978,.72,.29,.37,.27,.93)),yuk(6843217,.68,-.198,.547,.57,.9);for(const kay of[-.438,-.192,.036])yuk(4405034,.69,kay,.018,.59,.925);for(const y of[.54,.9])yuk(9409137,y,-.198,.555,.026,.922)}else if(tur===
"kum"){const n=Math.round(w/.84);for(let s2=0;s2<4;s2++)for(let i=0;i<n+s2%2;i++){const sol=Math.max(i-.5*(s2%2),0),sag=Math.min(i+1-.5*(s2%2),n),k=(i*3+s2*4)%cuval.length;torba(cuval[k],x+((sol+sag)/
n-1)*w/2,(s2+.5)*h/4,z+.014*(2-k),(sag-sol)*w/n+.028,h/4+.023,d*(1-.035*s2),.022*(k-2),.015*(2-k),.019*(2-k))}}else{for(let i=0;i<8;i++)kutu([9724728,10515787,8873027][i%3],x,(i+.5)*h/8,z,w-.14,h/8-.009,
d-.14);for(const yon of[-1,1]){for(const taraf of[-1,1])kutu(5133136,x+yon*(w-.16)/2,h/2,z+taraf*(d-.16)/2,.16,h,.16);for(const pay of[.04,.5,.96])kutu(13277533,x,pay*h,z+yon*(d-.074)/2,w-.33,.111,.074),
kutu(13277533,x+yon*(w-.074)/2,pay*h,z,.074,.111,d-.33);for(const[pay,egim]of[[.27,.55],[.73,-.55]])kutu(12817752,x,h*pay,z+yon*(d-.055)/2,Math.hypot(w-.39,egim),.113,.05,0,0,Math.atan2(egim,w-.39)),kutu(
12817752,x+yon*(w-.055)/2,h*pay,z,Math.hypot(d-.39,egim),.113,.05,YARI,0,Math.atan2(egim,d-.39))}}}}function sokakYuzu({kutu,bina,cam,golge}){for(const taraf of[-1,1]){const yon=-taraf*YARI;for(let i=-6;i<=
6;i++){const s2=i*taraf,z=i*9,ev=s2===0||Math.abs(s2)===4?evler[1]:s2===2||s2===-6?evler[0]:evler[2];if(s2%2===0&&modeller.get(ev)){const h=ev===evler[1]?12:ev===evler[0]?15:8;bina(ev,taraf*(PLAN.en+5.3),
z,9.07,h,8,yon)}else{const kat=s2===1||s2===-3?3:4,h=3*kat+.55,dis=PLAN.en+1.22,yap=(islem,renk,y,dz,derinlik,w,h2,d)=>islem(renk,taraf*(dis-derinlik),y,z+dz,d,h2,w),duvar=s2>0?9602422:11643291;yap(kutu,
duvar,h/2,0,-4,9,h,8),yap(kutu,4671573,h+.38,0,-4,9,.77,8),yap(kutu,3159105,h+1.13,1,-2,.64,1.23,.72);for(const kenar of[-4.22,4.22])yap(kutu,11117976,h/2,kenar,.034,.36,h,.22);for(let j=0;j<=kat&&(yap(
kutu,12956828,.38+j*3,0,.06,9,.19,.31),j!==kat);j++){if(j===1||j===kat-1){yap(kutu,12297347,.69+j*3,0,.42,7.81,.16,.88),yap(kutu,3486784,1.58+j*3,0,.8,7.8,.09,.11);for(let k=-14;k<=14;k+=telefon?2:1)yap(
kutu,4210500,1.17+j*3,.277*k,.8,.056,.78,.063)}for(let a=-1;a<=1;a++){const u=2.65*a,y=1.77+3*j;if(j===0&&a===0){yap(kutu,2696742,1.41,u,.18,2.02,2.82,.47),yap(kutu,6635056,1.23,u,.424,1.74,2.46,.04),
yap(cam,12223311,2.58,u,.424,1.72,.24,.04);for(const yon2 of[-1,1])yap(kutu,2632755,1.75,.44*yon2,.45,.67,1,.05),yap(kutu,9199679,.62,.44*yon2,.45,.62,.86,.05),yap(kutu,12819035,1.19,.14*yon2,.49,.09,
.26,.07);yap(kutu,7886919,2.86,0,.48,2.56,.15,1.11),yap(kutu,9867923,.094,0,.55,2.28,.188,1.18);continue}const yanik=(j*5+a*4+s2+12)%7<3;yap(kutu,2500147,y,u,.03,1.65,2,.17),yap(yanik?cam:kutu,yanik?j%
2?13603410:12547129:3687265,y,u,.12,1.36,1.69,.05),yap(kutu,3420996,y,u,.16,.082,1.7,.065),yap(kutu,3618373,y+.34,u,.16,1.47,.083,.064),yap(kutu,13613458,y-1,u,.13,1.92,.106,.43)}}}}for(let z=-54;z<=54;z+=
ARALIK){const x=taraf*FENER_X;if(modeller.get("meydan_fener")&&(z*taraf+54)%(2*ARALIK)===0)bina("meydan_fener",x,z,.86,4.1,.85,yon);else{kutu(3420471,x,.3,z,.35,.6,.35),kutu(5325629,x,1.64,z,.117,2.79,
.117),kutu(5062200,x,2.73,z,.5,.13,.5),cam(16760964,x,FENER_Y,z,.38,.66,.38);for(const u of[-1,1])for(const v of[-1,1])kutu(3681832,x+u*.195,FENER_Y,z+v*.195,.044,.66,.044);kutu(3749955,x,3.51,z,.62,.12,
.62),kutu(3616823,x,3.64,z,.34,.16,.34),kutu(9859928,x,3.82,z,.07,.23,.07)}golge(x,z,1.28,1.25)}bina("meydan_servi",taraf*12.1,taraf*4.4,1.81,6.84,1.84,yon);for(let i=-7;i<=7;i++){const h=6+(i*i*3+5*i+
50)%11,z=taraf*(77+Math.abs(i%3)*3);kutu(4211796,i*6,h/2,z,6.1,h,8),kutu(4143426,i*6+1.4,h+1,z,1.1,3,1.1);for(let a=0;a<6;a++){const y=2+a*2.25;y>h-1||(a+i)%3===0||cam(8542004,i*6-1.2,y,z-taraf*4,.8,.98,
.12)}}for(let a=-6;a<=6;a++){const x=1.75*a,z=taraf*(PLAN.boy+2);kutu(7565668,x,.48,z,1.69,.96,.54),kutu(8880758,x,.19,z,1.72,.38,.86),kutu(4011823,x,.73,z-taraf*.28,1.68,.31,.033);for(const bordur of[
-.59,0,.59])kutu(15183443,x+bordur,.73,z-taraf*.312,.18,.345,.035,0,0,.57)}}for(const z of[-49,-24,-3,21,47])for(const y of[8.26,8.73])for(let i=-6;i<=6;i++)kutu(2499114,2*i,y+.047*i*i,z,2.12,.032,.032,
0,0,Math.atan(.047*i))}function atmosferKur(sahne2,tane2){const zaman={value:0};function katman(tur,nokta){const malzeme=new T.ShaderMaterial({uniforms:{zaman,tane:tane2},defines:{[tur]:1},transparent:!0,
depthWrite:!1,blending:tur==="SK_DUMAN"?T.NormalBlending:T.AdditiveBlending,vertexShader:`
          varying vec2 p;
          varying float guc;
          uniform float zaman;
          void main() {
            vec3 orta = instanceMatrix[3].xyz;
            float cap = instanceMatrix[0].x;
            guc = 1.;
            #ifdef SK_FISEK
              float pay = mod(zaman+4.+step(0.,orta.z)*8.5,17.)/17.;
              float cikis = 1.-pow(max(0.,1.-pay*9.),2.);
              orta.x += 3.*sin(pay*3.)-.38*cos(pay*13.);
              orta.y = 3.3+13.*cikis-7.2*pay;
              guc = smoothstep(0.,.035,pay)*(1.-smoothstep(.89,1.,pay))*(1.+.048*sin(zaman*26.));
            #endif
            vec4 v = viewMatrix*vec4(orta,1.);
            v.xy += position.xy*cap;
            guc *= 1.-smoothstep(37.,96.,-v.z);
            p = uv*2.-1.;
            gl_Position = projectionMatrix*v;
          }`,fragmentShader:cikti+`
          uniform float zaman;
          uniform sampler2D tane;
          varying vec2 p;
          varying float guc;
          void main() {
            float d = dot(p,p);
            #ifdef SK_DUMAN
              vec2 ak = p-vec2(.017,.103)*zaman;
              float is = texture2D(tane,ak*.012).g+.5*texture2D(tane,ak*.041).r;
              float gen = .52+.34*p.y;
              float bulut = max(0.,1.-abs(p.x-.25*p.y-.21*(is-.7))/gen);
              gl_FragColor = geceRengi(mix(vec3(.61,.295,.118),vec3(.08,.10,.15),smoothstep(-.87,-.12,p.y)),
                bulut*(1.-p.y*p.y)*min(1.,is)*guc);
            #else
              float dusus = 1.-smoothstep(0.,1.,d);
              vec3 renk = vec3(1.,.567,.198)*(.61/(1.+34.*d)+.43*exp(-260.*d));
              #ifdef SK_FISEK
                renk = vec3(1.,.735,.368)*(.59/(1.+33.*d)+1.6*exp(-2300.*d));
                renk += vec3(.32,.204,.092)*exp(-430.*abs(p.y)-5.*abs(p.x));
              #endif
              gl_FragColor = geceRengi(renk,guc*dusus);
            #endif
          }`}),perde=new T.InstancedMesh(new T.PlaneGeometry,malzeme,nokta.length);nokta.forEach(([x,y,z,cap],i)=>perde.setMatrixAt(i,new T.Matrix4().makeScale(cap,cap,cap).setPosition(x,y,z))),perde.
frustumCulled=!1,sahne2.add(perde)}const haleler=[];for(const s2 of[-1,1]){for(let z=-54;z<=54;z+=ARALIK)haleler.push([s2*(FENER_X-.31),FENER_Y,z,5.27]);haleler.push([s2*4,3.04,s2*68,18])}return katman(
"SK_DUMAN",[[4,11,69,23],[-4,11,-69,23],[-14,16,75,29],[15,16,-74,30]]),katman("SK_HALE",haleler),katman("SK_FISEK",[[5,0,-19,16],[-5,0,19,16]]),sure=>{zaman.value=sure}}const boya={kirmizi:16206907,mavi:3382524,
bos:15184721};function isaretKur(sahne2,yer){const cisim=(geo,mal,y)=>{const m=new T.Mesh(geo,mal);return m.position.set(yer.x/100,y,yer.z/100),sahne2.add(m),m},demir=new T.MeshStandardMaterial({color:10790315,
roughness:.61,metalness:.25,emissive:2106420}),pirinc=new T.MeshStandardMaterial({color:16235634,emissive:7684385});cisim(new T.CylinderGeometry(.042,.078,7.2,12),demir,3.6),cisim(new T.CylinderGeometry(
.26,.35,.22,12),demir,.11),cisim(new T.CylinderGeometry(.097,.155,.68,10),pirinc,.43),cisim(new T.CylinderGeometry(.066,.066,6.7,8,!0,0,.23),pirinc,3.79),cisim(new T.SphereGeometry(.108,12,8),pirinc,7.21),
cisim(new T.CylinderGeometry(.011,.011,6.45,5),pirinc,3.7).position.x+=.14;const pay={value:0},renk={value:new T.Color(boya.bos)},zaman={value:0},yuzey=new T.PlaneGeometry(2.48,1.47,telefon?14:28,telefon?
6:10).translate(1.29,0,0),damga={value:0},kumas=cisim(yuzey,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{renk,zaman,damga},vertexShader:`
        uniform float zaman;
        varying vec2 d;
        varying float golge;
        void main(){
          d=uv;
          vec3 p=position;
          float faz=uv.x*9.0-zaman*3.6+uv.y*.92;
          p.z+=uv.x*(sin(faz)*.26+sin(faz*1.76)*.08);
          p.y+=uv.x*(-.2+cos(faz*.8)*.09+.10*sin(zaman*2.4));
          p.x-=.18*(1.-abs(.5-uv.y)*2.)*smoothstep(.89,1.,uv.x);
          golge=.83+.18*cos(faz)+.06*sin(faz*2.)+.12*uv.y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform vec3 renk;
        uniform float damga;
        varying vec2 d;
        varying float golge;
        void main(){
          float kenar=min(d.y,1.-d.y);
          float ip=1.-smoothstep(.003,.009,abs(kenar-.057));
          vec2 y=(d-vec2(.445,.5))*vec2(1.68,1.);
          float ok=damga<0. ? length(y) : abs(y.x)+abs(y.y);
          float arma=1.-smoothstep(.024,.033,abs(ok-.264));
          if (damga!=0.) arma+=1.-smoothstep(.072,.08,ok);
          gl_FragColor=vec4(mix(renk,vec3(1.,.875,.58),max(ip*.6,arma))*golge,1.);
          #include <colorspace_fragment>
        }`}),5.45),lamba=new T.SpotLight(16767898,19,8,.54,.85,1.14);lamba.position.set(yer.x/100+.62,.22,yer.z/100+.65),lamba.target.position.set(yer.x/100+.35,5,yer.z/100),sahne2.add(lamba,lamba.target);
const r=PLAN.yaricap,alan=cisim(new T.PlaneGeometry(2*r+.5,2*r+.5),new T.ShaderMaterial({uniforms:{renk,pay,zaman,R:{value:r}},depthWrite:!1,transparent:!0,blending:T.AdditiveBlending,vertexShader:`
        varying vec2 yer;
        void main(){
          yer=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform vec3 renk;
        uniform float pay,zaman,R;
        varying vec2 yer;
        void main(){
          float u=length(yer);
          float a=atan(yer.x+.00001,-yer.y+.00001)/6.283185+.5;
          float kenar=abs(u-R);
          float iz=(1.-smoothstep(.023,.069,kenar))*.66;
          float t=fract(a*48.);
          float duzen=smoothstep(.04,.09,t)*(1.-smoothstep(.86,.91,t));
          float dis=(1.-smoothstep(.051,.132,abs(u-R+.22)))*duzen;
          float nabiz=.56+.11*sin(zaman*3.);
          float guc=iz+dis*mix(.16,.78,step(a,pay))+.3*nabiz*exp(-kenar*3.)+.48*exp(-u*1.22);
          gl_FragColor=vec4(renk,clamp(guc,0.,1.));
          #include <colorspace_fragment>
        }`}),.036);return alan.rotation.x=-Math.PI/2,function(f,t,takim,parlama){zaman.value=f.cekisen?t*2:t;const ilerleme=f.ip/s.kural.flag.full;pay.value=Math.abs(ilerleme);const taraf=(f.sahip||Math.
sign(f.ip))===takim?"kirmizi":"mavi";damga.value=ayar.tercih?.isaret?f.sahip?f.sahip===takim?1:-1:0:1,renk.value.setHex(Math.abs(ilerleme)<.001?boya.bos:boya[taraf]),parlama>0&&renk.value.lerp(sayimRengi,
.64*parlama),kumas.position.y=4.15+2.03*Math.abs(ilerleme)}}const eskiSis=sahne.fog,eskiGok=sahne.background;sahne.background=new T.Color(1317422),sahne.fog=new T.Fog(PUS,23,110);const ay=new T.DirectionalLight(
10270195,.86);ay.position.set(-25,35,-21);let iz;!ayar.telefon&&ayar.kalite!=="dusuk"&&(ay.castShadow=!0,ay.shadow.mapSize.set(1024,1024),Object.assign(ay.shadow.camera,{left:-11,right:11,top:11,bottom:-11,
near:24,far:72}),ay.shadow.camera.updateProjectionMatrix(),ay.shadow.bias=-4e-4,ay.shadow.normalBias=.025,iz=new T.Mesh(new T.PlaneGeometry(22,22).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.33,
depthWrite:!1})),iz.receiveShadow=!0,kok.add(ay.target,iz));const dolgu=new T.DirectionalLight(16764053,.48);dolgu.position.set(3,4,9),kok.add(ay,dolgu,new T.HemisphereLight(9481435,9537696,.45));const tane=gurultuKur(),
yapim=atelye(kok,tane,modeller);gokKur(kok,tane),yolKur(kok,tane),siperler(yapim),sokakYuzu(yapim),yapim.yerlestir();const isaretler=s.bayraklar.map(f=>isaretKur(kok,f)),sayimRengi=new T.Color(16772014),
hava=atmosferKur(kok,tane);sahne.add(kok);const tahta=new T.InstancedMesh(new T.BoxGeometry,new T.MeshStandardMaterial({roughness:.94}),10*s.kural.squad*s.kural.barricade.limit);tahta.frustumCulled=!1;
const parca=new T.Object3D,boyaTahta=new T.Color;kok.add(tahta);function barikatlar(d){let n=0;function ekle(renk,x,y,z,w,h,b,rz){parca.position.set(x,y,z),parca.rotation.z=rz,parca.scale.set(w,h,b),parca.
updateMatrix(),tahta.setMatrixAt(n,parca.matrix),tahta.setColorAt(n++,boyaTahta.setHex(renk))}for(let j=d.plan.engeller.length;j<d.engeller.length;j++){const b=d.engeller[j],x=(b.sol+b.sag)/200,z=(b.alt+
b.ust)/200,w=(b.sag-b.sol)/100,h=b.h/100,boy=(b.ust-b.alt)/100,hasar=b.kalan<d.kural.barricade.bombs;for(let i=0;i<4;i++)ekle(i%2?9660995:11766872,x,(i+.5)*h/4,z,w,h/4-.012,boy*.61,hasar?.024*(i-2):0);
for(const yon of[-1,1]){for(const k of[-1,1])ekle(4667442,x+k*w*.39,h/2,z+yon*boy*.4,.13,h,boy*.2,0);ekle(13871472,x,h/2,z+yon*boy*.39,w*.78,.1,boy*.12,yon*.29)}}tahta.count=n,tahta.visible=n>0,n&&(tahta.
instanceMatrix.needsUpdate=!0,tahta.instanceColor.needsUpdate=!0)}function ciz(d,t,dt,goz,macAni=t){if(iz){const z=Math.round(d.askerler[ben].z/5)/20;iz.position.set(0,.006,z),ay.target.position.z=z,ay.
position.z=z-21}hava(t);const adim=d.kural.countSteps[d.sayimlar.length-1],parlama=adim?Math.max(0,1-(macAni-adim*d.kural.stepMs/1e3)/1.5):0;for(let i=0;i<isaretler.length;i++)isaretler[i](d.bayraklar[i],
t,d.askerler[ben].takim,parlama);barikatlar(d)}function kapat(){sahne.remove(kok),sahne.fog=eskiSis,sahne.background=eskiGok;const geometri=new Set,malzeme=new Set;kok.traverse(o=>{o.isInstancedMesh&&
o.dispose(),o.geometry&&!ortakAg.has(o.geometry)&&geometri.add(o.geometry),o.material&&malzeme.add(o.material)});for(const g of geometri)g.dispose();for(const m of malzeme)m.dispose();tane.value.dispose()}
return ciz(s,0,0,null),{ciz,kapat}}Parcalar.tamam("uc_43l_sokak3b","2027-01-01-81ecfb07-e13b42f3");
