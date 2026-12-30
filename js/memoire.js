// Ce que l'app retient, sur l'appareil seulement : réglages, cartes épinglées, cartes maîtrisées.
export function lit(cle){try{return localStorage.getItem(cle)}catch{return null}}
export function ecrit(cle,valeur){try{localStorage.setItem(cle,valeur)}catch{}}
export function litObjet(cle){try{return JSON.parse(lit(cle))||{}}catch{return {}}}

// Un ensemble de cartes : identifiant → date de l'ajout
function registre(cle){
  const cartes=litObjet(cle);
  return {
    a:id=>id in cartes,
    bascule(id){if(id in cartes)delete cartes[id];else cartes[id]=Date.now();ecrit(cle,JSON.stringify(cartes));return id in cartes},
    liste:()=>Object.keys(cartes).sort((x,y)=>cartes[x]-cartes[y]),
  };
}
export const epinglees=registre('cartes-epingles');
export const maitrisees=registre('cartes-maitrise');
