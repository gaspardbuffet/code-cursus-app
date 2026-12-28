// L'IA : une frontière qui s'ajuste sur des exemples, un mot choisi par probabilité, une boucle d'actions, une prise commune.
const {floor,abs,hypot,cos,sin,PI,sqrt}=Math;const h=(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5453;return v-floor(v);};
const PTS=[];for(let i=0;i<5;i++)for(let j=0;j<9;j++){const x=-21+i*10.4+(h(i,j)-.5)*5,y=-43+j*10.7+(h(j,i+9)-.5)*5;if(abs(y-x*.45)>5&&h(i,j+20)>.12)PTS.push([x,y,y>x*.45]);}
export const robot=(k,x,y,z,s,feu)=>{const b=(a,c,d,p,q,r,mat,o)=>k.b(x+a*s,y+c*s,z+d*s,x+p*s,y+q*s,z+r*s,mat,o);b(-4,-6,0,4,-1.4,3,['roc',2]);b(-4,1.4,0,4,6,3,['roc',2]);b(-5,-7,3,5,7,14,['blanc',4.8],{face:(u,v)=>u>4*s&&u<10*s&&v>3*s&&v<8*s?['roc',.6]:null});b(-8,-11,15,8,11,31,['blanc',5],{face(u,v){u/=s;v/=s;if(u<2.4||u>19.6||v<3||v>13)return null;return hypot(u-7,v-8)<2||hypot(u-15,v-8)<2?['vert',3,feu??0x9affc0]:['roc',.3,0x101830];}});b(-3,11,20,3,13.6,27,['rouge',2.6]);k.l([x,y,z+31*s],[x,y,z+35*s],.7*s,['acier',3]);k.o(x,y,z+36.6*s,2.2*s,['rouge',3,0xff6a4a]);};
export const PIECES={
  apprentissage(k,e){k.b(-28,-52,0,28,52,2,['nuit',3]);const t=[0,1,.55,.22][floor(e)],a=.4229+t*.95,dx=cos(a),dy=sin(a),oy=t*16,L=29/dx*.98;
    for(const [x,y,c] of PTS){const cote=(y-oy)*dx-x*dy>0,faux=cote!==c;k.f(x,y,3.1,2.8,2,faux?4:6,c?['jaune',faux?1:2.6,faux?0:0xf6b631]:['mer',faux?2:5,faux?0:0x3f9ad8],{n:12});if(faux)k.f(x,y,1.3,1.3,4,8,['rouge',3,0xff6a4a],{n:8});}
    const l=Math.min(L,abs(49/dy));k.l([-l*dx,oy-l*dy,7],[l*dx,oy+l*dy<51?oy+l*dy:51,7],1.7,['blanc',5,0xffffff]);k.l([-l*dx,oy-l*dy,3.6],[l*dx,oy+l*dy<51?oy+l*dy:51,3.6],1.7,['blanc',4,0xe0d8ff]);},
  agents(k,e){const R=27,a=PI*.5-e/4*2*PI;k.f(0,0,R+3,R+3,0,2,['nuit',2],{dessus(x,y){const d=hypot(x,y),t=Math.atan2(y,x);if(d>R-5&&d<R)return ((t*6/PI+12.5)%1)<.55?['jaune',2.4,0xf6b631]:['nuit',.6];return d<R-6?['nuit',3.4]:null;}});robot(k,-3,0,2,.98);
    k.o(cos(a)*(R-2.5),sin(a)*(R-2.5),5.4,3.4,['cable',4,0xffc070]);const p=floor(e+.01);
    // autour : une page à lire, un calcul à lancer, un résultat à vérifier
    k.b(-6,34,0,-2,52,24,['blanc',4.8],{face:(u,v)=>v<4?['mer',4]:[8,12,16,20].some((q,i)=>k.tr(u,v,3,q,[12,9,11,6][i]))?['ardoise',2]:p===0?['blanc',5,0xfff6df]:null});
    k.b(-6,-49,3,-2,-30,20,['roc',2],{face:(u,v)=>u>1.6&&u<17.4&&v>1.6&&v<15?([4,8,12].some((q,i)=>k.tr(u,v,3.4,q,[6,10,8][i]))?['vert',3,0x8affb0]:['noir',0,0x0c1c1c]):null});k.b(-7,-43,0,-1,-36,3,['roc',2]);
    k.b(17,-38,0,29,-26,3,['vert',2.4],{dessus:(u,v)=>abs(v-6-(u<5?u-3:7-u)*1)<1.4&&u>2&&u<10?['blanc',5,0xffffff]:null});},
  mcp(k,e){e=floor(e);k.r(-26,-49,0,-8,49,26,5,['blanc',4.8]);k.b(-8.4,-41,17,-7.6,41,22,['roc',.6],{face:(u,v)=>abs(u-(10+e*20.6))<6&&v>1.4&&v<3.6?['vert',3,0x8affb0]:null});
    [31,10.4,-10.4,-31].forEach((y,i)=>{const on=i===e;k.b(-8,y-5.6,4,-6,y+5.6,13,['roc',1]);k.b(-6,y-4,5,1,y+4,12,['cable',on?4:3,on?0xffd070:0]);k.l([1,y,8],[6,y,3],1,['roc',2]);k.l([6,y,3],[13,y,2],1,['roc',2]);
      if(i===0)k.b(12,y-8,0,29,y+8,3,['blanc',4.8],{dessus:(u,v)=>v<4?['rouge',3]:v>6&&((v-6)%5)<2.6&&((u-1.6)%4)<2.2&&u>1.6?['ardoise',3]:null});
      if(i===1)k.b(13,y-9,0,27,y+9,3,['lin',4],{dessus:(u,v)=>abs(v-abs(9-u)*-.7-8)<.8?['lin',1.4]:hypot(u-9,v-8.4)<2.2?['rouge',3]:null});
      if(i===2)for(let q=0;q<3;q++)k.f(20,y,7.4,7.4,q*5,q*5+4.2,['mer',4.6,q===2?0x3f9ad8:0],{n:24});
      if(i===3){k.b(12,y-8,0,29,y+8,2,['vert',2.4],{dessus:(u,v)=>abs(v-6-sin(u*.5)*2)<1.4?['mer',5]:abs(u-11)<.8?['blanc',4]:null});k.f(21,y-1,.7,.7,2,9,['acier',4],{n:6});k.o(21,y-1,11,3,['rouge',3,0xff6a4a]);}});}};
