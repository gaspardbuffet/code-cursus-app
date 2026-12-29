// Le fond de l'image d'ouverture d'une étape : une couleur tirée de l'image elle-même, claire de jour, sombre de nuit.
// node objets/fonds.mjs : relit les PNG de images/ et écrit js/fonds.js. generer.mjs le lance à la fin.
// La teinte est celle qui occupe le plus l'image, les couleurs vives comptant davantage. La clarté est celle qui détache le mieux le bord du dessin.
import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';
const RACINE=path.join(import.meta.dirname,'..'),IMAGES=path.join(RACINE,'images');

/** La première vue d'un PNG de generer.mjs : une palette de 8 bits, sans filtre. Rend les couleurs, null pour le vide. */
function lire(f){const b=fs.readFileSync(f),d=[];let pal,w,h;for(let i=8;i<b.length;){const n=b.readUInt32BE(i),t=b.toString('latin1',i+4,i+8),c=b.subarray(i+8,i+8+n);if(t==='IHDR'){w=c.readUInt32BE(0);h=c.readUInt32BE(4);if(c[8]!==8||c[9]!==3)throw new Error(f+' : format inattendu');}if(t==='PLTE')pal=c;if(t==='IDAT')d.push(c);i+=12+n;}
  const o=zlib.inflateSync(Buffer.concat(d)),v=[];for(let y=0;y<h;y++){if(o[y*(w+1)])throw new Error(f+' : filtre inattendu');for(let x=0;x<w;x++){const q=o[y*(w+1)+1+x];v.push(q?[pal[3*q],pal[3*q+1],pal[3*q+2]]:null);}}return {w,h,v};}

// L'espace OKLab : deux couleurs également éloignées s'y distinguent également à l'œil.
const lin=(c)=>(c/=255)<=0.04045?c/12.92:((c+0.055)/1.055)**2.4,gam=(c)=>Math.round(255*Math.min(1,Math.max(0,c<=0.0031308?12.92*c:1.055*c**(1/2.4)-0.055)));
const lab=([r,g,b])=>{[r,g,b]=[lin(r),lin(g),lin(b)];const l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);return [0.2104542553*l+0.793617785*m-0.0040720468*s,1.9779984951*l-2.428592205*m+0.4505937099*s,0.0259040371*l+0.7827717662*m-0.808675766*s];};
const rvb=([L,a,b])=>{const l=(L+0.3963377774*a+0.2158037573*b)**3,m=(L-0.1055613458*a-0.0638541728*b)**3,s=(L-0.0894841775*a-1.291485548*b)**3;return [4.0767416621*l-3.3077115913*m+0.2309699292*s,-1.2684380046*l+2.6097574011*m-0.3413193965*s,-0.0041960863*l-0.7034186147*m+1.707614701*s].map(gam);};

/** Les couleurs du jour et de la nuit votent ensemble : l'étape garde sa teinte quand le thème change. */
function teinte(vues){const N=36,H=Array(N).fill(0);for(const {L} of vues)for(const c of L)if(c){const C=Math.hypot(c[1],c[2]);if(C>0.03)H[Math.floor((Math.atan2(c[2],c[1])/Math.PI+1)*N/2)%N]+=C;}
  const lisse=H.map((_,i)=>H[i]+0.6*(H[(i+1)%N]+H[(i+N-1)%N])),i=lisse.indexOf(Math.max(...lisse));return ((i+0.5)*2/N-1)*Math.PI;}
function fond({w,h,L},t,nuit){
  const bord=L.filter((c,q)=>{const x=q%w,y=q/w|0;return c&&(!x||!y||x===w-1||y===h-1||!L[q-1]||!L[q+1]||!L[q-w]||!L[q+w]);});
  // La part du bord qui se confondrait avec ce fond.
  const essai=(l)=>{const C=nuit?0.045:0.038,f=[l,C*Math.cos(t),C*Math.sin(t)];return {f,perdu:bord.filter(c=>Math.hypot(c[0]-f[0],c[1]-f[1],c[2]-f[2])<0.09).length/bord.length};};
  const E=(nuit?[0.27,0.31,0.35,0.23]:[0.92,0.89,0.95,0.86]).map(essai),m=E.find(e=>e.perdu<0.2)??E.sort((a,b)=>a.perdu-b.perdu)[0];
  return {c:'#'+rvb(m.f).map(x=>x.toString(16).padStart(2,'0')).join(''),perdu:m.perdu};}

const noms=[...fs.readdirSync(IMAGES).filter(f=>f.endsWith('-cube-jour.png')).map(f=>f.slice(0,-14)),...fs.readdirSync(path.join(IMAGES,'concepts')).filter(f=>f.endsWith('-cube-jour.png')).map(f=>'concepts/'+f.slice(0,-14))].sort();
const vue=(n,m)=>{const base=path.join(IMAGES,n),{v,...r}=lire(`${base}-${fs.existsSync(`${base}-pave-jour.png`)?'pave':'cube'}-${m}.png`);return {...r,L:v.map(c=>c&&lab(c))};};
const T=noms.map(n=>{const j=vue(n,'jour'),s=vue(n,'nuit'),t=teinte([j,s]);return [n,fond(j,t,false),fond(s,t,true)];});
fs.writeFileSync(path.join(RACINE,'js/fonds.js'),`// Fichier généré par « node objets/fonds.mjs » : ne pas le modifier à la main.\n// Le fond de l'image d'ouverture de chaque étape, tiré de ses couleurs : de jour, puis de nuit.\nconst FONDS = {\n${T.map(([n,j,s])=>`  "${n}": ["${j.c}", "${s.c}"],`).join('\n')}\n};\n`);
const juste=T.flatMap(([n,j,s])=>[[n,'jour',j.perdu],[n,'nuit',s.perdu]]).filter(x=>x[2]>0.35);
console.log(`${T.length} fonds écrits.${juste.length?' Bord peu détaché : '+juste.map(([n,m,p])=>`${n} (${m}, ${Math.round(p*100)} %)`).join(', '):''}`);
