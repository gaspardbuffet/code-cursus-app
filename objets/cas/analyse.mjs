// Le plan de Soho, 1854 : chaque barre rouge est un décès, et elles se serrent autour de la pompe de Broad Street.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[150,100],d:[96,100],h:[70,62],n:5,suite:tenir([0,4],[1,3],[2,3],[3,3],[4,16]),debut:14,ms:160},(k,e)=>{const X=choix(46,48),Y=choix(74,48);
 // le plan : une feuille épaisse, les pâtés de maisons à peine relevés
 k.b(-X,-Y,0,X,Y,2,['blanc',4.6]);const xs=choix([[-41,-11],[11,41]],[[-43,-13],[13,43]]),ys=choix([[-69,-46],[-38,-13],[13,38],[46,69]],[[-43,-15],[15,43]]),L=[];
 xs.forEach(([a,b])=>ys.forEach(([c,d])=>{k.b(a,c,2,b,d,5,['lin',2.4],{dessus:(u,v)=>mod(u,(d-c)/4)<.7||abs(v-(b-a)/2)<.4?['lin',1.4]:['lin',3]});L.push([a,b,c,d]);}));
 // chaque décès est une barre rouge ; elles s'empilent près de la pompe
 const N=[4,10,18,28,40][e],P=[];for(const [a,b,c,d] of L)for(let x=a+3;x<b-1;x+=4.6)for(let y=c+3;y<d-1;y+=4.6)P.push([x,y,hypot(x,y*choix(.8,1))+hash(x,y)*choix(13,12)]);
 P.sort((a,b)=>a[2]-b[2]);const ordre=P.slice(0,40).map((p,i)=>[...p,hash(i,9)]).sort((a,b)=>a[3]-b[3]);for(let i=0;i<N;i++){const [x,y]=ordre[i];k.b(x-1.5,y-1.5,5,x+1.5,y+1.5,7.4,['rouge',3,ROUGE]);}
 // la pompe, en fonte noire
 const p=en(k,0,0,2,choix(1.25,1.15));p.f(0,0,7,7,0,1.4,['acier',3],{n:20});p.f(0,0,2.6,2.2,1.4,16,['roc',1.4],{n:12});p.f(0,0,3.6,3.6,14,16,['roc',2],{n:14});p.f(0,0,4,4.4,16,30,['roc',1.6],{n:14});p.f(0,0,5.4,5.4,30,32,['roc',2.2],{n:16});p.f(0,0,4,1,32,36,['roc',1.8],{n:14});p.o(0,0,38,1.8,['roc',2.4]);p.l([3,0,22],[10,0,21],1.3,['roc',2]);p.l([0,-4,28],[0,-12,20],1,['roc',2]);});
