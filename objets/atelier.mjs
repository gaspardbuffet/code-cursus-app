// L'atelier : une scène se bâtit en volumes, état par état. Il en sort le jour, la nuit et le mouvement.
// Deux gabarits : le pavé (160 × 320 × 120) pour les écrans larges, le cube (160 × 160 × 120, BLOC=cube) pour le mobile. Chacun a sa composition.
import * as C from './moteur/pieces.mjs';import {Monde,pignonX,pignonY} from './moteur/iso.mjs';export {pignonX,pignonY};import {GENS,enPied,geste,lire} from './moteur/humains.mjs';
export * from './moteur/pieces.mjs';export {GENS,enPied,geste,lire};
const {Q,P,coul,mod,VIDE,BAYER,boite,hash,Toile}=C,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export const PAVE=process.env.BLOC!=='cube',choix=(p,c)=>PAVE?p:c,W=choix(496,336),H=choix(372,294),LX=160,LY=choix(320,160),MX=LX/2,MY=LY/2;
export const FORMAT={LARG:W,HAUT:H},ORIGINE=[W/2+(LY-LX)/2,choix(365,286)-(LX+LY)/2];
const LU=[.74,-.36,.57];
// La nuit, par niveaux : 1 pénombre, 5 lune, 2 à 4 lampe chaude, 8 à 10 lumière blanche.
const TEINTE={1:[.32,.36,.52,8,10,28],2:[.58,.48,.5,10,6,16],3:[.93,.76,.6,8,3,2],4:[1.08,.93,.7,8,4,0],5:[.5,.6,.75,12,18,34],8:[.46,.52,.62,8,10,20],9:[.79,.82,.85,6,8,12],10:[1,.99,.95,5,5,3]};
/** Un monde dont la matière peut éclairer : elle rend [rampe, niveau, couleur de nuit]. */
export class Bloc extends Monde{
  constructor(k=1,[cx,cy]=ORIGINE,w=W,h=H){super(w,h,cx,cy,k);this.feu=new Map();}
  solide(F,mat,o={}){const f=typeof mat==='function'?mat:()=>mat;return super.solide(F,(e)=>{const r=f(e),i=e.y*this.W+e.x;if(r[2])this.feu.set(i,r[2]);else this.feu.delete(i);return r;},o);}
  extrude(p,a,b,mat,o={}){const f=typeof mat==='function'?mat:()=>mat;return super.extrude(p,a,b,(e)=>{const r=f(e),i=e.y*this.W+e.x;if(r[2])this.feu.set(i,r[2]);else this.feu.delete(i);return r;},o);}
}
/** etats : le nombre d'états bâtis. suite : l'état à chaque temps de la boucle ; debut : le temps qui sert d'image fixe. batir(M,e) pose les volumes, poser(M,e) ce qui se dessine ensuite et rend de quoi animer.
 *  anime(mettre,t,suite de poser,M) : les lumières qui courent. lampes(e) : [{p:[[x,y,z]…], f, r, blanc}]. lune : la scène est dehors. */
export function atelier({etats=1,suite=null,debut=0,nt=null,ms=120,batir,poser=null,anime=null,lampes=()=>[{p:[[MX+60,MY-30,190]],f:3.6,r:130}],lune=false,k=1,origine=ORIGINE,w=W,h=H}){
  suite=suite??Array.from({length:nt??1},()=>0);suite=[...suite.slice(debut),...suite.slice(0,debut)];const NT=suite.length,FAITS=[],PN=[0x07060f,0x0d0d0e,0x0d0d0e],NOM=new Map();
  const alloue=(c)=>{let i=NOM.get(c);if(i===undefined){i=PN.length;if(i>254)throw new Error('palette de nuit pleine');PN.push(c);NOM.set(c,i);}return i;};
  const teinte=(p,cl)=>{if(p<1)return 0;const q=P[p],e=TEINTE[cl],v=[q>>16,q>>8&255,q&255].map((a,i)=>min(255,round((a*e[i]+e[3+i])/9)*9));return alloue(v[0]<<16|v[1]<<8|v[2]);};
  const etat=(e)=>{if(FAITS[e])return FAITS[e];const N=w*h,M=new Bloc(k,origine,w,h);batir(M,e);M.z.fill(-1e3);M.rendre();const omb=M.omb,V0=M.v.slice(),R0=M.r.slice();
    // la même matière, sans soleil ni ombre
    const F0=new Map(M.feu);for(let i=0;i<N;i++){const s=M.S[M.id[i]];if(!s)continue;const x=i%w,y=i/w|0,n=[M.N[3*i],M.N[3*i+1],M.N[3*i+2]],z=M.z[i],lum=.27+.25*max(0,n[2])+.72*max(0,n[0]*LU[0]+n[1]*LU[1]+n[2]*LU[2]),r=s.mat({X:M.pt[2*i]+z,Y:M.pt[2*i+1]+z,Z:z,n,f:M.face[i],lum,o:0,x,y,s});M.r[i]=r[0];M.v[i]=r[1];}
    M.feu=F0;M.omb=new Uint8Array(N);M.aretes();const VN=M.v,RN=M.r;M.omb=omb;M.v=V0;M.r=R0;const Z0=M.z.slice(),suitePoser=poser?.(M,e);
    const T=M.contours(),B=C.bordBloc(M,T,VIDE),L=lampes(e),murs=M.S.filter(s=>s.F&&!s.sansOmbre&&!s.sol).map(s=>s.F),K=new Uint8Array(N);globalThis.CONTROLE?.nuits.push({M,corps:M.S.filter(s=>s.invisible).map(s=>s.F),lampes:L});
    const cache=(A,d)=>{for(const F of murs){let a=.004,b=.985,ok=true;for(const p of F){const c=p[0]*d[0]+p[1]*d[1]+p[2]*d[2],q=p[3]-p[0]*A[0]-p[1]*A[1]-p[2]*A[2];if(c>1e-6){const t=q/c;if(t<b)b=t;}else if(c<-1e-6){const t=q/c;if(t>a)a=t;}else if(q<0){ok=false;break;}if(a>=b){ok=false;break;}}if(ok)return true;}return false;};
    for(let i=0;i<N;i++){if(M.id[i]===-1)continue;const x=i%w,y=i/w|0,Z=M.z[i],X=M.pt[2*i]+Z,Y=M.pt[2*i+1]+Z,s=M.id[i]===-2,n=s?[0,0,1]:[M.N[3*i],M.N[3*i+1],M.N[3*i+2]];let ec=0,bl=0;
      for(const l of L)for(const p of l.p){const A=[X+n[0]*.5,Y+n[1]*.5,Z+n[2]*.5],d=[p[0]-A[0],p[1]-A[1],p[2]-A[2]],D=hypot(...d);if(D>l.r*2.6)continue;const q=s?.75:(d[0]*n[0]+d[1]*n[1]+d[2]*n[2])/(D||1);if(q<=.02)continue;let g=(.25+.75*q)*l.f/l.p.length/(1+(D/l.r)**2)**1.5;if(!s&&cache(A,d))g*=.12;ec+=g;if(l.blanc)bl+=g;}
      const j=ec+((BAYER[y&3][x&3]+.5)/16-.5)*.1,b=bl>ec/2,cl=lune&&(s||!M.omb[i]&&n[0]*LU[0]+n[1]*LU[1]+n[2]*LU[2]>.3)?5:1;K[i]=j>.9?(b?10:4):j>.5?(b?9:3):j>.22?(b?8:2):cl;}
    const J=new Uint8Array(N),U=new Uint8Array(N);for(let i=0;i<N;i++){if(B[i]>=0){J[i]=B[i];U[i]=B[i]===0?0:1;continue;}J[i]=coul(M.r[i],M.v[i]);const f=M.id[i]!==-2?M.feu.get(i):M.feuPose?.get(i);U[i]=f?alloue(f):teinte(M.id[i]===-2?J[i]:coul(RN[i],VN[i]),K[i]);}
    return FAITS[e]={M,J,U,K,suitePoser,Z0};};
  const image=(t,nuit)=>{t=mod(floor(t),NT);const E=etat(suite[t]),c=new Toile(w,h,nuit?PN:P,nuit?1:VIDE);c.d.set(nuit?E.U:E.J);if(anime)anime((j,r,v,feu)=>{c.d[j]=nuit?(feu?alloue(feu):teinte(coul(r,v),E.K[j]||1)):coul(r,v);},t,E.suitePoser,E.M,nuit);return c;};
  return {scene:(t=0)=>image(t,false),nuit:(t=0)=>image(t,true),P,PN,NT,ms,vide:VIDE,suite,etat};}

// --- les petites aides
export const mur=(r,k=4.4,b=0)=>({lum})=>[Q[r],lum*k+b];
/** des lettres et des chiffres de 3 × 5 pixels */
const LET={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[3,4,4,4,3],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],G:[3,4,5,5,3],H:[5,5,7,5,5],I:[7,2,2,2,7],J:[1,1,1,5,2],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[5,7,7,5,5],N:[6,5,5,5,5],O:[2,5,5,5,2],P:[6,5,6,4,4],Q:[2,5,5,6,3],R:[6,5,6,5,5],S:[3,4,2,1,6],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[5,5,7,7,5],X:[5,5,2,5,5],Y:[5,5,2,2,2],Z:[7,1,2,4,7],0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,3,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7],'.':[0,0,0,0,2],':':[0,2,0,2,0],'-':[0,0,7,0,0],'+':[0,2,7,2,0],'€':[3,6,4,6,3],'?':[7,1,3,0,2],'=':[0,7,0,7,0],'>':[4,2,1,2,4],'/':[1,1,2,4,4],'_':[0,0,0,0,7],'%':[5,1,2,4,5],',':[0,0,0,2,4],'!':[2,2,2,0,2],'(':[1,2,2,2,1],')':[4,2,2,2,4],'*':[0,5,2,5,0],"'":[2,2,0,0,0]};
/** vrai si le point (u,v), compté depuis le coin haut gauche du texte, est encré. z : la taille */
export const lettre=(t,u,v,z=1)=>{u=floor(u/z);v=floor(v/z);if(v<0||v>4||u<0)return false;const c=LET[t[floor(u/4)]];return !!c&&u%4<3&&!!(c[v]>>(2-u%4)&1);};
/** l'origine d'un écran, d'une affiche ou d'une étiquette sur la face +X : u part de la gauche, v du haut */
export const faceX=(y1,z1,f)=>(e)=>f(y1-e.Y,z1-e.Z,e);
export const faceY=(x0,z1,f)=>(e)=>f(e.X-x0,z1-e.Z,e);
/** le dessus : u court vers le bas à droite (+X), v vers le bas à gauche (+Y) */
export const dessus=(x0,y0,f)=>(e)=>f(e.X-x0,e.Y-y0,e);
/** une plaque à coins ronds, posée à plat */
export const rondes=(x0,y0,x1,y1,r,n=5)=>{const R=[];for(const [cx,cy,a] of [[x1-r,y1-r,0],[x0+r,y1-r,PI/2],[x0+r,y0+r,PI],[x1-r,y0+r,3*PI/2]])for(let i=0;i<=n;i++)R.push([cx+r*cos(a+i/n*PI/2),cy+r*sin(a+i/n*PI/2)]);return R;};
/** Les supports. Chacun rend sa hauteur : le dessus de la scène. */
export const SOLS={};
SOLS.signe=(M,ep)=>ep; // aucun sol n'est dessiné, l'objet est seul : ep reste la hauteur où il est posé
/** Une tasse avec son anse et du café. */
export const tasse=(M,x,y,z,r='blanc',e=1)=>{const g=M.g++;M.solide(C.fut(x,y,7.6*e,8.6*e,z,z+1.6,18),mur(r,4.6),{grp:M.g++});M.solide(C.fut(x,y,4.4*e,5.6*e,z+1.6,z+10*e,16),({X,Y,n,lum})=>n[2]>.5?(hypot(X-x,Y-y)<4.4*e?[Q.terre,1.6]:[Q[r],5]):[Q[r],lum*4.8],{grp:g});M.solide(boite(x-1,y+5*e,z+4*e,x+1,y+8.6*e,z+8*e),mur(r,4),{grp:g});};
export const CAP_HD=3*PI/2;
/** Un livre ou un cahier fermé, posé à plat. */
export const livre=(M,x,y,z,l,w,h,r)=>{const g=M.g++;M.solide(boite(x,y,z,x+w,y+l,z+h),({X,Y,Z,n,lum})=>n[2]>.5?[Q[r],(X<x+2.4?2:3)]:n[1]>.5&&Z>z+1&&Z<z+h-1&&X>x+1.6?[Q.lin,mod(Z,2)<1?2:3]:[Q[r],lum*3.8],{grp:g});return z+h;};
/** Une boule, ou un œuf : r peut être [rx,ry,rz]. */
export const boule=(M,x,y,z,r,mat,o={})=>{const [a,b,c]=Array.isArray(r)?r:[r,r,r],F=[];for(let i=0;i<110;i++){const h=1-2*(i+.5)/110,s=Math.sqrt(1-h*h),t=i*2.39996,n=[s*cos(t),s*sin(t),h],m=[n[0]/a,n[1]/b,n[2]/c],l=hypot(...m);F.push([m[0]/l,m[1]/l,m[2]/l,(m[0]*x+m[1]*y+m[2]*z+1)/l]);}const [sx,sy]=M.proj(x,y,z),R=(a+b+c)*.55*M.k+3;return M.solide(F,(e)=>{const N=[(e.X-x)/a/a,(e.Y-y)/b/b,(e.Z-z)/c/c],l=hypot(...N),q=max(0,(N[0]*LU[0]+N[1]*LU[1]+N[2]*LU[2])/l);return mat({...e,lum:.3+.22*max(0,N[2]/l)+(e.o?0:.72*q)});},{mou:true,cadre:[sx-R*1.3,sy-R*1.3,sx+R*1.3,sy+R*1.3],...o});};
/** Un écran plat face à nous (+X), sur un pied. f(u,v,e) : ce qu'il montre, en pixels depuis le coin haut gauche. */
export const ecran=(M,x,y0,y1,z0,z1,f,{r='acier',bord=3,pied=true,base=0,ep=5,k=4}={})=>{const g=M.g++;if(pied){const m=(y0+y1)/2;M.solide(boite(x-9,m-13,base,x+9,m+13,base+2),mur(r,4),{grp:M.g++});M.solide(boite(x-ep+1,m-5,base+2,x-1.4,m+5,z0+2),mur(r,3.4),{grp:M.g++});}
  M.solide(boite(x-ep,y0,z0,x,y1,z1),(e)=>{const {Y,Z,n,lum}=e;if(n[0]>.5){const u=y1-bord-Y,v=z1-bord-Z;if(u>=0&&v>=0&&u<y1-y0-2*bord&&v<z1-z0-2*bord)return f(u,v,e);return [Q[r],k*.42];}return [Q[r],lum*k];},{grp:g,mou:true});return g;};
/** Une ombre portée pour une personne posée à plat. */
export const corpsOmbre=(M,[X,Y,Z],h)=>{const r=h*.1;M.solide([[1,0,0,X+r],[-1,0,0,-X+r],[0,1,0,Y+r],[0,-1,0,-Y+r],[0,0,1,Z+h],[0,0,-1,-Z]],()=>[0,0],{invisible:true});};
/** Un pixel lumineux posé après coup. */
export const poseFeu=(M,x,y,z,r,v,feu,g=690)=>{M.pose(x,y,z,r,v,g,0);(M.feuPose??=new Map()).set((y|0)*M.W+(x|0),feu);};
/** Répète des états pour en faire une suite : tenir([0,20],[1,4]) */
export const tenir_=(...L)=>L.flatMap(([e,n])=>Array(n).fill(e));
/** Un tube fin entre deux points, en volume. */
export const barre=(M,A,B,r,mat,g)=>{const d=B.map((v,i)=>v-A[i]);M.solide(C.poutre(A,d,0,hypot(...d),r),mat,{grp:g??M.g++});};
/** Un anneau debout, fait de petits segments. axe : 'x' ou 'y', la direction de son moyeu. */
export const roue=(M,[x,y,z],R,r,mat,{axe='x',n=18,g=M.g++}={})=>{const p=(a)=>axe==='x'?[x,y+R*cos(a),z+R*sin(a)]:[x+R*cos(a),y,z+R*sin(a)];for(let i=0;i<n;i++)barre(M,p(i/n*2*PI),p((i+1.15)/n*2*PI),r,mat,g);return g;};
