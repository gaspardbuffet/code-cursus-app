// De tout près : cinq interrupteurs, cinq valeurs qui doublent. Le nombre s'affiche en additionnant ceux qui sont allumés.
import * as A from '../atelier.mjs';import * as K from './pieces-machine.mjs';const {Q,boite,choix,mur,lettre,LY,mod}=A,{floor}=Math;
const F=9,S=choix(2.1,1.35),P=choix(44,27),X=choix(72,66),Y=choix(294,140),U=choix(4.1,4.1),NOMBRES=[19,10,21,12];
export default A.atelier({etats:4,suite:A.tenir_([0,12],[1,12],[2,12],[3,12]),ms:140,
 batir(M,e){K.plaque(M,F,24);const n=NOMBRES[e];
  [16,8,4,2,1].forEach((v,i)=>{const y=Y-i*P,on=!!(n&v);K.bit(M,X,y,F,S,13+v*choix(3.7,3),on,String(v),20+i*4);
   // la valeur de chaque place, en carrés posés devant : 16, 8, 4, 2, 1
   const q=choix(10.4,6.2),w=4;for(let k=0;k<v;k++){const a=X+9*S+choix(8,6)+floor(k/w)*q,b=y+(w/2-(k%w))*q-(v<w?(w-v)*q/2:0);M.solide(boite(a,b-q+1.4,F,a+q-1.4,b,F+3),({n:m,lum})=>on?[Q.jaune,m[2]>.5?2.6:lum*2.4,0xffd860]:[Q.bal,m[2]>.5?2.4:lum*2.4],{grp:300+i*20+k});}});
  // le total
  const x1=choix(X,112),y0=choix(38,3),w=choix(58,34),h=choix(54,30),k=choix(5,3);M.solide(boite(x1-9,y0,F,x1,y0+w,F+h),({Y:yy,Z,n:m,lum})=>{const u=y0+w-yy,v=F+h-Z;return m[0]>.5?(u<2||v<2||u>w-2||v>h-2?[Q.acier,2]:lettre(String(n),u-w/2+3.5*k,v-(h-5*k)/2,k)?[Q.jaune,3,0xffe890]:[Q.roc,.4,0x101428]):[Q.acier,lum*3.4];},{grp:60});},
 lampes:()=>[{p:[[140,A.MY-10,165]],f:4.4,r:125}]});
