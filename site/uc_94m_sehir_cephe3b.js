// Civora istemcisi 2026-12-28-2dcd656c-8cc337a3 (uc_94m_sehir_cephe3b.js; sıkıştırılmış: esbuild, adlar korunur). Kaynak: apps/istemci/kaynak.
"use strict";function sehirCepheCiz(b,ekle,u,az,kus){const w=b.gx,d=b.gz,h=b.yuk,z=d/2,tur=b.cephe||b.cesit,sanayi=["atolye","depo","fabrika","tarla","maden"].includes(tur),han=tur==="is_hani",pazar=tur==="carsi"||
tur==="kapali_carsi",dukkan=pazar||han||!!b.cephe||tur==="apartman_dukkanli",ince=!kus&&u<(az?27:49),orta=u<(az?58:105),kirik="#FFF1D5",kiremit=b.catiRenk,metal="#344B56",golge="#584338",boya={kahvehane:"\
#157269",kulup:"#673F68",otel:"#9B3742",studyo:"#2D5C7F",kapali_carsi:"#277363",is_hani:"#32465A",maden:"#725447",tarla:"#92723C",depo:"#536775",fabrika:"#AC5540",atolye:"#447972"}[tur]??["#B94936","#\
207779","#B7782F","#3C6280"][b.duvar%4],duvar=sanayi?"#C69B78":han?"#E4D7BF":b.duvarRenk,kat=b.kat||1;if(orta&&(ekle(0,-.049,0,w+1.55,1,d+1.9,"#CDBB9F","zemin"),ekle(0,-.044,0,w+.69,1,d+.85,"#978570",
"zemin"),ince))for(const i of[-1,1]){ekle(i*(w/2-.19),0,z+.16,.13,h,.13,"#795E4B");for(let k=0;k<kat;k++)ekle(i*(w/2-.19),k*3.15+.5,z+.16,.19,.12,.19,metal)}if(ekle(0,0,0,w,h,d,duvar),sanayi){const fabrika=tur===
"fabrika";for(let i=-1;i<=1;i++){const x=i*w/3;if(ekle(x,h-.05,0,w/3+.19,1.45,d+.65,boya,"kiremit"),!!orta&&(ekle(x,.03,z,w/3-.27,3.6,.18,metal),ekle(x,.03,z+.08,w/3-.5,3.34,.12,tur==="maden"?"#2B2D32":
boya),ekle(x,4.4,z,w/3-.48,1.17,.22,"#688084","cam"),ince))for(let k=1;k<9;k++)ekle(x,k*.36,z+.15,w/3-.53,.042,.04,metal)}if(fabrika||tur==="atolye"){const r=fabrika?1.1:.65;ekle(w*.31,h,-z*.67,r,5*r,
r,boya);for(const y of[3,4])ekle(w*.31,h+y*r,-z*.67,r+.11,.44*r,r+.11,kirik)}if(orta){ekle(0,3.7,z+.44,w+.24,.22,1.52,"#E7A241");for(const i of[-1,1])ekle(i*w*.42,0,z+.87,.19,3.7,.19,metal)}if(ince)for(const x of[
-1,1])for(let i=-1;i<=1;i++)ekle(x*w/2,2.85,i*d/3.2,.14,1.96,d/4.1,"#4B6F78","cam"),ekle(x*w/2,0,(i-.5)*d/3.2,.32,h,.24,boya);return}const egik=!han&&(b.egik||pazar||tur==="kahvehane");if(ekle(0,h-.06,
0,w+.48,.23,d+.52,egik?kiremit:kirik),egik?ekle(0,h+.12,0,w+.64,Math.min(w/4,2.25),d+.68,kiremit,"kiremit"):orta&&(ekle(w*.18,h,-d*.1,w*.37,.95,d*.35,duvar),ekle(0,h+.13,z,w+.22,.36,.23,boya)),!orta)return;
ekle(0,0,0,w+.11,.47,d+.13,"#AE9177");const n=Math.max(2,Math.round(w/(pazar||han?2.6:3.35))),adim=w/n;for(let k=0;k<kat;k++){const taban=k*(h/kat),y=taban+.86;k&&ekle(0,taban,0,w+.17,.15,d+.17,kirik);
for(const yon of[-1,1]){if(ince||b.cadde){const yan=Math.max(2,Math.round(d/3.5));for(let i=0;i<yan;i++){const a=((i+.5)/yan-.5)*d;ekle(yon*w/2,y,a,.12,1.6,1.4,"#567481","cam"),ince&&(ekle(yon*w/2,y-.16,
a,.34,.15,1.66,kirik),ekle(yon*w/2,y+1.17,a,.17,.08,1.44,kirik),ekle(yon*w/2,y,a,.17,1.6,.087,kirik))}}if(!(yon>0&&!k&&dukkan))for(let j=0;j<n;j++){const x=(j+.5)*adim-w/2,kapisi=k===0&&yon>0&&j===Math.
floor(n/2),en=adim*(han?.89:.54);if(ekle(x,kapisi?0:y,z*yon,en,kapisi?2.58:1.64,.14,kapisi?golge:"#456373",kapisi?"tas":"cam"),ince){if(kapisi){ekle(x,0,z+.15,en*.87,2.44,.17,"#865232"),ekle(x,1.38,z+
.26,en*.67,.82,.08,"#355761","cam"),ekle(x+en*.28,.96,z+.29,.14,.26,.11,"#C99556"),ekle(x,0,z+.4,en+.4,.18,1.26,"#D2B896");continue}ekle(x,y,(z+.09)*yon,.067,1.64,.08,kirik),ekle(x,y+1.2,(z+.09)*yon,en,
.08,.08,kirik),ekle(x,y+1.67,z*yon,en+.34,.15,.39,kirik),kapisi||ekle(x,y-.12,z*yon,en+.3,.13,.35,kirik)}if(k&&!han&&!pazar&&(j===0||j===n-1)&&(ekle(x,taban+.11,(z+.42)*yon,adim*.83,.18,1.01,kirik),ekle(
x,taban+.29,(z+.87)*yon,adim*.83,.64,.14,boya),ince)){ekle(x,taban+1.02,(z+.87)*yon,adim*.85,.082,.11,metal);for(const a of[-1,1])ekle(x+a*adim*.39,taban+.24,(z+.44)*yon,.12,.79,.92,boya);(k+j)%2&&ekle(
x,taban+.86,(z+.72)*yon,1.3,.55,.5,"#649359","tac")}}}}if(dukkan){ekle(0,0,z,w+.09,3.2,.18,boya);for(let j=0;j<n;j++){const x=(j+.5)*adim-w/2,en=adim*.86,kapi=j===Math.floor(n/2);if(ekle(x,kapi?.02:.32,
z+.11,en,kapi?2.6:2.28,.1,"#233D48",b.acikVitrin==null?"cam":b.acikVitrin?"vitrin":"tas"),ince)if(ekle(x,.28,z+.17,.075,2.29,.08,kirik),ekle(x,2,z+.18,en,.08,.08,kirik),kapi)ekle(x-.26,1,z+.21,.1,.5,.08,
"#E7AB4C");else{ekle(x,.1,z+.22,en+.1,.28,.56,kirik);for(let i=0;i<3;i++){const a=x+(i-1)*en*.26;ekle(a,.38,z+.24,.44,.32,.44,"#AC5534"),ekle(a,.63,z+.25,.62,.56+i%2*.23,.59,"#628442","tac"),ekle(a,1.1+
i%2*.18,z+.32,.37,.22,.38,i===1?"#EDAC2B":"#DE574D","tac")}}}for(let i=0;i<n*4;i++)ekle((i+.5)*adim/4-w/2,2.65,z+.56,adim/4,.27,1.36,i%2&&!han&&tur!=="otel"?kirik:boya);if(ince&&(tur==="kahvehane"||pazar||
tur==="studyo"))for(const i of[-1,1]){const x=i*(w/2-1.25);ekle(x,2.15,z+.32,.2,.38,.25,"#FFA450","cam"),ekle(x,2.53,z+.32,.35,.07,.36,metal),tur==="kahvehane"?(ekle(x,0,z+1.27,.21,.8,.23,metal),ekle(
x,.76,z+1.27,.87,.11,.82,"#A8663B"),ekle(x-i*.77,0,z+1.3,.41,.52,.41,boya)):tur==="studyo"&&ekle(x,3.15,z+.18,1.02,.97,.29,"#F9BA54","tac")}if(tur==="kapali_carsi"||tur==="otel"||tur==="kulup"){for(const i of[
-1,1])ekle(i*1.63,0,z+.63,.28,3.1,.31,kirik),ekle(i*1.63,2,z+.91,.29,.72,.27,"#F9CC67","cam");ekle(0,2.95,z+.65,3.92,.36,1.47,boya),ekle(0,3.28,z+.65,3.8,.79,1.33,"#DF9A4B","kiremit")}}}function sehirCatiKur(THREE){
const g=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4).translate(0,.5,0).toNonIndexed();return g.computeVertexNormals(),g}Parcalar.tamam("uc_94m_sehir_cephe3b","2026-12-28-2dcd656c-8cc337\
a3");
