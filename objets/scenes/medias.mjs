// Une photo qui devient des nombres : nette à gauche, puis en carrés, puis en cubes dont la hauteur dit la valeur. Absent : l'appareil, l'écran.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,SOLS,PAVE,LX,LY,NT}=A,{floor,sin,PI,hypot}=Math;
const F=9,PAS=10,NX=11,NY=choix(22,12),X0=25,Y1=choix(270,140),N1=choix(8,3),N2=choix(13,6),L=NY*PAS,HX=NX*PAS;
// la photo : une baie au soleil, un voilier. u de gauche à droite, v de haut en bas, de 0 à 1
const photo=(u,v)=>{const s=hypot((u-choix(.7,.68))*choix(2,1.1),v-.27);if(s<.13)return ['jaune',3];const col=.5-.13*sin(u*5.2+.4)-.05*sin(u*13);if(v>.52){const r=choix(.7,.68);if(Math.abs(u-r)<.05+.05*(v-.5)&&mod(floor(v*22),2))return ['jaune',2];return ['mer',v>.8?3:v>.64?4:5];}if(v>col&&u<.62)return v>col+.12?['fond',3]:['mousse',3];if(v>.44&&u>.8)return ['mousse',3];return ['ecran',v>.3?2:1.6];};
const voile=(u,v)=>{const x=(u-choix(.18,.14))*choix(2,1.1),y=v-.6;return y<.12&&y>-.22&&x>0&&x<(y+.22)*.42?['blanc',4]:y>=.12&&y<.17&&x>-.06&&x<.17-(y-.12)?['rouge',3]:null;};
const val={jaune:4,ecran:3,blanc:4,mousse:2,fond:1.4,mer:1.6,rouge:2.4};
export default A.atelier({etats:12,nt:12,suite:Array.from({length:12},(_,i)=>i),ms:170,
 batir(M,e){SOLS.signe(M,F,'medias');M.solide(boite(X0-6,Y1-L-6,F,X0+HX+6,Y1+6,F+2),({X,Y,n,lum})=>[Q.lin,n[2]>.5?3.6:lum*4],{grp:10});
  const lis=(X,Y)=>{const u=(Y1-Y)/L,v=(X-X0)/HX;return voile(u,v)||photo(u,v);};
  M.solide(boite(X0,Y1-N2*PAS,F+2,X0+HX,Y1,F+3),({X,Y,n,lum,o})=>{const i=floor((Y1-Y)/PAS);const c=i<N1?lis(X,Y):lis(X0+(floor((X-X0)/PAS)+.5)*PAS,Y1-(i+.5)*PAS);return [Q[c[0]],c[1]-(o?1:0)];},{grp:11,mou:true});
  for(let i=N2;i<NY;i++)for(let j=0;j<NX;j++){const c=lis(X0+(j+.5)*PAS,Y1-(i+.5)*PAS),a=(i-N2+1)/(NY-N2),onde=Math.max(0,sin((i+j*.35)/NY*2*PI*1.5-e/12*2*PI))*3,h=3+(val[c[0]]+c[1]*.6)*3.4*Math.min(1,a*1.7)+onde;M.solide(boite(X0+j*PAS+.6,Y1-(i+1)*PAS+.6,F+2,X0+(j+1)*PAS-.6,Y1-i*PAS-.6,F+2+h),({n,lum})=>[Q[c[0]],c[1]+(n[2]>.5?0:n[0]>.5?-.8:-1.6)],{grp:100+i*20+j});}},
 lampes:()=>[{p:[[110,choix(110,40),150]],f:4,r:110}]});
