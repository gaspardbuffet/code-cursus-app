// Les données : deux tables reliées par un numéro, une question en trois filtres, une moyenne tirée par une seule valeur.
import {m} from './pieces.mjs';const {floor,abs,hypot}=Math;
const TON=[['mer',4],['cable',2],['pull',2],['vert',2],['mer',5]];
export const PIECES={
  bases(k,e){e=floor(e);const LIEN=[2,0,3,1],NA=5,rang=(i)=>i<4?LIEN[i]:0;k.b(-20,-52,0,20,52,2,['vert',2.2]);
    const table=(y0,y1,n,col,cle,sel,num)=>{const L=y1-y0,h=n*7+7;k.b(-5,y0,2,-1,y1,2+h,['blanc',4.4],{mou:true,face(u,v){if(v<4.6)return ['roc',1];const r=floor((v-6)/7),q=(v-6)-r*7,on=r===sel;if(r<0||r>=n||q>5.6)return ['blanc',on?4.6:3.6];const c=cle<0?u>L-11&&u<L-2:u>2&&u<11;if(c)return k.t(num(r)+1,u,v,cle<0?L-6.5:6.5,6+r*7+2.8)?['noir',0]:['jaune',on?3:2,on?0xffe07a:0];if(on&&(u<1.2||u>L-1.2||q<.6||q>5))return ['jaune',2,0xffd060];const a=cle<0?u-3:u-14;for(const [i,[s,l]] of col.entries())if(a>=s&&a<s+l*(.6+.4*((r*7+i*3)%5)/4)&&q>1.4&&q<4.2)return [TON[(r+i*2)%5][0],TON[(r+i*2)%5][1]-(on?0:.4)];return ['blanc',on?5:4.4];}});return h;};
    const ha=table(9,51,NA,[[0,10],[13,12]],-1,e,rang),hb=table(-51,-10,4,[[0,11],[14,10]],1,LIEN[e],r=>r);
    const za=2+ha-6-e*7-2.8,zb=2+hb-6-LIEN[e]*7-2.8;k.l([1,10,za],[1,-11,zb],1,['jaune',3,0xffe07a]);},
  sql(k,e){e=floor(e);k.b(-15,-52,0,15,52,3,['roc',2],{dessus:(u,v)=>v<1.4||v>28.6?['vert',3]:null});
    const it=(x,y,r,h,p,feu)=>{k.b(x-3,y-3,3,x+3,y+3,3+h,r==='rouge'?['rouge',3,feu]:r==='mer'?['mer',4]:['vert',2.2]);if(p)k.f(x,y,1.7,1.7,3+h,5+h,['jaune',3,0xffe07a],{n:10});};
    const T=[['mer',6,0],['rouge',6,1],['vert',10,0],['rouge',11,0],['vert',6,1],['mer',11,0],['rouge',11,1],['mer',6,1],['rouge',6,0]];
    T.forEach(([r,h,p],i)=>it([-8,0,8][i%3],46-floor(i/3)*9,r,h,p));it(-6,12,'rouge',6,1);it(5,12,'rouge',11,0);it(-6,3,'rouge',11,1);it(5,3,'rouge',6,0);it(-5,-18,'rouge',11,0);it(5,-18,'rouge',11,1);
    k.b(-7,-49,3,7,-35,6,['jaune',2,e===3?0xf6b631:0]);k.b(-3,-45,6,3,-39,17,['rouge',3,0xff7a5a]);k.f(0,-42,1.7,1.7,17,19,['jaune',3,0xffe07a],{n:10});
    [[20,'rouge',3,0xff6a4a,0],[-7.5,'acier',4,0xc8d0f0,1],[-28,'jaune',3,0xffd860,2]].forEach(([y,r,l,feu,i])=>{const on=e===i;k.b(-17,y-1.6,0,-14,y+1.6,26,[r,l]);k.b(-17,y-1.6,24,17,y+1.6,30,[r,l,feu],{face:()=>[r,on?l:l-1,on?feu:0],cote:(u,v)=>on&&v>1.4&&v<4.6&&u>3&&u<31?[r,l,feu]:null});k.b(14,y-1.6,0,17,y+1.6,24,[r,l]);});},
  analyse(k,e){e=floor(e);const H=[5,6,7,8,9,10,[44,11,24,36][e]],moy=H.reduce((a,b)=>a+b)/7;k.b(-14,-52,0,16,52,2,['vert',2.2],{dessus:(u,v)=>v>26&&v<27.4?['jaune',2]:null});
    H.forEach((h,i)=>{const y=40-i*13.4;k.b(-8,y-4.6,2,2,y+4.6,2+h*.92,i===6?['rouge',3,0xff7a5a]:i===3?['jaune',2.6,0xffd060]:['mer',4.6],{face:(u,v)=>i===6&&v>2&&v<4?['blanc',5]:null});});
    for(const y of [50,-50])k.b(8,y-1.4,2,10.8,y+1.4,24,['acier',4]);
    k.b(8.4,-49,2+moy*.92-.8,10,49,2+moy*.92+.8,['rouge',3,0xff7a5a],{face:()=>['rouge',3,0xff6a4a]});k.b(8.4,-49,2+8*.92-.8,10,49,2+8*.92+.8,['jaune',3,0xffe07a],{face:()=>['jaune',3,0xffd860]});
    k.f(9.4,50,2.6,2.6,2+moy*.92-2,2+moy*.92+2,['rouge',3,0xff7a5a],{n:12});}};
