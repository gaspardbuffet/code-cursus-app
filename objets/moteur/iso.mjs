// Moteur isométrique 2:1 pour le pixel art : solides convexes, ombres portées, rampes, contours.
// Écran : sx = CX+X-Y ; sy = CY+(X+Y)/2-Z. Le rayon va vers l'oeil en (1,1,1) : au même pixel, plus Z est grand, plus c'est devant.
import {Toile,alea,BAYER} from './pixel.mjs';
export {Toile,alea,BAYER};
const nrm=(a)=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
export const LUM=nrm([.74,-.36,.57]);
export const hash=(a,b=0,c=0)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v);};
const lis=(v)=>v*v*(3-2*v);
export const bruit=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=lis(x-a),v=lis(y-b);return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v;};
export const lisse=(a,b,v)=>lis(Math.max(0,Math.min(1,(v-a)/(b-a))));
export const dedans=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[c,d]=P[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k;}return k;};
// --- solides
export const plan=(n,d)=>{const l=Math.hypot(...n);return [n[0]/l,n[1]/l,n[2]/l,d/l];};
export const boite=(x0,y0,z0,x1,y1,z1)=>[[1,0,0,x1],[-1,0,0,-x0],[0,1,0,y1],[0,-1,0,-y0],[0,0,1,z1],[0,0,-1,-z0]];
export const fut=(cx,cy,r0,r1,z0,z1,n,rot=0)=>{const k=(r1-r0)/(z1-z0),F=[[0,0,1,z1],[0,0,-1,-z0]];for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a);F.push(plan([c,s,-k],r0-k*z0+c*cx+s*cy));}return F;};
export const rondin=(x,y0,y1,z,r,n=8)=>{const F=[[0,1,0,y1],[0,-1,0,-y0]];for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a);F.push([c,0,s,r+c*x+s*z]);}return F;};
export const pignonY=(x0,y0,x1,y1,z0,h)=>{const m=(x0+x1)/2,d=(x1-x0)/2;return [[0,1,0,y1],[0,-1,0,-y0],[0,0,-1,-z0],plan([h,0,d],h*m+d*(z0+h)),plan([-h,0,d],-h*m+d*(z0+h))];};
export const rondinX=(y,x0,x1,z,r,n=8)=>rondin(y,x0,x1,z,r,n).map(([a,b,c,d])=>[b,a,c,d]);
export const pignonX=(x0,y0,x1,y1,z0,h)=>pignonY(y0,x0,y1,x1,z0,h).map(([a,b,c,d])=>[b,a,c,d]);
/** Poutre carrée oblique : du point P, le long de `axe`, entre d0 et d1, demi-épaisseur r. */
export const poutre=(P,axe,d0,d1,r)=>{const a=nrm(axe),e=nrm(Math.abs(a[2])>.9?[0,1,0]:[-a[1],a[0],0]),f=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],p=(v)=>v[0]*P[0]+v[1]*P[1]+v[2]*P[2],m=(v)=>v.map(q=>-q);return [[...a,p(a)+d1],[...m(a),-p(a)-d0],[...e,p(e)+r],[...m(e),-p(e)+r],[...f,p(f)+r],[...m(f),-p(f)+r]];};
export const roche=(cx,cy,z0,r,h,g)=>{const q=alea(g*97+5),n=5+(q()*2|0),rot=q()*6.28,F=[[0,0,-1,-z0]];for(let i=0;i<n;i++){const a=rot+(i+(q()-.5)*.5)*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a),k=.05+q()*.17,R=r*(.8+q()*.3);F.push(plan([c,s,k],R+k*z0+c*cx+s*cy));}
  const inc=(m,H,f)=>{const a=q()*6.28,x=Math.cos(a)*m,y=Math.sin(a)*m;F.push(plan([x,y,1],x*cx+y*cy+z0+H+f));};inc(.12+q()*.18,h,0);inc(.5+q()*.35,h,r*.24);inc(.75+q()*.5,h,r*.42);return F;};
export class Monde{
  constructor(W,H,CX,CY,k=1){Object.assign(this,{W,H,CX,CY,k,S:[]});const n=W*H;this.z=new Float32Array(n);this.id=new Int32Array(n).fill(-1);this.face=new Int16Array(n);this.grp=new Int32Array(n);this.trait=new Uint8Array(n);this.r=new Uint8Array(n);this.v=new Float32Array(n);this.g=1;}
  proj(X,Y,Z){const k=this.k;return [this.CX+(X-Y)*k,this.CY+((X+Y)/2-Z)*k];} // k : l'échelle du dessin. Un sujet trop grand se redessine plus petit, on ne rétrécit jamais l'image
  sol(sx,sy,z){const v=(sy-this.CY)/this.k+z,u=(sx-this.CX)/this.k;return [v+u/2,v-u/2];}
  solide(F,mat,o={}){const s={F,mat,trait:true,grp:o.grp??this.g++,...o};if(o.grp!==undefined)s.grp=o.grp;s.F=F;this.S.push(s);return s;}
  extrude(poly,z0,z1,mat,o={}){let a=0;poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length];a+=p[0]*q[1]-q[0]*p[1];});const E=poly.map((p,i)=>{const q=poly[(i+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),sg=a>0?1:-1,nx=sg*(q[1]-p[1])/l,ny=-sg*(q[0]-p[0])/l;return {p,q,l,nx,ny,d:nx*p[0]+ny*p[1]};});const s={poly,z0,z1,E,mat,grp:this.g++,trait:true,...o};this.S.push(s);return s;}
  touche(s,X,Y){ // rend [z,face,nx,ny,nz]
    if(s.poly){let m=null;if(dedans(s.poly,X+s.z1,Y+s.z1))return [s.z1,0,0,0,1];s.E.forEach((e,i)=>{const k=e.nx+e.ny;if(k<=.001)return;const t=(e.d-e.nx*X-e.ny*Y)/k;if(t<s.z0||t>s.z1||(m&&m[0]>=t))return;const w=((X+t-e.p[0])*(e.q[0]-e.p[0])+(Y+t-e.p[1])*(e.q[1]-e.p[1]))/e.l;if(w>=0&&w<=e.l)m=[t,i+1,e.nx,e.ny,0];});return m;}
    let s1=1e9,s0=-1e9,f=-1;for(let i=0;i<s.F.length;i++){const p=s.F[i],k=p[0]+p[1]+p[2],d=p[3]-p[0]*X-p[1]*Y;if(k>1e-6){const t=d/k;if(t<s1){s1=t;f=i;}}else if(k<-1e-6){const t=d/k;if(t>s0)s0=t;}else if(d<0)return null;}
    if(s0>=s1)return null;const p=s.F[f];return [s1,f,p[0],p[1],p[2]];}
  ombre(X,Y,Z,moi){const L=LUM;for(const s of this.S){if(s===moi&&!s.auto)continue;if(s.sansOmbre)continue;
      if(s.poly){if(Z>=s.z1)continue;for(let k=1;k<14;k++){const t=k*2.6,z=Z+L[2]*t;if(z>s.z1)break;if(z>s.z0&&dedans(s.poly,X+L[0]*t,Y+L[1]*t))return true;}continue;}
      let a=.6,b=1e9;for(const p of s.F){const k=p[0]*L[0]+p[1]*L[1]+p[2]*L[2],d=p[3]-p[0]*X-p[1]*Y-p[2]*Z;if(k>1e-6)b=Math.min(b,d/k);else if(k<-1e-6)a=Math.max(a,d/k);else if(d<0){b=-1;break;}if(a>=b)break;}if(a<b)return true;}return false;}
  rendre(){const {W,H}=this;const N=new Float32Array(W*H*3);this.pt=new Float32Array(W*H*2);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x+.5-this.CX)/this.k,v=(y+.25-this.CY)/this.k,i=y*W+x;this.pt[2*i]=v+u/2;this.pt[2*i+1]=v-u/2;}
    this.S.forEach((s,n)=>{if(s.invisible)return;let x0=0,x1=W,y0=0,y1=H;if(s.cadre){const [a,b,c,d]=s.cadre;x0=Math.max(0,a|0);y0=Math.max(0,b|0);x1=Math.min(W,c+1|0);y1=Math.min(H,d+1|0);}
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*W+x,h=this.touche(s,this.pt[2*i],this.pt[2*i+1]);if(h&&h[0]>this.z[i]+.001){this.z[i]=h[0];this.id[i]=n;this.face[i]=h[1];N[3*i]=h[2];N[3*i+1]=h[3];N[3*i+2]=h[4];this.grp[i]=s.grp;this.trait[i]=+s.trait||0;}}});
    this.omb=new Uint8Array(W*H);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,s=this.S[this.id[i]],z=this.z[i],X=this.pt[2*i]+z,Y=this.pt[2*i+1]+z;const n=[N[3*i],N[3*i+1],N[3*i+2]];const o=this.ombre(X+n[0]*.3,Y+n[1]*.3,z+n[2]*.3,s);this.omb[i]=o?1:0;if(!s)continue;
      const inc=Math.max(0,n[0]*LUM[0]+n[1]*LUM[1]+n[2]*LUM[2]),lum=.27+.25*Math.max(0,n[2])+.72*inc*(o?0:1);const [r,v]=s.mat({X,Y,Z:z,n,f:this.face[i],lum,o,x,y,s});this.r[i]=r;this.v[i]=v;}
    this.N=N;this.aretes();}
  aretes(){const {W,H}=this,c=Float32Array.from(this.v),N=this.N;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,s=this.S[this.id[i]];if(!s||s.mou)continue;const b=i+W,d=i-1;
      if(this.id[b]===this.id[i]&&this.face[b]!==this.face[i]&&N[3*i+2]>N[3*b+2]+.15)c[i]=this.v[i]+(this.omb[i]?.5:1.1)*(s.arete??1);
      else if(this.id[d]===this.id[i]&&this.face[d]!==this.face[i]&&Math.abs(N[3*i+2]-N[3*d+2])<.5&&N[3*i]>N[3*d]+.25)c[i]=this.v[i]+(this.omb[i]?.4:.9)*(s.arete??1);}this.v=c;}
  pose(x,y,z,r,v,grp,trait=1){x|=0;y|=0;if(x<0||y<0||x>=this.W||y>=this.H)return;const i=y*this.W+x;if(z<this.z[i]-.01)return;this.z[i]=z;this.r[i]=r;this.v[i]=v;this.grp[i]=grp;this.trait[i]=trait;this.id[i]=-2;}
  // image posée debout au point (X,Y,Z) : f(i,j) rend [rampe,niveau] ou null, j compté depuis le haut
  debout(X,Y,Z,w,h,f,avance=1,trait=1){const [sx,sy]=this.proj(X,Y,Z),g=this.g++,x0=Math.round(sx-w/2),y0=Math.round(sy)-h+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=f(i,j);if(c)this.pose(x0+i,y0+j,Z+(h-1-j)/this.k+avance,c[0],c[1],g,trait);}globalThis.CONTROLE?.debout.push({M:this,pos:[X,Y,Z],x0,y0,w,h});return g;}
  fil(A,B,r,v,grp=this.g++,av=.6,trait=1){const a=this.proj(...A),b=this.proj(...B),n=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))));for(let k=0;k<=n;k++){const q=k/n;this.pose(Math.floor(a[0]+(b[0]-a[0])*q),Math.floor(a[1]+(b[1]-a[1])*q),A[2]+(B[2]-A[2])*q+av,r,typeof v==='function'?v(k):v,grp,trait);}return grp;}
  // carte des contours : le pixel du fond devient noir quand un objet passe devant ou s'y pose
  contours(){const {W,H}=this,K=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(this.grp[j]===this.grp[i]||!this.trait[j])continue;const d=this.z[j]-this.z[i];if(this.trait[j]===2?d>5:(d>.8||(d>-2.5&&(!this.trait[i]||this.trait[i]===2)))){K[i]=1;break;}}}return K;}
}
