// Les icônes de l'app, à partir du dessin objets/icone.svg (64 × 64 pixels, sans fond). node objets/icones.mjs
// Le favicon, icons/favicon.svg, est un dessin à part : deux accolades sur 16 pixels, écrit à la main.
import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';
const ICI=import.meta.dirname,SORTIE=path.join(ICI,'../icons'),FONDS={clair:0xffe4d9,sombre:0x2b161b};
// Sur fond sombre, les côtés des accolades sont éclaircis : sinon ils s'y perdent.
const NUIT={0x3d0d2c:0x7c1f38,0x4a2434:0x86303c,0x5a1026:0x8a2036,0x6a1432:0x96243a,0x1a1330:0x140a10};
const D=new Int32Array(64*64).fill(-1);
for(const [,c,d] of fs.readFileSync(path.join(ICI,'icone.svg'),'utf8').matchAll(/<path fill="#(\w{6})" d="([^"]+)"/g))for(const [,x,y,l] of d.matchAll(/M(\d+) (\d+)h(\d+)/g))D.fill(parseInt(c,16),+y*64+ +x,+y*64+ +x+ +l);
const bloc=(t,d)=>{const b=Buffer.concat([Buffer.from(t,'latin1'),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(zlib.crc32(b));return Buffer.concat([l,b,c]);};
// z : la taille d'un pixel du dessin. En 512, il reste assez de marge pour une découpe en rond.
const png=(n,z,fond,autre)=>{const m=Math.floor((n-64*z)/2),o=Buffer.alloc((3*n+1)*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=Math.floor((x-m)/z),b=Math.floor((y-m)/z),p=a>=0&&b>=0&&a<64&&b<64?D[b*64+a]:-1;o.writeUIntBE(p<0?fond:autre[p]??p,y*(3*n+1)+1+3*x,3);}
  const e=Buffer.alloc(13);e.writeUInt32BE(n,0);e.writeUInt32BE(n,4);e[8]=8;e[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),bloc('IHDR',e),bloc('IDAT',zlib.deflateSync(o,{level:9})),bloc('IEND',Buffer.alloc(0))]);};
for(const [t,f] of Object.entries(FONDS))for(const [n,z] of [[192,3],[512,7]])fs.writeFileSync(path.join(SORTIE,`app-${t}-${n}.png`),png(n,z,f,t==='sombre'?NUIT:{}));
