// Un téléphone propose trois mots pour finir la phrase : un LLM écrit de la même façon, morceau par morceau.
import * as A from '../atelier.mjs';const {Q,choix,mod,SOLS,lettre}=A,{floor,abs,hypot,PI,sin,cos}=Math;
const F=6,Y1=choix(290,152),L=choix(262,144),H=choix(144,140),X=choix(70,74),Z1=F+H,z1=choix(4,3),z2=choix(3,2),R=15;
const LIGNES=choix(['LE CHAT DORT','SUR LE'],['LE CHAT','DORT SUR','LE']),MOTS=['CANAPE','TOIT','LIT'],LM=choix([92,72,58],[54,38,28]),PASL=choix(29,20),HB=choix(68,68),YS=choix(74,74),HS=choix(24,18),KP=choix(24.6,13.2),KH=choix(17,14),ZK=choix(2,1),TOU=['AZERTYUIOP','QSDFGHJKLM'];
// l'accent de CANAPÉ, au-dessus du E
const mot=(t,u,v,z)=>lettre(t,u,v,z)||t==='CANAPE'&&v>=-1.6*z&&v<-z*.4&&u>=21*z&&u<22.6*z;
const dansR=(u,v,l,h,r)=>{const a=Math.max(r-u,0,u-l+r),b=Math.max(r-v,0,v-h+r);return u>=0&&v>=0&&u<l&&v<h&&hypot(a,b)<=r;};
export default A.atelier({etats:4,suite:A.tenir_([0,6],[1,3],[0,3],[1,3],[2,5],[3,14]),debut:2,ms:150,
 batir(M,e){SOLS.signe(M,F,'llm');const n=LIGNES.length,LE=L-10,HE=H-10;
  const ecran=(u,v)=>{
    // le message, dans sa bulle
    if(v<YS-3){const x=u-choix(18,12),i=floor((v-choix(14,9))/PASL),t0=choix(14,9)+(n-1)*PASL,x2=x-(LIGNES[n-1].length+1)*4*z1;
      if(e===3&&mot('CANAPE',x2,v-t0,z1))return [Q.rouge,3,0xff8a5c];if(e<3&&e!==1&&x2>=0&&x2<z1&&v-t0>-z1&&v-t0<6*z1)return [Q.rouge,3,0xff8a5c];
      if(i>=0&&i<n&&x>=0&&lettre(LIGNES[i],x,v-choix(14,9)-i*PASL,z1))return [Q.mer,1.4,0xfff4d8];
      return dansR(u-6,v-3,LE-12,HB-3,9)||(u>8&&u<18&&v>=HB-9&&v<HB+3&&u-8<HB+3-v+4&&u<18-(v-HB+3))?[Q.mer,6.4,0x2c5f8a]:[Q.blanc,5,0x1c2440];}
    // les trois suites proposées
    let a=choix(9,3);for(let k=0;k<3;k++){const b=LM[k],y=v-YS-3;if(dansR(u-a,y,b,HS,4)){const c=MOTS[k].length*4*z2-z2;
      return mot(MOTS[k],u-a-(b-c)/2,y-(HS-5*z2)/2-1,z2)?(k===0?[Q.blanc,5,0xffffff]:[Q.roc,1,0xfff4d8]):k===0?[Q.rouge,e>=2?2:3,e>=2?0xc42f2a:0xec5335]:[Q.blanc,2.6,0x4a5a86];}a+=b+choix(6,4);}
    // le clavier
    const y=v-YS-HS-7,j=floor(y/KH);if(y>=0&&j<2){const q=u-(LE-10*KP)/2,i=floor(q/KP),w=q-i*KP,t=y-j*KH;if(i>=0&&i<10&&w>1&&w<KP-1&&t<KH-2)return lettre(TOU[j][i],w-(KP-3*ZK)/2,t-(KH-2-5*ZK)/2,ZK)?[Q.roc,1.6,0xd8e2f5]:[Q.blanc,3,0x36446e];}
    return [Q.blanc,2,0x1c2440];};
  // la coque aux coins ronds
  const P=[[1,0,0,X],[-1,0,0,-X+12]];for(const [cy,cz,a0] of [[Y1-R,Z1-R,0],[Y1-L+R,Z1-R,PI/2],[Y1-L+R,F+R,PI],[Y1-R,F+R,1.5*PI]])for(let i=0;i<=5;i++){const a=a0+i*PI/10,m=[0,cos(a),sin(a)];P.push([...m,m[1]*cy+m[2]*cz+R]);}
  M.solide(P,({Y,Z,n:m,lum})=>{if(m[0]>.9){const u=Y1-Y,v=Z1-Z;if(!dansR(u-5,v-5,LE,HE,R-5))return [Q.roc,.6];return ecran(u-5,v-5);}return [Q.acier,lum*3.4];},{grp:1,mou:true});
 },lampes:()=>[{p:[[X+50,A.MY,120]],f:3.4,r:120}]});
