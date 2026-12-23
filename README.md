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
