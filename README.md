# Code Cursus

Comprendre le code et l'informatique en 30 sujets courts, du binaire aux agents IA. L'application s'installe sur téléphone et fonctionne hors connexion.

L'accueil est un poste de travail dessiné au trait : six pièces, une par partie. Une pièce se colore quand sa partie est validée. L'orange marque l'endroit en cours.

## Lancer

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il n'y a ni installation ni compilation.

## Le parcours

1. **Accueil** : les parties, la progression, et le bouton pour reprendre.
2. **Partie** : le plan de ses sous-parties et leur état (À lire, En cours, Quiz à faire, Validée).
3. **Sous-partie** : une seule page à faire défiler. La position est gardée : au retour, le passage est surligné un instant.
4. **Quiz** : une question manquée revient à la fin, puis le résultat colore la pièce.

## La structure d'un sujet

1. **L'accroche** : un élément surprenant et vrai.
2. **La question** : ce que le sujet permet de comprendre.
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
- `js/dessins.js` : le poste de travail, les plans des parties, et leurs repères
- `js/moules.js` : les exemples interactifs et les exercices
- `js/app.js` : les écrans, la position de lecture, la progression, le thème
- `js/outils.js` : les fonctions partagées
- `css/style.css` : l'apparence, thèmes clair et sombre
- `sw.js` : le mode hors connexion. Ajouter tout nouveau fichier à sa liste.

Ajouter un sujet demande aussi sa pièce dans `PLANS`, à la même place.
