# Travail en cours

État au 30 décembre 2026, branche `cours/repartir-de-zero`. À mettre à jour à chaque étape : ce fichier dit où reprendre.

## La vision

L'ancien cours suivait un parcours en 53 étapes. Il est remplacé par des cartes : **une carte, une notion**. On les collectionne, puis on les regroupe en decks, avec des exercices et des jeux. Une carte peut être dans plusieurs decks.

Après une carte, je comprends la notion et je sais m'en servir, je peux l'expliquer, et je sais d'où elle vient.

Rien n'est repris de l'ancien cours. Il reste entier sur `main`, et c'est encore lui qui est en ligne.

## Où on en est

| Sujet | État |
|---|---|
| Liste des 1 114 cartes, en français et en anglais | Validée |
| Guide de rédaction ([cartes/guide.md](../cartes/guide.md)) | Validé |
| Vue d'ensemble et navigation | Validées dans la page d'essai, reprises dans l'app |
| Carte Algorithme | Texte terminé, sert de modèle |
| Carte Ada Lovelace | Texte écrit, à relire par Gaspard |
| Objet carte et ses deux états | Construit, à valider |
| Collection en cartes, fiche, fin de lecture | Construites, à valider |
| Images | Mises de côté |
| Decks, exercices, jeux | Pas commencés |

## Décidé

- Une carte montre son nom, son image, une phrase et ses étiquettes. Rien d'autre.
- Elle est à maîtriser ou maîtrisée, et cela se voit sans texte.
- Le code est l'unique référence. Les pages d'essai en ligne ne sont plus mises à jour.
- Le nom Code Cursus et son icône ne changent pas pour l'instant.

## Provisoire

Choix faits pour avancer, à revoir avec Gaspard :

- **La maîtrise se déclare d'un bouton**, « Je la maîtrise ». Un exercice ou un jeu réussi devrait prendre sa place.
- **Sans image, le nom et la phrase occupent toute la carte**, et le papier prend la couleur de la famille une fois maîtrisée. L'emplacement de l'image est prévu : `js/carte.js` l'affiche dès qu'une carte a un champ `image`, que `cartes/generer.py` n'écrit pas encore.
- **Tout est gardé sur l'appareil.** Rien ne passe d'un téléphone à un ordinateur.
- Pour une carte de personne, le fonctionnement dit ce qu'elle a fait, et les exemples où on le retrouve. À ajouter au guide si la carte Ada convient.

## Ouvert

- Comment maîtrise-t-on une carte ? Quelle épreuve, et peut-on la perdre ?
- Comment se construit un deck : choisi par Gaspard, par le lecteur, ou les deux ?
- Que montre une carte qui n'est pas encore développée, soit 1 112 cartes sur 1 114 ?
- Quelles cartes développer ensuite ?

## La suite

1. Valider l'objet carte et la collection dans l'app.
2. Relire Ada Lovelace, puis compléter le guide pour les personnes.
3. Écrire d'autres cartes, une à une, avec le guide.
4. Dessiner le premier deck et sa première épreuve.
5. Reprendre les images.
6. Remplacer l'ancien cours en ligne, quand il y aura assez de cartes à lire.

## Ce qui est sorti du dépôt

Les images des cartes, leurs scripts de dessin, les pages d'essai et l'essai « circuits / transistor » sont rangés hors du dépôt, dans `code-cursus-brouillons/15-images-et-essais-2026-12-30/`.
