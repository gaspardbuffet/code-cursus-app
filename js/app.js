// L'app : la vue d'ensemble, la collection, la fiche d'une carte et sa lecture.
import {FAMILLES,nomDomaine,couleur,domaines} from './familles.js';
import {langue,changeLangue,T,tr,nom,phrase,sigles,nombre,insecables} from './langue.js';
import {ecrit,litObjet,epinglees,maitrisees} from './memoire.js';
import {cree,grandeCarte,petiteCarte,peint,passe} from './carte.js';

const $=id=>document.getElementById(id);
const plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const label=d=>tr(nomDomaine[d]);
const bouton=(texte,classe,geste)=>{const b=cree('button',texte,classe);b.type='button';b.onclick=geste;return b};
const carre=d=>{const s=cree('span','','carre');s.style.setProperty('--c',couleur[d]);return s};

/* Les cartes : écrites par cartes/generer.py */
let donnees;
try{const r=await fetch('donnees/cartes.json');if(!r.ok)throw new Error(r.status);donnees=await r.json()}
catch(e){$('total').textContent='';$('surtotal').textContent=T('erreurListe');throw e}
const developpees=new Set(donnees.developpees);
const cartes=donnees.cartes.map(([id,nom,phrase,tags,en,enPhrase,siglesFr,siglesEn])=>({id,nom,phrase,en,enPhrase,siglesFr,siglesEn,tags,domaines:tags.filter(t=>nomDomaine[t]),
  texte:plat([nom,phrase,en,enPhrase,...siglesFr.map(s=>s[1]),...siglesEn.map(s=>s[1])].join(' ')),
  aSigle:[...siglesFr,...siglesEn].some(s=>nom.includes(s[0]))}));
const parId=Object.fromEntries(cartes.map(c=>[c.id,c]));

let vue='ensemble',lue=null;

/* Filtres */
const filtres={dom:new Set,etat:new Set,nature:new Set};
const ETAT={apprendre:c=>!maitrisees.a(c.id),sue:c=>maitrisees.a(c.id)};
const NATURE={multi:c=>c.domaines.length>1,seul:c=>c.domaines.length===1,sigle:c=>c.aSigle,personne:c=>c.tags.includes('personne')};
const OPPOSES=[['multi','seul'],['apprendre','sue']]; // l'un exclut l'autre
const recherche=()=>plat($('cherche').value.trim());
const garde=(c,q)=>(!q||c.texte.includes(q))&&(!filtres.dom.size||c.domaines.some(d=>filtres.dom.has(d)))
  &&[...filtres.etat].every(k=>ETAT[k](c))&&[...filtres.nature].every(k=>NATURE[k](c));
const filtre=()=>!!recherche()||Object.values(filtres).some(s=>s.size);

const compte=f=>cartes.filter(f).length;
const simples=regles=>()=>[['',Object.keys(regles).map(k=>[k,T(k),compte(regles[k])])]];
const OPTIONS={dom:()=>FAMILLES.map(([famille,liste])=>[tr(famille),liste.map(([d])=>[d,label(d),compte(c=>c.domaines.includes(d))])]),etat:simples(ETAT),nature:simples(NATURE)};
const facettes={};
let menuOuvert=null;
function fermeMenu(rendFocus){
  if(!menuOuvert)return;
  const {menu,btn}=menuOuvert;menuOuvert=null;menu.remove();btn.setAttribute('aria-expanded','false');
  if(rendFocus)btn.focus();
}
for(const cle in filtres){
  const boite=cree('div','','facette'),btn=bouton('','btn',()=>{
    if(menuOuvert?.cle===cle)return fermeMenu();
    fermeMenu();
    const menu=cree('div','','pop');menu.setAttribute('role','group');menu.setAttribute('aria-label',T(cle));
    for(const [titre,options] of OPTIONS[cle]()){
      if(titre)menu.append(cree('h3',titre));
      for(const [k,texte,n] of options){
        const l=cree('label'),i=cree('input');
        i.type='checkbox';i.dataset.k=k;i.checked=filtres[cle].has(k);
        i.onchange=()=>{
          if(i.checked)filtres[cle].add(k);else filtres[cle].delete(k);
          const autre=OPPOSES.find(p=>p.includes(k))?.find(x=>x!==k);
          if(i.checked&&autre){filtres[cle].delete(autre);menu.querySelector(`[data-k=${autre}]`).checked=false}
          change();
        };
        l.append(i);if(cle==='dom')l.append(carre(k));
        l.append(cree('span',texte),cree('span',nombre(n),'doux'));menu.append(l);
      }
    }
    boite.append(menu);menuOuvert={cle,menu,btn};btn.setAttribute('aria-expanded','true');
  });
  btn.setAttribute('aria-expanded','false');
  boite.append(btn);$('efface').before(boite);facettes[cle]={boite,btn};
}
function boutonsFiltres(){
  for(const cle in filtres){
    const {btn}=facettes[cle],s=filtres[cle];
    btn.replaceChildren(cree('span',T(cle)));btn.classList.toggle('actif',s.size>0);
    if(s.size)btn.append(cree('span',''+s.size,'badge court'),cree('span',s.size>2?s.size+T('selection'):[...s].map(k=>cle==='dom'?label(k):T(k)).join(', '),'badge long'));
  }
  $('efface').hidden=!filtre();
}
function vide(){$('cherche').value='';for(const cle in filtres)filtres[cle].clear();fermeMenu()}
function change(){quitte();boutonsFiltres();retient();compteTout()}
const retient=()=>ecrit('cartes-nav',JSON.stringify({vue,f:Object.fromEntries(Object.entries(filtres).map(([k,s])=>[k,[...s]]))}));

/* Vue d'ensemble et collection */
const carres={},lignes={},petites={},groupes={};
function construit(){
  $('viz').replaceChildren();$('bloc').replaceChildren();$('detail').replaceChildren();$('detail').dataset.rang='';
  for(const [famille,liste] of FAMILLES){
    const section=cree('section','','famille'),titre=cree('h2');
    titre.append(carre(liste[0][0]),tr(famille));section.append(titre);
    for(const [d,,contenu] of liste){
      const lot=cartes.filter(c=>c.tags[0]===d);
      const ligne=cree('div','','ligne'),bande=cree('div','','bande'),n=cree('span','','nb');
      const b=bouton(label(d),'',()=>{const seul=filtres.dom.size===1&&filtres.dom.has(d);filtres.dom.clear();if(!seul)filtres.dom.add(d);fermeMenu();change()});
      bande.style.setProperty('--c',couleur[d]);bande.setAttribute('role','img');
      for(const c of lot){
        const petit=cree('i');petit.dataset.id=c.id;
        const grand=petit.cloneNode();grand.style.setProperty('--c',couleur[d]);
        carres[c.id]=[petit,grand];bande.append(petit);$('bloc').append(grand);
      }
      ligne.append(b,bande,n);section.append(ligne);lignes[d]={b,n,bande,total:lot.length};
      const groupe=cree('section','','groupe'),h3=cree('h3'),np=cree('span','','doux'),paquet=cree('div','','paquet');
      h3.append(carre(d),label(d),np);
      for(const c of lot){const e=petiteCarte(c,maitrisees.a(c.id));e.onclick=()=>ouvre(c);petites[c.id]=e;paquet.append(e)}
      groupe.append(h3,cree('p',tr(contenu),'doux'),paquet);$('detail').append(groupe);groupes[d]={groupe,np};
    }
    $('viz').append(section);
  }
  $('viz').style.setProperty('--max',Math.max(...domaines.map(d=>lignes[d].total)));
}
const enTete=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([d,k])=>`${label(d)} (${nombre(k)})`).join(', ');
function compteTout(){
  const q=recherche(),actif=filtre(),parDomaine={},touches={};let total=0,sues=0;
  for(const c of cartes){
    const ok=garde(c,q),sue=maitrisees.a(c.id);
    if(sue)sues++;
    if(ok){total++;parDomaine[c.tags[0]]=(parDomaine[c.tags[0]]||0)+1;for(const d of c.domaines)touches[d]=(touches[d]||0)+1}
    for(const m of carres[c.id]){m.classList.toggle('non',!ok);m.classList.toggle('sue',sue)}
    petites[c.id].hidden=!ok;
  }
  for(const d of domaines){
    const n=parDomaine[d]||0,l=lignes[d];
    l.n.textContent=actif?`${nombre(n)} / ${l.total}`:l.total;l.n.classList.toggle('vide',!n);l.b.setAttribute('aria-pressed',filtres.dom.has(d));
    l.bande.setAttribute('aria-label',label(d)+T('deux')+(actif?n+T('sur')+l.total:l.total)+T('cartes'));
    groupes[d].groupe.hidden=!n;groupes[d].np.textContent=n;
  }
  $('total').textContent=nombre(total)+(total===1||langue==='fr'&&!total?T('carte'):T('cartes'));
  $('surtotal').textContent=actif?T('sur').trim()+' '+nombre(cartes.length):sues?`${nombre(sues)} ${T('suesN')(sues)}`:'';
  let p='';
  if(actif&&filtres.dom.size===1){const [d]=filtres.dom;delete touches[d];const voisins=enTete(touches,4);if(voisins)p=label(d)+T('liens')+voisins+'.'}
  else if(actif&&total)p=T('trouve')+enTete(parDomaine,3)+'.';
  $('phraseviz').textContent=p;$('phraseviz').hidden=!p;$('bloc').setAttribute('aria-label',$('total').textContent);
  // Les domaines filtrés passent devant
  const rang=[...domaines].sort((a,b)=>filtres.dom.has(b)-filtres.dom.has(a)),cle=rang.join();
  if($('detail').dataset.rang!==cle){$('detail').dataset.rang=cle;$('detail').append(...rang.map(d=>groupes[d].groupe))}
  $('rien').hidden=total>0||!!lue;
}
/* Le bloc : le nombre de colonnes qui laisse le moins de vide sur la dernière ligne */
new ResizeObserver(()=>{
  const w=$('bloc').clientWidth;if(!w)return;
  const max=Math.floor(w/(w<600?13:19)),n=cartes.length;let mieux=max,reste=n;
  for(let c=max;c>max-7&&c>0;c--){const v=(c-n%c)%c;if(v<reste){reste=v;mieux=c}}
  $('bloc').style.gridTemplateColumns=`repeat(${mieux},minmax(0,1fr))`;
}).observe($('bloc'));

const bulle=$('bulle'),cacheBulle=()=>{bulle.hidden=true};
$('ensemble').onpointermove=e=>{
  if(e.pointerType==='touch')return;
  const m=e.target.closest('i');if(!m)return cacheBulle();
  const c=parId[m.dataset.id];
  bulle.firstChild.textContent=nom(c);bulle.lastChild.textContent=phrase(c);bulle.hidden=false;
  const r=m.getBoundingClientRect(),w=bulle.offsetWidth,h=bulle.offsetHeight;
  bulle.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';
  bulle.style.top=(r.top-h-8<8?r.bottom+8:r.top-h-8)+'px';
};
$('ensemble').onpointerleave=cacheBulle;
addEventListener('scroll',cacheBulle,{passive:true});
$('ensemble').onclick=e=>{const m=e.target.closest('i');if(m)ouvre(parId[m.dataset.id])};

/* Une carte et les gestes qui vont avec */
function remplitSigles(ou,c){
  ou.replaceChildren(...sigles(c).map(([sigle,entier,l])=>{const d=cree('div'),e=cree('span',entier);if(l)e.lang=l;d.append(sigle+T('deux'),e);return d}));
}
const texteEpingle=c=>T(epinglees.a(c.id)?'retirer':'epingler');
const boutonEpingle=(c,b=bouton('','btn'))=>{b.textContent=texteEpingle(c);b.onclick=()=>{epinglees.bascule(c.id);b.textContent=texteEpingle(c);montreEpingles()};return b};
// En attendant les jeux, la maîtrise se déclare d'un bouton
function boutonMaitrise(c,grande){
  const b=bouton('','btn'),ecris=()=>{const sue=maitrisees.a(c.id);b.textContent=T(sue?'revoir':'maitriser')};
  b.onclick=()=>{const sue=maitrisees.bascule(c.id);passe(grande,c,sue);peint(petites[c.id],c,sue);ecris();compteTout()};
  ecris();return b;
}
function montreEpingles(){
  const liste=epinglees.liste().filter(id=>parId[id]).map(id=>parId[id]);
  $('epingles').classList.toggle('sans',!liste.length);$('ev').hidden=liste.length>0;
  $('el').replaceChildren(...liste.map(c=>{
    const b=bouton('','',()=>developpees.has(c.id)?location.hash=c.id:ouvre(c));
    b.setAttribute('aria-pressed',c.id===lue);b.append(carre(c.tags[0]),nom(c));return b;
  }));
}

/* La fiche */
const fiche=$('fiche');
function ouvre(c){
  cacheBulle();
  const grande=grandeCarte(c,maitrisees.a(c.id)),fs=cree('div','','sigles'),gestes=cree('div','','gestes');
  fs.id='fs';remplitSigles(fs,c);
  if(developpees.has(c.id)&&lue!==c.id)gestes.append(bouton(T('lire'),'btn plein',()=>{fiche.close();location.hash=c.id}));
  gestes.append(boutonMaitrise(c,grande),boutonEpingle(c),bouton(T('fermer'),'btn nu',()=>fiche.close()));
  fiche.setAttribute('aria-label',nom(c));fiche.replaceChildren(grande,fs,gestes);
  if(!fiche.open)fiche.showModal();
}
// L'événement arrive après coup : une autre carte a pu être ouverte entre-temps
fiche.onclose=()=>{if(fiche.open)return;fiche.replaceChildren();if(lue)montreLecture()};
fiche.onclick=e=>{if(e.target===fiche)fiche.close()};

/* La lecture : l'adresse #id ouvre une carte développée, le retour du navigateur la referme */
const textes={};
async function charge(id){
  const cle=`${id}.${langue}`;
  if(!textes[cle]){const r=await fetch(`cartes/developpees/${cle}.html`);if(!r.ok)throw new Error(r.status);const t=await r.text();textes[cle]=cle.endsWith('.fr')?insecables(t):t}
  return textes[cle];
}
function montreLecture(){
  const c=parId[lue],grande=grandeCarte(c,maitrisees.a(c.id));
  $('fin').replaceChildren(grande,boutonMaitrise(c,grande));boutonEpingle(c,$('epinglelue'));
}
function montre(){
  $('ensemble').hidden=!!lue||vue!=='ensemble';$('detail').hidden=!!lue||vue!=='cartes';$('resume').hidden=!!lue;$('lecture').hidden=!lue;
  document.body.classList.toggle('lit',!!lue);montreEpingles();
  for(const b of $('nav').children)b.setAttribute('aria-pressed',!lue&&b.dataset.vue===vue);
  document.title=lue?`${nom(parId[lue])} · Code Cursus`:'Code Cursus';
  if(lue)return remplitLecture();
}
async function remplitLecture(){
  const id=lue,l=langue,c=parId[id];
  $('lt').replaceChildren(...c.domaines.map(d=>{const s=cree('span','','badge');s.append(carre(d),label(d));return s}));
  $('ln').textContent=nom(c);remplitSigles($('ls'),c);$('lp').textContent=phrase(c);$('lc').replaceChildren();montreLecture();
  let texte;
  try{texte=await charge(id)}catch{if(lue===id)$('lc').append(cree('p',T('erreur'),'doux'));return}
  if(lue!==id||langue!==l)return;
  $('lc').innerHTML=texte;
  const definition=$('lc').querySelector('[data-definition]');
  if(definition){$('lp').replaceChildren(...definition.children);definition.remove()}
  // « Voir aussi » : le nom et la phrase viennent de la liste des cartes
  for(const u of $('lc').querySelectorAll('[data-voir]'))u.replaceChildren(...u.dataset.voir.split(' ').map(i=>{const li=cree('li'),b=cree('button',nom(parId[i]));b.dataset.carte=i;li.append(b,cree('span',phrase(parId[i])));return li}));
  for(const b of $('lecture').querySelectorAll('[data-carte]')){b.type='button';b.onclick=()=>ouvre(parId[b.dataset.carte])}
}
function quitte(){if(!lue)return;lue=null;history.pushState(null,'',location.pathname+location.search);montre()}
addEventListener('popstate',suitAdresse);
function suitAdresse(){
  const i=location.hash.slice(1),id=developpees.has(i)?i:null;if(id===lue)return;
  lue=id;fermeMenu();if(fiche.open)fiche.close();cacheBulle();montre();if(!lue)compteTout();
  scrollTo(0,0);if(lue)$('ln').focus({preventScroll:true});
}
$('retour').onclick=()=>{quitte();compteTout();scrollTo(0,0)};

/* Recherche : les domaines filtrent, les cartes ouvrent leur fiche */
const champ=$('cherche'),menu=$('sugg');let choisie=-1;
const cacheSuggestions=()=>{menu.hidden=true;choisie=-1;champ.setAttribute('aria-expanded','false');champ.removeAttribute('aria-activedescendant')};
function vise(i){
  const o=[...menu.querySelectorAll('[role=option]')];if(!o.length)return;
  choisie=(i+o.length)%o.length;o.forEach((e,k)=>e.setAttribute('aria-selected',k===choisie));champ.setAttribute('aria-activedescendant',o[choisie].id);
}
function suggere(){
  const q=recherche();cacheSuggestions();menu.replaceChildren();if(!q)return;
  const note=t=>{const x=plat(t);return x===q?0:x.startsWith(q)?1:x.split(/[^a-z0-9]+/).some(m=>m.startsWith(q))?2:x.includes(q)?3:9};
  const tri=(l,f)=>l.map(e=>[f(e),e]).filter(e=>e[0]<9).sort((a,b)=>a[0]-b[0]).map(e=>e[1]);
  const doms=tri(domaines,d=>note(label(d))).slice(0,3),lot=tri(cartes,c=>{const n=note(nom(c));return n<9?n:c.texte.includes(q)?4:9}).slice(0,8);
  let k=0;
  const option=(d,texte,precision,geste)=>{
    const e=cree('div');e.id='s-'+k++;e.setAttribute('role','option');e.setAttribute('aria-selected','false');
    e.append(carre(d),cree('span',texte));if(precision)e.append(cree('span',precision,'doux'));
    e.onclick=()=>{cacheSuggestions();champ.blur();champ.value='';geste()};menu.append(e);
  };
  if(doms.length){menu.append(cree('h3',T('doms')));for(const d of doms)option(d,label(d),'',()=>{filtres.dom.clear();filtres.dom.add(d);change();scrollTo(0,0)})}
  if(lot.length){menu.append(cree('h3',T('liste')));for(const c of lot)option(c.tags[0],nom(c),label(c.tags[0]),()=>{change();ouvre(c)})}
  if(k){menu.hidden=false;menu.scrollTop=0;champ.setAttribute('aria-expanded','true')}
}
menu.onmousedown=e=>e.preventDefault();
menu.onpointermove=e=>{const o=e.target.closest('[role=option]');if(o)vise([...menu.querySelectorAll('[role=option]')].indexOf(o))};
champ.onfocus=()=>{fermeMenu();suggere()};champ.onblur=cacheSuggestions;
champ.oninput=()=>{change();suggere()};
champ.onkeydown=e=>{
  if(menu.hidden)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();vise(e.key==='ArrowDown'?choisie+1:choisie<0?-1:choisie-1);menu.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();if(choisie>=0)menu.querySelector('[aria-selected=true]').click();else cacheSuggestions()}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cacheSuggestions()}
};
$('efface').onclick=()=>{vide();change();champ.focus({preventScroll:true})};
addEventListener('pointerdown',e=>{if(menuOuvert&&!facettes[menuOuvert.cle].boite.contains(e.target))fermeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape')fermeMenu(true)});

/* Navigation, thème et langue */
const racine=document.documentElement,MODES=['systeme','clair','sombre'];
function montreMode(){const t=T(racine.dataset.mode);$('mode').textContent=t;$('mode').setAttribute('aria-label',T('theme')+T('deux')+t)}
$('mode').onclick=()=>{racine.dataset.mode=MODES[(MODES.indexOf(racine.dataset.mode)+1)%3];ecrit('cartes-mode',racine.dataset.mode);montreMode()};
function traduit(){
  racine.lang=langue;for(const e of document.querySelectorAll('[data-t]'))e.textContent=T(e.dataset.t);
  $('nav').setAttribute('aria-label',T('vues'));champ.placeholder=T('chercher');champ.setAttribute('aria-label',T('chercher'));menu.setAttribute('aria-label',T('chercher'));
  $('langue').textContent=T('bascule');$('langue').lang=langue==='fr'?'en':'fr';
  cacheSuggestions();fermeMenu();montreMode();construit();
}
function dessine(){fermeMenu();cacheBulle();montre();retient();boutonsFiltres();compteTout()}
$('langue').onclick=()=>{changeLangue();traduit();dessine()};
$('nav').onclick=e=>{const b=e.target.closest('[data-vue]');if(b){vue=b.dataset.vue;quitte();dessine();scrollTo(0,0)}};

/* Départ : la vue et les filtres de la dernière visite, puis l'adresse */
{
  const {vue:v,f={}}=litObjet('cartes-nav'),connus={dom:nomDomaine,etat:ETAT,nature:NATURE};
  if(v==='cartes')vue=v;
  for(const cle in filtres)for(const k of f[cle]||[])if(k in connus[cle])filtres[cle].add(k);
  const i=location.hash.slice(1);if(developpees.has(i))lue=i;
  traduit();dessine();
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
