# Code Cursus

Comprendre le code et l'informatique en 30 étapes courtes, du binaire aux agents IA. L'application s'installe sur téléphone et fonctionne hors connexion.

Chaque partie et chaque étape a son objet en pixel art. Celui d'une étape est complet dès l'arrivée sur la page. Celui d'une partie montre la progression : net et en couleur pour les étapes validées, encore en gros pixels gris pour la suite. Entre les deux, les pixels se divisent et prennent leur couleur peu à peu. Le passage avance de gauche à droite. Chaque objet a un petit mouvement. Le rouge marque l'endroit en cours et l'action.

## Lancer

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il n'y a ni installation ni compilation.

## Le parcours

1. **Accueil** : les six parties, chacune nette et en couleur à la mesure des étapes validées, et le bouton pour reprendre.
2. **Partie** : ses étapes et leur état (En cours, Quiz à faire, Validée).
3. **Étape** : une seule page à faire défiler. Son illustration est complète dès l'arrivée. La position est gardée : au retour, le passage est surligné un instant.
4. **Quiz** : une question manquée revient à la fin. Une fois toutes les questions réussies, l'étape est validée, et l'objet de sa partie avance d'autant.

L'action principale est toujours en bas de l'écran, alignée sur le contenu. Pendant la lecture, elle attend à la fin du texte.

## La structure d'une étape

1. **L'introduction** : deux paragraphes qui racontent une situation, en phrases complètes, et montrent ce qu'elle a d'étonnant. Les faits sont vrais et sourcés, ou annoncés comme imaginaires.
2. **La question** : elle découle de l'introduction. C'est une phrase mise en exergue entre deux filets, et non un titre.
3. **Le récit** : un texte continu, avec ses exemples et ses pratiques.
4. **À retenir** : la réponse complète à la question. Elle se comprend sans avoir lu la page.
5. **Le quiz** : 5 ou 6 questions, une par notion importante. Une question manquée revient à la fin.

Dans le code, `recit` est une liste où se suivent des paragraphes, `{ titre }`, `{ exemple }` et `{ pratique }`.

## Écrire un contenu

**Le fil**
- Un seul cas traverse le sujet du début à la fin quand c'est possible : le document perdu, le distributeur, la boutique.
- La première section répond à la question.
- Un titre annonce ce qui va être expliqué : « Le cache réduit encore l'attente ». Il ne pose pas de question.
- Chaque section part de ce que la précédente laisse en suspens.
- Un mot technique est expliqué avant d'être utilisé.
- L'explication passe avant l'image. Une comparaison ne sert que si elle éclaire, et tient en une phrase.

**Les exemples**
- Le texte annonce l'exemple, puis le commente.
- Un exemple explique, sans mode d'emploi : pas de « Avancer », « Choisir » ou « Observer ». La consigne ne donne qu'un fait nécessaire.
- Un déroulé ou une comparaison se voit d'un coup. Pas de Suivant / Précédent, ni de bouton qui cache un texte.
- Un curseur ne se justifie que si bouger la valeur apprend quelque chose.
- Un exemple se regarde avant de se lire. S'il n'est pas déjà visuel (couleur, courbe, page web), un dessin au trait montre le mécanisme. Le code et les tableaux de données restent tels quels quand ils sont le sujet.
- Des données inventées sont signalées.

**« À retenir »**
- Trois courts paragraphes, en phrases complètes. Le premier répond à la question.
- Chaque mot technique y est expliqué de nouveau, avec un exemple concret.
- Rien n'y renvoie au reste de la page.

**Le ton et les questions**
- Ton neutre : ni « tu », ni « vous », ni « on ».
- Une consigne est une vraie question : « Dans quel ordre procède-t-il ? », et non « Remettre dans l'ordre ».
- La bonne réponse d'une question s'écrit en premier. L'application mélange l'ordre.
- Les mauvaises réponses sont crédibles et de longueur comparable.
- Une pratique pose un cas nouveau, sans redemander ce que le texte vient de dire.

## Les moules

Un moule est une forme d'exemple réutilisable, dans `js/moules.js`. Le contenu apporte l'histoire.

| Moule | Ce qu'il permet |
|---|---|
| `figure` | un dessin, du code ou un tableau, avec des explications numérotées |
| `cas` | plusieurs cas montrés ensemble, chacun avec son nom |
| `pas` | toutes les étapes d'un déroulé, expliquées une à une |
| `table` | un tableau simple |
| `curseurs`, `lampes` | changer une valeur et voir le résultat |
| `page` | du code web et son rendu réel |

## Les dessins des exemples

`js/dessins.js` fournit les outils : `dessin`, `boite`, `fleche`, `mot`, `trace`, `numero`, `croix`. Le cadre fait 360 de large. Un dessin montre une seule idée, avec le moins d'éléments possible : ce que le texte dit déjà n'y est pas répété. Le rouge marque ce qu'il faut suivre, les pointillés ce qui est absent ou arrêté. Le dessin d'une étape s'écrit en haut de son fichier de contenu, et sa description sert aux lecteurs d'écran.

## Les fichiers

- `js/contenu/` : les textes, un fichier par partie
- `objets/` : les objets en volume, leur moteur de rendu, et le programme qui les dessine
- `js/objets.js` : le résultat, généré. Ne pas le modifier à la main
- `js/images.js` : affiche les objets, leur progression et leur mouvement
- `js/moules.js` : les formes d'exemples et les exercices
- `js/dessins.js` : les outils de dessin des exemples
- `js/app.js` : les écrans, la position de lecture, la progression, le thème
- `js/outils.js` : les fonctions partagées
- `css/style.css` : l'apparence, thèmes clair et sombre
- `sw.js` : le mode hors connexion. Ajouter tout nouveau fichier à sa liste.

## Les objets

Un objet est décrit par des volumes simples dans `objets/etapes.js` (une étape) ou `objets/parties.js` (une partie). Son nom est l'`id` de l'étape. Après un changement :

```bash
node objets/generer.js boucles
```

Sans nom, la commande redessine tout en moins d'une minute. Aucune dépendance n'est nécessaire.

- Un seul sujet, simple, reconnaissable en gros pixels comme en détail.
- Un seul dessin par objet, le dessin fini. Pour une partie, `js/images.js` en tire les gros pixels gris, puis place le passage vers la couleur selon les étapes validées.
- Du vrai pixel art : une unité du dessin vaut un pixel, les tons sont des aplats, et un détail fait au moins un pixel d'épaisseur. Sur l'accueil, les objets sont dessinés aux deux tiers : un détail y fait au moins 1,5 unité.
- Le programme de la page « Le code » se lit ligne par ligne, une par étape.
- Un seul mouvement par objet, lent et court. Il s'arrête quand l'appareil demande moins d'animations.
