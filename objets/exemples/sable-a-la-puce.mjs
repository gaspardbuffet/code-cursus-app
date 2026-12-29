// Du sable, un lingot de silicium, une tranche couverte de puces, puis une puce dans son boîtier.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[188,142],d:[56,48],h:[66,54],n:1,ms:1000},(k)=>{const Y=choix([74,27,-20,-70],[52,17,-19,-58]),q=choix(1,.8),R=['rouge',3,ROUGE];
 // le tas de sable
 k.f(0,Y[0],19*q,12*q,0,7*q,['sable',2.6],{n:26});k.f(0,Y[0],12*q,3*q,7*q,17*q,['sable',3],{n:22});
 // le lingot : un cylindre et sa pointe
 k.f(0,Y[1],11*q,11*q,0,36*q,['acier',3.4],{n:30});k.f(0,Y[1],11*q,2.4*q,36*q,47*q,['acier',3.8],{n:30});k.f(0,Y[1],1.6*q,1.6*q,47*q,54*q,['acier',4],{n:10});
 // la tranche, couverte de puces ; l'une d'elles est rouge, comme celle du boîtier
 const r=21*q,p=choix(5.4,4.8);k.f(0,Y[2],r,r,0,2.4,['acier',3.6],{n:40,dessus:(a,b)=>{const i=round(a/p),j=round(b/p);return hypot(abs(i)*p+p/2,abs(j)*p+p/2)<r-.4?(abs(a-i*p)>p/2-.6||abs(b-j*p)>p/2-.6?['acier',4.4]:i===0&&j===-1?['rouge',3,ROUGE]:['mer',3.6]):['acier',4];}});
 // la puce
 puce(k,0,Y[3],0,choix(26,21),null);const w=choix(6,5);k.b(-w,Y[3]-w,4,w,Y[3]+w,5.4,['rouge',3,ROUGE]);
 for(const [a,b] of choix([[53,40],[14,2],[-42,-53]],[[35,27],[7,-1],[-36,-45]]))fleche(k,0,a,b,{l:choix(1.8,1.6),t:choix(4.4,3.8),mat:R});});
