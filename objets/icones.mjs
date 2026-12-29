// Les icônes de l'app : le singe assis en bas, sur fond mandarine. node objets/icones.mjs
import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';
const SORTIE=path.join(import.meta.dirname,'../icons'),FOND=0xff9d3f,C={'#':0x54201c,s:0x34100f,w:0xffd9b0,k:0x34100f};
const SINGE="...########.......|..##########......|.###ww##ww###.....|s##wwwwwwww##s....|ss#wkwwwwkw#ss....|s##wwwwwwww##s.##.|..#wwwsswww#..#..#|..##wwwwww##.....#|...########......#|..###wwww###....##|.##.#wwww#.#####..|.ss.sss.sss.ss....".split('|');
const bloc=(t,d)=>{const b=Buffer.concat([Buffer.from(t,'latin1'),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(zlib.crc32(b));return Buffer.concat([l,b,c]);};
// z : la taille d'un pixel du dessin, toujours entière. Le singe est centré, et posé sur le bord du bas.
const png=(n,z)=>{const m=Math.floor((n-18*z)/2),h=n-12*z,o=Buffer.alloc((3*n+1)*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)o.writeUIntBE(C[SINGE[Math.floor((y-h)/z)]?.[Math.floor((x-m)/z)]]??FOND,y*(3*n+1)+1+3*x,3);
  const e=Buffer.alloc(13);e.writeUInt32BE(n,0);e.writeUInt32BE(n,4);e[8]=8;e[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),bloc('IHDR',e),bloc('IDAT',zlib.deflateSync(o,{level:9})),bloc('IEND',Buffer.alloc(0))]);};
// La version « ronde » est plus petite : sur Android, sa découpe en rond ne touche ni la tête ni la queue.
for(const [nom,n,z] of [['app-192',192,9],['app-512',512,25],['app-ronde-512',512,21]])fs.writeFileSync(path.join(SORTIE,`${nom}.png`),png(n,z));
// Dans un onglet, 16 pixels ne montrent que la tête.
const hex=(c)=>'#'+c.toString(16).padStart(6,'0'),tete=SINGE.slice(0,9).map((l,y)=>[...l.slice(0,14)].map((c,x)=>c in C?`<path fill="${hex(C[c])}" d="M${x+1} ${y+7}h1v1h-1z"/>`:'').join('')).join('');
fs.writeFileSync(path.join(SORTIE,'favicon.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="${hex(FOND)}" d="M2 0h12v1h1v1h1v12h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1z"/>${tete}</svg>\n`);
