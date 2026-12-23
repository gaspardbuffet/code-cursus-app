const MODULES = [
  {
    id: 1,
    title: "Le binaire et la représentation des données",
    tagline: "Comment une machine encode nombres, texte et images avec des 0 et des 1.",
    lesson: [
      { h: "Pourquoi le binaire ?", p: [
        "Un ordinateur est fait de milliards de composants électroniques qui ne connaissent que deux états : courant passe (1) ou ne passe pas (0). Tout ce qu'une machine manipule — nombres, texte, images, sons — est donc au final ramené à des suites de 0 et de 1.",
        "Un bit (binary digit) est cette unité minimale. Un octet (byte) = 8 bits, ce qui permet de représenter 256 valeurs différentes (de 0 à 255)."
      ]},
      { h: "Les nombres en binaire", p: [
        "En décimal (base 10), chaque chiffre vaut 10 fois le chiffre à sa droite : 253 = 2×100 + 5×10 + 3.",
        "En binaire (base 2), chaque position vaut 2 fois la précédente : 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀. Pour convertir, on décompose le nombre en puissances de 2."
      ]},
      { h: "Texte et images", p: [
        "Le texte est encodé avec des tables comme UTF-8 : chaque caractère (lettre, accent, emoji) reçoit un numéro, traduit en binaire.",
        "Une image est une grille de pixels ; chaque pixel a une couleur codée par des nombres (souvent 3 octets : rouge, vert, bleu — codage RVB)."
      ]}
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
      { h: "Le processeur (CPU)", p: [
        "C'est le cerveau de l'ordinateur : il exécute les instructions des programmes, cadencé par une horloge interne (exprimée en gigahertz, milliards d'opérations par seconde).",
        "Il lit les instructions en mémoire, fait des calculs dans ses registres, et renvoie les résultats."
      ]},
      { h: "La mémoire vive (RAM)", p: [
        "La RAM stocke temporairement les programmes en cours d'exécution et leurs données. Elle est très rapide, mais volatile : tout s'efface quand on éteint la machine.",
        "Plus il y a de RAM, plus l'ordinateur peut jongler avec plusieurs applications en même temps."
      ]},
      { h: "Le stockage", p: [
        "Le disque dur (HDD) ou le SSD conserve les fichiers et programmes même éteint : c'est la mémoire permanente, mais bien plus lente que la RAM.",
        "Ordre de grandeur : la RAM se mesure en gigaoctets et s'efface à l'extinction ; le stockage aussi en gigaoctets mais persiste."
      ]}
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
      { h: "Du plus bas au plus haut niveau", p: [
        "Le langage machine (0 et 1) est directement exécutable par le processeur. L'assembleur lui donne des noms lisibles aux instructions (ex. <code>ADD</code>, <code>MOV</code>).",
        "Les langages de haut niveau (C, Python, JavaScript) sont proches du langage humain : plus faciles à écrire et à relire, mais jamais exécutés directement par la machine."
      ]},
      { h: "Compilateurs et interpréteurs", p: [
        "Un compilateur traduit tout le programme en langage machine d'un coup, avant l'exécution (ex. C, C++). Le programme compilé est rapide.",
        "Un interpréteur lit et exécute le code ligne par ligne (ex. Python, JavaScript). C'est plus souple pour tester, souvent un peu plus lent."
      ]},
      { h: "Pourquoi Python pour débuter ?", p: [
        "Sa syntaxe est courte et lisible : on se concentre sur la logique plutôt que sur la ponctuation. C'est un langage interprété, idéal pour expérimenter rapidement."
      ]}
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
    tagline: "TCP/IP, DNS, HTTP, et le modèle client-serveur.",
    lesson: [
      { h: "Le modèle client-serveur", p: [
        "Un client (ton téléphone, ton navigateur) demande une ressource ; un serveur la fournit. Exemple : quand tu ouvres un site, ton navigateur demande la page à un serveur."
      ]},
      { h: "Les adresses IP et les ports", p: [
        "Chaque machine sur Internet a une adresse IP (ex. 172.217.16.142), comme une adresse postale. Les ports précisent le service concerné (80 pour le web, 443 pour le web sécurisé)."
      ]},
      { h: "DNS, HTTP et TCP/IP", p: [
        "Le DNS traduit les noms de domaine (ex. wikipedia.org) en adresses IP.",
        "HTTP est le protocole qui transporte les pages web ; HTTPS est sa version chiffrée. TCP/IP est l'ensemble des règles qui acheminent les données par paquets d'une machine à l'autre."
      ]}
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
      { h: "Qu'est-ce qu'un algorithme ?", p: [
        "C'est une suite finie d'instructions précises qui résolvent un problème. Une recette de cuisine est un algorithme : des étapes dans l'ordre, qui mènent à un résultat."
      ]},
      { h: "Conditions et boucles", p: [
        "Une condition (<code>si</code>) exécute un bloc seulement si quelque chose est vrai. Une boucle (<code>tant que</code>, <code>pour</code>) répète un bloc plusieurs fois. Ce sont les deux briques de base de tout programme."
      ]},
      { h: "La complexité", p: [
        "Un bon algorithme donne le bon résultat, mais aussi rapidement. La complexité mesure comment le temps d'exécution grandit quand les données augmentent (notation " + "<code>O(n)</code>, <code>O(n²)</code>...)."
      ]}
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
      { h: "Variables et types", p: [
        "Une variable est une boîte étiquetée qui contient une valeur : <code>nom = \"Léa\"</code>, <code>age = 17</code>. Les types courants : <code>str</code> (texte), <code>int</code> (entier), <code>float</code> (décimal), <code>bool</code> (vrai/faux)."
      ]},
      { h: "Conditions", p: [
        "<code>if age >= 18:</code> exécute le bloc si la condition est vraie, <code>elif</code> teste une autre condition, <code>else</code> fait le reste. L'indentation (4 espaces) définit les blocs en Python."
      ]},
      { h: "Boucles et fonctions", p: [
        "<code>for i in range(5):</code> répète 5 fois. <code>while</code> répète tant qu'une condition est vraie. Une fonction se déclare avec <code>def</code> et s'appelle par son nom : elle regroupe du code réutilisable."
      ]}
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
      { h: "Les listes", p: [
        "Une liste est une collection ordonnée : <code>fruits = [\"pomme\", \"banane\", \"cerise\"]</code>. On accède à un élément par son index (le premier vaut 0) : <code>fruits[1]</code> vaut \"banane\"."
      ]},
      { h: "Les dictionnaires", p: [
        "Un dictionnaire associe des clés à des valeurs : <code>eleve = {\"nom\": \"Léa\", \"age\": 17}</code>. On récupère une valeur par sa clé : <code>eleve[\"nom\"]</code>."
      ]},
      { h: "Pourquoi des structures ?", p: [
        "Elles permettent de stocker et manipuler proprement des ensembles de données : trier une liste, chercher dans un dictionnaire, parcourir un tableau avec une boucle."
      ]}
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
      { h: "HTML : la structure", p: [
        "HTML organise le contenu avec des balises : <code>&lt;h1&gt;</code> pour un titre, <code>&lt;p&gt;</code> pour un paragraphe, <code>&lt;img&gt;</code> pour une image, <code>&lt;a&gt;</code> pour un lien."
      ]},
      { h: "CSS : l'apparence", p: [
        "CSS met en forme : couleurs, tailles, marges, polices. Exemple : <code>p { color: blue; }</code> colore tous les paragraphes en bleu. Cette app elle-même est stylisée en CSS !"
      ]},
      { h: "JavaScript : l'interactivité", p: [
        "JavaScript rend la page vivante : réagir aux clics, modifier le contenu, valider un formulaire, calculer. C'est lui qui fait tourner les quiz de cette app."
      ]}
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
      { h: "Pourquoi une base de données ?", p: [
        "Contrairement à la RAM, une base de données conserve les données de façon durable et organisée, même après extinction : comptes utilisateurs, messages, commandes..."
      ]},
      { h: "Tables et lignes", p: [
        "Les données sont stockées dans des tables (comme des tableaux) : une table <code>utilisateurs</code> avec des colonnes <code>id</code>, <code>nom</code>, <code>email</code>. Chaque enregistrement est une ligne."
      ]},
      { h: "Interroger avec SQL", p: [
        "SQL (Structured Query Language) interroge la base : <code>SELECT nom FROM utilisateurs WHERE age &gt; 18;</code> récupère les noms des utilisateurs majeurs. On peut aussi insérer (<code>INSERT</code>), modifier (<code>UPDATE</code>), supprimer (<code>DELETE</code>)."
      ]}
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
      { h: "Le système d'exploitation", p: [
        "C'est le logiciel de base (Windows, macOS, Linux, Android, iOS) qui fait le lien entre le matériel et les applications : il gère les fichiers, la mémoire, les périphériques."
      ]},
      { h: "La ligne de commande", p: [
        "Le terminal permet de commander l'ordinateur en tapant des commandes : <code>ls</code> (lister les fichiers), <code>cd</code> (changer de dossier), <code>mkdir</code> (créer un dossier). Rapide et puissant, même s'il paraît austère."
      ]},
      { h: "Git : le versionnement", p: [
        "Git enregistre l'historique des modifications d'un projet : chaque sauvegarde s'appelle un commit. On peut revenir en arrière, comparer, et travailler à plusieurs via des branches. <code>git clone</code>, <code>git add</code>, <code>git commit</code>, <code>git push</code> sont les commandes de base."
      ]}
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
      { h: "Qu'est-ce que la data science ?", p: [
        "C'est l'art d'extraire du sens de grandes quantités de données : nettoyer, analyser, visualiser, puis prédire. Exemple : prévoir les ventes d'un magasin à partir de son historique."
      ]},
      { h: "Statistiques descriptives et pandas", p: [
        "La moyenne, la médiane, l'écart-type résument un jeu de données. En Python, la bibliothèque <code>pandas</code> manipule les données sous forme de tableaux (DataFrame) : filtrer, trier, grouper, calculer."
      ]},
      { h: "Visualisation et machine learning", p: [
        "Des graphiques (courbes, histogrammes) rendent les tendances visibles. Le machine learning va plus loin : on entraîne un modèle sur des exemples pour qu'il fasse des prédictions sur de nouvelles données."
      ]}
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
      { h: "Qu'est-ce qu'un LLM ?", p: [
        "Un LLM (Large Language Model) est un modèle entraîné sur d'énormes quantités de textes pour prédire le mot suivant. L'architecture transformer utilise l'attention pour relier les mots d'une phrase. Les modèles récents ajoutent le raisonnement pas à pas (chain-of-thought) et la génération de texte découpé en tokens."
      ]},
      { h: "De l'IA générative aux agents", p: [
        "Au-delà du chatbot, les systèmes agentiques enchaînent des appels au modèle : planification, outils (recherche web, code, fichiers), mémoire, puis vérification. Le protocole MCP (Model Context Protocol) standardise la connexion entre modèles et outils. Un harnais d'agent (agent harness) est la boucle qui entoure le LLM : prompts système, outils disponibles, garde-fous et journal des actions."
      ]},
      { h: "Mise en production : déploiement et hébergement", p: [
        "Déployer un LLM, c'est le rendre disponible via une API : en local avec Ollama ou vLLM (qui optimise l'inférence sur GPU), ou via des API cloud (hébergement géré, facturé à l'usage). L'hébergement se choisit entre cloud GPU, serveurs dédiés (on-premise) ou edge (proche de l'utilisateur, plus privé et moins de latence). La RAG (retrieval-augmented generation) fait lire au modèle tes propres documents pour des réponses à jour et sourcées."
      ]},
      { h: "Coûts, performances et limites", p: [
        "Un token consommé = un coût : on optimise par la mise en cache des prompts, des modèles plus petits (distillation, quantification) et l'inférence sur GPU. Côté limites : hallucinations (le modèle peut inventer des faits), biais des données d'entraînement, et fenêtres de contexte finies. D'où l'importance d'évaluer et de garder un humain dans la boucle."
      ]}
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
      { h: "Les bases : comptes et mots de passe", p: [
        "Un mot de passe unique et long par compte, géré par un gestionnaire de mots de passe, plus la double authentification (2FA) : c'est la base. Le hameçonnage (phishing) imite un site officiel pour voler tes identifiants : vérifie toujours l'adresse exacte du site."
      ]},
      { h: "Chiffrement et mises à jour", p: [
        "Le chiffrement protège les données même volées : HTTPS sur le web, disque chiffré sur l'ordinateur, messagerie chiffrée de bout en bout. Les mises à jour corrigent des failles connues : active-les partout (OS, navigateur, apps)."
      ]},
      { h: "Moindre privilège et sauvegardes", p: [
        "Le principe du moindre privilège : chaque compte et programme n'a que les droits strictement nécessaires. Et la règle des 3-2-1 pour les sauvegardes : 3 copies, 2 supports, 1 hors site — contre rançongiciels et pannes."
      ]},
      { h: "Sécurité des LLM et données personnelles", p: [
        "Ne colle jamais de données sensibles (mots de passe, données médicales, clés API) dans un chatbot. Attention à l'injection de prompt (un texte malveillant peut détourner le modèle). En Europe, le RGPD encadre la protection des données personnelles."
      ]}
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
      { h: "Idées de projets pour progresser", p: [
        "Un petit site perso en HTML/CSS (module 8), un script Python qui trie tes fichiers ou calcule tes dépenses (modules 6-7), une analyse de données avec pandas sur un sujet qui te plaît (module 11), ou un quiz comme cette app !"
      ]},
      { h: "La méthode du projet", p: [
        "1) Choisis un besoin concret. 2) Découpe-le en petites étapes. 3) Code la plus petite version qui marche. 4) Teste, corrige, améliore. 5) Versionne avec Git pour garder l'historique."
      ]},
      { h: "Aller plus loin", p: [
        "Publie ton projet, demande des retours, lis le code des autres. La meilleure façon d'apprendre à coder, c'est de coder des vrais projets, même imparfaits."
      ]}
    ],
    quiz: [
      { q: "Quelle est la première étape d'un bon projet de programmation ?", options: ["Écrire 1000 lignes d'un coup", "Choisir un besoin concret et le découper en petites étapes", "Acheter un nouvel ordinateur", "Apprendre toutes les commandes Git d'abord"], a: 1, why: "Un besoin concret, découpé, puis une petite version qui marche." },
      { q: "Pourquoi versionner son projet avec Git ?", options: ["Pour garder un historique et pouvoir revenir en arrière", "Pour rendre le code plus rapide", "Pour éviter d'écrire du code", "C'est obligatoire pour utiliser Python"], a: 0, why: "Git garde les commits : on peut revenir en arrière et collaborer." },
      { q: "Quelle est la meilleure façon de progresser en programmation ?", options: ["Lire uniquement des livres sans pratiquer", "Coder de vrais petits projets et demander des retours", "Regarder d'autres personnes coder", "Attendre d'avoir fini tous les cours"], a: 1, why: "La pratique sur des projets concrets fait progresser." }
    ]
  }
];
