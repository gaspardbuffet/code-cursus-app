// Le navigateur demande l'adresse au DNS, la reçoit, puis demande la page au serveur, qui l'envoie.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[142,102],d:[84,90],h:60,n:12,suite:Array.from({length:12},(_,i)=>[i,i]).flat(),debut:14,ms:150},(k,e)=>{const m=floor(e/3),t=e%3,a=choix([10,48],[2,32]),d=choix([-26,-6],[-32,-4]),s=choix([8,-52],[18,-36]);
 portable(k,a[0]-6,a[1],(u,v,W,H)=>m===3&&t===2?(v<H*.5?['mer',5,0x8cd8e0]:lignes(k,u,v,4,H*.58,W-8,2,4)?['ardoise',3]:['blanc',5,JOUR]):hypot(u-W/2,v-H/2)<5&&hypot(u-W/2,v-H/2)>3?['ardoise',3]:['blanc',5,JOUR],{w:choix(46,36),h:30});
 // l'annuaire du DNS
 const q=en(k,d[0],d[1],0,1);q.b(-12,-15,0,12,15,3,['cable',1.6]);q.b(-11,-14,3,11.6,13,24,['blanc',4.6],{face:(u,v)=>mod(v,2)<.8?['lin',2.6]:null});q.b(-12,-15,24,12,15,27,['cable',1.6],{dessus:(u,v)=>mot(q,'DNS',u,v,15,12,max(1,round(k.s*1.2)))?['blanc',5,0xffffff]:null});q.b(-12,13,0,12,15,27,['cable',1.6]);
 serveur(k,s[0],s[1],e,{w:26,p:22,h:54});
 const A1=[a[0]+4,a[1]-choix(24,19),1.2],D1=[d[0]+13,d[1]+4,1.2],S1=[s[0]+4,s[1]+14,1.2];fil(k,[A1,D1],1.2,['ardoise',3]);fil(k,[[A1[0]+8,A1[1],1.2],S1],1.2,['ardoise',3]);
 const [p,r]=m<2?[A1,D1]:[[A1[0]+8,A1[1],1.2],S1],f=(m%2?2-t:t)/2*.7+.15;enveloppe(k,p[0]+(r[0]-p[0])*f+2,p[1]+(r[1]-p[1])*f,3,17,m%2?['vert',2,0x3fae7e]:['rouge',2.8,ROUGE]);});
