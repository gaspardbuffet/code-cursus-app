// Des humains en pixels, à trois échelles. En pied : un squelette articulé (corps-pied.mjs). Petit : un pictogramme. Loin : une démarche.
import {corps,POSES,marche} from './corps-pied.mjs';import {Toile,P,Q,coul,VIDE,NT,mod} from './commun.mjs';export {NT,P};export const vide=VIDE;
const {max,min,sin,cos,PI,abs,round,floor}=Math;
/** Peint des formes [rampe, ton, points, options]. Points [x,y,r] reliés en membre effilé ; un seul point [x,y,rx,ry] : ellipse ; o.poly : polygone.
 *  L'ombre est un croissant à gauche, la lumière un croissant à droite. bord : force du trait posé sur ce que la forme recouvre. */
export function peindre(w,h,L,miroir=false){const C=Array.from({length:h},()=>Array(w).fill(null)),m=(x)=>miroir?w-x:x;
  for(const [r,ton,pts,o={}] of L){if(o.tampon){o.tampon.forEach((l,j)=>[...l].forEach((k,i)=>{const c=o.cle[k];if(!c)return;const x=miroir?w-1-(pts[0]+i):pts[0]+i,y=pts[1]+j;if(y>=0&&y<h&&x>=0&&x<w)C[y][x]=[Q[c[0]],c[1]];}));continue;}
    const S=new Map();for(let y=0;y<h;y++){let g=1e9,d=-1e9;const xs=[];if(o.poly){const Y=y+.5;for(let i=0;i<pts.length;i++){const [a,b]=pts[i],[c,e]=pts[(i+1)%pts.length];if(b>Y!==e>Y){const X=a+(Y-b)*(c-a)/(e-b);g=min(g,X);d=max(d,X);xs.push(X);}}}
      for(let x=0;x<w;x++){const X=m(x+.5),Y=y+.5;if(o.si&&!o.si(X,Y))continue;let b=null;const test=(u,v)=>{const q=u*u+v*v;if(q<=1&&(!b||q<b[2]))b=[u,v,q];};
        if(o.poly){if(xs.filter(q=>q<=X).length&1)b=[(X-(g+d)/2)/((d-g)/2),0,0];}
        else if(pts.length===1){const [cx,cy,rx,ry=rx]=pts[0];test((X-cx)/rx,(Y-cy)/ry);}else for(let i=0;i<pts.length-1;i++){const [x0,y0,r0]=pts[i],[x1,y1,r1]=pts[i+1],dx=x1-x0,dy=y1-y0,t=max(0,min(1,((X-x0)*dx+(Y-y0)*dy)/(dx*dx+dy*dy||1))),R=r0+(r1-r0)*t;test((X-x0-dx*t)/R,(Y-y0-dy*t)/R);}
        if(b)S.set(y*w+x,b);}}
    if(o.bord!==0)for(const i of S.keys())for(const [a,b] of [[-1,0],[0,1],[1,0],[0,-1]]){const x=i%w+a,y=(i/w|0)+b;if(x<0||x>=w||y<0||y>=h||S.has(y*w+x)||(b===-1&&!o.haut))continue;const c=C[y][x];if(c&&!c[2])C[y][x]=[c[0],max(0,c[1]-(o.bord??1.4)),1];}
    for(const y of C)y.forEach(c=>{if(c)c.length=2;});
    const so=o.ombre??.34,sl=o.jour??.24;for(const [i,[u,v]] of S){const om=(u-so)**2+(v+so*.45)**2>1,jo=(u+sl)**2+(v-sl*.9)**2>1;C[i/w|0][i%w]=[Q[r],o.plat?ton:ton+(jo&&u>-.2?(o.fj??1):om?-(o.fo??1):0)];}}
  return C;}
const Y0={k:['noir',0],w:['blanc',5],g:['blanc',2],j:['corail',1],r:['corail',0]};
const TEINT={clair:{ton:['peauA',3],o:['peauA',2],c:['peauA',1],j:['peauA',4]},hale:{ton:['peauB',3],o:['peauB',2],c:['peauB',1],j:['peauB',4]},brun:{ton:['peauC',3],o:['peauC',2],c:['peauC',1],j:['peauC',4]}};
export const GENS={
 lea:{peau:['peauA',3],teint:'clair',oeil:['cuivre',0],cheveux:['chatain',2],coiffe:'long',haut:['corail',1],bas:['bal',2],pieds:['blanc',4],l:0},
 noor:{peau:['peauB',3],teint:'hale',oeil:['noir',0],cheveux:['roc',1],coiffe:'chignon',haut:['jaune',2],gilet:true,sous:['roc',2],bas:['bal',1],pieds:['roc',2],l:0},
 sam:{peau:['peauC',3],teint:'brun',oeil:['noir',0],cheveux:['roc',.5],coiffe:'boucles',haut:['vert',2],capuche:true,bas:['roc',2],pieds:['rouge',3],l:.7},
 paul:{peau:['peauA',3],teint:'clair',oeil:['vert',0],cheveux:['cuivre',2],coiffe:'court',haut:['mer',3],raies:true,bas:['terre',2],pieds:['cuivre',1],barbe:true,l:1},
 max:{peau:['peauC',3],teint:'brun',oeil:['noir',0],cheveux:['roc',.4],coiffe:'court',haut:['jaune',2],gilet:true,sous:['roc',2],bas:['bal',1],pieds:['roc',2],l:1}};
// --- échelle 3 : 24 pixels, un pictogramme. Une boule, un bloc, deux jambes ; deux points pour dire où il regarde.
export function petit(g,ph=null,vue='avant'){const c=GENS[g],T=TEINT[c.teint],L=[],x=8,m=ph!==null,a=m?floor(mod(ph,1)*4):-1,rb=a===1||a===3?-1:0,dos=vue==='dos',b=(q,X,Y,w,h)=>L.push([q[0],q[1],[[X,Y],[X+w,Y],[X+w,Y+h],[X,Y+h]],{poly:1,plat:1,bord:0}]),r=(q,X,Y,R,S,o={})=>L.push([q[0],q[1],[[X,Y,R,S??R]],{plat:1,bord:0,...o}]),d=(q,k)=>[q[0],max(0,q[1]-k)],h=c.cheveux[0]==='roc'?['roc',.6]:c.cheveux;
  // jambes : écartées, jointes, écartées, jointes
  const [p,q]=a===0?[-3,2]:a===2?[-3,2]:[-2,1],lg=(X,Y,som)=>{b(d(c.bas,som),x+X,17+rb,2,4.2-rb+Y);b(d(c.pieds,som),x+X,21+Y,X>0?3:3,1.6);};lg(q,a===2?-1:0,a===0?1:0);lg(p,a===0?-1:0,a===0?0:1);
  // corps d'un bloc, une ombre à gauche
  const H=c.haut;b(H,x-3,11+rb,6,7);b(H,x-4,12+rb,8,4);b(d(H,1),x-4,12+rb,2,4);b(d(H,1),x-3,16+rb,2,2);if(c.gilet){b(c.sous,x-4,12+rb,1,4);b(c.sous,x+3,12+rb,1,4);b(['blanc',4],x-3,14+rb,6,1);}if(c.raies)for(const y of [12,14,16])b(['blanc',3],x-3,y+rb,6,1);
  b(T.ton,x-4,16+rb,1,1);b(T.ton,x+3,16+rb,1,1);
  if(c.coiffe==='long')b(h,x-5,6+rb,dos?10:3,dos?8:7);
  r(T.ton,x,6+rb,4.9,4.9);if(dos)r(h,x,6+rb,5.3,5.3);else{r(h,x,6+rb,5,5,{si:(X,Y)=>Y<4+rb||(X<x-2&&Y<8+rb&&c.coiffe!=='court')||(X<x-3&&Y<6+rb)});b(c.oeil,x,6+rb,1,2);b(c.oeil,x+3,6+rb,1,2);if(c.coiffe==='long')b(h,x+4,4+rb,1,6);if(c.barbe){b(h,x-2,9+rb,6,2);b(h,x-3,8+rb,2,2);}}
  if(c.coiffe==='chignon')r(h,x-(dos?0:3.4),1.4+rb,2.5,2.2);if(c.coiffe==='boucles')for(const [u,v] of [[-4,3],[-2,1],[1.4,1],[4,3],[-5,6]])r(h,x+u,v+rb+.6,2);if(c.coiffe==='court'&&!dos)b(h,x+1,1+rb,5,2);
  L.push([h[0],h[1]+1,[[x+.6,2.6+rb],[x+2.8,2.6+rb],[x+2.8,3.6+rb],[x+.6,3.6+rb]],{poly:1,plat:1,bord:0}]);
  return {w:17,h:23,L};}
const ch2=(c)=>c.cheveux[0]==='roc'?['roc',0.4]:[c.cheveux[0],c.cheveux[1]-.4];
// --- échelle 1 : 11 pixels, une tache pour la tête, une pour le haut, deux jambes qui passent
const LOIN=[['.hh.','.hp.','tttt','.tt.','.tt.','.bb.','.bb.','b..b','b..B','b...'],['.hh.','.hp.','.tt.','.tt.','.tt.','.bb.','.bb.','.bB.','.bB.','.b..'],['.hh.','.hp.','.tt.','.tt.','.tt.','.bb.','.bb.','.bb.','.bB.','..b.']];
export function loin(g,ph=.25){const c=GENS[g],T=TEINT[c.teint],D=LOIN[[0,1,2,1][floor(mod(ph*2,1)*4)]];return {w:4,h:10,L:[[0,0,[0,0],{tampon:D,cle:{h:ch2(c),p:T.ton,t:c.haut,b:c.bas,B:[c.bas[0],c.bas[1]-1]}}]]};}
/** Pose un humain peint sur une image. contour : le trait sombre du style, sauf aux deux échelles lointaines. */
export const coller=(c,{w,h,L},x0,y0,{miroir=false,contour=true,ombre=0}={})=>{const C=peindre(w,h,L,miroir);
  if(ombre)for(let i=0;i<ombre;i++)for(let j=0;j<max(1,ombre*.16);j++)if(!((i<2||i>ombre-3)&&j!==1))c.px(x0+(w>>1)+i-(contour?ombre/2|0:ombre*.3|0),y0+h-1+j-(contour?1:0),coul(Q.vide,1));
  for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const q=C[y]?.[x];if(q)c.px(x0+x,y0+y,coul(q[0],q[1]));else if(contour&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>C[y+b]?.[x+a]))c.px(x0+x,y0+y,0);}};
/** Pose une grille de pixels déjà rendue (portrait ou corps en pied). teinte : contour dans la couleur du voisin, plus doux pour les petits. */
export const collerC=(c,C,x0,y0,{miroir=false,teinte=false,ferme=true}={})=>{const h=C.length,w=C[0].length,V=(x,y)=>C[y]?.[miroir?w-1-x:x];for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const q=V(x,y);if(q)c.px(x0+x,y0+y,coul(q[0],q[1]));else if(y<h||ferme){const n=[[0,-1],[1,0],[-1,0],[0,1]].map(([a,b])=>V(x+a,y+b)).find(Boolean);if(n)c.px(x0+x,y0+y,teinte?coul(n[0],0):0);}}};
export const enPied=(g,pose,cap=0,o={})=>corps(g,GENS[g],Q,typeof pose==='string'?POSES[pose]:marche(pose),cap,typeof pose==='string'?pose:'m'+round(pose*8),o);
const ombreSol=(c,x,y,r)=>{for(let j=-r/3|0;j<=r/3;j++)for(let i=-r;i<=r;i++)if((i/r)**2+(j/(r/3))**2<=1)c.px(x+i,y+j,coul(Q.vide,1));};
export const CAP={bd:0,bg:PI/2,hg:PI,hd:3*PI/2};
// --- la planche
export function scene(t=0){t=mod(t,NT);const W=476,H=230,c=new Toile(W,H,P,VIDE),f=floor(t/3)%8;Object.keys(GENS).forEach((g,n)=>{const x=8+n*118,o=mod(t-n*9,48),pied=(r,X,Y)=>{ombreSol(c,X+r.ax,Y+r.ay,11);collerC(c,r.C,X,Y);};
    pied(enPied(g,['bras','tablette','poches','tasse'][n],n%2?CAP.bg:CAP.bd,{cligne:mod(o+20,48)<2}),x-6,2);pied(enPied(g,'livre',n%2?CAP.bd:CAP.bg),x+46,2);
    [CAP.bd,CAP.bg,CAP.hg,CAP.hd].forEach((d,k)=>{pied(enPied(g,mod(f+n*3+k*2,8)/8,d),x-17+k*28.5|0,84);});
    const pt=(L,X,m)=>{ombreSol(c,X+8,188,6);collerC(c,peindre(L.w,L.h,L.L,m),X,166,{teinte:true});};pt(petit(g),x+2);pt(petit(g,t/12+n*.3),x+26,n%2);pt(petit(g,t/12+.5,'dos'),x+50,n%2===0);pt(petit(g,t/12+.25),x+74,n%2===0);
    for(let i=0;i<5;i++)coller(c,loin(Object.keys(GENS)[(n+i)%4],mod(t/NT*3+i*.13,1)),x+8+i*18,214,{contour:false,ombre:6});});return c;}
/** La même personne, dans une pose à peine changée : un geste. n distingue l'état. */
export const geste=(g,pose,n,dif,cap=0,o={})=>corps(g,GENS[g],Q,{...POSES[pose],...dif},cap,pose+'~'+n,o);
/** Lire sa tablette : 0 lit, 1 touche l'écran, 2 relève à moitié la tête, 3 regarde devant, 4 cligne. */
export const lire=(g,n,cap,o)=>geste(g,'tablette',n,[{},{md:[7.6,1.2,32]},{tete:[.06,.18]},{tete:[.04,0]},{tete:[.04,0]}][n],cap,{...o,cligne:n===4});
export const LIRE='000110001100000222333333343333333322200000000000';
