const cesar = (t, n) => t.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + n) % 26) + 65));

// Les dossiers de Léa, en arbre.
const dossiersDeLea = () => dessin(124, "Le dossier lea contient deux dossiers, photos et recettes, et un fichier, notes.txt.",
  boite(120, 4, 120, 42, "lea", { classe: "plein" }), trace("M180 46V78M60 78V62H300V78"),
  boite(6, 78, 108, 42, "photos", { classe: "plein" }), boite(126, 78, 108, 42, "recettes", { classe: "plein" }), boite(246, 78, 108, 42, "notes.txt"));

// Trois commandes reliées : la liste raccourcit à chaque passage.
const troisCommandes = () => dessin(158, "ls donne cinq fichiers, grep n'en garde que trois, wc en donne le nombre : 3.",
  boite(2, 28, 98, 126, ""), boite(130, 28, 98, 126, ""), boite(258, 28, 98, 126, "", { classe: "vif" }), mot(51, 16, "ls", "mono fort"), mot(179, 16, 'grep ".jpg"', "mono"), mot(307, 16, "wc -l", "mono fort"),
  ["01.jpg", "02.jpg", "03.jpg", "facture.pdf", "notes.txt"].map((n, i) => mot(51, 50 + i * 23, n)), ["01.jpg", "02.jpg", "03.jpg"].map((n, i) => mot(179, 50 + i * 23, n)), mot(307, 98, "3", "nom"),
  fleche(102, 91, 128, 91, "r"), fleche(230, 91, 256, 91, "r"));

// Trois versions d'un même rapport.
const troisCommits = () => dessin(56, "Trois versions enregistrées l'une après l'autre.",
  trace("M60 28H300"), [60, 180, 300].map((x, i) => numero(x, 28, i + 1)));

// Une branche qui part de la version principale, puis la rejoint.
const brancheEtFusion = () => dessin(150, "Deux commits sur la version principale. Une branche part du deuxième, avance, puis rejoint la version principale, qui a reçu une correction entre-temps.",
  mot(2, 16, "Version principale", "debut-ligne"), trace("M30 46H330"), trace("M110 46Q128 108 158 108H222Q262 108 326 52", "r"),
  `<circle class="fond-encre" cx="30" cy="46" r="8"/>`, numero(110, 46, 1), `<circle class="fond-vif" cx="158" cy="108" r="8"/><circle class="fond-vif" cx="222" cy="108" r="8"/>`, numero(190, 108, 2), numero(222, 46, 3), numero(330, 46, 4), mot(190, 142, "Branche « conclusion »"));

// Ce qui tient dans une semaine, et ce qui attendra.
const semaineDeTravail = () => dessin(166, "Cette semaine : la liste partagée et le rappel du vendredi. Plus tard : la messagerie, la carte et les comptes.",
  mot(86, 16, "Cette semaine", "nom"), mot(274, 16, "Plus tard"),
  ["Liste partagée", "Rappel"].map((n, i) => boite(2, 28 + i * 47, 168, 40, n, { classe: "vif" })), ["Messagerie", "Carte", "Comptes"].map((n, i) => boite(190, 28 + i * 47, 168, 40, n, { classe: "eteint" })));

// Construire, faire essayer, observer, puis recommencer.
const cycleDeProjet = () => dessin(92, "Construire, faire essayer, observer, puis recommencer.",
  ["Construire", "Faire essayer", "Observer"].map((n, i) => [boite(2 + i * 126, 4, 104, 46, n), i < 2 ? fleche(108 + i * 126, 27, 124 + i * 126, 27) : ""]), trace("M306 52V80H54V56M47 65L54 56L61 65", "r"));

// Un mot de passe réutilisé ouvre les comptes en chaîne.
const comptesEnChaine = () => dessin(58, "Un site de recettes est piraté, puis la messagerie, puis tous les autres comptes.",
  ["Site piraté", "Messagerie", "Autres comptes"].map((n, i) => [boite([2, 122, 242][i], 4, [96, 96, 116][i], 50, n, { classe: i ? "vif" : "" }), i < 2 ? fleche([100, 220][i], 29, [119, 239][i], 29, "r") : ""]));

// Le même blog, sur un ordinateur portable ou chez un hébergeur.
const lieuDuBlog = (heberge) => dessin(58, heberge ? "Les visiteurs atteignent les machines de l'hébergeur, toujours allumées." : "Les visiteurs n'atteignent pas l'ordinateur portable, qui est en veille.",
  boite(2, 4, 104, 50, "Visiteurs"), heberge ? fleche(110, 29, 194, 29, "r") : [trace("M110 29H142"), croix(156, 29)], boite(198, 4, 160, 50, heberge ? ["Hébergeur", "toujours allumé"] : ["Portable", "en veille"], { classe: heberge ? "vif" : "eteint" }));

// Le parcours d'un changement, jusqu'aux visiteurs ou jusqu'au test qui échoue.
const parcours = (reussi) => dessin(58, reussi ? "Le code passe les tests, puis il est publié." : "Le test échoue. La publication n'a pas lieu.",
  boite(2, 4, 84, 50, "Code"), fleche(88, 29, 118, 29), boite(122, 4, 100, 50, ["Tests", reussi ? "réussis" : "échec"], { classe: reussi ? "" : "vif" }), reussi ? fleche(224, 29, 250, 29, "r") : croix(238, 29), boite(254, 4, 104, 50, "Publication", { classe: reussi ? "vif" : "eteint" }));

partie({
  titre: "La fabrication d'un logiciel",
  intro: "Passer d'une idée à une application en ligne, à plusieurs, sans tout casser en route.",
  sujets: [
    {
      id: "terminal", titre: "Le terminal",
      accroche: "Dans les films, une personne tape à toute vitesse sur un écran noir couvert de texte, et le spectateur comprend qu'il s'agit d'un pirate informatique. Cet écran existe vraiment. Il s'appelle le terminal, et il est présent sur presque tous les ordinateurs.\n\nSon usage habituel est bien plus calme : renommer des photos de vacances, compter des fichiers, lancer un programme. Tout cela semble plus facile avec une souris et des fenêtres. Pourtant, beaucoup de développeurs l'ouvrent chaque jour, et par choix.",
      question: "Pourquoi taper des commandes quand il existe des fenêtres et des boutons ?",
      recit: [
        { titre: "Une commande remplace des milliers de clics" },
        "Dans une fenêtre, renommer une photo demande quelques clics. Pour trois photos, c'est parfait. Pour trois mille, il faudrait trois mille fois le même geste. Le **terminal** remplace le geste par une phrase : une commande écrite, qui peut agir sur un fichier ou sur des milliers, et se relancer à l'identique le lendemain.",
        { titre: "Le terminal travaille dans un dossier précis" },
        "Le terminal n'affiche rien tant que rien n'est demandé. Il travaille toujours dans un dossier précis, et la première chose à savoir est lequel. Léa ouvre le sien pour retrouver ses photos. Le signe `$` précède ce qu'elle tape.",
        {
          exemple: {
            moule: "pas", titre: "Les dossiers de Léa", vue: dossiersDeLea(),
            etapes: [
              { dit: "`pwd` donne le dossier actuel.", vue: codeVue("$ pwd\n/home/lea") },
              { dit: "`ls` liste ce qu'il contient.", vue: codeVue("$ ls\nnotes.txt  photos  recettes") },
              { dit: "`cd` entre dans un dossier.", vue: codeVue("$ cd photos\n$ pwd\n/home/lea/photos") },
              { dit: "`cd ..` remonte au dossier du dessus.", vue: codeVue("$ cd ..\n$ pwd\n/home/lea") },
            ],
          },
        },
        "Les noms viennent de l'anglais : `ls` abrège « list », et `cd`, « change directory », changer de dossier. Sur le même modèle, `mkdir` crée un dossier. `cd` n'a rien répondu, et c'est bon signe : beaucoup de commandes restent silencieuses quand tout va bien et n'écrivent qu'en cas de problème.",
        { pratique: { titre: "Suivre le trajet", ...qcm("Le point de départ est `/home/lea`. Quel est le dossier à l'arrivée ?", ["/home/lea/recettes", "/home/lea/photos/recettes", "/home/recettes"], "`cd photos` entre, `cd ..` ressort, puis `cd recettes` entre dans l'autre dossier.", "cd photos\ncd ..\ncd recettes") } },
        { titre: "Les commandes se relient entre elles" },
        "Chaque commande fait une seule petite chose. Leur force vient de la façon de les assembler. Le signe `|`, appelé **pipe**, donne le résultat d'une commande à la suivante. Pour compter les photos d'un dossier où tout est mélangé, trois commandes suffisent.",
        { exemple: { moule: "figure", titre: "Compter les photos", vue: codeVue('$ ls | grep ".jpg" | wc -l\n3') + troisCommandes() } },
        "`ls` liste les fichiers, `grep` garde les lignes qui contiennent « .jpg », et `wc -l` compte celles qui restent. Avec cinq fichiers, l'œil va plus vite. Avec cinquante mille, la même ligne répond en un instant.",
        { titre: "Une boucle traite tous les fichiers" },
        "Il reste à renommer les photos de vacances. Le terminal connaît lui aussi les boucles, et une seule suffit.",
        { exemple: { moule: "figure", titre: "Renommer toutes les photos", vue: codeVue('for f in *.jpg; do\n  mv "$f" "corse-$f"\ndone') + tableau(["Avant", "Après"], [["01.jpg", "corse-01.jpg"], ["02.jpg", "corse-02.jpg"], ["03.jpg", "corse-03.jpg"]]) } },
        "`*.jpg` désigne tous les fichiers dont le nom se termine par « .jpg ». Pour chacun, `mv` remplace l'ancien nom par le même, précédé de « corse- ». Pour trois mille photos, la commande serait la même.",
        "Cette puissance demande de la prudence. Le terminal ne demande pas de confirmation, et `rm`, qui supprime des fichiers, ne passe pas par la corbeille.",
        { pratique: { titre: "Avant d'appuyer sur Entrée", ...qcm("Un site inconnu conseille de coller une longue commande dans le terminal. Que faire ?", ["Comprendre chaque morceau avant de la lancer", "La lancer, le terminal bloque les dangers", "La lancer deux fois pour vérifier"], "Le terminal exécute ce qui lui est demandé, même si la commande efface des fichiers.") } },
      ],
      retenir: "Le **terminal** permet de donner des ordres à l'ordinateur en tapant du texte. Avec la souris, il faut répéter le même geste pour chaque fichier. Une commande peut agir sur des milliers de fichiers d'un coup, et se relancer à l'identique.\n\nLe terminal travaille toujours dans un dossier précis. `pwd` affiche ce dossier, `ls` montre son contenu et `cd` permet d'en changer. Le signe `|` relie deux commandes : la seconde reçoit le résultat de la première.\n\nLe terminal exécute les ordres sans demander de confirmation, même pour effacer un fichier. Il faut donc comprendre une commande avant de la lancer.",
      quiz: [
        qcm("Que fait `ls` ?", ["Liste le contenu du dossier", "Supprime le dossier actuel", "Change de dossier"], "Pour changer de dossier, c'est `cd`."),
        qcm("Que fait `cd ..` ?", ["Remonte d'un dossier", "Ferme le terminal", "Crée deux dossiers"], "`..` désigne le dossier parent."),
        qcm("À quoi sert `|` ?", ["Passer un résultat à la commande suivante", "Séparer deux fichiers", "Annuler la commande qui vient de partir"], "La sortie de la première devient l'entrée de la seconde."),
        qcm("Une commande `cd` n'affiche rien. Qu'en conclure ?", ["Elle a probablement réussi", "Elle a échoué", "Elle attend une confirmation"], "Beaucoup de commandes restent silencieuses quand tout va bien et n'écrivent qu'en cas d'erreur."),
        qcm("Que compte la commande `ls | wc -l` ?", ["Les éléments du dossier", "Les lettres d'un fichier", "Les commandes déjà tapées"], "`ls` liste les éléments, un par ligne, et `wc -l` compte ces lignes."),
        qcm("Que désigne `*.pdf` ?", ["Tous les fichiers qui se terminent par .pdf", "Un fichier dont le nom est une étoile", "Le fichier PDF le plus récent"], "L'étoile remplace n'importe quelle suite de caractères."),
      ],
      sources: [["Interface en ligne de commande", "https://fr.wikipedia.org/wiki/Interface_en_ligne_de_commande"], ["Les tubes sous Unix", "https://fr.wikipedia.org/wiki/Tube_(shell)"]],
    },
    {
      id: "git", titre: "Git",
      accroche: "Un rapport est écrit à plusieurs. Au bout de quelques semaines, le dossier contient rapport.doc, rapport_v2.doc, rapport_final.doc et rapport_final_VRAI.doc. Personne ne sait plus lequel est le bon, ni ce qui a changé de l'un à l'autre.\n\nLes développeurs connaissent le même problème, en plus grand. En 2005, Linus Torvalds dirige Linux, un projet de plusieurs milliers de fichiers modifiés par des centaines de personnes. Il écrit alors un outil qui garde la trace de chaque changement et de sa raison. Cet outil, Git, est aujourd'hui utilisé par la plupart des équipes de développement.",
      question: "Comment garder toutes les versions d'un projet, et y travailler à plusieurs sans effacer le travail des autres ?",
      recit: [
        { titre: "Un historique remplace les copies" },
        "Copier un fichier sous un autre nom garde bien une version, mais ne dit ni ce qui a changé, ni pourquoi, ni laquelle est la bonne. **Git** enregistre les versions d'un dossier entier, dans l'ordre, avec une explication pour chacune. Les fichiers gardent leur nom, et l'historique est rangé à part.",
        { titre: "Un commit enregistre une version et sa raison" },
        "Une version enregistrée s'appelle un **commit**. C'est l'état complet du projet à un moment donné, accompagné d'un message. Voici un rapport en trois commits, et ce que Git montre du dernier.",
        {
          exemple: {
            moule: "figure", titre: "L'historique d'un rapport", vue: troisCommits(),
            etapes: ["Écrire l'introduction", "Ajouter les ventes de mars", "Corriger le total, un magasin manquait"],
            suite: codeVue("- Total des ventes : 1 200 €\n+ Total des ventes : 1 250 €"),
          },
        },
        "Le signe `-` marque la ligne retirée, le signe `+` la ligne ajoutée. Le changement se voit donc aussitôt. La raison, elle, n'est écrite que dans le message : un magasin manquait. Et si la correction était une erreur, il est toujours possible de revenir au commit 2.",
        { pratique: { titre: "Un message utile", ...qcm("Quel message de commit aidera le plus dans six mois ?", ["Corriger le total quand le panier est vide", "Modifications diverses et petites corrections", "Version finale 2"], "Il dit ce qui change et dans quelle situation.") } },
        { titre: "Une branche permet d'essayer à l'écart" },
        "Un rapport s'écrit souvent à plusieurs. Si tout le monde modifie la même version, un essai inachevé gêne les autres. Une **branche** est une ligne de travail séparée : elle part de la version principale, puis avance de son côté. Inès et Paul s'en servent pour la fin du rapport.",
        {
          exemple: {
            moule: "figure", titre: "Une autre conclusion", vue: brancheEtFusion(),
            etapes: [
              "Inès crée une branche à partir de la dernière version.",
              "Elle y essaie une nouvelle conclusion, en deux commits.",
              "Pendant ce temps, Paul corrige une faute dans la version principale.",
              "La **fusion** réunit la correction et la conclusion.",
            ],
          },
        },
        "La version principale est restée utilisable du début à la fin. Si l'essai d'Inès n'avait rien donné, il aurait suffi d'abandonner la branche.",
        { titre: "La fusion réunit le travail" },
        "Git fusionne seul les changements qui touchent des endroits différents. Mais si Inès et Paul ont modifié la même ligne, il ne peut pas savoir laquelle garder. C'est un **conflit** : il inscrit les deux versions dans le fichier et attend une décision.",
        { exemple: { moule: "figure", titre: "Deux versions de la même phrase", vue: codeVue("<<<<<<< principale\nLes ventes progressent.\n=======\nLes ventes s'envolent.\n>>>>>>> conclusion"), dit: "La phrase de Paul est au-dessus de la ligne du milieu, celle d'Inès en dessous. L'un des deux garde la bonne, efface les signes et enregistre un commit." } },
        "Git fonctionne sur un seul ordinateur, même sans connexion. Pour partager ces commits, l'équipe en place une copie en ligne, chez un hébergeur comme **GitHub**, qui permet aussi de discuter et de relire les branches avant de les fusionner.",
        { pratique: { titre: "Fusionner sans conflit", ...qcm("Inès a changé le titre du rapport, Paul a changé la dernière page. Que fait Git au moment de fusionner ?", ["Il réunit les deux changements sans aide", "Il signale un conflit entre les deux", "Il garde seulement le plus récent"], "Les deux changements touchent des lignes différentes. Git n'a pas besoin de choisir.") } },
      ],
      retenir: "**Git** est un outil qui garde toutes les versions d'un projet, sans multiplier les copies de fichiers. Chaque version enregistrée s'appelle un **commit** et contient un message qui explique le changement. Il est possible de revenir à n'importe laquelle.\n\nPour travailler à plusieurs, chacun peut créer une **branche** : une copie de travail séparée, qui ne modifie pas la version principale. Quand le travail est prêt, une **fusion** l'ajoute à cette version.\n\nSi deux personnes ont modifié la même ligne, Git ne peut pas deviner laquelle garder. Il signale un **conflit**, et l'une d'elles choisit.",
      quiz: [
        qcm("Qu'est-ce qu'un commit ?", ["Une version enregistrée avec un message", "Une copie envoyée par e-mail", "Une copie du dossier avec un autre nom"], "L'historique est une suite de commits."),
        qcm("Pourquoi créer une branche ?", ["Travailler sans toucher à la version principale", "Accélérer le programme", "Effacer les anciennes versions devenues inutiles"], "L'essai peut être fusionné ou abandonné sans conséquence."),
        qcm("Quelle est la différence entre Git et GitHub ?", ["Git gère les versions, GitHub les héberge en ligne", "Aucune, ce sont deux noms du même outil", "GitHub est la version récente, Git est l'ancienne"], "Git fonctionne aussi sans connexion. GitHub ajoute le partage, les discussions et les relectures."),
        qcm("Quand se produit un conflit ?", ["Quand les mêmes lignes changent des deux côtés", "Quand deux personnes créent un commit le même jour", "Quand un message est trop long"], "Si les changements touchent des endroits différents, Git les réunit en général sans aide."),
        qcm("Git affiche une ligne précédée du signe `-`. Que signifie-t-il ?", ["Cette ligne a été retirée", "Cette ligne contient une erreur", "Cette ligne n'a pas changé"], "Le signe `+` marque au contraire une ligne ajoutée."),
        qcm("Un essai mené sur une branche ne donne rien. Que faut-il faire de la version principale ?", ["Rien, elle n'a pas été modifiée", "La restaurer depuis une copie", "La supprimer avec la branche"], "La branche peut être abandonnée sans conséquence."),
      ],
      sources: [["Git", "https://fr.wikipedia.org/wiki/Git"], ["Le livre Pro Git, en français", "https://git-scm.com/book/fr/v2"]],
    },
    {
      id: "projet", titre: "Le projet",
      accroche: "Au milieu des années 1980, à Moscou, Alexeï Pajitnov programme un jeu où des formes tombent et s'emboîtent. Son ordinateur ne sait pas afficher d'images. Les blocs sont donc dessinés avec des caractères du clavier : des crochets et des espaces.\n\nCe jeu est Tetris. Sa première version n'a rien de beau, mais elle suffit à montrer que l'idée est bonne. Beaucoup de projets se passent autrement : des mois de travail sur tous les détails, puis la découverte, à la fin, que personne n'en avait besoin.",
      question: "Par où commencer quand l'idée est grande ?",
      recit: [
        { titre: "L'essentiel passe en premier" },
        "Une grande idée donne envie de tout construire avant de montrer quoi que ce soit. Pajitnov, lui, a commencé par le jeu lui-même, sans attendre de savoir le rendre beau. Pour faire de même, il faut savoir ce qui est essentiel, donc à quel problème le projet répond.",
        { titre: "Le besoin passe avant la solution" },
        "Une association distribue des repas le samedi. Elle demande une application mobile avec une messagerie et une carte. C'est déjà une solution, alors que personne n'a dit à quoi. Quelques questions font apparaître le **besoin** : une personne, une situation et un problème.",
        {
          exemple: {
            moule: "pas", titre: "De la demande au besoin",
            etapes: [
              { dit: "**La demande.** « Il nous faut une application, avec une messagerie et une carte. »" },
              { dit: "**Que se passe-t-il aujourd'hui ?** « Les bénévoles apportent ce qu'ils veulent. Samedi, il y avait douze pains et aucun fruit. »" },
              { dit: "**Qu'est-ce qui aurait évité cela ?** « Savoir avant le samedi qui apporte quoi. »" },
              { dit: "**Le besoin.** Avant de faire ses courses, chaque bénévole veut voir ce que les autres ont prévu." },
            ],
          },
        },
        "La dernière phrase ne parle ni de messagerie ni de carte. Sans ces questions, l'association aurait attendu des mois une application, et trouvé encore douze pains à l'arrivée.",
        { pratique: { titre: "Reconnaître un besoin", ...qcm("Quelle phrase décrit un besoin ?", ["Les parents oublient les dates de cantine", "Il faut une application avec des notifications", "Le site doit utiliser une IA"], "Les deux autres imposent déjà une solution, sans dire à quel problème elle répond.") } },
        { titre: "Une petite version rend déjà service" },
        "Le besoin sert ensuite à trier les idées. La plus petite version qui rend déjà service s'appelle un **MVP**, pour « produit minimum viable ». L'équipe se donne une semaine, soit cinq jours de travail, et place chaque idée.",
        { exemple: { moule: "figure", titre: "Deux idées maintenant, trois plus tard", vue: semaineDeTravail() } },
        "Une liste partagée et un rappel le vendredi suffisent à répondre au besoin. Le reste n'est pas abandonné, mais son utilité est encore une supposition.",
        { titre: "Chaque essai guide le suivant" },
        "Le premier samedi apprend plus qu'une longue réunion. Les fruits sont là, mais plusieurs bénévoles n'ont pas vu le rappel, envoyé par e-mail. La version suivante l'enverra par SMS. La messagerie, elle, n'a manqué à personne : plusieurs semaines de travail viennent d'être économisées.",
        { exemple: { moule: "figure", titre: "Un tour par semaine", vue: cycleDeProjet() } },
        "Chaque tour part de ce que le précédent a montré. Une erreur de direction coûte alors une semaine, et non une année.",
        { pratique: { titre: "Quoi montrer d'abord ?", ...qcm("Une équipe a trois mois pour créer un site de covoiturage. Que montrer au bout de deux semaines ?", ["Un trajet simple à proposer et à réserver", "Toutes les pages prévues, sans bouton actif", "Rien, pour garder la surprise jusqu'au bout"], "Un seul trajet complet permet déjà d'apprendre comment les personnes s'en servent.") } },
      ],
      retenir: "Il faut commencer par un problème précis, vécu par de vraies personnes. « Il nous faut une application » est déjà une solution. « Les bénévoles ne savent pas qui apporte quoi » est un problème, et une simple liste partagée suffit peut-être à le régler.\n\nIl faut ensuite construire la plus petite version qui rend service, appelée **MVP**, et laisser le reste pour plus tard.\n\nCette version est essayée tout de suite par les personnes concernées. Leur usage montre ce qui manque et ce qui ne sert à rien. Une mauvaise idée coûte alors une semaine de travail, au lieu d'une année.",
      quiz: [
        qcm("Que contient un MVP ?", ["Le minimum pour rendre service", "Toutes les fonctions, en version rapide", "Uniquement des maquettes"], "Il est petit, mais il fonctionne et quelqu'un peut l'utiliser."),
        qcm("Un ami demande « une application pour ma cave à vin ». Quelle est la première question à poser ?", ["Dans quelle situation manque-t-elle aujourd'hui ?", "Sur quels téléphones devra-t-elle fonctionner ?", "Quel langage faut-il choisir ?"], "La réponse révélera le besoin : éviter un doublon, savoir quoi ouvrir, ou autre chose."),
        qcm("Pourquoi faire essayer tôt une version incomplète ?", ["Pour découvrir les erreurs de direction à temps", "Pour éviter d'écrire des tests", "Pour finir plus vite toutes les fonctions prévues"], "Changer d'avis coûte moins cher au bout d'une semaine qu'au bout d'un an."),
        qcm("Une équipe a dix idées et une semaine de travail. Par laquelle faut-il commencer ?", ["Celle qui règle le problème principal", "La plus impressionnante", "La plus facile à programmer"], "Les autres idées attendent les premiers retours."),
        qcm("Une fonction ajoutée la semaine dernière n'est utilisée par personne. Que faut-il faire d'abord ?", ["Comprendre pourquoi", "Ajouter trois autres fonctions", "Agrandir son bouton"], "Elle est peut-être difficile à trouver, ou répond à un besoin qui n'existe pas."),
      ],
      sources: [["Tetris", "https://fr.wikipedia.org/wiki/Tetris"], ["Produit minimum viable", "https://fr.wikipedia.org/wiki/Produit_minimum_viable"]],
    },
    {
      id: "securite", titre: "La sécurité",
      accroche: "En mai 2017, des hôpitaux britanniques ne peuvent plus ouvrir leurs dossiers. Un logiciel malveillant, WannaCry, a rendu leurs fichiers illisibles et demande de l'argent pour les débloquer. En quelques jours, plus de 300 000 ordinateurs sont touchés dans le monde.\n\nL'attaque utilisait une erreur connue de Windows. Microsoft l'avait corrigée deux mois plus tôt, et la mise à jour protégeait les ordinateurs qui l'avaient installée. Un geste simple, à la portée de tout le monde, aurait donc évité une grande partie des dégâts.",
      question: "Comment protéger ses comptes et ses données sans être expert ?",
      recit: [
        { titre: "Des attaques lancées à grande échelle" },
        "La plupart des attaques ne visent personne en particulier. Elles essaient les mêmes points faibles sur des millions de machines et de comptes, et profitent de ceux qui cèdent. Inutile donc d'être expert : quelques habitudes suffisent à écarter les attaques les plus courantes.",
        { titre: "Les mises à jour ferment les failles connues" },
        "Un logiciel qui bloque des fichiers contre de l'argent, comme WannaCry, s'appelle un **rançongiciel**. Celui-ci passait d'un ordinateur à l'autre grâce à une **faille**, une erreur dans Windows. Les machines à jour étaient protégées, les autres non. Une mise à jour est donc urgente dès sa parution, car elle révèle aussi aux attaquants où chercher.",
        "Si les fichiers sont quand même perdus, seule une copie permet de les retrouver. Elle doit rester débranchée de l'ordinateur, sur un disque rangé ailleurs par exemple. Une copie toujours connectée serait bloquée avec le reste.",
        { titre: "Un mot de passe doit être long et unique" },
        "Une autre attaque consiste à essayer toutes les combinaisons possibles, très vite. Chaque caractère ajouté multiplie le travail. La **longueur** protège donc mieux que quelques signes compliqués.",
        {
          exemple: {
            moule: "table", titre: "Le temps pour tout essayer",
            tete: ["Longueur", "Durée maximale"],
            lignes: [["8 lettres", "**21 secondes**"], ["12 lettres", "**110 jours**"], ["16 lettres", "**138 000 ans**"]],
            dit: "Calcul pour dix milliards d'essais par seconde, sur des minuscules tirées au hasard.",
          },
        },
        "Ce calcul ne vaut que pour un mot de passe tiré au **hasard**. « azertyuiop » et les prénoms suivis d'une date sont essayés en premier.",
        "Un mot de passe solide perd aussi tout son intérêt s'il est réutilisé. Quand un petit site se fait voler ses données, les voleurs essaient les mêmes identifiants partout ailleurs.",
        { exemple: { moule: "figure", titre: "Un vol en entraîne d'autres", vue: comptesEnChaine() } },
        "La messagerie est la plus précieuse, puisqu'elle reçoit les liens « mot de passe oublié » de tous les autres comptes. Un **gestionnaire de mots de passe** en crée un différent pour chaque site et les retient tous. La **double authentification** ajoute une seconde preuve, comme un code affiché sur le téléphone : le mot de passe volé ne suffit plus.",
        { titre: "L'hameçonnage imite un service de confiance" },
        "Une dernière attaque contourne ces protections : demander directement l'information. L'**hameçonnage** imite un service de confiance pour obtenir un code ou un numéro de carte. Ce message réunit trois signes habituels.",
        {
          exemple: {
            moule: "figure", titre: "Un colis en attente",
            vue: `<div class="document"><p>De : service@colis-info.example <b>①</b></p><p>Bonjour,</p><p>Votre colis est en attente dans notre entrepôt. Sans réponse sous 2 heures, il sera détruit. <b>②</b></p><p>Frais à régler : 1,99 €. Saisir la carte bancaire ici. <b>③</b></p></div>`,
            etapes: ["**L'adresse** n'est pas celle d'un transporteur connu.", "**L'urgence** pousse à agir avant de réfléchir.", "**La petite somme** paraît sans risque. L'objectif est le numéro de la carte."],
          },
        },
        "Certains pièges sont mieux faits et ne contiennent aucun de ces signes. Le réflexe le plus sûr marche dans tous les cas : ne pas utiliser le lien, et ouvrir soi-même le site ou l'application du transporteur.",
        { pratique: { titre: "L'appel de la banque", ...qcm("Une personne se dit conseillère bancaire et demande le code reçu par SMS. Que faire ?", ["Raccrocher et rappeler le numéro habituel", "Donner le code, il change à chaque fois", "Donner seulement la moitié du code"], "Ce code est la seconde preuve d'identité. Le transmettre revient à ouvrir le compte à cette personne.") } },
        { titre: "Le chiffrement rend les données illisibles" },
        "Un téléphone peut aussi être volé, et un message intercepté. Le **chiffrement** limite alors les dégâts : il rend les données illisibles sans la bonne **clé**. Jules César le pratiquait déjà, en décalant chaque lettre de trois places dans l'alphabet : A devenait D.",
        {
          exemple: {
            moule: "curseurs", titre: "Un message chiffré par César",
            etat: { n: 0 },
            reglages: [{ nom: "Lettres en arrière", cle: "n", min: 0, max: 25 }],
            vue: ({ n }) => grand(cesar(cesar("RENDEZ VOUS A MIDI", 3), 26 - n)),
          },
        },
        "Trois lettres en arrière, et le message apparaît. La clé est ce nombre, 3, et il n'existe que 25 décalages : les essayer tous prend quelques minutes. Les clés actuelles offrent tant de possibilités qu'aucun ordinateur ne peut les parcourir. Les téléphones récents chiffrent ainsi leur contenu, et le code de déverrouillage protège la clé.",
        { pratique: { titre: "Le téléphone oublié", ...qcm("Un téléphone verrouillé et chiffré est volé. Que protège le chiffrement ?", ["Le contenu, tant que le code reste inconnu", "Le téléphone, qui ne peut plus être revendu", "La batterie contre l'usure"], "Le voleur a l'appareil, mais les données restent illisibles sans la clé. Un code trop simple affaiblit cette protection.") } },
      ],
      retenir: "La plupart des attaques essaient les mêmes points faibles sur des millions d'ordinateurs et de comptes. Quelques habitudes suffisent à écarter les plus courantes.\n\nLes mises à jour s'installent dès leur sortie, car elles corrigent des erreurs que les attaquants connaissent. Une copie des fichiers importants se garde sur un disque débranché. Chaque compte a son propre mot de passe, long et tiré au hasard. Un logiciel, le **gestionnaire de mots de passe**, les retient tous. Un code demandé en plus, sur le téléphone, protège le compte même si le mot de passe est volé.\n\nUn message qui presse d'agir ou demande un code est souvent un piège, appelé **hameçonnage**. Il vaut mieux ne pas toucher au lien et ouvrir soi-même le site officiel. Enfin, le **chiffrement** rend le contenu d'un téléphone volé illisible sans son code.",
      quiz: [
        qcm("Quel choix protège le mieux plusieurs comptes ?", ["Un mot de passe différent et long pour chacun", "Le même mot de passe, très compliqué", "Le même mot de passe, changé chaque année"], "Une fuite ne touche alors qu'un seul compte. Un gestionnaire s'occupe de les retenir."),
        qcm("Quel signe doit alerter dans un message ?", ["Une menace avec un délai très court", "Une longue formule de politesse", "L'absence d'image"], "L'urgence empêche de vérifier. Un message bien écrit peut aussi être un piège."),
        qcm("Pourquoi installer rapidement les mises à jour ?", ["Elles corrigent des failles connues", "Elles effacent les anciens fichiers", "Elles rendent le mot de passe inutile"], "Une fois la correction publiée, les attaquants savent aussi où chercher."),
        qcm("Quelle habitude protège des photos importantes contre une panne ou un rançongiciel ?", ["Garder une copie déconnectée, ailleurs", "Les ranger dans un dossier caché", "Les renommer régulièrement"], "Si l'original est perdu ou bloqué, la copie reste intacte."),
        qcm("Un mot de passe est volé, mais le compte demande aussi un code affiché sur le téléphone. Que se passe-t-il ?", ["Le voleur reste bloqué", "Le voleur entre quand même", "Le mot de passe change tout seul"], "Il lui manque la seconde preuve. Il faut tout de même changer le mot de passe volé."),
        qcm("Quel mot de passe résiste le mieux à des essais automatiques ?", ["Seize lettres tirées au hasard", "Un prénom suivi d'une année", "Huit lettres avec une majuscule"], "La longueur et le hasard comptent le plus. Les prénoms et les dates sont essayés en premier."),
      ],
      sources: [["WannaCry", "https://fr.wikipedia.org/wiki/WannaCry"], ["Conseils de Cybermalveillance.gouv.fr", "https://www.cybermalveillance.gouv.fr/"], ["Chiffrement par décalage", "https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage"]],
    },
    {
      id: "en-ligne", titre: "La mise en ligne",
      accroche: "Une développeuse a terminé son blog. Sur son ordinateur, tout fonctionne. Elle envoie les fichiers à un ami, qui essaie de le lancer à son tour, et rien ne marche. Elle lui répond : « Chez moi, ça marche. »\n\nCette phrase est devenue une plaisanterie chez les développeurs, tant elle revient souvent. Elle résume un vrai problème : un programme qui fonctionne sur un seul ordinateur ne sert qu'à une seule personne. Pour que tout le monde puisse lire ce blog, en pleine nuit comme un jour d'affluence, il faut plus que du code.",
      question: "Comment rendre une application disponible pour tout le monde, à toute heure ?",
      recit: [
        { titre: "L'application doit fonctionner ailleurs" },
        "Mettre une application en ligne, c'est la faire fonctionner ailleurs que sur l'ordinateur où elle a été écrite. Il faut pour cela une machine toujours allumée, préparée de la même façon, et un moyen de publier les nouvelles versions sans gêner les visiteurs.",
        { titre: "Un hébergeur garde les machines allumées" },
        "Un blog peut fonctionner sur un ordinateur portable, et trois amis peuvent le lire. Mais il disparaît dès que l'écran se referme, et ralentit dès que les visiteurs arrivent en nombre.",
        "**Héberger** un site consiste à le placer sur des machines allumées et connectées en permanence. Avec le **cloud**, ces machines se louent à un fournisseur, et il est possible d'en ajouter les jours d'affluence.",
        {
          exemple: {
            moule: "cas", titre: "Le même blog, à deux endroits",
            cas: [
              { nom: "Sur l'ordinateur portable", vue: lieuDuBlog(false), dit: "La machine est en veille, le blog est injoignable." },
              { nom: "Chez un hébergeur", vue: lieuDuBlog(true), dit: "Les machines ne s'arrêtent jamais. Si l'une tombe en panne, une autre répond." },
            ],
          },
        },
        "Le nom du blog, `exemple.fr`, se loue séparément. Le DNS l'associe ensuite à l'adresse de ces machines.",
        { pratique: { titre: "Le nuage", ...qcm("Des photos sont « dans le cloud ». Où se trouvent-elles ?", ["Sur les machines d'un fournisseur", "Dans l'air, entre les antennes", "Uniquement dans le téléphone"], "Le cloud désigne des ordinateurs bien réels, installés dans des centres de données.") } },
        { titre: "Les mêmes outils sont installés partout" },
        "Une fois copié chez l'hébergeur, le blog refuse de démarrer. Le code est pourtant identique. C'est ce qui l'entoure qui a changé, et voilà l'origine de « chez moi, ça marche ».",
        { exemple: { moule: "table", titre: "Ce qui diffère entre les deux machines", tete: ["", "Portable", "Hébergeur"], lignes: [["Code du blog", "identique", "identique"], ["Version de Python", "3.13", "**3.9**"], ["Bibliothèque d'images", "installée", "**absente**"]] } },
        "La solution est d'écrire la liste de ces besoins, avec leurs versions, et de la livrer avec le code. Un **conteneur** va plus loin : il emballe le programme avec tout ce qu'il lui faut, et se lance de la même façon sur chaque machine.",
        { titre: "Des tests précèdent chaque publication" },
        "Le blog est en ligne, et il faut maintenant le modifier sans le casser. Chaque changement suit donc le même parcours. L'**intégration continue** lance les tests automatiquement. S'ils réussissent, le **déploiement** publie la nouvelle version.",
        {
          exemple: {
            moule: "cas", titre: "Deux changements, un seul parcours",
            cas: [
              { nom: "Un changement correct", vue: parcours(true), dit: "La nouvelle version remplace l'ancienne." },
              { nom: "Un changement qui casse le blog", vue: parcours(false), dit: "Le parcours s'arrête. L'ancienne version reste en ligne, et les visiteurs ne remarquent rien." },
            ],
          },
        },
        "Les tests ne prévoient pas tout : un pic d'affluence, un service extérieur en panne, une donnée inattendue. L'application publiée est donc surveillée en permanence. La version précédente est gardée, pour pouvoir y revenir en quelques minutes.",
        { pratique: { titre: "La panne du soir", ...qcm("Juste après une mise à jour, plus personne ne peut payer. Quel est le premier geste raisonnable ?", ["Revenir à la version précédente", "Chercher la cause pendant deux jours", "Ajouter une nouvelle fonction"], "Rétablir le service vient d'abord. La cause se cherche ensuite, au calme.") } },
      ],
      retenir: "Pour être disponible à toute heure, une application doit fonctionner sur des machines toujours allumées et connectées à Internet. La placer sur ces machines s'appelle l'**héberger**. Elles se louent le plus souvent à un fournisseur : c'est le **cloud**.\n\nCes machines doivent avoir les mêmes outils, dans les mêmes versions, que l'ordinateur où l'application a été écrite. Sinon, un programme qui marchait très bien peut refuser de démarrer.\n\nAvant chaque mise à jour, des tests se lancent automatiquement. S'ils échouent, rien n'est publié et les visiteurs gardent l'ancienne version. S'ils réussissent, la nouvelle est mise en ligne et surveillée. En cas de problème, il est possible de revenir à la précédente.",
      quiz: [
        qcm("Que veut dire héberger un site ?", ["Le placer sur une machine accessible en permanence", "Acheter un nom de domaine et une adresse e-mail", "Le traduire dans plusieurs langues"], "Le nom de domaine s'achète séparément, puis mène à cette machine."),
        qcm("Que se passe-t-il quand un test automatique échoue ?", ["La publication s'arrête", "Le site est supprimé", "Le test est ignoré"], "C'est son rôle : bloquer le problème avant les visiteurs."),
        qcm("Pourquoi surveiller une application déjà testée ?", ["Les tests ne prévoient pas toutes les situations", "Les tests disparaissent après la publication", "Les visiteurs lancent les tests"], "Affluence, panne d'un service, données inattendues : le réel réserve des surprises."),
        qcm("Un programme fonctionne sur l'ordinateur de son autrice, mais pas chez l'hébergeur. Que faut-il vérifier d'abord ?", ["Les versions des outils installés", "Le nombre de visiteurs", "Le nom de domaine"], "Le code est le même. La différence vient le plus souvent de ce qui l'entoure."),
        qcm("À quoi sert un conteneur ?", ["À emballer un programme avec ce dont il a besoin", "À stocker les photos des visiteurs", "À accélérer la connexion à Internet"], "Le programme se lance alors de la même façon sur chaque machine."),
      ],
      sources: [["Intégration continue", "https://fr.wikipedia.org/wiki/Int%C3%A9gration_continue"], ["Cloud computing", "https://fr.wikipedia.org/wiki/Cloud_computing"]],
    },
  ],
});
