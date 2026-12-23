const MODULES = [
  {
    id: 1,
    title: "Le binaire et la représentation des données",
    tagline: "Comment une machine encode nombres, texte et images avec des 0 et des 1.",
    lesson: [
      { h: "Pourquoi le binaire ?" },
      "Un ordinateur est fait de milliards de composants électroniques qui ne connaissent que deux états : le courant passe (noté 1) ou ne passe pas (noté 0). Tout ce qu'une machine manipule — nombres, texte, images, sons, vidéos — est donc ramené à des suites de 0 et de 1.",
      "L'unité minimale est le bit (binary digit). Huit bits forment un octet (byte), qui permet de représenter 256 valeurs différentes, de 0 à 255.",
      { note: "À retenir : un ordinateur ne « comprend » que deux états électriques. Tout le reste (texte, image, son) n'est qu'une convention d'encodage en 0 et en 1." },
      { h: "Les nombres en binaire" },
      "En décimal (base 10), chaque chiffre vaut dix fois le chiffre à sa droite : 253 = 2×100 + 5×10 + 3×1. En binaire (base 2), chaque position vaut deux fois la précédente.",
      { ex: { code: "1011₂ = 1×8 + 0×4 + 1×2 + 1×1\n     = 11₁₀", cap: "Conversion binaire → décimal : on additionne les puissances de 2 correspondant aux bits à 1." } },
      "Pour convertir un nombre décimal en binaire, on le décompose en puissances de 2 (128, 64, 32, 16, 8, 4, 2, 1).",
      { ex: { code: "45₁₀ = 32 + 8 + 4 + 1\n     = 101101₂", cap: "Exemple : 45 en décimal s'écrit 101101 en binaire." } },
      { h: "Texte, images et sons" },
      "Le texte est encodé par des tables comme UTF-8 : chaque caractère (lettre, accent, emoji) reçoit un numéro unique, traduit ensuite en binaire.",
      "Une image est une grille de pixels ; chaque pixel a une couleur codée par trois nombres — rouge, vert, bleu (codage RVB) — chacun entre 0 et 255. Un son est une suite de valeurs numériques échantillonnées plusieurs milliers de fois par seconde.",
      { note: "À retenir : RVB = Rouge, Vert, Bleu. (255, 0, 0) = rouge pur, (0, 0, 0) = noir, (255, 255, 255) = blanc." }
    ],
    quiz: [
      { q: "Que vaut 1010₂ en décimal ?", options: ["8", "10", "12", "14"], a: 1, why: "1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀." },
      { q: "Combien de valeurs différentes peut-on coder avec un octet (8 bits) ?", options: ["8", "128", "256", "1024"], a: 2, why: "2⁸ = 256 valeurs, de 00000000 à 11111111." },
      { q: "Dans le codage RVB d'un pixel, que représentent les trois nombres ?", options: ["La taille, la position et la couleur", "Les intensités de rouge, vert et bleu", "Trois pixels voisins", "La luminosité, le contraste, la teinte"], a: 1, why: "RVB = Rouge, Vert, Bleu : chaque composante va de 0 à 255." }
    ]
  },
  {
    id: 2,
    title: "Le matériel",
    tagline: "Le rôle du processeur, de la mémoire vive et du stockage.",
    lesson: [
      { h: "Le processeur (CPU)" },
      "C'est le cerveau de l'ordinateur : il exécute les instructions des programmes à une vitesse cadencée par une horloge interne, exprimée en gigahertz (milliards de cycles par seconde).",
      "À chaque cycle, le CPU lit une instruction en mémoire, la décode, exécute le calcul dans ses registres, puis stocke le résultat. Un processeur moderne contient plusieurs cœurs, capables de mener plusieurs calculs en parallèle.",
      { note: "À retenir : le CPU exécute, la RAM stocke temporairement, le disque conserve définitivement. Les trois travaillent ensemble à des vitesses très différentes." },
      { h: "La mémoire vive (RAM)" },
      "La RAM contient les programmes en cours d'exécution et leurs données. Elle est très rapide (accès en nanosecondes), mais volatile : tout s'efface quand on éteint la machine.",
      "Plus la RAM est grande, plus l'ordinateur peut jongler avec de nombreuses applications simultanément sans ralentir.",
      { ex: { code: "RAM 8 Go  → ~8 milliards d'octets rapides mais effacés à l'extinction\nSSD 512 Go → 512 milliards d'octets lents mais permanents", cap: "Ordres de grandeur : la RAM se compte en gigaoctets et disparaît à l'extinction ; le stockage est plus lent mais persistant." } },
      { h: "Le stockage" },
      "Le SSD (mémoire flash, rapide, sans pièce mobile) ou le disque dur classique (HDD, plus lent) conservent fichiers et programmes même machine éteinte.",
      "Quand tu ouvres un fichier, il est d'abord copié du stockage vers la RAM pour être traité rapidement, puis renvoyé vers le stockage pour être sauvegardé."
    ],
    quiz: [
      { q: "Quel composant exécute les instructions des programmes ?", options: ["La mémoire vive", "Le processeur (CPU)", "Le disque dur", "La carte graphique"], a: 1, why: "Le CPU est le cerveau qui exécute les instructions." },
      { q: "Quelle affirmation sur la RAM est vraie ?", options: ["Elle conserve les données même éteint", "Elle est très rapide mais volatile", "Elle sert uniquement à stocker des photos", "Elle ne sert à rien sans Internet"], a: 1, why: "La RAM est rapide mais perd tout à l'extinction." },
      { q: "Quelle est la différence essentielle entre RAM et stockage ?", options: ["Aucune, ce sont deux noms pour la même chose", "La RAM est temporaire et rapide, le stockage est permanent et plus lent", "Le stockage est plus rapide que la RAM", "La RAM ne sert que pour les jeux vidéo"], a: 1, why: "Volatile/rapide (RAM) vs permanent/lent (disque)." }
    ]
  },
  {
    id: 3,
    title: "Les niveaux de code et les langages",
    tagline: "Du langage machine à Python : assembleur, C, haut niveau, compilateurs et interpréteurs.",
    lesson: [
      { h: "Du plus bas au plus haut niveau" },
      "Le langage machine (suites de 0 et de 1) est le seul directement exécutable par le processeur. L'assembleur lui donne des noms lisibles aux instructions : ADD, MOV, JMP.",
      "Les langages de haut niveau (C, Python, JavaScript) sont proches du langage humain : plus faciles à écrire, lire et maintenir — mais jamais exécutés directement par la machine.",
      { h: "Compilateurs et interpréteurs" },
      "Un compilateur traduit tout le programme en langage machine d'un coup, avant l'exécution : le résultat est un fichier rapide (ex. C, C++, Rust). Un interpréteur lit et exécute le code instruction par instruction (ex. Python, JavaScript) : plus souple pour tester, souvent un peu plus lent.",
      { note: "À retenir : compilé = traduit d'avance, rapide à l'exécution. Interprété = traduit à la volée, souple pour apprendre et tester." },
      { ex: { code: "# Python (interprété)\nprint(2 + 2)   # affiche 4 à l'exécution\n\n// C (compilé)\n#include <stdio.h>\nint main() { printf(\"%d\", 2+2); }", cap: "Le même calcul dans un langage interprété (Python) et compilé (C)." } },
      { h: "Pourquoi Python pour débuter ?" },
      "Sa syntaxe est courte et lisible : on se concentre sur la logique plutôt que sur la ponctuation. C'est un langage interprété, idéal pour expérimenter et voir le résultat immédiatement."
    ],
    quiz: [
      { q: "Quel langage est directement exécutable par le processeur ?", options: ["Python", "Le langage machine", "HTML", "JavaScript"], a: 1, why: "Seul le langage machine (binaire) est compris nativement par le CPU." },
      { q: "Que fait un compilateur ?", options: ["Il exécute le code ligne par ligne", "Il traduit tout le programme en langage machine avant l'exécution", "Il efface les virus", "Il connecte l'ordinateur à Internet"], a: 1, why: "Compilation = traduction complète préalable ; interprétation = exécution à la volée." },
      { q: "Pourquoi dit-on que Python est un langage de haut niveau ?", options: ["Parce qu'il ne fonctionne que sur les grands écrans", "Parce qu'il est proche du langage humain et lisible", "Parce qu'il est plus vieux que le binaire", "Parce qu'il est compilé en C"], a: 1, why: "Un langage de haut niveau masque les détails matériels." }
    ]
  },
  {
    id: 4,
    title: "Le réseau et Internet",
    tagline: "TCP/IP, DNS, HTTP et le modèle client-serveur.",
    lesson: [
      { h: "Le modèle client-serveur" },
      "Sur Internet, deux rôles s'opposent : le client (ton téléphone, ton navigateur) demande une ressource, et le serveur (un ordinateur quelque part dans le monde) la fournit. Quand tu ouvres un site, ton navigateur joue le client.",
      { h: "Adresses IP et ports" },
      "Chaque machine connectée possède une adresse IP, comme une adresse postale (ex. 172.217.16.142). Le port précise le service concerné : 80 pour le web classique, 443 pour le web sécurisé HTTPS.",
      { note: "À retenir : IP = adresse de la machine sur le réseau. Port = numéro du service sur cette machine. Les deux ensemble désignent une ressource précise." },
      { h: "DNS, HTTP et TCP/IP" },
      "Le DNS (Domain Name System) est l'annuaire d'Internet : il traduit les noms lisibles (wikipedia.org) en adresses IP.",
      "HTTP est le protocole qui transporte les pages web entre client et serveur ; HTTPS est sa version chiffrée (le cadenas du navigateur). TCP/IP est l'ensemble des règles qui découpent les données en paquets et les acheminent d'une machine à l'autre, en les remettant dans l'ordre à l'arrivée.",
      { ex: { code: "Tu tapes :  https://exemple.fr\n1. DNS  → trouve l'IP du serveur\n2. TCP  → ouvre une connexion fiable\n3. HTTPS → échange chiffré de la page\n4. Le navigateur affiche la page", cap: "Les 4 étapes d'une simple visite de site web." } }
    ],
    quiz: [
      { q: "Dans le modèle client-serveur, qui fournit la ressource demandée ?", options: ["Le client", "Le serveur", "Le DNS", "Le FAI"], a: 1, why: "Le client demande, le serveur répond." },
      { q: "À quoi sert le DNS ?", options: ["À chiffrer les pages web", "À traduire un nom de domaine en adresse IP", "À augmenter la vitesse du Wi-Fi", "À stocker les sites favoris"], a: 1, why: "Le DNS est l'annuaire d'Internet." },
      { q: "Que signifie HTTPS ?", options: ["HyperText Transfer Protocol Secure", "High Transfer Text Page Standard", "HyperText Technical Page System", "Host Transfer Protocol Service"], a: 0, why: "HTTP + S = Secure : la communication est chiffrée." }
    ]
  },
  {
    id: 5,
    title: "Les algorithmes et la logique",
    tagline: "Décomposer un problème en étapes, conditions, boucles, complexité.",
    lesson: [
      { h: "Qu'est-ce qu'un algorithme ?" },
      "C'est une suite finie d'instructions précises et ordonnées qui résolvent un problème. Une recette de cuisine est un algorithme : des étapes dans l'ordre, qui mènent à un résultat. En informatique, l'algorithme décrit la méthode avant même d'écrire le code.",
      { h: "Conditions et boucles" },
      "La condition (si / if) exécute un bloc seulement si quelque chose est vrai. La boucle (tant que, pour) répète un bloc plusieurs fois. Ce sont les deux briques de base de tout programme.",
      { ex: { code: "pour chaque élève de la classe :\n    si note >= 10 :\n        afficher \"reçu\"\n    sinon :\n        afficher \"à revoir\"", cap: "Un algorithme simple : une boucle (parcours de la classe) et une condition (test de la note)." } },
      { h: "La complexité" },
      "Un bon algorithme donne le bon résultat, mais aussi rapidement. La complexité mesure comment le temps d'exécution grandit quand la quantité de données augmente : on la note O(1), O(n), O(n²)...",
      { note: "À retenir : un algorithme en O(n) traite 1000 données 10 fois plus lentement que 100. Un algorithme en O(n²) les traite 100 fois plus lentement. Bien choisir son algorithme change tout." }
    ],
    quiz: [
      { q: "Laquelle de ces définitions décrit un algorithme ?", options: ["Un composant électronique", "Une suite finie d'instructions précises résolvant un problème", "Un type de câble réseau", "Un langage de programmation"], a: 1, why: "Un algorithme = recette = étapes ordonnées vers un résultat." },
      { q: "À quoi sert une boucle « tant que » ?", options: ["À exécuter un bloc une seule fois", "À répéter un bloc tant qu'une condition est vraie", "À choisir entre deux valeurs", "À arrêter le programme"], a: 1, why: "La boucle répète ; la condition « si » choisit." },
      { q: "Pourquoi cherche-t-on des algorithmes peu complexes ?", options: ["Pour qu'ils soient plus jolis à lire", "Pour qu'ils restent rapides même avec beaucoup de données", "Parce que les rapides sont interdits", "Pour utiliser moins de mémoire vive uniquement"], a: 1, why: "La complexité mesure le temps de calcul face à la taille des données." }
    ]
  },
  {
    id: 6,
    title: "Python en pratique",
    tagline: "Variables, types, conditions, boucles, fonctions.",
    lesson: [
      { h: "Variables et types" },
      "Une variable est une boîte étiquetée contenant une valeur. Les types de base : str (texte), int (entier), float (décimal), bool (vrai/faux).",
      { ex: { code: "nom = \"Léa\"      # str : du texte entre guillemets\nage = 17          # int : un nombre entier\ntaille = 1.65     # float : un nombre à virgule\nrecu = True       # bool : True ou False", cap: "Quatre variables avec leurs types." } },
      { h: "Conditions" },
      "Le mot-clé if exécute un bloc si la condition est vraie ; elif teste une autre condition ; else exécute le reste. En Python, l'indentation (les espaces en début de ligne) définit les blocs.",
      { ex: { code: "if age >= 18:\n    print(\"majeur\")\nelif age >= 16:\n    print(\"presque majeur\")\nelse:\n    print(\"mineur\")", cap: "Conditions en cascade avec if / elif / else." } },
      { h: "Boucles et fonctions" },
      "for i in range(5) répète le bloc 5 fois (i vaut 0, 1, 2, 3, 4). while répète tant qu'une condition est vraie. Une fonction se déclare avec def et s'appelle par son nom : elle regroupe du code réutilisable.",
      { ex: { code: "def dire_bonjour(prenom):\n    return \"Bonjour \" + prenom\n\nprint(dire_bonjour(\"Léa\"))   # affiche : Bonjour Léa", cap: "Définir une fonction avec def, puis l'appeler." } },
      { note: "À retenir : une variable stocke une valeur, une condition choisit, une boucle répète, une fonction réutilise." }
    ],
    quiz: [
      { q: "Que vaut x après : x = 3; x = x + 2 ?", options: ["3", "2", "5", "x + 2"], a: 2, why: "x vaut 3, on lui ajoute 2 : x = 5." },
      { q: "Que fait « for i in range(3) » ?", options: ["Répète le bloc 3 fois (i = 0, 1, 2)", "Crée la valeur 3", "Répète tant que i < 3 sans s'arrêter", "Ne fait rien"], a: 0, why: "range(3) produit 0, 1, 2." },
      { q: "À quoi sert le mot-clé « def » en Python ?", options: ["À définir une variable", "À déclarer une fonction", "À faire une boucle", "À importer un module"], a: 1, why: "def nom(): déclare une fonction réutilisable." }
    ]
  },
  {
    id: 7,
    title: "Les structures de données",
    tagline: "Listes, dictionnaires, tableaux : organiser et manipuler l'information.",
    lesson: [
      { h: "Les listes" },
      "Une liste est une collection ordonnée d'éléments, entre crochets. On accède à un élément par son index, qui commence à 0.",
      { ex: { code: "fruits = [\"pomme\", \"banane\", \"cerise\"]\nprint(fruits[0])     # pomme\nprint(fruits[1])     # banane\nfruits.append(\"kiwi\")  # ajoute à la fin", cap: "Créer une liste, lire un élément par son index, ajouter un élément." } },
      { h: "Les dictionnaires" },
      "Un dictionnaire associe des clés à des valeurs, entre accolades. On récupère une valeur par sa clé, pas par un index.",
      { ex: { code: "eleve = {\"nom\": \"Léa\", \"age\": 17, \"ville\": \"Lyon\"}\nprint(eleve[\"nom\"])    # Léa\nprint(eleve[\"age\"])    # 17", cap: "Un dictionnaire clé → valeur, et l'accès par la clé." } },
      { h: "Pourquoi des structures ?" },
      "Elles permettent de stocker proprement des ensembles de données et de les manipuler : trier une liste, chercher une valeur dans un dictionnaire, parcourir le tout avec une boucle.",
      { note: "À retenir : liste = ordonnée, on y accède par position (0, 1, 2…). Dictionnaire = clé → valeur, on y accède par nom." }
    ],
    quiz: [
      { q: "Que vaut fruits[0] si fruits = [\"pomme\", \"banane\"] ?", options: ["\"banane\"", "\"pomme\"", "0", "Une erreur"], a: 1, why: "Les index commencent à 0." },
      { q: "Comment récupère-t-on l'âge dans eleve = {\"nom\": \"Léa\", \"age\": 17} ?", options: ["eleve.age", "eleve[\"age\"]", "age(eleve)", "eleve(17)"], a: 1, why: "Dans un dictionnaire, on accède par la clé entre crochets." },
      { q: "Quelle structure ordonnée permet d'accéder aux éléments par index ?", options: ["Le dictionnaire", "La liste", "La fonction", "Le booléen"], a: 1, why: "La liste est indexée de 0 à n-1." }
    ]
  },
  {
    id: 8,
    title: "Le web côté client",
    tagline: "HTML pour la structure, CSS pour l'apparence, JavaScript pour l'interactivité.",
    lesson: [
      { h: "HTML : la structure" },
      "HTML organise le contenu avec des balises : h1 pour un titre, p pour un paragraphe, img pour une image, a pour un lien, ul/li pour une liste.",
      { ex: { code: "<h1>Mon site</h1>\n<p>Bienvenue !</p>\n<a href=\"https://exemple.fr\">Voir le site</a>", cap: "Trois balises essentielles : titre, paragraphe, lien." } },
      { h: "CSS : l'apparence" },
      "CSS met en forme la page : couleurs, polices, marges, tailles. Une règle cible un élément et lui applique des propriétés. Cette application elle-même est stylisée en CSS.",
      { ex: { code: "p {\n  color: blue;\n  font-size: 16px;\n}", cap: "Une règle CSS : tous les paragraphes en bleu, 16 px." } },
      { h: "JavaScript : l'interactivité" },
      "JavaScript rend la page vivante : réagir aux clics, modifier le contenu, valider un formulaire, calculer en direct. C'est lui qui fait tourner les quiz de cette application.",
      { note: "À retenir : HTML = structure (le squelette), CSS = apparence (les vêtements), JavaScript = comportement (les mouvements)." }
    ],
    quiz: [
      { q: "Quel langage définit la structure d'une page web ?", options: ["CSS", "HTML", "JavaScript", "SQL"], a: 1, why: "HTML = balises et contenu." },
      { q: "Quel langage met en forme (couleurs, polices) ?", options: ["HTML", "CSS", "Python", "HTTP"], a: 1, why: "CSS = Cascading Style Sheets, le style." },
      { q: "Quel langage rend la page interactive ?", options: ["JavaScript", "HTML", "CSS", "DNS"], a: 0, why: "JavaScript gère les clics, calculs, animations." }
    ]
  },
  {
    id: 9,
    title: "Bases de données et SQL",
    tagline: "Stocker des données durables et les interroger.",
    lesson: [
      { h: "Pourquoi une base de données ?" },
      "Contrairement à la RAM, une base de données conserve les données de façon durable et organisée, même après extinction : comptes utilisateurs, messages, commandes, notes… C'est la mémoire longue durée d'une application.",
      { h: "Tables, lignes et colonnes" },
      "Les données sont stockées dans des tables, comme des tableaux : une table « utilisateurs » avec les colonnes id, nom, email. Chaque enregistrement est une ligne de la table.",
      { h: "Interroger avec SQL" },
      "SQL (Structured Query Language) est le langage des bases de données. SELECT choisit les colonnes, FROM indique la table, WHERE filtre les lignes. On peut aussi ajouter (INSERT), modifier (UPDATE) ou supprimer (DELETE).",
      { ex: { code: "SELECT nom, email\nFROM utilisateurs\nWHERE age >= 18\nORDER BY nom;", cap: "Lire les nom et email des utilisateurs majeurs, triés par nom." } },
      { note: "À retenir : SELECT… FROM… WHERE… est la requête de base. Pense toujours à un WHERE quand tu lis des données, pour ne pas charger toute la table." }
    ],
    quiz: [
      { q: "Quelle est la différence entre une base de données et la RAM ?", options: ["Aucune", "La base de données conserve les données durablement", "La RAM est plus sûre", "La base de données ne sert qu'aux images"], a: 1, why: "La base = stockage permanent ; la RAM = temporaire." },
      { q: "Que fait la requête SELECT ... FROM ... WHERE ... ?", options: ["Elle supprime des données", "Elle recherche et renvoie des lignes selon un critère", "Elle insère une ligne", "Elle crée une table"], a: 1, why: "SELECT choisit des colonnes, WHERE filtre les lignes." },
      { q: "Quel langage sert à interroger une base de données ?", options: ["HTML", "CSS", "SQL", "DNS"], a: 2, why: "SQL = Structured Query Language." }
    ]
  },
  {
    id: 10,
    title: "Systèmes, ligne de commande et Git",
    tagline: "Le terminal, les systèmes d'exploitation, le versionnement de code.",
    lesson: [
      { h: "Le système d'exploitation" },
      "C'est le logiciel de base de la machine (Windows, macOS, Linux, Android, iOS) : il fait le lien entre le matériel et les applications, gère les fichiers, la mémoire, les périphériques et la sécurité des comptes.",
      { h: "La ligne de commande" },
      "Le terminal permet de commander l'ordinateur en tapant des commandes textuelles. Les classiques : ls (lister les fichiers), cd (changer de dossier), mkdir (créer un dossier), cp/mv/rm (copier, déplacer, supprimer).",
      { ex: { code: "$ ls\ndocuments  images  musique\n$ cd documents\n$ pwd\n/home/léa/documents", cap: "Quelques commandes de base dans un terminal." } },
      { h: "Git : le versionnement" },
      "Git enregistre l'historique complet d'un projet : chaque sauvegarde s'appelle un commit. On peut revenir en arrière, comparer deux versions, travailler à plusieurs sur des branches séparées, puis fusionner. Les commandes de base : git clone, git add, git commit, git push, git pull.",
      { note: "À retenir : un commit = une photo de ton projet à un instant T, avec un message. Le « push » envoie ces commits sur un serveur partagé (GitHub, GitLab…)." }
    ],
    quiz: [
      { q: "Quel est le rôle d'un système d'exploitation ?", options: ["Uniquement afficher des images", "Faire le lien entre le matériel et les applications", "Remplacer Internet", "Compiler Python"], a: 1, why: "L'OS gère fichiers, mémoire, périphériques." },
      { q: "Que fait la commande « ls » dans un terminal ?", options: ["Elle liste les fichiers du dossier courant", "Elle supprime un fichier", "Elle crée un dossier", "Elle éteint l'ordinateur"], a: 0, why: "ls = list." },
      { q: "À quoi sert Git ?", options: ["À écrire du HTML", "À versionner le code et garder un historique des modifications", "À accélérer le Wi-Fi", "À installer Windows"], a: 1, why: "Git = historique de commits, branches, collaboration." }
    ]
  },
  {
    id: 11,
    title: "Data science",
    tagline: "Analyse de données, statistiques, pandas, visualisation, introduction au machine learning.",
    lesson: [
      { h: "Qu'est-ce que la data science ?" },
      "C'est l'art d'extraire du sens de grandes quantités de données : nettoyer, analyser, visualiser, puis prédire. Exemple concret : prévoir les ventes d'un magasin à partir de son historique de plusieurs années.",
      { h: "Statistiques descriptives et pandas" },
      "La moyenne, la médiane et l'écart-type résument un jeu de données en quelques chiffres. En Python, la bibliothèque pandas manipule les données sous forme de tableaux (DataFrame) : filtrer des lignes, trier, grouper, calculer des statistiques.",
      { ex: { code: "import pandas as pd\ndf = pd.read_csv(\"ventes.csv\")\nprint(df[\"prix\"].mean())     # prix moyen\nprint(df[df[\"mois\"] == \"janvier\"])  # ventes de janvier", cap: "Charger un CSV avec pandas, calculer une moyenne, filtrer des lignes." } },
      { h: "Visualisation et machine learning" },
      "Un graphique bien choisi (courbe, histogramme, nuage de points) rend une tendance visible en un coup d'œil — c'est le rôle de bibliothèques comme matplotlib.",
      "Le machine learning va plus loin : on fournit au modèle de nombreux exemples étiquetés, et il en déduit une règle capable de prédire sur de nouvelles données (classification, régression, recommandation…).",
      { note: "À retenir : la data science suit un cycle — collecter, nettoyer, explorer, modéliser, évaluer, communiquer. Le nettoyage prend souvent 80 % du temps !" }
    ],
    quiz: [
      { q: "Quel outil Python sert à manipuler des données en tableaux ?", options: ["pandas", "Git", "HTML", "CSS"], a: 0, why: "pandas fournit le DataFrame pour analyser des données." },
      { q: "Que signifie « entraîner un modèle » en machine learning ?", options: ["Lui apprendre des exemples pour qu'il prédise ensuite", "Lui expliquer la météo", "Effacer ses données", "Le connecter à Internet obligatoirement"], a: 0, why: "On fournit des exemples ; le modèle en déduit une règle de prédiction." },
      { q: "Quel indicateur simple décrit le « centre » d'un jeu de données ?", options: ["La moyenne (ou la médiane)", "La couleur du graphique", "Le nombre de bits", "L'adresse IP"], a: 0, why: "Moyenne et médiane résument la tendance centrale." }
    ]
  },
  {
    id: 12,
    title: "LLM et IA en production",
    tagline: "Tokens, transformers, agents, harnais, déploiement, hébergement et limites des LLM.",
    lesson: [
      { h: "Qu'est-ce qu'un LLM ?" },
      "Un LLM (Large Language Model) est un modèle entraîné sur d'énormes quantités de textes pour prédire le mot suivant d'une phrase. L'architecture transformer utilise un mécanisme d'attention pour relier les mots d'une phrase, même éloignés.",
      "Les modèles récents ajoutent le raisonnement pas à pas (chaîne de pensée) : le modèle « réfléchit » à voix haute avant de répondre, ce qui améliore les problèmes complexes.",
      { h: "De l'IA générative aux agents" },
      "Au-delà du chatbot, les systèmes agentiques enchaînent plusieurs appels au modèle : planification, utilisation d'outils (recherche web, exécution de code, lecture de fichiers), mémoire des étapes, puis vérification du résultat.",
      "Le protocole MCP (Model Context Protocol) standardise la connexion entre un modèle et ses outils. Un harnais d'agent (agent harness) est la boucle logicielle qui entoure le LLM : prompt système, liste des outils disponibles, garde-fous, journal des actions et critères d'arrêt.",
      { ex: { code: "Objectif : « Prépare un résumé du marché du vélo en France »\n\nL'agent :\n1. planifie les étapes\n2. cherche des sources web (outil recherche)\n3. lit et extrait les chiffres clés\n4. rédige le résumé\n5. vérifie ses sources avant de répondre", cap: "Boucle d'un agent IA : planifier → agir avec des outils → observer → recommencer jusqu'à l'objectif." } },
      { h: "Mise en production : déploiement et hébergement" },
      "Déployer un LLM, c'est le rendre disponible via une API. En local, Ollama simplifie l'installation ; vLLM optimise l'inférence sur GPU (débit bien supérieur). En ligne, les fournisseurs cloud proposent des API facturées à l'usage (token consommé = coût).",
      "L'hébergement se choisit selon les besoins : cloud GPU (rapide, élastique), serveurs dédiés on-premise (données qui ne sortent pas), ou edge (serveur proche des utilisateurs, moins de latence, plus de confidentialité).",
      "La RAG (génération augmentée de retrieval) fait lire au modèle tes propres documents au moment de la réponse : les réponses sont à jour et sourcées, sans réentraîner le modèle.",
      { note: "À retenir : déployer = rendre le modèle appelable par une API. Héberger = choisir où tournent les calculs (cloud, local, edge). Coût = nombre de tokens × tarif." },
      { h: "Performances et limites" },
      "On optimise l'inférence par la mise en cache des prompts, la quantification (modèle compressé, un peu moins précis mais bien plus rapide) et le choix de modèles plus petits distillés à partir d'un grand.",
      "Les limites connues : hallucinations (le modèle peut inventer des faits avec assurance), biais hérités des données d'entraînement, fenêtre de contexte finie (le modèle « oublie » le début d'une très longue conversation). D'où l'évaluation systématique et la supervision humaine."
    ],
    quiz: [
      { q: "Sur quoi un LLM est-il fondamentalement entraîné ?", options: ["À prédire le mot suivant dans un texte", "À reconnaître des images uniquement", "À calculer des impôts", "À dessiner"], a: 0, why: "La prédiction du prochain token est la tâche de base des LLM." },
      { q: "Qu'est-ce qu'un agent IA ?", options: ["Un LLM qui répond une seule fois", "Un système qui enchaîne plusieurs appels au modèle avec des outils (recherche, code, mémoire)", "Un robot physique", "Un antivirus"], a: 1, why: "L'agent boucle : planification, action via outils, observation, jusqu'à la tâche terminée." },
      { q: "Que signifient RAG et MCP dans l'écosystème LLM ?", options: ["Deux marques de GPU", "RAG = faire lire au modèle tes documents ; MCP = protocole standard pour connecter modèles et outils", "Deux langages de programmation", "Des formats d'image"], a: 1, why: "RAG = réponses sourcées sur tes données ; MCP = standard d'interconnexion modèle ↔ outils." },
      { q: "Quelle est une limite connue des LLM ?", options: ["Ils ne peuvent jamais se tromper", "Ils peuvent inventer des faits (hallucinations)", "Ils ne fonctionnent pas en français", "Ils effacent les données de l'ordinateur"], a: 1, why: "Les hallucinations : le modèle peut affirmer des choses fausses avec assurance." },
      { q: "Quels outils servent à déployer un LLM en local ?", options: ["Ollama et vLLM", "Photoshop et Figma", "Git et GitHub uniquement", "Un câble HDMI"], a: 0, why: "Ollama simplifie le local ; vLLM optimise l'inférence sur GPU. Le cloud se fait via API." }
    ]
  },
  {
    id: 13,
    title: "Sécurité informatique",
    tagline: "Mots de passe, hameçonnage, chiffrement, moindre privilège et sécurité des LLM.",
    lesson: [
      { h: "Comptes et mots de passe" },
      "La base de la sécurité : un mot de passe long et unique par compte, géré par un gestionnaire de mots de passe, protégé par la double authentification (2FA) — un code temporaire envoyé sur ton téléphone en plus du mot de passe.",
      "Le hameçonnage (phishing) imite un site ou un email officiel pour voler tes identifiants : vérifie toujours l'adresse exacte du site (le cadenas seul ne suffit pas).",
      { note: "À retenir : gestionnaire de mots de passe + 2FA partout. C'est le meilleur rapport sécurité / effort qui existe." },
      { h: "Chiffrement et mises à jour" },
      "Le chiffrement rend les données illisibles sans la clé : HTTPS sur le web (le cadenas), disque chiffré sur l'ordinateur (BitLocker, FileVault), messagerie chiffrée de bout en bout (Signal). Ainsi, même un appareil volé ne révèle rien.",
      "Les mises à jour corrigent des failles de sécurité connues : active-les partout (système, navigateur, applications). Un système non mis à jour est une porte ouverte.",
      { h: "Moindre privilège et sauvegardes" },
      "Le principe du moindre privilège : chaque compte et chaque programme ne reçoit que les droits strictement nécessaires. Ainsi, un logiciel compromis ne peut pas tout endommager.",
      "Contre les rançongiciels et les pannes, la règle 3-2-1 : 3 copies des données importantes, sur 2 supports différents, dont 1 hors site (cloud ou disque externe débranché).",
      { h: "Sécurité des LLM et données personnelles" },
      "Ne colle jamais de données sensibles (mots de passe, données médicales, clés API, documents confidentiels) dans un chatbot. L'injection de prompt consiste à glisser dans un texte des instructions malveillantes capables de détourner le modèle. En Europe, le RGPD encadre la protection des données personnelles : minimise ce que tu partages."
    ],
    quiz: [
      { q: "Quelle pratique est essentielle pour protéger ses comptes ?", options: ["Un mot de passe unique par compte + gestionnaire de mots de passe + 2FA", "Le même mot de passe partout pour s'en souvenir", "Noter ses mots de passe sur un post-it", "Désactiver les mises à jour"], a: 0, why: "Unicité + gestionnaire + 2FA : la base de la sécurité des comptes." },
      { q: "Qu'est-ce que le hameçonnage (phishing) ?", options: ["Un type de poisson", "Un faux site/email qui imite un service officiel pour voler des identifiants", "Une mise à jour de sécurité", "Un antivirus"], a: 1, why: "Vérifie toujours l'adresse exacte avant de saisir tes identifiants." },
      { q: "Pourquoi chiffrer ses données ?", options: ["Pour qu'elles soient illisibles même en cas de vol ou de perte de l'appareil", "Pour aller plus vite sur Internet", "Pour économiser de la batterie", "Ça ne sert à rien"], a: 0, why: "HTTPS, disque chiffré, messagerie chiffrée : le chiffrement protège au repos et en transit." },
      { q: "Que dois-tu faire avant de copier des données sensibles dans un chatbot LLM ?", options: ["Rien, c'est sans risque", "Ne jamais y coller de données sensibles (mots de passe, données perso, clés)", "Les crypter d'abord dans le prompt", "Partager le prompt publiquement"], a: 1, why: "Les entrées envoyées à un LLM peuvent être conservées : principe de précaution." }
    ]
  },
  {
    id: 14,
    title: "Projets pratiques",
    tagline: "Appliquer l'ensemble : un petit site, un script, une analyse de données.",
    lesson: [
      { h: "Idées de projets pour progresser" },
      "Un petit site perso en HTML/CSS (module 8), un script Python qui trie tes fichiers ou calcule tes dépenses (modules 6-7), une analyse de données pandas sur un sujet qui te plaît (module 11), ou un quiz comme cette application !",
      { h: "La méthode du projet" },
      "1) Choisis un besoin concret et petit. 2) Découpe-le en petites étapes. 3) Code la plus petite version qui marche. 4) Teste, corrige, améliore. 5) Versionne avec Git pour garder l'historique et pouvoir revenir en arrière.",
      { ex: { code: "git init\ngit add .\ngit commit -m \"première version du site\"\ngit push", cap: "Versionner son projet dès le départ avec Git." } },
      { h: "Aller plus loin" },
      "Publie ton projet (GitHub Pages, par exemple), demande des retours, lis le code des autres. La meilleure façon d'apprendre à coder, c'est de coder de vrais projets — même imparfaits.",
      { note: "À retenir : un petit projet terminé vaut mieux qu'un grand projet jamais commencé. Commence aujourd'hui, même avec 10 lignes." }
    ],
    quiz: [
      { q: "Quelle est la première étape d'un bon projet de programmation ?", options: ["Écrire 1000 lignes d'un coup", "Choisir un besoin concret et le découper en petites étapes", "Acheter un nouvel ordinateur", "Apprendre toutes les commandes Git d'abord"], a: 1, why: "Un besoin concret, découpé, puis une petite version qui marche." },
      { q: "Pourquoi versionner son projet avec Git ?", options: ["Pour garder un historique et pouvoir revenir en arrière", "Pour rendre le code plus rapide", "Pour éviter d'écrire du code", "C'est obligatoire pour utiliser Python"], a: 0, why: "Git garde les commits : on peut revenir en arrière et collaborer." },
      { q: "Quelle est la meilleure façon de progresser en programmation ?", options: ["Lire uniquement des livres sans pratiquer", "Coder de vrais petits projets et demander des retours", "Regarder d'autres personnes coder", "Attendre d'avoir fini tous les cours"], a: 1, why: "La pratique sur des projets concrets fait progresser." }
    ]
  }
];
