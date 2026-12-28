// Un terminal de 1978 : l'écran, le clavier détaché, et une commande qui s'écrit. Calme, sans pirate.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre,plan,tasse,cable}=A,{floor,abs}=Math;
const F=9,Y0=choix(64,28),Y1=choix(174,136),X0=20,X1=74,Z0=F+4,Z1=F+80,C='MV PHOTO* ETE',N=C.length;
const E=[...A.tenir_([0,4]),...Array.from({length:N},(_,i)=>i+1),...A.tenir_([N+1,3],[N+2,12],[N+3,4],[N+2,4],[N+3,4])];
const ecr=(e)=>(u,v)=>{const g=(n)=>[Q.vert,n,n>2?0xa6ffc0:0x5fd890],W=Y1-Y0-24,fond=[Q.noir,0,0x0c1c1c],tape=C.slice(0,e),z=choix(1,1);
  const lig=(t,l,n)=>lettre(t,(u-6),v-6-l*8)?g(n):null;const cur=(c,l)=>u>=6+c*4&&u<9+c*4&&v>=6+l*8&&v<11+l*8;
  let r=lig('> LS',0,2)||lig('P1.JPG  P2.JPG  P3',1,1.6)||lig('> '+tape,3,3);if(r)return r;if(e<=N&&cur(2+e,3))return g(3);
  if(e>N){r=lig('ETE-01  ETE-02',4,2)||lig('ETE-03 ...',5,2)||lig('3000 OK',6,3);if(r)return r;if(e>N+1&&e===N+2&&cur(0,6.99999)&&0)return g(3);if(lettre('>',u-6,v-6-7*8+6-6))return g(2);if(e===N+2&&u>=14&&u<17&&v>=56&&v<61)return g(3);}
  return fond;};
export default A.atelier({etats:N+4,suite:E,debut:22,ms:150,
 batir(M,e){SOLS.signe(M,F,'terminal');
  // le boîtier : l'écran en retrait dans un cadre sombre, le flanc qui se resserre vers l'arrière
  M.solide(boite(X0+8,Y0+8,F,X1-6,Y1-8,Z0),mur('roc',2),{grp:10});const beige=({n,lum})=>[Q.lin,lum*3.7];
  M.solide([...boite(X0,Y0,Z0,X1,Y1,Z1),plan([-.42,0,1],-.42*(X1-22)+Z1)],({X,Y,Z,n,lum})=>{if(n[0]>.5){const u=Y1-Y,v=Z1-Z,w=Y1-Y0;if(u>7&&u<w-7&&v>6&&v<Z1-Z0-9){const a=u-12,b=v-10,L=w-24,H=Z1-Z0-23;if(a>=0&&b>=0&&a<L&&b<H&&!((a<2||a>L-2)&&(b<2||b>H-2)))return ecr(e)(a,b);return [Q.roc,.8];}if(v>Z1-Z0-7&&u>9&&u<34&&v<Z1-Z0-3)return [Q.roc,1];return [Q.lin,3.2];}if(n[1]>.5&&Z>Z0+20&&Z<Z1-16&&X>X0+6&&X<X1-26&&mod(Z,4)<1.4)return [Q.lin,.6];return [Q.lin,lum*3.7-(n[1]>.5?.2:0)];},{grp:11,mou:true});
  // le clavier
  const k0=Y0+4,k1=Y1-4,a=96;M.solide([...boite(a,k0,F,a+34,k1,F+12),plan([.16,0,1],.16*a+F+12)],({X,Y,n,lum})=>{if(n[2]<.5)return [Q.lin,lum*3.7];const u=k1-Y,v=X-a,w=k1-k0;if(u<4||v<3||v>31||u>w-4)return [Q.lin,3.4];if(v<6)return u>8&&u<34&&mod(u,4)<2?[Q.rouge,3]:[Q.roc,.8];const l=floor((v-6)/5),b=mod(v-6,5),d=mod(u+l*2,6);if(l===4)return u>w*.24&&u<w*.66&&b>1?[Q.roc,2]:[Q.roc,.4];return b<1||d<1?[Q.roc,0]:[Q.roc,u>w-24&&u<w-23?0:1.7];},{grp:20});
},
 poser:(M)=>[cable(M,[[X1-6,Y1-24,F+2],[96,Y1-24,F+2]],{epais:2})],anime(mettre,t,C2){for(const c of C2){for(const [j] of c.bord)mettre(j,Q.noir,0);for(const [j,,e] of c.pixels)mettre(j,Q.lin,e?1:2);}},
 lampes:()=>[{p:[[130,A.MY-40,140]],f:3,r:90}]});
