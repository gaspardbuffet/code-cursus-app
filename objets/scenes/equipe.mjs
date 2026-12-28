// Une relecture : l'un a écrit la modification, l'autre la lit avant de l'accepter. À l'écran, une ligne enlevée, deux ajoutées.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,ecran,geste,poserGens,GENS,corpsOmbre,cable}=A,{floor,abs,PI,hypot}=Math;
const F=7,Y0=choix(98,30),Y1=choix(222,130),X=44,Z0=F+44;
GENS.ines={peau:['peauB',3],teint:'hale',oeil:['noir',0],cheveux:['roc',.8],coiffe:'chignon',haut:['mer',3],bas:['lin',2],pieds:['rouge',3],l:0};
const S1=[86,choix(236,126),F],S2=[86,choix(126,58),F];
const code=(e)=>(u,v)=>{const g=(r,n,f)=>[Q[r],n,f],W=Y1-Y0-6;if(v<6)return g('ardoise',1,0x3a3f5c);const l=floor((v-9)/6),b=mod(v-9,6),sig=l===3?'-':l===4||l===5?'+':'';const f=[.5,.7,.62,.66,.74,.5,.56,.36,.6][l];if(l<0||l>8||v<9)return g('roc',.5,0x1c1f38);const fond=sig==='-'?g('rouge',.6,0x5a1c2c):sig==='+'?g('vert',.9,0x1c5a4c):g('roc',.5,0x1c1f38);if(b<1||b>4)return fond;
  if(u>3&&u<8&&sig)return (abs(b-2.5)<.8)||(sig==='+'&&abs(u-5.5)<.8)?(sig==='-'?g('corail',2,0xff9088):g('vert',3,0xa6f0b8)):fond;const d=12+[0,6,6,12,12,12,6,0,6][l];if(b>1&&b<4&&u>d&&u<W*f+d*.4&&hash(floor(u/5),l,2)>.16)return sig==='-'?g('corail',2,0xff9088):sig==='+'?g('vert',3,0xa6f0b8):g(l%3===0?'jaune':'bal',l%3===0?2:4,l%3===0?0xf6c860:0x9cc0e0);
  if(e>=3&&hypot(u-W+16,v-34)<6)return abs(u-W+16-1)+abs(v-34)<0?0:((u-W+16)>-4&&(abs((v-34)-(u-W+16)-1.4)<1&&u-W+16<0||abs((v-34)+(u-W+16)-1)<1.2&&u-W+16>=-1))?g('blanc',5,0xffffff):g('vert',2,0x50d090);return fond;};
export default A.atelier({etats:5,suite:A.tenir_([0,8],[1,8],[0,3],[2,1],[0,5],[3,14],[4,1],[3,5]),debut:26,ms:150,
 batir(M,e){SOLS.signe(M,F,'equipe');
  M.solide(boite(X-22,Y0-choix(14,8),Z0-5,X+26,Y1+choix(14,8),Z0-2),({n,lum})=>[Q.noyer,n[2]>.5?4:lum*4],{grp:10});for(const y of [Y0-choix(6,2),Y1+choix(2,-2)])M.solide(boite(X-12,y,F,X+14,y+4,Z0-5),mur('acier',3.4),{grp:11});
  ecran(M,X,Y0+4,Y1-4,Z0+6,Z0+70,(u,v,q)=>code(e)(u,v),{r:'acier',base:Z0-2});
  M.solide(boite(X+8,(Y0+Y1)/2-22,Z0-2,X+21,(Y0+Y1)/2+22,Z0),({X:x,Y:y,n,lum})=>n[2]>.5&&(mod(x,4)<1||mod(y,4)<1)?[Q.acier,1.4]:[Q.blanc,lum*4],{grp:12});
  for(const [p,h] of [[S1,80],[S2,80]])corpsOmbre(M,p,h);},
 poser(M,e){poserGens(M,S1,geste('sam','tasse',e===1?1:0,e===1?{tete:[-.1,.1]}:{tete:[-.35,-.02]},PI*1.5,{ech:1.25,cligne:e===2}),{avance:3});poserGens(M,S2,geste('ines','tablette',e>2?2:e===1?1:0,[{tete:[.1,.3]},{md:[7.6,1.2,32]},{tete:[.16,-.04]}][e>2?2:e===1?1:0],PI*.86,{ech:1.25,cligne:e===4}),{avance:3});},
 lampes:()=>[{p:[[X+90,A.MY-40,170]],f:4.4,r:115}]});
