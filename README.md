# Code Cursus

Plus de mille notions de tech, de design, d'entreprise et de science, une carte par notion. L'application est en français et en anglais, s'installe sur téléphone et fonctionne hors connexion.

Où en est le projet, ce qui est décidé et ce qui reste ouvert : [docs/travail-en-cours.md](docs/travail-en-cours.md).

## Lancer

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il n'y a ni installation ni compilation.

## L'application

- **Ensemble** : un carré par carte, à la couleur de sa famille. Un carré de carte maîtrisée porte un reflet.
- **Cartes** : la collection, rangée par domaine.
- **La fiche** : la carte en grand, avec les gestes possibles (lire, maîtriser, épingler).
- **La lecture** : le texte d'une carte développée, à l'adresse `#identifiant`. Elle se termine par la carte.

La recherche et les filtres (domaine, maîtrise, type) valent pour les deux vues. Les cartes maîtrisées, les cartes épinglées et les réglages restent sur l'appareil.

### L'objet carte

Un nom, une image, une phrase, des étiquettes. Son état se lit sans un mot :

| | À maîtriser | Maîtrisée |
|---|---|---|
| Papier | gris, mat | couleur de la famille |
| Bord | gris | holographique |
| Étiquettes | carrés vides | carrés pleins |
| Lumière | aucune | des reflets qui suivent le pointeur |
| Mouvement | s'incline un peu au survol | s'incline davantage ; en grand, bouge seule |

Dans la collection, une carte n'a qu'une face et reste immobile hors du pointeur, pour rester fluide avec plus de mille cartes. Rien ne bouge quand l'appareil demande moins d'animations.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `cartes/cartes.txt` | La liste : `nom\|phrase\|étiquettes\|nom anglais\|phrase anglaise`, une carte par ligne |
| `cartes/sigles.txt` | La forme complète des sigles |
| `cartes/developpees/` | Le texte des cartes développées, un fichier par langue |
| `cartes/guide.md` | Comment écrire une carte |
| `cartes/generer.py` | Vérifie tout, puis écrit `donnees/cartes.json` et `docs/cartes.md` |
| `js/carte.js`, `css/carte.css` | L'objet carte : ses deux états, son mouvement |
| `js/app.js`, `css/app.css` | Les vues, les filtres, la fiche, la lecture |
| `js/familles.js` | Les familles et leurs domaines |
| `js/langue.js` | Les textes de l'interface en deux langues |
| `js/memoire.js` | Ce qui est gardé sur l'appareil |
| `sw.js` | Le mode hors connexion |

## Ajouter ou modifier une carte

1. Modifier `cartes/cartes.txt`. Pour le texte complet, suivre `cartes/guide.md` et créer `cartes/developpees/<id>.fr.html` et `<id>.en.html`.
2. Lancer `python3 cartes/generer.py`. Il refuse les doublons, les titres à deux notions et les liens vers une carte inconnue, et signale les sigles sans forme complète.

`donnees/cartes.json` et `docs/cartes.md` ne se modifient pas à la main.

## Mettre en ligne

GitHub Pages sert la branche `main`. À chaque mise en ligne, changer le nom du cache dans `sw.js`. Un nouveau fichier de code s'ajoute aussi à sa liste, sinon il manque hors connexion.
