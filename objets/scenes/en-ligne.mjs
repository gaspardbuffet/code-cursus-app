// Une surfeuse sur sa vague : « surfer » se dit aussi pour parcourir le web.
// Le seul clin d'œil du cours : les livres et les publicités sur Internet vers 2000. Un clavier géant sert de planche, la souris de corde, et tout est trop grand.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE,poserGens,geste,GENS}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
GENS.surf={...GENS.lea,coiffe:'court',cheveux:['jaune',2],haut:['corail',1],sous:['corail',1],bas:['bal',2],pieds:['blanc',4]};
// la planche, inclinée : elle remonte la pente, le nez en l'air. a : sa longueur, b : sa largeur, c : son dessus
const nor=(v)=>{const l=hypot(...v);return v.map(q=>q/l);},dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2],vec=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const AX=nor([.2,-.93,.3]),BX=nor(vec([.42,.2,.9],AX)),CX=vec(AX,BX);
/** le look des années 2000, peint sur le corps déjà rendu */
const an2000=(r)=>{const C=r.C.map(l=>l.map(k=>k&&[...k])),mat=[...r.mat],prof=[...r.prof],{w,h,ech}=r,m=(x,y)=>x<0||y<0||x>=w||y>=h?-1:mat[y*w+x];
  const yeux=[],B={};for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!C[y][x])continue;const q=m(x,y),b=B[q]??={x0:1e9,x1:0,y0:1e9,y1:0};b.x0=min(b.x0,x);b.x1=max(b.x1,x);b.y0=min(b.y0,y);b.y1=max(b.y1,y);if(q===0&&C[y][x][0]===Q.noir&&y<h*.5)yeux.push([x,y]);}
  const T=B[1],pt=min(...prof),met=(x,y,c,n)=>{x=round(x);y=round(y);if(x<0||y<0||x>=w||y>=h)return;if(!C[y][x]){mat[y*w+x]=1;prof[y*w+x]=pt;}C[y][x]=[Q[c],n];};
  // un sweat trop grand à bande turquoise, un jean large, d'énormes baskets blanches à semelle rouge
  const H2=B[2],gros=(q,n,peint)=>{for(let k=0;k<n;k++){const L=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m(x,y)!==q&&(m(x,y)===-1||q===4&&m(x,y)===3)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>m(x+i,y+j)===q))L.push([x,y]);for(const [x,y] of L){C[y][x]=peint(x,y);mat[y*w+x]=q;prof[y*w+x]=pt;}}};
  gros(3,1,()=>[Q.bal,1]);gros(2,1,()=>[Q.corail,1]);gros(4,2,()=>[Q.blanc,4]);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=C[y][x];if(!k)continue;const q=m(x,y);
    if(q===2){const u=y-H2.y0-(H2.y1-H2.y0)*.42+abs(mod(x,8)-4)*.7;if(u>0&&u<6)C[y][x]=u<1.4||u>4.6?[Q.blanc,4]:[Q.mer,6];}
    if(q===4){if(m(x,y+1)!==4||m(x,y+2)!==4)C[y][x]=[Q.rouge,3];else if(m(x,y-2)===4&&mod(x+y,6)<2)C[y][x]=[Q.mer,5];}}
  // les pics au gel, décolorés, plus sombres à la racine
  const cx=(T.x0+T.x1)/2,cy=T.y0+(T.x1-T.x0)*.42,R=(T.x1-T.x0)/2;
  for(const [a,l] of [[-1.25,.75],[-.8,1],[-.36,1.15],[.08,1.2],[.5,1.05],[.92,.8]]){const L=R*(.75+l*.72),ux=sin(a),uy=-cos(a);for(let t=R*.55;t<=L;t+=.4){const e=(1-(t-R*.55)/(L-R*.55))*R*.36;for(let i=-e;i<=e;i+=.4)met(cx+ux*t-uy*i,cy+uy*t+ux*i,'jaune',i*(ux>0?1:-1)>e*.3?2:3);}}
  // les lunettes enveloppantes : un seul verre miroir, du jaune à l'orange, et son éclat
  if(yeux.length){const xs=yeux.map(p=>p[0]),x0=min(...xs)-4,x1=max(...xs)+3,y=max(...yeux.map(p=>p[1]))-2;for(let i=x0;i<=x1;i++)for(let j=-2;j<=4;j++){const f=(i-x0)/(x1-x0);if((j===4||j===-2)&&(f<.12||f>.88)||m(i,y+j)<0)continue;met(i,y+j,j===-2?'noir':'cable',j===-2?0:j<1?2:1);}
    met(x0+3,y,'blanc',5);met(x0+4,y,'blanc',5);met(x0+3,y+1,'blanc',5);
    // le grand sourire
    const xm=round((x0+x1)/2)+1;for(let i=-2;i<=2;i++)if(m(xm+i,y+7)===0)met(xm+i,y+7,'blanc',5);for(let i=-1;i<=1;i++)if(m(xm+i,y+8)===0)met(xm+i,y+8,'corail',0);}
  return {...r,C,mat,prof};};
/** un « @ » tracé au trait, dans un cercle de rayon 14 */
const arobase=(x,y)=>{const d=hypot(x,y),t=Math.atan2(y,x);if(d>11&&d<14.2&&!(t>.28&&t<.95))return true;if(hypot(x+.5,y)>3&&hypot(x+.5,y)<6.2)return true;return (x>4.2&&x<7.2&&y>-6&&y<5.6)||(x>5.5&&x<12.5&&y>3&&y<6);};
const F=6,Y0=choix(14,10),Y1=choix(306,150),CY=choix(150,78);
// le profil de la vague, du dos au creux : [x, hauteur]
const V=[[14,34],[26,52],[38,74],[48,92],[56,101],[62,103],[67,97],[69,80],[73,62],[80,47],[90,36],[104,28],[122,24],[150,22]];
const LG=choix(74,58),haut=(e)=>F+39+[0,1.5,2.5,1][e],place=(e)=>[107,CY+choix(8,6),haut(e)-choix(5,4)+3],ECH=choix(1.95,1.75);
const elle=(e)=>{const k=[0,.5,1,.5][e];return geste('surf','bras','retro'+e,{b:[-1.4,1.4,21-k],inc:1.6,pg:[1.4,-10.4,5.4,-.2],pd:[-1,9.6,0,.3],mg:[7,-14,44+k*2],md:[2,18,33-k*3],cg:[0,-1,-.6],cd:[0,1,-.6],gg:[1,-.6,0],gd:[1,.5,0],tr:-.08,pen:1.2,tete:[.16,.02]},0,{ech:ECH});};
export default A.atelier({etats:4,suite:A.tenir_([0,2],[1,2],[2,2],[3,2]),ms:150,
 batir(M,e){SOLS.signe(M,F,'en-ligne');
  // là où le clavier touche l'eau : un liseré d'écume, puis une ombre. Les distances se mesurent à l'écran.
  const ec=([x,y,z])=>[x-y,(x+y)/2-z],coin=(u,v)=>ec([0,1,2].map(i=>[101,CY,haut(e)][i]+AX[i]*u*LG+BX[i]*v*25-CX[i]*4)),K1=coin(-1,1),K2=coin(1,1);
  const seg=(p,a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],t=max(0,min(1,((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2)));return [hypot(p[0]-a[0]-d[0]*t,p[1]-a[1]-d[1]*t),t];};
  // le sillage : deux bords d'écume qui se rejoignent en s'éloignant
  const YS=CY+LG*.6,LS=choix(100,46),o0=[101,CY,haut(e)];
  const bord=(X,Y,Z)=>{const p=ec([X,Y,Z]),[a,t]=seg(p,K1,K2),h=hash(floor((p[0]+e*3)/5),21),d3=[X-o0[0],Y-o0[1],Z-o0[2]],u=dot(d3,AX),v=dot(d3,BX),c=dot(d3,CX),pres=hypot(max(0,abs(u)-LG),max(0,abs(v)-25),max(0,-4-c,c-5));
    if(pres<2.4+h*3||a<(3.4+h*2.6)*(1-t*.75)&&pres<16)return [Q.blanc,5];
    const s=(Y-YS)/LS;if(s>0&&s<1&&X>74){const w=20*(1-s*.62),d=X-(103-s*4),ad=abs(d),j=Y-e*5,g=hash(floor(j/8),floor((d+40)/3.4),8);
      // les bords se défont peu à peu, le milieu se strie dans le sens de la course
      if(ad<w+2){if(ad>w-(1-s)*4.5+hash(floor(j/5),d>0?1:2)*2.5&&hash(floor(j/9),d>0?3:4)>s*1.05-.12)return [Q.blanc,5];if(ad<w-2&&g<.62*(1-s)**1.4)return [Q.blanc,4];if(ad<w-2&&g>.45+s*.5)return [Q.mer,6];}}
    if(a<9*(1-t*.3)&&pres<13)return [Q.mer,2.4];return null;};
  const eau=({X,Y,Z,n,lum})=>{const z=Z-F;if(X>62&&X<149.6&&n[1]<.9){const c=bord(X,Y,Z);if(c)return c;}if(n[1]>.9||X>149.6)return [Q.mer,z<12?2.2:z<34?2.8:3.4];
    if(X<62)return [Q.mer,lum*4+(hash(floor(Y/14),floor(X/5),2)>.9?1:0)];
    // la face : des filets d'eau qui montent, plus clairs vers la crête
    const f=hash(floor(Y/5),7),q=mod(z+e*6+f*40,24);if(X>98){const w=mod(X*1.0-e*2+sin(Y/17)*5,17);return w<1.6&&hash(floor(Y/11),floor((X-e*2)/17),4)>.35?[Q.blanc,5]:[Q.mer,4.2];}
    const g=z+hash(floor(Y/5),3)*12;return g>88?[Q.herbe,4]:g>74?[Q.vert,3]:q<11&&f>.4?[Q.mer,z>50?6:5]:[Q.mer,z>58?5:z>36?4:3.6];};
  for(let i=0;i<V.length-1;i++){const [a,h]=V[i],[b,k]=V[i+1],p=(h-k)/(b-a);M.solide([[1,0,0,b],[-1,0,0,-a],[0,1,0,Y1],[0,-1,0,-Y0],[0,0,-1,-F],plan([p,0,1],p*a+F+h)],eau,{grp:10,mou:true});}
  // l'écume de la crête, qui retombe
  for(let i=0,y=Y0+5;y<Y1-3;i++,y+=9){const r=6.5+hash(i,3)*4+(mod(i+e,4)===0?1.4:0);boule(M,68+hash(i,5)*3,min(y,Y1-6),F+97-hash(i,6)*5,r,({lum})=>[Q.blanc,2.6+lum*2.6],{grp:20});}
  // la planche est un clavier beige : une coque, des touches en relief, une grosse touche « @ » à l'avant
  const o=[101,CY,haut(e)],L=choix(74,58),LB=25,op=(v)=>v.map(q=>-q),bloc=(u0,u1,v0,v1,c0,c1,peint,grp,ch=0)=>{const f=(v,d)=>[...v,dot(v,o)+d],P=[f(AX,u1),f(op(AX),-u0),f(BX,v1),f(op(BX),-v0),f(CX,c1),f(op(CX),-c0)];
    if(ch)for(const a of [-1,1])for(const b of [-1,1]){const n=AX.map((q,i)=>(a*q+b*BX[i])/Math.SQRT2);P.push(f(n,((a>0?u1:-u0)+(b>0?v1:-v0)-ch)/Math.SQRT2));}
    M.solide(P,({X,Y,Z,n})=>peint(dot([X-o[0],Y-o[1],Z-o[2]],AX),dot([X-o[0],Y-o[1],Z-o[2]],BX),dot(n,CX)),{grp,mou:true});};
  bloc(-L,L,-LB,LB,-4,1.5,(u,v,h)=>h>.8?[Q.lin,1]:[Q.lin,0],30,7);
  const pas=11,nb=floor((2*L-10)/pas),u0=-nb*pas/2;
  for(let i=0;i<nb;i++)for(let j=0;j<4;j++){const a=u0+i*pas,b=-22+j*pas;if(i>=nb-2&&j>0&&j<3){if(i===nb-2&&j===1)bloc(a+.8,a+2*pas-.8,b+.8,b+2*pas-.8,1.5,5,(u,v,h)=>h<.8?[Q.mer,2]:arobase((u-a-pas)*1.5,(v-b-pas)*1.5)?[Q.blanc,5]:[Q.mer,4],31);continue;}
    const c=i===0&&j===0?['rouge',3,1]:i===nb-1&&j===3?['jaune',3,1]:j===3&&i>2&&i<nb-3?['lin',4,1]:i===0||i===nb-1||j===0?['lin',2,0]:['lin',4,1];bloc(a+.8,a+pas-.8,b+.8,b+pas-.8,1.5,4.4,(u,v,h)=>[Q[c[0]],h>.8?c[1]:c[2]],32+(i+j)%2);}
  // le fil en ressort, du clavier à la souris qu'elle brandit
  const G=elle(e),mg=G.mains.reduce((a,b)=>a.p[1]<b.p[1]?a:b).p,p0=place(e),fin=[0,1,2].map(i=>p0[i]+mg[i]*ECH),deb=[0,1,2].map(i=>o[i]+AX[i]*(L-3)+BX[i]*17+CX[i]*2),NT=choix(9,8);let av=null;
  for(let i=0;i<=NT*12;i++){const t=i/(NT*12),a=t*NT*2*PI,R=min(1,t*7,(1-t)*7)*5,c=[0,1,2].map(q=>deb[q]+(fin[q]-deb[q])*t),z=sin(t*PI);c[1]-=z*choix(34,24);c[0]+=z*6;c[2]-=z*4;const q=[c[0]+cos(a)*R*.7,c[1]-cos(a)*R*.7,c[2]+sin(a)*R];if(av)barre(M,av,q,.8,()=>[Q.blanc,cos(a)>-.3?4:2],{grp:50});av=q;}
  // la souris, bien trop grosse, tenue à bout de bras
  const w=fin.map((q,i)=>q+[5,-5,5][i]-o[i]),su=dot(w,AX),sv=dot(w,BX),sc=dot(w,CX);
  bloc(su-11,su+11,sv-7.5,sv+7.5,sc-4,sc+4,(u,v,h)=>h<.8?[Q.lin,1]:abs(u-su-2)<.9||u>su+2&&abs(v-sv)<.9?[Q.lin,0]:u>su+3&&v<sv?[Q.rouge,3]:[Q.lin,4],52,5);
  // l'eau soulevée là où l'arrière du clavier sort de la vague
  const niveau=(x)=>{for(let i=0;i<V.length-1;i++)if(x<=V[i+1][0])return F+V[i][1]+(V[i+1][1]-V[i][1])*(x-V[i][0])/(V[i+1][0]-V[i][0]);return F+22;};
  for(let i=0;i<8;i++){const v=-22+i*6.2;let u=-LG,q;for(;u<LG;u+=1){q=[0,1,2].map(k=>o[k]+AX[k]*u+BX[k]*v+CX[k]*4);if(q[2]>niveau(q[0]))break;}boule(M,q[0],q[1]+2,q[2]+mod(i+e,3)-.5,2.6+hash(i,14)*2.6,({lum})=>[Q.blanc,3+lum*2.4],{grp:60});}
 },
 poser(M,e){poserGens(M,place(e),an2000(elle(e)),{avance:7,ombre:false});},lampes:()=>[{p:[[150,CY,130]],f:4.4,r:130},{p:[[130,choix(270,140),110]],f:2.2,r:110}]});
