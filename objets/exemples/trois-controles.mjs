// Un visiteur passe trois portes : le mur d'enceinte, le contrôle du badge, puis la porte à clé.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const PY=(e)=>choix([66,46,22,2,-22,-60],[46,33,15,0,-16,-43])[e];
export default scene({u:[146,102],d:50,h:58,n:6,suite:tenir([0,4],[1,3],[2,2],[3,3],[4,2],[5,8]),debut:16,ms:170},(k,e)=>{const p=choix([44,0,-42],[31,0,-29]);k.b(-15,choix(-72,-50),0,15,choix(72,50),3,['ardoise',2.6]);
 [['globe',['brique',2.2]],['gens',['blanc',4.6]],['cle',['jaune',2.4,0xc9a040]]].forEach(([i,c],j)=>{const y=p[j],ok=e>=[2,4,5][j],f=c[0]==='brique'?(u,v)=>mod(v,4)<.8||mod(u+(floor(v/4)%2)*4,8)<.8?['brique',1.2]:null:null;k.b(-15,y-4,3,-10,y+4,40,c,{face:f});k.b(10,y-4,3,15,y+4,40,c,{face:f});k.b(-15,y-4,40,15,y+4,48,c,{cote:null});
  k.b(15,y-11,26,17,y+11,46,ok?['vert',2,0x3fae7e]:['roc',1.6],{face:(u,v)=>ic(k,i,u,v,11,10,15)?['blanc',5,0xffffff]:null});});
 colis(k,0,PY(e),3,13,null,{mat:['rouge',2.8,ROUGE],h:12});});
