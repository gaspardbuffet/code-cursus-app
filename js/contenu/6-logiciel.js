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

// Une bibliothèque en installe d'autres.
const arbreDeDependances = () => dessin(204, "Le site utilise fiches-pdf, qui utilise polices et images. Images utilise compression.",
  boite(100, 4, 160, 38, "Site", { classe: "plein" }), trace("M180 42V56"), boite(100, 58, 160, 38, "fiches-pdf", { classe: "vif" }), trace("M180 96V104M82 112V104H278V112"),
  boite(12, 112, 140, 38, "polices"), boite(208, 112, 140, 38, "images"), trace("M278 150V164"), boite(208, 164, 140, 38, "compression"));

// La recette produit une image, l'image lance des conteneurs.
const recetteImageConteneur = () => dessin(112, "La recette produit une image. L'image lance deux conteneurs.",
  boite(2, 32, 92, 46, "Recette"), fleche(96, 55, 126, 55), boite(130, 32, 92, 46, "Image", { classe: "plein" }), fleche(224, 48, 250, 30, "r"), fleche(224, 62, 250, 80, "r"),
  boite(254, 4, 104, 46, "Conteneur", { classe: "vif" }), boite(254, 60, 104, 46, "Conteneur", { classe: "vif" }));

// Le chemin d'un changement dans une équipe.
const cheminDuChangement = () => dessin(136, "Ticket, branche, pull request, relecture, fusion, mise en ligne.",
  [["Ticket", 2, 4], ["Branche", 128, 4], ["Pull request", 254, 4], ["Relecture", 254, 84], ["Fusion", 128, 84], ["En ligne", 2, 84]].map(([n, x, y], i) => boite(x, y, 104, 48, n, { classe: i === 3 ? "vif" : "" })),
  fleche(108, 28, 125, 28), fleche(234, 28, 251, 28), fleche(306, 54, 306, 81), fleche(252, 108, 235, 108), fleche(126, 108, 109, 108));

// Un commentaire de relecture.
const grandAvis = (t) => `<p class="note">« ${ligne(t)} »</p>`;

partie({
  titre: "La fabrication d'un logiciel",
  intro: "Passer d'une idée à une application en ligne, à plusieurs, sans tout casser en route.",
  sujets: [
    {
      id: "terminal", titre: "Le terminal",
      cadre: "Les fenêtres et les boutons ne sont qu'une façon de commander un ordinateur. Une autre, plus ancienne, consiste à écrire des ordres dans un terminal. Elle demande de connaître quelques mots. En échange, une seule ligne peut traiter des milliers de fichiers, et elle se garde pour plus tard.",
      notions: [
        ["Terminal", "", "Le programme qui reçoit des ordres écrits."],
        ["Commande", "", "Un ordre tapé au clavier."],
        ["pwd, ls, cd", "« print working directory », « list », « change directory »", "Afficher le dossier actuel, lister son contenu, changer de dossier."],
        ["Pipe", "« tuyau », noté |", "Il donne le résultat d'une commande à la suivante."],
        ["mv, rm", "« move », « remove »", "Déplacer ou renommer un fichier, le supprimer."],
      ],
      question: "Pourquoi taper des commandes quand il existe des fenêtres et des boutons ?",
      recit: [
        { titre: "Une commande s'applique à beaucoup de fichiers" },
        "Une fenêtre convient bien pour agir sur quelques éléments visibles. Le **terminal** reçoit des ordres écrits, les **commandes**. Une même commande peut agir sur un fichier ou sur des milliers, et se relancer à l'identique le lendemain.",
        "Les films associent souvent cet écran aux pirates informatiques. Il sert surtout à des tâches ordinaires, comme ranger des fichiers ou lancer un programme. Il est présent sur les Mac, sur Linux et sur Windows, avec quelques différences. Les exemples suivants valent pour Mac et Linux.",
        { cas: { titre: "Trois mille photos à renommer", texte: "Léa rentre de Corse avec trois mille photos, et leurs noms ne disent rien du voyage. Dans une fenêtre, elle clique sur la première, tape « corse-01 », valide, puis passe à la suivante. Elle abandonne au bout de dix photos.\n\nDans un terminal, une commande de trois lignes renommera tous les fichiers." } },
        { titre: "Le terminal travaille dans un dossier précis" },
        "Le terminal est toujours placé dans un dossier, même s'il ne le montre pas clairement. Beaucoup d'erreurs de débutant viennent de là. Il vaut mieux commencer par vérifier où il se trouve. Le signe `$` précède ce que la personne tape.",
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
        "Les noms abrègent de l'anglais. `ls` vient de « list », et `cd` de « change directory », changer de dossier. La commande `cd` n'a rien affiché. Beaucoup de commandes restent silencieuses quand elles réussissent et n'écrivent qu'en cas de problème.",
        { pratique: { titre: "Suivre le trajet", ...qcm("Le point de départ est `/home/lea`. Quel est le dossier à l'arrivée ?", ["/home/lea/recettes", "/home/lea/photos/recettes", "/home/recettes"], "`cd photos` entre, `cd ..` ressort, puis `cd recettes` entre dans l'autre dossier.", "cd photos\ncd ..\ncd recettes") } },
        { titre: "Les commandes se relient entre elles" },
        "Une commande fait souvent une petite tâche. Le signe `|`, appelé **pipe**, donne le résultat d'une commande à la suivante. Léa veut compter ses photos dans un dossier où tout est mélangé.",
        { exemple: { moule: "figure", titre: "Compter les photos", vue: codeVue('$ ls | grep ".jpg" | wc -l\n3') + troisCommandes() } },
        "`ls` liste les fichiers, `grep` garde les lignes qui contiennent « .jpg », et `wc -l` compte les lignes restantes. Avec cinq fichiers, compter à l'œil va aussi vite. Avec trois mille, la commande est la même.",
        { titre: "Une boucle renomme toutes les photos" },
        "Une commande peut aussi être répétée pour chaque fichier d'un dossier. Trois lignes renomment alors toutes les photos.",
        { exemple: { moule: "figure", titre: "Les photos de Corse", vue: codeVue('for f in *.jpg; do\n  mv "$f" "corse-$f"\ndone') + tableau(["Avant", "Après"], [["01.jpg", "corse-01.jpg"], ["02.jpg", "corse-02.jpg"], ["03.jpg", "corse-03.jpg"]]) } },
        "`*.jpg` désigne les fichiers dont le nom se termine par « .jpg ». Pour chacun, `mv` remplace l'ancien nom par le même, précédé de « corse- ».",
        "Cette efficacité demande de la prudence. Beaucoup de commandes agissent sans demander de confirmation. `rm`, qui supprime des fichiers, ne passe pas par la corbeille.",
        { pratique: { titre: "Avant d'appuyer sur Entrée", ...qcm("Un site inconnu conseille de coller une longue commande dans le terminal. Que faire ?", ["Comprendre chaque morceau avant de la lancer", "La lancer, car le terminal bloque les dangers", "La lancer deux fois pour vérifier"], "Le terminal exécute ce qui lui est demandé, même si la commande efface des fichiers.") } },
      ],
      retenir: "Le **terminal** permet de donner des ordres à l'ordinateur en tapant du texte. Une **commande** peut agir sur des milliers de fichiers et se relancer à l'identique. Une fenêtre reste pratique pour agir sur quelques éléments visibles.\n\nLe terminal travaille dans un dossier précis. `pwd` affiche ce dossier, `ls` montre son contenu et `cd` permet d'en changer. Le signe `|` relie deux commandes. La seconde reçoit alors le résultat de la première.\n\nBeaucoup de commandes agissent sans demander de confirmation, même pour effacer un fichier. Il faut donc comprendre une commande avant de la lancer.",
      quiz: [
        qcm("Léa tape `cd photos`, et rien ne s'affiche. Que s'est-il probablement passé ?", ["La commande a réussi", "La commande a échoué", "Le terminal attend une confirmation"], "Beaucoup de commandes restent silencieuses quand tout va bien."),
        qcm("Que fait la commande `ls | wc -l` dans un dossier ?", ["Elle compte ses éléments", "Elle efface ses éléments", "Elle ouvre son premier fichier"], "`ls` liste les éléments, un par ligne, et `wc -l` compte ces lignes."),
        qcm("Le dossier actuel est `/home/lea/photos`. Où mène `cd ..` ?", ["Dans `/home/lea`", "Dans `/home/lea/photos/..`, un nouveau dossier", "Dans `/home/lea/recettes`"], "`..` désigne le dossier qui contient le dossier actuel."),
        qcm("Il faut agir sur tous les PDF d'un dossier. Quelle écriture les désigne ?", ["`*.pdf`", "`pdf`", "`tous.pdf`"], "L'étoile remplace n'importe quelle suite de caractères avant `.pdf`."),
        qcm("Trois photos doivent changer de nom, une seule fois. Le terminal est-il obligatoire ?", ["Non, une fenêtre convient aussi", "Oui, une fenêtre ne renomme pas", "Oui, sinon les photos s'abîment"], "Le terminal devient surtout intéressant quand le nombre de fichiers augmente ou que la tâche revient."),
        qcm("Une commande contient `rm`. Pourquoi faut-il la relire avant de valider ?", ["Elle supprime sans passer par la corbeille", "Elle ralentit tout l'ordinateur", "Elle change le mot de passe"], "`rm` supprime des fichiers. Les retrouver ensuite peut être impossible."),
      ],
      rappels: [
        qcm("Un dossier contient 5 000 factures à renommer de la même façon. Quel est l'intérêt du terminal ?", ["Une seule commande agit sur toutes", "Il corrige les montants des factures", "Il demande une confirmation pour chaque fichier"], "Une commande peut répéter le même geste sur des milliers de fichiers, puis se relancer le mois suivant."),
        qcm("Une commande efface les fichiers « du dossier actuel ». Que faut-il vérifier avant de la lancer ?", ["Le dossier où se trouve le terminal", "La taille de la fenêtre", "Le nom de l'ordinateur"], "Le terminal travaille dans un dossier précis, que `pwd` affiche. Au mauvais endroit, la commande effacerait autre chose."),
      ],
      sources: [["Se servir de la ligne de commande, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development/Getting_started/Environment_setup/Command_line"], ["Les tubes sous Unix", "https://fr.wikipedia.org/wiki/Tube_(shell)"]],
    },
    {
      id: "git", titre: "Git",
      cadre: "Un projet change tous les jours, et plusieurs personnes y travaillent. Il faut pouvoir retrouver une ancienne version, savoir qui a changé quoi, et réunir le travail de chacun. Git, créé en 2005 par Linus Torvalds pour les équipes de Linux, est l'outil le plus courant pour cela.",
      notions: [
        ["Git", "", "L'outil qui garde l'historique d'un dossier."],
        ["Commit", "« enregistrer »", "Une version enregistrée, avec un message."],
        ["Branche", "« branch »", "Une ligne de travail séparée."],
        ["Fusion", "« merge »", "La réunion de deux lignes de travail."],
        ["GitHub", "", "Un service en ligne qui héberge des projets Git."],
      ],
      question: "Comment garder les versions d'un projet et y travailler à plusieurs sans effacer le travail des autres ?",
      recit: [
        { titre: "Un historique remplace les copies" },
        "**Git** garde l'historique d'un dossier entier. Chaque version y est rangée dans l'ordre, avec une date, un auteur et une explication. Les fichiers gardent leur nom, donc aucune copie n'est nécessaire.",
        "Git n'enregistre pas tout seul, contrairement à la sauvegarde automatique d'un traitement de texte. Une personne choisit le moment, et décrit ce qu'elle a changé.",
        { cas: { titre: "Quatre fichiers pour un rapport", texte: "Inès et Paul écrivent un rapport à deux. Leur dossier contient `rapport.doc`, `rapport_v2.doc`, `rapport_final.doc` et `rapport_final_VRAI.doc`.\n\nIls ne savent plus quel fichier est le bon, ni ce qui a changé de l'un à l'autre, ni qui a corrigé le total. Un historique répond à ces trois questions." } },
        { titre: "Un commit enregistre une version et sa raison" },
        "Une version enregistrée s'appelle un **commit**. Elle garde l'état des fichiers suivis à ce moment-là, avec un message. Voici l'historique du rapport, puis ce que Git montre du dernier commit.",
        {
          exemple: {
            moule: "figure", titre: "L'historique d'un rapport", vue: troisCommits(),
            etapes: ["Écrire l'introduction", "Ajouter les ventes de mars", "Corriger le total, un magasin manquait"],
            suite: codeVue("- Total des ventes : 1 200 €\n+ Total des ventes : 1 250 €"),
          },
        },
        "Le signe `-` marque la ligne retirée et le signe `+` la ligne ajoutée. Ces signes montrent le changement, mais pas sa raison. Seul le message dit qu'un magasin manquait. Si la correction était une erreur, il serait possible de revenir au commit 2.",
        { pratique: { titre: "Un message utile", ...qcm("Quel message de commit aidera le plus dans six mois ?", ["Corriger le total quand le panier est vide", "Modifications diverses et petites corrections", "Version finale 2"], "Il dit ce qui change et dans quelle situation.") } },
        { titre: "Une branche permet d'essayer à l'écart" },
        "Inès veut écrire une autre conclusion sans gêner Paul. Elle crée une **branche**, une ligne de travail séparée qui part de la version principale.",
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
        "Pendant l'essai, la version principale est restée utilisable. Si la nouvelle conclusion n'avait pas convenu, Inès aurait pu abandonner sa branche.",
        { titre: "La fusion réunit les deux lignes de travail" },
        "Une **fusion** ajoute le travail d'une branche à une autre. Git réunit souvent seul les changements faits à des endroits différents. Si Inès et Paul ont modifié la même ligne, il ne peut pas savoir laquelle garder. C'est un **conflit**.",
        { exemple: { moule: "figure", titre: "Deux versions de la même phrase", vue: codeVue("<<<<<<< principale\nLes ventes progressent.\n=======\nLes ventes s'envolent.\n>>>>>>> conclusion"), dit: "La phrase de Paul est au-dessus de la ligne du milieu, celle d'Inès en dessous. L'un des deux choisit, efface les signes et enregistre un commit." } },
        "Un conflit n'est pas une panne. Git attend une décision et ne perd aucune des deux phrases.",
        "Git fonctionne sur un ordinateur, même sans connexion. Pour partager leurs commits, Inès et Paul placent une copie du projet chez un hébergeur comme GitHub. Les deux noms se ressemblent, mais Git est l'outil et GitHub un service en ligne qui l'utilise.",
        { pratique: { titre: "Fusionner sans conflit", ...qcm("Inès a changé le titre du rapport, Paul a changé la dernière page. Que fait Git au moment de fusionner ?", ["Il réunit les deux changements", "Il signale un conflit entre les deux", "Il garde seulement le plus récent"], "Les deux changements touchent des lignes éloignées. Git n'a pas besoin de choisir.") } },
      ],
      retenir: "**Git** est un outil qui garde les versions d'un projet, sans multiplier les copies de fichiers. Chaque version enregistrée s'appelle un **commit** et contient un message qui explique le changement. Il est possible de revenir à une version précédente.\n\nPour travailler à plusieurs, chaque personne peut créer une **branche**, une ligne de travail séparée de la version principale. Quand le travail est prêt, une **fusion** réunit les deux.\n\nSi deux personnes ont modifié la même ligne, Git signale un **conflit** et attend que l'une d'elles choisisse. GitHub est un service en ligne qui héberge des projets Git et facilite les échanges.",
      quiz: [
        qcm("Une correction enregistrée hier était une erreur. Que permet l'historique de Git ?", ["Retrouver la version précédente", "Savoir à l'avance quelle version est juste", "Effacer le nom de son auteur"], "Chaque commit garde l'état des fichiers suivis. Il est possible d'y revenir."),
        qcm("Deux personnes modifient la même phrase, chacune sur sa branche. Que se passe-t-il à la fusion ?", ["Git signale un conflit", "Git garde la phrase la plus longue", "Git efface les deux phrases"], "Git ne peut pas savoir quelle phrase est la bonne. Une personne doit choisir."),
        qcm("Un train traverse un tunnel, sans connexion. Une développeuse peut-elle créer un commit ?", ["Oui, Git fonctionne sur son ordinateur", "Non, il faut être relié au site de GitHub", "Non, le commit serait vide"], "La connexion sert à partager les commits avec un hébergeur comme GitHub."),
        qcm("Git affiche une ligne qui commence par `-`, puis une autre par `+`. Que s'est-il passé ?", ["La seconde remplace la première", "La première contient une erreur", "Les deux lignes sont en conflit"], "Le signe `-` marque une ligne retirée et le signe `+` une ligne ajoutée."),
        qcm("Un essai mené sur une branche ne donne rien. Que faut-il faire de la version principale ?", ["Rien, elle n'a pas changé", "La restaurer depuis une copie", "La supprimer avec la branche"], "La branche avançait à part. Elle peut être abandonnée."),
        qcm("Pourquoi écrire un message avec chaque commit ?", ["Pour garder la raison du changement", "Pour que Git accepte les accents", "Pour réduire la taille du projet"], "Git montre les lignes modifiées. Il ne peut pas deviner pourquoi elles l'ont été."),
      ],
      rappels: [
        qcm("Un site change de couleur dans un essai séparé, pendant que l'équipe corrige des fautes dans la version en service. Quel outil de Git permet cela ?", ["Une branche", "Un conflit", "Un message de commit"], "Une branche est une ligne de travail séparée. Elle peut ensuite être fusionnée ou abandonnée."),
        qcm("Un fichier a été modifié trois fois depuis le dernier commit, sans nouvel enregistrement. Combien de versions Git a-t-il gardées de ces trois changements ?", ["Aucune", "Trois", "Une par minute"], "Git n'enregistre pas tout seul. Une version existe quand une personne crée un commit."),
      ],
      sources: [["L'histoire de Git, dans le livre Pro Git (en anglais)", "https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git"], ["Le livre Pro Git, en français", "https://git-scm.com/book/fr/v2"]],
    },
    {
      id: "projet", titre: "Le projet",
      cadre: "Un projet commence souvent par une grande idée, avec beaucoup d'écrans et de fonctions. Tout construire avant de montrer un résultat prend des mois, sans garantie que le résultat serve. Les équipes procèdent plutôt par petites versions, essayées par de vraies personnes.",
      notions: [
        ["Besoin", "", "Un problème vécu par une personne, dans une situation précise."],
        ["MVP", "« minimum viable product », produit minimum viable", "La plus petite version qui permet d'apprendre."],
        ["Itération", "", "Un tour de travail : construire, essayer, corriger."],
      ],
      question: "Par où commencer quand l'idée est grande ?",
      recit: [
        { titre: "Le projet part d'un problème précis" },
        "Une grande idée donne envie de tout construire avant de montrer un résultat. Le risque est de découvrir, après des mois, que le problème était ailleurs. Il vaut mieux commencer par le problème, puis essayer une petite réponse.",
        "Une association imaginaire qui distribue des repas a reçu douze pains et aucun fruit samedi dernier. Elle demande une application avec une messagerie et une carte. Personne n'a encore vérifié que ces outils auraient évité le problème.",
        { titre: "Quelques questions font apparaître le besoin" },
        "Un **besoin** réunit une personne, une situation et un problème. Pour le trouver, il faut demander ce qui se passe aujourd'hui, avant de parler d'écrans ou de boutons.",
        {
          exemple: {
            moule: "pas", titre: "De la demande au besoin",
            etapes: [
              { dit: "**La demande.** « Il nous faut une application, avec une messagerie et une carte. »" },
              { dit: "**La situation actuelle.** « Les bénévoles apportent ce qu'ils veulent. Samedi, il y avait douze pains et aucun fruit. »" },
              { dit: "**Ce qui aurait évité le problème.** « Savoir avant le samedi qui apporte quoi. »" },
              { dit: "**Le besoin.** Avant de faire ses courses, chaque bénévole veut voir ce que les autres ont prévu." },
            ],
          },
        },
        "La dernière phrase ne parle ni de messagerie ni de carte. Une application complète aurait pu être livrée sans régler le problème des douze pains.",
        { pratique: { titre: "Reconnaître un besoin", ...qcm("Quelle phrase décrit un besoin ?", ["Des parents oublient les dates de cantine", "Il faut une application avec des notifications", "Le site doit utiliser une IA"], "Les deux autres imposent déjà une solution, sans dire à quel problème elle répond.") } },
        { titre: "La première version rend un seul service" },
        "Le besoin sert à trier les idées. La plus petite version qui permet d'apprendre auprès de vraies personnes s'appelle un **MVP**, pour « produit minimum viable ». L'équipe se donne une semaine.",
        { exemple: { moule: "figure", titre: "Deux idées maintenant, trois plus tard", vue: semaineDeTravail() } },
        "Une liste partagée et un rappel le vendredi répondent au besoin. Le MVP n'est pas une version bâclée. Il fait peu de choses, mais ces choses fonctionnent. Les trois autres idées attendent, car leur utilité reste une supposition.",
        { cas: { titre: "Les débuts de Tetris", texte: "À Moscou, au milieu des années 1980, Alexeï Pajitnov dispose d'un ordinateur sans affichage graphique. Il dessine ses blocs avec des crochets et des espaces.\n\nLes pièces tombent et s'emboîtent, donc le jeu peut déjà être essayé, sans aucun décor." } },
        { titre: "Chaque essai prépare le suivant" },
        "Le premier samedi, les fruits sont là. Plusieurs bénévoles n'ont pourtant pas vu le rappel, envoyé par e-mail. La version suivante l'enverra par SMS. Personne n'a réclamé la messagerie, donc l'équipe garde ce temps pour autre chose.",
        { exemple: { moule: "figure", titre: "Le tour de la semaine", vue: cycleDeProjet() } },
        "Chaque tour part de ce que le précédent a montré. Une mauvaise direction coûte alors une semaine de travail, au lieu de plusieurs mois.",
        { pratique: { titre: "Quoi montrer d'abord ?", ...qcm("Une équipe a trois mois pour créer un site de covoiturage. Que montrer au bout de deux semaines ?", ["Un trajet à proposer et à réserver", "Toutes les pages, sans bouton actif", "Rien, pour garder la surprise"], "Un seul trajet complet permet déjà de voir comment les personnes s'en servent.") } },
      ],
      retenir: "Un projet part d'un **besoin**, c'est-à-dire un problème vécu par une personne dans une situation précise. « Il nous faut une application » est déjà une solution. « Les bénévoles ne savent pas qui apporte quoi » décrit un problème.\n\nL'équipe construit ensuite la plus petite version qui permet d'apprendre, appelée **MVP**. Elle fait peu de choses, mais elle fonctionne. Les autres idées attendent.\n\nDes personnes concernées l'essaient tôt. Leur usage montre ce qui manque et ce qui ne sert pas. Une mauvaise direction coûte alors une semaine de travail, au lieu de plusieurs mois.",
      quiz: [
        qcm("Un ami demande « une application pour ma cave à vin ». Quelle première question aide le plus ?", ["Quel problème rencontre-t-il ?", "Quel langage préfère-t-il ?", "Quelle couleur veut-il pour l'icône ?"], "La réponse révélera le besoin, comme éviter un doublon ou savoir quelle bouteille ouvrir."),
        qcm("Une équipe a dix idées et une semaine. Par laquelle commencer ?", ["Celle qui règle le problème principal", "La plus impressionnante en démonstration", "La plus rapide à programmer"], "Les autres idées attendent les premiers retours."),
        qcm("Une fonction ajoutée la semaine dernière n'est utilisée par personne. Que faire d'abord ?", ["Comprendre pourquoi", "Ajouter trois autres fonctions", "Agrandir son bouton"], "Elle est peut-être difficile à trouver, ou répond à un besoin qui n'existe pas."),
        qcm("Un site de réservation est livré avec dix pages, mais aucune réservation ne marche. Est-ce un MVP ?", ["Non, il ne rend pas son service", "Oui, il contient peu de fonctions", "Oui, il a été construit rapidement"], "Un MVP est petit, mais il fonctionne et permet d'observer un usage réel."),
        qcm("Pourquoi faire essayer tôt une version incomplète ?", ["Pour corriger la direction à temps", "Pour éviter d'écrire des tests", "Pour vendre toutes les fonctions prévues"], "Changer d'avis coûte moins cher après une semaine qu'après un an."),
      ],
      rappels: [
        qcm("Une école demande « un robot pour l'accueil ». Quelle phrase décrirait plutôt le besoin ?", ["Des visiteurs se perdent", "Le robot doit parler deux langues", "Le robot doit être livré en juin"], "Un besoin décrit une personne, une situation et un problème. Un panneau pourrait peut-être y répondre."),
        qcm("Deux équipes ont la même idée. L'une construit tout pendant un an, l'autre fait essayer une petite version après deux semaines. Quel est l'avantage de la seconde ?", ["Elle découvre plus tôt ses erreurs", "Elle n'aura plus rien à construire", "Elle évite de parler aux personnes concernées"], "Les essais montrent ce qui manque et ce qui ne sert pas, avant d'avoir trop investi."),
      ],
      sources: [["Tetris, la création du jeu (en anglais)", "https://en.wikipedia.org/wiki/Tetris"], ["Produit minimum viable", "https://fr.wikipedia.org/wiki/Produit_minimum_viable"]],
    },
    {
      id: "securite", titre: "La sécurité",
      cadre: "Un compte ou un ordinateur peut être attaqué sans que personne ne vise son propriétaire. Des programmes essaient les mêmes points faibles sur des millions de machines. La protection repose donc surtout sur quelques habitudes, et sur des outils qui aident à les garder.",
      notions: [
        ["Rançongiciel", "« ransomware »", "Un logiciel qui bloque des fichiers contre de l'argent."],
        ["Gestionnaire de mots de passe", "", "Il crée et retient un mot de passe différent par site."],
        ["Double authentification", "2FA, « two-factor authentication »", "Une seconde preuve d'identité, comme un code."],
        ["Hameçonnage", "« phishing »", "Un message qui imite un service de confiance."],
        ["Chiffrement", "", "Il rend des données illisibles sans une clé secrète."],
      ],
      question: "Comment protéger ses comptes et ses données sans être expert ?",
      recit: [
        { titre: "Quelques habitudes arrêtent les attaques courantes" },
        "Beaucoup de personnes pensent que leurs comptes n'intéressent personne. La plupart des attaques ne choisissent pourtant pas leur victime. Elles essaient le même point faible sur des millions de machines et profitent de celles qui cèdent.",
        "Quatre habitudes réduisent fortement le risque : installer les mises à jour, garder une copie des fichiers, utiliser des mots de passe différents et se méfier des messages pressants.",
        { titre: "Les mises à jour ferment des portes connues" },
        "Un logiciel qui bloque des fichiers contre de l'argent s'appelle un **rançongiciel**. Il peut passer d'une machine à l'autre grâce à une faille, c'est-à-dire une erreur qui permet une attaque. Une mise à jour corrige cette erreur.",
        "Une correction publiée renseigne aussi les attaquants sur l'endroit où chercher. Attendre plusieurs semaines pour l'installer augmente donc le risque.",
        { cas: { titre: "Les hôpitaux et WannaCry", texte: "Le 12 mai 2017, des hôpitaux anglais ne peuvent plus ouvrir leurs dossiers. Le rançongiciel WannaCry touche plus de 300 000 ordinateurs dans le monde. Il profite d'une faille de Windows que Microsoft avait corrigée le 14 mars.\n\nLes ordinateurs mis à jour résistaient à cette attaque. Les hôpitaux n'avaient pas été choisis pour leurs secrets." } },
        "Une copie des fichiers permet de les retrouver malgré tout. Elle doit être débranchée de l'ordinateur, sur un disque rangé ailleurs par exemple. Une copie qui reste connectée peut être bloquée avec le reste.",
        { titre: "Un mot de passe doit être long et unique" },
        "Une autre attaque essaie des combinaisons, très vite. Chaque caractère ajouté multiplie le travail, donc la longueur protège mieux qu'un signe compliqué au milieu d'un mot court.",
        {
          exemple: {
            moule: "table", titre: "Le temps pour tout essayer",
            tete: ["Longueur", "Durée maximale"],
            lignes: [["8 lettres", "**21 secondes**"], ["12 lettres", "**110 jours**"], ["16 lettres", "**138 000 ans**"]],
            dit: "Calcul pour dix milliards d'essais par seconde, sur des minuscules tirées au hasard.",
          },
        },
        "Ce calcul vaut pour des lettres tirées au hasard. « azertyuiop » ou un prénom suivi d'une date seront essayés parmi les premiers. Un mot de passe doit aussi être différent sur chaque site.",
        { exemple: { moule: "figure", titre: "Le même mot de passe partout", vue: comptesEnChaine() } },
        "La messagerie est la plus précieuse, car elle reçoit les liens « mot de passe oublié ». Un **gestionnaire de mots de passe** en crée un différent pour chaque site et les retient. La **double authentification** demande une seconde preuve, comme un code affiché sur le téléphone.",
        { titre: "Un message pressant peut être un piège" },
        "L'**hameçonnage** imite un service de confiance pour obtenir un code ou un numéro de carte. Il contourne ainsi les meilleurs mots de passe. Ce message réunit trois signes fréquents.",
        {
          exemple: {
            moule: "figure", titre: "Un colis en attente",
            vue: `<div class="document"><p>De : service@colis-info.example <b>①</b></p><p>Bonjour,</p><p>Votre colis est en attente dans notre entrepôt. Sans réponse sous 2 heures, il sera détruit. <b>②</b></p><p>Frais à régler : 1,99 €. Saisir la carte bancaire ici. <b>③</b></p></div>`,
            etapes: ["**L'adresse** n'est pas celle d'un transporteur connu.", "**L'urgence** pousse à agir avant de réfléchir.", "**La petite somme** paraît sans risque. L'objectif est le numéro de la carte."],
          },
        },
        "Certains pièges ne contiennent aucun de ces signes. Il vaut mieux ne pas utiliser le lien reçu et ouvrir soi-même le site ou l'application du transporteur.",
        { pratique: { titre: "L'appel de la banque", ...qcm("Une personne se dit conseillère bancaire et demande le code reçu par SMS. Que faire ?", ["Raccrocher et rappeler le numéro habituel", "Donner le code, car il change à chaque fois", "Donner la moitié du code"], "Ce code est une preuve d'identité. Le transmettre peut ouvrir le compte à cette personne.") } },
        { titre: "Le chiffrement protège un appareil volé" },
        "Le **chiffrement** rend des données illisibles sans une information secrète, la clé. Jules César décalait par exemple chaque lettre de trois places dans l'alphabet, donc A devenait D.",
        {
          exemple: {
            moule: "curseurs", titre: "Un message chiffré par César",
            etat: { n: 0 },
            reglages: [{ nom: "Lettres en arrière", cle: "n", min: 0, max: 25 }],
            vue: ({ n }) => grand(cesar(cesar("RENDEZ VOUS A MIDI", 3), 26 - n)),
          },
        },
        "Le message apparaît quand chaque lettre recule de trois places. Il n'existe que 25 décalages utiles, qui s'essaient en quelques minutes. Les clés actuelles ont tant de valeurs possibles que les essayer toutes est hors de portée des ordinateurs connus.",
        "Les téléphones récents chiffrent en général leur contenu. Leur code de déverrouillage protège la clé, donc un code comme 0000 affaiblit la protection.",
        { pratique: { titre: "Le téléphone oublié", ...qcm("Un téléphone verrouillé et chiffré est volé. Que protège le chiffrement ?", ["Le contenu, tant que le code reste inconnu", "Le téléphone, qui devient impossible à revendre", "La batterie contre l'usure"], "Le voleur a l'appareil, mais les données restent illisibles sans la clé.") } },
      ],
      retenir: "La plupart des attaques cherchent les mêmes points faibles sur des millions de machines. Installer vite les mises à jour en ferme une partie. Garder une copie débranchée des fichiers permet de les retrouver après une panne ou une attaque.\n\nChaque compte a besoin d'un mot de passe long, tiré au hasard et différent des autres. Un **gestionnaire de mots de passe** les retient. La **double authentification** ajoute une preuve, comme un code sur le téléphone.\n\nUn message qui presse d'agir peut être un **hameçonnage**. Il vaut mieux ouvrir soi-même le site officiel. Enfin, le **chiffrement** rend le contenu d'un téléphone volé illisible sans son code.",
      quiz: [
        qcm("Une personne utilise le même mot de passe, très compliqué, sur vingt sites. L'un d'eux est piraté. Que risque-t-elle ?", ["L'accès à ses dix-neuf autres comptes", "Rien, le mot de passe est compliqué", "Seulement le compte du site piraté"], "Les voleurs essaient les mêmes identifiants ailleurs. Un mot de passe différent par site limite le vol."),
        qcm("Une mise à jour de sécurité est publiée ce matin. Pourquoi l'installer vite ?", ["Elle révèle aussi l'erreur aux attaquants", "Elle disparaît au bout de quelques jours", "Elle efface les anciens fichiers"], "Une fois la correction publiée, l'endroit à attaquer sur les machines en retard devient plus visible."),
        qcm("Un disque de sauvegarde reste branché en permanence. Quel est le risque avec un rançongiciel ?", ["La copie peut être bloquée", "Le disque se vide de lui-même", "Le logiciel ne démarre plus"], "Le rançongiciel peut atteindre ce que l'ordinateur atteint. Une copie débranchée reste intacte."),
        qcm("Un mot de passe est volé, mais le compte demande aussi un code sur le téléphone. Que se passe-t-il en général ?", ["Le voleur reste bloqué", "Le voleur entre quand même", "Le mot de passe change tout seul"], "Il lui manque la seconde preuve. Il faut tout de même changer le mot de passe volé."),
        qcm("Quel mot de passe résiste le mieux à des essais automatiques ?", ["Seize lettres tirées au hasard", "Un prénom, une année et un point", "Huit lettres, dont une majuscule"], "La longueur et le hasard multiplient les essais nécessaires. Les prénoms et les dates sont essayés tôt."),
        qcm("Un message annonce « compte supprimé dans 1 heure » et propose un lien. Quelle réaction est la plus sûre ?", ["Ouvrir soi-même le site habituel", "Cliquer vite, avant la suppression", "Répondre pour demander une preuve"], "L'urgence empêche de vérifier. Le site ouvert directement dira si l'alerte est réelle."),
      ],
      rappels: [
        qcm("Un commerçant perd tous ses fichiers à cause d'un virus. Quelle habitude lui aurait permis de les retrouver ?", ["Une copie sur un disque débranché", "Un mot de passe plus long et plus secret", "Un nom de fichier secret"], "Une copie qui n'est pas reliée à l'ordinateur échappe au virus."),
        qcm("Un code de cadenas à 4 chiffres passe à 6 chiffres. Par combien le nombre de combinaisons est-il multiplié ?", ["Par 100", "Par 2", "Par 1,5"], "Chaque chiffre ajouté multiplie les possibilités par 10. C'est pourquoi la longueur protège bien un mot de passe."),
      ],
      sources: [["L'enquête britannique sur WannaCry (en anglais)", "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"], ["Les mots de passe, par Cybermalveillance.gouv.fr", "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/mots-de-passe"], ["Les mots de passe, par la CNIL", "https://www.cnil.fr/fr/mots-de-passe-une-nouvelle-recommandation-pour-maitriser-sa-securite"], ["Chiffrement par décalage", "https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage"]],
    },
    {
      id: "environnement", titre: "Les bibliothèques et les conteneurs",
      cadre: "Un logiciel est rarement écrit en entier par une seule équipe. Il s'appuie sur du code partagé par d'autres, et sur les outils installés sur la machine. Si l'un de ces éléments change ou manque, le projet peut cesser de fonctionner. Il faut donc noter ce dont il dépend.",
      notions: [
        ["Dépendance", "", "Du code écrit par d'autres, dont un projet a besoin."],
        ["Gestionnaire de paquets", "comme pip ou npm", "L'outil qui télécharge les dépendances."],
        ["Environnement virtuel", "venv, « virtual environment »", "Un dossier réservé aux bibliothèques d'un projet Python."],
        ["Conteneur", "", "Un programme lancé avec ses propres fichiers et outils."],
        ["Docker", "", "L'outil qui a rendu les conteneurs courants."],
      ],
      question: "Comment utiliser le code des autres sans que le projet cesse un jour de s'installer ?",
      recit: [
        { titre: "Un projet décrit tout ce qu'il utilise" },
        "La plupart des logiciels s'appuient sur des bibliothèques écrites par d'autres. Tout ce qu'un projet utilise ainsi s'appelle ses **dépendances**. Comme dans une tour de blocs en bois, une petite pièce du bas peut porter tout le reste. Éviter toute dépendance obligerait à tout réécrire.",
        "Le projet peut en revanche noter précisément ce qu'il utilise, le garder à part des autres projets et, si nécessaire, l'emporter avec lui.",
        { titre: "Une bibliothèque peut en installer d'autres" },
        "Un site de recettes imaginaire veut créer des fiches en PDF. Une bibliothèque sait déjà le faire. Un **gestionnaire de paquets**, comme `pip` pour Python ou `npm` pour JavaScript, la télécharge avec ce dont elle a besoin.",
        { exemple: { moule: "figure", titre: "Une demande, quatre installations", vue: arbreDeDependances(), dit: "Les noms sont inventés pour l'exemple." } },
        "Une seule bibliothèque a été demandée, et quatre sont installées. Leur code s'exécute avec celui du site. Avant d'ajouter une dépendance, il est donc utile de regarder qui l'entretient et de quand date sa dernière version.",
        { cas: { titre: "Onze lignes de code disparaissent", texte: "Le 22 mars 2016, l'auteur de left-pad retire ce petit programme du site où il était partagé. Il ne contient que onze lignes, qui ajoutent des caractères au début d'un texte.\n\nDes milliers de projets ne s'installent plus. Ils utilisaient un outil, qui en utilisait un autre, qui avait besoin de left-pad. Environ deux heures plus tard, il est remis en ligne." } },
        { titre: "Une liste fixe les versions" },
        "Une bibliothèque change avec le temps. La version de l'an prochain peut se comporter autrement. Le projet garde donc une liste dans un fichier livré avec le code. En Python, il s'appelle souvent `requirements.txt`.",
        {
          exemple: {
            moule: "cas", titre: "Deux façons d'écrire la liste",
            cas: [
              { nom: "Sans version", vue: codeVue("fiches-pdf\nimages"), dit: "L'installation prend en général la version la plus récente. Deux personnes peuvent obtenir deux résultats différents." },
              { nom: "Avec la version", vue: codeVue("fiches-pdf==2.4.1\nimages==5.0.3"), dit: "Ces deux bibliothèques auront la même version aujourd'hui et dans six mois." },
            ],
          },
        },
        "Pour être complète, la liste doit aussi contenir les dépendances des dépendances. Des outils savent la produire. Elle fixe les versions, mais elle n'empêche pas une bibliothèque de disparaître, comme left-pad.",
        { titre: "Chaque projet garde ses propres outils" },
        "Un ancien projet a besoin de la version 1 d'une bibliothèque, et un nouveau de la version 2. Installées au même endroit, l'une remplacerait l'autre. Un **environnement virtuel** est un dossier réservé aux bibliothèques d'un seul projet Python.",
        { exemple: { moule: "figure", titre: "Préparer un projet Python", vue: codeVue("$ python3 -m venv .venv\n$ source .venv/bin/activate\n(.venv) $ pip install \\\n    -r requirements.txt"), etapes: ["Créer le dossier `.venv`, réservé à ce projet.", "L'activer. Le nom entre parenthèses rappelle qu'il est en service.", "Installer tout ce que contient la liste. Le signe `\\` prolonge la commande à la ligne suivante."] } },
        { pratique: { titre: "La nouvelle collègue", q: "Une collègue reprend le projet sur son ordinateur. Dans quel ordre procède-t-elle ?", ordre: ["Elle copie le projet avec sa liste", "Elle crée un environnement virtuel", "Elle y installe les bibliothèques de la liste", "Elle lance les tests"], pourquoi: "Les tests viennent en dernier : ils montrent que tout est bien en place." } },
        { titre: "Un conteneur emporte aussi le système" },
        "La liste ne dit rien de Python lui-même, ni des outils installés autour. Un **conteneur** fait tourner le programme avec ses propres fichiers, ses bibliothèques et ses outils. Docker, publié en 2013, a rendu cette méthode courante.",
        {
          exemple: {
            moule: "figure", titre: "Une recette, une image, des conteneurs", vue: codeVue("FROM python:3.13\nCOPY . /site\nWORKDIR /site\nRUN pip install \\\n    -r requirements.txt\nCMD python site.py") + recetteImageConteneur(),
            etapes: [
              "La recette, un fichier nommé `Dockerfile`, part d'un système où Python 3.13 est installé, y copie le projet, puis installe la liste.",
              "Elle produit une image, un paquet complet qui ne change plus.",
              "L'image se lance. Le programme en marche est le conteneur, et une même image peut en lancer plusieurs.",
            ],
          },
        },
        "L'image garde aussi une copie des bibliothèques. Une fois construite, elle ne dépend plus du site qui les partageait. Un conteneur reste plus léger qu'un ordinateur virtuel complet, car il utilise le noyau du système déjà en marche.",
        { pratique: { titre: "Image ou conteneur ?", ...qcm("Une affluence soudaine oblige à faire tourner le site en trois exemplaires. Que faut-il ?", ["Lancer trois conteneurs de la même image", "Écrire trois recettes", "Modifier l'image pendant qu'elle tourne"], "L'image ne change pas. Elle peut servir à lancer plusieurs conteneurs.") } },
      ],
      retenir: "Un logiciel utilise souvent du code écrit par d'autres. Ce sont ses **dépendances**. Si l'une d'elles change ou disparaît, le projet peut cesser de s'installer.\n\nLe projet garde donc une liste de ses bibliothèques, avec leur version exacte. En Python, un **environnement virtuel** les installe dans un dossier réservé à ce projet, pour ne pas les mélanger avec celles d'un autre.\n\nUn **conteneur** fait tourner le programme avec les fichiers et les outils dont il a besoin. Il est lancé à partir d'une image, un paquet qui ne change plus. Le programme se comporte ainsi de façon très semblable d'un ordinateur à l'autre.",
      quiz: [
        qcm("Un site n'a demandé qu'une bibliothèque, mais une autre, inconnue, provoque une panne. Comment est-ce possible ?", ["La première dépendait de la seconde", "Le site a été copié par erreur", "Python installe toujours deux bibliothèques"], "Une dépendance peut avoir ses propres dépendances, installées avec elle."),
        qcm("Une application marche chez Paul et pas chez Inès, qui l'a installée un an plus tard. Que vérifier d'abord ?", ["Les versions des bibliothèques", "La taille et la marque des écrans", "Le nom du dossier"], "Sans version notée, chaque installation prend en général la plus récente."),
        qcm("Deux projets Python exigent deux versions différentes de la même bibliothèque. Que faut-il créer ?", ["Un environnement virtuel par projet", "Un seul dossier commun aux deux projets", "Une troisième version"], "Chaque projet garde ses bibliothèques à part."),
        qcm("Une image Docker est lancée quatre fois. Combien de conteneurs tournent ?", ["Quatre", "Un seul", "Aucun"], "L'image est le paquet. Chaque lancement crée un conteneur."),
        qcm("Pourquoi ne pas placer un mot de passe dans une image Docker partagée ?", ["Chacun pourrait le lire", "L'image deviendrait trop lourde", "Docker n'accepte que des nombres"], "Une image contient des fichiers. Un secret doit être donné au lancement, par un autre moyen."),
      ],
      rappels: [
        qcm("Une recette de gâteau précise « farine » sans dire laquelle, et le résultat change d'un cuisinier à l'autre. Quelle pratique d'un projet évite cela ?", ["Noter les versions exactes", "Ajouter des bibliothèques", "Changer de langage"], "Une liste avec les versions permet à deux personnes d'installer les mêmes outils."),
        qcm("Un collègue lance un site sans installer Python sur son ordinateur. Comment est-ce possible ?", ["Le site tourne dans un conteneur", "Le site n'a pas besoin de code", "Python se trouve dans chaque écran"], "Le conteneur apporte ses propres outils, y compris Python."),
      ],
      sources: [["L'incident left-pad (en anglais)", "https://en.wikipedia.org/wiki/Npm_left-pad_incident"], ["Les environnements virtuels, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/venv.html"], ["Une image, expliquée par Docker (en anglais)", "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"]],
    },
    {
      id: "en-ligne", titre: "La mise en ligne",
      cadre: "Une application écrite sur un ordinateur portable ne fonctionne que pour son auteur. Pour que d'autres l'utilisent, elle doit tourner sur une machine toujours allumée, reliée à Internet et préparée pour elle. Il faut ensuite pouvoir la modifier sans interrompre le service.",
      notions: [
        ["Hébergeur", "", "L'entreprise qui garde des machines allumées et reliées à Internet."],
        ["Cloud", "« nuage »", "Des machines louées à la demande."],
        ["Intégration continue", "CI, « continuous integration »", "Les tests lancés à chaque changement."],
        ["Déploiement", "", "La mise en service d'une nouvelle version."],
        ["Conteneur", "", "Un programme lancé avec ses propres fichiers et outils."],
      ],
      question: "Comment rendre une application disponible pour tout le monde, à toute heure ?",
      recit: [
        { titre: "L'application doit quitter l'ordinateur personnel" },
        "**Surfer** sur le web, c'est passer d'un site à un autre, au fil des liens. Pour que des inconnus arrivent ainsi sur un site, il faut une machine allumée en permanence et accessible par Internet, avec les bons outils installés. Il faut aussi pouvoir publier une nouvelle version sans couper le site trop longtemps.",
        "Acheter un nom comme `exemple.fr` ne met rien en ligne. Le nom sert à trouver la machine, grâce au DNS. Il se loue séparément.",
        { titre: "Un hébergeur garde les machines allumées" },
        "**Héberger** un site consiste à le faire fonctionner sur des machines reliées à Internet en permanence. Avec le **cloud**, un fournisseur loue ces machines à la demande. Il est possible d'en ajouter quand les visiteurs sont nombreux.",
        { cas: { titre: "« Chez moi, ça marche »", texte: "« Ton blog ne marche pas. — Chez moi, si. » L'autrice d'un blog imaginaire a envoyé son adresse à un ami, qui voit seulement une page d'erreur. Sur son propre écran, l'article s'affiche parfaitement.\n\nLe blog fonctionne sur son ordinateur portable et nulle part ailleurs. Il s'arrête quand elle referme l'écran." } },
        {
          exemple: {
            moule: "cas", titre: "Le même blog, à deux endroits",
            cas: [
              { nom: "Sur l'ordinateur portable", vue: lieuDuBlog(false), dit: "La machine est en veille, donc le blog est injoignable." },
              { nom: "Chez un hébergeur", vue: lieuDuBlog(true), dit: "Les machines restent allumées. Si le blog tourne sur plusieurs d'entre elles, l'une peut remplacer l'autre." },
            ],
          },
        },
        "Aucun hébergeur ne supprime toutes les pannes. Il réduit leur nombre et leur durée, avec plusieurs machines et des personnes chargées de les surveiller.",
        { pratique: { titre: "Le nuage", ...qcm("Des photos sont « dans le cloud ». Où se trouvent-elles ?", ["Sur les machines d'un fournisseur", "Dans l'air, entre les antennes", "Uniquement dans le téléphone"], "Le cloud désigne des ordinateurs bien réels, installés dans des centres de données.") } },
        { titre: "Les mêmes outils doivent être présents" },
        "Une fois copié chez l'hébergeur, le blog refuse de démarrer. Le code est identique, mais ce qui l'entoure a changé.",
        { exemple: { moule: "table", titre: "Le portable et l'hébergeur", tete: ["", "Portable", "Hébergeur"], lignes: [["Code du blog", "identique", "identique"], ["Version de Python", "3.13", "**3.9**"], ["Bibliothèque d'images", "installée", "**absente**"]] } },
        "Voilà pourquoi un programme peut marcher « chez moi » et nulle part ailleurs. L'autrice livre donc la liste des bibliothèques avec leurs versions. Elle peut aussi utiliser un **conteneur**, qui fait tourner le programme avec ses propres outils.",
        { titre: "Des tests précèdent chaque publication" },
        "Le blog est en ligne, et il faut maintenant le modifier sans le casser. L'**intégration continue** lance les tests à chaque changement. Publier la nouvelle version s'appelle le **déploiement**.",
        {
          exemple: {
            moule: "cas", titre: "Deux changements, un seul parcours",
            cas: [
              { nom: "Un changement correct", vue: parcours(true), dit: "La nouvelle version remplace l'ancienne." },
              { nom: "Un changement qui casse le blog", vue: parcours(false), dit: "Le parcours s'arrête. L'ancienne version reste en ligne, et les visiteurs ne remarquent rien." },
            ],
          },
        },
        "Des tests réussis ne garantissent pas tout. Un pic d'affluence ou une donnée inattendue peuvent encore causer une panne. Le blog écrit donc ce qu'il fait dans un journal daté, et un contrôle automatique lui demande souvent s'il répond.",
        "L'autrice garde aussi la version précédente. Si la nouvelle pose un problème, elle peut y revenir en quelques minutes, puis chercher la cause.",
        { pratique: { titre: "La panne du soir", ...qcm("Juste après une mise à jour, plus personne ne peut payer. Quel premier geste est raisonnable ?", ["Revenir à la version précédente", "Chercher la cause pendant deux jours", "Ajouter une nouvelle fonction"], "Rétablir le service passe en premier. La cause se cherche ensuite.") } },
      ],
      retenir: "Mettre une application en ligne consiste à la placer sur des machines allumées et reliées à Internet en permanence. C'est ce qui s'appelle l'**héberger**. Un fournisseur de **cloud** loue ces machines à la demande.\n\nCes machines ont besoin des mêmes outils, dans les bonnes versions, que l'ordinateur où l'application a été écrite. Sans eux, un programme qui marchait peut refuser de démarrer.\n\nAvant une mise à jour, des tests se lancent automatiquement. S'ils échouent, rien n'est publié. S'ils réussissent, la nouvelle version est mise en ligne et surveillée. La version précédente est gardée, pour pouvoir y revenir en cas de problème.",
      quiz: [
        qcm("Un site marche sur l'ordinateur de son autrice, mais pas chez l'hébergeur. Le code est identique. Que vérifier d'abord ?", ["Les versions des outils", "Le nombre de visiteurs", "Les couleurs de la page"], "La différence vient souvent de ce qui entoure le code, comme la version de Python."),
        qcm("Une personne achète un nom de domaine et rien d'autre. Son site est-il en ligne ?", ["Non, il reste à l'héberger", "Oui, le nom contient les pages", "Oui, mais seulement la nuit"], "Le nom sert à trouver une machine. Il faut encore que l'une d'elles fasse fonctionner le site."),
        qcm("Un test automatique échoue juste avant une publication. Que voient les visiteurs, si le parcours est bien réglé ?", ["L'ancienne version du site", "Une page d'erreur", "La nouvelle version, avec un avertissement"], "La publication s'arrête. La version déjà en ligne continue de fonctionner."),
        qcm("Tous les tests ont réussi. Pourquoi surveiller encore l'application ?", ["Certaines situations n'ont pas été prévues", "Les tests s'effacent après la publication", "Les visiteurs doivent relancer les tests"], "Une forte affluence ou la panne d'un service extérieur peut poser un problème que les tests n'ont pas essayé."),
        qcm("Un site de billets reçoit cent fois plus de visiteurs pendant une heure. Qu'apporte le cloud ?", ["Des machines en plus", "Des visiteurs plus patients", "Un code sans erreur"], "Le fournisseur loue des machines à la demande. Elles peuvent être rendues ensuite."),
      ],
      rappels: [
        qcm("Un élève montre son site à la classe depuis son ordinateur. Chez elle, le soir, une camarade ne peut plus l'ouvrir. Pourquoi ?", ["Cet ordinateur est éteint", "Le site est réservé aux écoles", "Son navigateur affiche mal les pages"], "Un hébergeur fait tourner un site sur des machines qui restent allumées."),
        qcm("Une mise à jour casse la page de paiement un samedi soir. Quel choix fait en amont limite les dégâts ?", ["Avoir gardé la version précédente", "Avoir choisi un nom de domaine court", "Avoir publié sans test"], "Revenir à la version qui marchait rétablit vite le service. La cause peut être cherchée après."),
      ],
      sources: [["L'intégration continue, par Martin Fowler (en anglais)", "https://martinfowler.com/articles/continuousIntegration.html"], ["Cloud computing", "https://fr.wikipedia.org/wiki/Cloud_computing"]],
    },
    {
      id: "equipe", titre: "Le travail en équipe",
      cadre: "Un développeur travaille souvent sur du code écrit par d'autres. Personne ne connaît tout un grand projet. Les équipes ont donc des habitudes communes pour décider d'un changement, le proposer et le vérifier avant qu'il rejoigne le logiciel.",
      notions: [
        ["Ticket", "« issue »", "Une demande écrite, qui dit ce qui est attendu."],
        ["Branche", "", "Une ligne de travail séparée, dans Git."],
        ["Pull request", "PR, « demande d'intégration »", "La page qui présente un changement et demande à l'ajouter."],
        ["Relecture", "« code review »", "La lecture d'un changement par une autre personne."],
      ],
      question: "Comment modifier un logiciel écrit par d'autres sans le casser ?",
      recit: [
        { titre: "Comprendre, changer peu et faire relire" },
        "Modifier un logiciel ne demande pas de tout connaître. Il faut comprendre la partie concernée, faire un petit changement et le montrer à une autre personne avant qu'il soit accepté.",
        "Un débutant pense parfois qu'une question montre un manque de niveau. Dans une équipe, elle évite souvent plusieurs heures d'erreur. Une bonne question dit aussi ce qui a déjà été essayé.",
        { cas: { titre: "Le premier jour de Sami", texte: "Sami rejoint l'équipe d'un site de recettes imaginaire. Le projet contient des centaines de fichiers écrits par des personnes qu'il connaît à peine. Il doit ajouter un bouton pour supprimer une recette.\n\nLe bouton lui-même demande peu de travail. Il faut surtout trouver où l'ajouter, sans rien casser au passage." } },
        { titre: "Une fonction proche sert de guide" },
        "Un grand projet contient souvent une fonction semblable à celle qu'il faut écrire. La lire donne un modèle à suivre.",
        {
          exemple: {
            moule: "pas", titre: "Les premières heures de Sami",
            etapes: [
              { dit: "Il lit le fichier `README`, qui présente en général le projet et la façon de le lancer." },
              { dit: "Il lance le site sur son ordinateur, puis les tests. Tous passent. Si l'un d'eux échoue plus tard, Sami regardera d'abord ses propres changements." },
              { dit: "Il cherche une fonction proche, « modifier une recette », et la suit du bouton jusqu'à la base de données." },
              { dit: "Il lit les tests de cette fonction. Ils décrivent, avec des exemples, ce que le code doit faire." },
            ],
          },
        },
        "La fonction « modifier une recette » ressemble à ce que Sami doit écrire. Elle lui montre où placer le bouton, comment parler au serveur et comment les tests sont rangés.",
        { titre: "Une demande écrite fixe l'objectif" },
        "Le travail part d'une demande écrite, appelée **ticket**. Elle dit ce qui est attendu, pour qui, et comment savoir que c'est terminé. « Ajouter une suppression » laisse beaucoup de questions ouvertes. « Une personne peut supprimer ses propres recettes, après une confirmation » se vérifie.",
        { pratique: { titre: "Un ticket utile", ...qcm("Quel ticket permet de commencer tout de suite ?", ["Le total est faux quand le même article est ajouté deux fois", "Le panier ne marche pas du tout, c'est très urgent", "Améliorer le panier"], "Il décrit la situation et le problème. Les deux autres obligent à poser des questions.") } },
        { titre: "La pull request montre le changement" },
        "Sami travaille sur une branche, en petits commits. Il ouvre ensuite une **pull request**, une page qui présente ses changements et demande à les ajouter à la version principale. Les tests s'y lancent, et une collègue, Inès, fait la **relecture**.",
        {
          exemple: {
            moule: "figure", titre: "Ce que la relecture remarque", vue: codeVue("+ def supprimer(recette, auteur):\n+     recette.effacer()") + `<p class="etiquette">Commentaire d'Inès</p>` + grandAvis("Et si la recette appartient à quelqu'un d'autre ?"),
          },
        },
        "Les tests passaient, car Sami n'avait pas prévu ce cas. Il ajoute la vérification, ainsi qu'un test qui essaie de supprimer la recette d'une autre personne. Inès approuve, puis le changement rejoint la version principale.",
        { exemple: { moule: "figure", titre: "Du ticket à la mise en ligne", vue: cheminDuChangement() } },
        "Une relecture porte sur le code, pas sur la personne qui l'a écrit. Elle pose des questions, explique ses raisons et signale aussi ce qui est réussi.",
        { titre: "Un petit changement se relit mieux" },
        "Un oubli se remarque plus vite dans vingt lignes que dans deux mille. Un grand changement se découpe donc en plusieurs pull requests, avec un seul but pour chacune.",
        "La relecture a une limite. Fin 2011, un ajout au logiciel OpenSSL a été relu, puis accepté avec une erreur. Annoncée en avril 2014 sous le nom de Heartbleed, elle permettait de lire une partie de la mémoire de nombreux serveurs. Une équipe combine donc la relecture, les tests et la surveillance.",
        { pratique: { titre: "Deux changements à la fois", ...qcm("En ajoutant un bouton, Sami trouve une faute dans une autre page. Que faire ?", ["La corriger dans une autre pull request", "La corriger dans la même, sans le dire", "L'ignorer, puisque ce n'est pas son code"], "Deux petites demandes se relisent mieux, et chacune peut être annulée sans l'autre.") } },
      ],
      retenir: "Pour modifier un logiciel écrit par d'autres, il faut comprendre la partie concernée. Lire sa présentation, le lancer et suivre une fonction proche donnent un bon point de départ. Les tests montrent ce que le code doit faire.\n\nLe travail part d'une demande écrite, le **ticket**. Le changement se fait sur une branche, puis il est présenté dans une **pull request**. Une autre personne relit les lignes modifiées avant de les accepter.\n\nUn petit changement se relit mieux qu'un grand. La **relecture** ne trouve pas toutes les erreurs. Elle s'ajoute aux tests et à la surveillance, sans les remplacer.",
      quiz: [
        qcm("Une nouvelle développeuse lance les tests avant de toucher au code. Pourquoi est-ce utile ?", ["Elle saura si une erreur existait déjà", "Elle rendra le programme plus rapide", "Elle effacera les anciennes erreurs"], "Si un test échoue ensuite, elle regardera d'abord ses propres changements."),
        qcm("Une pull request contient deux mille lignes et dix objectifs. Quel est le problème principal ?", ["Un oubli s'y voit mal", "Git refuse les longs changements", "Les tests ne peuvent plus se lancer"], "L'attention baisse devant un long changement. Mieux vaut le découper par objectif."),
        qcm("Quel ticket décrit le mieux ce qui est attendu ?", ["Un membre peut changer sa photo", "Revoir la page de profil en profondeur", "Le profil n'est pas terrible"], "Il dit qui agit et ce qui doit être possible. Une personne peut vérifier le résultat."),
        qcm("Tous les tests passent, mais Inès demande « Et si la recette appartient à quelqu'un d'autre ? ». Qu'apporte sa question ?", ["Un cas que les tests n'essayaient pas", "Une critique de la personne qui a écrit", "Une correction automatique du code"], "Les tests vérifient les cas prévus. Une relecture peut en trouver d'autres."),
        qcm("Que montre l'erreur Heartbleed, présente dans un code pourtant relu ?", ["Une relecture peut manquer une erreur", "Les relectures devraient être supprimées", "Les logiciels ouverts sont interdits"], "Plusieurs protections se complètent. Aucune ne trouve tout."),
        qcm("Où une personne qui découvre un projet cherche-t-elle d'abord la façon de le lancer ?", ["Dans son fichier `README`", "Dans son commit le plus ancien", "Dans sa base de données"], "Ce fichier présente en général le projet aux personnes qui arrivent."),
      ],
      rappels: [
        qcm("Une équipe reçoit la demande « rendre le site mieux ». Que manque-t-il surtout pour commencer ?", ["Un résultat vérifiable", "Un délai plus court", "Un second ordinateur"], "Un bon ticket dit ce qui est attendu, pour qui, et comment savoir que c'est terminé."),
        qcm("Un collègue corrige une faute et change aussi toutes les couleurs du site, dans la même demande de relecture. Que lui conseiller ?", ["Séparer les deux changements", "Ajouter un troisième changement", "Demander à être cru sur parole"], "Un changement avec un seul but se relit mieux et peut être annulé sans toucher à l'autre."),
      ],
      sources: [["Les pull requests, par GitHub", "https://docs.github.com/fr/pull-requests"], ["Heartbleed, par l'équipe qui l'a découvert (en anglais)", "https://heartbleed.com/"], ["L'histoire de Heartbleed et de sa relecture (en anglais)", "https://en.wikipedia.org/wiki/Heartbleed"]],
    },
  ],
});
