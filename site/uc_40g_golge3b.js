// Civora istemcisi 2026-12-29-051f7fae-d0c7a795 (uc_40g_golge3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function meydanGolgeKur(THREE,sahne,gunes){let yakin=null;function boyut(isik,boy){const g=isik.shadow;g.mapSize.x===boy&&isik.castShadow||(g.map?.dispose(),g.map=null,isik.castShadow=boy>0,boy&&g.mapSize.
set(boy,boy),g.needsUpdate=!0)}function ayarla(k){const masa=bilgisayar(),buyuk=k==="yuksek"||k==="ultra",acik=(masa&&typeof GoruntuAyari=="object"?GoruntuAyari.deger?.()?.golge:null)??k!=="dusuk",cift=masa&&
buyuk&&acik;boyut(gunes,acik?cift?4096:buyuk?2048:1024:0),gunes.shadow.autoUpdate=!cift,cift&&!yakin?(yakin=new THREE.DirectionalLight(16777215,0),yakin.shadow.autoUpdate=!1,yakin.shadow.bias=gunes.shadow.
bias,yakin.shadow.normalBias=gunes.shadow.normalBias,yakin.shadow.radius=gunes.shadow.radius,boyut(yakin,2048),sahne.add(yakin,yakin.target)):!cift&&yakin&&(boyut(yakin,0),sahne.remove(yakin,yakin.target),
yakin=null)}const yon=new THREE.Vector3;function yerlestir(r,oyuncu){if(!yakin)return;yon.subVectors(gunes.position,gunes.target.position),yakin.target.position.copy(gunes.target.position),oyuncu&&yakin.
target.position.lerp(oyuncu,.75),yakin.position.copy(yakin.target.position).add(yon),yakin.target.updateMatrixWorld();const p=r*.4,u=r*1.25;Object.assign(gunes.shadow.camera,{left:-u,right:u,top:u,bottom:-u}),
gunes.shadow.camera.updateProjectionMatrix(),Object.assign(yakin.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:5,far:90}),yakin.shadow.camera.updateProjectionMatrix()}const kayit=[];let baglam=null,
i=0,oynadi=!1;function sayi(v){kayit[i]!==v&&(oynadi=!0,kayit[i]=v),i++}function yaz(a,n=a.length){for(let j=0;j<n;j++)sayi(a[j])}function yenile(renderer,cizim){if(!(!yakin||!renderer.shadowMap.enabled)){
oynadi=baglam!==renderer.properties||!gunes.shadow.map||!yakin.shadow.map,baglam=renderer.properties,i=0,yaz(gunes.shadow.matrix.elements),yaz(yakin.shadow.matrix.elements);for(const o of cizim.children){
if(!o.visible||!o.castShadow||!o.isMesh)continue;const g=o.geometry;if(sayi(o.id),sayi(g.id),sayi(g.drawRange.count),sayi(g.attributes.position.version),yaz(o.matrixWorld.elements),o.isInstancedMesh&&
(sayi(o.count),yaz(o.instanceMatrix.array,o.count*16)),o.isSkinnedMesh)for(const kemik of o.skeleton.bones)yaz(kemik.matrixWorld.elements);o.morphTargetInfluences&&yaz(o.morphTargetInfluences)}(oynadi||
kayit.length!==i)&&(gunes.shadow.needsUpdate=yakin.shadow.needsUpdate=!0),kayit.length=i}}return{ayarla,yerlestir,yenile}}function meydanGolgeKaris(THREE,program){const isik=THREE.ShaderChunk.lights_fragment_begin.
replace(/directLight\.color \*= .*getShadow\( directionalShadowMap\[ i \].*;/,`#if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 0
      if (directLight.visible && receiveShadow) {
        vec2 sapma = abs(vDirectionalShadowCoord[1].xy - 0.5);
        float uzak = smoothstep(0.42, 0.5, max(sapma.x, sapma.y));
        DirectionalLightShadow y = directionalLightShadows[1];
        float g = uzak < 1. ? getShadow(directionalShadowMap[1], y.shadowMapSize, y.shadowBias, y.shadowRadius, vDirectionalShadowCoord[1]) : 1.;
        if (uzak > 0.) g = mix(g, getShadow(directionalShadowMap[0], directionalLightShadow.shadowMapSize,
          directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[0]), uzak);
        directLight.color *= g;
      }
    #elif NUM_DIR_LIGHT_SHADOWS != 2
      $&
    #endif`);program.fragmentShader=program.fragmentShader.replace(/#include <lights_fragment_begin>/,isik)}Parcalar.tamam("uc_40g_golge3b","2026-12-29-051f7fae-d0c7a795");
