// Civora istemcisi 2027-01-01-81ecfb07-e13b42f3 (uc_43m_sokak_asker3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";async function sokakAskerKur(THREE,sahne,varlik,s,ben,ayar={}){const{PI,sin,cos,min,max,abs,sqrt,exp}=Math,T=THREE,K=await varlik.json("karakter/KARAKTER.json"),poz=karakterCephePozu(K),V=(x=0,y=0,z=0)=>new T.
Vector3(x,y,z),TAU=2*PI,sinir=x=>max(0,min(1,x)),egri=x=>(x=sinir(x),x*x*(3-2*x)),ara=(a,b,t)=>a+(b-a)*t,oyuncu=ayar.tarif??{yuz:"ciddi",sac:"kisa",ten:"#D99A68",sacRenk:"#33231C"},urunler=ayar.urunler??
(ayar.gorunus&&typeof gorunusUrunleri=="function"?gorunusUrunleri(ayar.gorunus):{}),silahUrun=urunler.silah?.data??{},kumasUrun=urunler.uniforma?.data,yuz=K.yuzler[oyuncu.yuz]?oyuncu.yuz:"ciddi",nAsker=s.
askerler.length,takim=s.askerler[ben].takim,baglar=[...K.kemikler,"migfer","tufek"],olcekli=4*baglar.length,sacSinir={value:new T.Vector2(...K.sapkalar.migfer.kes)},satirBoyu=olcekli+1,kemikDokusu=new T.
DataTexture(new Float32Array(satirBoyu*nAsker*4),satirBoyu,nAsker,T.RGBAFormat,T.FloatType),golgeli=!ayar.telefon&&ayar.kalite!=="dusuk",dokuDesen=(renk,desen)=>desen&&typeof figurDesenDokusu=="functi\
on"?figurDesenDokusu(T,renk,desen):null,ceket=kumasUrun?.color??(oyuncu.giysi==="uniforma"?oyuncu.renk1:null),baski=dokuDesen(ceket,kumasUrun?.pattern?{pattern:kumasUrun.pattern,color:kumasUrun.patternColor}:
oyuncu.desen?.desen),dipDesen=dokuDesen(silahUrun.stock,silahUrun.pattern&&{pattern:silahUrun.pattern,color:silahUrun.patternColor}),NAMLU=.884;function avuc(kol,ic){const basparmak=V().crossVectors(ic,
kol).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V().crossVectors(kol,basparmak),kol,basparmak))}function tutus(K2,s2){const bilek=V(...s2>0?K2.iskelet.elSag:
K2.iskelet.elSol),yon=bilek.clone().sub(V(...s2>0?K2.iskelet.onkolSag:K2.iskelet.onkolSol)).normalize(),yonelim=avuc(yon,V(-s2,0,0)),ters=yonelim.clone().invert(),poz2=s2>0?avuc(V(-.98,.13,.14).normalize(),
V(0,1,0)):avuc(V(.21,0,1).normalize(),V(1,0,0));return{bilek,yonelim,ters,poz:poz2.multiply(ters)}}const dosyalar=new Map;function parca(ad,resim=ad){if(!dosyalar.has(ad)){const yol="karakter/"+ad;dosyalar.
set(ad,Promise.all([varlik.glb(yol+".glb"),varlik.doku("karakter/"+resim+"_doku.webp")]).then(([grup,doku])=>({geo:grup.getObjectByProperty("isMesh",!0).geometry,doku})))}return dosyalar.get(ad)}function parcalar(uzak2,yuzAdi){
return Promise.all(["giysi_uniforma","yuz_"+yuzAdi,"boyunluk_atki","sapka_migfer"].map(ad=>parca(ad+(uzak2?"_uzak":""))))}async function maske(ad){if(ayar.maske===!1)return null;const m=await varlik.doku(
"karakter/"+ad+"_maske.webp");return m.colorSpace=T.NoColorSpace,m}const[yakin,uzak,kendi,sac,sakal,ten,giysi]=await Promise.all([parcalar(!1,"ciddi"),parcalar(!0,"ciddi"),parcalar(!1,yuz),K.saclar[oyuncu.
sac]&&parca("sac_"+oyuncu.sac),K.sakallar[oyuncu.sakal]&&K.yuzler[yuz].cinsiyet==="erkek"&&parca("sakal_"+oyuncu.sakal+"_"+yuz,"sakal_"+oyuncu.sakal),maske("yuz_"+yuz),maske("giysi_uniforma")]);function takilariEkle(ekle){
if(!oyuncu.takilar||typeof karakterTakilari!="function"||typeof figurGeometrileri!="function")return;const yuvalar={},O=K.giysiler.uniforma.on,kr={gorunus:oyuncu,yuva:ad=>yuvalar[ad]??=new T.Group,on(x,y){
const u=max(0,min(K.onX.length-1.001,(x-K.onX[0])/.04)),v=max(0,min(K.onY.length-1.001,(y-K.onY[0])/.05)),i=Math.floor(u),j=Math.floor(v),satir=r=>ara(O[r][i],O[r][i+1],u-i);return ara(satir(j),satir(
j+1),v-j)}};karakterTakilari(T,kr,figurGeometrileri(T),(color,ek)=>new T.MeshBasicMaterial({color,opacity:ek?.opacity??1}));for(const[ad,grup]of Object.entries(yuvalar))grup.updateMatrixWorld(),grup.traverse(
o=>{if(!o.isMesh)return;const g=o.geometry.clone().applyMatrix4(o.matrixWorld);o.material.opacity>.5&&ekle(g,4,ad,o.material.color),g.dispose(),o.material.dispose()})}function agKur(kumesi,mavi,benim){
const nokta=[],normal=[],renk=[],uv=[],tur=[],eklem=[],agirlik=[],ucgen=[];let sacBas=0,sacAcik,sacKapali;const eller=[tutus(K,-1),tutus(K,1)],v=V(),yn=V();function ekle(g2,kod,b,ton=16777215){const a=g2.
attributes,p=a.position,n=a.normal,bas=nokta.length/3,c=new T.Color(ton),olcek2=kod<4||kod===6||kod===7?K.olcek:1,tek=baglar.indexOf(b);for(let j=0;j<p.count;j++){if(v.set(p.getX(j)*olcek2,p.getY(j)*olcek2,
p.getZ(j)*olcek2),yn.set(n.getX(j),n.getY(j),n.getZ(j)),kod===0&&abs(v.x)>.415&&v.y<1.065){const el=eller[+(v.x>0)];if(v.sub(el.bilek).applyQuaternion(el.ters),v.y>.06){const aci2=min(3.08,(v.y-.06)/.078),
r=.067-v.x*.59;v.set(.067-r*cos(aci2),.06+r*sin(aci2),v.z*(1-.28*egri(aci2*2))),yn.applyQuaternion(el.ters),yn.set(yn.x*cos(aci2)+yn.y*sin(aci2),yn.y*cos(aci2)-yn.x*sin(aci2),yn.z),yn.applyQuaternion(
el.yonelim)}v.applyQuaternion(el.yonelim).add(el.bilek)}if(kod===2&&(v.z*=.61+.39*egri((v.y-.94)/.24)),nokta.push(v.x,v.y,v.z),normal.push(yn.x,yn.y,yn.z),renk.push(c.r,c.g,c.b),uv.push(a.uv?.getX(j)??
0,a.uv?.getY(j)??0),tur.push(kod),tek>=0)eklem.push(tek,0,0,0),agirlik.push(1,0,0,0);else{const i=a.skinIndex,w=a.skinWeight;eklem.push(i.getX(j),i.getY(j),i.getZ(j),i.getW(j)),agirlik.push(w.getX(j),
w.getY(j),w.getZ(j),w.getW(j))}}for(let j=0;j<(g2.index?.count??p.count);j++)ucgen.push(bas+(g2.index?.getX(j)??j))}if(kumesi.forEach(({geo},i)=>ekle(geo,i,i===3?"migfer":"")),benim){if(sac){sacBas=nokta.
length,ekle(sac.geo,6,"bas"),sacAcik=new Float32Array(nokta.slice(sacBas)),sacKapali=sacAcik.slice();const[kes,egim]=K.sapkalar.migfer.kes;for(let i=0;i<sacAcik.length;i+=3){const h=sacAcik[i+1]-kes-sacAcik[i+
2]*egim,carp=ara(1,sac.geo.attributes._basik?.getX(i/3)??.8,egri((h+.13)/.12));for(let j=0;j<3;j++)sacKapali[i+j]=ara(K.basOrta[j],sacAcik[i+j],carp)}}sakal&&ekle(sakal.geo,7,"bas"),takilariEkle(ekle)}
function kutu(kemik,renk2,x,y,z,w,h,d,rx=0,rz=0,kod=4){ekle(new T.BoxGeometry(w,h,d).rotateX(rx).rotateZ(rz).translate(x,y,z),kod,kemik,renk2)}function silindir(kemik,renk2,x,y,z,r,boy,yan=!1){const g2=new T.
CylinderGeometry(r,r,boy,10);yan?g2.rotateZ(PI/2):g2.rotateX(PI/2);const nam=kemik==="tufek"&&renk2!==5869209;ekle(g2.translate(x,y,z),nam?9:4,kemik,(benim&&nam?silahUrun.barrel:null)??renk2)}const haki=5726804,
koyu=2503738,serit=10130030,celik=10137008,sirt=(...a)=>kutu("gogus",...a);sirt(koyu,0,1.176,-.197,.356,.359,.142),sirt(haki,0,1.166,-.258,.319,.322,.092),sirt(4279618,0,1.06,-.309,.29,.11,.044),sirt(
7632992,0,1.1,-.334,.301,.04,.018),silindir("gogus",7764320,0,1.339,-.233,.055,.392,!0);for(const s2 of[-1,1])sirt(koyu,s2*.112,1.2,-.313,.032,.219,.017),sirt(celik,s2*.112,1.159,-.326,.048,.029,.009),
silindir("gogus",koyu,s2*.112,1.339,-.233,.058,.034,!0);if(mavi)for(const i of[-1,1])sirt(13884358,i*.03,1.226,-.31,.027,.094,.012);else sirt(13884358,0,1.226,-.31,.075,.075,.012,0,PI/4);for(const i of[
-1,1])sirt(16777215,.112*i,1.273,-.32,.031,.108,.013,0,0,5);const demir=2700604,kenar2=6650249,deri=7885625,silah=(renk2,...a)=>{const dip=renk2===deri,ton=benim?dip?silahUrun.stock:silahUrun.barrel:null,
[x,y,z,w,h,d,rx=0]=a;kutu("tufek",ton??renk2,x,y,z,w,h,d,rx,0,dip?8:9)};silah(deri,0,-.025,.104,.076,.102,.193,-.14),silah(koyu,0,-.032,.015,.084,.127,.03),silah(demir,0,0,.339,.084,.114,.336),silah(kenar2,
0,.056,.358,.072,.021,.31),silah(deri,0,-.091,.221,.064,.134,.063,.26),silah(kenar2,0,-.118,.386,.062,.181,.095,-.13),silah(deri,0,-.006,.571,.079,.081,.21);for(let n=0;n<4;n++)silah(demir,0,-.005,.556+
n*.034,.084,.085,.013);silah(demir,0,.073,.288,.048,.039,.089),silindir("tufek",demir,0,.102,.291,.038,.163),silindir("tufek",5869209,0,.102,.293,.028,.164),silindir("tufek",kenar2,0,0,.739,.021,.227),
silindir("tufek",demir,0,0,NAMLU-.04,.032,.08);const g=new T.BufferGeometry;for(const[k,p,n]of[["position",nokta,3],["normal",normal,3],["color",renk,3],["uv",uv,2],["parca",tur,1],["skinWeight",agirlik,
4]])g.setAttribute(k,new T.Float32BufferAttribute(p,n));if(g.setAttribute("skinIndex",new T.Uint16BufferAttribute(eklem,4)),g.setIndex(ucgen),sacAcik){let takili=null;g.userData.migfer=varMi=>{varMi!==
takili&&(takili=varMi,sacSinir.value.x=varMi?K.sapkalar.migfer.kes[0]:99,g.attributes.position.array.set(varMi?sacKapali:sacAcik,sacBas),g.attributes.position.needsUpdate=!0)},g.userData.migfer(!0)}return g}
function kumas(parcalar2,mavi,benim,kume){const gozler=K.yuzler[benim?yuz:"ciddi"].goz,gozIsareti=({x,y,rx,ry})=>({value:new T.Vector4(x,y,rx,ry)}),mat=new T.MeshLambertMaterial({vertexColors:!0,fog:!1});
return mat.customProgramCacheKey=()=>kume?"sokak-kume":benim?"sokak-oyuncu":"sokak-asker",mat.onBeforeCompile=s2=>{kume&&(s2.uniforms.uKemik={value:kemikDokusu},s2.vertexShader=`
          attribute vec4 skinIndex, skinWeight;
          attribute float sira;
          uniform highp sampler2D uKemik;
          mat4 kemik(float i) {
            ivec2 p=ivec2(int(i)*4,int(sira));
            return mat4(texelFetch(uKemik,p,0),texelFetch(uKemik,p+ivec2(1,0),0),
              texelFetch(uKemik,p+ivec2(2,0),0),texelFetch(uKemik,p+ivec2(3,0),0));
          }
        `+s2.vertexShader.replace("#include <beginnormal_vertex>",`
          mat4 poz=kemik(skinIndex.x)*skinWeight.x;
          if (skinWeight.y>0.) poz+=kemik(skinIndex.y)*skinWeight.y;
          if (skinWeight.z>0.) poz+=kemik(skinIndex.z)*skinWeight.z;
          if (skinWeight.w>0.) poz+=kemik(skinIndex.w)*skinWeight.w;
          vec3 objectNormal=mat3(poz)*normal;
        `)),s2.uniforms.gozSol=gozIsareti(gozler[0]),s2.uniforms.gozSag=gozIsareti(gozler[1]),s2.vertexShader=`
        attribute float parca;
        uniform vec4 gozSol,gozSag;
        varying vec3 vKumas,vYer;
        varying vec2 vAgiz;
        vec3 mimikVer(vec3 p,vec3 m,float dudak,float ses) {
          vec4 g=p.x<0. ? gozSol : gozSag;
          vec2 q=(p.xy-g.xy)/g.zw;
          float cephe=smoothstep(.11,.21,p.z);
          float kapak=1.-smoothstep(.77,1.66,length(q));
          float kas=1.-smoothstep(.42,1.,length(vec2(q.x*.52,(p.y-g.y-.066)/.054)));
          float ic=clamp((abs(g.x)-abs(p.x))/.075,-1.,1.);
          float yanak=(1.-smoothstep(.062,.16,abs(p.x)))*(1.-smoothstep(.024,.086,abs(dudak)));
          float kose=smoothstep(.009,.099,abs(p.x));
          float yay=min(m.z,.60)*(1.-ses);
          p.y+=cephe*((p.y-g.y)*m.y*(m.y<0. ? .84 : .27)*kapak+.022*m.x*(.64+.81*ic)*kas
            +yanak*(.044*yay*(kose-.27)-.028*ses*(1.-smoothstep(-.01,.012,dudak))));
          p.x+=cephe*yanak*p.x*(.15*yay-.09*ses);
          p.z+=cephe*yanak*(.009*abs(yay)*kose-.010*ses);
          return p;
        }
      `+s2.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vKumas=vec3(uv,parca);
        vYer=position;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vAgiz=vec2(0.);
        if (abs(parca-1.)<.5 && position.z>.11) {
          vec4 ifade=vec4(0.);
          #ifdef USE_INSTANCING
            ifade=texelFetch(uKemik,ivec2(${olcekli},int(sira)),0);
          #elif defined(USE_SKINNING)
            ivec2 boy=textureSize(boneTexture,0);
            if (boy.x*boy.y>${olcekli}) ifade=texelFetch(boneTexture,boy-ivec2(1),0);
          #endif
          if (ifade.w>0.) {
            float dudak=position.y-(gozSol.y+gozSag.y)*.5+.19;
            float ses=smoothstep(.60,.98,ifade.z)*ifade.w;
            transformed=mimikVer(position,ifade.xyz*ifade.w,dudak,ses);
            vAgiz=vec2(dudak,ses);
          }
        }
        #ifdef USE_INSTANCING
          transformed=(poz*vec4(transformed,1.)).xyz;
        #endif
      `);for(const[i,k]of["uniforma","yuz","atki","migfer"].entries())s2.uniforms[k]={value:parcalar2[i].doku};s2.uniforms.taraf={value:new T.Color(mavi?1345534:13838897)},s2.uniforms.sacSinir=sacSinir;
const ek=benim&&ceket,tenCarpan=new T.Color(oyuncu.ten??"#D99A68").toArray().map((v,i)=>v/K.yuzler[yuz].ten[i]);for(const[k,value]of Object.entries({oyuncu:benim,tenOran:tenCarpan,tenMaske:ten,elbiseli:!!ek,
giysiMaske:giysi,maskeli:!!ten,kumasTon:new T.Color(ceket??"#55603F"),sirman:new T.Color(kumasUrun?.trim??"#E2B54A"),sacTon:new T.Color(oyuncu.sacRenk??"#33231C"),sacDoku:sac?.doku,sakalDoku:sakal?.doku,
baski:benim?baski:null,baskili:!!(benim&&baski),dip:benim?dipDesen:null,dipli:!!(benim&&dipDesen),parlak:!!(benim&&silahUrun.glow)}))s2.uniforms[k]={value:value??null};s2.fragmentShader=`
        uniform sampler2D uniforma,yuz,atki,migfer;
        uniform vec3 taraf,tenOran,kumasTon,sirman,sacTon;
        uniform vec2 sacSinir;
        uniform bool oyuncu,maskeli,elbiseli,baskili,dipli,parlak;
        uniform sampler2D tenMaske,giysiMaske,baski,dip,sacDoku,sakalDoku;
        varying vec3 vKumas, vYer;
        varying vec2 vAgiz;
      `+s2.fragmentShader.replace("#include <map_fragment>",`
        float bolum=vKumas.z;
        vec2 u=vKumas.xy;
        float isaret=0.;
        if (bolum<.5) {
          vec3 kumas=texture2D(uniforma,u).rgb;
          vec3 yer=vec3(abs(vYer.x),vYer.yz);
          float desen=sin(35.*yer.x+26.*yer.y)*sin(47.*yer.y-29.*yer.z)+.46*sin(89.*yer.z+61.*yer.x);
          diffuseColor.rgb=kumas*vec3(.61,.69,.49)*(.91+.21*smoothstep(-.12,-.04,desen)-.24*smoothstep(.41,.47,desen));
          if (elbiseli) {
            vec3 kat=maskeli?texture2D(giysiMaske,u).rgb:vec3(1.,0.,0.);
            float isik=clamp(dot(kumas,vec3(.2126,.7152,.0722))*2.3,.45,1.6);
            vec3 renk=baskili?texture2D(baski,vYer.xy*2.1).rgb:kumasTon;
            diffuseColor.rgb=max(vec3(.055),mix(mix(kumas,renk*isik,kat.r),sirman*isik,kat.g));
          }
          if (yer.x>.435 && yer.y<1.018)
            diffuseColor.rgb=mix(vec3(.046,.056,.057),vec3(.11,.113,.1),kumas.r);
          // Kol \u015Feridi kolun kendi y\xFCzeyindedir. K\u0131rm\u0131z\u0131da baklava, mavide \xE7ift \xE7izgi.
          float kol=dot(yer-vec3(.254,1.3816,-.038),vec3(.471,-.882,-.02));
          if (yer.x>.233 && kol>.046 && kol<.182 && yer.z<.128) {
            isaret=.84;
            diffuseColor.rgb=taraf*(.34+.88*kumas.g);
            float iz=abs(kol-.112);
            bool rozet=taraf.b>taraf.r ? (abs(iz-.021)<.009 && abs(yer.z+.04)<.049)
                                    : iz+abs(yer.z+.04)<.043;
            if (rozet || iz>.059) { diffuseColor.rgb=vec3(.67,.65,.48); isaret=0.; }
          }
        } else if (bolum<1.5) {
          vec3 c=texture2D(yuz,u).rgb;
          if (oyuncu) {
            vec3 kat=maskeli?texture2D(tenMaske,u).rgb:vec3(0.,0.,1.);
            diffuseColor.rgb=mix(mix(c,c*tenOran,kat.b),sacTon*(.45+c.g),kat.g*.55);
          } else diffuseColor.rgb=c*vec3(1.25,1.11,1.03);
          if (vAgiz.y>0. && vYer.z>.20) {
            // \xC7ene a\xE7\u0131l\u0131rken dudaklar aras\u0131ndaki g\xF6lge ve \xFCst di\u015Flerin \u0131\u015F\u0131\u011F\u0131.
            vec2 p=vec2(vYer.x/.073,vAgiz.x/(.004+.017*vAgiz.y));
            vec3 ic=mix(vec3(.047,.019,.023),vec3(.67,.56,.43),smoothstep(.30,.66,p.y));
            diffuseColor.rgb=mix(diffuseColor.rgb,ic,(1.-smoothstep(.71,1.,dot(p,p)))*vAgiz.y);
          }
        }
        else if (bolum<2.5) {
          diffuseColor.rgb=taraf*(.24+texture2D(atki,u).g*1.32);
          isaret=1.;
        } else if (bolum<3.5) {
          diffuseColor.rgb=texture2D(migfer,u).rgb*vec3(.38,.46,.37);
          if (vYer.y>1.885 && vYer.y<1.953) {
            diffuseColor.rgb*=.37;
            if (vYer.z<-.21 && abs(abs(vYer.x)-.066)<.037 && abs(vYer.y-1.923)<.012)
              diffuseColor.rgb=vec3(.93,.76,.48);
          }
        }
        else if (bolum>4.5 && bolum<5.5) { diffuseColor.rgb=taraf; isaret=.93; }
        else if (bolum>5.5 && bolum<7.5) {
          if (bolum<6.5 && vYer.y>sacSinir.x+vYer.z*sacSinir.y+.03) discard;
          vec3 c=bolum<6.5?texture2D(sacDoku,u).rgb:texture2D(sakalDoku,u).rgb;
          diffuseColor.rgb=sacTon*(.33+c*1.8);
        } else if (bolum>7.5 && bolum<8.5 && dipli) diffuseColor.rgb=texture2D(dip,u*2.).rgb;
      `).replace("#include <opaque_fragment>",`
        if (parlak && bolum>8.5) outgoingLight+=diffuseColor.rgb*.48;
        float mesafe=smoothstep(8.,44.,length(vViewPosition));
        float kenar=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.45);
        float dolgu=max(0.,dot(normal,vec3(-.64,.69,.34)));
        outgoingLight+=diffuseColor.rgb*(.16+.38*mesafe+isaret*(.45+.42*mesafe));
        outgoingLight+=diffuseColor.rgb*vec3(.56,.48,.36)*dolgu;
        outgoingLight+=vec3(.49,.72,1.)*kenar*(.38+.72*mesafe)*(1.-isaret*.75);
        #include <opaque_fragment>
      `)},mat}function kenar(a){const c=cos(a.yon),d=sin(a.yon);let en=1.55,yon=idYani(a.id);for(const e of a.engeller){const x=max(e.sol/100,min(e.sag/100,a.x))-a.x,z=max(e.alt/100,min(e.ust/100,a.z))-
a.z,uzak2=Math.hypot(x,z);if(uzak2>=en||x*d-z*c<-.08)continue;en=uzak2;const mx=(e.sol+e.sag)/200-a.x,mz=(e.alt+e.ust)/200-a.z;yon=e.alcak?ustPoz:mx*c+mz*d>0?sagPoz:solPoz}return yon}const solPoz={cik:"\
siperCikSol",don:"siperDonSol",bekle:"siperBekleSol"},sagPoz={cik:"siperCikSag",don:"siperDonSag",bekle:"siperBekleSag"},ustPoz={cik:"siperCikUst",don:"siperDonUst"},idYani=id=>id%2?solPoz:sagPoz;function askerKur(cizim2,id){
const kok=new T.Group,donus=new T.Group,beden=new T.Group;kok.name="asker-"+id,kok.add(donus),donus.add(beden);const kemik={},bag2=[],ters=[];for(const key of baglar){const b=new T.Bone;b.name=key;const merkez=key===
"migfer"?K.iskelet.bas:K.iskelet[key]??[0,0,0];ters.push(new T.Matrix4().makeTranslation(-merkez[0],-merkez[1],-merkez[2])),kemik[key]=b,bag2.push(b),beden.add(b)}const iskelet=new T.Skeleton(bag2,ters),
deri=new T.SkinnedMesh(cizim2.ag,cizim2.mat);deri.bind(iskelet,new T.Matrix4),deri.boundingSphere=new T.Sphere(V(0,1,0),2.4),deri.receiveShadow=golgeli,beden.add(deri);const J=Object.fromEntries(Object.
entries(K.iskelet).map(([ad,p])=>[ad,V(...p)])),yon=V(),aciklik=V(),parca2=V();function uzuv(a,b,c){const omuz2=kemik[a],orta=kemik[b],uc=kemik[c],v=J[b].clone().sub(J[a]),w=J[c].clone().sub(J[b]),ilk=v.
length(),son=w.length();return v.normalize(),w.normalize(),(ilmek,hedef3,kutup)=>{yon.subVectors(hedef3,ilmek);const boy=max(abs(ilk-son)+.001,min(ilk+son-.001,yon.length()));yon.normalize();const kenar2=(ilk*
ilk-son*son+boy*boy)/(2*boy);aciklik.copy(kutup).addScaledVector(yon,-kutup.dot(yon)).normalize(),omuz2.position.copy(ilmek),orta.position.copy(ilmek).addScaledVector(yon,kenar2).addScaledVector(aciklik,
sqrt(max(0,ilk*ilk-kenar2*kenar2))),uc.position.copy(ilmek).addScaledVector(yon,boy),omuz2.quaternion.setFromUnitVectors(v,parca2.subVectors(orta.position,omuz2.position).normalize()),orta.quaternion.
setFromUnitVectors(w,parca2.subVectors(uc.position,orta.position).normalize()),uc.quaternion.copy(orta.quaternion)}}const yanlar=Object.keys({Sol:-1,Sag:1}).map((ad,i)=>({s:i*2-1,el:kemik["el"+ad],tut:tutus(
K,i*2-1).poz,ayak:kemik["ayak"+ad],ust:"ustkol"+ad,alt:"onkol"+ad,uyluk:"uyluk"+ad,baldir:"baldir"+ad,kol:uzuv("ustkol"+ad,"onkol"+ad,"el"+ad),bacak:uzuv("uyluk"+ad,"baldir"+ad,"ayak"+ad)})),{kalca,bel,
gogus,boyun,bas,migfer,tufek}=kemik,omuz=V(),hedef2=V(),dirsek=V(),diz=V(),ayak=V(),kal=V(),gecis=V(),hareket=V(0,0,1),eksen=V(),kaskAt=V(),kaskDon=new T.Quaternion,kaskYonu=new T.Quaternion,aci2=new T.
Euler,tersDon=new T.Quaternion,namlu=hedef3=>tufek.localToWorld(hedef3.set(0,0,NAMLU));function kovan(yer2,hiz){tufek.localToWorld(yer2.set(-.052,.019,.338)),hiz.set(-1.86,1.58,-.37).applyQuaternion(tufek.
getWorldQuaternion(tersDon))}const yukseklik=(b,x,y,z)=>b.position.set(x,y,z).applyQuaternion(gogus.quaternion).add(kalca.position);let faz=0,yuru=0,saga=0,hazir=0,alcak=0,ceker=0,once=-1,kaskli=!0,dustu=-1,
siper=null,cikis=0,yana=0,geriye=0,kutlama=0;const sevin=["sevinc1","sevinc2","sevinc3"][id%3];function siperPozu(a,t,dt,nisan){if(a.siper&&!siper&&(siper=kenar(a),yana=a.x,geriye=a.z),!!siper)if(a.siper){
cikis>0&&(cikis=max(0,cikis-dt/.2),alcak=1-egri(cikis),poz.ekle(siper.don,1-cikis,1));const yan=siper.bekle??idYani(id).bekle;poz.ekle(yan,(t+id*.47)%3/3,alcak)}else nisan&&Math.hypot(a.x-yana,a.z-geriye)<
.85?(cikis=min(1,cikis+dt/.25),alcak=1-egri(cikis),poz.ekle(siper.cik,cikis,1)):(siper=null,cikis=0)}function adimPozu(tempo){if(tempo<.001)return;const x=abs(hareket.x),z=abs(hareket.z),agirlik=tempo*
(1-saga)/max(.001,x+z);saga>.001&&poz.ekle("kos",faz,tempo*saga),x*agirlik>.001&&poz.ekle(hareket.x>0?"nisanSag":"nisanSol",faz,x*agirlik),z*agirlik>.001&&poz.ekle(hareket.z>0?"nisanIleri":"nisanGeri",
faz,z*agirlik)}function ciz(a,t,dt,yakinda,golge2){const sifir=once<0||t<once||t-once>1;dt=sifir?0:a.sonuc===null?max(0,t-once):dt,kutlama=a.sonuc?kutlama+dt:0,once=t;const geri=a.cekilme?sinir((a.donus-
a.cekilme)/poz.sure("otur")):0;kok.visible=geri<1,deri.visible=yakinda,deri.castShadow=golge2,id===ben&&deri.geometry.userData.migfer?.(a.migfer);const takip=sifir?1:1-exp(-dt*17),dx=a.x-kok.position.
x,dz=a.z-kok.position.z;if(sifir||dx*dx+dz*dz>9?(hareket.set(0,0,1),faz=id*.37%1,siper=null,cikis=0):dx*dx+dz*dz>1e-7&&(gecis.set(-dx*cos(a.yon)-dz*sin(a.yon),0,dx*sin(a.yon)-dz*cos(a.yon)).normalize(),
yuru<.1||hareket.dot(gecis)<-.9?hareket.copy(gecis):hareket.lerp(gecis,1-exp(-dt*36)).normalize()),kok.position.set(a.x,0,a.z),kok.rotation.y=PI-a.yon,!kok.visible)return;const atla=a.atlama?1-sinir(a.
atlama/poz.sure("atla")):0,otur=egri(geri/.63),zipla=sin(PI*atla),r=a.yuvarlanma?1-sinir(a.yuvarlanma/poz.sure("yuvarlanIleri")):0,yuvarla=sin(PI*r),toplan=egri(2*yuvarla),irkil=sinir(.12+.88*a.isabetYasi/
.12),tepme=sinir(.21+.79*a.atisYasi/.12),vur=irkil<1?sin(PI*irkil):0,tep=tepme<1?sin(PI*tepme):0,bomba=a.firlatma?1-sinir(a.firlatma/poz.sure("bomba")):0,savur=sin(PI*bomba),dip=a.dipcik?1-sinir(a.dipcik/
poz.sure("dipcik")):0,it=egri(dip<a.temas?dip/a.temas:(1-dip)/(1-a.temas)),doldur=sinir(a.dolum/2),sarjor=sin(PI*doldur),dur=max(otur,a.yuvarlanma||a.atlama?1:0),nisan=a.nisan||a.ates||a.parilti||tep,
hiz=sinir(a.hiz/(a.nisan?1.6:3));yuru=ara(yuru,hiz,takip),saga=ara(saga,a.kos?1:0,takip),alcak=ara(alcak,a.siper?1:0,sifir?1:1-exp(-dt*28)),hazir=ara(hazir,nisan?1:0,takip),tep&&(hazir=max(hazir,.86)),
ceker=ara(ceker,a.cekme&&!a.ates&&!a.dolum&&!a.kurma?1:0,takip),faz=(faz+dt/ara(.9,.65,saga))%1,poz.sifirla(),siperPozu(a,t,dt,nisan);const tempo=yuru*(1-dur)*(1-alcak);adimPozu(tempo);const adim=(poz.
ayakSag.z-poz.ayakSol.z)*.95;tep&&poz.ekle("tepme",tepme,1),a.dolum&&poz.ekle("sarjor",1-doldur,1),a.firlatma&&poz.ekle("bomba",bomba),a.dipcik&&poz.ekle("dipcik",dip),a.atlama&&poz.ekle("atla",atla),
vur&&poz.ekle(a.vuruldu,irkil),a.cekilme&&poz.ekle("otur",geri);const ip=t/1.2%1;ceker>.001&&poz.ekle("bayrak",ip,ceker);const kur=egri(a.kurma/.12)*egri((1-a.kurma)/.1);a.kurma&&poz.ekle("barikat",a.
kurma);let elBos=kur;if(a.sonuc){const sonuc=a.sonuc===1?sevin:"uzuntu",oran2=sinir(kutlama/poz.sure(sonuc));poz.ekle(sonuc,oran2),elBos=egri(oran2/.14)}else if(a.isaret&&!a.cekilme&&!a.cekme&&!a.kurma&&
!a.dolum&&!a.atlama&&!a.yuvarlanma&&!a.firlatma&&!a.dipcik&&!a.ates){const oran2=sinir(a.cagriYasi/poz.sure(a.isaret));poz.ekle(a.isaret,oran2),elBos=egri(oran2/.18)*egri((1-oran2)/.17)}if(a.yuvarlanma){
const x=sin(a.yon-a.takla),z=cos(a.yon-a.takla),pay=abs(x)/(abs(x)+abs(z));pay>.001&&poz.ekle(x>0?"yuvarlanSag":"yuvarlanSol",r,pay),pay<.999&&poz.ekle(z>0?"yuvarlanIleri":"yuvarlanGeri",r,1-pay),eksen.
set(z,0,-x)}else eksen.set(1,0,0);const nefes=.009*sin(3.4*t+id),katlan=max(toplan,alcak,.51*kur),alcalt=max(katlan*.662,otur*.727);donus.quaternion.setFromAxisAngle(eksen,TAU*egri(r)),donus.position.
set(0,1.12*zipla+.61*toplan,0),beden.position.set(0,-.49*toplan,-.22*toplan),kalca.position.set(0,.913-alcalt-.137*zipla,0).add(poz.kalca),kalca.rotation.set(0,-.13*adim,.046*adim);const egil=.11+.22*
saga+.63*katlan+.31*zipla-.18*otur-.17*vur;gogus.rotation.set(egil+poz.gogus.x,-.38+.17*adim+.31*ceker+.21*vur+poz.gogus.y,.06*adim-.07*hazir-.1*vur+poz.gogus.z,"YXZ"),bel.position.set(0,.129,0).applyQuaternion(
gogus.quaternion).add(kalca.position),bel.quaternion.copy(kalca.quaternion).slerp(gogus.quaternion,.48),bel.quaternion.multiply(tersDon.setFromEuler(aci2.set(poz.bel.x,poz.bel.y,poz.bel.z))),yukseklik(
gogus,0,.26+nefes,0),yukseklik(boyun,0,.469+nefes,-.015),boyun.position.add(poz.boyun),boyun.quaternion.copy(gogus.quaternion),yukseklik(bas,-.025-.051*hazir,.503+nefes-.026*hazir-.017*katlan,.039),bas.
position.add(poz.boyun),bas.rotation.set(-.67*a.egim+.04+.25*katlan+.25*otur-.17*vur+poz.bas.x,-.05+poz.bas.y,.09*hazir+.11*vur+poz.bas.z),bas.scale.setScalar(.668);const yatir=(1-hazir)*(.36+.31*saga)+
.51*katlan;yukseklik(tufek,-.17,.39-.08*yatir,.101-.057*tep+.16*it),tufek.position.addScaledVector(poz.elSol,1-ceker),tufek.rotation.set(-a.egim*(1-.82*katlan)+.33*yatir-.097*tep-.32*sarjor+.49*otur+.8*
ceker,.06+.83*yatir+.63*sarjor-.26*it,-.14*yatir-.76*sarjor-.57*it,"YXZ");for(const{s:s2,kol,bacak,el,tut,ayak:taban2,ust:ust2,alt,uyluk,baldir}of yanlar){if(omuz.set(s2*.251,.411+nefes,0).applyQuaternion(
gogus.quaternion).add(kalca.position),omuz.add(poz[ust2]),s2<0?hedef2.set(-.055,-.088,.156):hedef2.set(.071,-.084,.515),hedef2.applyQuaternion(tufek.quaternion).add(tufek.position),s2>0){gecis.set(.21,
0,.21).add(kalca.position),hedef2.lerp(gecis,egri(1-abs(doldur-.68)*4)),gecis.set(.05,-.155,.372).applyQuaternion(tufek.quaternion).add(tufek.position),hedef2.lerp(gecis,egri(1-abs(doldur-.36)*4));const ac=egri(
(bomba-.22)/max(.01,a.birak-.22));gecis.set(.29,.62+.11*savur,.12+.06*ac).add(kalca.position),hedef2.lerp(gecis,savur)}gecis.set(s2*.088,.42,.351).add(kalca.position),s2<0&&gecis.add(poz.elSol),hedef2.
lerp(gecis,ceker),s2>0&&hedef2.add(poz.elSag),dirsek.set(s2*.85,-1,.04).add(poz[alt]),kol(omuz,hedef2,dirsek),tersDon.copy(tufek.quaternion).multiply(tut),el.quaternion.slerp(tersDon,1-max(ceker,s2>0?
max(savur,sarjor,elBos):0)),kal.set(s2*.11,-.095,0).applyQuaternion(kalca.quaternion).add(kalca.position),kal.add(poz[uyluk]);const ayirma=.145+.071*katlan,iz2=poz[taban2.name],kalk=sinir(iz2.y/.2);ayak.
set(s2*ayirma,.167+zipla*(.12+.065*s2)+.25*toplan,.076*s2+.49*otur+.125*katlan+s2*.294*zipla).add(iz2),diz.set(s2*(.19+.46*katlan),.12,1).add(poz[baldir]),bacak(kal,ayak,diz),taban2.rotation.set(kalk*
(.37+.39*saga)-.22*otur+.44*toplan,s2*.09,0)}if(sifir&&(kaskli=a.migfer,dustu=-1/0),a.migfer)migfer.position.copy(bas.position),migfer.quaternion.copy(bas.quaternion),migfer.scale.setScalar(.713);else{
kaskli&&(dustu=t,beden.localToWorld(kaskAt.copy(bas.position)),beden.getWorldQuaternion(kaskDon).multiply(bas.quaternion),kaskYonu.copy(kok.quaternion));const sure=t-dustu,pay=sure/poz.sure("migfer");
if(pay>=1){migfer.position.copy(bas.position),migfer.scale.setScalar(1e-4),kaskli=!1;return}poz.ekle("migfer",pay),migfer.position.copy(poz.migfer).applyQuaternion(kaskYonu).add(kaskAt),migfer.scale.setScalar(
.713*max(1e-4,1-egri((pay-.84)/.16))),migfer.quaternion.setFromEuler(aci2.set(6*sure,3*sure,4*sure)).multiply(kaskDon),migfer.position.add(gecis.copy(kaskMerkez).multiplyScalar(.713).applyQuaternion(kaskDon)),
migfer.position.y=max(.18,migfer.position.y),migfer.position.sub(gecis.copy(kaskMerkez).multiplyScalar(migfer.scale.x).applyQuaternion(migfer.quaternion)),beden.worldToLocal(migfer.position),beden.getWorldQuaternion(
tersDon).invert(),migfer.quaternion.premultiply(tersDon)}kaskli=a.migfer}return{kok,ciz,namlu,kovan,iskelet,deri,bas,eller:yanlar.map(y=>y.el),ayaklar:yanlar.map(y=>y.ayak),sil(){once=-1,kutlama=0}}}function golgeler(){
const yuzey=new T.PlaneGeometry(1.24,1.06).rotateX(-PI/2),boya=new T.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 yer;
        void main(){
          yer=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 yer;
        void main(){
          float dusus=max(0.,1.-dot(yer,yer));
          gl_FragColor=vec4(.008,.011,.024,dusus*dusus*.66);
        }`}),ag=new T.InstancedMesh(yuzey,boya,nAsker*3);return ag.frustumCulled=!1,ag}function etiketler(isaret){const c=document.createElement("canvas");c.width=512,c.height=96;const x=c.getContext(
"2d"),metin=\u00E7("Asker");x.font="600 58px system-ui,sans-serif",x.textAlign="center",x.textBaseline="middle",x.lineJoin="round",x.lineWidth=11,x.strokeStyle="#091022",x.fillStyle="#ffffff";function yaz(){
const yeni=!!ayar.tercih?.isaret;if(yeni===ag.userData.isaret)return;ag.userData.isaret=yeni,x.clearRect(0,0,512,96);const soz=yeni?isaret+" "+metin:metin;x.strokeText(soz,256,45,484),x.fillText(soz,256,
45,484),ag.userData.en=min(484,x.measureText(soz).width+15)/96,d.needsUpdate=!0}const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;const mat=new T.MeshBasicMaterial({map:d,transparent:!0,depthWrite:!1,
toneMapped:!1,fog:!1}),ag=new T.InstancedMesh(new T.PlaneGeometry(512/96,1),mat,nAsker);return ag.yaz=yaz,yaz(),ag.frustumCulled=!1,ag}function cizim(p,mavi,benim,kume){const ag=agKur(p,mavi,benim),mat=kumas(
p,mavi,benim,kume);if(!kume)return{ag,mat};const aglar=new T.InstancedMesh(ag,mat,nAsker),sira2=new T.InstancedBufferAttribute(new Float32Array(nAsker),1);return ag.setAttribute("sira",sira2),aglar.name=
mavi?"kume-rakip":"kume-biz",aglar.frustumCulled=!1,aglar.count=0,{ag,mat,aglar,sira:sira2}}const kaskMerkez=new T.Box3().setFromBufferAttribute(yakin[3].geo.attributes.position).getCenter(V()).multiplyScalar(
K.olcek).sub(V(...K.iskelet.bas)),on=cizim(kendi,!1,!0,!1),diger=[!1,!0].map(m=>cizim(yakin,m,!1,!1)),kumeler=[!1,!0].map(m=>cizim(uzak,m,!1,!0)),takimNo=s.askerler.map(a=>+(a.takim!==takim)),asker=s.
askerler.map(({id})=>askerKur(id===ben?on:diger[takimNo[id]],id)),golge=golgeler(),etiketlerim=[etiketler("\u25C6"),etiketler("\u25CF")],renkler=[new T.Color(16758447),new T.Color(9557247)],matris=new T.
Matrix4,taban=V(),olcek=V(.32,1,.51),yer=V(),oran=V(),kokler=asker.map(o=>o.kok),ipler=new T.InstancedMesh(new T.CylinderGeometry(.011,.011,1,5,1,!0),new T.MeshStandardMaterial({color:15583889,emissive:4207396}),
nAsker*3);ipler.name="bayrak-ipleri",ipler.count=0,ipler.frustumCulled=!1;const bag=V(),sol=V(),sag=V(),ipYon=V(),ust=V(0,1,0),ipOrta=V(),ipBuyukluk=V(),ipDon=new T.Quaternion;function ipEkle(a,b){ipYon.
subVectors(b,a);const uzunluk=ipYon.length();uzunluk<.001||(ipDon.setFromUnitVectors(ust,ipYon.multiplyScalar(1/uzunluk)),ipOrta.lerpVectors(a,b,.5),ipler.setMatrixAt(ipler.count++,matris.compose(ipOrta,
ipDon,ipBuyukluk.set(1,uzunluk,1))))}function ipCiz(o,a,s2){const f=s2.bayraklar.find(f2=>Math.hypot(f2.x-a.x,f2.z-a.z)<=s2.kural.flag.radius);if(!f)return;bag.set(f.x/100+.14,6.92,f.z/100),sol.setFromMatrixPosition(
o.eller[0].matrixWorld),sag.setFromMatrixPosition(o.eller[1].matrixWorld);const yuksek=sol.y>sag.y?sol:sag,alcak=yuksek===sol?sag:sol;ipEkle(bag,yuksek),ipEkle(yuksek,alcak),bag.set(alcak.x,.04,alcak.
z),ipEkle(alcak,bag)}const nesneler=[...kokler,...kumeler.map(k=>k.aglar),golge,ipler,...etiketlerim];sahne.add(...nesneler);const zamanlar=["cekilme","atlama","yuvarlanma","isabet","ates","firlatma",
"dipcik","dolum"],emir=[null,"isaretIleri","isaretDur","isaretIleri","isaretSag","isaretSol",null],ham=s.askerler.map(a=>({id:a.id,vuruldu:"isabetGovde"})),sira=[];function olay(e,s2){if(e.tur!=="isab\
et")return;const a=s2.askerler[e.hedef],b=ham[e.hedef];if(a)if(e.bolge==="uzuv"){const r=a.yon*TAU/65536,x=(a.x-e.x)*cos(r)+(a.z-e.z)*sin(r),y=e.y-(a.atlama?s2.kural.move.coverHeight:0),boy=a.yuvarlanma?
72:a.siper?104:184;b.vuruldu=y<boy*.52?x>0?"isabetBacakSag":"isabetBacakSol":x>0?"isabetKolSag":"isabetKolSol"}else b.vuruldu=e.bolge==="kafa"?"isabetKafa":"isabetGovde"}const mesafeler=new Float32Array(
nAsker),adaylar=[],noktalar=asker.map(()=>V()),baslangic={},hedef={};function cm(p,v){return p.x=Math.round(v.x*100),p.y=Math.round(v.y*100),p.z=Math.round(v.z*100),p}function adlariYaz(s2,goz){adaylar.
sort((i,j)=>mesafeler[i]-mesafeler[j]);const oranY=(ayar.telefon?24:33)/max(1,window.innerHeight);for(const m of etiketlerim)m.yaz(),m.count=0;const dx=oranY*max(etiketlerim[0].userData.en,etiketlerim[1].
userData.en)*2/goz.aspect,dy=oranY*1.35;cm(baslangic,goz.position);let adet=0;for(const i of adaylar){if(yer.setFromMatrixPosition(asker[i].bas.matrixWorld),yer.y+=.18,typeof SokakCekirdek<"u"&&SokakCekirdek.
duvar(s2,baslangic,cm(hedef,yer))<=65536)continue;const p=noktalar[adet],derinlik=-p.copy(yer).applyMatrix4(goz.matrixWorldInverse).z;if(derinlik<.6)continue;const boy=2*derinlik*oranY*Math.tan(goz.fov*
PI/360);if(yer.y+=.35+boy*.55,p.copy(yer).project(goz),abs(p.x)>1-dx/2||abs(p.y)>1-dy/2)continue;let ustUste=!1;for(let j=0;j<adet;j++)if(abs(noktalar[j].x-p.x)<dx&&abs(noktalar[j].y-p.y)<dy){ustUste=
!0;break}if(ustUste)continue;matris.compose(yer,goz.quaternion,oran.setScalar(boy));const etiket=etiketlerim[takimNo[i]];etiket.setColorAt(etiket.count,renkler[takimNo[i]]),etiket.setMatrixAt(etiket.count++,
matris),adet++}for(const m of etiketlerim)m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}const basYeri=V(),basOrta=V(...K.basOrta).sub(V(...K.iskelet.bas));function mimikYaz(o,b,t,dt,yakin2,goz){
const d=mesafeler[b.id]>=5?5:basYeri.copy(basOrta).applyMatrix4(o.bas.matrixWorld).distanceTo(goz.position),carpan=egri((5-d)/.5);if(carpan||(o.yuzZaman=-1),yakin2&&!o.iskelet.boneTexture){if(!carpan)
return;o.iskelet.computeBoneTexture()}const veri=yakin2?o.iskelet.boneTexture.image.data:kemikDokusu.image.data,i=yakin2?veri.length-4:(b.id*satirBoyu+olcekli)*4;if(yakin2&&i<olcekli*4)return;if(veri[i+
3]=carpan,!carpan){veri[i]=veri[i+1]=veri[i+2]=0;return}const baslangic2=!(o.yuzZaman>=0)||t<o.yuzZaman||t-o.yuzZaman>.3;o.yuzZaman=t,o.kutlamaYasi=b.sonuc&&!baslangic2?o.kutlamaYasi+dt:0;const isabet=b.
isabet>0,ifade=b.sonuc===1?"sevincli":b.sonuc===-1?"uzgun":isabet?"cani_yanmis":b.cekilme?"uzgun":b.bagirdi?"bagiran":b.nisan||b.ates||b.siper?"odakli":"tetikte",sure=poz.sure(ifade),oran2=b.sonuc?sinir(
o.kutlamaYasi/sure):ifade==="bagiran"?b.cagriYasi/sure:ifade==="cani_yanmis"?sinir(1-b.isabet/sure):(t+b.id*.373)%sure/sure;poz.sifirla(),poz.ekle(ifade,oran2,1);const m=poz.mimik,pay=baslangic2?1:1-exp(
-dt*(isabet?48:24));veri[i]=o.kas=ara(o.kas??m.x,m.x,pay),veri[i+1]=o.goz=ara(o.goz??m.y,m.y,pay),veri[i+2]=o.dudak=ara(o.dudak??m.z,m.z,pay)}const aci=TAU/65536,iz=urunler.vurus?.data?.trail;let birakildi=!1,
tetik=-1/0;return{kokler,olay,ates(t){tetik=t},sil(){tetik=-1/0;for(const o of asker)o.sil();for(const b of ham)b.vuruldu="isabetGovde"},namlu(id){const o=asker[id];return o?.kok.visible?o.namlu(V()):
null},kovan(id,yer2,hiz){asker[id].kovan(yer2,hiz)},izRenk:id=>id===ben?iz??null:null,ciz(s2,t,dt,goz,once,u=1){if(birakildi)return;const adim=s2.kural.stepMs/1e3,bitis=max(0,s2.an-s2.kural.countSteps.
at(-1))*adim;sira.length=0,adaylar.length=0;for(const a of s2.askerler){const i=a.id,b=ham[i],p=once?.[i]??a,pay=Math.abs(p.x-a.x)+Math.abs(p.z-a.z)>300?1:sinir(u);b.x=ara(p.x,a.x,pay)/100,b.z=ara(p.z,
a.z,pay)/100,b.yon=(p.yon+((a.yon-p.yon+32768&65535)-32768)*pay)*aci,b.egim=ara(p.egim,a.egim,pay)*aci,b.hiz=a.hiz/(100*adim),b.engeller=s2.engeller,b.atisYasi=i===ben&&t>=tetik&&t-tetik<.2?t-tetik:max(
0,s2.an-a.sonAtis+u)*adim,b.isabetYasi=max(0,s2.an-a.sonIsabet+u)*adim,b.takla=a.takla*aci,b.temas=s2.kural.melee.hit/s2.kural.melee.duration,b.birak=s2.kural.bomb.release/s2.kural.bomb.throwSteps,b.donus=
s2.kural.health.respawn*adim,b.sonuc=s2.sonuc==null?null:s2.sonuc*a.takim,b.kurma=a.kurma&&!bitis?sinir((a.kurma-1+u)/s2.kural.barricade.duration):0,b.cagriYasi=max(0,s2.an-a.cagriSon+u)*adim,b.bagirdi=
!!(a.cagri&&a.can&&b.cagriYasi<.8&&!bitis),b.isaret=b.bagirdi?emir[a.cagri]:null,b.kos=a.kos,b.siper=a.siper,b.cekme=a.cekme,b.nisan=a.nisan,b.parilti=a.parilti,b.migfer=a.migfer;for(const k of zamanlar)
b[k]=(p[k]>a[k]?ara(p[k],a[k],pay):a[k])*adim;if(bitis){b.hiz=0,b.kos=b.siper=b.cekme=b.nisan=b.parilti=!1;for(const k of zamanlar)b[k]&&(b[k]=max(k==="cekilme"?.001:0,b[k]-bitis))}const mesafe=mesafeler[i]=
Math.hypot(b.x-goz.position.x,b.z-goz.position.z);i!==ben&&a.can&&mesafe<(asker[i].deri.visible?10:8)&&sira.push(i)}sira.sort((i,j)=>mesafeler[i]-(asker[i].deri.visible?.8:0)-(mesafeler[j]-(asker[j].deri.
visible?.8:0)));let n=0;ipler.count=0;for(const k of kumeler)k.aglar.count=0;for(const b of ham){const i=b.id,o=asker[i],taraf=takimNo[i],yakin2=i===ben||i===sira[0]||!ayar.telefon&&i===sira[1];if(o.ciz(
b,t,dt,yakin2,golgeli&&(i===ben||i===sira[0])),i===ben&&mesafeler[i]<(goz.fov<40?1:.7)&&(o.deri.visible=!1),!o.kok.visible)continue;if(o.kok.updateMatrixWorld(!0),mimikYaz(o,b,t,dt,yakin2,goz),b.cekme&&
ipCiz(o,s2.askerler[i],s2),!yakin2){const k=kumeler[taraf];o.iskelet.update();const matrisler=o.iskelet.boneMatrices;o.kemikler?.buffer!==matrisler.buffer&&(o.kemikler=matrisler.subarray(0,olcekli*4)),
kemikDokusu.image.data.set(o.kemikler,i*satirBoyu*4),k.sira.setX(k.aglar.count++,i)}const genislik=1+.24*sin(PI*sinir(b.atlama/.47));if(matris.makeScale(genislik,1,genislik).setPosition(b.x,.013,b.z),
golge.setMatrixAt(n++,matris),yakin2)for(const ayak of o.ayaklar)taban.set(0,-.146,.057).applyMatrix4(ayak.matrixWorld),taban.y<.083&&(matris.makeRotationY(o.kok.rotation.y).scale(olcek).setPosition(taban.
x,.014,taban.z),golge.setMatrixAt(n++,matris));i!==ben&&mesafeler[i]<45&&!b.cekilme&&adaylar.push(i)}for(const k of kumeler)k.sira.needsUpdate=!0;kemikDokusu.needsUpdate=!0,golge.count=n,ipler.count&&
(ipler.instanceMatrix.needsUpdate=!0),golge.instanceMatrix.needsUpdate=!0,adlariYaz(s2,goz)},kapat(){if(!birakildi){birakildi=!0,sahne.remove(...nesneler);for(const o of asker)o.iskelet.dispose();for(const d of[
on,...diger,...kumeler])d.ag.dispose(),d.mat.dispose(),d.aglar?.dispose();kemikDokusu.dispose();for(const m of[golge,ipler,...etiketlerim])m.material.map?.dispose(),m.geometry.dispose(),m.material.dispose(),
m.dispose()}}}}Parcalar.tamam("uc_43m_sokak_asker3b","2027-01-01-81ecfb07-e13b42f3");
