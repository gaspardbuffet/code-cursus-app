// Des cases de mémoire voisines : trois notes, puis une case qui ne leur appartient pas.
const casesVoisines = () => dessin(104, "Quatre cases voisines en mémoire : 12, 15 et 9 sont les notes. La quatrième contient 1 et sert à autre chose.",
  [12, 15, 9, 1].map((n, i) => [boite(4 + i * 90, 4, 82, 50, n, { classe: i === 3 ? "vif" : "plein" }), mot(41 + i * 90, 76, i < 3 ? `notes[${i}]` : "autre", "mono"), mot(41 + i * 90, 96, i < 3 ? "" : "valeur")]));

// La mémoire du capteur, mesure après mesure.
const placeRestante = (n, rendre) => { const pris = rendre ? 16 : n * 16; return tableau(["Mesures faites", "Octets pris", "Octets libres"], [[`**${n}**`, `${nombre(pris)}`, `**${nombre(1600 - pris)}**`]]); };

// Deux objets, dont un que plus rien ne désigne.
const objetPerdu = () => dessin(118, "Le nom m désigne maintenant la mesure 22. Plus aucun nom ne mène à la mesure 21.",
  boite(4, 36, 70, 46, "m"), fleche(78, 66, 176, 88, "r"), trace("M78 52L172 30", "tirets"), croix(126, 40),
  boite(180, 4, 176, 48, ["Mesure 21", "plus rien n'y mène"], { classe: "eteint" }), boite(180, 66, 176, 48, ["Mesure 22", "en service"], { classe: "vif" }));

// Python écrit, une bibliothèque en C calcule.
const partageDuTravail = () => dessin(94, "Le programme Python, court, demande un calcul à la bibliothèque, écrite en C. Elle lui rend le résultat.",
  boite(4, 14, 130, 66, ["Python", "dit quoi faire"]), fleche(138, 36, 222, 36), mot(180, 26, "demande"), fleche(222, 62, 138, 62, "r"), mot(180, 80, "résultat"), boite(226, 14, 130, 66, ["Code en C", "calcule"], { classe: "vif" }));

// Mille attentes l'une après l'autre, ou ensemble.
const deuxAttentes = () => dessin(188, "L'une après l'autre, les attentes s'ajoutent. Ensemble, elles se recouvrent.",
  mot(2, 16, "L'une après l'autre", "nom debut-ligne"), [0, 1, 2, 3].map((i) => boite(4 + i * 88, 26, 84, 40, `Site ${i + 1}`)),
  mot(2, 96, "Ensemble", "nom debut-ligne"), [0, 1, 2, 3].map((i) => boite(4, 104 + i * 20, 84, 24, "", { classe: "vif" })), mot(104, 150, "une seconde pour les quatre", "debut-ligne"));

// La recette en HTML, sous forme d'arbre.
const arbreRecette = () => dessin(196, "La page contient h1, p et ul. La liste ul contient deux éléments li.",
  boite(130, 4, 100, 36, "page"), trace("M180 40V56M56 72V56H304V72M180 56V72"), [["h1", 8], ["p", 132], ["ul", 256]].map(([n, x]) => boite(x, 72, 96, 36, n, { classe: "plein" })),
  trace("M304 108V126M204 142V126H308V142"), boite(156, 142, 96, 50, ["li", "Fraises"]), boite(260, 142, 96, 50, ["li", "Pâte"]));

// Un bouton de la boutique, dans la couleur qui l'emporte.
const boutonAchat = (fond) => `<div class="page" style="margin-top:.9rem"><span style="display:inline-block;background:${fond};color:#fff;padding:.5rem 1rem">Acheter</span></div>`;

// La même page sur un téléphone et sur un ordinateur.
const deuxEcrans = () => dessin(182, "Sur téléphone, trois cartes empilées. Sur ordinateur, les trois mêmes cartes côte à côte.",
  trace("M20 4h84v150h-84Z", "d"), [0, 1, 2].map((i) => boite(28, 14 + i * 46, 68, 38, i + 1, { classe: "plein" })), mot(62, 176, "Téléphone"),
  trace("M144 34h204v106h-204ZM132 154h228M144 140l-12 14M348 140l12 14", "d"), [0, 1, 2].map((i) => boite(154 + i * 63, 58, 57, 58, i + 1, { classe: "plein" })), mot(246, 176, "Ordinateur"));

partie({
  titre: "Les langages",
  intro: "Dix langages, et pour chacun le problème qu'il a voulu résoudre.",
  sujets: [
    {
      id: "c", titre: "C",
      cadre: "C est un langage du début des années 1970, encore très présent. Il a été conçu pour écrire un système d'exploitation, le programme qui distribue la mémoire à tous les autres. Il laisse donc régler presque tout à la main. Cette liberté rend les programmes rapides, et les oublis coûteux.",
      notions: [
        ["Adresse", "", "Le numéro d'une case de mémoire."],
        ["Pointeur", "", "Une variable qui contient une adresse."],
        ["malloc", "« memory allocation »", "La fonction qui réserve de la mémoire."],
        ["free", "« libérer »", "La fonction qui rend la mémoire réservée."],
        ["Fuite de mémoire", "", "De la mémoire réservée, inutile et jamais rendue."],
      ],
      question: "Pourquoi un langage laisse-t-il à la personne qui programme le soin de gérer la mémoire ?",
      recit: [
        { titre: "C montre la mémoire telle qu'elle est" },
        "Pour un programme, la mémoire vive est une longue suite de cases numérotées. Python cache ces numéros. C permet de les lire, de réserver des cases et de les rendre.",
        "Ce choix vient de son origine. Dennis Ritchie a conçu C chez Bell Labs au début des années 1970 pour écrire un système d'exploitation, Unix. Un tel programme distribue lui-même la mémoire aux autres. À l'été 1973, C permettait de réécrire le noyau d'Unix, c'est-à-dire sa partie centrale.",
        { titre: "Un pointeur contient une adresse" },
        "Le numéro d'une case est son adresse. Une variable qui contient une adresse s'appelle un **pointeur**. Le programme peut ainsi aller droit à une case, et la modifier.",
        {
          exemple: {
            moule: "pas", titre: "Modifier un âge par son adresse",
            etapes: [
              { dit: "Une variable ordinaire contient un nombre.", vue: codeVue("int age = 30;") },
              { dit: "`&age` veut dire « l'adresse de `age` ». L'étoile annonce que `ou` est un pointeur.", vue: codeVue("int *ou = &age;") },
              { dit: "`*ou` désigne la case qui se trouve à cette adresse. C'est celle de `age`, qui vaut maintenant 31.", vue: codeVue("*ou = 31;") },
            ],
          },
        },
        "Transmettre l'adresse d'une photo évite d'en copier les millions d'octets. Cette économie explique en partie la rapidité des programmes en C.",
        { pratique: { titre: "Suivre l'adresse", ...qcm("Que vaut `prix` à la fin ?", ["8", "5", "L'adresse de `prix`"], "`p` contient l'adresse de `prix`. Écrire dans `*p` modifie donc `prix`.", "int prix = 5;\nint *p = &prix;\n*p = 8;") } },
        { titre: "La mémoire réservée doit être rendue" },
        "En C, `malloc` réserve des octets et `free` les rend. Une place réservée, devenue inutile et jamais rendue, est une **fuite de mémoire**. Si elle se répète, la mémoire finit par manquer.",
        { cas: { titre: "Le capteur d'une serre", texte: "Dans une serre imaginaire, un petit capteur relève la température chaque minute. Il se bloque au bout d'une heure et quarante minutes. Une fois redémarré, il se bloque de nouveau après le même délai.\n\nSon programme, écrit en C, réserve 16 octets par mesure et n'appelle jamais `free`." } },
        {
          exemple: {
            moule: "curseurs", titre: "Les 1 600 octets du capteur",
            etat: { n: 60 },
            reglages: [{ nom: "Mesures faites", cle: "n", min: 1, max: 100 }],
            vue: ({ n }) => `<p class="etiquette">Sans free</p>` + placeRestante(n, false) + `<p class="etiquette">Avec free après chaque envoi</p>` + placeRestante(n, true),
          },
        },
        "À la centième mesure, il ne reste rien. Une mesure par minute donne bien une heure et quarante minutes.",
        { titre: "C ne vérifie pas les limites" },
        "Un débutant s'attend à un message d'erreur dès qu'un programme sort d'une liste. Python en affiche un. En C, le langage n'impose pas cette vérification.",
        {
          exemple: {
            moule: "figure", titre: "Une case de trop", vue: codeVue("int notes[3] = {12, 15, 9};\nint total = 0;\nfor (int i = 0; i <= 3; i++)\n  total = total + notes[i];") + casesVoisines(),
            dit: "La boucle lit les cases 0, 1, 2 et 3. Lors de notre essai, elle a trouvé 1 dans la case voisine. Le programme a affiché 37 au lieu de 36, sans aucun message.",
          },
        },
        "Le résultat d'une telle lecture n'est pas prévisible. Elle peut donner un nombre faux, arrêter le programme ou révéler une donnée secrète. Des outils d'essai la repèrent, à condition d'être utilisés.",
        "C reste pourtant très présent dans les noyaux de systèmes, les petits appareils et les bibliothèques de calcul. L'interpréteur Python le plus courant est lui-même écrit en C.",
        { pratique: { titre: "Trouver la case de trop", ...qcm("Une liste C contient 5 prix, et une boucle lit les indices 0 à 5. Que peut-il se passer ?", ["Un résultat faux, sans message", "Un sixième prix ajouté par C", "Un arrêt garanti avec une explication"], "Les indices valides vont de 0 à 4. C lit la case suivante sans vérifier qu'elle appartient à la liste.") } },
      ],
      retenir: "**C** est un langage conçu pour écrire un système d'exploitation, le programme qui distribue la mémoire aux autres. Il laisse donc gérer la mémoire à la main. Il sert encore dans les noyaux de systèmes, les petits appareils et les calculs rapides.\n\nUn **pointeur** est une variable qui contient l'adresse d'une case de mémoire. Il permet d'atteindre une donnée sans la copier. La mémoire réservée doit être rendue avec `free`, sinon elle manque peu à peu. Cette perte s'appelle une **fuite de mémoire**.\n\nC ne vérifie pas qu'un programme reste dans les limites d'une liste. Lire une case de trop peut donner un résultat faux sans aucun message. Plusieurs langages plus récents ont cherché à éviter ces erreurs.",
      quiz: [
        qcm("Une application en C prend chaque heure un peu plus de mémoire, sans jamais en rendre. Quel est le problème ?", ["Une fuite de mémoire", "Un virus dans le compilateur", "Un pointeur trop long"], "La place réservée n'est pas rendue avec `free`. Elle s'accumule jusqu'à manquer."),
        qcm("Un capteur a 800 octets libres et en perd 8 à chaque mesure. Après combien de mesures est-il bloqué ?", ["100", "80", "Il ne se bloque pas"], "800 divisé par 8 donne 100. Rendre les 8 octets après chaque mesure éviterait le blocage."),
        qcm("Que contient un pointeur ?", ["L'adresse d'une case de mémoire", "Une copie complète de la donnée", "Le nom d'une fonction à appeler"], "Il indique où se trouve la donnée. C'est pourquoi il peut servir à la modifier."),
        qcm("Un programme C affiche un total faux, sans aucun message. Quelle piste faut-il vérifier ?", ["Une lecture hors de la liste", "Une panne de l'écran", "Un manque de place sur le stockage"], "C n'impose pas de vérifier les limites. La boucle a pu lire une case voisine."),
        qcm("Pourquoi transmettre l'adresse d'une photo plutôt que la photo elle-même ?", ["Pour éviter de copier des millions d'octets", "Pour rendre la photo illisible", "Pour que C vérifie son contenu"], "Une adresse tient en quelques octets, quelle que soit la taille de la photo."),
      ],
      rappels: [
        qcm("Un programme réserve de la mémoire à chaque clic et ne la rend pas. Que va-t-il se passer s'il reste ouvert longtemps ?", ["La mémoire libre va diminuer", "Les clics vont s'effacer du stockage", "Le processeur va ajouter de la mémoire"], "C'est une fuite de mémoire. En C, la place réservée doit être rendue par le programme."),
        qcm("Une boucle lit la quatrième case d'une liste qui en a trois. Dans quel langage l'erreur risque-t-elle le plus de passer inaperçue ?", ["C", "Python", "Les deux de la même façon"], "Python arrête le programme avec une erreur. C n'impose pas de vérifier les limites de la liste."),
      ],
      sources: [["Le développement du langage C, par Dennis Ritchie (en anglais)", "https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html"], ["Fuite de mémoire", "https://fr.wikipedia.org/wiki/Fuite_de_m%C3%A9moire"]],
    },
    {
      id: "cpp", titre: "C++",
      cadre: "Un petit programme peut tenir dans une seule liste d'instructions. Un moteur de jeu ou un navigateur contient des millions de lignes, qu'il faut ranger. C++ ajoute à C de quoi organiser ce code, avec un but affiché : que ce rangement ne ralentisse pas le programme.",
      notions: [
        ["C++", "« C plus plus »", "Le langage C, enrichi de classes et d'autres outils."],
        ["Classe", "", "La description de ce qu'un objet contient et sait faire."],
        ["Compilateur", "", "Le programme qui traduit le code avant le lancement."],
        ["Destructeur", "", "Une fonction appelée toute seule quand un objet disparaît."],
      ],
      question: "Comment écrire un grand programme bien rangé sans le rendre plus lent ?",
      recit: [
        { titre: "C++ ajoute des classes à C" },
        "**C++** est parti de C, rapide et proche de la mémoire. Son auteur, Bjarne Stroustrup, lui a ajouté des classes, une idée venue du langage Simula. La première version s'appelait d'ailleurs « C with Classes », le C avec des classes. Le nom actuel date de 1983.",
        "Une classe décrit ce que des objets contiennent et ce qu'ils savent faire. En C++, cette organisation est surtout traitée par le compilateur. Le programme final n'a donc pas à la reconstruire pendant qu'il s'exécute.",
        { cas: { titre: "Un simulateur trop lent", texte: "Dans les années 1970, à Cambridge, Bjarne Stroustrup écrit un programme de recherche en Simula. Ce langage range le code en classes, et le programme reste clair en grandissant. Il est aussi beaucoup trop lent.\n\nStroustrup doit tout réécrire dans un langage proche de la machine, et l'expérience est pénible. En 1979, il commence un langage qui réunit les deux qualités." } },
        { titre: "Le rangement est payé avant le lancement" },
        "Un débutant peut penser qu'un code plus lisible est forcément plus lent. Voici un point sur une carte, écrit de deux façons.",
        {
          exemple: {
            moule: "cas", titre: "Déplacer un point vers la droite",
            cas: [
              { nom: "Sans classe", vue: codeVue("int x = 10;\nint y = 20;\nx = x + 5;"), dit: "Deux nombres séparés. Rien n'indique qu'ils vont ensemble." },
              { nom: "Avec une classe", vue: codeVue("class Point {\npublic:\n  int x, y;\n  void avancer(int d) {\n    x = x + d;\n  }\n};\n\nPoint p{10, 20};\np.avancer(5);"), dit: "Le point garde ses deux nombres et sait se déplacer. Un compilateur peut remplacer l'appel par la même addition." },
            ],
          },
        },
        "Cette idée guide tout le langage. Ce qu'un programme n'utilise pas ne doit rien lui coûter. Ce qu'il utilise ne doit pas être plus lent que le même travail écrit à la main. Le but n'est pas toujours atteint, mais il explique la place de C++ dans les moteurs de jeu et les navigateurs.",
        { pratique: { titre: "Qui fait le travail ?", ...qcm("Une classe rend le code plus clair, et le programme garde la même vitesse. Qui a fait le travail supplémentaire ?", ["Le compilateur, avant le lancement", "Le processeur, à chaque appel", "La personne qui utilise le programme"], "Le compilateur traduit la classe en instructions simples. Rien ne reste à organiser pendant l'exécution.") } },
        { titre: "Un objet peut ranger derrière lui" },
        "En C, un oubli de `free` crée une fuite de mémoire. C++ propose une réponse. Une classe peut contenir un **destructeur**, une fonction appelée toute seule quand l'objet disparaît.",
        {
          exemple: {
            moule: "figure", titre: "Un fichier qui se ferme seul", vue: codeVue("class Fichier {\npublic:\n  Fichier() {\n    cout << \"ouvert\\n\";\n  }\n  ~Fichier() {\n    cout << \"fermé\\n\";\n  }\n};") + `<p class="etiquette">Utilisation</p>` + codeVue("{\n  Fichier notes;\n  cout << \"écriture\\n\";\n}\ncout << \"suite\\n\";") + `<p class="etiquette">Résultat</p>` + codeVue("ouvert\nécriture\nfermé\nsuite"),
            dit: "Le nom précédé de `~` est le destructeur. L'accolade fermante termine la vie de `notes`, donc le fichier se ferme avant la suite.",
          },
        },
        "La même méthode rend la mémoire, ferme une connexion ou libère une imprimante. L'ordre de rangement est écrit une fois, dans la classe. Il s'applique ensuite partout où un objet est créé.",
        { titre: "Les dangers de C restent possibles" },
        "C++ accepte presque tout le code C, y compris les pointeurs et les lectures hors d'une liste. Il propose des outils plus sûrs, mais il n'oblige pas à les choisir. Il a aussi beaucoup grandi depuis 1979, et peu de personnes en utilisent toutes les possibilités.",
        { pratique: { titre: "Le bon moment", q: "Dans quel ordre ces événements se produisent-ils ?", ordre: ["L'objet est créé et réserve la mémoire", "Le programme utilise l'objet", "L'accolade fermante est atteinte", "Le destructeur rend la mémoire"], pourquoi: "Le destructeur s'exécute quand l'objet disparaît, à la fin du bloc où il a été créé." } },
      ],
      retenir: "**C++** est un langage qui ajoute des classes à C, tout en gardant une vitesse proche. Une classe décrit ce que des objets contiennent et ce qu'ils savent faire. Le compilateur traite cette organisation avant le lancement.\n\nUne classe peut avoir un **destructeur**, une fonction appelée toute seule quand un objet disparaît. Il rend par exemple la mémoire ou ferme un fichier. Un oubli devient ainsi moins probable.\n\nC++ sert dans les moteurs de jeu et les navigateurs, où chaque milliseconde compte. Il garde cependant les libertés de C, et donc une partie de ses dangers.",
      quiz: [
        qcm("Pourquoi Stroustrup n'a-t-il pas gardé Simula pour son simulateur ?", ["Le programme était trop lent", "Le code était illisible", "Simula n'avait pas de classes"], "Il appréciait l'organisation en classes. La lenteur empêchait d'obtenir de vrais résultats."),
        qcm("Un objet C++ ouvre une connexion dans une fonction. Quand son destructeur la ferme-t-il ?", ["Quand l'objet disparaît, en fin de bloc", "Au prochain démarrage de l'ordinateur", "Quand la mémoire est entièrement pleine"], "Le destructeur est appelé à la fin de la vie de l'objet, sans ligne à ajouter."),
        qcm("Une équipe réécrit son code C++ avec des classes plus claires. Le programme devient-il forcément plus lent ?", ["Non, le compilateur peut en effacer le coût", "Oui, chaque classe ralentit le processeur", "Oui, sauf si le programme est très court"], "Beaucoup de cette organisation est traitée avant le lancement."),
        qcm("Un programme C++ lit une case hors d'une liste ordinaire. Est-ce impossible ?", ["Non, ce danger de C existe encore", "Oui, C++ l'interdit toujours", "Oui, le destructeur corrige la lecture"], "C++ propose des outils plus sûrs, mais il accepte encore la plupart des habitudes de C."),
        qcm("Quel projet a le plus besoin de C++ ?", ["Un jeu qui dessine 60 images par seconde", "Un script lancé une fois par an", "Une page avec les horaires d'un musée"], "Le jeu a peu de temps par image et beaucoup d'objets à organiser."),
      ],
      rappels: [
        qcm("En C, un fichier reste ouvert parce que la ligne qui le ferme a été oubliée. Comment C++ peut-il l'éviter ?", ["Avec un destructeur, appelé tout seul", "Avec un nom de fichier plus court", "En interdisant d'ouvrir des fichiers"], "Le destructeur s'exécute quand l'objet disparaît. La fermeture est écrite une seule fois, dans la classe."),
        qcm("Un moteur de jeu contient des milliers d'objets et doit rester rapide. Pourquoi choisir C++ plutôt que C ?", ["Il organise le code avec des classes", "Il fonctionne sans processeur", "Il se passe de compilateur"], "C++ reprend la vitesse de C et y ajoute les classes, qui aident à ranger un grand programme."),
      ],
      sources: [["Une histoire de C++, par Bjarne Stroustrup (en anglais)", "https://www.stroustrup.com/hopl2.pdf"], ["Questions fréquentes, par Bjarne Stroustrup (en anglais)", "https://www.stroustrup.com/bs_faq.html"]],
    },
    {
      id: "java", titre: "Java",
      cadre: "Un programme compilé ne fonctionne en général que sur un type de processeur et un système. Pour en changer, il faut le compiler de nouveau, et souvent le corriger. Java, présenté en 1995, place un programme intermédiaire entre le code et la machine, pour que le même fichier serve partout.",
      notions: [
        ["Machine virtuelle", "JVM, « Java Virtual Machine »", "Le programme qui exécute les programmes Java sur chaque système."],
        ["Bytecode", "", "La forme traduite d'un programme Java, la même partout."],
        ["Ramasse-miettes", "GC, « garbage collector »", "Il récupère la mémoire devenue inutile."],
        ["Type", "", "La nature d'une valeur, à annoncer en Java."],
      ],
      question: "Comment écrire un programme qui fonctionne sur des appareils très différents, y compris les suivants ?",
      recit: [
        { titre: "Le programme vise une machine imaginaire" },
        "Un programme Java est traduit pour une machine qui n'existe pas. Chaque appareil réel reçoit un programme qui sait jouer le rôle de cette machine. Quand le processeur change, seul ce programme est à refaire.",
        "C'est la **machine virtuelle**, déjà rencontrée avec Python. Le compilateur de Java produit un bytecode, qu'elle exécute sur Windows, sur Mac ou sur un serveur.",
        { cas: { titre: "Un magnétoscope change de processeur", texte: "Un fabricant choisit un processeur plus récent pour son nouveau magnétoscope. Une bonne partie du programme doit être réécrite. L'année d'après, tout recommence avec le téléviseur.\n\nJames Gosling a entendu ce récit chez plusieurs fabricants. Son équipe, chez Sun Microsystems, travaillait depuis 1991 sur des appareils pour la maison. Java est né de ce problème." } },
        {
          exemple: {
            moule: "table", titre: "Un nouveau processeur arrive",
            tete: ["Programme", "Compilé pour une puce", "En Java"],
            lignes: [["Code de l'application", "À recompiler, parfois à corriger", "**Inchangé**"], ["Fichier livré", "Un par processeur", "**Un seul**"], ["Machine virtuelle", "Aucune", "À adapter une fois"]],
          },
        },
        "Java n'est pas lent pour autant. Pendant l'exécution, sa machine virtuelle repère les parties les plus utilisées et les traduit en langage machine.",
        { pratique: { titre: "Un appareil inconnu", ...qcm("Une montre sort avec un processeur inédit. Que faut-il pour y lancer un programme Java existant ?", ["Une machine virtuelle adaptée à la montre", "Une nouvelle version de chaque programme", "Un processeur qui lit le texte du code"], "Le bytecode ne change pas. La machine virtuelle fait le lien avec le nouveau processeur.") } },
        { titre: "La mémoire inutile est récupérée" },
        "Sur un appareil de salon, personne ne viendra redémarrer un programme bloqué par une fuite de mémoire. En Java, `new` réserve la place d'un objet, et aucune ligne ne la rend.",
        {
          exemple: {
            moule: "figure", titre: "Une mesure oubliée", vue: codeVue("Mesure m = new Mesure(21);\nm = new Mesure(22);") + objetPerdu(),
            dit: "Après la seconde ligne, plus aucun nom ne mène à la mesure 21. Le programme ne pourra plus s'en servir.",
          },
        },
        "Un **ramasse-miettes** cherche de temps en temps les objets que le programme ne peut plus atteindre, puis il récupère leur place. Le même principe existe en Python, en JavaScript et en Go.",
        "Ce travail a un prix. Le ramasse-miettes utilise du calcul et de la mémoire, et il peut provoquer de courtes pauses. Une boutique en ligne ne les remarque presque pas. Un moteur de jeu les accepte moins bien.",
        "Une erreur courante consiste à croire que les fuites sont devenues impossibles. Une liste qui grandit sans fin et reste accessible n'est jamais nettoyée. Pour la machine, elle sert encore.",
        { pratique: { titre: "Que devient l'objet ?", ...qcm("Une liste Java garde chaque visiteur d'un site depuis un an, sans jamais en retirer. Que fait le ramasse-miettes ?", ["Il garde tout, car la liste y mène encore", "Il supprime les visiteurs les plus anciens", "Il vide la liste quand elle est trop longue"], "Il récupère seulement les objets que le programme ne peut plus atteindre.") } },
        { titre: "Les types sont vérifiés avant le lancement" },
        "Java demande d'annoncer le type des variables. Écrire un mot dans une variable prévue pour un nombre bloque la compilation.",
        { exemple: { moule: "figure", titre: "Une erreur arrêtée à temps", vue: codeVue("int etage = \"trois\";") + `<p class="etiquette">Résultat</p>` + codeVue("error: incompatible types:\nString cannot be converted\nto int"), dit: "Le message dit qu'un texte ne peut pas devenir un nombre entier. Aucun fichier n'est produit." } },
        "Le code est plus long à écrire qu'en Python. En échange, une grande équipe sait ce que chaque fonction attend. Java est donc courant dans les banques, les administrations et les grands sites. Les premières applications Android ont aussi été écrites en Java.",
      ],
      retenir: "**Java** est un langage dont les programmes fonctionnent sur des appareils très différents. Le code est traduit pour une **machine virtuelle**, un programme adapté à chaque système. Quand un nouveau processeur arrive, il faut adapter la machine virtuelle, sans refaire les applications.\n\nJava récupère aussi la mémoire inutile. Son **ramasse-miettes** cherche les objets que le programme ne peut plus atteindre et reprend leur place. Ce confort demande un peu de calcul et de mémoire.\n\nEnfin, les types sont vérifiés avant le lancement. Le code est plus long, mais une grande équipe s'y retrouve mieux. Malgré son nom, JavaScript est un autre langage.",
      quiz: [
        qcm("Une banque remplace ses serveurs par des machines d'un autre type. Que devient son application Java ?", ["Elle s'exécute avec une machine virtuelle adaptée", "Elle doit être réécrite en entier", "Elle fonctionne sans machine virtuelle"], "Le bytecode reste le même. Il faut une machine virtuelle prévue pour les nouveaux serveurs."),
        qcm("Quand le ramasse-miettes peut-il reprendre la place d'un objet ?", ["Quand plus rien n'y mène dans le programme", "Dès que l'objet a plus d'une heure", "Quand l'ordinateur est éteint"], "Un objet inaccessible ne servira plus. Son âge n'a pas d'importance."),
        qcm("Un jeu très rapide s'arrête parfois quelques millisecondes en Java. Quelle cause est possible ?", ["Le passage du ramasse-miettes", "La lecture des types par le joueur", "Une version de Java trop claire"], "La récupération de la mémoire demande du travail et peut créer une courte pause."),
        qcm("Une méthode Java attend un nombre et reçoit un texte. Quand l'erreur apparaît-elle ?", ["À la compilation", "Après quelques jours d'utilisation", "Seulement si le texte est long"], "Les types sont annoncés dans le code. Le compilateur les vérifie avant le lancement."),
        qcm("Une application Java prend de plus en plus de mémoire. Est-ce possible, malgré le ramasse-miettes ?", ["Oui, si une liste garde des objets inutiles", "Non, la mémoire est toujours rendue", "Non, Java n'utilise pas de mémoire"], "Tant qu'une liste mène à ces objets, ils restent accessibles, donc conservés."),
      ],
      rappels: [
        qcm("Un langage ne demande jamais de rendre la mémoire, et la place inutile est pourtant récupérée. Quel mécanisme s'en charge ?", ["Un ramasse-miettes", "Un pointeur", "Une base de données"], "Java, Python, JavaScript et Go en utilisent un. Il reprend la place des objets devenus inaccessibles."),
        qcm("Le même fichier Java s'exécute sur un PC et sur un Mac. Qu'est-ce qui diffère entre les deux ordinateurs ?", ["La machine virtuelle installée", "Le bytecode livré", "Le code écrit par l'équipe"], "Le bytecode est identique. Chaque système a une machine virtuelle qui lui est adaptée."),
      ],
      sources: [["Entretien avec James Gosling, Computer History Museum (en anglais)", "https://archive.computerhistory.org/resources/access/text/2019/10/102781080-05-01-acc.pdf"], ["Le ramasse-miettes de Java, par Oracle (en anglais)", "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html"]],
    },
    {
      id: "python", titre: "Python",
      cadre: "Python est un langage de haut niveau, apprécié pour sa lisibilité. Il est lent quand il répète lui-même un calcul. Il est pourtant l'un des plus utilisés en science et en analyse de données. L'explication tient à la façon dont il partage le travail avec d'autres langages.",
      notions: [
        ["Python", "d'après les Monty Python", "Un langage lisible, créé par Guido van Rossum."],
        ["Bibliothèque", "", "Du code partagé et prêt à l'emploi, souvent écrit en C pour les calculs."],
        ["NumPy", "« Numerical Python »", "La bibliothèque de calcul la plus connue de Python."],
        ["Indentation", "", "Le décalage des lignes, qui marque les blocs de code."],
      ],
      question: "Pourquoi un langage lent sert-il à des calculs aussi lourds ?",
      recit: [
        { titre: "Python confie les calculs lourds à d'autres" },
        "Un programme Python décrit surtout l'enchaînement du travail. Lire les mesures, les corriger, les réunir, puis dessiner l'image tient en peu de lignes. Les longues séries de calculs sont confiées à des bibliothèques, souvent écrites en C.",
        { exemple: { moule: "figure", titre: "Chacun son travail", vue: partageDuTravail() } },
        "La personne écrit donc dans un langage lisible, et le processeur passe l'essentiel de son temps dans du code rapide. La bibliothèque NumPy joue souvent ce rôle.",
        { cas: { titre: "La première image d'un trou noir", texte: "Publiée en avril 2019, l'image montre un anneau orange un peu flou autour d'un disque noir. Les mesures venaient de radiotélescopes répartis sur plusieurs continents.\n\nUne partie des programmes qui l'ont reconstruite est écrite en Python. Les longues séries de calculs passaient par NumPy." } },
        { titre: "L'écart de vitesse se mesure" },
        "Voici la même addition, faite de deux manières en Python. Les temps ont été relevés en décembre 2026 sur un Mac.",
        {
          exemple: {
            moule: "cas", titre: "Additionner dix millions de nombres",
            cas: [
              { nom: "Une boucle en Python", vue: codeVue("total = 0\nfor x in nombres:\n    total = total + x") + `<p class="etiquette">Temps mesuré</p>` + grand("0,5 seconde"), dit: "Python relit les mêmes instructions à chaque tour, et vérifie chaque fois le type des valeurs." },
              { nom: "Une fonction toute prête", vue: codeVue("total = sum(nombres)") + `<p class="etiquette">Temps mesuré</p>` + grand("0,07 seconde"), dit: "`sum` est écrite en C. Le résultat est le même, environ sept fois plus vite." },
            ],
          },
        },
        "Un débutant conclut parfois que Python est à éviter dès que la vitesse compte. Il faut d'abord savoir où le temps est passé. Si l'essentiel du calcul se fait dans une bibliothèque, réécrire le reste en C ferait gagner peu de chose.",
        { pratique: { titre: "Où gagner du temps ?", ...qcm("Un programme passe 95 % de son temps dans une bibliothèque écrite en C. Que gagnerait-il à remplacer tout son code Python par du C ?", ["Au plus 5 % du temps", "La moitié du temps", "Presque tout le temps"], "Le code Python n'occupe que 5 % de la durée. Le reste est déjà rapide.") } },
        { titre: "Le code se lit presque comme une consigne" },
        "Guido van Rossum a commencé Python en décembre 1989, pendant les vacances de Noël. Il voulait un langage agréable pour de petits travaux. Le nom vient des Monty Python, dont il lisait les textes.",
        "La lisibilité fait partie des règles. Là où C délimite un bloc par des accolades, Python utilise le décalage des lignes, appelé **indentation**. La forme visible du code est donc aussi celle que la machine suit.",
        {
          exemple: {
            moule: "cas", titre: "La même condition",
            cas: [
              { nom: "En C", vue: codeVue("if (age < 18) {\n  puts(\"Gratuit\");\n}"), dit: "Les accolades marquent le bloc. Le décalage aide l'œil, mais le compilateur l'ignore." },
              { nom: "En Python", vue: codeVue("if age < 18:\n    print(\"Gratuit\")"), dit: "Le décalage marque le bloc. L'oublier est une erreur." },
            ],
          },
        },
        "Les types ne sont pas annoncés non plus. Le programme est court à écrire, mais une erreur de type apparaît seulement quand la ligne s'exécute. Les grands projets ajoutent donc des tests, et des indications de type facultatives.",
        { pratique: { titre: "Choisir pour demain", ...qcm("Une biologiste doit comparer deux fichiers de mesures cette semaine. Pourquoi choisir Python ?", ["Le code s'écrit vite et les bibliothèques existent", "Python calcule plus vite que tous les autres langages", "Python empêche les erreurs de mesure"], "Le temps de la personne compte plus ici que celui du processeur.") } },
      ],
      retenir: "**Python** est un langage lisible, mais lent quand il répète lui-même un calcul. Pour les calculs lourds, il s'appuie sur des bibliothèques, souvent écrites en C. Le programme décrit le travail en peu de lignes, et la bibliothèque fait l'essentiel du calcul.\n\nLe langage a été pensé pour être lu facilement. Le décalage des lignes, ou **indentation**, y marque les blocs, par exemple ce qui dépend d'une condition. Les types n'ont pas à être annoncés.\n\nCe choix fait gagner du temps à la personne qui écrit. Il convient aux sciences, à l'analyse de données et aux petits outils. Il convient moins bien quand chaque milliseconde compte.",
      quiz: [
        qcm("Une boucle Python sur un million de valeurs est lente. Que faut-il essayer d'abord ?", ["Une bibliothèque qui fait ce calcul", "Des noms de variables plus courts", "Un écran plus grand"], "Les bibliothèques de calcul sont souvent écrites en C. Elles traitent la série entière bien plus vite."),
        qcm("En Python, que se passe-t-il si une ligne d'un `if` n'est pas décalée ?", ["Elle ne fait pas partie du bloc", "Python devine la bonne place", "Elle s'exécute deux fois"], "Le décalage dit ce qui dépend de la condition. Selon le cas, Python signale une erreur ou exécute la ligne à part."),
        qcm("Pourquoi Python convient-il à une équipe de recherche pressée ?", ["Peu de lignes suffisent pour essayer une idée", "Il rend les mesures plus précises", "Il fonctionne sans processeur"], "Le temps d'écriture est court et de nombreuses bibliothèques existent."),
        qcm("Une faute de type se cache dans une fonction Python rarement utilisée. Quand apparaît-elle ?", ["Quand la ligne concernée s'exécute", "Au moment d'enregistrer le fichier", "Avant la première ligne du programme"], "Python ne vérifie pas les types à l'avance. Des tests aident à trouver ces fautes plus tôt."),
        qcm("Quel programme est le plus mal servi par une boucle écrite en Python ?", ["Le calcul de chaque pixel d'un jeu", "Le renommage de cent fichiers", "Le tri d'une liste de courses"], "Le jeu répète un calcul énorme en quelques millisecondes. Les deux autres durent peu dans tous les cas."),
      ],
      rappels: [
        qcm("Un programme Python traite des millions de mesures en quelques secondes. Quelle explication est la plus probable ?", ["Une bibliothèque en C fait le calcul", "Python est le langage le plus rapide", "Les mesures ne sont pas vraiment lues"], "Python organise le travail. Les longues séries de calculs sont souvent confiées à du code écrit en C."),
        qcm("Dans quel langage le décalage des lignes change-t-il le sens du programme ?", ["Python", "C", "Java"], "Python marque ses blocs par l'indentation. C et Java utilisent des accolades."),
      ],
      sources: [["La première image d'un trou noir et NumPy (en anglais)", "https://numpy.org/case-studies/blackhole-image/"], ["Questions générales sur Python", "https://docs.python.org/fr/3/faq/general.html"], ["Guido van Rossum (en anglais)", "https://en.wikipedia.org/wiki/Guido_van_Rossum"]],
    },
    {
      id: "go", titre: "Go",
      cadre: "Un serveur répond à des milliers de personnes à la fois. Il passe beaucoup de temps à attendre une réponse du réseau ou d'une base de données. Go, né chez Google en 2007, a été conçu pour ce genre de travail. Il permet de lancer de très nombreuses tâches avec peu de code.",
      notions: [
        ["Concurrence", "", "Plusieurs tâches menées sur la même période."],
        ["Goroutine", "de « Go » et « routine »", "Une tâche très légère, lancée avec le mot go."],
        ["Canal", "« channel »", "Un passage où une tâche dépose une valeur pour une autre."],
        ["Cœur", "", "La partie du processeur qui calcule. Leur nombre limite les calculs lourds."],
      ],
      question: "Comment un programme peut-il mener des milliers de tâches en même temps ?",
      recit: [
        { titre: "Les attentes peuvent se recouvrir" },
        "Un programme passe souvent du temps à attendre, par exemple la réponse d'un site. Il peut envoyer plusieurs demandes à la suite, puis traiter les réponses quand elles arrivent. Mener plusieurs tâches sur la même période s'appelle la **concurrence**.",
        { cas: { titre: "Mille liens à vérifier", texte: "Le programme d'une bibliothèque municipale imaginaire vérifie chaque nuit mille liens. Il demande une page, attend une seconde, note la réponse et passe au lien suivant. Il lui faut près de dix-sept minutes.\n\nLe processeur est resté presque inactif pendant ce temps. Un ordinateur plus rapide n'y changerait rien, car l'attente vient des sites." } },
        { exemple: { moule: "figure", titre: "Quatre sites, une seconde chacun", vue: deuxAttentes() } },
        "Une personne qui cuisine fait de même. Elle met l'eau à chauffer, coupe les légumes et surveille le four. Elle n'a pourtant que deux mains. La comparaison s'arrête là, car un processeur à plusieurs cœurs peut vraiment faire plusieurs gestes au même instant.",
        { titre: "Go lance une tâche avec deux lettres" },
        "Le système d'exploitation sait déjà alterner entre plusieurs tâches, mais chacune lui coûte de la mémoire. **Go** gère lui-même des tâches bien plus légères, les **goroutines**. Quelques milliers d'octets suffisent pour en démarrer une.",
        {
          exemple: {
            moule: "cas", titre: "Vérifier mille sites",
            cas: [
              { nom: "L'un après l'autre", vue: codeVue("for site := range 1000 {\n  verifier(site)\n}") + `<p class="etiquette">Durée</p>` + grand("16 min 40 s"), dit: "Chaque attente commence quand la précédente est finie. Mille secondes s'ajoutent." },
              { nom: "Ensemble", vue: codeVue("for site := range 1000 {\n  go verifier(site)\n}") + `<p class="etiquette">Durée</p>` + grand("1 seconde"), dit: "Le mot `go` lance la tâche et passe aussitôt à la suivante. Notre essai simulait chaque réponse par une attente d'une seconde." },
            ],
          },
        },
        "Un débutant croit parfois que ces tâches rendent tout programme mille fois plus rapide. Le gain vient ici des attentes. Mille calculs lourds restent limités par le nombre de cœurs du processeur.",
        { pratique: { titre: "Attendre ou calculer", ...qcm("Quel travail profite le plus de mille goroutines ?", ["Interroger mille serveurs éloignés", "Calculer un seul très long total", "Afficher une phrase à l'écran"], "Les réponses des serveurs se font attendre. Ces attentes peuvent se recouvrir.") } },
        { titre: "Les tâches se parlent par des canaux" },
        "Le programme doit savoir quand les mille vérifications sont finies. Si toutes modifiaient le même compteur au même instant, certaines additions pourraient se perdre. Go propose un **canal**, un passage où une tâche dépose une valeur et où une autre la reçoit.",
        {
          exemple: {
            moule: "figure", titre: "Attendre les mille réponses", vue: codeVue("fini := make(chan int)\n\nfor site := range 1000 {\n  go verifier(site, fini)  ①\n}\nfor range 1000 {\n  <-fini                   ②\n}"),
            etapes: ["Chaque tâche reçoit le canal `fini` et y dépose son numéro quand elle a terminé.", "Le programme retire mille numéros du canal. Il attend donc que toutes les tâches soient finies."],
          },
        },
        { titre: "Le langage est resté petit" },
        "Go est né chez Google en 2007. Ses auteurs, Robert Griesemer, Rob Pike et Ken Thompson, travaillaient sur d'immenses programmes. La compilation de l'un d'eux prenait 45 minutes. Ils voulaient un langage rapide à compiler et court à apprendre.",
        "Go a donc peu de mots et une seule mise en forme conseillée, appliquée par un outil. Il a aussi un ramasse-miettes, comme Java. Docker, un outil très utilisé pour lancer des serveurs, est écrit en Go.",
        { pratique: { titre: "Le rôle du canal", ...qcm("Trois goroutines comptent les livres de trois rayons. Comment réunir leurs résultats sans en perdre ?", ["Chacune dépose son total dans un canal", "Toutes modifient le même nombre à la fois", "Chacune l'affiche, sans l'envoyer"], "Le programme reçoit les trois totaux l'un après l'autre, puis il les additionne.") } },
      ],
      retenir: "La **concurrence** consiste à mener plusieurs tâches sur la même période, sans attendre la fin de chacune. Elle fait gagner beaucoup de temps quand les tâches attendent, par exemple la réponse d'un serveur.\n\n**Go** est un langage créé chez Google, qui rend cette méthode simple à écrire. Le mot `go` lance une **goroutine**, une tâche très légère. Les tâches échangent leurs résultats par des **canaux**, où l'une dépose une valeur et l'autre la reçoit.\n\nLa concurrence n'accélère pas tout. Un calcul lourd reste limité par le nombre de cœurs du processeur. Go convient donc surtout aux serveurs, qui répondent à beaucoup de personnes à la fois.",
      quiz: [
        qcm("Un programme demande la météo à 50 villes, une seconde chacune. Combien de temps dure-t-il si tout part ensemble ?", ["Environ une seconde", "Cinquante secondes", "Vingt-cinq secondes"], "Les attentes se recouvrent. La durée est proche de celle de la réponse la plus lente."),
        qcm("Que fait le mot `go` devant un appel de fonction ?", ["Il lance la tâche et passe à la suite", "Il rend le calcul deux fois plus précis", "Il attend la fin avant de continuer"], "La fonction s'exécute de son côté pendant que le programme continue."),
        qcm("Un ordinateur à quatre cœurs lance mille calculs très lourds en goroutines. Combien avancent vraiment au même instant ?", ["Quatre au plus", "Mille", "Aucun"], "Chaque cœur exécute une tâche à la fois. Les autres attendent leur tour."),
        qcm("Pourquoi utiliser un canal entre deux goroutines ?", ["Pour transmettre une valeur sans la perdre", "Pour accélérer l'écran", "Pour écrire la valeur sur le stockage"], "Une tâche dépose la valeur, l'autre la reçoit. Elles ne modifient pas la même donnée au même instant."),
        qcm("Quel projet correspond le mieux à Go ?", ["Un serveur qui répond à des milliers de téléphones", "Une affiche à dessiner pour une fête", "Une règle de couleur pour un site"], "Beaucoup de demandes arrivent ensemble, et chacune passe du temps à attendre."),
      ],
      rappels: [
        qcm("Un programme passe son temps à attendre des réponses, l'une après l'autre. Quelle idée le rendrait plus rapide ?", ["Lancer toutes les demandes ensemble", "Installer un processeur plus rapide", "Écrire les réponses plus petites"], "Les attentes se recouvrent alors. Le processeur n'était pas la cause de la lenteur."),
        qcm("Cent tâches ajoutent 1 au même compteur au même instant, et le total affiche 97. Que s'est-il passé ?", ["Des additions se sont perdues", "Le compteur ne dépasse pas 97", "Trois tâches étaient inutiles"], "Deux tâches ont lu la même ancienne valeur. En Go, un canal permet d'éviter ce partage direct."),
      ],
      sources: [["Go chez Google, par Rob Pike (en anglais)", "https://go.dev/talks/2012/splash.article"], ["Questions fréquentes sur Go (en anglais)", "https://go.dev/doc/faq"], ["Go (en anglais)", "https://en.wikipedia.org/wiki/Go_(programming_language)"]],
    },
    {
      id: "rust", titre: "Rust",
      cadre: "Une erreur de mémoire peut arrêter un programme, fausser un résultat ou ouvrir la porte à une attaque. Pendant longtemps, il a fallu choisir entre la vitesse de C et la sécurité de Java. Rust propose de vérifier l'usage de la mémoire avant même le lancement.",
      notions: [
        ["Rust", "d'une famille de champignons très résistants", "Un langage qui cherche les erreurs de mémoire à la compilation."],
        ["Propriété", "« ownership »", "La règle qui donne à chaque valeur une seule variable responsable."],
        ["Prêt", "« borrowing », emprunt", "Le droit d'utiliser une valeur sans en devenir propriétaire."],
        ["unsafe", "« non sûr »", "Le mot qui signale du code vérifié par la personne seule."],
      ],
      question: "Comment éviter les erreurs de mémoire sans ralentir le programme ?",
      recit: [
        { titre: "Deux solutions existaient déjà" },
        "C et C++ laissent la personne gérer la mémoire. Le programme est rapide, mais un oubli passe facilement. Java et Python la confient à un ramasse-miettes. Le programme est plus sûr, et une partie du calcul sert au nettoyage.",
        "**Rust** suit une troisième voie. Le compilateur vérifie l'usage de la mémoire avant le lancement. Si une règle n'est pas respectée, il refuse de produire le programme.",
        { cas: { titre: "L'ascenseur en panne", texte: "À Vancouver, en 2006, Graydon Hoare trouve l'ascenseur de son immeuble en panne. Le programme qui le commande s'est encore arrêté. Il habite au vingt et unième étage et monte à pied.\n\nHoare est programmeur. Il sait que ces appareils sont souvent commandés par du C ou du C++, et que leurs pannes viennent souvent d'une erreur de mémoire. Il commence alors un langage qui les refuserait." } },
        { titre: "Chaque valeur a un seul propriétaire" },
        "En Rust, chaque valeur appartient à une variable. Cette règle s'appelle la **propriété**. Quand la variable disparaît, à la fin de son bloc, la mémoire est rendue. Aucune ligne n'est à écrire et aucun ramasse-miettes ne tourne.",
        "Donner la valeur à une fonction la fait changer de propriétaire. L'ancienne variable ne peut alors plus servir.",
        {
          exemple: {
            moule: "cas", titre: "Envoyer un message, puis l'afficher",
            cas: [
              { nom: "Donner", vue: codeVue("let message =\n  String::from(\"Étage 21\");\nenvoyer(message);\nprintln!(\"{}\", message);") + `<p class="etiquette">Résultat</p>` + codeVue("error[E0382]: borrow of\n  moved value: `message`"), dit: "`envoyer` est devenue propriétaire du message et l'a libéré. Le compilateur refuse la dernière ligne, qui lirait une mémoire déjà rendue." },
              { nom: "Prêter", vue: codeVue("let message =\n  String::from(\"Étage 21\");\nenvoyer(&message);\nprintln!(\"{}\", message);") + `<p class="etiquette">Résultat</p>` + codeVue("Envoyé : Étage 21\nÉtage 21"), dit: "Le signe `&` prête le message. La fonction le lit, puis la variable s'en sert encore." },
            ],
          },
        },
        "En C, l'équivalent du premier programme peut se compiler sans erreur. Il lirait une case rendue, avec un résultat imprévisible.",
        { pratique: { titre: "Donner ou prêter", ...qcm("Une fonction doit seulement compter les lettres d'un texte, qui servira encore ensuite. Que faut-il faire en Rust ?", ["Lui prêter le texte avec `&`", "Lui donner le texte", "Supprimer le texte avant l'appel"], "Un prêt laisse la propriété à la variable d'origine. Elle peut donc encore utiliser le texte.") } },
        { titre: "Un prêt suit des règles strictes" },
        "Un texte prêté peut être lu par plusieurs parties du programme à la fois. S'il doit être modifié, une seule peut l'avoir, et personne d'autre ne le lit pendant ce temps.",
        {
          exemple: {
            moule: "table", titre: "Qui peut faire quoi ?",
            tete: ["Prêts en cours", "Accepté ?"],
            lignes: [["Trois lectures", "**Oui**"], ["Une modification, seule", "**Oui**"], ["Une modification et une lecture", "Non"], ["Deux modifications", "Non"]],
          },
        },
        "La règle ressemble à celle d'un tableau blanc. Plusieurs personnes peuvent le lire ensemble, mais lire pendant qu'une autre efface donne une phrase fausse. Avec plusieurs cœurs de processeur, ce genre d'erreur est très difficile à retrouver.",
        { titre: "La sécurité se paie à l'écriture" },
        "Apprendre Rust demande de la patience. Le compilateur refuse souvent un programme au début, et il faut parfois revoir son organisation. En échange, une famille entière d'erreurs disparaît avant la première exécution.",
        "Un débutant peut croire qu'un programme Rust n'a plus de défaut. Le compilateur vérifie la mémoire. Il ne sait pas si l'ascenseur s'arrête au bon étage. Rust permet aussi d'écrire des parties marquées `unsafe`, où certaines vérifications reviennent à la personne.",
        "L'enjeu est réel. Microsoft estime qu'environ 70 % des failles de ses logiciels viennent d'erreurs de mémoire. En décembre 2022, le noyau Linux, écrit en C, a commencé à accepter du Rust.",
        { pratique: { titre: "Ce que Rust vérifie", ...qcm("Un programme Rust se compile sans erreur, mais il calcule une taxe avec le mauvais taux. Pourquoi ?", ["Le compilateur ne connaît pas la bonne taxe", "La mémoire a été rendue trop tard", "Rust interdit les pourcentages"], "Le compilateur contrôle les types et la mémoire. Le sens du calcul reste à tester.") } },
      ],
      retenir: "**Rust** est un langage qui cherche les erreurs de mémoire avant le lancement. Son compilateur refuse un programme qui lirait une mémoire déjà rendue. Comme rien ne tourne à côté pour nettoyer, le programme peut être aussi rapide qu'en C ou en C++.\n\nLa règle principale est la **propriété**. Chaque valeur appartient à une seule variable, et sa mémoire est rendue quand cette variable disparaît. Une valeur peut aussi être prêtée, à plusieurs lecteurs ou à une seule partie qui la modifie.\n\nCes règles rendent l'apprentissage plus long. Elles n'empêchent pas une erreur de calcul, qui demande toujours des tests.",
      quiz: [
        qcm("Un programme lit une valeur après l'avoir donnée à une fonction. Que fait Rust ?", ["Il refuse de le compiler", "Il affiche une valeur au hasard", "Il recopie la valeur sans le dire"], "La fonction est devenue propriétaire. L'ancienne variable ne peut plus servir."),
        qcm("Pourquoi Rust n'a-t-il pas besoin d'un ramasse-miettes ?", ["La mémoire est rendue quand le propriétaire disparaît", "Les programmes Rust n'utilisent pas de mémoire", "L'ordinateur redémarre après chaque programme"], "Le compilateur sait où finit la vie de chaque valeur. Il place la libération à cet endroit."),
        qcm("Deux parties d'un programme veulent modifier la même liste au même moment. Que dit le compilateur Rust ?", ["Une seule peut l'avoir en modification", "Les deux peuvent, si la liste est courte", "La liste doit être écrite en C"], "Un prêt qui permet de modifier est exclusif. Cette règle évite des erreurs difficiles à retrouver."),
        qcm("Quel défaut peut rester dans un programme Rust qui se compile, sans partie `unsafe` ?", ["Un prix calculé avec le mauvais taux", "La lecture d'un texte déjà libéré", "Deux modifications en même temps"], "Le compilateur ne connaît pas l'intention. Des tests vérifient le résultat attendu."),
        qcm("Pourquoi une équipe pourrait-elle hésiter à choisir Rust ?", ["L'apprentissage demande du temps", "Les programmes sont toujours très lents", "Le langage est réservé aux ascenseurs"], "Les règles de propriété surprennent au début. L'équipe échange ce temps contre des erreurs évitées."),
      ],
      rappels: [
        qcm("Quel langage rend la mémoire sans ramasse-miettes et refuse à la compilation de lire une valeur libérée ?", ["Rust", "Python", "C"], "Rust s'appuie sur la propriété. Python utilise un nettoyage pendant l'exécution, et C laisse la lecture se produire."),
        qcm("Une équipe réécrit en Rust un décodeur d'images écrit en C. Quel genre de faille espère-t-elle éviter ?", ["Les erreurs de mémoire", "Les mots de passe trop courts", "Les fautes d'orthographe"], "Le compilateur Rust refuse les lectures d'une mémoire déjà rendue. Une lecture hors d'une liste arrête le programme."),
      ],
      sources: [["Comment Rust est né, MIT Technology Review (en anglais)", "https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/"], ["La propriété, dans le livre officiel de Rust (en anglais)", "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"], ["Rust dans Linux 6.1 (en anglais)", "https://kernelnewbies.org/Linux_6.1"]],
    },
    {
      id: "haskell", titre: "Haskell",
      cadre: "Dans la plupart des langages, une valeur peut être modifiée à tout moment, depuis plusieurs endroits du programme. C'est pratique, mais une partie du code peut alors en surprendre une autre. Haskell, un langage né de la recherche, fait le choix inverse. Une valeur ordinaire n'y change plus.",
      notions: [
        ["Haskell", "du prénom de Haskell Curry, mathématicien", "Un langage fondé sur des fonctions pures."],
        ["Immuable", "", "Se dit d'une valeur qui ne change plus une fois définie."],
        ["Fonction pure", "", "Une fonction dont le résultat dépend seulement de ce qu'elle reçoit."],
        ["IO", "« input/output », entrées et sorties", "La marque des actions, comme lire l'heure ou afficher."],
      ],
      question: "Comment être sûr qu'une partie du programme n'en modifie pas une autre par surprise ?",
      recit: [
        { titre: "Une donnée partagée peut changer ailleurs" },
        "Une même liste sert souvent à plusieurs endroits d'un programme. Si l'un d'eux la trie, les autres la retrouvent dans un nouvel ordre. Aucune ligne n'est fausse à elle seule. L'erreur vient de leur rencontre.",
        { cas: { titre: "Le diplôme de la gagnante", texte: "À l'arrivée d'une course imaginaire, Zoé est première, Ali deuxième et Mia troisième. Le programme garde la liste dans cet ordre. Une bénévole ajoute une page qui affiche les noms par ordre alphabétique.\n\nLe lendemain, le diplôme de la gagnante est imprimé au nom d'Ali. La page a trié la liste, et l'impression utilisait la même." } },
        "Voici le programme de cette course, puis la même idée en **Haskell**. Le premier réordonne la liste. Le second en fabrique une autre.",
        {
          exemple: {
            moule: "cas", titre: "Qui a gagné ?",
            cas: [
              { nom: "En Python", vue: codeVue("arrivees = [\"Zoé\", \"Ali\", \"Mia\"]\naffichage = arrivees\naffichage.sort()\nprint(arrivees[0])") + `<p class="etiquette">Résultat</p>` + codeVue("Ali"), dit: "`affichage` et `arrivees` sont deux noms pour la même liste. Le tri la modifie, donc le premier change." },
              { nom: "En Haskell", vue: codeVue("arrivees = [\"Zoé\", \"Ali\", \"Mia\"]\naffichage = sort arrivees\n\nmain = putStrLn (head arrivees)") + `<p class="etiquette">Résultat</p>` + codeVue("Zoé"), dit: "`sort` rend une nouvelle liste triée. `arrivees` garde son ordre, et `head` en donne le premier élément." },
            ],
          },
        },
        "En Haskell, une valeur ordinaire ne change plus une fois définie. Elle est **immuable**. Pour obtenir une liste différente, le programme en construit une nouvelle.",
        "Tout recopier semble coûteux. Comme l'ancienne valeur ne changera pas, la nouvelle peut souvent réutiliser une partie de ses cases. Le coût existe, mais il est plus faible qu'il n'y paraît.",
        { pratique: { titre: "La liste d'origine", ...qcm("En Haskell, une liste contient 3, 1 et 2. Le programme calcule sa version triée. Que contient la liste d'origine ?", ["3, 1, 2", "1, 2, 3", "Plus rien"], "Le tri produit une autre liste. La première est immuable.") } },
        { titre: "Une fonction pure donne toujours la même réponse" },
        "Une fonction est **pure** quand son résultat dépend seulement de ce qu'elle reçoit, et qu'elle ne modifie rien autour d'elle. Doubler 4 donne 8 aujourd'hui, demain et sur un autre ordinateur.",
        {
          exemple: {
            moule: "table", titre: "Pure ou non ?",
            tete: ["Fonction", "Pure ?", "Pourquoi"],
            lignes: [["Doubler un nombre", "**Oui**", "Même entrée, même résultat"], ["Compter les lettres d'un mot", "**Oui**", "Rien ne change autour"], ["Lire l'heure", "Non", "La réponse change"], ["Envoyer un e-mail", "Non", "Le monde extérieur change"]],
          },
        },
        "Ces fonctions se testent facilement, car il n'y a rien à préparer autour. Elles peuvent aussi être calculées en même temps sans se gêner. Construire un programme avec elles s'appelle la programmation fonctionnelle.",
        { titre: "Le reste est signalé dans le type" },
        "Un programme entièrement pur ne servirait à rien, puisqu'il n'afficherait aucun résultat. Haskell autorise donc les actions, mais il les rend visibles. Leur type contient le mot `IO`, pour « entrées et sorties ».",
        { exemple: { moule: "figure", titre: "Deux annonces différentes", vue: codeVue("doubler :: Int -> Int\nlireAge :: IO Int"), dit: "`doubler` reçoit un nombre entier et en rend un. `lireAge` est une action qui obtient un nombre du monde extérieur. Le compilateur empêche de confondre les deux." } },
        "Haskell est né d'une réunion de chercheurs à Portland, en 1987. Il porte le prénom du mathématicien Haskell Curry. Il reste surtout présent dans la recherche et quelques entreprises. En 2015, Facebook l'utilisait pour repérer des messages indésirables, avec plus d'un million de demandes par seconde.",
        "Ses idées ont voyagé plus loin que lui. Python, JavaScript et Java permettent aussi d'écrire des fonctions pures et de créer une nouvelle liste au lieu de modifier l'ancienne. La personne doit alors y penser elle-même.",
        { pratique: { titre: "Reconnaître une fonction pure", ...qcm("Quelle fonction est pure ?", ["Calculer le prix total à partir d'une liste", "Enregistrer une commande", "Tirer un numéro au hasard à chaque appel"], "Le même panier donne toujours le même total. Les deux autres modifient quelque chose ou changent de réponse.") } },
      ],
      retenir: "**Haskell** est un langage où une valeur ordinaire ne change plus une fois définie. Elle est **immuable**. Trier une liste en crée une nouvelle, et la première garde son ordre. Une partie du programme ne peut donc pas en modifier une autre par surprise.\n\nUne fonction **pure** donne toujours le même résultat pour la même entrée et ne modifie rien autour d'elle. Elle est facile à tester et à réutiliser. Les actions, comme lire l'heure ou envoyer un e-mail, restent possibles. Leur type les signale.\n\nPeu d'entreprises utilisent Haskell. Ses idées servent pourtant dans d'autres langages. Créer une nouvelle liste au lieu de modifier l'ancienne évite aussi des surprises en Python ou en JavaScript.",
      quiz: [
        qcm("Une page trie une liste, et une autre page affiche soudain un ordre différent. Quelle est la cause probable ?", ["Les deux pages partagent la même liste", "Le tri a effacé la seconde page", "L'écran affiche les noms trop vite"], "Le tri a modifié une donnée partagée. Travailler sur une nouvelle liste évite cet effet."),
        qcm("Pourquoi cette erreur est-elle évitée en Haskell ?", ["Trier produit une nouvelle liste", "Les listes ne peuvent pas être triées", "Chaque page a son propre ordinateur"], "Une valeur ordinaire est immuable. La liste d'origine reste donc telle quelle."),
        qcm("Quelle fonction n'est pas pure ?", ["Lire la température du jour sur un capteur", "Convertir 20 °C en Fahrenheit", "Additionner deux nombres reçus"], "La réponse du capteur change sans que l'entrée change. Les deux autres dépendent seulement de ce qu'elles reçoivent."),
        qcm("Pourquoi une fonction pure est-elle facile à tester ?", ["Il suffit de comparer l'entrée et le résultat", "Elle ne peut contenir aucune erreur", "Elle est toujours très courte"], "Aucune donnée extérieure n'est à préparer. Elle peut contenir une erreur de calcul comme une autre."),
        qcm("Que signale `IO` dans un type Haskell ?", ["Une action liée au monde extérieur", "Un nombre trop grand", "Une fonction à supprimer"], "Lire, écrire ou envoyer sont des actions. Le type les distingue des calculs purs."),
      ],
      rappels: [
        qcm("Une fonction reçoit une liste et la trie sur place. Une autre partie du programme s'en sert aussi. Quel est le risque ?", ["L'autre partie voit l'ordre changer", "La liste devient illisible pour la machine", "Le programme ne se lance plus"], "La donnée est partagée. En Haskell, le tri rendrait une nouvelle liste."),
        qcm("Une fonction donne parfois 10, parfois 12, avec exactement la même entrée. Est-elle pure ?", ["Non, elle dépend d'autre chose", "Oui, si les deux résultats sont justes", "Oui, si elle est écrite en Haskell"], "Une fonction pure donne toujours le même résultat pour la même entrée."),
      ],
      sources: [["Haskell (en anglais)", "https://en.wikipedia.org/wiki/Haskell"], ["Haskell contre les messages indésirables, par Facebook (en anglais)", "https://engineering.fb.com/2015/06/26/security/fighting-spam-with-haskell/"]],
    },
    {
      id: "html", titre: "HTML",
      cadre: "Une page web est lue par des personnes, mais aussi par des programmes. Le navigateur l'affiche, un moteur de recherche la classe et un lecteur d'écran la dit à voix haute. Ces programmes ne voient pas la page. Ils ont besoin que chaque morceau annonce son rôle.",
      notions: [
        ["HTML", "« HyperText Markup Language », langage de balisage hypertexte", "Le langage qui décrit le contenu d'une page."],
        ["Balise", "« tag »", "La marque qui entoure un morceau et dit ce qu'il est."],
        ["Attribut", "", "Une information ajoutée dans une balise, comme l'adresse d'un lien."],
        ["Lecteur d'écran", "", "Un logiciel qui lit la page à voix haute."],
      ],
      question: "Comment une page peut-elle être comprise par un programme autant que par une personne ?",
      recit: [
        { titre: "Chaque morceau annonce son rôle" },
        "**HTML** est le langage qui décrit le contenu d'une page. Il entoure chaque morceau d'une **balise** qui dit ce qu'il est, comme un titre, un paragraphe ou un lien. La plupart des balises s'ouvrent, puis se ferment avec une barre oblique.",
        {
          exemple: {
            moule: "page", titre: "Une recette en HTML",
            code: "<h1>Tarte aux fraises</h1>\n<p>Prête en 40 minutes.</p>\n<ul>\n  <li>Fraises</li>\n  <li>Pâte sablée</li>\n</ul>\n<a href=\"/\">Accueil</a>",
            html: `<div style="font-size:1.7rem;font-weight:700">Tarte aux fraises</div><p>Prête en 40 minutes.</p><ul style="list-style:disc;padding-left:1.4rem"><li>Fraises</li><li>Pâte sablée</li></ul><p style="color:#0000ee;text-decoration:underline">Accueil</p>`,
          },
        },
        "`h1` marque le titre principal, `p` un paragraphe et `a` un lien. `ul` ouvre une liste, et `li` désigne chacun de ses éléments. HTML ne calcule rien. Il décrit, là où C ou Python donnent des instructions à suivre.",
        { pratique: { titre: "La bonne balise", ...qcm("Une recette énumère ses ustensiles. Quelle balise convient à chacun d'eux ?", ["`<li>`", "`<h1>`", "`<a>`"], "Chaque ustensile est un élément de liste. `<h1>` annoncerait un titre et `<a>` un lien.") } },
        { titre: "Le rôle ne se voit pas toujours à l'écran" },
        "Un débutant choisit parfois `h1` parce que le texte s'affiche plus gros. Cette taille n'est que le style par défaut du navigateur. À l'inverse, un texte agrandi autrement peut ressembler à un titre sans en être un.",
        { cas: { titre: "Une recette lue à voix haute", texte: "Une personne aveugle cherche une recette avec un lecteur d'écran. Sur un premier site, elle passe de titre en titre et trouve la cuisson en quelques secondes.\n\nSur un second, le logiciel ne trouve aucun titre. La page en montre pourtant six, agrandis à la main. Rien n'indique leur rôle, donc il faut écouter la recette depuis le début." } },
        {
          exemple: {
            moule: "cas", titre: "Deux titres identiques à l'œil",
            cas: [
              { nom: "Avec le bon rôle", vue: codeVue("<h2>Cuisson</h2>") + `<div class="page" style="margin-top:.9rem"><div style="font-size:1.4rem;font-weight:700">Cuisson</div></div>`, dit: "Un lecteur d'écran annonce « Cuisson, titre de niveau 2 » et permet d'y aller directement." },
              { nom: "Sans rôle", vue: codeVue("<div class=\"gros\">\n  Cuisson\n</div>") + `<div class="page" style="margin-top:.9rem"><div style="font-size:1.4rem;font-weight:700">Cuisson</div></div>`, dit: "`div` est une boîte sans rôle précis. Le lecteur d'écran lit le mot comme un texte ordinaire." },
            ],
          },
        },
        "Les moteurs de recherche s'appuient aussi sur ces rôles pour comprendre une page. De même, un vrai `button` se commande au clavier sans rien ajouter. Une `div` dessinée comme un bouton ne le permet pas.",
        { titre: "Un attribut ajoute une information" },
        "Un **attribut** se place dans la balise ouvrante. Dans un lien, `href` donne l'adresse à ouvrir. Dans une image, `src` indique le fichier et `alt` décrit ce qu'elle montre.",
        { exemple: { moule: "figure", titre: "Une image décrite", vue: codeVue("<img\n  src=\"tarte.jpg\"\n  alt=\"Tarte aux fraises\n       coupée en huit\"\n>"), dit: "Si l'image ne se charge pas, le navigateur affiche cette description. Un lecteur d'écran la lit. `img` n'a pas de balise fermante, car elle ne contient rien." } },
        { pratique: { titre: "Décrire une photo", ...qcm("La photo d'un article montre un pont fermé par la neige. Quel `alt` est le plus utile ?", ["« Pont fermé, couvert de neige »", "« photo_0231.jpg »", "« Image »"], "La description remplace la photo pour une personne qui ne la voit pas. Un nom de fichier n'apprend rien.") } },
        { titre: "Les balises s'emboîtent" },
        "Un élément peut en contenir d'autres, comme la liste contient ses ingrédients. La page forme ainsi un arbre, avec des branches et des feuilles. Une balise ouverte dans une autre doit y être refermée.",
        { exemple: { moule: "figure", titre: "La recette, vue comme un arbre", vue: arbreRecette() } },
        "Les premières balises ont été décrites au CERN au début des années 1990. Plusieurs servent encore, dont `h1`, `p`, `li` et `a`. Un navigateur ignore une balise qu'il ne connaît pas et affiche son texte. Des pages très anciennes restent donc lisibles aujourd'hui.",
      ],
      retenir: "**HTML** est le langage qui décrit le contenu d'une page web. Ses **balises** annoncent le rôle de chaque morceau, comme un titre, un paragraphe, une liste ou un lien. Un lecteur d'écran et un moteur de recherche s'en servent pour comprendre la page.\n\nLa taille d'un texte ne dit rien de son rôle. Il faut choisir une balise pour ce qu'elle signifie, puis régler l'apparence à part, avec CSS.\n\nUn **attribut** complète une balise, par exemple avec l'adresse d'un lien ou la description d'une image. Les éléments s'emboîtent les uns dans les autres. La page forme donc un arbre.",
      quiz: [
        qcm("Un site affiche un gros texte en gras, sans balise de titre. Quel problème pose-t-il à un lecteur d'écran ?", ["Il ne l'annonce pas comme un titre", "Il lit ce texte beaucoup trop fort", "Il refuse d'ouvrir la page"], "Un lecteur d'écran s'appuie sur les balises. L'apparence ne lui donne pas le rôle du texte."),
        qcm("Une liste de courses est écrite avec un `<h1>` par article. Pourquoi est-ce un mauvais choix ?", ["Chaque article est annoncé comme un titre", "Les articles ne s'affichent pas", "HTML n'accepte qu'un seul mot par balise"], "Un élément de liste se marque avec `<li>`, à l'intérieur de `<ul>` ou `<ol>`."),
        qcm("Une image de recette ne se charge pas. Qu'affiche le navigateur si `alt` est rempli ?", ["La description de l'image", "Une autre recette", "Le code HTML complet"], "`alt` remplace l'image quand elle manque. Il sert aussi aux lecteurs d'écran."),
        qcm("Que manque-t-il à cette liste ?", ["La balise fermante `</ul>`", "Un titre pour chaque élément", "Un attribut `href`"], "`<ul>` s'ouvre et ne se referme pas. Les deux `<li>` sont complets.", "<ul>\n  <li>Farine</li>\n  <li>Œufs</li>"),
        qcm("Un bouton est fait avec une `div` colorée. Que risque une personne qui utilise seulement le clavier ?", ["Elle ne peut pas l'actionner", "Elle voit une autre couleur", "Elle change de page sans le vouloir"], "Une `div` n'a pas de rôle de bouton. `<button>` se commande au clavier sans rien ajouter."),
      ],
      rappels: [
        qcm("Un programme doit dresser le sommaire d'un article. Sur quoi peut-il s'appuyer dans la page ?", ["Les balises de titre", "Les textes les plus gros à l'œil", "La couleur du fond"], "`h1`, `h2` et les suivantes annoncent les titres et leur niveau. L'apparence peut tromper."),
        qcm("Dans `<a href=\"/menu\">Le menu</a>`, à quoi sert `href` ?", ["À donner l'adresse du lien", "À choisir la couleur du texte", "À fermer la balise"], "`href` est un attribut. Il complète la balise `a`, qui marque un lien."),
      ],
      sources: [["Les premières balises HTML, au CERN (en anglais)", "http://info.cern.ch/hypertext/WWW/MarkUp/Tags.html"], ["HTML, par MDN", "https://developer.mozilla.org/fr/docs/Web/HTML"], ["Le sens des balises, par MDN (en anglais)", "https://developer.mozilla.org/en-US/docs/Glossary/Semantics"]],
    },
    {
      id: "css", titre: "CSS",
      cadre: "Le contenu d'une page est écrit en HTML. Son apparence est décrite à part, en CSS. Cette séparation permet de changer les couleurs d'un site entier sans toucher aux textes. Elle permet aussi de présenter la même page autrement sur un téléphone et sur un ordinateur.",
      notions: [
        ["CSS", "« Cascading Style Sheets », feuilles de style en cascade", "Le langage de l'apparence des pages."],
        ["Sélecteur", "", "Le début d'une règle, qui désigne les éléments concernés."],
        ["Cascade", "", "La méthode qui départage deux règles contraires."],
        ["Media query", "« question sur le support »", "Une règle réservée à certains écrans."],
        ["Responsive", "« qui réagit »", "Se dit d'une page qui s'adapte à la largeur disponible."],
      ],
      question: "Comment donner une apparence à une page, sur tous les écrans, sans toucher à son contenu ?",
      recit: [
        { titre: "Une règle vise des éléments" },
        "**CSS** est le langage de l'apparence. Il s'écrit sous forme de règles. Une règle commence par un **sélecteur**, qui désigne les éléments concernés. Elle fixe ensuite des propriétés, comme une couleur ou un espace.",
        {
          exemple: {
            moule: "curseurs", titre: "La carte de la recette",
            etat: { r: 16, p: 20 },
            reglages: [{ nom: "Arrondi", cle: "r", min: 0, max: 40, format: (v) => v + " px" }, { nom: "Marge intérieure", cle: "p", min: 0, max: 40, format: (v) => v + " px" }],
            vue: ({ r, p }) => codeVue(`.carte {\n  background: pink;\n  border-radius: ${r}px;\n  padding: ${p}px;\n}`) + `<div class="page" style="margin-top:.9rem"><div style="display:inline-block;background:pink;color:#111;border-radius:${r}px;padding:${p}px">Tarte aux fraises</div></div>`,
          },
        },
        "Le sélecteur `.carte` vise les éléments qui portent la classe « carte » dans le HTML. Si le site contient trois cents recettes, cette règle s'applique à toutes. Si le fichier CSS ne se charge pas, le contenu s'affiche avec le style par défaut.",
        { pratique: { titre: "Lire une règle", ...qcm("Que fait cette règle ?", ["Elle met tous les paragraphes en bleu", "Elle met le premier paragraphe en bleu", "Elle ajoute un paragraphe bleu"], "Le sélecteur `p` vise chaque paragraphe. Une règle CSS décrit ici des éléments qui existent déjà.", "p {\n  color: blue;\n}") } },
        { titre: "Deux règles peuvent se contredire" },
        "Une règle met tous les boutons en gris, une autre met le bouton d'achat en rouge. Le navigateur doit choisir. La **cascade** est la méthode qui les départage. À importance égale, le sélecteur le plus précis l'emporte. Si les deux sont aussi précis, la dernière règle écrite gagne.",
        {
          exemple: {
            moule: "cas", titre: "De quelle couleur est le bouton ?",
            cas: [
              { nom: "Précision différente", vue: codeVue(".achat { background: crimson; }\nbutton { background: gray; }") + boutonAchat("crimson"), dit: "`.achat` vise une classe, ce qui est plus précis que `button`. Le rouge gagne, même écrit en premier." },
              { nom: "Même précision", vue: codeVue(".achat { background: crimson; }\n.calme { background: gray; }") + boutonAchat("#666"), dit: "Le bouton porte les deux classes. Elles ont le même poids, donc la dernière règle s'applique." },
            ],
          },
        },
        "Un débutant pense souvent que la dernière règle gagne toujours. Quand une couleur refuse de changer, il faut chercher une règle plus précise ailleurs dans le fichier. Les outils du navigateur montrent les règles écartées, barrées d'un trait.",
        { pratique: { titre: "Trouver la règle gagnante", ...qcm("Un paragraphe porte la classe « note ». De quelle couleur est-il ?", ["Vert", "Noir", "Un mélange des deux"], "`.note` est plus précis que `p`. L'ordre des deux règles ne compte pas ici.", ".note { color: green; }\np { color: black; }") } },
        { titre: "La disposition s'adapte à la largeur" },
        "Trois colonnes de recettes se lisent bien sur un ordinateur et mal sur un téléphone. Une page dont la disposition s'adapte à la place disponible est dite **responsive**. En CSS, une **media query** réserve des règles à certains écrans.",
        { exemple: { moule: "figure", titre: "Trois recettes, deux écrans", vue: codeVue("@media (min-width: 600px) {\n  .recettes {\n    grid-template-columns:\n      1fr 1fr 1fr;\n  }\n}") + deuxEcrans() } },
        "Sur un téléphone de 360 pixels de large, la règle est ignorée et les recettes s'empilent. À partir de 600 pixels, elle s'applique et crée trois colonnes de même largeur. Le HTML ne change pas.",
        { cas: { titre: "Une recette sur trois écrans", texte: "La même recette de tarte s'affiche sur un téléphone, une tablette et un ordinateur. Le texte est identique. Sur le téléphone, tout tient dans une colonne. Sur l'ordinateur, trois recettes se placent côte à côte.\n\nPersonne n'a écrit trois pages. Un seul fichier HTML sert partout, et les règles CSS changent avec la largeur." } },
        "Cette séparation a été proposée en octobre 1994 par Håkon Wium Lie, qui travaillait au CERN. Le web était jeune et chaque navigateur affichait les pages à sa façon. Sa proposition parlait déjà de feuilles de style « en cascade ».",
        { pratique: { titre: "Trop étroit", ...qcm("Sur téléphone, un site affiche trois colonnes illisibles. Quelle correction est la plus adaptée ?", ["Passer à une colonne sur petit écran", "Supprimer deux colonnes de contenu", "Demander d'agrandir la page avec les doigts"], "Le contenu reste complet et s'empile dans l'ordre de lecture.") } },
      ],
      retenir: "**CSS** décrit l'apparence d'une page dans des règles séparées du contenu. Chaque règle contient un **sélecteur**, qui désigne des éléments, et des propriétés, comme une couleur ou une marge. Une seule règle peut donc changer trois cents pages.\n\nQuand deux règles se contredisent, la **cascade** les départage. Le sélecteur le plus précis l'emporte, puis la dernière règle écrite.\n\nCertaines règles sont réservées à des écrans par une **media query**. Une page affiche par exemple trois colonnes sur un ordinateur et une seule sur un téléphone. Une page qui s'adapte ainsi est dite **responsive**.",
      quiz: [
        qcm("Les titres d'un site de 200 pages doivent devenir verts. Que faut-il modifier, si le site est bien construit ?", ["Une règle CSS partagée", "Les 200 pages HTML", "Le nom de chaque titre"], "Une règle qui vise les titres s'applique à toutes les pages qui utilisent ce fichier CSS."),
        qcm("Un bouton porte la classe « alerte ». De quelle couleur est-il ?", ["Orange", "Bleu", "Sans couleur"], "`.alerte` est plus précis que `button`. La règle gagne, même placée avant l'autre.", ".alerte { background: orange; }\nbutton { background: blue; }"),
        qcm("Un texte doit paraître plus gros sans être un titre. Que faut-il modifier ?", ["Sa taille en CSS", "Sa balise, en `<h1>`", "Son contenu, en majuscules"], "`<h1>` annoncerait un titre principal. La taille est une affaire d'apparence, donc de CSS."),
        qcm("Une règle commence par `@media (min-width: 600px)`. Sur quel écran s'applique-t-elle ?", ["Un ordinateur de 1 200 pixels", "Un téléphone de 360 pixels", "Un écran de 599 pixels"], "`min-width: 600px` demande une largeur d'au moins 600 pixels."),
        qcm("Le fichier CSS d'un journal en ligne ne se charge pas. Que voit le lecteur ?", ["Le texte, avec un style ordinaire", "Une page entièrement blanche", "Les images de la page, sans aucun mot"], "HTML contient le texte et ses rôles. Le navigateur applique son style par défaut."),
        qcm("Deux règles visent la même classe et donnent deux tailles différentes. Laquelle s'applique ?", ["La dernière écrite", "La première écrite", "La moyenne des deux"], "Les sélecteurs ont la même précision. L'ordre d'écriture les départage."),
      ],
      rappels: [
        qcm("Une nouvelle règle doit colorer un lien, et rien ne change à l'écran. Quelle piste suivre ?", ["Une règle plus précise vise déjà ce lien", "Le lien contient trop de lettres", "CSS n'accepte qu'une couleur par page"], "La cascade donne la priorité au sélecteur le plus précis. L'autre règle est à chercher dans le fichier."),
        qcm("Un site affiche quatre photos en ligne sur ordinateur et une seule par rangée sur téléphone. Combien de pages HTML faut-il ?", ["Une", "Deux", "Quatre"], "Des règles CSS réservées à certaines largeurs changent la disposition. Le contenu reste le même."),
      ],
      sources: [["La proposition de Håkon Wium Lie, 1994 (en anglais)", "https://www.w3.org/People/howcome/p/cascade.html"], ["CSS, par MDN", "https://developer.mozilla.org/fr/docs/Web/CSS"], ["La priorité entre les règles, par MDN", "https://developer.mozilla.org/fr/docs/Web/CSS/Guides/Cascade/Specificity"]],
    },
    {
      id: "javascript", titre: "JavaScript",
      cadre: "Une page écrite en HTML et en CSS s'affiche, mais elle ne calcule rien et réagit peu. JavaScript lui permet de répondre à un clic, de vérifier un champ ou de mettre à jour un total. Ce langage est très souple. Il accepte donc des opérations que d'autres refuseraient.",
      notions: [
        ["JavaScript", "JS, sans rapport avec Java", "Le langage que le navigateur exécute dans les pages."],
        ["Événement", "« event »", "Ce qui arrive sur la page, comme un clic ou une touche enfoncée."],
        ["Number", "« nombre »", "La fonction qui convertit un texte en nombre."],
        ["TypeScript", "TS", "JavaScript avec des types, vérifiés avant le lancement."],
      ],
      question: "Comment programmer les réactions d'une page sans se laisser surprendre ?",
      recit: [
        { titre: "Une page attend des événements" },
        "HTML décrit le contenu et CSS l'apparence. **JavaScript** est le langage que le navigateur exécute pour faire réagir la page. Un clic, une touche enfoncée ou la fin d'un chargement sont des **événements**. Le programme associe chacun d'eux à une fonction.",
        {
          exemple: {
            moule: "page", titre: "Compter les crêpes",
            code: "let crepes = 0;\n\nbouton.addEventListener(\n  \"click\",\n  () => {\n    crepes = crepes + 1;\n    texte.textContent = crepes;\n  }\n);",
            html: `<p style="font-size:1.7rem;font-weight:700">0</p><button type="button">Une crêpe de plus</button>`,
            reagir: (page) => { let n = 0; page.querySelector("button").addEventListener("click", () => { n = n + 1; page.querySelector("p").textContent = n; }); },
          },
        },
        "Ce bouton fonctionne vraiment. Les lignes entre les accolades forment une fonction sans nom. Elle est prête dès le chargement, puis le navigateur l'appelle à chaque clic.",
        { pratique: { titre: "Le bon moment", ...qcm("Un champ doit signaler une adresse e-mail invalide quand la personne a fini de la taper. Quel événement faut-il écouter ?", ["La sortie du champ", "Le chargement de la page", "La fermeture du navigateur"], "En JavaScript, cet événement s'appelle `blur`. Au chargement, le champ est encore vide.") } },
        { titre: "Un champ rend toujours du texte" },
        "En JavaScript, le signe `+` additionne deux nombres. Si l'un des deux est un texte, il les colle. Or la valeur d'un champ est un texte, même quand elle ressemble à un nombre. Le langage ne signale rien, car coller deux textes est une opération permise.",
        { cas: { titre: "Quarante-deux crêpes", texte: "À la buvette d'une école imaginaire, une crêpe coûte 3 €. La caissière tape 4 crêpes dans une page web, puis touche « Ajouter 2 ». La page annonce 42 crêpes et un total de 126 €.\n\nLe champ a donné le texte « 4 » au programme, qui a collé un 2 derrière." } },
        {
          exemple: {
            moule: "table", titre: "Ce que donne « 4 »",
            tete: ["Calcul", "Résultat", "Pourquoi"],
            lignes: [["`\"4\" + 2`", "`\"42\"`", "Le 2 est collé"], ["`\"4\" * 2`", "`8`", "Le texte devient un nombre"], ["`Number(\"4\") + 2`", "**`6`**", "La conversion est demandée"]],
          },
        },
        "La multiplication marche, et cela rend le piège plus discret. JavaScript convertit certaines valeurs de lui-même, selon l'opération. Mieux vaut convertir dès la lecture du champ, avec `Number`.",
        { pratique: { titre: "Corriger la caisse", ...qcm("Un champ contient « 10 ». Quel calcul donne 15 ?", ["`Number(champ.value) + 5`", "`champ.value + 5`", "`champ.value + \"5\"`"], "Les deux autres collent des textes et donnent « 105 ».") } },
        { titre: "TypeScript signale les erreurs avant le lancement" },
        "Une faute de frappe ne bloque pas toujours JavaScript non plus. Demander `article.pirx` au lieu de `article.prix` donne `undefined`, une valeur absente. L'erreur se voit plus tard, dans un total incompréhensible.",
        "**TypeScript** ajoute des types à JavaScript. Microsoft l'a présenté en octobre 2012, pour des projets devenus trop grands à relire à l'œil.",
        {
          exemple: {
            moule: "cas", titre: "Une lettre inversée",
            cas: [
              { nom: "JavaScript", vue: codeVue("const article = { prix: 3 };\nconsole.log(article.pirx * 2);") + `<p class="etiquette">Résultat</p>` + codeVue("NaN"), dit: "`NaN` veut dire « ce n'est pas un nombre ». Le programme continue sans autre message." },
              { nom: "TypeScript", vue: codeVue("const article = { prix: 3 };\nconsole.log(article.pirx * 2);") + `<p class="etiquette">Vérification</p>` + codeVue("Property 'pirx' does not exist\non type '{ prix: number; }'.\nDid you mean 'prix'?"), dit: "Le message dit que `pirx` n'existe pas et propose `prix`. La faute est corrigée avant d'ouvrir la page." },
            ],
          },
        },
        "Le navigateur ne lit pas les types. Un outil les vérifie, les retire, et il reste du JavaScript ordinaire. Une donnée reçue d'un champ ou d'un serveur doit donc toujours être contrôlée pendant l'exécution.",
        { titre: "Le langage est sorti du navigateur" },
        "Brendan Eich a écrit la première version de JavaScript en dix jours, en mai 1995. Le nom évoque Java, alors populaire, mais ce sont deux langages différents. Beaucoup de surprises de cette époque sont restées, car les corriger casserait des sites existants.",
        "JavaScript sert aujourd'hui aussi sur des serveurs, avec un programme comme Node.js. Une équipe peut alors utiliser le même langage des deux côtés.",
      ],
      retenir: "**JavaScript** est le langage que le navigateur exécute pour faire réagir une page. Le programme associe un **événement**, comme un clic, à une fonction. Elle s'exécute chaque fois que l'événement se produit.\n\nLe langage accepte des opérations surprenantes. La valeur d'un champ est un texte, et `+` colle les textes au lieu d'additionner. Il faut donc convertir la valeur en nombre dès sa lecture.\n\n**TypeScript** ajoute des types à JavaScript et signale beaucoup de fautes avant le lancement. Les types disparaissent ensuite. Les données reçues doivent toujours être contrôlées. Malgré son nom, JavaScript n'est pas une version de Java.",
      quiz: [
        qcm("Un champ contient « 7 » et le programme calcule `champ.value + 1`. Quel est le résultat ?", ["« 71 »", "8", "Une erreur"], "La valeur d'un champ est un texte. `+` colle alors le 1 derrière."),
        qcm("Une fonction est associée au clic sur un bouton. Quand s'exécute-t-elle ?", ["À chaque clic sur ce bouton", "Une seule fois, au chargement", "En continu, jusqu'au premier clic"], "Entre deux clics, elle attend un nouvel événement."),
        qcm("Pourquoi ce bouton ne réagit-il pas au clic ?", ["Aucune fonction n'est associée au clic", "Le nom de la couleur est interdit", "Le bouton n'existe pas encore"], "Le code change la couleur au chargement. Rien n'est prévu pour le clic.", "const b = document.querySelector(\"button\");\nb.style.background = \"gold\";"),
        qcm("Une offre d'emploi demande Java. Une candidate connaît seulement JavaScript. Que doit-elle savoir ?", ["Ce sont deux langages différents", "JavaScript est l'abréviation de Java", "Java est la version récente de JavaScript"], "Leurs noms se ressemblent, mais leurs usages et leurs règles diffèrent."),
        qcm("Que fait TypeScript quand le code écrit `client.nmo` au lieu de `client.nom` ?", ["Il signale la faute avant le lancement", "Il corrige le nom pendant l'exécution", "Il affiche un nom au hasard"], "Il connaît les propriétés du client. JavaScript seul donnerait `undefined`."),
        qcm("Un serveur envoie un texte là où le code TypeScript annonce un nombre. Que se passe-t-il dans le navigateur ?", ["Rien ne l'arrête, il fallait contrôler la donnée", "Le type transforme le texte en nombre", "La page refuse la réponse du serveur"], "Les types sont retirés avant l'exécution. Ils ne vérifient pas ce qui arrive de l'extérieur."),
      ],
      rappels: [
        qcm("Un formulaire additionne deux champs, 2 et 3, et affiche 23. Que faut-il faire ?", ["Convertir les deux valeurs en nombres", "Agrandir les deux champs", "Remplacer le bouton par un lien"], "Un champ rend du texte, et `+` colle les textes. `Number` fait la conversion."),
        qcm("Un bouton est affiché, mais son programme n'a pas chargé. Que se passe-t-il au clic ?", ["Rien de prévu ne s'exécute", "La page se recharge en entier", "Le bouton disparaît"], "HTML affiche le bouton. La réaction au clic doit être écrite dans un programme, souvent en JavaScript."),
      ],
      sources: [["Dix jours en mai 1995, par Brendan Eich (en anglais)", "https://brendaneich.com/2011/06/new-javascript-engine-module-owner/"], ["Les événements, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/Events"], ["Les bases de TypeScript (en anglais)", "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"]],
    },
  ],
});
