// Petit moteur de pixel art : toile indexée, zéro dépendance, zéro transparence.
import zlib from 'zlib'; import fs from 'fs';
export const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
export const alea=(s)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export class Toile{
  constructor(w,h,pal,fond=0){this.w=w;this.h=h;this.pal=pal;this.d=new Uint8Array(w*h).fill(fond);}
  px(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;}
  lit(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:-1;}
  rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.px(x+i,y+j,c);}
  h_(x0,x1,y,c){for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)this.px(x,y,c);}
  // trame ordonnée ; n quantifié pour garder des motifs lisibles
  trame(x,y,n){const q=[0,1/16,1/8,1/4,1/2,3/4,1].reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)?b:a);return BAYER[y&3][x&3]/16<q;}
  sprite(x,y,lignes,map){lignes.forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch in map)this.px(x+i,y+j,map[ch]);}));}
  rgb(k=1){const b=Buffer.alloc(this.w*k*this.h*k*3);let o=0;for(let y=0;y<this.h*k;y++)for(let x=0;x<this.w*k;x++){const c=this.pal[this.d[(y/k|0)*this.w+(x/k|0)]];b[o++]=c>>16;b[o++]=c>>8&255;b[o++]=c&255;}return b;}
  png(f,k=1){const W=this.w*k,H=this.h*k,r=this.rgb(k),raw=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++)r.copy(raw,y*(W*3+1)+1,y*W*3,(y+1)*W*3);
    const crc=(b)=>zlib.crc32(b)>>>0;const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c]);};
    const ih=Buffer.alloc(13);ih.writeUInt32BE(W);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=2;
    fs.writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))]));}
}
