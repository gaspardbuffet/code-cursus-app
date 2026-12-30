// L'objet carte : un nom, une image, une phrase, des étiquettes. Son état se lit sans un mot (css/carte.css).
// Aucune carte n'a encore d'image : le nom et la phrase prennent toute la place. Avec c.image, la vue s'ajoute au-dessus.
import {T,tr,nom,phrase} from './langue.js';
import {nomDomaine,couleur} from './familles.js';

const calme=matchMedia('(prefers-reduced-motion:reduce)');
const REPOS={x:50,y:35,eclat:0,taille:1};

export const cree=(balise,texte,classe)=>{const e=document.createElement(balise);if(texte)e.textContent=texte;if(classe)e.className=classe;return e};

function face(c,sue){
  const f=cree('span','','face '+(sue?'vive':'mate')),dedans=cree('span','','dedans'),dit=cree('span','','dit'),tags=cree('span','','tags');
  const films=()=>sue?[cree('span','','film iris'),cree('span','','film grain')]:[];
  for(const d of c.domaines){const t=cree('span'),i=cree('i');i.style.setProperty('--c',couleur[d]);t.append(i,tr(nomDomaine[d]));tags.append(t)}
  dit.append(cree('span',nom(c),'nom'),cree('span',phrase(c),'phrase'),tags);
  if(c.image){const vue=cree('span','','vue'),i=cree('img');i.src=c.image;i.alt='';i.draggable=false;vue.append(i,...films());dedans.append(vue,dit)}
  else{f.classList.add('sansimage');dedans.append(...films(),dit)}
  f.append(dedans);
  if(sue)f.append(cree('span','','film lueur'));
  return f;
}

const dit=(c,sue)=>`${nom(c)}, ${T(sue?'carteSue':'carteMate')}`;

/** La carte en grand : ses deux faces, prête à changer d'état. Maîtrisée, elle bouge d'elle-même. */
export function grandeCarte(c,sue){
  const e=cree('div','','carte'),corps=cree('span','','corps');
  e.setAttribute('role','img');
  corps.append(face(c,false),face(c,true),cree('span','','onde'));
  e.append(cree('span','','ombre'),corps);
  e.style.setProperty('--c',couleur[c.tags[0]]);
  e.dataset.sue=sue;e.setAttribute('aria-label',dit(c,sue));
  anime(e,true);
  return e;
}

/** Fait passer une grande carte d'un état à l'autre : la couleur se répand depuis son centre. */
export function passe(e,c,sue){
  const m=mouvements.get(e);
  e.dataset.sue=sue;e.setAttribute('aria-label',dit(c,sue));
  clearTimeout(m.fin);e.classList.remove('passe');
  if(sue&&!calme.matches){m.vitesse.taille=-.022;e.classList.add('passe');m.fin=setTimeout(()=>e.classList.remove('passe'),1100)}
  part();
}

/** La carte en petit, pour la collection : une seule face, immobile hors du pointeur. */
export function petiteCarte(c,sue){
  const e=cree('button','','carte legere');
  e.type='button';e.style.setProperty('--c',couleur[c.tags[0]]);
  peint(e,c,sue);
  e.onpointerenter=p=>{if(p.pointerType==='mouse'&&!mouvements.has(e)){anime(e,false);e.onpointermove(p)}};
  return e;
}
export function peint(e,c,sue){
  const corps=cree('span','','corps');corps.append(face(c,sue));
  e.replaceChildren(corps);e.dataset.sue=sue;e.setAttribute('aria-label',dit(c,sue));
}

/* Le mouvement : un ressort par grandeur (place de la lumière, éclat, taille), une seule boucle pour toutes les cartes */
const mouvements=new Map();
let tourne=false,avant=0;

function anime(e,vit){
  const m={vit,couleur:e.style.getPropertyValue('--c'),phase:mouvements.size*1.7,dessus:false,but:{...REPOS},valeur:{...REPOS},vitesse:{x:0,y:0,eclat:0,taille:0}};
  const borne=v=>Math.max(0,Math.min(100,v));
  e.onpointermove=e.onpointerdown=p=>{const r=e.getBoundingClientRect();m.dessus=true;Object.assign(m.but,{x:borne((p.clientX-r.left)/r.width*100),y:borne((p.clientY-r.top)/r.height*100),eclat:1,taille:1.03});part()};
  const quitte=()=>{m.dessus=false;Object.assign(m.but,REPOS);part()};
  e.onpointerleave=e.onpointercancel=quitte;
  e.onpointerup=p=>{if(p.pointerType!=='mouse')quitte()};
  mouvements.set(e,m);part();
}
function part(){if(!tourne){tourne=true;avant=performance.now();requestAnimationFrame(pas)}}

function pas(t){
  const dt=Math.max(.1,Math.min(2,(t-avant)/16.7));avant=t; // la première image peut être datée d’avant le départ
  let actif=false;
  for(const [e,m] of mouvements){
    if(!e.isConnected){mouvements.delete(e);continue}
    const sue=e.dataset.sue==='true';
    if(!m.dessus){
      if(m.vit&&sue&&!calme.matches){Object.assign(m.but,{x:50+32*Math.sin(t/2100+m.phase),y:42+20*Math.cos(t/2900+m.phase),eclat:.35});actif=true}
      else Object.assign(m.but,REPOS);
    }
    let bouge=0;
    for(const k in m.valeur){
      const force=m.dessus?.13:.035,frein=m.dessus?.72:.84;
      m.vitesse[k]=(m.vitesse[k]+(m.but[k]-m.valeur[k])*force*dt)*frein**dt;
      m.valeur[k]+=m.vitesse[k]*dt;
      bouge+=Math.abs(m.vitesse[k])*(k==='x'||k==='y'?1:100);
    }
    if(bouge>.01)actif=true;
    else if(!m.vit&&!m.dessus){e.removeAttribute('style');e.style.setProperty('--c',m.couleur);mouvements.delete(e);continue}
    pose(e,m,sue);
  }
  if(actif&&!document.hidden)requestAnimationFrame(pas);else tourne=false;
}
function pose(e,m,sue){
  const {x,y,eclat,taille}=m.valeur,fige=calme.matches,angle=fige?0:sue?.3:.17,s=e.style;
  s.setProperty('--x',x.toFixed(2));s.setProperty('--y',y.toFixed(2));s.setProperty('--brille',Math.max(0,eclat).toFixed(3));
  s.setProperty('--s',fige?1:taille.toFixed(4));
  s.setProperty('--ry',((x-50)*angle).toFixed(2)+'deg');
  s.setProperty('--rx',((y-(m.dessus||eclat>.02?50:35))*-angle*.8).toFixed(2)+'deg');
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)part()});

/* Les paillettes de la face maîtrisée, dessinées une seule fois */
{
  const toile=document.createElement('canvas');toile.width=toile.height=320;
  const g=toile.getContext('2d');
  for(let i=0;i<620;i++){const v=Math.random(),t=v>.93?3:v>.6?2:1.2;g.fillStyle=`hsl(${Math.random()*360} 80% ${60+v*30}% / ${.25+v*.75})`;g.fillRect(Math.random()*317,Math.random()*317,t,t)}
  document.documentElement.style.setProperty('--grain',`url(${toile.toDataURL()})`);
}
