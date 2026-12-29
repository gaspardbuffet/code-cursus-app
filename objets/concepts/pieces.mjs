// Les pièces à taille variable. Une pièce est dessinée une fois, dans son propre repère, centré, d'environ 60 × 105 × 45 unités ; la grande scène la pose en petit, le zoom la reprend de près.
// u et v, sur une face : la distance depuis le coin haut gauche, en unités de la pièce.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,hash,lettre,rondes,cable,LX,LY,PAVE}=A,{floor,abs,hypot,min,max,round}=Math;
export const F=9;
/** une matière : dessus au niveau k, côtés selon la lumière. feu : la couleur qu'elle garde la nuit, sur le dessus */
export const m=(r,k,feu)=>({n,lum})=>[Q[r],n[2]>.5?k:lum*k*.95,n[2]>.5?feu:0];
export const kit=(M,cx,cy,z,s)=>{const K=s>=2?2:1,h=(v)=>z+v*s,g0=()=>M.g++;
  // peindre : face (vers +X), cote (vers +Y) et dessus reçoivent (u, v) et rendent une matière, ou rien
  const peint=(mat,x0,y0,x1,y1,z1,o)=>{const base=typeof mat==='function'?mat:m(...mat);if(!o.face&&!o.dessus&&!o.cote)return base;return (e)=>{const {n,X,Y,Z}=e;let r=null;if(n[0]>.5)r=o.face?.((cy+y1*s-Y)/s,(h(z1)-Z)/s,e);else if(n[2]>.5)r=o.dessus?.((cy+y1*s-Y)/s,(X-cx-x0*s)/s,e);else if(n[1]>.5)r=o.cote?.((X-cx-x0*s)/s,(h(z1)-Z)/s,e);return r?[Q[r[0]],r[1]-(n[2]>.5&&e.o?1:0),r[2]]:base(e);};};
  const k={s,K,M,cx,cy,z,texte:s>=.6,
    b(x0,y0,z0,x1,y1,z1,mat,o={}){M.solide(boite(cx+x0*s,cy+y0*s,h(z0),cx+x1*s,cy+y1*s,h(z1)),peint(mat,x0,y0,x1,y1,z1,o),{grp:o.g??g0(),mou:o.mou});},
    r(x0,y0,z0,x1,y1,z1,ray,mat,o={}){M.extrude(rondes(cx+x0*s,cy+y0*s,cx+x1*s,cy+y1*s,ray*s),h(z0),h(z1),peint(mat,x0,y0,x1,y1,z1,o),{grp:o.g??g0()});M.solide(boite(cx+x0*s+1,cy+y0*s+1,h(z0),cx+x1*s-1,cy+y1*s-1,h(z1)),()=>[0,0],{invisible:true});},
    f(x,y,r0,r1,z0,z1,mat,o={}){const b=typeof mat==='function'?mat:m(...mat);M.solide(fut(cx+x*s,cy+y*s,r0*s,r1*s,h(z0),h(z1),o.n??(r0*s>14?36:16)),o.dessus?(e)=>{const r=e.n[2]>.5&&o.dessus((e.X-cx)/s-x,(e.Y-cy)/s-y,e);return r?[Q[r[0]],r[1]-(e.o?1:0),r[2]]:b(e);}:b,{grp:o.g??g0(),mou:o.mou});},
    o(x,y,zz,r,mat,o={}){const [c,l,f]=mat;A.boule(M,cx+x*s,cy+y*s,h(zz),Array.isArray(r)?r.map((q)=>q*s):r*s,({lum})=>[Q[c],l*.35+lum*l*.8,f],{grp:o.g??g0()});},
    l(a,b,r,mat,o={}){A.barre(M,[cx+a[0]*s,cy+a[1]*s,h(a[2])],[cx+b[0]*s,cy+b[1]*s,h(b[2])],max(.7,r*s),typeof mat==='function'?mat:m(...mat),o.g??g0());},
    roue(x,y,zz,R,r,mat,o={}){A.roue(M,[cx+x*s,cy+y*s,h(zz)],R*s,max(.7,r*s),typeof mat==='function'?mat:m(...mat),o);},
    /** du texte, centré en (uc, vc) */
    t(txt,u,v,uc,vc,K1=K){if(s<.6)return false;txt=String(txt);return lettre(txt,(u-uc)*s+(4*txt.length-1)*K1/2,(v-vc)*s+2.5*K1,K1);},
    /** une ligne de texte évoquée : un trait */
    tr:(u,v,u0,v0,l,e=1.6)=>u>=u0&&u<u0+l&&v>=v0&&v<v0+e};
  return k;};
const LAMPE=()=>[{p:[[140,A.MY-choix(40,20),175]],f:4.6,r:choix(135,115)}];
/** Le zoom d'une étape : la pièce, seule et de près. n : le nombre d'états ; tenue : la durée de chacun */
export const zoom=(partie,piece,{n=4,tenue=10,ms=130,s=choix(2.4,1.42),x=choix(76,76),y=A.MY,poser=null,etats=null}={})=>A.atelier({etats:n,suite:etats??Array.from({length:n*tenue},(_,i)=>floor(i/tenue)),ms,
  batir(M,e){piece(kit(M,x,y,F,s),e*4/n,true);},poser,lampes:LAMPE});
