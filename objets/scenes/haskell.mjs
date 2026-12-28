// La première liste est sous cadenas : elle ne change plus. Le tri se fait sur une copie.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=8,z=choix(5,4),W=choix(66,36),H=choix(114,102),P1=choix([54,222],[46,108]),P2=choix([84,98],[92,48]),PAS=choix(29,26);
const C={ZOE:['rouge',2.8],ALI:['mer',3],MIA:['vert',1.4]};
export default A.atelier({etats:2,suite:A.tenir_([0,8],[1,20]),debut:12,ms:140,
 batir(M,e){SOLS.signe(M,F,'haskell');
  const liste=([X,Y],noms,r,g)=>{M.solide(boite(X-14,Y-W,F,X+14,Y+W,F+5),mur(r,3.6),{grp:g});M.solide(boite(X-6,Y-W,F+5,X-2,Y+W,F+5+H),mur(r,3.8),{grp:g+1});
   M.solide(boite(X-2,Y-W+4,F+8,X,Y+W-4,F+H-2),({Y:y,Z,n})=>{if(n[0]<.9)return [Q.lin,3];const u=Y-y,v=F+H-2-Z-choix(14,12),i=floor(v/PAS),q=v-i*PAS;if(i>=0&&i<3&&v>=0){if(lettre(noms[i],u+z*5.5,q,z))return [Q[C[noms[i]][0]],C[noms[i]][1]];if(q>=PAS-3&&q<PAS-2&&abs(u)<W-10)return [Q.lin,2.2];}return [Q.blanc,4.8];},{grp:g+2});
   M.solide(boite(X-8,Y-13,F+H-2,X+3,Y+13,F+H+9),mur('acier',4.4),{grp:g+3});};
  liste(P1,['ZOE','ALI','MIA'],'roc',10);liste(P2,[['ZOE','ALI','MIA'],['ALI','MIA','ZOE']][e],'noyer',20);
  // le cadenas, posé devant la première liste
  const x=P1[0]+choix(24,20),y=P1[1]+choix(48,26),l=choix(17,14),zz=F+choix(0,0),h=choix(28,24);
  M.solide(boite(x-6,y-l,zz,x+6,y+l,zz+h),({Y,Z,n,lum})=>{const u=Y-y,v=Z-zz-h*.55;return n[0]>.9&&(hypot(u,v)<4||abs(u)<1.8&&v<0&&v>-9)?[Q.roc,.6]:[Q.jaune,lum*4];},{grp:40});
  const ac=mur('acier',5),r=l*.62;for(const s of [-1,1])barre(M,[x,y+s*r,zz+h],[x,y+s*r,zz+h+9],2.6,ac,41);for(let i=0;i<10;i++){const p=(a)=>[x,y+r*cos(a),zz+h+9+r*sin(a)];barre(M,p(i*PI/10),p((i+1.15)*PI/10),2.6,ac,41);}
 },lampes:()=>[{p:[[150,A.MY-20,150]],f:4.6,r:135}]});
