// Les familles et leurs domaines, dans l'ordre d'affichage : [clé dans cartes.txt, nom, ce qu'on y trouve].
export const FAMILLES=[
['La machine',[['matériel','Matériel','Les pièces et les appareils'],['électronique','Électronique','Du courant à la puce'],['système','Système','Ce qui fait vivre l’ordinateur']]],
['Écrire un logiciel',[['code','Code','Les idées communes à tous les programmes'],['langage','Langages','Leurs rôles et leurs origines'],['architecture','Architecture','Organiser un système'],['outil','Git et outils','Garder l’histoire et travailler à plusieurs']]],
['Mettre en ligne',[['réseau','Réseaux','Comment les machines se joignent'],['web','Web','Des pages aux applications'],['infra','Infrastructure','Héberger, déployer, tenir la charge'],['sécurité','Sécurité','Protéger et reconnaître']]],
['Données et IA',[['données','Données','Ranger, chercher, analyser'],['IA','IA','Apprentissage, LLM et agents']]],
['Créer un produit',[['graphisme','Graphisme','La forme : espace, couleur, lettres et images'],['design','Design','L’usage : structurer, guider, répondre'],['recherche','Recherche','Observer, demander, vérifier'],['produit','Produit','Du besoin au produit, puis à la mesure'],['méthode','Méthodes','Les façons de mener un projet'],['métier','Métiers','Qui fait quoi']]],
['Diriger une entreprise',[['management','Management','Du sommet au terrain : diriger, organiser, décider, faire agir'],['business','Business','Un marché, une offre et un modèle'],['finance','Finance','D’où vient l’argent, où il va'],['marketing','Marketing','Comprendre un marché et s’y faire choisir'],['opérations','Opérations','Produire et livrer, jour après jour']]],
['Comprendre le monde',[['science','Science','Matière, énergie, vivant, univers'],['maths','Maths','Les nombres et le raisonnement'],['statistiques','Statistiques','Mesurer, comparer et douter'],['géométrie','Géométrie','Les formes, les distances et l’espace'],['histoire','Histoire','Les personnes et les moments, dans l’ordre du temps']]],
['Jouer et inventer',[['jeu','Jeux vidéo','Des règles, des images, des mondes'],['robotique','Robotique','Percevoir, décider, agir']]]];

export const nomDomaine={},couleur={},domaines=[];
FAMILLES.forEach(([,liste],i)=>{for(const [cle,nom] of liste){nomDomaine[cle]=nom;couleur[cle]=`var(--c${i+1})`;domaines.push(cle)}});
