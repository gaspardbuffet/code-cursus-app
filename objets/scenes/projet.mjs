// Des formes qui tombent et s'emboîtent, taillées dans le bois : l'essentiel du jeu, sans décor. Moscou, 1984.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,hash,SOLS}=A,{floor,abs,min}=Math;
const F=9,C=choix(14,13),NX=choix(11,8),X0=62,EP=C+2,Y1=choix(237,132),TEIN={a:['cuivre',3.2],b:['noyer',4.4],c:['parquet',4.6],d:['rouge',3],e:['sauge',3.6],f:['jaune',2.4]};
// le tas, de bas en haut ; il manque une place en T
const TAS=choix(['aabbccc.dff','aabb.c...ff','edd.......f','eed........'],['aabb.ccc','aab...cd','ee....dd','e......d']);
const PC=choix([[0,1],[1,0],[1,1],[1,2]],[[0,1],[1,0],[1,1],[1,2]]),XT=choix(6,3);
const TOP=5;const bas=0;
export default A.atelier({etats:7,suite:A.tenir_([0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,9]),debut:7,ms:170,
 batir(M,e){SOLS.signe(M,F,'projet');const H=choix(7,6.8)*C;
  // le bâti : deux montants et une semelle
  M.solide(boite(X0-6,Y1-NX*C-9,F,X0+EP+6,Y1+9,F+5),mur('noyer',3.4),{grp:10});for(const y of [Y1,Y1-NX*C-6])M.solide(boite(X0,y,F+5,X0+EP,y+6,F+5+H),mur('noyer',3.8),{grp:11});
  const bloc=(i,j,t,dz=0,feu=0)=>{const [r,k]=TEIN[t],y1=Y1-i*C,z=F+5+j*C+dz;M.solide(boite(X0+1,y1-C+.0,z,X0+EP-1,y1,z+C),({X,Y,Z,n,lum})=>{const u=y1-Y,v=z+C-Z;if(n[0]>.5){if((u<2.6||u>C-2.6)&&0)return [Q[r],1];const cr=(u>3&&u<5&&v>3&&v<C-3)||(u>C-5&&u<C-3&&v>3&&v<C-3)||((v>3&&v<4.6||v>C-4.6&&v<C-3)&&(u>3&&u<6||u>C-6&&u<C-3));return [Q[r],lum*k-(cr?1.3:0),0];}return [Q[r],lum*k];},{grp:300+t.charCodeAt(0)+(feu?50:0)+(t==='c'&&j>0?7:0)});};
  TAS.forEach((l,j)=>[...l].forEach((t,i)=>{if(t!=='.')bloc(i,j,t);}));
  // la pièce qui tombe : un T, la pointe en bas
  const fin=choix(0,0),j0=choix(0,0),h=[5,4,3,2,1,.4,0][e];const px=choix(6,3);[[px,1],[px+1,1],[px+2,1],[px+1,0]].forEach(([i,j])=>bloc(i,j+fin+h*choix(.86,.8),'f',0,1));},
 lampes:()=>[{p:[[X0+90,A.MY-50,150]],f:4.4,r:110}]});
