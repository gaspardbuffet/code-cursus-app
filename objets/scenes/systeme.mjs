// Un téléphone, trois applications. Le système en réveille une à la fois : elle monte et s'allume, les autres attendent.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,SOLS,LY,rondes,sprite}=A,{floor,abs,min,max}=Math;
const F=9,X0=choix(28,34),X1=choix(132,126),Y0=choix(44,8),Y1=choix(276,152),Z=F+9,T=choix(46,34),N=3;
const IC=[['....#######','....#######','....#.....#','....#.....#','....#.....#','....#.....#','....#.....#','.####..####','#####.#####','#####.#####','.###...###.'],['...#####...','..#######..','.###...###.','.##.....##.','.##.....##.','.###...###.','..#######..','...#####...','....###....','.....#.....','...........'],['.#########.','###########','##.......##','###########','##.....####','###########','.#########.','...###.....','..###......','..##.......','...........']];
const TE=[['pull',2],['vert',2],['mer',4]],CYS=[0,1,2].map(i=>Y1-(Y1-Y0)*(i+.5)/3),CXX=(X0+X1)/2;
const HAUTE=[[15,5,5],[10,10,5],[5,15,5],[5,10,10],[5,5,15],[10,5,10]];
export default A.atelier({etats:6,suite:A.tenir_([0,14],[1,1],[2,14],[3,1],[4,14],[5,1]),ms:130,
 batir(M,e){SOLS.signe(M,F,'systeme');M.extrude(rondes(X0,Y0,X1,Y1,13),F,Z,({X,Y,n,lum,o})=>n[2]>.5?(X>X0+4&&X<X1-4&&Y>Y0+4&&Y<Y1-4?(abs(Y-Y1+9)<2&&abs(X-CXX)<9?[Q.noir,0]:[Q.ardoise,(abs(X-CXX)<.8&&mod(Y,6)<3?2:.6)-(o?.5:0),0x2c3866]):[Q.acier,3]):[Q.acier,lum*3.6],{grp:10});
  CYS.forEach((cy,i)=>{const h=HAUTE[e][i],on=h>5,z=Z,a=T/2,g=20+i,G=8,c=T/17;M.extrude(rondes(CXX-a,cy-a,CXX+a,cy+a,8),z,z+h,({X,Y,n,lum})=>{const [r,v]=TE[i];if(n[2]>.5){const u=floor((cy+c*5.5-Y)/c),w=floor((X-CXX+c*5.5)/c);if(IC[i][w]?.[u]==='#')return on?[Q.blanc,5,0xfff6df]:[Q.ardoise,4];return on?[Q[r],v+.6,[0xe0607e,0x4fc890,0x46a8e0][i]]:[Q.ardoise,2];}return on?[Q[r],lum*3.4-.3]:[Q.ardoise,lum*2.2];},{grp:g});
   M.solide([[1,0,0,CXX+a],[-1,0,0,-CXX+a],[0,1,0,cy+a],[0,-1,0,-cy+a],[0,0,1,z+h],[0,0,-1,-z]],()=>[0,0],{invisible:true});});},
 lampes:(e)=>[{p:[[110,A.MY-30,170]],f:3,r:110}]});
