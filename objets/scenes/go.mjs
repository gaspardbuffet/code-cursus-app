// Une cuisinière : quatre casseroles chauffent en même temps.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X0=26,X1=112,Y0=choix(56,22),Y1=choix(264,138),ZT=F+66,P=choix([[69,238,19,20],[69,186,21,26],[69,134,19,16],[69,82,21,30]],[[48,108,17,16],[92,110,16,12],[46,54,17,20],[90,52,16,12]]);
const RC=['rouge','jaune','mer','vert'];
export default A.atelier({etats:4,ms:210,suite:[0,1,2,3],
 batir(M,e){SOLS.signe(M,F,'go');for(const x of [X0+4,X1-12])for(const y of [Y0+4,Y1-12])M.solide(boite(x,y,F,x+8,y+8,F+6),mur('roc',2.4),{grp:1});
  const W=Y1-Y0,fo=choix(116,84),f0=(W-fo)/2;M.solide(boite(X0,Y0,F+6,X1,Y1,ZT),({Y,Z,n,lum})=>{if(n[2]>.5)return [Q.roc,2];if(n[0]<.5)return [Q.blanc,lum*4.4];const u=Y1-Y,v=ZT-Z;if(v>16&&v<18)return [Q.ecran,2];if(v<16){for(let i=0;i<4;i++){const c=W/2+(i-1.5)*choix(30,22),d=hypot(u-c,v-8);if(d<5.4)return d<4&&abs(u-c)<1.2&&v<8?[Q.blanc,5]:[Q.roc,2];}return [Q.blanc,3.8];}if(u>f0&&u<f0+fo&&v>30&&v<54){const a=u-f0,b=v-30;if(a<2||a>fo-2||b<2||b>22)return [Q.roc,1];return b>15&&b<17?[Q.acier,3,0xb08a50]:[Q.jaune,1.6+(b>8?.8:0),b>8?0xf0a850:0xc87a34];}return [Q.blanc,4];},{grp:2});
  barre(M,[X1+4,Y1-f0,ZT-24],[X1+4,Y0+f0,ZT-24],1.8,mur('acier',4.6),3);for(const y of [Y1-f0-4,Y0+f0+4])barre(M,[X1,y,ZT-24],[X1+4,y,ZT-24],1.4,mur('acier',3.6),4);
  P.forEach(([x,y,r,h],i)=>{M.solide(A.fut(x,y,r+1,r+1,ZT,ZT+2,22),mur('acier',2.4),{grp:10+i*8});for(let k=0;k<10;k++){const a=k/10*2*PI;M.solide(A.fut(x+(r-1)*cos(a),y+(r-1)*sin(a),1.8,1.8,ZT+2,ZT+5+mod(k+e,2),6),()=>[Q.mer,4,0x7ac8ff],{grp:11+i*8,sansOmbre:true});}
   const z=ZT+6,j=mod(e+i,4),s=[0,1.6,3,1.2][j];M.solide(A.fut(x,y,r,r,z,z+h,26),({Z,n,lum})=>[Q[RC[i]],Z>z+h-2.4?lum*5:lum*4],{grp:12+i*8});M.solide(A.fut(x,y,r+1,r+1,z+h+s,z+h+s+2.4,26),({n,lum})=>[Q[RC[i]],n[2]>.5?4.4:lum*4.6],{grp:13+i*8});M.solide(A.fut(x,y,3.4,3.4,z+h+s+2.4,z+h+s+7,12),mur('roc',3),{grp:14+i*8});
   for(const d of [-1,1])M.solide(boite(x-4,y+d*(r+3)-3.4,z+h-7,x+4,y+d*(r+3)+3.4,z+h-4),mur('roc',3),{grp:15+i*8});});
 },lampes:()=>[{p:[[155,A.MY-20,165]],f:4.4,r:130}]});
