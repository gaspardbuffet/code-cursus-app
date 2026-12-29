// Les objets communs aux images des exemples (cas/ et exemples/). Chacun est dessiné une fois, dans son repère : x vient vers nous, y va vers la gauche, z monte.
// Une image se compose en unités ; scene() choisit l'échelle de chaque format.
import * as A from './atelier.mjs';import {kit,m} from './concepts/pieces.mjs';
const {Q,choix,PAVE,lettre,barre,hash,mod,MY}=A,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export {A,m,Q,choix,PAVE,hash,mod};export const F=9,tenir=A.tenir_;
export const ECRAN=0x1c2440,JOUR=0xfff6df,ROUGE=0xff6a4a,VERT=0x8affb0,JAUNE=0xffd860,BLEU=0x49a7cf;

/** u : la largeur de la scène, d : sa profondeur, h : sa hauteur, en unités. f(k,e) la bâtit pour l'état e. gens(M,k,e) pose les personnes. */
export const scene=({u,d=60,h=70,n=1,tenue=8,suite=null,ms=130,debut=0,x=0,y=0,gens=null,lampes=null,ombres=null,max:mx=9},f)=>{
  const U=[].concat(u),D=[].concat(d),Hh=[].concat(h),i=PAVE?0:U.length-1,di=PAVE?0:D.length-1,hi=PAVE?0:Hh.length-1,s=min(mx,choix(300,150)/U[i],145/D[di],choix(128,122)/Hh[hi]);
  const K=(M)=>kit(M,80+x*s,MY+y*s,F,s);
  return A.atelier({etats:n,suite:suite??Array.from({length:n*tenue},(_,t)=>floor(t/tenue)),debut,ms,batir(M,e){const k=K(M);f(k,e);if(ombres)for(const [a,b,t] of ombres(k,e))A.corpsOmbre(M,[k.cx+a*s,k.cy+b*s,F],t);},
    poser:gens?(M,e)=>{gens(M,K(M),e);return null;}:null,lampes:lampes??(()=>[{p:[[150,MY-choix(40,20),175]],f:4.8,r:choix(140,118)}])});};
/** le même atelier, déplacé et agrandi : pour poser un objet entier dans une scène */
export const en=(k,x,y,z=0,q=1)=>kit(k.M,k.cx+x*k.s,k.cy+y*k.s,k.z+z*k.s,k.s*q);
/** une personne en pied. h : sa taille, en unités */
export const personne=(M,k,x,y,g,pose,n,dif,cap,h,o={})=>A.poserGens(M,[k.cx+x*k.s,k.cy+y*k.s,k.z],A.geste(g,pose,n,dif,cap,{ech:h*k.s/62,...o}),{avance:3});

// --- les dessins plats
const IC={
 coche:['.......#','......##','#....##.','##..##..','.####...','..##....'],croix:['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],
 cadenas:['..####..','.#....#.','.#....#.','########','###..###','###..###','####.###','########'],lettre:['##########','#.#....#.#','#..#..#..#','#...##...#','#........#','##########'],
 page:['#####..','#...##.','#....##','#.###.#','#.....#','#.###.#','#.....#','#######'],note:['...#####','...#####','...#...#','...#...#','...#...#','.###.###','####.###','.##..##.'],
 lieu:['.#####.','#######','##...##','##...##','#######','.#####.','..###..','...#...'],bulle:['########','########','########','########','.##.....','.#......'],
 loupe:['.####...','#....#..','#....#..','#....#..','.####...','....##..','.....##.'],gens:['..###..','..###..','..###..','.......','.#####.','#######','#######'],
 globe:['..#####..','.#..#..#.','#...#...#','#...#...#','#########','#...#...#','#...#...#','.#..#..#.','..#####..'],cle:['.###.....','#...#....','#...#####','#...#.#.#','.###..#.#'],
 eclair:['...###','..###.','.###..','.#####','...##.','..##..','..#...','.#....'],cloche:['...#...','..###..','.#####.','.#####.','.#####.','#######','...#...'],
 panier:['##......','.#######','.#.#.#.#','.#######','..#####.','........','..#...#.'],poubelle:['..###..','#######','.#####.','.#.#.#.','.#.#.#.','.#.#.#.','.#####.'],
 branche:['#....#','#....#','#...#.','#.##..','##....','#.....','#.....'],fusion:['#....','##...','#.#..','#..##','#....','#....'],ticket:['#########','#..#....#','...#.##..','...#.....','#..#.##.#','#########'],
 curseur:['#.......','##......','###.....','####....','#####...','######..','####....','#..##...','....#...'],theiere:['....#.....','...###....','##.#####.#','.########.','.#######..','..#####...'],
 carnet:['.######','#.#####','.#.....','#.#####','.######','#.#####'],stylo:['......##','.....###','....###.','...###..','..###...','.##.....','.#......'],maison:['...#...','..###..','.#####.','#######','.##.##.','.##.##.'],
 fleche:['....#..','....##.','#######','....##.','....#..'],oeil:['..####..','.#....#.','#..##..#','#..##..#','.#....#.','..####..'],stop:['..###..','.#####.','#.....#','#.....#','.#####.','..###..'],photo:['..###...','########','###..###','##....##','###..###','########'],
 vide:['##.##','#...#','.....','#...#','##.##'],goutte:['..#..','..#..','.###.','#####','#####','.###.'],ncarre:['......##.','........#','.......#.','##.##.###','###.##...','##..##...','##..##...','##..##...'],copie:['..#####..','.#.....#.','#..###..#','#.#...#.#','#.#.....#','#.#...#.#','#..###..#','.#.....#.','..#####..'],atilde:['..##..#..','.#..##...','.........','....#....','...#.#...','...#.#...','..#...#..','..#####..','.#.....#.','.#.....#.'],eaigu:['....##.','...##..','.......','.#####.','##...##','#######','##.....','##...##','.#####.'],euro:['...####.','..##..##','.##.....','######..','.##.....','######..','.##.....','..##..##','...####.'],
 pouls:['....#.....','....#.....','...##.....','####.#.###','.....##...','.....#....']};
/** vrai si le point (u,v) est dans l'icône, centrée en (uc,vc). l : sa largeur, en unités */
export const ic=(k,nom,u,v,uc,vc,l=8)=>{const D=IC[nom],w=D[0].length,z=max(1,round(l*k.s/w)),a=floor((u-uc)*k.s/z+w/2),b=floor((v-vc)*k.s/z+D.length/2);return D[b]?.[a]==='#';};
const ACC={'É':['E',[1,2]],'È':['E',[2,1]],'Ã':['A',[1,2]],'Ê':['E',[2,1]]},ROND_C=[[2,5,7,5,2]];
/** du texte avec accents, centré. z : la taille d'un pixel de lettre */
export const mot=(k,t,u,v,uc,vc,z=k.K)=>{const a=(u-uc)*k.s+(4*t.length-1)*z/2,b=(v-vc)*k.s+2.5*z;if(a<0)return false;const i=floor(a/z/4),c=t[i];if(!c)return false;const x=floor(a/z)-4*i,y=floor(b/z);if(x>2)return false;
  if(c==='©')return y>=0&&y<5&&((y===0||y===4)?x===1||x===0:x===0)||(y===4||y===0)&&x===2;if(c==='¨')return y===0&&(x===0||x===2);if(ACC[c]){const [l,[p,q]]=ACC[c];if(y===-2)return x===(q>p?2:c==='Ã'?1:0);if(y===-1&&c==='Ã')return false;if(y<0)return y===-3&&c==='Ã'&&x===2;return lettre(l,x,y,1);}
  return lettre(c,x,y,1);};
/** des lignes de texte évoquées, dans un cadre */
export const lignes=(k,u,v,u0,v0,l,n,pas=4,g=1,e=1.5)=>{const i=floor((v-v0)/pas);return i>=0&&i<n&&v-v0-i*pas<e&&u>=u0&&u<u0+l*(i===n-1?.6:.78+.22*hash(i,g));};

// --- les volumes
/** un polygone couché, en unités */
export const plat=(k,P,z0,z1,mat,o={})=>k.M.extrude(P.map(([x,y])=>[k.cx+x*k.s,k.cy+y*k.s]),k.z+z0*k.s,k.z+z1*k.s,m(...mat),{grp:o.g??k.M.g++});
/** une flèche posée au sol, de (x,y0) vers (x,y1), dans le sens de la lecture si y1<y0 */
export const fleche=(k,x,y0,y1,{mat=['rouge',3,ROUGE],l=2,t=5,z=0,e=2}={})=>{const s=y1<y0?-1:1,c=y1-s*t*1.1;plat(k,[[x-l,y0],[x-l,c],[x-t,c],[x,y1],[x+t,c],[x+l,c],[x+l,y0]],z,z+e,mat);};
/** la même, vers nous ou vers le fond */
export const flecheX=(k,y,x0,x1,{mat=['rouge',3,ROUGE],l=2,t=5,z=0,e=2}={})=>{const s=x1<x0?-1:1,c=x1-s*t*1.1;plat(k,[[x0,y-l],[c,y-l],[c,y-t],[x1,y],[c,y+t],[c,y+l],[x0,y+l]],z,z+e,mat);};
/** un câble en volume, par segments */
export const fil=(k,L,r=1,mat=['ardoise',2])=>{const g=k.M.g++;for(let i=1;i<L.length;i++)if(L[i].some((v,j)=>v!==L[i-1][j]))k.l(L[i-1],L[i],r,mat,{g});};
/** un câble qui pend entre deux points */
export const pend=(k,a,b,bas,r=1,mat=['rouge',3])=>fil(k,Array.from({length:9},(_,i)=>{const t=i/8;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t-bas*sin(PI*t)];}),r,mat);
/** un panneau debout, face à nous, centré en y. f(u,v) : ce qu'il montre */
export const panneau=(k,x,y,z,w,h,f,{mat=['acier',3.4],ep=3,pied=0,g}={})=>{if(pied){k.b(x-6,y-w*.22,z,x+6,y+w*.22,z+1.6,mat);k.b(x-ep+.5,y-2.4,z+1.6,x-.8,y+2.4,z+pied+1,mat);}k.b(x-ep,y-w/2,z+pied,x,y+w/2,z+pied+h,mat,{mou:true,g,face:f});};
/** le cadre d'un écran : f reçoit (u,v) dans la partie utile, et W,H */
export const vitre=(w,h,f,b=2)=>(u,v)=>u<b||v<b||u>w-b||v>h-b?null:f(u-b,v-b,w-2*b,h-2*b);
/** un téléphone debout, 22 sur 42 */
export const tel=(k,x,y,f,{z=0,w=22,h=42,mat=['roc',2]}={})=>{k.r(x-6,y-w*.36,z,x+3,y+w*.36,z+1.6,2,mat);k.b(x-3,y-w/2,z+1.6,x,y+w/2,z+1.6+h,mat,{mou:true,face:vitre(w,h,f,1.6)});};
/** un ordinateur portable ouvert, large de w. ferme : le capot est rabattu */
export const portable=(k,x,y,f,{w=54,h=34,ferme=false,mat=['acier',3.6]}={})=>{const g=k.M.g++;k.b(x-8,y-w/2,0,x+22,y+w/2,2.4,mat,{g,dessus:(u,v)=>ferme?null:v>4&&v<16&&u>4&&u<w-4?(mod(u-4,4)<.9||mod(v-4,4)<.9?['acier',2.2]:['roc',1]):v>19&&v<27&&abs(u-w/2)<8?['acier',2.6]:null});
  if(ferme)k.b(x-8,y-w/2,2.9,x+22,y+w/2,5,mat,{dessus:(u,v)=>hypot(u-w/2,v-15)<3?['blanc',4]:null});else k.b(x-10,y-w/2,1.4,x-7.6,y+w/2,h+2.4,mat,{mou:true,face:vitre(w,h+1,f,2)});};
/** un écran d'ordinateur sur son pied */
export const moniteur=(k,x,y,f,{w=56,h=38,pied=9,mat=['roc',2.4]}={})=>panneau(k,x,y,0,w,h,vitre(w,h,f,2.2),{mat,pied});
/** une armoire de serveurs */
export const serveur=(k,x,y,e,{w=22,p=20,h=48,vif=true}={})=>k.b(x-p/2,y-w/2,0,x+p/2,y+w/2,h,['roc',2.4],{face(u,v){const r=floor((v-2.4)/5.2),q=v-2.4-r*5.2;if(u<1.8||u>w-1.8||v<2.4||v>h-2||q>4.2)return ['roc',1];if(u>w-6&&u<w-3.6&&q>1&&q<3)return !vif?['roc',2]:(r*3+e)%5?['vert',3,VERT]:['cable',3,0xffb050];return u<w-8&&q>1.4&&q<2.8?['ardoise',2.6]:['ardoise',.8];}});
/** un carton fermé par une bande. f peint la face */
export const colis=(k,x,y,z,a=16,f=null,{h=a*.8,p=a,mat=['sable',2.6]}={})=>k.b(x-p/2,y-a/2,z,x+p/2,y+a/2,z+h,mat,{dessus:(u,v)=>abs(u-a/2)<a*.09?['sable',4]:null,face:(u,v)=>f?.(u,v,a,h)??(abs(u-a/2)<a*.09&&v<h*.35?['sable',3.8]:null)});
/** un bloc marqué, comme un cube de jeu */
export const cube=(k,x,y,z,a,t,mat=['jaune',2.6,JAUNE],{encre=['noir',0],h=a,p=a,K}={})=>k.b(x-p/2,y-a/2,z,x+p/2,y+a/2,z+h,mat,{face:(u,v)=>t&&(IC[t]?ic(k,t,u,v,a/2,h/2,a*.62):mot(k,t,u,v,a/2,h/2,K??max(1,floor(a*.8*k.s/(4*t.length)))))?encre:null});
/** une feuille debout. f passe avant les lignes de texte */
export const feuille=(k,x,y,z,w,h,f=null,{n=4,ton=['ardoise',2],mat=['blanc',4.8],ep=1.4,g}={})=>k.b(x-ep,y-w/2,z,x,y+w/2,z+h,mat,{mou:true,g,face:(u,v)=>f?.(u,v)??(n&&lignes(k,u,v,w*.14,h*.3,w*.72,n,h*.6/n,w)?ton:['blanc',5,JOUR])});
/** une feuille posée à plat */
export const papier=(k,x,y,z,w,p,f=null,{n=4,mat=['blanc',4.8]}={})=>k.b(x-p/2,y-w/2,z,x+p/2,y+w/2,z+.8,mat,{dessus:(u,v)=>f?.(u,v)??(n&&lignes(k,u,v,w*.14,p*.24,w*.72,n,p*.62/n,3)?['ardoise',2]:null)});
/** un dossier debout, son onglet et ses feuilles */
export const dossier=(k,x,y,z,w,h,{mat=['jaune',2.6,JAUNE],n=2,ic:i=null,t=null}={})=>{const g=k.M.g++;k.b(x-6,y-w/2,z,x-4.6,y+w/2,z+h,mat,{g});k.b(x-6,y+w*.08,z+h,x-4.6,y+w/2,z+h+3,mat,{g});for(let j=0;j<n;j++)k.b(x-3.6+j*1.8,y-w/2+2,z+1,x-2.8+j*1.8,y+w/2-2,z+h+1-j*1.6,['blanc',4.8]);k.b(x-.4,y-w/2,z,x+1,y+w/2,z+h*.82,mat,{face:(u,v)=>(i&&ic(k,i,u,v,w/2,h*.41,w*.34))||(t&&mot(k,t,u,v,w/2,h*.41,max(1,floor(w*.8*k.s/4/t.length))))?['noir',0]:null});};
/** une puce, posée à plat, avec ses pattes */
export const puce=(k,x,y,z,a,t,{mat=['roc',2],vif=null,p=a}={})=>{for(let i=0;i<4;i++){const q=-a/2+a*(i+.5)/4,r=-p/2+p*(i+.5)/4;k.b(x-p/2-2.4,y+q-1,z,x+p/2+2.4,y+q+1,z+1,['jaune',2]);k.b(x+r-1,y-a/2-2.4,z,x+r+1,y+a/2+2.4,z+1,['jaune',2]);}k.b(x-p/2,y-a/2,z+.6,x+p/2,y+a/2,z+4,mat,{dessus:(u,v)=>t&&(IC[t]?ic(k,t,u,v,a/2,p/2,a*.55):mot(k,t,u,v,a/2,p/2,max(1,floor(a*.72*k.s/4/t.length))))?(vif??['blanc',5,0xffffff]):null});};
/** une barrette de mémoire vive, debout */
export const barrette=(k,x,y,z,w,{h=16,n=4,plein=n,mat=['vert',1.4]}={})=>{k.b(x-3,y-w/2-2,z,x+3,y+w/2+2,z+3,['roc',1.6]);k.b(x-1.2,y-w/2,z+2,x+1,y+w/2,z+h,mat,{face:(u,v)=>{const p=(w-4)/n,i=floor((u-2)/p),q=u-2-i*p;return i>=0&&i<n&&q>.8&&q<p-.8&&v>3&&v<h-6?(i<plein?['jaune',2.6,JAUNE]:['roc',1]):v>h-4.6?(mod(u,2)<1?['jaune',2]:null):null;}});};
/** un disque de stockage : un boîtier posé à plat */
export const disque=(k,x,y,z,w,p=w*.7,{h=6,f=null}={})=>k.r(x-p/2,y-w/2,z,x+p/2,y+w/2,z+h,2,['acier',3.4],{dessus:(u,v)=>f?.(u,v)??(v>p*.2&&v<p*.8&&u>w*.16&&u<w*.84?['blanc',4.4]:null)});
/** un cadenas debout, dessiné en volume. ouvert : l'anse est levée */
export const cadenas=(k,x,y,z,a,ouvert=false,f=null,mat=['jaune',2.6,0xf6b631])=>{const h=z+a*.8+(ouvert?a*.2:0),R=a*.3,g=k.M.g++,r=a*.075;let p=null;for(let i=0;i<=10;i++){const t=PI*i/10,q=[x,y+R*cos(t),h+a*.12+R*sin(t)];if(p)k.l(p,q,r,['acier',4],{g});p=q;}k.l([x,y+R,h+a*.12],[x,y+R,z+a*.6],r,['acier',4],{g});k.l([x,y-R,h+a*.12],[x,y-R,ouvert?h-a*.02:z+a*.6],r,['acier',4],{g});
  k.b(x-a*.2,y-a/2,z,x+a*.2,y+a/2,z+a*.8,mat,{face:(u,v)=>f?f(u,v,a,a*.8):hypot(u-a/2,v-a*.32)<a*.11||(abs(u-a/2)<a*.05&&v>a*.3&&v<a*.58)?['roc',.4]:null});};
/** un sablier. q : la part déjà tombée, de 0 à 1 */
export const sablier=(k,x,y,z,h,q,{mat=['noyer',3],sable=['cable',2.6,0xffb050]}={})=>{const R=h*.27,g=k.M.g++;for(const a of [z,z+h*.92])k.f(x,y,R*1.25,R*1.25,a,a+h*.08,mat,{n:18});const v=['ecran',2.2,0x5a86a8],a=z+h*.08,b=z+h*.5,c=z+h*.92,e=.1*R,G={g,mou:true,n:16},rb=(t)=>R-(R-e)*t;
  // le bas : un tas qui monte, puis le verre vide au-dessus
  const t=.12+.62*q;if(q>.02)k.f(x,y,R*.98,R*(1-.75*t),a,a+(b-a)*t,sable,{...G});k.f(x,y,q>.02?R*(1-.75*t):R,e*1.6,a+(q>.02?(b-a)*t:0),b,v,{...G});
  const w=1-.86*q;k.f(x,y,e*1.6,R*w,b,b+(c-b)*w,sable,{...G});if(w<.98)k.f(x,y,R*w,R,b+(c-b)*w,c,v,{...G});for(const [i,j] of [[1,1],[1,-1],[-1,1]])k.l([x+i*R*.86,y+j*R*.86,z+h*.06],[x+i*R*.86,y+j*R*.86,z+h*.94],h*.02,mat);};
/** un vélo de ville, de profil, long de 62 */
export const velo=(k,x,y,z,mat=['rouge',3],{num=null,charge=null}={})=>{const w=['roc',1],P=(a,b,c=x)=>[c,y-a,z+b],g=k.M.g++,t=(a,b,r=1.3,q=mat)=>k.l(P(...a),P(...b),r,q,{g});for(const a of [-20,20]){k.roue(x,y-a,z+11,10,1.2,w,{n:18});k.f(x,y-a,1.8,1.8,z+10,z+12,['acier',4]);for(const r of [0,1,2])k.l(P(a+9*cos(r*PI/3),11+9*sin(r*PI/3)),P(a-9*cos(r*PI/3),11-9*sin(r*PI/3)),.35,['acier',3.4]);}
  t([-20,11],[-3,10]);t([-20,11],[-7,25]);t([-3,10],[-8,30]);t([-3,10],[15.6,26],1.9);t([20,11],[13,34]);k.l([x-7,y-13,z+35],[x+7,y-13,z+35],1.1,['roc',1]);k.b(x-3,y+4,z+30,x+3,y+13,z+32.4,['roc',1.4]);t([-29,20],[-12,23],.8);k.f(x+2,y+3,2.6,2.6,z+8.6,z+11.4,['acier',3.4]);
  if(charge!==null){k.b(x+1.4,y-1,z+13,x+4.4,y+9,z+27,['roc',2],{face:(u,v)=>u>2&&u<8&&v>2&&v<12?(12-v<charge/10?(charge<90?['jaune',2.6,JAUNE]:['vert',3,VERT]):['roc',.6]):null});}if(num)k.b(x+3,y-32,z+16,x+4.4,y-19,z+26,['blanc',4.8],{face:(u,v)=>mot(k,num,u,v,6.5,5,max(1,floor(1.2*k.s)))?['noir',0]:null});};
/** une roue de lumières : une ampoule sur son socle. on : allumée */
export const ampoule=(k,x,y,z,r,on)=>{k.f(x,y,r*.62,r*.62,z,z+r*.8,['acier',2.6],{n:12});k.o(x,y,z+r*1.7,r,on?['jaune',3.4,0xffe07a]:['ardoise',3]);};
export const pieces=(k,x,y,z,n,r=5)=>{for(let i=0;i<n;i++)k.f(x+(hash(i,3)-.5)*1.2,y+(hash(i,5)-.5)*1.2,r,r,z+i*2,z+i*2+1.8,['jaune',i%2?2:2.7,JAUNE],{n:16});};
export const billets=(k,x,y,z,n,w=22,p=12)=>{for(let i=0;i<n;i++)k.b(x-p/2,y-w/2,z+i*2,x+p/2,y+w/2,z+i*2+1.6,['vert',2.4,0x5fd8a0],{dessus:(u,v)=>hypot(u-w/2,v-p/2)<p*.26?['vert',1]:u<1.4||v<1.4||u>w-1.4||v>p-1.4?['vert',3]:null});};
/** un robot assistant, haut de 34 */
export const robot=(k,x,y,z=0,{oeil=['vert',3,VERT],bas=['ardoise',3]}={})=>{k.r(x-7,y-7,z,x+7,y+7,z+9,3,bas);k.f(x,y,3,3,z+9,z+12,['acier',3]);k.r(x-9,y-11,z+12,x+9,y+11,z+29,2,['blanc',4.8]);k.b(x+8.4,y-8.4,z+15,x+9.6,y+8.4,z+26,['roc',.6],{face:(u,v)=>hypot(u-4.8,v-4.6)<1.9||hypot(u-12,v-4.6)<1.9?oeil:v>8&&v<9.2&&abs(u-8.4)<2.6?oeil:null});for(const s of [-1,1])k.f(x,y+s*11.6,3,3,z+18,z+23,['rouge',2.8]);k.l([x,y,z+29],[x,y,z+33],.8,['acier',3]);k.o(x,y,z+34,2,['rouge',3,ROUGE]);};
/** une théière */
export const theiere=(k,x,y,z,q=1,mat=['mer',4.4])=>{const r=en(k,x,y,z,q);r.o(0,0,7,[8,8,7],mat);r.f(0,0,3.6,3.2,13,15,mat);r.o(0,0,16,1.6,mat);r.l([0,-6,6],[0,-13,12],1.7,mat);for(const [a,b] of [[[0,7,11],[0,12,10]],[[0,12,10],[0,12,5]],[[0,12,5],[0,7,4]]])r.l(a,b,1.1,mat);};
/** une tarte : un moule, une croûte, des fruits */
export const tarte=(k,x,y,z,r,fruit=['rouge',3])=>k.f(x,y,r*.86,r,z,z+r*.3,['sable',2.8],{n:28,dessus:(a,b)=>{const d=hypot(a,b);if(d>r*.86)return mod(atan2(b,a)*8,1)<.3?['sable',2]:['sable',3.4];const i=round(a/(r*.3)),j=round(b/(r*.3));return hypot(a-i*r*.3,b-j*r*.3)<r*.12?fruit:['jaune',2.4];}});
/** un marteau, une clé plate… : ce qui sert à construire */
export const marteau=(k,x,y,z,h)=>{k.l([x,y,z],[x,y,z+h],h*.05,['noyer',3.4]);k.b(x-h*.09,y-h*.26,z+h*.82,x+h*.09,y+h*.22,z+h*1.02,['acier',3.6]);};
/** une petite maison, sa porte et son numéro */
export const maison=(k,x,y,n,mat=['corail',1.6],toit=['roc',2],{w=30,p=26,h=26}={})=>{const g=k.M.g++,s=k.s;k.b(x-p/2,y-w/2,0,x+p/2,y+w/2,h,mat,{g,face:(u,v)=>{if(abs(u-w*.68)<w*.13&&v>h*.42)return ['noyer',abs(u-w*.75)<.7&&abs(v-h*.72)<.8?4:2];if(abs(u-w*.27)<w*.14&&v>h*.4&&v<h*.72)return abs(u-w*.27)<.5||abs(v-h*.56)<.5?['blanc',4]:['jaune',2.8,0xffdc80];return null;}});
  k.M.solide(A.pignonY(k.cx+(x-p/2-2)*s,k.cy+(y-w/2-2)*s,k.cx+(x+p/2+2)*s,k.cy+(y+w/2+2)*s,k.z+h*s,p*.42*s),m(...toit),{grp:k.M.g++});if(n)k.b(x+p/2,y-w*.36,h*.12+h*.7,x+p/2+1,y-w*.36+10,h*.12+h*.7+8,['mer',2],{face:(u,v)=>mot(k,n,u,v,5,4,max(1,round(k.s)))?['blanc',5,0xffffff]:null});};
/** une plaque avec une icône ou un mot, sur un petit pied */
export const pancarte=(k,x,y,t,{w=14,h=11,mat=['blanc',4.8],encre=['noir',0],pied=5}={})=>{k.l([x-1,y,0],[x-1,y,pied+1],.9,['acier',3]);k.b(x-1.6,y-w/2,pied,x,y+w/2,pied+h,mat,{face:(u,v)=>(IC[t]?ic(k,t,u,v,w/2,h/2,min(w,h)*.8):mot(k,t,u,v,w/2,h/2,max(1,floor(w*.84*k.s/4/t.length))))?encre:null});};
/** un arbre de blocs marqués, debout : N = [[texte, y, z, largeur, matière, hauteur]], L = [[parent, enfant]] par rang, reliés par des tubes */
export const arbre=(k,N,L,{h=14,p=10,encre=['noir',0],tube=['acier',3.4],K}={})=>{const g=k.M.g++;for(const [a,b,c] of L){const [,y0,z0]=N[a],[,y1,z1,,,H=h]=N[b],m=(z0+z1+H)/2,t=c??tube;k.l([0,y0,z0+1],[0,y0,m],1.1,t,{g});if(y0!==y1)k.l([0,y0,m],[0,y1,m],1.1,t,{g});k.l([0,y1,m],[0,y1,z1+H-1],1.1,t,{g});}
  N.forEach(([t,y,z,w=22,mat=['blanc',4.8],H=h,e=encre])=>k.b(-p/2,y-w/2,z,p/2,y+w/2,z+H,mat,{face:(u,v)=>(IC[t]?ic(k,t,u,v,w/2,H/2,min(w,H)*.75):mot(k,t,u,v,w/2,H/2,K??min(3,max(1,floor(w*.86*k.s/4/t.length)))))?e:null}));};
/** une enveloppe, posée debout */
export const enveloppe=(k,x,y,z,w=16,mat=['rouge',2.8,ROUGE])=>k.b(x-1.4,y-w/2,z,x+1,y+w/2,z+w*.66,mat,{mou:true,face:(u,v)=>{const h=w*.66,a=abs(u-w/2);return abs(v-(h*.58-a*h*1.1/w))<.7&&v<h*.6?['blanc',5,0xffffff]:null;}});
/** un piétement bas qui réunit des objets : une étagère, un comptoir */
export const socle=(k,x0,y0,x1,y1,h=4,mat=['noyer',3.4])=>k.r(x0,y0,0,x1,y1,h,2,mat);
/** la plus grande taille de lettre qui tient dans w unités */
export const taille=(k,w,n,max=3)=>Math.max(1,Math.min(max,floor(w*k.s/(4*n-1))));
/** une face qui porte des mots, une ligne par mot, à la même taille */
export const mots=(k,L,w,h,encre=['noir',0],mx=3)=>{const z=taille(k,w-3,max(...L.map((t)=>t.length)),min(mx,floor(h*k.s/(L.length*7))||1));return (u,v)=>L.some((t,i)=>mot(k,t,u,v,w/2,h*(i+.5)/L.length+(L.length>1?0:.2),z))?encre:null;};
/** un bloc qui porte un nom */
export const bloc=(k,x,y,z,w,h,p,L,mat,encre,mx)=>k.b(x-p/2,y-w/2,z,x+p/2,y+w/2,z+h,mat,{face:mots(k,[].concat(L),w,h,encre,mx)});
