// Échelle 2 : le corps en pied. Un squelette aux longueurs fixes, plié par les poses, vu par la caméra isométrique des scènes.
import {v,mel,modele,voir,nettoyer,plier,norme,dot} from './corps.mjs';
const {max,min,abs,sin,cos,PI,hypot,floor,round}=Math;
const PEAU=0,CHEV=1,HAUT=2,BAS=3,PIED=4,OBJ=5,OBJ2=6,MAN=7,W=56,H=72,CX=28,CY=64;
const rot=(p,a)=>[p[0]*cos(a)-p[1]*sin(a),p[0]*sin(a)+p[1]*cos(a),p[2]];
const CARR={lea:{ep:5.1,ha:3.7,r:.92},noor:{ep:5.2,ha:3.8,r:.95},sam:{ep:5.8,ha:3.5,r:1},paul:{ep:6.3,ha:3.6,r:1.1},max:{ep:6,ha:3.5,r:1.02}};
/** Une pose : bassin b, pieds pg/pd [avant, côté, hauteur, ouverture], mains mg/md, tr : torsion des épaules, pen : penché, tete [tourne, baisse]. f avant, l côté. */
export const POSES={
 bras:{b:[0,.9,27],inc:.7,pg:[1.8,-3.6,0,-.45],pd:[-.6,2.6,0,.25],mg:[4.6,3,31.6],md:[2.2,5.4,23],cg:[-.2,-1,-.6],tr:-.12,tete:[.3,-.02]},
 tablette:{b:[-.3,-.7,27],inc:-.6,pg:[-.4,-2.6,0,-.2],pd:[2.4,3.2,0,.4],mg:[7,-1.6,31],md:[7.2,2.6,33.4],tr:.08,pen:.6,tete:[.08,.34],objet:'tablette'},
 // debout, un câble débranché en mains : l'une présente la prise, l'autre tient la longueur
 cable:{b:[.1,.8,27],inc:.6,pg:[2.2,-3.5,0,-.35],pd:[-.4,2.8,0,.3],mg:[7.6,-3.4,24.6],md:[8.2,4.4,34.6],cg:[-.7,-1,-.5],cd:[-.4,1,-.7],tr:.06,pen:.3,tete:[.3,.2]},
 poches:{b:[.2,.9,27],inc:.7,pg:[2.6,-3.4,0,-.4],pd:[-.4,2.7,0,.3],mg:[2.2,-5,26.4],md:[2,5.4,26],cg:[-1,-.9,0],cd:[-1,.9,0],tr:.1,pen:-.5,tete:[-.42,.02]},
 tasse:{b:[-.2,-.9,27],inc:-.7,pg:[-.6,-2.8,0,-.25],pd:[2.2,3.8,0,.5],mg:[1.4,-5.2,27.4],md:[7,4,36.6],cg:[-.8,-1.4,0],tr:.14,pen:-.3,tete:[.36,-.04],objet:'tasse'},
 livre:{b:[-1,0,17.6],assis:true,pg:[14.6,-2.2,0,-.1],pd:[12.2,3.4,0,.16],mg:[9.6,-2.4,27.6],md:[9.6,2.8,27.4],tr:0,pen:-2,tete:[.06,.42],objet:'livre'},
 telephone:{b:[-1,0,17.6],assis:true,pg:[14.6,-2.2,0,-.1],pd:[12.2,3.4,0,.16],mg:[7.4,-2.7,29.6],md:[8.8,3.3,31.6],cg:[-.5,-.7,-.7],cd:[-.35,1,-.6],bras:[8.4,8],tr:0,pen:-1.6,tete:[.04,.4],objet:'telephone'}};
/** Un pas complet en huit temps : le talon pose, le corps passe, la pointe pousse. */
export const marche=(ph)=>{const pied=(u,l)=>{u=((u%1)+1)%1;if(u<.56){const k=u/.56;return [7.2-14.4*k,l,k>.8?(k-.8)*5:0,l*.03,k>.75?(k-.75)*2.2:k<.12?-.3:0];}const k=(u-.56)/.44;return [-7.2+14.4*k,l,1+3.4*sin(PI*k**.8),l*.03,.55-k*.9];},a=2*PI*ph;return {b:[.2,.5*sin(a),26.6+.5*cos(2*a+.6)],inc:.4*sin(a),pg:pied(ph,-1.8),pd:pied(ph+.5,1.8),mg:[-6*cos(a)+1.4,-6.2,25.4+1.4*abs(cos(a))],md:[6*cos(a)+1.4,6.2,25.4+1.4*abs(cos(a))],tr:.2*cos(a),pen:.8,tete:[0,.02]};};
/** o.ech : la taille du dessin. Le corps est recalculé à cette taille, jamais agrandi. */
const memo=new Map();
export function corps(g,c,Q,po,cap=0,cle='',o={}){const ECH=o.ech??1,k0=g+cle+cap+(o.cligne?1:0)+(ECH===1?'':'x'+ECH);if(cle&&memo.has(k0))return memo.get(k0);const s=CARR[g]??CARR.lea,q=s.r,P=[],T=(p)=>rot(p,cap),l=(m,a,b,r,t,k=0,x={})=>P.push({m,a:T(a),b:T(b),r,s:t,k,...x}),bo=(m,p,r,k=0,x={})=>P.push({m,a:T(p),b:T(p),r,s:r,k,...x});
  const mains=[],pieds=[];const b=po.b,inc=po.inc??0,pen=po.pen??0,tr=po.tr??0,hg=[b[0],b[1]-s.ha+1,b[2]+inc*.8],hd=[b[0],b[1]+s.ha-1,b[2]-inc*.8],cou=[b[0]+pen,b[1]*.45,b[2]+17.6],R1=(p)=>v(cou,rot(p,tr)),eg=R1([-.2,-s.ep,-2.6-inc*.7]),ed=R1([-.2,s.ep,-2.6+inc*.7]);
  // jambes
  for(const [h,p,gx] of [[hg,po.pg,po.gg],[hd,po.pd,po.gd]]){const [f,li,z,ou,fl=0]=p,ch=[f,li,z+3],[ge,cv]=plier(h,ch,12.2,12,gx??[1,ou*.9,po.assis?.6:0]),d=[cos(ou),sin(ou)],bas=(t)=>[cv[0]+d[0]*t,cv[1]+d[1]*t,cv[2]-1.5-fl*t*.55];
    l(BAS,h,ge,3*q,2.45*q,1.2);l(BAS,ge,mel(ge,cv,.9),2.4*q,1.9*q,1);l(PEAU,mel(ge,cv,.8),cv,1.35,1.2);l(PIED,bas(-1.2),bas(3.4),1.65,1.3,.6);pieds.push({p:T(bas(1.1)),leve:z>.6});l(PIED,mel(ge,cv,.97),bas(.6),1.5,1.5,.8);}
  l(BAS,hg,hd,3.2*q,3.2*q,1.5);
  // buste
  const po2=mel(cou,[0,0,0],0),poi=[cou[0]+.1,cou[1],cou[2]-6],bs=v(b,[0,0,1.2]);l(HAUT,mel(eg,ed,.24),mel(eg,ed,.76),2.8*q,2.8*q,2);l(HAUT,poi,v(poi,[.3,0,-1]),4.2*q,4.2*q,3);l(HAUT,v(poi,rot([.3,-1.9*q,0],tr)),v(poi,rot([.3,1.9*q,0],tr)),3.4*q,3.4*q,3);l(HAUT,poi,v(bs,[0,0,1]),3.7*q,3.5*q,3);l(HAUT,v(bs,[0,-1.6,0]),v(bs,[0,1.6,0]),3.5*q,3.5*q,2);
  // bras : épaule, coude, main
  for(const [e,m,ck,d] of [[eg,po.mg,po.cg,-1],[ed,po.md,po.cd,1]]){const [co,ma]=plier(e,m,po.bras?.[0]??7.6,po.bras?.[1]??7.4,ck??[-1,d*.35,-.35]);l(MAN,e,co,2.1*q,1.7*q);l(MAN,co,mel(co,ma,.8),1.7*q,1.4*q,.5);const u=norme([ma[0]-co[0],ma[1]-co[1],ma[2]-co[2]]);mains.push({p:T(v(ma,u,.9)),ecart:hypot(ma[0]-m[0],ma[1]-m[1],ma[2]-m[2]),haute:m[2]>b[2]+1});l(PEAU,mel(co,ma,.86),v(ma,u,1),1.25,1.35,.6);if(!po.objet)l(PEAU,v(ma,u,.6),v(ma,[u[0]*1.8+.5,u[1]*1.8-d*.3,u[2]*1.8]),1.15,.8,.6);}
  // tête : crâne, visage, mâchoire, nez, oreilles
  const [ty,tp0]=po.tete??[0,0],tp=tp0*.8-.3,tc=v(cou,[1+tp*1.6,0,6.9-tp*.8]),R=[[cos(ty)*cos(tp),sin(ty)*cos(tp),-sin(tp)],[-sin(ty),cos(ty),0],[cos(ty)*sin(tp),sin(ty)*sin(tp),cos(tp)]],Rm=R.map(e=>rot(e,cap)),t=([f,i,z])=>v(v(v(tc,R[0],f),R[1],i),R[2],z),el=(m,p,e,k=0,x={})=>P.push({m,c:T(t(p)),e,R:Rm,k,...x});
  l(PEAU,v(cou,[0,0,-1.6]),v(tc,[-1.4,0,-4]),1.9*q,1.9*q);el(PEAU,[-.4,0,1.2],[6,5.5,5.8]);el(PEAU,[1.4,0,-2.2],[4.2,4.2,4.4],2.4);el(PEAU,[3,0,-5],[1.9,2,1.5],2);el(PEAU,[5.9,0,-1.5],[1.1,.8,1],.8);for(const d of [-1,1])el(PEAU,[-.6,d*5.4,-.8],[1.1,.8,1.7],.5);
  const creux=(p,e)=>el(CHEV,p,e,0,{creux:true}),co=c.coiffe;
  if(co==='long'){el(CHEV,[-.8,0,1.5],[6.9,6.5,6.7]);creux([6.8,0,-2.2],[5.4,4.7,7.4]);const m=(a,b,r,z,k=1.4)=>l(CHEV,t(a),t(b),r,z,k);m([-3.2,0,-1],[-4.6,0,-12],5.2,3.6,3);m([-3.4,0,-9],[-3.4,.6,-15],3.8,1.8,3);for(const d of [-1,1]){m([1.4,d*5.4,1],[.4,d*5.6,-6.4],1.7,1.6);m([.4,d*5.6,-6.4],[1.6,d*5,-12.6],1.6,.6);m([3.6,d*1,6.2],[3,d*5.2,1.6],1.6,1.4);}}
  if(co==='chignon'){el(CHEV,[-.7,0,1.4],[6.6,6.1,6.4]);creux([6.8,0,-2],[5.8,5.6,7.4]);el(CHEV,[-5.6,0,6],[3.3,3.3,3.1]);}
  if(co==='boucles'){el(CHEV,[-1,0,1.8],[6.7,6.4,6.6]);creux([6.8,0,-2.6],[5.6,5.6,7.4]);for(let i=0;i<42;i++){const h=1-1.3*i/41,a=i*2.39996,r=Math.sqrt(max(0,1-h*h)),x=r*cos(a),y=r*sin(a);if(x>.3&&h<.62)continue;el(CHEV,[-1+x*7,y*6.8,1.8+h*6.9],[2,2,2]);}}
  if(co==='court'){el(CHEV,[-.7,0,1.6],[6.5,6,6.3]);creux([6.8,0,-2.8],[5.6,6,7.4]);creux([-2,0,-7],[9,9,5]);for(const [y,z] of [[-2.6,6.4],[0,7.2],[2.4,6.6]])l(CHEV,t([-1,y*.7,6]),t([4.8,y+.6,z]),2.1,.9,1);}
  // ce que les mains tiennent
  if(po.objet==='tablette')P.push({m:OBJ,c:T([8.4,.6,33.4]),q:[.35,4.4,3],r:.2,R:[[.8,0,-.6],[0,1,0],[.6,0,.8]].map(e=>rot(e,cap))});
  if(po.objet==='telephone'){const [cf,cz,ci]=po.tel??[10.2,32,.42],ct=[cf,0,cz],n=norme([-ci,0,.9]);P.push({m:OBJ,c:T(ct),q:[.35,2.5,3.9],r:.25,R:[n,[0,1,0],[n[2],0,-n[0]]].map(e=>rot(e,cap))});P.push({m:OBJ2,c:T(v(ct,n,.5)),q:[.3,1.9,3.2],r:.05,R:[n,[0,1,0],[n[2],0,-n[0]]].map(e=>rot(e,cap))});}
  if(po.objet==='tasse'){const q=po.tasse??[8.6,4,37];l(OBJ,q,v(q,[0,0,2.6]),1.5,1.5);}
  if(po.objet==='livre')for(const d of [-1,1]){const n=norme([-.75,-d*.42,.55]),y=[.36*-d*-1,.93*1,0],Y0=norme([d*.42,1,0]),Z0=norme([n[1]*Y0[2]-n[2]*Y0[1],n[2]*Y0[0]-n[0]*Y0[2],n[0]*Y0[1]-n[1]*Y0[0]]);P.push({m:OBJ,c:T([11.4-.6,d*2.6,30]),q:[.3,2.6,3.6],r:.15,R:[n,Y0,Z0].map(e=>rot(e,cap))});P.push({m:OBJ2,c:T(v([11.4-.6,d*2.5,30],n,.55)),q:[.3,2.2,3.1],r:.1,R:[n,Y0,Z0].map(e=>rot(e,cap))});}
  // la caméra : un pixel d'écran, une droite (1,1,1)
  const W=round(56*ECH),H=round(72*ECH),CX=round(28*ECH),CY=round(64*ECH),dir=norme([-1,-1,-1]),L=norme([.66,.04,.76]),f=modele(P),G=voir(f,W,H,(x,y)=>{const a=(x-CX)/ECH,d=(y-CY)/ECH,e=88;return [d+a/2+e,d-a/2+e,e];},dir,L,{loin:230});
  const C=Array.from({length:H},()=>Array(W).fill(null)),M=[c.peau,c.cheveux,c.haut,c.bas,c.pieds,['roc',1],['blanc',4],c.sous??c.haut];if(po.objet==='tasse')M[OBJ]=['blanc',4];if(po.objet==='livre')M[OBJ]=['rouge',3];if(po.objet==='telephone'){M[OBJ]=['rouge',2];M[OBJ2]=['ecran',1];}
  for(let i=0;i<W*H;i++){const h=G[i];if(!h)continue;const d=dot(h.n,L),p=rot(h.p,-cap);let [r,t0]=M[h.m],t=h.o||d<.12?-1:d>.86?1:0;if(h.m===PEAU&&!h.o&&d>.3&&t<1)t=0;
    if(h.m===HAUT||h.m===MAN){const u=p[2]-cou[2],bras=abs(p[1]-cou[1])>s.ep-.4&&true,prox=hypot(p[0]-poi[0],(p[1]-poi[1])*.75);const surBuste=h.m===HAUT;
      if(c.gilet){if(surBuste)if((p[0]>cou[0]+1.4&&abs(p[1]-cou[1])<1.1)){[r,t0]=c.sous;}else if(u<-8.4&&u>-10.6){r='blanc';t0=4;}}
      if(c.raies&&((floor(-u)%4)+4)%4===1&&u<-3){r='blanc';t0=3;}
      if(c.capuche&&u>-3.2&&prox<5)t-=.8;if(p[2]<b[2]-1.6&&surBuste&&!c.gilet)t-=.7;}
    if(h.m===PIED&&p[2]<1.15&&!(po.pg[2]>0&&0)){r='blanc';t0=3;t=0;}
    if(h.m===OBJ&&po.objet==='tablette'&&h.n[2]>.3){r='mer';t0=6;t=0;}
    if(h.m===OBJ&&po.objet==='tasse'&&h.n[2]>.8){r='terre';t0=1;t=0;}
    if(h.m===OBJ2&&po.objet==='telephone')t=0;C[i/W|0][i%W]=[r,t0+t];}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const h=G[j*W+i];if(!h)continue;for(const [a,b] of [[1,0],[-1,0],[0,-1],[0,1]]){const q=i+a>=0&&i+a<W?G[(j+b)*W+i+a]:null;if(q&&h.t-q.t>(h.m===q.m?2.4:1.5)){const k=C[j][i];C[j][i]=[k[0],max(0,k[1]-(h.t-q.t>4?2:1.2)),1];break;}}}
  let N=nettoyer(C,W,H,2);
  // les yeux : posés sur le vrai visage, visibles seulement s'il nous regarde
  const oeil=(d)=>{const p=T(t([5.2,d*2.5,-.6])),n=rot(v([R[0][0],R[0][1],R[0][2]],R[1],d*.42),cap);if((n[0]+n[1]+n[2])<.3)return;const x=floor(CX+(p[0]-p[1])*ECH),y=floor(CY+((p[0]+p[1])/2-p[2])*ECH),h=G[y*W+x];if(!h||h.m!==PEAU)return;if(o.cligne||po.objet==='livre'||(po.objet==='telephone'&&!po.leve)){const s=[c.peau[0],0];N[y][x]=s;const e=cap>1?-1:1;if(G[y*W+x+e]?.m===PEAU)N[y][x+e]=s;return;}N[y][x]=['noir',0];N[y+1][x]=[c.oeil[0],c.oeil[1]];if(ECH>1.3){N[y-1][x]=['noir',0];for(const q of [-1,0,1])if(G[(y+q)*W+x+1]?.m===PEAU)N[y+q][x+1]=N[y+q][x];}};oeil(-1);oeil(1);
  N=N.map(l=>l.map(k=>k&&[Q[k[0]],k[1]]));const ici=(o)=>({...o,x:CX+(o.p[0]-o.p[1])*ECH,y:CY+((o.p[0]+o.p[1])/2-o.p[2])*ECH}),r={w:W,h:H,C:N,ax:CX,ay:CY,ech:ECH,objet:po.objet,mat:G.map(h=>h?h.m:-1),prof:G.map(h=>h?h.t:1e9),mains:mains.map(ici),pieds:pieds.map(ici)};if(cle)memo.set(k0,r);return r;}
