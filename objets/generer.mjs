// Dessine les illustrations. À relancer après chaque changement dans ce dossier.
// node objets/generer.mjs : tout redessiner. node objets/generer.mjs git listes : ces images seulement.
// Le dossier concepts/ contient la seconde image d'une étape, celle du récit. Elle porte le même nom que la première, et se dessine avec elle.
// Le dossier cas/ contient l'image de l'exemple illustré d'une étape, et exemples/ celles des autres exemples de la page. Leurs objets communs sont dans pieces-objets.mjs.
// Pour ne redessiner que ces images : node objets/generer.mjs cas/rust exemples/immeuble, ou un dossier entier : exemples
// Un dessin qui exporte « planche » range toutes ses vues de haut en bas dans une image fixe : la page choisit laquelle montrer (moule « planche »).
// Une étape donne quatre images animées (PNG) dans images/ : pavé ou cube, jour ou nuit. L'objet d'une partie n'a que le format cube, dans images/parties/.
import {fork} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import zlib from 'node:zlib';
const ICI=import.meta.dirname,RACINE=path.join(ICI,'..'),IMAGES=path.join(RACINE,'images'),PARTIES=['machine','code','langages','donnees','reseaux','logiciel','ia','metiers'];

// --- le PNG animé : une palette, et pour chaque image le seul rectangle qui change
const bloc=(type,d)=>{const t=Buffer.concat([Buffer.from(type,'latin1'),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(zlib.crc32(t));return Buffer.concat([l,t,c]);};
const u32=(...v)=>{const b=Buffer.alloc(4*v.length);v.forEach((n,i)=>b.writeUInt32BE(n,4*i));return b;};
/** images : des tableaux de couleurs, -1 pour le vide. durees : en millisecondes. */
function png(w,h,images,durees){
  const pal=[...new Set(images.flatMap(i=>[...new Set(i)]))].filter(c=>c>=0);if(pal.length>255)throw new Error('trop de couleurs : '+pal.length);const rang=new Map(pal.map((c,i)=>[c,i+1]));rang.set(-1,0);
  const L=images.map(i=>Uint8Array.from(i,c=>rang.get(c))),serrer=(a,b,W,H,f)=>{const o=Buffer.alloc((W+1)*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)o[y*(W+1)+1+x]=f((b+y)*w+a+x);return zlib.deflateSync(o,{level:9,memLevel:9});};
  const S=[Buffer.from([137,80,78,71,13,10,26,10]),bloc('IHDR',Buffer.concat([u32(w,h),Buffer.from([8,3,0,0,0])]))];if(L.length>1)S.push(bloc('acTL',u32(L.length,0)));
  S.push(bloc('PLTE',Buffer.from([0,0,0,...pal.flatMap(c=>[c>>16,c>>8&255,c&255])])),bloc('tRNS',Buffer.from([0])));let seq=0;
  L.forEach((I,n)=>{let x0=0,y0=0,x1=w-1,y1=h-1,efface=false;const A=L[n-1];if(n){x0=w;y0=h;x1=y1=-1;for(let q=0;q<w*h;q++)if(I[q]!==A[q]){const x=q%w,y=q/w|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(!I[q])efface=true;}}
    const W=x1-x0+1,H=y1-y0+1;if(L.length>1){const f=Buffer.alloc(26);[seq++,W,H,x0,y0].forEach((v,i)=>f.writeUInt32BE(v,4*i));f.writeUInt16BE(durees[n],20);f.writeUInt16BE(1000,22);f[25]=n&&!efface?1:0;S.push(bloc('fcTL',f));}
    const d=serrer(x0,y0,W,H,n&&!efface?(q)=>I[q]===A[q]?0:I[q]:(q)=>I[q]);S.push(n?bloc('fdAT',Buffer.concat([u32(seq++),d])):bloc('IDAT',d));});
  S.push(bloc('IEND',Buffer.alloc(0)));return Buffer.concat(S);}

/** Toutes les images d'une scène, en couleurs, sans les répétitions. */
const relever=(m,nuit)=>{const pal=nuit?m.PN:m.P,vide=nuit?1:m.vide,vues=[],durees=[];for(let t=0;t<m.NT;t++){const d=(nuit?m.nuit(t):m.scene(t)).d,i=Int32Array.from(d,c=>c===vide?-1:pal[c]),a=vues.at(-1);if(a&&a.every((c,q)=>c===i[q]))durees[durees.length-1]+=m.ms;else{vues.push(i);durees.push(m.ms);}}return {vues,durees};};
const cadre=(w,h,vues)=>{let x0=w,y0=h,x1=0,y1=0;for(const v of vues)for(let q=0;q<w*h;q++)if(v[q]>=0){const x=q%w,y=q/w|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}if(!x0||!y0||x1===w-1||y1===h-1)throw new Error('le dessin touche le bord de son cadre');return [x0,y0,x1+1,y1+1];};
const rogner=(v,w,[a,b,c,d])=>{const r=new Int32Array((c-a)*(d-b));for(let y=b;y<d;y++)for(let x=a;x<c;x++)r[(y-b)*(c-a)+x-a]=x<0||y<0||x>=w?-1:v[y*w+x];return r;};

async function etape(id,dos='scenes'){const A=await import('./atelier.mjs'),X=await import(`./${dos}/${id}.mjs`),m=X.default,{W,H}=A,f=A.PAVE?'pave':'cube',j=relever(m,false),n=relever(m,true),c=cadre(W,H,[...j.vues,...n.vues]);let poids=0;
  for(const [nom,r] of [['jour',j],['nuit',n]]){const V=r.vues.map(v=>rogner(v,W,c)),l=c[2]-c[0],h=c[3]-c[1],b=X.planche?png(l,h*V.length,[Int32Array.from(V.flatMap(v=>[...v]))],[0]):png(l,h,V,r.durees);poids+=b.length;fs.writeFileSync(path.join(dos==='scenes'?IMAGES:path.join(IMAGES,dos),`${id}-${f}-${nom}.png`),b);}
  return {taille:[c[2]-c[0],c[3]-c[1]],poids};}

if(process.send){process.on('message',async(t)=>{if(!t)process.exit();try{const r=await etape(t.id,t.dos);process.send({...t,...r},()=>process.exit());}catch(e){console.error(t.id,process.env.BLOC,e.message);process.exit(1);}});}
else{const debut=Date.now(),voulus=process.argv.slice(2),noms=fs.readdirSync(path.join(ICI,'scenes')).filter(f=>f.endsWith('.mjs')).map(f=>f.slice(0,-4)),bon=(n)=>!voulus.length||voulus.includes(n),F1=path.join(RACINE,'js/illustrations.js'),lister=(d)=>fs.readdirSync(path.join(ICI,d)).filter(f=>f.endsWith('.mjs')&&!f.startsWith('pieces')).map(f=>f.slice(0,-4)),concepts=lister('concepts'),AUTRES=['cas','exemples'],autres=AUTRES.flatMap(d=>lister(d).map(n=>[d,n])),pris=([d,n])=>bon(n)||voulus.includes(d)||voulus.includes(d+'/'+n);
  const lire=(f,nom)=>{try{return new Function(fs.readFileSync(f,'utf8')+`;return ${nom};`)();}catch{return {};}};for(const d of ['concepts',...AUTRES,'parties'])fs.mkdirSync(path.join(IMAGES,d),{recursive:true});
  const taches=[...PARTIES.filter(n=>bon(n)||voulus.includes('parties')).map(id=>({id,b:'cube',dos:'parties'})),...noms.filter(bon).flatMap(id=>['pave','cube'].map(b=>({id,b}))),...concepts.filter(bon).flatMap(id=>['pave','cube'].map(b=>({id,b,dos:'concepts'}))),...autres.filter(pris).flatMap(([dos,id])=>['pave','cube'].map(b=>({id,b,dos})))];for(const v of voulus)if(v!=='parties'&&!PARTIES.includes(v)&&!noms.includes(v)&&!AUTRES.includes(v)&&!autres.some(([d,n])=>v===n||v===d+'/'+n)){console.error('inconnu :',v);process.exit(1);}
  const T=voulus.length?lire(F1,'ILLUSTRATIONS'):{};let poids=0,rate=0;const file=[...taches];
  await Promise.all(Array.from({length:Math.max(1,Math.min(9,os.cpus().length-2))},async()=>{while(file.length){const t=file.shift();await new Promise(ok=>{const p=fork(import.meta.filename,[],{env:{...process.env,BLOC:t.b}});p.on('message',r=>{(T[(r.dos?r.dos+'/':'')+r.id]??={})[r.b]=r.taille;poids+=r.poids;});p.on('exit',c=>{if(c)rate++;ok();});p.send(t);});}}));
  if(rate){console.error(rate,'image(s) en échec : rien n’est écrit dans js/');process.exit(1);}
  const tete='// Fichier généré par « node objets/generer.mjs » : ne pas le modifier à la main.\n',ordre=(o,L)=>Object.fromEntries(L.filter(n=>o?.[n]).map(n=>[n,o[n]]));
  fs.writeFileSync(F1,`${tete}// La taille, en pixels, des formats de chaque illustration. L'objet d'une partie n'a que le cube.\nconst ILLUSTRATIONS = {\n${Object.entries(ordre(T,[...PARTIES.map(n=>'parties/'+n),...noms,...concepts.map(n=>'concepts/'+n),...autres.map(a=>a.join('/'))])).map(([n,o])=>`  ${JSON.stringify(n)}: { ${o.pave?`pave: ${JSON.stringify(o.pave)}, `:''}cube: ${JSON.stringify(o.cube)} },`).join('\n')}\n};\n`);
  console.log(`${taches.length} dessins, ${Math.round(poids/1024)} Ko d'images, ${((Date.now()-debut)/1000).toFixed(1)} s`);
  await import('./fonds.mjs');}
