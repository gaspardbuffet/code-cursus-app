# Guide de rédaction — Code Cursus

Ce guide encadre la manière de rédiger et de choisir les sujets du cursus. Il est le référent pour toute nouvelle contribution de contenu ; le README en résume les conventions essentielles.

## 1. Finalité et public

PWA mobile d'initiation à l'informatique, lue sur téléphone par des **débutants**. Objectif de chaque module : faire **comprendre** une notion puis donner envie de **pratiquer**. Toute décision de rédaction se juge à cette aune.

## 2. La trame d'un module

1. **Titre descriptif** + tagline (ce que le module permet de faire).
2. **Accroche-problème** : une question ou un problème concret, pas une annonce de programme (« Comment une machine qui ne connaît que 0 et 1 stocke-t-elle une photo ? »).
3. **Histoire** (encart `story`) — recette au §4.
4. **Cycles pédagogiques itératifs** : pour **chaque notion** du module, on enchaîne **vulgarisation → notion → exemple**, puis on passe à la notion suivante :
   - **Vulgarisation** : l'idée intuitive avant le vocabulaire ;
   - **Notion** : l'explication précise, en phrases courtes (§5) ;
   - **Exemple** (`ex`) : le cas résolu et visible qui incarne la notion (§6).
5. **« À retenir »** (`note`) : la synthèse actionnable du module (§7).
6. **Conclusion** : une transition réelle, **sans** annonce systématique du quiz (le bouton suffit).
7. **Sources** (`src`) : liens cliquables (§9).
8. **Quiz de 10 questions** (§8).

Ce découpage en cycles suit le principe de **segmentation** (Mayer) : une seule notion traitée à la fois, au lieu de trois blocs monolithiques (vulgarisation de tout, puis toutes les notions, puis tous les exemples). Dans `data.js`, le cycle s'exprime dans la liste `lesson` existante, sans changement de moteur : titre de sous-section (`h`) → paragraphe de vulgarisation → paragraphes de notion → bloc `ex`, puis cycle suivant.

## 3. Ton et style

- **Impersonnel partout** : tours en « on », phrases nominales. Ni tutoiement ni vouvoiement (« À l'ouverture d'un fichier, celui-ci est copié vers la RAM », pas « quand tu ouvres… »).
- **Style mixte par bloc** : phrases courtes pour les notions, consignes et légendes ; phrases plus fluides pour les histoires.
- Vocabulaire précis ; tout jargon est défini à sa première occurrence.

## 4. Histoires

- **Recette « fait + morale liée »** : un fait concret et situé, puis une morale **qui découle du fait**, jamais plaquée.
- **2 maximum par module, dont au moins une qui incarne une notion** ; la culture générale tient en une ligne dans le cours.
- **Précisions : minimum vital** — une date ou un nom s'il sert à comprendre ; le détail vérifié vit dans les sources.
- *Contre-exemple (Zen de Python, version initiale)* : accumulation date + PEP + « 19 aphorismes », changement de registre (« Tape import this »), citations anglaises non traduites, chute qui ne découle pas du fait.
- *Version conforme* : *« En 1999, Tim Peters liste 19 principes qui guident Python : « la lisibilité compte », « l'explicite vaut mieux que l'implicite ». Ces principes ne décrivent pas le langage, ils disent le code qu'il encourage — d'où une communauté attachée à la clarté autant qu'à la syntaxe. »*

## 5. Notions

- Une idée par phrase ; chaque notion est **reliable à au moins une question du quiz**.
- On ne teste **jamais** une règle non enseignée dans le module.

## 6. Exemples — doctrine « une notion incarnée dans un cas résolu et visible »

Fondement : l'**effet « exemple résolu »** (Sweller, théorie de la charge cognitive) — chez un débutant, un cas résolu pas à pas fait mieux apprendre que la recherche seule ; le **double codage** (Paivio) et les principes de **Mayer** (cohérence, signalisation, contiguïté spatiale, segmentation) encadrent le visuel. Références en fin de guide.

1. **Structure** : situation → étapes → **résultat visible** (entrée/sortie pour le code).
2. **Format selon le propos** : code avec résultat (`code`), tableau de comparaison (`table`), étapes numérotées (`steps`), schéma de flux (`schema`).
3. **La couleur comme signal** : coloration syntaxique **maison, sans dépendance**, sobre ; **surlignage ciblé** de l'élément qui compte (bits à 1, clause `WHERE`, condition). Jamais d'information portée par la seule couleur : toujours doublée d'un libellé ou d'une forme (accessibilité).
4. **Légende unique, centrée, italique**, immédiatement sous le bloc (`cap`) : elle dit **ce que l'exemple démontre**. Le champ `logic` séparé disparaît ; ses contenus utiles sont fondus dans la légende ou le cours.
5. **Animations guidées et sobres** : résultat qui apparaît, étape surlignée ; jamais décoratives ; respect de `prefers-reduced-motion`.
6. **Progression *faded*** : exemples très guidés en début de cursus, plus nus à la fin.
7. **Cible interactive (chantier planifié, pas encore existant)** : visualisations cliquables pas à pas type « Python Tutor allégé » pour les notions dynamiques (boucles, conversions, protocoles). Toute animation passive sans engagement de l'apprenant est proscrite (méta-étude sur les visualisations d'algorithmes).

## 7. Encarts « À retenir »

Une synthèse **actionnable** ou un réflexe, pas une répétition du cours. Majuscule en début de texte. Une idée principale par encart.

## 8. Quiz — 10 questions, 3 types

- **Types** : QCM, vrai/faux, « que affiche ce code ? » (moteur à étendre — chantier).
- **1 question = 1 notion enseignée** dans le module ; **1 question « culture » maximum**.
- Distracteurs plausibles, **sans options absurdes ni méta-options** (« la règle dit… »).
- L'explication de correction (`why`) **ré enseigner** la notion en une phrase.

## 9. Sources et fiabilité

- **Uniquement des faits réels et vérifiables** ; toute donnée datée ou chiffrée est adossée à une source.
- Format « Libellé — URL », rendu en **lien cliquable** (nouvel onglet).
- **Sources contradictoires ou doute** → on retire la précision du texte (ex. âge de Pajitnov), on ne tranche pas au feeling.
- **On n'invente rien** : pas de citation approximative, pas de chiffre de mémoire non vérifié.

## 10. Accessibilité et mobile

Contrastes suffisants (thèmes sombre et clair), information jamais portée par la seule couleur, légendes proches des visuels, animations désactivables (`prefers-reduced-motion`), paragraphes courts.

## 11. Workflow de contribution

Toute modification de `js/data.js`, `js/app.js`, `css/style.css`, `index.html` ou des icônes impose un **bump de `CACHE` dans `sw.js`** (service worker cache-first). Vérifications avant chaque PR : `node --check` sur les fichiers JS + parcours de rendu automatisé (jsdom).

## Annexe — décisions de structure validées (restructuration à venir)

- **15 modules** : découpage de l'ancien module 1 en « Le binaire : nombres et conventions » et « Texte, images et sons en bits ».
- **Sécurité informatique déplacée en position 12**, avant data science et LLM.
- **Quiz passés à 10 questions** avec 3 types (QCM, vrai/faux, lecture de code).
- Ordre cible : 1. Nombres en binaire · 2. Texte, images et sons · 3. Matériel · 4. Niveaux de code et langages · 5. Réseau · 6. Algorithmes · 7. Python en pratique · 8. Structures de données · 9. Web côté client · 10. Bases de données et SQL · 11. Systèmes, CLI et Git · 12. Sécurité · 13. Data science · 14. LLM et IA en production · 15. Projets pratiques.

## Sources pédagogiques

- [Worked-example effect (Sweller, charge cognitive)](https://en.wikipedia.org/wiki/Worked-example_effect)
- [Dual-coding theory (Paivio)](https://en.wikipedia.org/wiki/Dual-coding_theory)
- [Principes de Mayer — synthèse des 12 principes](https://www.digitallearninginstitute.com/blog/mayers-principles-multimedia-learning)
- [Méta-étude sur l'efficacité des visualisations d'algorithmes (PDF)](http://s3.amazonaws.com/publicationslist.org/data/helplab/ref-52/JVLC-AVMetaStudy.pdf)
- [Python Tutor — visualiser l'exécution pas à pas](https://pythontutor.com/articles/python-visualizer.html)
