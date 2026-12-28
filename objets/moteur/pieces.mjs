// Le serveur, quatre cadrages : l'armoire rouge, ses voyants et les lumières qui circulent.
export * from './commun.mjs';export {cable,bloc} from './trajet.mjs';import {rondin,rondinX,Q,hash,mod,mt,boite,fut,NT,coul,VOILE} from './commun.mjs';
const {floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
/** Une armoire. Façade vers +X. En unités à elle : profondeur 24, largeur 22, hauteur 52. led : carte pixel -> voyant, animée ensuite. */
export function armoire(M,[ox,oy,oz],k,{teinte='rouge',led=null,g=M.g++,id=0,grille=true}={}){const fin=k>1.4,loin=k<.5,R=Q[teinte],TYPE=[0,0,1,0,2,0,0,1,0,2,0,0];
  M.solide(boite(ox,oy,oz,ox+24*k,oy+22*k,oz+52*k),({X,Y,Z,n,lum,x,y})=>{const a=(Y-oy)/k,b=(Z-oz)/k,d=(X-ox)/k;
    if(n[2]>.5){if(fin&&d>5&&d<12&&a>4&&a<18)return [Q.noir,0];return [R,lum*4.3];}
    if(n[1]>.5){if(!loin&&d>3&&d<21&&b>5&&b<47&&mod(b,3)<(fin?.7:1))return [R,lum*3.4-1];return [R,lum*3.6];}
    if(a<1.6||a>20.4||b<2||b>50)return [R,lum*4.2-(b<2?1.4:0)];const i=floor((b-2)/4),r=b-2-i*4,u=a-1.6;
    if(loin){if(u>1.5&&u<17&&r>1){if(led&&hash(floor(u/2.4),i,id)>.5)led.set(y*M.W+x,[floor(hash(u|0,i,id)*3),hash(floor(u/2.4),i,id+3)]);}return [Q.acier,r<1.4?0:.8];}
    if(r<.55)return [Q.noir,0];const t=TYPE[i],voyant=(c,ph)=>{led?.set(y*M.W+x,[c,ph]);return [Q.noir,0];};
    if(t===0){if(u>1.2&&u<4&&r>1.5&&r<2.8){const j=floor((u-1.2)/1.4);if(mod(u-1.2,1.4)<1)return voyant(j,hash(i,j,id));}if(u>5&&u<18&&r>1&&r<3.4)return mod(u-5,3.2)<.5?[Q.noir,0]:[Q.acier,r>2.8?3:2];return [Q.acier,r>3.4?2:1.2];}
    if(t===1){if(u>1&&u<18&&r>1&&r<2.4&&mod(u-1,1.9)<1.3)return [Q.noir,0];if(u>1&&u<18&&r>=2.6&&r<3.4&&mod(u-1,1.9)<1)return voyant(hash(floor((u-1)/1.9),i,id)>.75?1:0,hash(floor((u-1)/1.9),i,id+5));return [Q.bal,2];}
    if(u>1&&u<18&&r>1&&r<3.4)return mod(floor(u*(fin?2:1))+floor(r*2),2)?[Q.acier,.4]:[Q.acier,2];return [Q.acier,1.4];},{grp:g});
  if(!loin)for(const [e,f] of [[1,1],[1,18],[19,18]])M.solide(boite(ox+e*k,oy+f*k,oz-2*k,ox+(e+3)*k,oy+(f+3)*k,oz),mt(Q.acier,2),{grp:g});return g;}
const TL=['vert','jaune','mer'];
/** Les voyants clignotent chacun à son rythme, sur une boucle entière. */
export const voyants=(c,led,T,M,t,z=1)=>{for(const [i,[col,ph]] of led){if(T[i]||M.r[i]===undefined||M.id[i]===-2)continue;const n=1+floor(ph*4),u=mod(t/NT*n+ph*7,1),on=u<.62||mod(floor(u*24),2)===0;c.d[i]=on?coul(Q[TL[col]],col===2?6:3-(ph>.8?1:0)):coul(Q[TL[col]],col===2?2:0);}};
/** Une lumière qui suit une polyligne de points 3D : rend les pixels du fil, avec leur distance. */
export const fil3=(M,L)=>{const R=[];let s=0,p=null;const vu=new Set();for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=max(1,Math.ceil(l*1.6));for(let q=0;q<n;q++){const v=a.map((c,e)=>c+(b[e]-c)*q/n),[x,y]=M.proj(...v),k=floor(y)*M.W+floor(x);if(!vu.has(k)){vu.add(k);R.push([floor(x),floor(y),s+l*q/n,v[2]]);}}s+=l;}R.l=s;return R;};
export const eclat=(s,l,t,n=3,dec=0)=>{let g=0;for(let q=0;q<n;q++){const p=mod(t/NT+q/n+dec,1)*(l+14)-7;g=max(g,1-abs(s-p)/5);}return g;};
/** Pose un câble (voir cable, dans trajet.mjs) : ton(o) rend le niveau de lumière, de 0 à 1, au point o. Les plans traversés teintent la même couleur. */
export const poserCable=(c,F,ton,{repos=1,ombre=0,r=Q.cable,vif=4,mi=3}={})=>{const V=(p,o,j)=>{const k=F.palier(o,j);return k?VOILE[k].get(p)??p:p;};for(const [j,o] of F.bord)c.d[j]=V(coul(Q.noir,0),o,j);for(const [j,o,e] of F.pixels){const g=ton(o);c.d[j]=V(coul(r,g>.55?vif:g>.15?mi:e?ombre:repos),o,j);}};
/** Un personnage dessiné à plat : des formes arrondies et effilées, éclairées de la droite et du haut. Chaque forme : [rampe, ton, points [x,y,rayon]...]. */
export function silhouette(M,[X,Y,Z],w,h,F,avance=2){const C=Array.from({length:h},()=>Array(w).fill(null));
  for(const [r,ton,pts,opt={}] of F)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const px=x+.5,py=y+.5;let m=null;if(pts.length===1){const [cx,cy,rx,ry=rx]=pts[0],u=(px-cx)/rx,v=(py-cy)/ry;if(u*u+v*v<=1)m=[u,v];}
      else for(let i=0;i<pts.length-1;i++){const [x0,y0,r0]=pts[i],[x1,y1,r1]=pts[i+1],dx=x1-x0,dy=y1-y0,t=max(0,min(1,((px-x0)*dx+(py-y0)*dy)/(dx*dx+dy*dy))),R=r0+(r1-r0)*t,u=(px-x0-dx*t)/R,v=(py-y0-dy*t)/R;if(u*u+v*v<=1&&(!m||u*u+v*v<m[0]**2+m[1]**2))m=[u,v];}
      if(!m||(opt.si&&!opt.si(px,py)))continue;const l=m[0]*.8-m[1]*.5;C[y][x]=[Q[r],opt.plat?ton:ton+(l>.42?1:l<-.4?-1:0)];}
  const [sx,sy]=M.proj(X,Y,Z);for(let j=-4;j<=4;j++)for(let i=-4;i<=16;i++){const x=round(sx-4+i-6),y=round(sy+j-2),k=y*M.W+x;if(((i-6)/10)**2+(j/4)**2<=1&&M.id[k]>=0&&abs(M.z[k]-Z)<1)M.v[k]-=1.3;} // l'ombre au sol
  M.g=max(M.g,700);M.debout(X,Y,Z,w,h,(i,j)=>C[j][i],avance);}
/** Pose un corps en pied dans une scène : (X,Y,Z) est le point du sol sous le bassin. La perspective est celle de la scène. */
export function poserGens(M,[X,Y,Z],r,{avance=2,ombre=true}={}){const [sx,sy]=M.proj(X,Y,Z);if(ombre)for(let j=-5;j<=5;j++)for(let i=-13;i<=13;i++){const x=round(sx+i),y=round(sy+j),k=y*M.W+x;if((i/13)**2+(j/5)**2<=1&&M.id[k]>=0&&abs(M.z[k]-Z)<1)M.v[k]-=1.3;}
  const b=r.h-1-r.ay;M.g=max(M.g,700);const appui=globalThis.CONTROLE&&r.pieds.map(q=>{const [x,y]=M.proj(X+q.p[0]*r.ech,Y+q.p[1]*r.ech,Z),k=floor(y)*M.W+floor(x);return M.id[k]===-1?-99:M.z[k]-Z;}),g=M.debout(X,Y,Z-b,r.w,r.h,(i,j)=>r.C[j][i],avance+b);
  noter(M,{genre:'corps',pos:[X,Y,Z],r,ombre,appui});return g;}
/** Pour les contrôles (mains-ombres.mjs) : qui est posé, où, dans quel état. Sans contrôle en cours, rien ne se passe. */
const noter=(M,o)=>{const K=globalThis.CONTROLE;if(!K)return;const {x0,y0,w,h}=K.debout.pop(),{r}=o;K.gens.push({M,x0,y0,w,h,...K.courant,...o,peau:r?.mains.map(m=>{const L=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const u=round(m.x)+i,v=round(m.y)+j,q=(y0+v)*M.W+x0+u;if(hypot(i,j)<2.9*r.ech+.6&&r.mat[v*r.w+u]===0&&M.id[q]===-2)L.push([q,coul(M.r[q],M.v[q])]);}return L;})});};
/** Déclare un objet que la scène dessine elle-même dans une main. qui : le rang de la personne ; main : 0 la gauche, 1 la droite ; etat ; pixels : les places qu'il occupe, avant les doigts ; long : vrai pour un câble, dont on ne juge pas la taille. */
export const tenir=(o)=>{globalThis.CONTROLE?.tenus.push(o);};
/** Déclare des volumes qui portent l'ombre d'une image, quand la scène calcule elle-même ses ombres. */
export const porterOmbre=(M,F)=>{for(const f of F)globalThis.CONTROLE?.volumes.push({M,F:f});};


/** Tout ce qui se construit ensuite est déplacé de (dx,dy,dz), dessin compris : decaler(M,0,0,0) remet à zéro. */
export const decaler=(M,dx,dy,dz)=>{delete M.solide;delete M.extrude;if(!dx&&!dy&&!dz)return;const loc=(m)=>(e)=>m({...e,X:e.X-dx,Y:e.Y-dy,Z:e.Z-dz}),so=M.solide,ex=M.extrude;
  M.solide=(F,m,o)=>so.call(M,F.map(([a,b,c,d])=>[a,b,c,d+a*dx+b*dy+c*dz]),loc(m),o);M.extrude=(p,z0,z1,m,o)=>ex.call(M,p.map(([x,y])=>[x+dx,y+dy]),z0+dz,z1+dz,loc(m),o);};
/** L'origine d'un bloc commun redessiné à l'échelle k, dont le coin du fond est (X0,Y0) et le bas à la hauteur BAS. */
export const origineK=([OX,OY],k,X0,Y0,BAS)=>[OX-(X0-Y0)*k,OY-((X0+Y0)/2-BAS)*k];
/** Un plateau de bois calme : une seule teinte, et quelques veines longues et rares. u suit le fil du bois. */
export const plateau=(u,v,o=0)=>{const n=floor(v/9),l=v-n*9,d=4+sin(u*.045+n*2)*1.8,q=mod(u+hash(n,1)*90,90);return [Q.noyer,(abs(l-d)<.45&&q<22+hash(n,2)*26?3:4)-(o?1.3:0)];};
/** Le premier décor d'un bloc posé sur du vide : le contour noir autour, rien au-delà. */
export const bordBloc=(M,T,VIDE)=>{const {W,H}=M,B=new Int16Array(W*H).fill(-1);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(T[i]&&M.id[i]!==-1){B[i]=0;continue;}if(M.id[i]!==-1)continue;B[i]=[x&&i-1,x<W-1&&i+1,y&&i-W,y<H-1&&i+W].some(j=>j&&M.id[j]!==-1)?0:VIDE;}return B;};

/** Une part d'anneau (en radians, de a0 à a1), à passer à M.extrude : une cuve ou une tour ouverte vers nous. */
export const secteur=(cx,cy,r0,r1,a0,a1,n=36)=>{const A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return [...A.map(a=>[cx+r1*cos(a),cy+r1*sin(a)]),...A.slice().reverse().map(a=>[cx+r0*cos(a),cy+r0*sin(a)])];};
/** Un tuyau fait de tronçons droits, en volume. flux reçoit pixel -> place le long du tuyau, d'un bout à l'autre : l'eau y court sans à-coup aux coudes. */
export const tuyau=(M,pts,r,rampe,flux,{grp=M.g++,ton=4.2,cle=0}={})=>{let s0=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],k=[0,1,2].find(e=>abs(a[e]-b[e])>.01),l=abs(b[k]-a[k]),sg=b[k]>a[k]?1:-1,d=s0,e0=i>1?r*.8:0,e1=i<pts.length-1?r*.8:0,lo=min(a[k],b[k])-(sg>0?e0:e1),hi=max(a[k],b[k])+(sg>0?e1:e0),F=k===0?rondinX(a[1],lo,hi,a[2],r,16):k===1?rondin(a[0],lo,hi,a[2],r,16):fut(a[0],a[1],r,r,lo,hi,16);
  M.solide(F,(e)=>{const q=[e.X,e.Y,e.Z],s=d+(q[k]-a[k])*sg;if(e.n[k]>.9&&k<2){const h=hypot(q[k?0:1]-a[k?0:1],e.Z-a[2]);return h>r-1.3?[Q[rampe],3]:[Q[rampe],1.4];}flux?.set(e.y*M.W+e.x,[s,cle,e.n[2]*.8+e.n[0]*.5-e.n[1]*.1]);return [Q[rampe],e.lum*ton];},{grp,mou:true});s0+=l;}return s0;};
/** Une personne vue de loin, 23 pixels : la technicienne de la salle, réutilisée partout à cette échelle. */
const EQ=['......hh.','...hhhhh.','..hhhhhh.','..phhhhh.','..pqphh..','..pppo...','...oo....','..jjjjj..','.jjjjjij.','.sjjjjis.','.swwwwws.','tsjjjjis.','ttpjjjis.','..jjjijp.','..bbbbb..','..bbbcb..','..bb.cb..','..bb.cb..','..bb.cb..','..bb.cb..','..bb.cb..','..kk.kk..','.kkk.kk..'];
// 0 debout, 1 inspire (un pixel plus haut le reste du temps, un plus bas ici), 2 cligne, 3 regarde de l'autre côté
const EQS=[EQ,['.........',...EQ.slice(0,13),...EQ.slice(14)],EQ.map((l,j)=>j===4?l.replace('q','p'):l),EQ.map((l,j)=>j<6?[...l.slice(1)].reverse().join('')+'.':l)];
export const VEILLE='000000000111111000000200000000011111100000000000',GUETTE='000000333333333333333000000000111111000000020000';
/** Donner vie aux personnes. gens : [{pose:(n)=>…, etats, suite}], suite : l'état à chaque image de la boucle, un chiffre par image.
 *  Chaque état est composé pour de vrai (contours, occlusion), puis on ne garde que les pixels qui changent. en(n) : ce qui dépend de l'état (un câble tenu en main). */
export function vivre(M,gens,VIDE,en=null){const CH=['z','id','grp','trait','r','v'],A=CH.map(k=>M[k].slice()),g=M.g,N=M.W*M.H,sorties=[];
  const compose=(k,n)=>{CH.forEach((c,e)=>M[c].set(A[e]));M.g=g;gens.forEach((p,i)=>{const e=i===k?n:0;if(globalThis.CONTROLE)CONTROLE.courant={qui:i,etat:e,suite:p.suite};p.pose(e);});if(globalThis.CONTROLE)CONTROLE.courant=null;const T=M.contours(),BORD=bordBloc(M,T,VIDE),D=new Int32Array(N);for(let i=0;i<N;i++)D[i]=BORD[i]>=0?BORD[i]:coul(M.r[i],M.v[i]);return {T,BORD,D};};
  const R=compose(0,0).D,E=gens.map((p,k)=>Array.from({length:p.etats},(_,n)=>{const {D}=compose(k,n),L=[];for(let i=0;i<N;i++)if(D[i]!==R[i])L.push([i,D[i]]);if(en&&k===0)sorties[n]=en(n);return L;}));
  const {T,BORD}=compose(0,0),etat=(k,t)=>+gens[k].suite[floor(mod(t,NT))];return {T,BORD,sorties,etat,anime:(c,t)=>E.forEach((L,k)=>{for(const [i,d] of L[etat(k,t)])c.d[i]=d;})};}
export const equipier=(M,[X,Y,Z],{casque=null,miroir=false,peau='peauB',cheveux=['roc',.6],etat=0}={})=>{const EQ=EQS[etat];const [sx,sy]=M.proj(X,Y,Z);for(let j=-2;j<=2;j++)for(let i=-6;i<=6;i++){const k=round(sy+j)*M.W+round(sx+i);if((i/6)**2+(j/2.4)**2<=1&&M.id[k]>=0&&abs(M.z[k]-Z)<1.5)M.v[k]-=1.2;}
  const CO={h:casque??cheveux,p:[peau,3],o:[peau,2],q:['noir',0],j:['jaune',2],i:['jaune',1],s:['roc',2],w:['blanc',4],t:['mer',6],b:['bal',1],c:['bal',0],k:['roc',1]};const appui=globalThis.CONTROLE&&[M.id[round(sy)*M.W+round(sx)]===-1?-99:M.z[round(sy)*M.W+round(sx)]-Z];M.g=max(M.g,700);const g=M.debout(X,Y,Z,9,EQ.length,(i,j)=>{const x=miroir?8-i:i;let k=EQ[j][x];if(casque&&(k==='h')&&j<1)return null;if(casque&&k==='h'&&j>3)k='o';const q=CO[k];return q?[Q[q[0]],q[1]]:null;},2);noter(M,{genre:'petit',pos:[X,Y,Z],ombre:true,appui});return g;};
