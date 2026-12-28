// Le câble d'Internet, quatre cadrages : palette, navire câblier, vagues et calques animés communs.
import {Monde,Toile,alea,hash,bruit,lisse,boite,fut,rondin,rondinX,poutre,plan,BAYER} from './iso.mjs';
export {Monde,Toile,alea,hash,bruit,lisse,boite,fut,rondin,rondinX,poutre,plan,BAYER};
const {abs,hypot,min,max,floor,round,sin,cos,PI}=Math;
export const NT=48;
const RAMPES={
  noir:[0x0d0a1c],vide:[0xffffff,0xe4e6ee],
  mer:[0x071338,0x0a2152,0x0e3673,0x155498,0x2279b8,0x49a7cf,0x8cd8e0,0xe6fbf4],
  sable:[0x5b3a3c,0x8d6048,0xc3925f,0xe9c383,0xfbe7b4],
  terre:[0x2a1a2c,0x432a38,0x653f42,0x8a5a4a],
  roc:[0x161433,0x252350,0x3a3a70,0x58598f],
  herbe:[0x123a38,0x1e5a3c,0x3d7f3c,0x74a63f,0xb4cf5a],
  blanc:[0x3b3f6b,0x6d74a0,0xa9b1cc,0xe0dfe2,0xfff8ea,0xffffff],
  rouge:[0x4a0f24,0x851a28,0xc42f2a,0xec5335,0xff8a5c],
  acier:[0x1a1a38,0x32355c,0x555b85,0x8790b0],
  jaune:[0x7a4a1c,0xc9821f,0xf6b631,0xffe07a],
  cable:[0x3a1220,0xe2572b,0xffb04a,0xfff0b0,0xffffff],
  bal:[0x0b1233,0x24366b,0x40578f,0x6d8bb8,0xa9c6d8],
  corail:[0x7a1f4a,0xd0466a,0xff8f8a],
  cuivre:[0x4a1a1c,0x8a3c22,0xc96a2e,0xf0a04c,0xffd98c],
  vert:[0x0f3b46,0x1d6b62,0x3fae7e,0xa6ecb0],
  peauA:[0x5a2436,0xa8586a,0xdc9484,0xf6caa4,0xffe2c0],
  peauB:[0x40202e,0x7c4242,0xb0705a,0xd79c72,0xefbd8c],
  peauC:[0x24121f,0x45242c,0x683a38,0x8f5846,0xb0745a],
  chatain:[0x34182a,0x5a2f2c,0x8a4d36,0xbb7444,0xe39c5c],
  fond:[0x06203a,0x0b3347,0x134b56,0x226663,0x44896f,0x86b67f],
  parquet:[0x4f3038,0x7d5048,0x9c6b55,0xb58564,0xcca37a,0xecc995],
  mur:[0x6f5a62,0x957b76,0xb39a8a,0xcbb49b,0xdecbae,0xf1e3c5],
  sauge:[0x1f3440,0x33504f,0x4a6c5f,0x6a8b72,0x91ab88],
  ardoise:[0x2e2f52,0x434769,0x596083,0x737b9b,0x989fb4],
  noyer:[0x34202c,0x54333a,0x784c44,0x9a6a52,0xbb8d68],
  lin:[0x85767a,0xb0a094,0xd2c4af,0xece1cc,0xfff8ea],
  brique:[0x4f2a38,0x7f4347,0xa66355,0xc48a70],
  pull:[0x561a40,0x8c2c55,0xb84266,0xd05a72],
  ecran:[0x1c2446,0x49709c,0xa9dcea,0xffffff],
  caillou:[0x271a33,0x2f2240,0x3b2d4a,0x524260],
  couche:[0x2e1c2d,0x382333,0x432a38,0x4f323b,0x5b3b40],
  vase:[0x12324c,0x2f5562,0x6b7f73,0xa89f7b,0xcfba89,0xeedcae],
  mousse:[0x0c2a42,0x204f5a,0x43705f,0x6f8a6b,0x93a577,0xbcc994],
  pre:[0x24443c,0x3a6146,0x5b8350,0x86a262,0xb9c582],
  mare:[0x1b3a4a,0x2a5766,0x3f7780,0x6fa3a0,0xb9d9cb],
  plastique:[0x8d8a8e,0xaeaaab,0xcfcbc8,0xe6e3dd],
  soleil:[0x5b8350,0x9bb36c,0xc6cf8c],
  nuit:[0x2a1f4a,0x46357a,0x6a55a8,0x9a86d4,0xcfc2f2],
};
const NOMS=Object.keys(RAMPES),DEB=[];export const P=[];NOMS.forEach(n=>{DEB.push(P.length);P.push(...RAMPES[n]);});
export const Q=Object.fromEntries(NOMS.map((n,i)=>[n,i]));const nb=NOMS.map(n=>RAMPES[n].length);
export const coul=(r,v)=>DEB[r]+max(0,min(nb[r]-1,round(v)));
export const VIDE=DEB[Q.vide],OMBRE=VIDE+1;
// Ce qu'on voit à travers l'eau : VOILE[k] donne, pour une couleur, la même vue sous un voile bleu de plus en plus épais (1 à 3). Une teinte déjà présente à peu près est réutilisée. Tout s'ajoute à la fin de P, donc aucun autre indice ne change.
export const VOILE=[new Map(),new Map(),new Map(),new Map()];{const rvb=(h)=>[h>>16,h>>8&255,h&255],eau=[0x2c,0x84,0xc0];
  for(const [k,q] of [[1,.3],[2,.56],[3,.8]])for(const n of ['vase','mousse','fond','roc','corail','jaune','cable','noir','blanc'])for(let v=0;v<nb[Q[n]];v++){const c=rvb(RAMPES[n][v]).map((a,i)=>Math.round(a*(1-q)+eau[i]*q));let m=-1,d=12;P.forEach((h,i)=>{if(i===VIDE||i===OMBRE)return;const e=Math.hypot(...rvb(h).map((a,j)=>a-c[j]));if(e<d){d=e;m=i;}});if(m<0){m=P.length;P.push(c[0]<<16|c[1]<<8|c[2]);}VOILE[k].set(DEB[Q[n]]+v,m);}
  if(P.length>254)throw new Error('palette pleine : '+P.length);}
export const mt=(r,k=4.4,b=0)=>({lum})=>[r,lum*k+b];
export const mod=(a,n)=>((a%n)+n)%n;

// --- le navire, en coordonnées à lui : X=0 au milieu, Y=0 à la poupe et 80 à la proue, Z=0 à la flottaison. k : l'échelle.
export const NAVIRE=new Set();for(let i=30;i<100;i++)NAVIRE.add(i);NAVIRE.add(990);NAVIRE.add(991);
export function navire(M,[ox,oy,oz],k=1){const fin=k>1.4,loin=k<.7,U=(q)=>[ox+q[0]*k,oy+q[1]*k,oz+q[2]*k];
  const loc=(mat)=>(e)=>mat({...e,X:(e.X-ox)/k,Y:(e.Y-oy)/k,Z:(e.Z-oz)/k});
  const S=(F,mat,o)=>M.solide(F.map(([a,b,c,d])=>[a,b,c,d*k+a*ox+b*oy+c*oz]),loc(mat),o),X_=(poly,z0,z1,mat,o)=>M.extrude(poly.map(([a,b])=>[ox+a*k,oy+b*k]),oz+z0*k,oz+z1*k,loc(mat),o);
  const w=8.5,L=80,coque=(l=w,pr=L)=>[[-l,0],[-l,pr-22],[-l*.72,pr-10],[-l*.3,pr-2.5],[0,pr],[l*.3,pr-2.5],[l*.72,pr-10],[l,pr-22],[l,0]];
  X_(coque(),-1,10,({X,Y,Z,n,lum,o})=>{if(n[2]>.5){if(fin&&Y<56&&mod(X,2.2)<.5)return [Q.acier,o?.6:1.7];return [Q.acier,o?1:2.4];}if(Z<1.8)return [Q.rouge,0];if(Z>8&&Z<9.2)return [Q.blanc,lum*4.6];
    if(!loin&&Z>4.2&&Z<6.2&&Y>40&&Y<56){const u=mod(Y,4);if(fin){const d=hypot(u-1.4,Z-5.2);return d<.75?[Q.mer,6]:d<1.25?[Q.noir,0]:[Q.rouge,lum*3.7+.2];}if(u<2&&Z>4.4&&Z<6)return [Q.noir,0];}
    if(fin&&(mod(Y,13)<.45||abs(Z-3.4)<.25))return [Q.rouge,lum*3.7-.8];return [Q.rouge,lum*3.7+.2];},{grp:30});
  X_([[-w,46],...coque(w+.4,L+2).slice(1,-1),[w,46]],10,14.5,({n,lum,o,Z})=>n[2]>.5?[Q.acier,o?1:2.6]:[Q.rouge,lum*3.9+(Z>13.4?.9:.2)],{grp:30});
  const chateau=(a,b,l,z0,z1,g,vitre)=>S(boite(-l,a,z0,l,b,z1),({X,Y,Z,n,lum})=>{const z=Z-z0;if(n[2]>.5)return [Q.blanc,lum*4.2];const u=n[0]>.5?Y:X+.5;
    if(vitre)return z>1.6&&z<z1-z0-1.4?[mod(u,4)<.9?Q.blanc:Q.mer,mod(u,4)<.9?2:n[0]>.5?(fin&&mod(u,4)-1<z*.4-.4?7:6):4]:[Q.blanc,lum*4.8];
    if(loin)return [Q.blanc,lum*4.8-(z>2&&z<4.4?1.6:0)];
    if(fin&&n[0]>.5&&u>a+1.6&&u<a+4.6&&z<5.6&&z0<11){const e=u>a+2&&u<a+4.2&&z<5.2;return e?[Q.rouge,z>3.2&&z<4.4&&u<a+3.6&&u>a+2.6?4:2]:[Q.blanc,2];}
    if(z>1.8&&z<4.4&&mod(floor(u),4)<2&&!(fin&&n[0]>.5&&u<a+5.4&&z0<11))return fin&&z>3.4?[Q.mer,5]:[Q.acier,.8];return [Q.blanc,lum*4.8-(fin&&z<.5?1:0)];},{grp:g});
  chateau(34,58,7.6,10,17,31);chateau(36,56,7,17,23,32);chateau(42,56,8.2,23,29,33,true);
  S(boite(-3.4,35,23,3.4,40.5,33),({Z,n,lum})=>Z>30?[Q.acier,n[2]>.5?0:lum*1.6]:fin&&Z>26&&Z<27.6?[Q.blanc,lum*4.8]:[Q.rouge,lum*4.2],{grp:34});
  S(fut(0,49,.9,.7,29,41,6),mt(Q.blanc,4.6),{grp:35});S(boite(-4,48.3,35,4,49.7,36.2),mt(Q.blanc,4.6),{grp:35});
  for(const y of [30,16])S(fut(0,y,6.2,6.2,10,12.4,fin?24:14),({X,Y,n,lum,x})=>{const d=hypot(X,Y-y);return n[2]<.5?[Q.acier,lum*3.6]:d>5?[Q.acier,3]:d<1.4?[Q.acier,0]:[Q.cable,floor(d*(fin?1.7:1.15))%2?1:fin?(mod(floor(d*1.7/2),2)?2:0):2];},{grp:40+(y===16?1:0)});
  for(const c of [-1,1])S(boite(c*6.4-1.2,-1.9,10,c*6.4+1.2,.5,21.6),mt(Q.jaune,3.8,.2),{grp:46});
  S(boite(-7.6,-2,21.6,7.6,.6,24),({X,n,lum})=>fin&&n[1]<.5&&n[2]<.5&&mod(floor(X),4)<2?[Q.noir,0]:[Q.jaune,lum*3.8+.2],{grp:46});
  S(rondinX(-1,-1.2,1.2,11,4,fin?18:12),({Y,Z,n})=>n[0]>.5?(hypot(Y+1,Z-11)<1.4?[Q.acier,3]:fin&&hypot(Y+1,Z-11)>3.1?[Q.jaune,1]:[Q.jaune,2.6]):[Q.acier,1.4],{grp:47});
  if(fin){ // ce que seule une vue proche permet de montrer
    S(boite(7.4,42,18,10.4,52,19.4),({n,lum})=>[Q.blanc,lum*4.8],{grp:50});
    S([[1,0,0,10.2],[-1,0,0,-7.6],[0,1,0,51.6],[0,-1,0,-42.4],[0,0,1,22],[0,0,-1,-19.2],plan([0,.7,-.7],20.6),plan([0,-.7,-.7],-43.7)],({n,lum,Z})=>n[2]>.5?[Q.jaune,2.6]:[Q.rouge,lum*4+(Z>21?1:0)],{grp:51}); // canot
    S(boite(-3,60,10,3,66,16),mt(Q.acier,4),{grp:52});S(fut(0,63,1,1,16,19,8),mt(Q.jaune,4),{grp:53}); // guindeau
    S(boite(-6.6,23,10,-3.8,27,12.6),mt(Q.jaune,3.8),{grp:54});}
  return {U,k,fin,loin};}
/** Après rendre() : câble, rambardes, équipage. fuite : où le câble quitte l'écran ou touche l'eau. */
/** large : le câble fait deux pixels d'épaisseur au lieu d'un, pour rejoindre celui qui est sous l'eau. */
export function greer(M,{U,k,fin,loin},eau,large=false){const g=990;if(!loin){const F=(a,b,r,v,h=1)=>M.fil(U(a),U(b),r,v,g,h);
    const C2=(a,b,h)=>{for(const [x,y] of large?[[0,0],[.5,-.5],[.5,.5]]:[[0,0]])M.fil([a[0]+x,a[1]+y,a[2]],[b[0]+x,b[1]+y,b[2]],Q.cable,1,g,h);};
    const mains=(L,h=3)=>{for(let i=0;i<L.length-1;i++){const [a,b]=[L[i],L[i+1]],n=max(1,round(hypot(b[0]-a[0],b[1]-a[1])/4));F([...a.slice(0,2),a[2]+h],[...b.slice(0,2),b[2]+h],Q.blanc,3.4);F([...a.slice(0,2),a[2]+h*.5],[...b.slice(0,2),b[2]+h*.5],Q.blanc,1.6);for(let j=0;j<=n;j++){const p=a.map((v,e)=>v+(b[e]-v)*j/n);F(p,[p[0],p[1],p[2]+h],Q.blanc,2.6);}}};
    if(fin){mains([[8.2,2,10],[8.2,33,10]]);mains([[6.6,56,23],[6.6,42,23]],2.4);
      
      const bon=['.jj.','jjjj','.pp.','orro','orro','.rr.','.bb.','.bb.','.b.b'],C={j:[Q.jaune,2],p:[Q.sable,3],o:[Q.cable,1],r:[Q.cable,2],b:[Q.acier,.6]};
      for(const [a,b] of [[6.6,7]]){const p=U([a,b,10]);const gr=M.debout(p[0],p[1],p[2],4,9,(i,j)=>C[bon[j][i]]||null,4);for(let i=0;i<M.grp.length;i++)if(M.grp[i]===gr)M.grp[i]=991;}}
    C2(U([0,10,13]),U([0,-1,15.6]),2);C2(U([0,-1,15.6]),U([0,-5,12]),3);if(eau){const a=U([0,-5,12]);C2(a,eau,3);if(fin)M.fil([a[0]+1,a[1],a[2]],[eau[0]+1,eau[1],eau[2]],Q.cable,2,g,3);}
    if(fin){M.fil(U([.6,10,13]),U([.6,-1,15.6]),Q.cable,2,g,3);}}}

// --- la houle : des crêtes qui naissent, avancent et meurent. Chacune vit sa boucle, décalée des autres.
/** zone(X,Y) dit où une crête peut vivre. vers : direction de la marche. Rend une carte pixel -> niveau de mer. */
export function houle(M,z,t,{n=60,graine=5,x0,x1,y0,y1,course=20,zone=()=>true,fort=1}){const q=alea(graine),R=new Map();
  for(let i=0;i<n;i++){const X=x0+q()*(x1-x0),Y=y0+q()*(y1-y0),ph=q(),grande=q()<.42,Lm=grande?7+q()*7:2+q()*3,u=(t/NT+ph)%1,a=sin(PI*u)**.7,l=Lm*a,y=Y-course*(u-.5);if(l<1)continue;
    const [cx,cy]=M.proj(X,y,z);
    for(let s=-round(l);s<=round(l);s++){const c=round((s/Lm)**2*(grande?2.4:.8)),px=round(cx)+s*1+c,py=round(cy)+floor((round(cx)+s-round(cx))/2)-(c>>1),pose=(a,b,v)=>{const [wx,wy]=M.sol(a+.5,b+.25,z);if(zone(wx,wy)){const k=b*M.W+a;if(a>=0&&b>=0&&a<M.W&&b<M.H&&(R.get(k)===undefined||v>3.6))R.set(k,v);}};
      const bout=abs(s)>l-1.5;pose(px,py,bout||a<.5?5:grande&&abs(s)<l*.35&&a>.85&&fort>0?6:5);if(!bout&&grande){pose(px-1,py+1,3);if(abs(s)<l*.6)pose(px+1,py-1,5);}}}
  return R;}

// --- un calque mobile : des pixels posés devant ou derrière le décor, avec leur propre contour
export class Calque{constructor(M){this.M=M;this.m=new Map();}
  px(x,y,z,r,v){x=floor(x);y=floor(y);const {W,H}=this.M;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(z<this.M.z[i]-.01)return;const a=this.m.get(i);if(!a||z>=a[2])this.m.set(i,[r,v,z]);}
  poser(c,contour=true){const {W,H}=this.M;if(contour)for(const [i,[, ,z]] of this.m){const x=i%W,y=i/W|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,j=Y*W+X;if(X<0||Y<0||X>=W||Y>=H||this.m.has(j)||z<this.M.z[j])continue;c.d[j]=coul(Q.noir,0);}}
    for(const [i,[r,v]] of this.m)c.d[i]=coul(r,v);}}
/** Un palmier dans le vent : le tronc plie un peu, chaque palme a son retard, seules les pointes bougent vraiment. L'ampleur suit la taille. */
export function palmier(K,X,Y,z,h,pen,t,e=1){const M=K.M,tau=2*PI*t/NT,vent=(sin(tau+X*.2)+.4*sin(2*tau+Y))*min(1,h/24),av=z+30;for(let k=0;k<h;k++){const u=k/h,dx=pen*u*u+vent*.7*u*u,[sx,sy]=M.proj(X,Y,z+k);K.px(sx+dx,sy,av+k,Q.terre,k%3?3:1.6);K.px(sx+dx-1,sy,av+k,Q.terre,k%3?1.6:.8);}
  const [cx,cy]=M.proj(X,Y,z+h),ox=cx+pen+vent*.7;[[-1,.55,11,1.2],[-.86,-.1,11,2],[-.45,-.75,8,2.6],[.3,-.85,8,3.4],[.9,-.3,11,4],[1,.45,11,3],[.35,.75,7,1.4],[-.4,.8,7,.8]].forEach(([vx,vy,l0,v],n)=>{const l=l0*e,b=sin(tau*2-n*.8)*.9*min(1,h/24)+vent*.9;for(let i=0;i<l;i++){const u=i/l,x=ox+vx*i+b*u*u*1.3,y=cy+vy*i*.7+u*u*6*e-b*vx*u*u*.9;for(let j=0;j<(u<.25?1:u<.8?3:2);j++)if(j<2||i%2)K.px(x,floor(y)+j,av+h+n*.01,Q.herbe,v-j*.9);}});}
export const sprite=(D,C)=>(i,j)=>{const c=D[j]?.[i];return c&&c!=='.'?C[c]:null;};

// --- le petit navire, d'après le grand (sujet.mjs, version 5) : mêmes pièces, moins nombreuses. Mêmes repères que navire() : 0 à la poupe, 80 à la proue.
export function navire2(M,[ox,oy,oz],k=1){const loin=k<.7,U=(q)=>[ox+q[0]*k,oy+q[1]*k,oz+q[2]*k],loc=(mat)=>(e)=>mat({...e,X:(e.X-ox)/k,Y:(e.Y-oy)/k,Z:(e.Z-oz)/k});
  const S=(F,mat,o)=>M.solide(F.map(([a,b,c,d])=>[a,b,c,d*k+a*ox+b*oy+c*oz]),loc(mat),o),X_=(poly,z0,z1,mat,o)=>M.extrude(poly.map(([a,b])=>[ox+a*k,oy+b*k]),oz+z0*k,oz+z1*k,loc(mat),o);
  const w=8.5,A1=45,AR=22,CREUX=5,HAR=11,TM=15.4,HAUT=12.4,g30={grp:30};
  const coque=({Y,Z,n,lum,o})=>{if(n[2]>.5)return [Q.acier,o?1:2.4];if(Z<1.4)return [Q.rouge,0];if(!loin&&n[0]>.9&&(Y>50&&Y<66&&mod(Y,4)<1.8||Y>3&&Y<15&&mod(Y,4)<1.8)&&Z>6.6&&Z<8.4)return [Q.mer,1];return [Q.rouge,lum*3.7+.3];};
  const nez=(l,pr)=>[[l,60],[l*.86,67],[l*.56,73],[l*.24,pr-2],[0,pr]],tour=(l,pr,y0)=>[[-l,y0],...nez(l,pr).map(([a,b])=>[-a,b]),...nez(l,pr).slice(0,-1).reverse(),[l,y0]];
  X_(tour(w,80,A1),-1,HAUT,coque,g30);S(boite(-w,0,-1,w,A1,CREUX),coque,g30);S(boite(-w,0,CREUX-1,w,AR,HAR),coque,g30);
  X_([...tour(w,80,58),...tour(w-1.3,77.6,58).reverse()],HAUT,HAUT+1.8,({n,lum})=>[Q.rouge,n[2]>.5?3.7:lum*3.7+.3],g30);
  for(const [a,b] of [[-w,-w+1.2],[w-1.2,w]])for(const [y,s,h] of [[AR,1,HAR],[A1,-1,HAUT]])S([[1,0,0,b],[-1,0,0,-a],[0,s,0,s*y+4.4],[0,-s,0,-s*y],[0,0,-1,-CREUX],plan([0,s*(h-CREUX),4.4],(h-CREUX)*s*y+4.4*h)],({n,lum})=>[Q.rouge,n[2]>.3&&n[0]<.5?3.7:lum*3.7+.3],g30);
  // la grande roue, au fond du creux
  const RY=33,RR=7.9,rond=(r,n=26)=>Array.from({length:n+1},(_,i)=>[r*cos(i/n*2*PI),RY+r*sin(i/n*2*PI)]);
  X_([...rond(RR),...rond(RR-1.2).reverse()],CREUX+.4,CREUX+9.4,({n,lum})=>[Q.jaune,n[2]>.5?3:lum*3.4],{grp:44});
  S(fut(0,RY,RR-1.2,RR-1.2,CREUX,CREUX+7.8,22),({X,Y})=>{const d=hypot(X,Y-RY);return d<2.2?[Q.jaune,2.8]:[Q.cable,floor(d*.9)%2?2:1];},{grp:40});
  // la maison blanche et sa petite passerelle ronde
  S(boite(-w+.6,4.4,HAR,w-.6,AR-.6,TM),({X,Y,Z,n,lum})=>n[2]>.5?[Q.blanc,3.2]:Z>TM-1.1?[Q.rouge,lum*3.8]:!loin&&Z>HAR+1.2&&Z<HAR+2.8&&mod(n[0]>.5?Y:X+.5,4)<1.6?[Q.mer,1]:[Q.blanc,lum*4.8],{grp:52});
  S(fut(-4.6,8.6,3,2.5,TM,TM+4.4,14),({Z,n,lum})=>n[2]<.6&&Z>TM+1.6&&Z<TM+3.2?[Q.mer,1]:[Q.blanc,lum*4.8],{grp:53});
  // l'arche, la roue de poupe et le portique penché
  if(!loin)for(let q=0,N=6,VY=22,VZ=TM+.6,VR=5.4;q<N;q++){const a=q/N*PI,b=(q+1)/N*PI,m=(a+b)/2,c=cos(m),s=sin(m),d=VR*cos((b-a)/2);S([[1,0,0,1.6],[-1,0,0,.8],[0,c,s,c*VY+s*VZ+d],[0,-c,-s,-(c*VY+s*VZ)-d+2],[0,sin(a),-cos(a),sin(a)*VY-cos(a)*VZ],[0,-sin(b),cos(b),-sin(b)*VY+cos(b)*VZ]],({lum})=>[Q.jaune,lum*3.7],{grp:46});}
  S(rondinX(-2.2,-1.6,2.4,7,5.2,18),({Y,Z,n,lum})=>n[0]>.5?[Q.jaune,hypot(Y+2.2,Z-7)>4?1:2.7]:[Q.jaune,lum*3],{grp:61});
  const AX=[0,-5.6,10.6];for(const x of [-6.9,6.9])S(poutre([x,2.6,HAR],AX,0,hypot(...AX),loin?1.2:1),mt(Q.jaune,3.8,.2),{grp:60});
  S(boite(-8,-4.6,HAR+10,8,-2.2,HAR+12.2),mt(Q.jaune,3.8,.2),{grp:60});
  // les lampes, présentes aussi le jour : projecteur sous le portique, feu de côté, feu de mât
  if(!loin){S(boite(-1.2,-2.2,HAR+8.2,1.8,-1,HAR+10),({n})=>n[1]>.5?[Q.blanc,4]:[Q.acier,1.6],{grp:91});S(boite(7,55.4,HAUT+11,8.4,57,HAUT+12.2),({lum})=>[Q.rouge,1+lum*2],{grp:92});S(boite(-8.4,55.4,HAUT+11,-7,57,HAUT+12.2),({lum})=>[Q.vert,1+lum*2],{grp:93});} // bâbord rouge, tribord vert
  // le château en gradins, la passerelle, un mât fin
  const vit=(z0,z1)=>({X,Y,Z,n,lum})=>!loin&&n[2]<.5&&Z>z0&&Z<z1&&mod(n[0]>.6?Y:X+.5,4)<1.6?[Q.mer,1]:[Q.blanc,lum*4.8],oct=(x,a,b,c)=>[[-x,a],[-x,b-c],[-x+c,b],[x-c,b],[x,b-c],[x,a]];
  X_(oct(7.7,50,69,5),HAUT,HAUT+3.4,vit(HAUT+1,HAUT+2.6),{grp:70});X_(oct(7.1,50,65.4,4.6),HAUT+3.4,HAUT+6,({n,lum})=>[Q.blanc,n[2]>.5?lum*4.8:lum*4.4],{grp:71});
  X_(oct(8.7,50,61.6,4),HAUT+6,HAUT+11,({X,Y,Z,n,lum})=>{const z=Z-HAUT-6,u=n[0]>.9?Y:X+.5;return n[2]<.5&&z>1.4&&z<3.8?!loin&&mod(u,4)<.9?[Q.blanc,1.6]:[Q.mer,n[0]>.9?2:1]:[Q.blanc,n[2]>.5?4.4:lum*4.8];},{grp:72});
  S(boite(-.6,52.6,HAUT+11,.6,53.8,HAUT+19.4),mt(Q.blanc,4.2),{grp:74});if(!loin)S(boite(-2.8,52.6,HAUT+16,2.8,53.8,HAUT+17),mt(Q.blanc,4.2),{grp:74});
  return {U,k,loin};}
/** Après rendre() : le câble, de la grande roue à l'arche, sur le toit, puis de la roue de poupe à l'eau. */
export function greer2(M,{U,loin},eau){if(loin)return;const T=15.4,L=[[1.6,31,13.2],[.9,28.4,14.4],[.6,27,17.2],[.5,24.6,20.6],[.5,22,21.8],[.5,19.4,20.8],[.5,17,17.4],[.5,14.6,16.4],[.5,4,16],[.5,-1.6,12.9],[.5,-5.6,11.2],[.5,-7.6,7.4]].map(U);if(eau)L.push(eau);for(let i=1;i<L.length;i++)M.fil(L[i-1],L[i],Q.cable,1,990,3);return L;}
// --- la terre coupée d'un paysage : p, la profondeur ; u, la place le long de la coupe
export const COUCHES_T=[[4,1],[9,2],[12,3],[19,1],[26,2],[29,3],[36,1],[41,2],[43,3],[99,1]];
export const roche=(p,u,Z,x,y,herbe)=>{if(herbe){if(p<3.4)return [Q.terre,p<1?2.6:1.8];}else{if(p<1.4)return [Q.sable,3];if(p<3)return [Q.sable,1.6];}
  if(hash(floor(u/7),floor(Z/4),9)>.9&&p>6&&Z>2&&mod(u,7)>1.5&&mod(u,7)<5.5&&mod(Z,4)>.8)return [Q.caillou,mod(Z,4)>3?3:1.6];
  const h=Z+(bruit(u/22,2)-.5)*5+(((BAYER[y&3][x&3]+.5)/16)-.5)*1.4;return [Q.couche,(COUCHES_T.find(q=>h<q[0])||COUCHES_T.at(-1))[1]];};
