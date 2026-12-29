// Une puce ouverte : au centre, le silicium et ses quartiers de circuits, relié par des fils d'or aux pattes du boîtier. Une lumière parcourt le silicium.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
// Le plan du silicium : [u0, v0, u1, v1, matière, niveau, pas du motif], sur 40 × 40
const ZONES=[[0,0,17,12,'pull',2,2],[18,0,40,12,'mer',4,3],[0,13,9,27,'vert',2.4,2],[10,13,19,27,'mer',3,3],[20,13,29,27,'mer',3,3],[30,13,40,27,'pull',2.4,2],[0,28,24,40,'jaune',2,2],[25,28,40,40,'vert',3,3]];
export default scene({u:[128,100],d:[128,100],h:[42,42],n:8,suite:[0,1,2,3,4,5,6,7],debut:3,ms:260},(k,e)=>{const a=choix(46,36),d=choix(29,22),n=choix(9,7);
 // les pattes
 const g=k.M.g++;for(let i=0;i<n;i++){const q=-a+(i+.5)*2*a/n,m=['acier',3.6];for(const s of [-1,1]){k.b(q-1.8,s>0?a:-a-7,4,q+1.8,s>0?a+7:-a,6,m,{g});k.b(q-1.8,s>0?a+5:-a-7,0,q+1.8,s>0?a+7:-a-5,4,m,{g});k.b(s>0?a:-a-7,q-1.8,4,s>0?a+7:-a,q+1.8,6,m,{g});k.b(s>0?a+5:-a-7,q-1.8,0,s>0?a+7:-a-5,q+1.8,4,m,{g});}}
 // le boîtier, et sa cuvette dorée
 const c=d+9;k.r(-a,-a,2,a,a,10,3,['roc',2.2],{dessus:(u,v)=>{const x=abs(u-a),y=abs(v-a),m=max(x,y);if(hypot(u-8,v-2*a+8)<2.6)return ['roc',.8];return m<c?(m>c-1.2?['roc',.8]:m>d+4&&mod((x>y?v:u),4)<2.4?['jaune',3]:['roc',1.2]):null;}});
 // le silicium
 k.b(-d,-d,10,d,d,13,['ardoise',3],{dessus:(u,v)=>{const U=u*40/(2*d),V=v*40/(2*d);for(let i=0;i<8;i++){const [x0,y0,x1,y1,r,l,p]=ZONES[i];if(U>=x0+.6&&U<x1-.4&&V>=y0+.6&&V<y1-.4){const on=i===e,t=mod(floor(U*1.2),p)<1||mod(floor(V*1.2),p+1)<1;return [r,l+(on?1.6:0)+(t?-.9:.2),on?0xffe8a0:t?0x3a4a7a:{pull:0xb84266,mer:0x2a86c0,vert:0x3a9a78,jaune:0xd89a34}[r]];}}return ['roc',1];}});
 // les fils d'or
 const f=choix(7,5);for(let i=0;i<f;i++){const q=-d+(i+.5)*2*d/f;for(const s of [-1,1])for(const x of [0,1]){const p=(r,z)=>x?[s*r,q,z]:[q,s*r,z];const h=k.M.g++;k.l(p(d-1.4,13),p(d+2.2,16.4),.55,['jaune',3.4,JAUNE],{g:h});k.l(p(d+2.2,16.4),p(d+6,10.4),.55,['jaune',3.4,JAUNE],{g:h});}}});
