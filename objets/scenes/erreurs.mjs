// Un insecte sur le clavier, une ligne rouge à l'écran : « bug » veut dire insecte.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=7,CY=choix(160,80),W=choix(112,70),X=34,D=112,H=choix(100,92),Z=F+9,BX=100,BY=CY+choix(4,2),K=choix(1.15,.95);
export default A.atelier({etats:4,suite:A.tenir_([0,2],[1,2],[2,2],[3,2]),ms:140,
 batir(M,e){SOLS.signe(M,F,'erreurs');
  M.solide(boite(X-2,CY-W,F,X+D,CY+W,Z),({X:x,Y,n,lum})=>{if(n[2]<.5)return [Q.acier,lum*3.6];const u=x-X,v=CY+W-Y;if(u>10&&u<66&&v>10&&v<2*W-10)return mod(u-10,14)<2||mod(v-10+floor((u-10)/14)*5,14)<2?[Q.acier,1.2]:[Q.roc,1.8];if(u>76&&u<106&&abs(Y-CY)<W*.32)return [Q.acier,2.4];return [Q.acier,3];},{grp:1});
  M.solide(boite(X-8,CY-W,F+4,X-2,CY+W,Z+H),({Y,Z:z,n,lum})=>{if(n[0]<.5)return [Q.acier,lum*3.6];const u=CY+W-Y-6,v=Z+H-z-6,l=2*W-12;if(u<0||v<0||u>l||v>H-14)return [Q.acier,1];const c=choix(9,8.4),r=floor(v/c),q=v-r*c,m=[.5,.72,.4,.62,.8,.46,.6,.3,.5,.4][r]??0,i=[0,1,2,2,1,2,2,1,0,0][r]*choix(12,8);
    if(r===4&&q<8)return u>8+i&&u<l*.86&&q>2&&q<5.4&&mod(u,19)>2?[Q.blanc,5,0xffffff]:[Q.rouge,2.6,0xe04838];if(u>8+i&&u<8+l*m&&q>2.4&&q<5.4&&mod(u+r*7,17+r%3*5)>2.4)return [[Q.vert,3,0x8affb0],[Q.jaune,3,0xffd860],[Q.mer,5,0x5cb8e0]][(r+floor((u+r*7)/(17+r%3*5)))%3];return [Q.roc,.3,0x14163a];},{grp:2,mou:true});
  // la coccinelle : le long de Y, la tête vers la droite
  const s=K,y=BY-[0,1.5,3,1.5][e],z=Z+9*s,noir=({lum})=>[Q.roc,lum*2];
  for(const c of [-1,1])for(const j of [-1,0,1]){const p=((j+(c>0?1:0)+e)&1?1:-1)*3*s,h=[BX+c*17*s,y+j*13*s,z+1],g=[BX+c*28*s,y+j*18*s+p,z+4*s],o=[BX+c*35*s,y+j*20*s+p*1.6,Z+1];barre(M,h,g,1.7*s,noir,30);barre(M,g,o,1.5*s,noir,30);}
  boule(M,BX,y-27*s,z+3*s,[12*s,10*s,10*s],({X:x,Y,Z:q,lum})=>hypot(abs(x-BX)-6*s,q-z-7*s)<3.4*s&&Y<y-26*s?[Q.blanc,5]:[Q.roc,.4+lum*1.6],{grp:31});
  for(const c of [-1,1])barre(M,[BX+c*4*s,y-33*s,z+10*s],[BX+c*11*s,y-43*s,z+18*s],1.2,noir,32);
  boule(M,BX,y,z+2*s,[23*s,28*s,21*s],({X:x,Y,lum})=>{const a=(x-BX)/s,b=(Y-y)/s;if(abs(a)<1)return [Q.roc,.6];if(b<-19)return [Q.roc,.4+lum*1.6];return [[9,-9],[14,5],[7,15]].some(([p,q])=>hypot(abs(a)-p,b-q)<4.6)?[Q.roc,.3+lum]:[Q.rouge,.9+lum*3];},{grp:33});
 },lampes:()=>[{p:[[150,CY-20,140]],f:4.2,r:120}]});
