// Une rangée de dominos : le plus petit tombe, et entraîne tous les autres, de plus en plus grands.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const N=choix(7,5),H=Array.from({length:N},(_,i)=>choix(14,18)*choix(1.28,1.38)**i),ANG=[0,.35,.8,1.12];
export default scene({u:[150,100],d:50,h:[78,82],n:N+3,suite:[...Array(8).fill(0),...Array.from({length:N+1},(_,i)=>i+1),...Array(7).fill(N+2)],debut:8+choix(3,2),ms:110},(k,e)=>{let y=choix(70,46);
 H.forEach((h,i)=>{const ep=h*.17,w=h*.52,pas=h*choix(.4,.36)+ep,av=e-1-i*.9,a=e===0?0:e===N+2?(i===N-1?1.3:1.02):max(0,min(i===N-1?1.3:1.02,av*.55)),c=i===0?['rouge',3,ROUGE]:['mer',i%2?3:4];
  // un domino penché vers la droite, autour de son arête basse
  const n=[0,-cos(a),-sin(a)],u=[0,-sin(a),cos(a)],p=[0,y-ep,0],d=(v)=>v[0]*(k.cx)+v[1]*(k.cy+p[1]*k.s)+v[2]*(k.z),s=k.s,g=k.M.g++;
  const F=[[1,0,0,k.cx+w/2*s],[-1,0,0,-k.cx+w/2*s],[...n,d(n)],[...n.map(v=>-v),-d(n)+ep*s],[...u,d(u)+h*s],[...u.map(v=>-v),-d(u)]];
  k.M.solide(F,(E)=>{if(E.n[0]>.9)return [Q[c[0]],E.lum*c[1]*.95];const t=(E.X-k.cx)/s,l=((E.Y-k.cy)/s-p[1])*u[1]+(E.Z-k.z)/s*u[2];return abs(E.n[1]*n[1]+E.n[2]*n[2])>.8&&(abs(l-h/2)<h*.02||hypot(abs(t)-w*.22,abs(l-h*.25)-0)<w*.1||hypot(t,l-h*.75)<w*.1)?[Q.blanc,4.8]:[Q[c[0]],E.n[2]>.5?c[1]+.4:E.lum*c[1]*.95];},{grp:g});y-=pas;});});
