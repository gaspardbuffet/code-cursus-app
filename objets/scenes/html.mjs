// Un livre de recettes ouvert : ses onglets mènent droit à chaque titre.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X=62,CY=choix(160,80),LP=choix(112,66),H=choix(104,100),AN=.2,Z=F+4;
const O=['rouge','jaune','vert','mer'];
export default A.atelier({etats:5,suite:A.tenir_([0,3],[1,5],[2,5],[3,5],[4,5]),debut:4,ms:190,
 batir(M,e){SOLS.signe(M,F,'html');
  // une page : u part du bord gauche de la page, v du haut
  const page=(s,ep,x0,h0,h1,l,m,g)=>{const c=[x0,CY],d=[sin(AN),s*cos(AN)],n=[cos(AN),-s*sin(AN)],q=(v,k,p)=>[v[0]*k,v[1]*k,0,(v[0]*c[0]+v[1]*c[1])*k+p];M.solide([q(d,1,l),q(d,-1,0),q(n,1,0),q(n,-1,ep),[0,0,1,h1],[0,0,-1,-h0]],(E)=>{const w=(E.X-c[0])*d[0]+(E.Y-c[1])*d[1],f=E.n[0]*n[0]+E.n[1]*n[1]>.8;return m(s>0?l-w:w,h1-E.Z,f,E);},{grp:g});};
  for(const s of [1,-1]){page(s,3,X-9,Z-3,Z+H+3,LP+4,(u,v,f,E)=>[Q.corail,E.lum*3.6],10+s);
   page(s,8,X,Z,Z+H,LP,(u,v,f,{lum,n,Z:zz})=>{if(!f)return [Q.lin,n[2]>.5?4:mod(zz,2)<1?2.4:3.4];const L=LP-18,a=u-9,fond=[Q.blanc,4.8];if(a<0||a>L)return fond;
    if(s>0){const t=[[8,0],[36,1],[62,2]];if(v>8&&v<15&&a<L*.8)return [Q.roc,1];for(const [y,i] of [[24,0],[50,1],[76,2]]){const b=v-y;if(b>=0&&b<5&&a<L*[.5,.62,.42][i])return [Q[O[i]],e===i+1?3.4:2.4];if(b>8&&b<20&&mod(b-8,5)<2&&a<L*(b>17?.6:.95)&&hash(floor(a/4),floor(b/5),i)>.14)return [Q.ardoise,2.4];}return fond;}
    const cx=L/2,cy=34,r=min(L*.46,25),dd=hypot(a-cx,v-cy);if(v>7&&v<62){if(dd<r)return dd>r*.82?[Q.cuivre,2.4]:(()=>{const w=Math.atan2(v-cy,a-cx);for(const [q,m] of [[r*.62,9],[r*.26,4]]){const t=round(w/2/PI*m)/m*2*PI,g=hypot(a-cx-q*cos(t),v-cy-q*sin(t));if(g<r*.2)return [Q.rouge,g<r*.07?3.6:2.6];}return [Q.blanc,4.6,0xfff0e0];})();return [Q.sauge,3];}const b=v-70;if(b>=0&&b<5&&a<L*.55)return [Q.mer,e===4?3.6:2.6];if(b>8&&b<25&&mod(b-8,5)<2&&a<L*(b>22?.5:.95)&&hash(floor(a/4),floor(b/5),7)>.14)return [Q.ardoise,2.4];return fond;},20+s);}
  // les onglets dépassent en haut, chacun à la couleur de son titre
  O.forEach((r,i)=>{const s=i<2?1:-1,k=i<2?1-i:i-2,l0=LP*(.2+k*.42),l1=l0+LP*.24,h=e===i+1?17:9,d=[sin(AN),s*cos(AN)],n=[cos(AN),-s*sin(AN)],c=[X-3,CY],q=(v,g,p)=>[v[0]*g,v[1]*g,0,(v[0]*c[0]+v[1]*c[1])*g+p];M.solide([q(d,1,l1),q(d,-1,-l0),q(n,1,0),q(n,-1,2.4),[0,0,1,Z+H+h],[0,0,-1,-Z-H+6]],({lum})=>[Q[r],lum*(e===i+1?4.8:4)],{grp:40+i});});
  // le porte-livre
  M.solide(boite(X-16,CY-LP*.86,F,X+34,CY+LP*.86,F+4),mur('terre',4),{grp:50});M.solide(boite(X+28,CY-LP*.86,F+4,X+34,CY+LP*.86,F+9),mur('terre',4),{grp:51});
 },lampes:()=>[{p:[[150,A.MY-20,150]],f:4.8,r:130}]});
