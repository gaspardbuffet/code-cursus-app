// Quatre rangées de 1, 2, 3 et 4 lampes. Au bout, le nombre de combinaisons : 2, 4, 8, 16. Les lampes les montrent toutes, une à une.
import * as P from '../pieces-objets.mjs';const {choix,scene,mot,JAUNE}=P,{floor,hypot}=Math;
export default scene({u:[132,102],d:72,h:choix(74,82),n:16,ms:110},(k,e)=>{
 const a=choix(21,17),m=choix(26,24),H=choix(17,17),D=choix(17,16),W=4*a+m+2,id=(e+5)%16;
 for(let i=0;i<4;i++){const n=i+1,L=n*a+2,x=(i-1.5)*D,z1=H*(4-i);
  k.b(x-D/2,W/2-L-m,0,x+D/2,W/2,z1,['noyer',3.4-i*.2],{
   face(u,v){
    if(v>H)return ['noyer',2.6];
    if(u>=L)return mot(k,String(2**n),u,v,L+m/2-1,H/2,3)?['jaune',3.2,JAUNE]:['noyer',2];
    if(u<2||u>L-1||v<2||v>H-2.5)return ['noyer',2.6];
    const c=floor((u-1.5)/a),d=hypot(u-1.5-(c+.5)*a,v-H/2+.2);
    return d<5.2?((id>>(n-1-c))&1?['jaune',3.2,0xffe07a]:['ardoise',2]):['roc',1.2];}});}
});
