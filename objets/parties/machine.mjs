// L'ordinateur : un poste compact, son clavier, et des 0 et des 1 qui montent à l'écran.
import * as A from '../atelier.mjs';const {Q,boite,mod,SOLS,lettre}=A,{floor}=Math;
const X0=28,X1=74,Y0=48,Y1=114,H=78,BITS=['01101','10010','01011','11000','10110','00101'];
export default A.atelier({etats:6,suite:[0,1,2,3,4,5],ms:900,
 batir(M,e){const F=SOLS.signe(M,9,'partie-machine'),L=Y1-Y0;
  M.solide(boite(X0+4,Y0+4,F,X1-4,Y1-4,F+4),({lum})=>[Q.roc,lum*2],{grp:10});
  M.solide(boite(X0,Y0,F+4,X1,Y1,F+4+H),({X,Y,Z,n,lum})=>{const u=Y1-Y,v=F+4+H-Z;if(n[0]>.5){const a=u-7,b=v-7;if(a>=0&&b>=0&&a<L-14&&b<43){const c=a<2||b<2||a>=L-16||b>=41;if(c)return [Q.lin,(a<2||b<2)?1.4:3];if((a<4||a>=L-18)&&(b<4||b>=39))return [Q.lin,1.4];const l=floor((b-5)/9),q=BITS[(l+e)%6];return b>4&&l<4&&lettre(q+q,a-5,b-5-l*9)?[Q.vert,l===3?3:2.2,l===3?0xc8ffd8:0x6fe0a0]:[Q.noir,0,0x0c1c1c];}
     if(v>57&&v<60&&u>L-34&&u<L-8)return [Q.roc,.6];if(v>=60&&v<61&&u>L-34&&u<L-8)return [Q.lin,4.4];if(u>8&&u<11&&v>58&&v<61)return [Q.vert,2.6,0x86f0b4];if(v>65&&v<66)return [Q.lin,1.6];return [Q.lin,3.2];}
    if(n[1]>.5&&X>X0+6&&X<X1-14&&v>10&&v<34&&mod(v,4)<1.4)return [Q.lin,.6];if(v>65&&v<66&&n[2]<.5)return [Q.lin,1];return [Q.lin,lum*3.8];},{grp:11});
  const k=X1+6;M.solide([...boite(k,Y0-2,F,k+22,Y1+2,F+9),A.plan([.2,0,1],.2*k+F+9)],({X,Y,n,lum})=>{if(n[2]<.5)return [Q.lin,lum*3.7];const u=Y1+2-Y,v=X-k,w=Y1-Y0+4;if(u<4||v<3||u>w-4||v>19)return [Q.lin,3.6];const l=floor((v-3)/4);return mod(v-3,4)<1||mod(u+l*2,5)<1?[Q.roc,0]:[Q.roc,u>w-14&&l===0?-1:1.8];},{grp:20});},
 lampes:()=>[{p:[[150,60,150]],f:4.2,r:110}]});
