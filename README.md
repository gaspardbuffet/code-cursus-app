# Code Cursus

Comprendre le code et l'informatique en 52 étapes courtes, du binaire aux métiers du code. L'application s'installe sur téléphone et fonctionne hors connexion.

Les illustrations sont en pixel art isométrique, de jour en thème clair et de nuit en thème sombre. Chacune a un petit mouvement, absent quand l'appareil demande moins d'animations. Le rouge marque l'endroit en cours et l'action.

## Lancer

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il n'y a ni installation ni compilation.

## Le parcours

1. **Accueil** : une carte par étape, à la couleur de son thème. Le passage de l'une à l'autre se fait en glissant, à la molette, avec les flèches du clavier, ou avec la progression en bas de l'écran, absente sur téléphone : un bloc par étape, plein une fois l'étape validée. Une étape à faire a une image d'une seule encre, celle de son thème. Son quiz terminé lui donne toutes ses couleurs et l'étiquette « Validée ». Le bouton d'une carte dit « Commencer », « Reprendre » ou « Relire », et ouvre toujours l'étape : le quiz se lance depuis le bas de sa page. L'accueil s'ouvre sur l'étape à suivre, ou sur celle qui vient d'être quittée.
2. **Étape** : une seule page à faire défiler. L'étape suivante s'ouvre depuis le bas de page une fois le quiz terminé. Son titre reste en haut, au-dessus d'un filet qui suit la part lue. La position est gardée : au retour, le passage est surligné un instant.
3. **Quiz** : les questions seules, sans image. Il commence par des rappels, des questions sur des étapes déjà validées : aucun au premier quiz, un aux deux suivants, puis deux. Ils comptent à part. Une question manquée revient à la fin. L'étape est validée dès que le quiz est terminé, quel que soit le score. Le score compte les questions réussies du premier coup.

Les huit parties n'ont pas de page : elles donnent un tag et une couleur à leurs étapes.

La tête de page est la même partout : elle colle en haut, et son texte et ses icônes s'alignent sur le contenu. Sur l'accueil, elle prend toute la largeur de la page. Son bouton passe du thème de l'appareil au jour, puis à la nuit. Pendant la lecture et le quiz, son filet suit l'avancée.

Le bouton principal a la largeur de son texte. Dans le quiz, il a celle des réponses. À la fin d'une étape, il prend toute la largeur de la page. Sur une carte, il est toujours en bas à droite. Pendant la lecture, il attend à la fin du texte.

### Le bas de page

Un bouton sur toute la largeur ouvre le quiz, sans titre ni carte. Une ligne, dessous, porte l'étape précédente à gauche et la suivante à droite. Sur téléphone, cette ligne ne donne pas leur nom.

| État | Le bouton | L'étape suivante |
|---|---|---|
| Quiz pas encore terminé | « Faire le quiz », en rouge | Verrouillée, avec un cadenas |
| Étape validée | « Refaire le quiz (4 sur 6) » avec le meilleur score, sans rouge | Ouverte, avec une flèche |
| Dernière étape validée | « Refaire le quiz » avec le meilleur score | Rien : la flèche du haut ramène à l'accueil |

Le résultat d'un quiz n'a pas ce bouton. Le titre « Étape validée » est au centre, avec le score et un lien pour refaire le quiz. En bas, « Relire » est à gauche et « Étape suivante » à droite, toujours visibles. Les questions manquées sont expliquées sous le score. Le meilleur score se lit ensuite en bas de l'étape.

Les étapes s'ouvrent dans l'ordre. Sur l'accueil, une étape reste désactivée tant que les précédentes ne sont pas validées : sa carte se consulte, son bouton est gris et dit « À venir ». Un clic sur cette carte ramène à la dernière étape ouverte. Son adresse mène à la carte. Une étape validée reste toujours ouverte.

## La structure d'une étape

Une seule colonne, toujours dans cet ordre :

1. **L'image** : elle montre le concept, ou le sujet de l'étape.
2. **Le titre**, puis une phrase qui dit ce que l'étape apprend, et le temps de lecture.
3. **L'ouverture** : un titre qui dit la situation de départ (`titreCadre`), puis un paragraphe qui situe le sujet et le problème à résoudre, sans anecdote.
4. **Les notions** : une carte jaune sans titre, où se tient un petit singe. Son espèce, aux couleurs d'un vrai pelage, change d'une étape à l'autre, comme sa posture. La carte lui sert de volume : il s'assoit dessus, laisse pendre ses jambes devant, se cache derrière, passe la tête sur un côté, ou ne montre que ses mains accrochées au bord, ou sa queue. Il bouge à peine, réagit au survol, et change de posture quand on le touche. Il ne se pose jamais sur un bouton. Trois à cinq mots y sont présentés avec leur rôle, comme la distribution d'une pièce de théâtre. Les sigles y sont développés.
5. **La question** : une phrase sur le concept, mise en exergue entre deux filets.
6. **Le récit** : il explique le concept, avec ses figures et ses pratiques. **L'exemple** y arrive après l'idée qu'il illustre. Il a toujours une image et son propre fond. Dans certaines étapes, une seconde illustration légendée montre l'idée elle-même.
7. **La conclusion** : une carte bleue avec le singe de l'étape suivante, qui lit, réfléchit, guette, pend dessous la tête en bas ou laisse dépasser sa queue. Son titre répond à la question (`titreRetenir`). Le résumé (`retenir`) est autoportant, et sa première phrase nomme et définit le sujet.
8. **Le quiz** : 5 ou 6 questions, une par notion importante, et deux `rappels`, posés plus tard dans le quiz d'autres étapes.

Dans le code, `recit` est une liste où se suivent des paragraphes, `{ titre }`, `{ cas }` (l'exemple illustré, un par étape), `{ exemple }` (une figure) et `{ pratique }`. `notions` contient des listes `[nom, sigle ou traduction, rôle]`. La phrase de description, les légendes et la place de la seconde illustration sont dans `js/legendes.js`.

## Écrire un contenu

Les règles de rédaction sont dans [docs/guide-redaction.md](docs/guide-redaction.md). Voici seulement ce qui concerne les exemples :

- Le texte annonce l'exemple, puis le commente.
- Un exemple explique, sans mode d'emploi : pas de « Avancer », « Choisir » ou « Observer ». La consigne ne donne qu'un fait nécessaire.
- Un déroulé ou une comparaison se voit d'un coup. Pas de Suivant / Précédent, ni de bouton qui cache un texte.
- Un exemple qui se manipule porte une petite main de pointeur blanche au bout de son titre. Un éclat clignote au bout du doigt, comme un clic. Elle remplace un mode d'emploi.
- Un curseur ne se justifie que si bouger la valeur apprend quelque chose.
- Un exemple se regarde avant de se lire. S'il n'est pas déjà visuel (couleur, courbe, page web), une illustration en pixel art montre le mécanisme. Le code et les tableaux de données restent tels quels quand ils sont le sujet.
- Dans le code, la bonne réponse d'une question s'écrit en premier. L'application mélange l'ordre.

## Les moules

Un moule est une forme d'exemple réutilisable, dans `js/moules.js`. Le contenu apporte l'histoire.

| Moule | Ce qu'il permet |
|---|---|
| `figure` | une image, du code ou un tableau, avec des explications numérotées |
| `cas` | plusieurs cas montrés ensemble, chacun avec son nom |
| `pas` | toutes les étapes d'un déroulé, expliquées une à une |
| `table` | un tableau simple |
| `curseurs`, `mosaique` | changer une valeur et voir le résultat, sur une illustration si `planche` est donné aux curseurs |
| `planche` | toucher les objets d'une illustration, qui change de vue |
| `page` | du code web et son rendu réel |

## Les fichiers

- `js/contenu/` : les textes, un fichier par partie
- `objets/` : les scènes en volume, leur moteur, et le programme qui les dessine
- `images/`, `js/illustrations.js` et `js/fonds.js` (la couleur derrière l'image d'ouverture, tirée de l'image) : le résultat, généré. Ne pas le modifier à la main
- `js/legendes.js` : la description de chaque étape, les légendes et les textes de remplacement des images
- `js/images.js` : affiche les images, choisit le format et le thème
- `js/moules.js` : les formes d'exemples et les exercices
- `js/app.js` : les écrans, la position de lecture, la progression, le thème
- `js/outils.js` : les fonctions partagées
- `css/style.css` : l'apparence, thèmes clair et sombre
- `polices/` : Figtree pour les titres et le texte, Jersey 10, en pixels, seulement pour les boutons et les éléments interactifs collés à une icône, avec leur licence libre (SIL OFL). Les fichiers viennent de Google Fonts, mais l'app ne lui demande rien
- `sw.js` : le mode hors connexion. Ajouter tout nouveau fichier à sa liste. Les illustrations y sont ajoutées toutes seules. Après un changement, augmenter le numéro de version en haut du fichier.

## Les illustrations

Une étape a une scène dans `objets/scenes/`, dont le nom est l'`id` de l'étape. Une partie a la sienne dans `objets/parties/`, au format cube seulement. `objets/atelier.mjs` fournit les volumes, la lumière et la nuit. Après un changement :

```bash
node objets/generer.mjs boucles
```

Les icônes sont dans `icons/`, faites par `node objets/icones.mjs` : le singe assis en bas, sur fond mandarine, le même de jour et de nuit. `app-ronde-512.png` est un peu plus petite, pour la découpe en rond d'Android. `favicon.svg` ne montre que la tête.

L'objet est seul : aucun sol, aucune plaque. Tout ce qui est montré se touche, se chevauche ou est relié, pour former un seul bloc. Un accessoire qui reste à l'écart est retiré.

`objets/concepts/` contient la seconde image, sous le même nom que la première : la commande dessine les deux. Les objets de ces images sont dans les fichiers `pieces`, un par partie.

`objets/cas/` contient l'image de l'exemple illustré d'une étape. `objets/exemples/` contient celles des autres exemples, appelées dans les textes par `image("nom", "description")`. Leurs objets communs (téléphone, serveur, colis, cadenas…) sont dans `objets/pieces-objets.mjs`. Pour redessiner une seule de ces images : `node objets/generer.mjs exemples/immeuble`.

Sans nom, la commande redessine tout en une minute environ. Aucune dépendance n'est nécessaire. Pour regarder une scène sans toucher à l'application (demande ffmpeg) :

```bash
node objets/regarder.mjs /tmp/vues boucles
```

- Un seul sujet par image, lisible en une seconde, avec peu d'éléments et de l'espace autour. La première ligne du fichier le dit en une phrase.
- Deux formats, chacun avec sa composition : le pavé (160 × 320 × 120) quand la place le permet, le cube (160 × 160 × 120) sur téléphone et dans une colonne étroite.
- Le jour et la nuit : la nuit vient de vraies lampes, déclarées dans la scène.
- Un seul mouvement, lent, en boucle fermée. `debut` choisit l'image fixe, montrée quand l'appareil demande moins d'animations : la plus parlante.
- Du vrai pixel art : un pixel du dessin couvre toujours un nombre entier de pixels de l'écran.
