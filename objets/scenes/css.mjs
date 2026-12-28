// La même page sur trois écrans : le même contenu, chaque fois rangé à la bonne largeur.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,hash,SOLS,ecran,rondes}=A,{floor,abs,hypot,min}=Math;
const F=9;
// les morceaux : un titre, une photo de tarte, trois blocs de texte. cols : le nombre de colonnes
const page=(W,H,cols,s=0)=>(u,v)=>{const g=(r,n,f)=>[Q[r],n,f],fond=g('blanc',4,0xece6da),m=4;v+=s;if(v-s<6)return u>m&&u<m+14&&v-s>2&&v-s<5?g('blanc',5,0xffffff):g('rouge',2,0xc83c2c);
  const L=W-2*m,x=u-m;let y=v-10;if(x<0||x>=L)return fond;const photo=(a,b,w,h)=>{const d=hypot((a-w/2)*1,(b-h/2)*(cols>1?1:1.05)),R=min(w,h)*.42;if(d<R)return d>R*.82?g('cuivre',2,0xc87a34):mod(floor(a/3)+floor(b/3),3)===0?g('jaune',3,0xffe08a):g('cuivre',3,0xf0a850);return g('sauge',3,0x7a9a80);},txt=(a,b,w,n,k)=>{const l=floor(b/5);return b>=0&&l<n&&mod(b,5)<2&&a<w*(l===n-1?.6:.96)&&hash(floor(a/4),l,k)>.12?g('ardoise',2,0x8a90a8):fond;},titre=(a,b,w)=>b>=0&&b<5&&a<w?g('roc',1,0x34345a):fond;
  if(cols===3){const h=30;if(y<h){if(x<L*.46)return y<0?fond:photo(x,y,L*.46,h);const a=x-L*.46-5;return a<0||y<0?fond:y<8?titre(a,y,L*.4):txt(a,y-11,L*.48,4,1);}y-=h+6;const w=(L-10)/3,c=floor(x/(w+5)),a=mod(x,w+5);if(a>w||y<0)return fond;return y<4?(a<w*.7?g('rouge',3,0xff6a48):fond):txt(a,y-7,w,3,c+2);}
  if(cols===2){if(y<0)return fond;if(y<7)return titre(x,y,L*.7);y-=9;if(y<26)return y<0?fond:photo(x,y,L,26);y-=31;const w=(L-5)/2,c=floor(x/(w+5)),a=mod(x,w+5);if(a>w||y<0)return fond;return y<3.6?(a<w*.7?g('rouge',3,0xff6a48):fond):txt(a,y-6.4,w,7,c+2);}
  if(y<0)return fond;if(y<6)return titre(x,y,L*.9);y-=8;if(y<20)return y<0?fond:photo(x,y,L,20);y-=24;const k=floor(y/21),b=mod(y,21);if(y<0||k>2)return fond;return b<3.4?(x<L*.6?g('rouge',3,0xff6a48):fond):txt(x,b-6,L,3,k+2);};
export default A.atelier({etats:5,suite:A.tenir_([0,12],[1,1],[2,1],[3,1],[4,10],[3,1],[2,1],[1,1]),ms:140,
 batir(M,e){SOLS.signe(M,F,'css');const s=e*3;
  // le grand écran
  const y0=choix(178,0)+0;const T=choix([[46,140,260,94,1]],[[34,42,150,86,1]]);
  for(const [x,a,b,h] of T)ecran(M,x,a,b,F+16,F+16+h-choix(8,10),page(b-a-6,h,3),{r:'acier',base:F});
  // la tablette et le téléphone, debout sur leur chevalet
  const pose=(x,a,b,h,cols,g)=>{const l=b-a;M.solide(boite(x-14,(a+b)/2-7,F,x+2,(a+b)/2+7,F+2),mur('acier',3),{grp:g});M.solide(boite(x-9,(a+b)/2-3,F+2,x-3,(a+b)/2+3,F+h*.5),mur('acier',2.6),{grp:g});M.solide(boite(x-3,a,F+3,x+2,b,F+3+h),({Y,Z,n,lum})=>{const u=b-3-Y,v=F+h-Z;if(n[0]>.5){if(u>=0&&v>=0&&u<l-6&&v<h-6)return page(l-6,h-6,cols,cols===1?s:0)(u,v);return [Q.roc,.6];}return [Q.acier,lum*4];},{grp:g+1,mou:true});};
  if(A.PAVE){pose(92,146,202,76,2,40);pose(118,158,190,62,1,50);}else{pose(76,68,100,58,1,50);}},
 lampes:()=>[{p:[[130,A.MY-30,165]],f:3.4,r:115}]});
