// Le premier Macintosh, et la coque de son boîtier vue de l'intérieur : les signatures de l'équipe y sont gravées. Apple, 1982.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,hash,SOLS}=A,{floor,abs,sin,hypot}=Math;
const F=7,L=choix(92,66),H=choix(116,86),MX0=choix(70,100),MX1=choix(130,150),MY0=choix(196,92),CY0=choix(66,2),CX0=choix(60,26),P=choix(34,30),EP=4;
// une signature : une vague irrégulière, avec quelques grandes boucles et un trait dessous
const signe=(u,v,l,c)=>{const k=hash(l,c,3),long=floor(choix(25,17)*(.68+.32*hash(l,c,5)));u=floor(u);if(u<0||u>long)return false;const y=(x)=>{const a=x/long;return a<.22?sin(a*28+k*3)*3.6:sin(x*(.75+k*.35)+k*6)*(1.9-a*1.5)*(hash(floor(x/6),l,c)>.6?1.6:1);},p=y(u),q=y(u+1);return v>Math.min(p,q)-.55&&v<Math.max(p,q)+.55||k>.5&&u>3&&abs(v-4+u*.05)<.5;};
export default A.atelier({etats:6,suite:A.tenir_([5,20],[0,2],[1,2],[2,2],[3,2],[4,2]),ms:170,
 batir(M,e){SOLS.signe(M,F,'metiers');const beige=(k=4.2)=>({lum})=>[Q.lin,lum*k];
  // la coque, ouverte vers nous : un fond et quatre bords
  const y0=CY0,y1=CY0+L,z1=F+H,x1=CX0+P;
  M.solide(boite(CX0,y0,F,CX0+EP,y1,z1),({Y,Z,n,lum})=>{if(n[0]<.5)return [Q.lin,lum*4];const u=y1-EP-Y-5,v=z1-EP-Z-choix(25,22),pas=choix(15,13),l=floor(v/pas),larg=choix(28,19),c=floor(u/larg),N=floor((H-2*EP-choix(29,26))/pas);if(l>=0&&l<N&&c>=0&&c<3&&(l<e*N/5)&&hash(l,c,8)>.05&&signe(mod(u,larg),mod(v,pas)-pas/2+1,l,c))return [Q.terre,1.4];return [Q.lin,3.6];},{grp:10});
  M.solide(boite(CX0+EP,y0,F,x1,y0+EP,z1),beige(4.4),{grp:11});M.solide(boite(CX0+EP,y1-EP,F,x1,y1,z1),beige(4.4),{grp:12});M.solide(boite(CX0+EP,y0+EP,F,x1,y1-EP,F+EP),beige(4.4),{grp:13});M.solide(boite(CX0+EP,y0+EP,z1-EP,x1,y1-EP,z1),beige(4.4),{grp:14});
  // la machine : l'écran, la fente de la disquette, un creux au pied pour le clavier
  const a=MY0,b=MY0+L;M.solide(boite(MX0,a+4,F,MX1-6,b-4,F+9),beige(3),{grp:20});
  M.solide(boite(MX0,a,F+9,MX1,b,F+H),({X,Y,Z,n,lum})=>{const u=b-Y,v=F+H-Z,w=L;if(n[0]>.5){const ex=11,ey=11,ew=w-22,eh=H*.46;
    if(u>ex&&u<ex+ew&&v>ey&&v<ey+eh){const p=u-ex,q=v-ey;if(p<3||q<3||p>ew-3||q>eh-3)return [Q.roc,.8];const g=(c,k,f)=>[Q[c],k,f];if(q<9)return p>7&&p<ew*.62&&q>5&&q<7&&mod(p,9)<6?g('roc',.6,0x30364c):g('blanc',4.6,0xdfe8f4);
      const s=p-10,t=q-15;if(s>=0&&s<ew-22&&t>=0&&t<eh-24){if(s<1.4||t<1.4||s>ew-23.4||t>eh-25.4)return g('roc',.6,0x30364c);if(t<6)return mod(t,2)<1?g('roc',1,0x565e78):g('blanc',5,0xf4f8ff);return mod(t,6)>2&&mod(t,6)<4&&s>5&&s<(ew-30)*[.9,.6,.8,.5][floor(t/6)%4]?g('roc',1,0x565e78):g('blanc',5,0xf4f8ff);}
      return g('acier',3.2,0x9aa8c4);}
    if(v>H*.68&&v<H*.68+4&&u>w*.48&&u<w-12)return [Q.roc,.6];if(v>H*.68-2&&v<H*.68+6&&u>w*.62&&u<w*.8)return [Q.roc,1.2];
    if(u>12&&u<18&&v>H*.72&&v<H*.72+6)return [Q.acier,2];return [Q.lin,lum*4.4];}
   if(n[1]>.5&&v>10&&v<34&&X>MX0+8&&X<MX1-16&&mod(v,4)<1.4)return [Q.lin,1.2];if(n[2]>.5&&X<MX0+20&&X>MX0+8&&mod(Y,5)<2&&Y>a+14&&Y<b-14)return [Q.lin,2];return [Q.lin,lum*4.5];},{grp:21});},
 lampes:()=>[{p:[[choix(170,205),choix(150,62),choix(150,135)]],f:4.4,r:choix(135,125)}]});
