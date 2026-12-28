// La mémoire : des casiers numérotés. Un seul s'ouvre, celui dont la clé porte le numéro.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,NC=choix(7,4),NL=3,LG=choix(40,34),HT=38,X=74,Y1=choix(300,148),Y0=Y1-NC*LG,CI=choix(3,2),LI=1;
const porte=(M,a,z0,y1,g,m)=>{const c=[X+1,y1],d=[sin(a),-cos(a)],n=[cos(a),sin(a)],s=(v,k)=>[v[0]*k,v[1]*k,0,(v[0]*c[0]+v[1]*c[1])*k],P=(v,k,e)=>{const r=s(v,k);r[3]+=e;return r;};M.solide([P(d,1,LG-3),P(d,-1,0),P(n,1,2),P(n,-1,0),[0,0,1,z0+HT-3],[0,0,-1,-z0]],m,{grp:g});};
export default A.atelier({etats:4,suite:A.tenir_([0,7],[1,1],[2,1],[3,12],[2,1],[1,1]),debut:9,ms:170,
 batir(M,e){SOLS.signe(M,F,'c');const H=NL*HT+4,num=(c,l)=>l*NC+c;
  M.solide(boite(X-46,Y0-3,F,X,Y1+3,F+6),mur('roc',3.4),{grp:1});
  M.solide(boite(X-46,Y0-3,F+6,X,Y1+3,F+6+H),({Y,Z,n,lum})=>{if(n[2]>.5)return [Q.ecran,4];if(n[0]<.5)return [Q.ecran,lum*3.8];const u=Y1-Y,v=F+4+H-Z,c=floor(u/LG),l=floor(v/HT);if(c===CI&&l===LI&&u-c*LG>1&&u-c*LG<LG-2&&v-l*HT>1&&v-l*HT<HT-2)return v-l*HT<6?[Q.roc,1]:[Q.roc,2];return [Q.ecran,1.6];},{grp:2});
  for(let l=0;l<NL;l++)for(let c=0;c<NC;c++){const y1=Y1-c*LG-1.5,z0=F+6+(NL-1-l)*HT+3.5,ici=c===CI&&l===LI,a=ici?[0,.7,1.25,1.75][e]:0,t=String(num(c,l)),r=ici?'jaune':'mer';
   porte(M,a,z0,y1,10+num(c,l),({X:x,Y,Z,n,lum})=>{const u=hypot(x-X-1,y1-Y),v=z0+HT-3-Z;if(n[2]>.5)return [Q[r],4.4];const face=n[0]*cos(a)+n[1]*sin(a)>.8;if(!face)return [Q[r],lum*3];if(u>4&&u<LG-14&&v>5&&v<17){return lettre(t,u-6,v-6.5,2)?[Q.roc,1]:[Q.blanc,4.6];}if(u>LG-10&&u<LG-6&&v>17&&v<23)return [Q.roc,1];if(v>24&&v<32&&mod(v,3)<1.2&&u>6&&u<LG-9)return [Q[r],lum*2.4];return [Q[r],lum*(ici?3.4:4)];});}
  // ce que contient la case ouverte
  if(e){const y1=Y1-CI*LG-8,z0=F+6+(NL-1-LI)*HT+3;M.solide(boite(X-20,y1-20,z0,X+3,y1,z0+18),({Y,n,lum})=>abs(Y-y1+10)<2?[Q.rouge,lum*4]:[Q.bal,lum*4.6],{grp:70});}
 },lampes:()=>[{p:[[150,A.MY-20,150]],f:4.6,r:130}]});
