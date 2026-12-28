// Une forme longue (câble, tuyau, corde, racine) qui traverse plusieurs plans : air, dessous d'une surface, eau derrière une vitre, terre.
// Principe : la forme est UN tracé en volume, dessiné une seule fois. Les plans ne la redessinent pas, ils la teintent.
//   1. trajet()     : le tracé entier → des pixels, avec partout la même épaisseur et le même contour. Chaque pixel garde son point en volume.
//   2. bloc()       : ce que l'œil traverse pour atteindre un point : le plan d'entrée et la distance parcourue dans la matière.
//                     La vue suit la diagonale (1,1,1), donc cette distance est min(LX-X, LY-Y, HZ-Z), la même des deux côtés d'une arête.
//                     La teinte doit l'être aussi : si le décor derrière la vitre est voilé, la forme prend le voile du décor au même pixel.
//   3. continuite() : le contrôle. Il signale un trou dans le trait ou un saut de teinte de plus d'un palier.
const {round,floor,ceil,hypot,min,abs}=Math;

/** points : [[X,Y,Z]…] d'un bout à l'autre ; proj : la projection ; renflements : [{l,demi,rayon,nom}] placés à la longueur l (en pixels) du tracé.
 *  Rend {coeur, gaine, long} ; coeur et gaine : Map(indice de pixel → {p:[X,Y,Z], l, nom, e}) */
export function trajet(points,{proj,larg,haut,renflements=[],arrondi=round}){
  const E=points.map(p=>proj(...p)),L=[0];for(let i=1;i<E.length;i++)L.push(L[i-1]+hypot(E[i][0]-E[i-1][0],E[i][1]-E[i-1][1]));
  const coeur=new Map(),gaine=new Map(),dans=(x,y)=>x>=0&&y>=0&&x<larg&&y<haut;
  const pas=(f)=>{for(let i=1;i<E.length;i++){const n=ceil((L[i]-L[i-1])*4)+1;for(let k=0;k<=n;k++){const u=k/n,m=(a,b)=>a+(b-a)*u;f(m(E[i-1][0],E[i][0]),m(E[i-1][1],E[i][1]),points[i-1].map((v,j)=>m(v,points[i][j])),m(L[i-1],L[i]));}}};
  pas((x,y,p,l)=>{const X=arrondi(x),Y=arrondi(y),j=Y*larg+X;if(dans(X,Y)&&!coeur.has(j))coeur.set(j,{p,l,nom:null,e:0});});
  // un trait d'un pixel descend en diagonale, sans coude
  for(const j of [...coeur.keys()]){const h=[j-1,j+1].filter(k=>coeur.has(k)),v=[j-larg,j+larg].filter(k=>coeur.has(k));if(h.length===1&&v.length===1&&!coeur.has(3*j-h[0]-v[0]))coeur.delete(j);}
  if(renflements.length)pas((x,y,p,l)=>{const r=renflements.find(r=>abs(l-r.l)<r.demi);if(!r)return;for(let Y=floor(y-r.rayon);Y<=y+r.rayon;Y++)for(let X=floor(x-r.rayon);X<=x+r.rayon;X++){const e=hypot(X-x,Y-y),j=Y*larg+X;if(e>r.rayon||!dans(X,Y))continue;const o=coeur.get(j);if(!o||o.nom===null||e<o.e)coeur.set(j,{p,l,nom:r.nom,e,q:abs(l-r.l)});}});
  for(const [j,o] of coeur)for(const d of [1,-1,larg,-larg])if(!coeur.has(j+d)&&!gaine.has(j+d))gaine.set(j+d,o);
  return {coeur,gaine,long:L.at(-1)};}

/** un bloc de matière transparente, de l'origine à [LX,LY,HZ] : pour un point, le plan par où le regard entre et la distance parcourue dedans (0 : dehors) */
export const bloc=(LX,LY,HZ)=>(X,Y,Z)=>{const d=min(LX-X,LY-Y,HZ-Z);return {d:d>0?d:0,plan:d<=0?null:d===HZ-Z?'dessus':d===LX-X?'droite':'gauche'};};

/** palier(o,j) : le palier de teinte du pixel j du tracé ; vu(j) : faux s'il est caché, et c'est normal (devant lui passe un objet, une arête, de l'écume).
 *  Rend la liste des ruptures, vide si la forme est continue */
export function continuite({coeur},larg,palier,vu=()=>true){
  const S=[...coeur].filter(([,o])=>o.nom===null||o.e<.8).sort((a,b)=>a[1].l-b[1].l),R=[];
  // un trou : une partie du trait que rien ne relie au reste, même en diagonale
  if(S.length){const vus=new Set([S[0][0]]),F=[S[0][0]];while(F.length){const a=F.pop();for(const d of [-1,1,-larg,larg,-larg-1,-larg+1,larg-1,larg+1])if(coeur.has(a+d)&&!vus.has(a+d)){vus.add(a+d);F.push(a+d);}}const s=S.find(([a])=>!vus.has(a));if(s)R.push({trou:[s[0]%larg,floor(s[0]/larg)],l:round(s[1].l)});}
  for(let i=1;i<S.length;i++){const [a,A]=S[i-1],[b,B]=S[i];
    if(vu(a)&&vu(b)&&abs(palier(A,a)-palier(B,b))>1)R.push({saut:[palier(A,a),palier(B,b)],px:[b%larg,floor(b/larg)],l:round(B.l)});}
  return R;}

/** Le câble d'une scène du moteur iso, prêt à poser. points : le tracé entier en volume, y compris les passages cachés (sous terre, dans un mur) : c'est le volume qui les cache, pas nous.
 *  epais : 1 ou 2 pixels. contour : le trait sombre. marge : de combien le câble dépasse de ce qui le porte. palier(o,j) : la teinte du plan traversé. vu(j,o) : une règle de plus pour cacher. travers(j,o) : vrai si ce qui est devant laisse voir à travers (eau, vitre).
 *  Rend {long, pixels : [[j,o,rang]], bord : [[j,o]], ruptures(), caches()} ; o.l : la place le long du tracé, pour y faire courir une lumière d'un seul trait. */
export function cable(M,points,{epais=1,contour=true,marge=1.6,palier=()=>0,vu=()=>true,travers=()=>false}={}){
  const {W,H}=M,T=trajet(points,{proj:(...p)=>M.proj(...p),larg:W,haut:H,arrondi:floor}),voit=(j,o)=>(M.z[j]<=o.p[2]+marge||travers(j,o))&&vu(j,o),pixels=[],bord=[],pris=new Set();
  for(const [j,o] of T.coeur)if(voit(j,o)){pixels.push([j,o,0]);pris.add(j);}
  if(epais>1)for(const [j,o] of T.coeur)if(!T.coeur.has(j+W)&&voit(j,o)&&voit(j+W,o)){pixels.push([j+W,o,1]);pris.add(j+W);}
  if(contour)for(const [j,o] of pixels.slice())for(const d of [1,-1,W,-W])if(!pris.has(j+d)&&!T.coeur.has(j+d)&&voit(j+d,o)){pris.add(j+d);bord.push([j+d,o]);}
  return {long:T.long,pixels,bord,palier,ruptures:()=>continuite(T,W,palier,(j)=>voit(j,T.coeur.get(j))),
    caches:()=>{const R=[];let c=null;for(const [j,o] of [...T.coeur].sort((a,b)=>a[1].l-b[1].l))if(voit(j,o))c=null;else{if(!c)R.push(c={de:round(o.l),a:0,par:new Set()});c.a=round(o.l);c.par.add(M.grp[j]);}return R.map(q=>`${q.de}-${q.a} par ${[...q.par]}`);}};}
