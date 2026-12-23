# Code Cursus — Apprendre l'informatique

Une petite application web (PWA) pour apprendre le code et l'informatique depuis son téléphone : 14 modules, du binaire jusqu'aux LLM et à la sécurité, chacun avec un cours et un quiz interactif.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou servir le dossier avec un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000 sur le téléphone (même réseau)
```

Sur mobile, utiliser « Ajouter à l'écran d'accueil » pour installer l'app (manifest + service worker, fonctionne ensuite hors-ligne). La progression est sauvegardée localement (localStorage).

## Les 14 modules

1. Le binaire et la représentation des données
2. Le matériel (processeur, RAM, stockage)
3. Les niveaux de code et les langages
4. Le réseau et Internet (TCP/IP, DNS, HTTP, client-serveur)
5. Les algorithmes et la logique
6. Python en pratique
7. Les structures de données
8. Le web côté client (HTML/CSS/JavaScript)
9. Bases de données et SQL
10. Systèmes, ligne de commande et Git
11. Data science
12. LLM et IA en production (agents, harnais/MCP, déploiement, hébergement, RAG, coûts)
13. Sécurité informatique
14. Projets pratiques

## Structure

- `index.html` — page unique
- `css/style.css` — styles (thème sombre, responsive mobile)
- `js/data.js` — contenu des 14 modules (cours + quiz)
- `js/app.js` — routeur, rendu, quiz, progression
- `manifest.webmanifest`, `sw.js`, `icons/` — support PWA
- `docs/GUIDE_REDACTION.md` — guide complet de rédaction (trame, ton, histoires, exemples, quiz, sources)

## Conventions de contenu (`js/data.js`)

**Le référent est [`docs/GUIDE_REDACTION.md`](docs/GUIDE_REDACTION.md).** En résumé :

- Trame : titre → accroche-problème → histoire → **cycles itératifs « vulgarisation → notion → exemple », répétés pour chaque notion** → « À retenir » → conclusion → sources → quiz.
- Ton **impersonnel** (ni tutoiement ni vouvoiement) ; phrases courtes pour les notions, plus fluides pour les histoires.
- Histoires : recette « **fait + morale liée** », 2 max par module dont au moins une qui incarne une notion, précisions au minimum vital.
- Exemples : « **une notion incarnée dans un cas résolu et visible** » (situation → étapes → résultat), couleur = signal, **légende unique centrée en italique** sous le bloc. Cible validée : le champ `logic` sera fondu dans la légende ou le cours lors de la restructuration (il est encore présent dans les contenus actuels).
- Quiz : cible validée de **10 questions** (QCM, vrai/faux, « que affiche ce code ? »), 1 question = 1 notion enseignée, 1 question culture max. Les contenus actuels sont encore à 8 questions QCM.
- Fiabilité : uniquement des faits vérifiés et sourcés ; en cas de doute, on retire la précision.

Les sources (`src`) s'écrivent « Libellé — https://… » et s'affichent en liens cliquables.

Chaque module affiche sous son titre une barre de progression (cours lu + meilleur score du quiz). Les barres de progression (accueil, modules, quiz) utilisent un dégradé animé lumineux. Les quiz ont un habillage visuel renforcé (boutons en relief, animations de bonne/mauvaise réponse, couleurs vives) : indicateur de série 🔥 dès 2 bonnes réponses d'affilée, rangs 🌱 Débutant / 🥈 Apprenti / 🥇 Expert / 🏆 Sans faute, badge « Nouveau record » et bouton « Refaire le quiz ».

**Workflow de choix du mode de représentation d'un exemple :**

1. Le contenu se comprend mieux en voyant du code s'exécuter ? → mode `code` (défaut, bloc `<pre>`).
2. S'agit-il d'une comparaison point par point (composants, algorithmes, structures) ? → mode `table` (`rows` : 1re ligne = en-têtes).
3. S'agit-il d'un déroulement séquentiel (protocole réseau, boucle d'agent, méthode projet, évaluation ML) ? → mode `steps` (`items` : liste ordonnée).
4. S'agit-il d'un flux ou d'une architecture enchaînée ? → mode `schema` (`items` : boîtes reliées par des flèches).

Règle : tout changement de `js/data.js`, `js/app.js`, `css/style.css`, `index.html` ou des icônes doit embarquer un bump de la version `CACHE` dans `sw.js` (le service worker est cache-first).
