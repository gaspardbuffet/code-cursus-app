// Une coupure de courant : le rapport est à l'écran, l'écran s'éteint, puis la photo revient sans le rapport.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,hash,LX,MY}=A,{floor,abs}=Math;
const X=choix(74,84),Y0=choix(46,12),Y1=choix(262,148),L=Y1-Y0-8,Z0=choix(30,26),Z1=choix(158,116),H=Z1-Z0-8;
// le rapport : un titre et des lignes. La photo : un soleil, une colline et la mer.
const rapport=(u,v)=>{const m=L*.14,a=u-m,l=L-2*m;if(a<0||a>l)return [Q.ardoise,2,0x3a4258];if(v<8||v>H)return [Q.blanc,4.6,0xe8e4d8];if(v>=14&&v<20&&a>8&&a<l*.6)return [Q.ardoise,1,0x30364a];const i=floor((v-28)/8),r=mod(v-28,8);return i>=0&&v<H-8&&r<3&&a>8&&a<l-8-(i%3===2?l*.35:hash(i,3)*12)?[Q.ardoise,2.4,0x7a8094]:[Q.blanc,4.6,0xe8e4d8];};
const photo=(u,v)=>{const s=(u-L*.72)**2+(v-H*.28)**2,c=H*.5+Math.abs(u-L*.32)*.42;if(s<(H*.12)**2)return [Q.jaune,4,0xffe08a];if(v>c&&v<H*.74)return [Q.vert,3,0x4f9a58];if(v>=H*.74)return [Q.mer,mod(v,6)<1.4?5:3,0x3c78b8];return [Q.mer,6,0x9accea];};
export default A.atelier({etats:3,suite:A.tenir_([0,14],[1,9],[2,14],[1,2]),debut:0,ms:130,
 batir(M,e){A.ecran(M,X,Y0,Y1,Z0,Z1,(u,v)=>e===0?rapport(u,v):e===2?photo(u,v):[Q.roc,mod(u+v,60)<9?1.2:.5],{base:6,r:'acier'});
  // le clavier touche le pied de l'écran
  const k0=Y0+choix(34,18),k1=Y1-choix(34,18);M.solide(boite(X+9,k0,6,X+choix(48,44),k1,11),({X:x,Y,n,lum})=>n[2]>.5?(x>X+12&&x<X+choix(45,41)&&Y>k0+3&&Y<k1-3&&mod(x-X-12,8)<6.4&&mod(Y-k0-3,9)<7.4?[Q.blanc,4.4]:[Q.acier,2]):[Q.acier,lum*3.6],{grp:40});},
 lampes:(e)=>e===1?[{p:[[150,MY-30,190]],f:1.6,r:120}]:[{p:[[150,MY-30,180]],f:3.4,r:130},{p:[[X+34,MY,90]],f:2.2,r:60,blanc:true}]});
