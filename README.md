# Code Cursus

Comprendre le code et l'informatique en 30 étapes courtes, du binaire aux agents IA. L'application s'installe sur téléphone et fonctionne hors connexion.

Chaque partie et chaque étape a son objet en pixel art. Il est gris au départ, prend ses couleurs à mesure que le sujet est appris, et bouge légèrement. Le rouge marque l'endroit en cours et l'action.

## Lancer

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il n'y a ni installation ni compilation.

## Le parcours

1. **Accueil** : les six parties, chacune colorée selon les étapes validées, et le bouton pour reprendre.
2. **Partie** : ses étapes et leur état (En cours, Quiz à faire, Validée).
3. **Étape** : une seule page à faire défiler. La lecture colore la moitié de l'objet. La position est gardée : au retour, le passage est surligné un instant.
4. **Quiz** : chaque bonne réponse colore un peu plus l'objet. Une question manquée revient à la fin.

## La structure d'une étape

1. **L'accroche** : un élément surprenant et vrai.
2. **La question** : ce que l'étape permet de comprendre.
3. **La boucle**, une à trois fois :
   - **L'idée** : une image simple, sans mot technique.
   - **La notion** : le vrai mot et sa définition.
   - **L'exemple** : une petite scène où la notion agit.
   - **La pratique** : un essai sans aide.
4. **À retenir** : la réponse à la question.
5. **Le quiz** : 3 ou 4 questions sur des cas nouveaux. Une question manquée revient à la fin.

## Écrire un contenu

- Ton neutre : ni « tu », ni « vous », ni « on ».
- Une seule idée par boucle, et la longueur suit le contenu.
- Une accroche est vraie, sourcée et liée à la question.
- Des données inventées sont signalées dans l'exemple.
- La bonne réponse d'une question s'écrit en premier. L'application mélange l'ordre.
- Les mauvaises réponses sont crédibles et de longueur comparable.

## Les moules

Un moule est un mécanisme réutilisable, dans `js/moules.js`. Le contenu apporte l'histoire.

| Moule | Ce qu'il permet |
|---|---|
| `interrupteurs`, `lampes` | changer une valeur et voir le résultat |
| `pas` | avancer étape par étape |
| `comparaison` | passer d'une version à l'autre |
| `enquete`, `indices` | filtrer ou repérer |
| `pari`, `devine` | choisir, puis découvrir |
| `panne` | agir et observer la conséquence |
| `code`, `table` | montrer simplement |

## Les fichiers

- `js/contenu/` : les textes, un fichier par partie
- `objets/` : les objets en volume, leur moteur de rendu, et le programme qui les dessine
- `js/objets.js` : le résultat, généré. Ne pas le modifier à la main
- `js/images.js` : affiche les objets, leur couleur et leur mouvement
- `js/boutons.js` : le bouton principal, dont les pixels suivent le curseur
- `js/moules.js` : les exemples interactifs et les exercices
- `js/app.js` : les écrans, la position de lecture, la progression, le thème
- `js/outils.js` : les fonctions partagées
- `css/style.css` : l'apparence, thèmes clair et sombre
- `sw.js` : le mode hors connexion. Ajouter tout nouveau fichier à sa liste.

## Les objets

Un objet est décrit par des volumes simples dans `objets/etapes.js` (une étape) ou `objets/parties.js` (une partie). Son nom est l'`id` de l'étape. Après un changement :

```bash
node objets/generer.js boucles
```

Sans nom, la commande redessine tout en une minute environ. Aucune dépendance n'est nécessaire.

- Un seul sujet, simple, reconnaissable en gris comme en couleur.
- Un seul mouvement par objet, lent et court. Il s'arrête quand l'appareil demande moins d'animations.
