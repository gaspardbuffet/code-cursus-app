// Le palier du vingt et unième étage : l'ascenseur est en panne, il reste l'escalier.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,SOLS,barre,lettre,PAVE}=A,{floor,abs}=Math;
const F=9,X=62,Y1=choix(290,144),LG=choix(134,128),Y0=Y1-LG,Z=F+5,H=120,CY=(Y0+Y1)/2,DP=34,HP=84,OUV=[0,4,9,4];
export default A.atelier({etats:5,suite:[...A.tenir_([0,6],[4,6]),1,2,2,3,0,4,4,...A.tenir_([0,5],[4,5])],ms:180,
 batir(M,e){SOLS.signe(M,F,'rust');const o=e<4?OUV[e]:0,feu=e!==4;
  // le palier et le mur, percé par la cabine
  M.solide(boite(X-24,Y0,F,X+46,Y1,Z),({X:x,Y,n,lum})=>n[2]>.5?[Q.blanc,mod(floor((x-X)/12)+floor((Y1-Y)/12),2)?4.4:3]:[Q.ardoise,lum*4],{grp:1});
  const pan=({Z:z,n,lum})=>{if(n[2]>.5)return [Q.corail,4.4];if(n[0]<.5)return [Q.corail,lum*3.6];return z<Z+9?[Q.terre,2.4]:[Q.corail,3];};
  M.solide(boite(X-20,CY+DP,Z,X,Y1,Z+H),pan,{grp:2});M.solide(boite(X-20,Y0,Z,X,CY-DP,Z+H),pan,{grp:2});M.solide(boite(X-20,CY-DP,Z+HP,X,CY+DP,Z+H),pan,{grp:2});
  M.solide(boite(X-22,CY-DP,Z,X-14,CY+DP,Z+HP),()=>[Q.jaune,2.6,0xffd27a],{grp:3});
  // les deux portes en acier
  for(const s of [1,-1]){const a=s>0?CY+o:CY-DP,b=s>0?CY+DP:CY-o;M.solide(boite(X-9,a,Z,X-5,b,Z+HP),({Y,Z:z,n,lum})=>{if(n[0]<.5)return [Q.acier,lum*3];const u=b-Y,w=b-a;return u<1.6||u>w-1.6?[Q.acier,2.4]:mod(u+z*.5,30)<6?[Q.acier,5]:[Q.acier,4];},{grp:4+s});}
  // le cadre, le voyant et son numéro
  for(const [a,b] of [[CY+DP,CY+DP+5],[CY-DP-5,CY-DP]])M.solide(boite(X,a,Z,X+3,b,Z+HP+5),mur('acier',3.4),{grp:7});M.solide(boite(X,CY-DP,Z+HP,X+3,CY+DP,Z+HP+5),mur('acier',3.4),{grp:7});
  M.solide(boite(X,CY-19,Z+HP+10,X+4,CY+19,Z+HP+30),({Y,Z:z,n,lum})=>n[0]>.5&&lettre('21',CY+19-Y-9,Z+HP+30-z-2.6,3)?feu?[Q.rouge,3.4,0xff6a4a]:[Q.rouge,.6]:[Q.roc,n[0]>.5?1:lum*3],{grp:8});
  // le bouton d'appel
  const by=CY-DP-choix(16,17);M.solide(boite(X,by-5,Z+36,X+2.4,by+5,Z+56),({Y,Z:z,n,lum})=>n[0]>.5&&abs(Y-by)<2.4&&(abs(z-Z-50)<2.4||abs(z-Z-42)<2.4)?[Q.jaune,feu?4:2,feu?0xffd27a:0]:[Q.acier,n[0]>.5?4:lum*4],{grp:9});
  // l'écriteau, pendu aux deux battants
  const w=30,z1=Z+58;for(const s of [-1,1])barre(M,[X-3,CY,Z+72],[X-3,CY+s*(w-6),z1],.7,mur('roc',2),10);
  M.solide(boite(X-4,CY-w,z1-28,X-1,CY+w,z1),({Y,Z:z,n,lum})=>{if(n[0]<.5)return [Q.jaune,lum*4];const u=CY+w-Y,v=z1-z;return lettre('EN',u-23,v-3,2)||lettre('PANNE',u-11,v-15,2)?[Q.roc,1]:u<1.6||u>2*w-1.6||v<1.6||v>26.4?[Q.roc,1]:[Q.jaune,3.4];},{grp:11});
  // l'escalier part du palier, devant l'alignement du mur : son pied reste libre
  if(PAVE){const n=9,p=15;for(let i=0;i<n;i++){const y1=Y0-i*p,h=(i+1)*12;M.solide(boite(X+2,y1-p,F,X+46,y1,Z+h),({X:x,n:N,lum})=>N[2]>.5?(x>X+10&&x<X+36?[Q.rouge,3.4]:[Q.blanc,4.4]):N[1]>.5&&x>X+10&&x<X+36?[Q.rouge,lum*3]:[Q.ardoise,lum*4.2],{grp:20+i});if(i%2===0)barre(M,[X+43,y1-p/2,Z+h],[X+43,y1-p/2,Z+h+30],1,mur('roc',3),40);}barre(M,[X+43,Y0-p/2,Z+42],[X+43,Y0-(n-.5)*p,Z+n*12+30],1.8,mur('terre',4.4),41);}
 },lampes:()=>[{p:[[150,A.MY+10,150]],f:4.6,r:135}]});
