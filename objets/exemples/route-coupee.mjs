// Le câble de Londres est coupé. Le colis passe par Madrid pour aller de New York à Paris.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const V=choix({ny:[10,58],lo:[-26,-12],ma:[26,4],pa:[4,-52]},{ny:[8,38],lo:[-30,-6],ma:[30,4],pa:[-2,-36]});
export default scene({u:[142,100],d:[86,92],h:64,n:8,suite:[0,0,1,2,3,3,4,5,6,7,7],debut:4,ms:190},(k,e)=>{const {ny,lo,ma,pa}=V,b=['ardoise',3];
 // New York : trois tours
 for(const [a,c,h,w] of [[-6,6,30,9],[4,-3,44,9],[-5,-5,36,8]]){k.b(ny[0]+a-w/2,ny[1]+c-w/2,0,ny[0]+a+w/2,ny[1]+c+w/2,h,['bal',3],{face:(u,v)=>mod(u-1,3)<1.6&&mod(v,4)<2.4&&v>2?['jaune',3,JAUNE]:null});}k.l([ny[0]+4,ny[1]-3,44],[ny[0]+4,ny[1]-3,54],.8,['acier',4]);
 // Londres : la tour de l'horloge
 k.b(lo[0]-6,lo[1]-6,0,lo[0]+6,lo[1]+6,30,['sable',2.4],{face:(u,v)=>mod(u,3)<1?['sable',1.6]:null});k.b(lo[0]-7,lo[1]-7,30,lo[0]+7,lo[1]+7,43,['sable',3.2],{face:(u,v)=>hypot(u-7,v-6.5)<4.6?(hypot(u-7,v-6.5)<1||abs(u-7)<.6&&v<6.5?['noir',0]:['blanc',5,JOUR]):null});k.f(lo[0],lo[1],9,1,43,56,['bal',2],{n:4});
 // Madrid : une porte à trois arches
 k.b(ma[0]-6,ma[1]-17,0,ma[0]+6,ma[1]+17,20,['sable',3.4],{face:(u,v)=>[[6,3],[17,4.4],[28,3]].some(([c,r])=>abs(u-c)<r&&v>9&&(v>12||hypot(u-c,v-12)<r))?['roc',1]:v<2?['sable',4]:null});k.b(ma[0]-5,ma[1]-6,20,ma[0]+5,ma[1]+6,26,['sable',3.4]);
 // Paris : la tour
 const g=k.M.g++,T=(z)=>z<16?13-z*.45:max(.8,5.8-(z-16)*.13);for(let z=0;z<52;z+=4)for(const [i,j] of [[1,1],[1,-1],[-1,1],[-1,-1]])k.l([pa[0]+i*T(z),pa[1]+j*T(z),z],[pa[0]+i*T(z+4),pa[1]+j*T(z+4),z+4],1.2,['noyer',3.4],{g});for(const [z,r] of [[14,8.4],[30,5.4]])k.b(pa[0]-r,pa[1]-r,z,pa[0]+r,pa[1]+r,z+2.4,['noyer',3.8]);k.l([pa[0],pa[1],50],[pa[0],pa[1],58],.8,['noyer',4]);
 // les câbles
 const bon=[[ny[0]+2,ny[1]-10,1.4],[ma[0],ma[1]+18,1.4]],bon2=[[ma[0],ma[1]-18,1.4],[pa[0]+6,pa[1]+14,1.4]];fil(k,bon,1.6,['vert',2.6,VERT]);fil(k,bon2,1.6,['vert',2.6,VERT]);
 fil(k,[[ny[0]-10,ny[1]-4,1.4],[ny[0]-10+(lo[0]-ny[0]+10)*.42,ny[1]-4+(lo[1]+8-ny[1]+4)*.42,1.4]],1.4,b);fil(k,[[lo[0],lo[1]+8,1.4],[lo[0]+(ny[0]-10-lo[0])*.36,lo[1]+8+(ny[1]-4-lo[1]-8)*.36,1.4]],1.4,b);fil(k,[[lo[0]+2,lo[1]-8,1.4],[pa[0]-8,pa[1]+12,1.4]],1.4,b);
 const cx=(ny[0]-10+lo[0])/2,cy=(ny[1]+lo[1]+4)/2;k.l([cx,cy,0],[cx,cy,choix(30,44)],1,['acier',4]);k.b(cx-1.5,cy-8,choix(30,44),cx+1.5,cy+8,choix(45,59),['rouge',2.8,ROUGE],{face:(u,v)=>ic(k,'croix',u,v,8,7.5,10)?['blanc',5,0xffffff]:null});
 const t=e/7,[p,q]=t<.5?bon:bon2,s=t<.5?t*2:t*2-1;colis(k,p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s,3,10,null,{mat:['cable',2.4,0xffb050]});});
