// Trois projets, du plus de contrôle au plus de temps gagné.
const echelleDesNiveaux = () => dessin(112, "De gauche à droite, du plus de contrôle au plus de temps gagné : assembleur, C++, Python.",
  mot(2, 14, "Plus de contrôle", "debut-ligne"), mot(358, 14, "Plus de temps gagné", "fin-ligne"), fleche(358, 32, 2, 32), fleche(2, 32, 358, 32),
  [["Assembleur", 4], ["C++", 126], ["Python", 248]].map(([n, x], i) => [trace(`M${x + 54} 32V62`), numero(x + 54, 32, i + 1), boite(x, 62, 108, 42, n)]));

// La traduction, avant le lancement ou pendant.
const deuxTraductions = () => dessin(196, "Compiler : le code est traduit en un fichier, puis ce fichier est lancé. Interpréter : le code est traduit pendant qu'il s'exécute.",
  mot(2, 16, "Compiler", "nom debut-ligne"), boite(2, 28, 72, 48, "Code"), fleche(76, 52, 126, 52), mot(101, 42, "avant"), boite(130, 28, 104, 48, "Fichier traduit", { classe: "vif" }), fleche(236, 52, 266, 52), boite(270, 28, 88, 48, "Processeur"),
  mot(2, 124, "Interpréter", "nom debut-ligne"), boite(2, 136, 72, 48, "Code"), fleche(76, 160, 266, 160, "r"), mot(171, 150, "traduit pendant l'exécution"), boite(270, 136, 88, 48, "Processeur"));

// Un seul bytecode pour tous les systèmes.
const bytecode = () => dessin(150, "Le code Python est traduit en bytecode, qui fonctionne sur Mac, Windows et Linux.",
  boite(2, 50, 84, 50, "Code"), fleche(88, 75, 118, 75), boite(120, 50, 96, 50, "Bytecode", { classe: "vif" }),
  ["Mac", "Windows", "Linux"].map((n, i) => [fleche(218, 75, 256, 24 + i * 51), boite(260, 4 + i * 51, 98, 40, n)]));

// Le même nombre, deux unités.
const deuxUnites = () => dessin(62, "Le premier logiciel écrit 100 livres-force. Le second lit 100 newtons.",
  boite(2, 4, 144, 54, ["Écrit", "100 livres-force"]), fleche(150, 31, 210, 31, "r"), boite(214, 4, 144, 54, ["Lu", "100 newtons"], { classe: "vif" }));

// Les questions d'un distributeur, de haut en bas.
const questionsDuDistributeur = () => dessin(192, "Le distributeur vérifie le code, puis le solde. Il s'arrête à la première réponse oui. Sinon, il donne les billets.",
  [["if", "Code faux ?", "Refus"], ["elif", "Solde trop bas ?", "Refus"]].map(([m, q, r], i) => { const y = 4 + i * 72; return [
    mot(2, y + 27, m, "mono debut-ligne"), boite(48, y, 150, 44, q), fleche(200, y + 22, 258, y + 22), mot(228, y + 14, "oui"), boite(262, y, 96, 44, r, { classe: "eteint" }), fleche(123, y + 46, 123, y + 70), mot(144, y + 63, "non")]; }),
  mot(2, 175, "else", "mono debut-ligne"), boite(48, 148, 150, 40, "Billets", { classe: "vif" }));

// Le 366e jour : la boucle revient toujours au même point.
const boucleDuZune = () => dessin(136, "Il reste 366 jours, donc la boucle continue. Mais aucun jour n'est retiré, donc il en reste toujours 366.",
  boite(20, 4, 250, 48, "Il reste 366 jours : continuer"), fleche(145, 54, 145, 80), boite(20, 84, 250, 48, "Aucun jour n'est retiré"),
  trace("M272 108H318V28H276M285 21L276 28L285 35", "r"));

// Une fonction : deux valeurs entrent, une sort.
const machineASoldes = () => dessin(96, "La fonction prix_solde reçoit 80 euros et 25 pour cent, et rend 60 euros.",
  mot(2, 34, "80 €", "nom debut-ligne"), fleche(50, 28, 108, 38), mot(2, 76, "25 %", "nom debut-ligne"), fleche(50, 70, 108, 60),
  boite(112, 14, 140, 68, "prix_solde", { classe: "plein" }), fleche(256, 48, 306, 48, "r"), mot(314, 54, "60 €", "nom debut-ligne"));

// Les étages d'une liste : le premier porte le numéro 0.
const immeuble = () => dessin(172, "Quatre étages numérotés de bas en haut : 0 accueil, 1 cafétéria, 2 bureaux, 3 terrasse.",
  ["terrasse", "bureaux", "cafétéria", "accueil"].map((n, i) => [mot(78, 28 + i * 42, 3 - i, "nom fin-ligne"), boite(96, 2 + i * 42, 168, 42, n, { classe: i === 3 ? "vif" : "" })]));

// Trouver Zoé : lire une liste, ou calculer l'emplacement.
const deuxRecherches = () => { const x = (i) => 4 + i * 90; return dessin(214, "Dans une liste, le programme lit Ali, Bea, Carl, puis Zoé. Dans un dictionnaire, la clé Zoé mène directement au numéro.",
  mot(2, 16, "Liste : lire jusqu'à trouver", "nom debut-ligne"), ["Ali", "Bea", "Carl", "Zoé"].map((n, i) => [boite(x(i), 48, 82, 38, n, { classe: i === 3 ? "vif" : "" }), i < 3 ? [trace(`M${x(i) + 41} 46Q${x(i) + 86} 14 ${x(i) + 128} 40`), trace(`M${x(i) + 117} 39L${x(i) + 129} 42L${x(i) + 126} 30`)] : ""]),
  mot(2, 126, "Dictionnaire : aller droit au but", "nom debut-ligne"), boite(4, 144, 82, 44, ["« Zoé »", "clé"]), fleche(90, 166, 196, 166, "r"), mot(142, 157, "calcul"), boite(200, 144, 156, 44, ["06 39 98 00 12", "valeur"], { classe: "vif" })); };

// Sept questions pour trouver 70 entre 1 et 100.
const septQuestions = () => { const x = (n) => 58 + (n - 1) * 1.9; return dessin(226, "50, plus grand. 75, plus petit. 62, plus grand. 68, plus grand. 71, plus petit. 69, plus grand. 70, trouvé.",
  [[1, 100, 50, "plus grand"], [51, 100, 75, "plus petit"], [51, 74, 62, "plus grand"], [63, 74, 68, "plus grand"], [69, 74, 71, "plus petit"], [69, 70, 69, "plus grand"], [70, 70, 70, "trouvé"]].map(([a, b, m, r], i) => { const y = 18 + i * 32; return [
    mot(34, y + 5, `${m} ?`, "nom fin-ligne"), trace(`M${x(1)} ${y}H${x(101)}`, "pale"), `<rect class="${i === 6 ? "fond-vif" : "fond-encre"}" x="${x(a)}" y="${y - 6}" width="${Math.max(4, x(b + 1) - x(a))}" height="12"/>`, mot(358, y + 5, r, "fin-ligne")]; })); };

// Un record comparé à chaque photo.
const photoLaPlusLourde = () => dessin(92, "Photos lues : 3, 5, 2 puis 8. Record : 3, 5, 5, puis 8.",
  mot(2, 28, "Photo lue", "debut-ligne"), mot(2, 76, "Record", "nom debut-ligne"),
  [[3, 3, 1], [5, 5, 1], [2, 5, 0], [8, 8, 1]].map(([p, r, n], i) => [mot(130 + i * 66, 28, p), boite(102 + i * 66, 50, 56, 40, r, { classe: n ? "vif" : "" })]));

// Trois façons de grandir.
const troisCourbes = () => dessin(158, "Quand les données augmentent, le travail explose en O de n carré, monte régulièrement en O de n et reste presque plat en O de log n.",
  trace("M10 4V144H350", "pale"), trace("M10 144Q90 138 130 8", "r"), trace("M10 144L290 44"), trace("M10 144Q60 122 310 118"),
  mot(140, 24, "O(n²)", "nom debut-ligne"), mot(296, 42, "O(n)", "nom debut-ligne"), mot(290, 108, "O(log n)", "nom debut-ligne"));

// Deux objets de la même classe, avec chacun sa batterie.
const deuxVelos = () => dessin(78, "Le vélo 12 a une batterie à 80 pour cent, le vélo 47 a une batterie à 100 pour cent.",
  [["a : vélo 12", 80], ["b : vélo 47", 100]].map(([n, b], i) => { const x = 2 + i * 184; return [boite(x, 4, 172, 70, ""), mot(x + 86, 28, n, "nom"), `<rect class="${i ? "fond-encre" : "fond-vif"}" x="${x + 16}" y="42" width="${0.84 * b}" height="14"/>`, trace(`M${x + 16} 42h84v14h-84Z`), mot(x + 134, 55, `${b} %`)]; }));

partie({
  titre: "Le code",
  intro: "Donner des instructions à une machine, puis trouver la bonne méthode pour résoudre un problème.",
  sujets: [
    {
      id: "niveaux", titre: "Les niveaux de langage",
      cadre: "Un langage de programmation sert à donner des ordres à un ordinateur. Il en existe beaucoup, et tous n'ont pas la même distance à la machine. Certains nomment chaque petit geste du processeur. D'autres laissent écrire une idée entière en une ligne, et s'occupent du reste.",
      notions: [
        ["Langage machine", "", "Les instructions en 0 et en 1 que le processeur exécute."],
        ["Assembleur", "", "Un langage qui donne un nom court à chacune de ces instructions."],
        ["Haut niveau", "", "Se dit d'un langage éloigné de la machine, comme Python."],
        ["Bas niveau", "", "Se dit d'un langage proche de la machine, comme l'assembleur."],
      ],
      question: "Pourquoi existe-t-il plusieurs façons de donner le même ordre à un ordinateur ?",
      recit: [
        { titre: "Chaque langage choisit sa distance à la machine" },
        "Un processeur n'exécute que ses propres instructions, qui sont des suites de bits. Ces instructions forment le **langage machine**. Écrire un programme entier de cette façon est possible, mais très long, et les erreurs y sont difficiles à repérer.",
        "Les programmeurs ont donc créé d'autres langages, qu'un programme traduit ensuite pour la machine. Certains laissent régler chaque détail. D'autres s'occupent seuls de ces détails et laissent plus de temps pour le reste.",
        { titre: "Le même ordre s'écrit de quatre façons" },
        "L'exemple suivant demande la même chose à quatre langages : retenir le nombre 5.",
        {
          exemple: {
            moule: "cas", titre: "Retenir le nombre 5",
            cas: [
              { nom: "Langage machine", vue: codeVue("10111000 00000101\n00000000 00000000\n00000000"), dit: "Cinq octets, pour un processeur de type x86. Le premier veut dire « retenir un nombre », les quatre autres donnent ce nombre." },
              { nom: "Assembleur", vue: codeVue("mov eax, 5"), dit: "La même instruction, écrite avec des mots. `mov` abrège « move », déplacer, et `eax` désigne un emplacement dans le processeur." },
              { nom: "C", vue: codeVue("int x = 5;"), dit: "Le code ne nomme plus d'emplacement dans le processeur. Il donne un nom, `x`, et `int` annonce un nombre entier." },
              { nom: "Python", vue: codeVue("x = 5"), dit: "Python reconnaît lui-même que 5 est un nombre entier." },
            ],
          },
        },
        "L'**assembleur** donne un nom court à chaque instruction du processeur. C et Python sont des langages de **haut niveau** : une ligne peut y correspondre à de nombreuses instructions. Python est plus haut que C, car il gère aussi la mémoire à la place du programmeur.",
        { pratique: { titre: "Du plus bas au plus haut", q: "Du plus proche de la machine au plus proche de l'humain, dans quel ordre se placent ces langages ?", ordre: ["Langage machine", "Assembleur", "C", "Python"], pourquoi: "Chaque niveau cache quelques détails du précédent." } },
        { titre: "Le contrôle et le temps ne se gagnent pas ensemble" },
        "Un débutant peut croire qu'un langage de bas niveau est dépassé, ou au contraire réservé aux vrais experts. Il répond surtout à une contrainte. Quand la mémoire est très petite, il permet de choisir la place de chaque valeur.",
        "Un langage de bas niveau donne ce contrôle. Un langage de haut niveau fait gagner du temps à la personne qui écrit, mais ses programmes demandent souvent plus de mémoire et de calcul.",
        { cas: { titre: "Le code des missions Apollo", texte: "Sur une photo de 1969, l'ingénieure Margaret Hamilton se tient à côté d'une pile de papier aussi haute qu'elle. C'est le code de guidage des missions vers la Lune, écrit avec son équipe au MIT.\n\nL'ordinateur de bord avait environ 4 000 octets de mémoire modifiable. Une grande partie du code demande donc un petit geste par ligne, comme prendre un nombre ou l'ajouter à un autre." } },
        {
          exemple: {
            moule: "figure", titre: "Trois projets, trois niveaux", vue: echelleDesNiveaux(),
            etapes: [
              "**L'ordinateur de bord d'Apollo.** La mémoire manque, donc chaque octet est compté.",
              "**Un moteur de jeu vidéo.** Il prépare souvent 60 images par seconde. C++ permet de gérer la mémoire de près avec un code plus lisible que l'assembleur.",
              "**Un tri de photos de vacances.** Le calcul dure quelques secondes. Le temps à économiser est celui de l'écriture.",
            ],
          },
        },
        { pratique: { titre: "Un script pour demain", ...qcm("Il faut renommer 300 fichiers avant demain matin. Quel choix est le plus raisonnable ?", ["Python, rapide à écrire", "L'assembleur, rapide à exécuter", "Le langage machine, sans traduction"], "Le calcul prendra peu de temps dans tous les cas. C'est le temps d'écriture qui manque.") } },
      ],
      retenir: "Un processeur n'exécute que du **langage machine**, fait de 0 et de 1 et presque illisible pour un humain. D'autres langages ont donc été créés, et un programme les traduit pour la machine.\n\nCertains restent proches du processeur, comme l'**assembleur**, qui donne un nom à chacune de ses instructions. Ils permettent de contrôler la mémoire et la vitesse. Les langages de **haut niveau**, comme Python, prennent ces détails en charge et font gagner du temps à la personne qui écrit.\n\nLe choix dépend de la contrainte principale du projet. Un petit appareil a très peu de mémoire, donc son programme doit la contrôler de près. Pour trier des photos sur un ordinateur, écrire vite compte davantage.",
      quiz: [
        qcm("Un fabricant livre un processeur neuf, sans aucun logiciel. Quel langage peut-il exécuter tel quel ?", ["Son propre langage machine", "Le Python", "L'assembleur, avec ses mots courts"], "Même l'assembleur doit être traduit en bits. Cette traduction est presque mot à mot."),
        qcm("Un petit capteur dispose de très peu de mémoire. Quel type de langage convient à son programme ?", ["Un langage qui laisse gérer la mémoire", "Un langage qui gère la mémoire tout seul", "Le langage le plus récent"], "Quand la mémoire manque, il faut pouvoir décider de la place de chaque valeur."),
        qcm("Une personne passe de l'assembleur à Python pour un même programme. Que gagne-t-elle le plus souvent ?", ["Du temps au moment de l'écriture", "De la vitesse d'exécution", "Un programme sans erreur"], "Python prend en charge beaucoup de détails. Le programme est souvent plus lent, et les erreurs de raisonnement restent possibles."),
        qcm("Dans quel langage est écrite la ligne `mov eax, 5` ?", ["En assembleur", "En Python", "En langage machine"], "`mov` est le nom donné à une instruction du processeur. En langage machine, il n'y aurait que des bits."),
        qcm("Pourquoi un moteur de jeu est-il souvent écrit en C++ ?", ["Pour maîtriser la mémoire et la vitesse", "Pour écrire le moins de lignes possible", "Parce que Python ne sait pas dessiner"], "Un jeu à 60 images par seconde dispose d'environ 16 millisecondes par image."),
      ],
      rappels: [
        qcm("Un petit script sera lancé une seule fois, sur dix fichiers. Faut-il l'écrire en assembleur pour qu'il soit rapide ?", ["Non, l'écriture prendrait plus de temps que le calcul", "Oui, l'assembleur est toujours le meilleur choix", "Non, l'assembleur ne lit pas les fichiers"], "Un langage de haut niveau comme Python fait gagner du temps d'écriture. Ici, la vitesse d'exécution compte peu."),
        qcm("La même action tient en une ligne de Python et en vingt lignes d'assembleur. Pourquoi ?", ["Python cache des détails de la machine", "Python utilise un processeur plus moderne", "L'assembleur ajoute des vérifications inutiles"], "En assembleur, chaque ligne correspond à peu près à une instruction du processeur."),
      ],
      sources: [["Margaret Hamilton et le code d'Apollo (en anglais)", "https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)"], ["L'ordinateur de bord d'Apollo (en anglais)", "https://en.wikipedia.org/wiki/Apollo_Guidance_Computer"], ["Langage de haut niveau", "https://fr.wikipedia.org/wiki/Langage_de_programmation_de_haut_niveau"]],
    },
    {
      id: "traduction", titre: "De mon code à la machine",
      cadre: "Le code écrit par une personne est un texte. Le processeur, lui, n'exécute que du langage machine, fait de 0 et de 1. Entre les deux, un programme doit traduire. Selon les langages, cette traduction a lieu avant le lancement, pendant l'exécution, ou en deux fois.",
      notions: [
        ["Compilateur", "", "Il traduit tout le code avant le lancement."],
        ["Interpréteur", "", "Il lit le code et l'exécute au fur et à mesure."],
        ["Bytecode", "« code en octets »", "Une forme intermédiaire, qui ne vise aucun processeur précis."],
        ["Machine virtuelle", "VM, « virtual machine »", "Le programme qui exécute le bytecode."],
      ],
      question: "Comment un texte lisible devient-il des instructions que le processeur peut exécuter ?",
      recit: [
        { titre: "Un programme traduit les autres programmes" },
        "Entre le texte et le processeur, il y a un traducteur, et ce traducteur est lui-même un programme. Il lit le code, vérifie qu'il est bien écrit, puis en tire des instructions pour la machine.",
        "Un débutant pense parfois que l'ordinateur « comprend » les mots `print` ou `if`. Il n'en est rien : ces mots n'ont de sens que pour le traducteur. Celui-ci peut intervenir avant le lancement ou pendant l'exécution.",
        { cas: { titre: "L'idée de Grace Hopper", texte: "Au début des années 1950, les programmes sont de longues suites de nombres. Grace Hopper propose que l'ordinateur en prépare lui-même une partie. « On me disait que les ordinateurs ne savaient faire que de l'arithmétique », raconte-t-elle plus tard.\n\nSon programme, A-0, date de 1952. Il est l'un des ancêtres des traducteurs actuels." } },
        { titre: "La traduction a lieu avant ou pendant l'exécution" },
        "Un **compilateur** traduit tout le code avant le lancement et produit un fichier en langage machine. Ce fichier s'exécute ensuite sans le compilateur. Un **interpréteur** ne livre pas de fichier à lancer. Il lit le code et effectue les actions demandées au fur et à mesure.",
        { exemple: { moule: "figure", titre: "Deux chemins vers le processeur", vue: deuxTraductions() } },
        "Une erreur dans le code montre bien la différence. Ici, la troisième ligne utilise un nom, `prenom`, qui n'a été défini nulle part.",
        {
          exemple: {
            moule: "cas", titre: "La même erreur, découverte à deux moments",
            cas: [
              { nom: "Compilé, en C", vue: codeVue('puts("Bonjour");\nputs("Ça va ?");\nputs(prenom);') + `<p class="etiquette">Résultat</p>` + codeVue("Erreur : prenom n'est pas déclaré"), dit: "Le compilateur lit tout le code avant de produire le fichier. Il signale l'erreur, et rien ne s'exécute. Le message est abrégé." },
              { nom: "Interprété, en Python", vue: codeVue('print("Bonjour")\nprint("Ça va ?")\nprint(prenom)') + `<p class="etiquette">Résultat</p>` + codeVue("Bonjour\nÇa va ?\nNameError: name 'prenom'\nis not defined"), dit: "Les deux premières lignes s'exécutent. L'erreur apparaît à la troisième." },
            ],
          },
        },
        "Le compilateur repère donc certaines erreurs plus tôt. L'interpréteur permet d'essayer une ligne dès qu'elle est écrite, ce qui aide beaucoup à apprendre.",
        { pratique: { titre: "Reconnaître la méthode", ...qcm("Un développeur envoie un fichier exécutable à une amie, qui le lance sans installer de traducteur. Quelle méthode a-t-il utilisée ?", ["La compilation", "L'interprétation", "Aucune, le code a été envoyé tel quel"], "Le fichier contient déjà des instructions pour la machine de son amie.") } },
        { titre: "Un code intermédiaire fonctionne sur plusieurs systèmes" },
        "Un fichier compilé vise un type de processeur et un système. Un programme compilé pour Windows ne démarre pas tel quel sur un Mac. L'interpréteur évite ce problème, puisque chaque système a le sien. En revanche, analyser le texte à chaque instruction serait lent.",
        "Python combine les deux méthodes. Il traduit d'abord le programme en **bytecode**, un code intermédiaire plus rapide à lire que le texte et qui ne vise aucun processeur précis. Un programme adapté à chaque système, la **machine virtuelle**, exécute ensuite ce bytecode.",
        { exemple: { moule: "figure", titre: "Une traduction, trois systèmes", vue: bytecode() } },
        "Java suit un principe proche. « Compilé » et « interprété » décrivent donc deux façons de traduire, et un même langage peut utiliser les deux.",
        { pratique: { titre: "Changer d'ordinateur", ...qcm("Le même fichier Python fonctionne sur Mac et sur Windows. Pourquoi ?", ["Chaque système a sa propre version de Python", "Les processeurs récents lisent directement le Python", "Le fichier contient deux versions du code"], "L'interpréteur est adapté à chaque système. Le fichier du programme peut donc rester identique.") } },
      ],
      retenir: "Un processeur n'exécute que du **langage machine**, des instructions faites de 0 et de 1. Un autre programme doit donc traduire le code écrit par une personne.\n\nUn **compilateur** traduit tout le code avant le lancement et produit un fichier prêt à être exécuté, pour un type d'ordinateur donné. Un **interpréteur** ne produit pas ce fichier. Il lit le code et effectue les actions au fur et à mesure.\n\nPython combine les deux méthodes. Il traduit d'abord le code dans une forme intermédiaire, le **bytecode**, puis un programme adapté à chaque système l'exécute. Le même code peut ainsi fonctionner sur Mac, Windows ou Linux.",
      quiz: [
        qcm("Un programme compilé pour Windows ne démarre pas sur un Mac. Quelle est la solution habituelle ?", ["Compiler le même code pour le Mac", "Renommer le fichier avant de le copier", "Traduire les textes affichés à l'écran"], "Le fichier contient des instructions prévues pour un autre système. Le code d'origine peut être traduit une seconde fois."),
        qcm("La ligne 200 d'un programme Python utilise un nom jamais défini. Quand l'erreur apparaît-elle ?", ["Quand l'exécution arrive à la ligne 200", "Avant l'exécution de la première ligne", "Au moment d'enregistrer le fichier"], "Les lignes précédentes s'exécutent d'abord. Un compilateur aurait signalé ce nom inconnu avant le lancement."),
        qcm("Le même fichier de bytecode fonctionne sur un PC et sur un Mac, avec la même version de Python. Pourquoi ?", ["Une machine virtuelle l'exécute sur chaque système", "Il contient deux traductions", "Les processeurs lisent le bytecode"], "Le bytecode ne vise aucun processeur précis. Un programme adapté à chaque système l'exécute."),
        qcm("Une élève veut essayer chaque ligne dès qu'elle l'a écrite. Quel outil lui convient le mieux ?", ["Un interpréteur", "Un compilateur", "Un éditeur de texte"], "L'interpréteur exécute la ligne aussitôt, sans produire de fichier au préalable."),
        qcm("Un compilateur ne signale aucune erreur. Le programme donne-t-il forcément le bon résultat ?", ["Non, il peut contenir une erreur de raisonnement", "Oui, sinon le fichier n'aurait pas été produit", "Oui, si le programme est court"], "Le compilateur vérifie l'écriture du code. Il ne connaît pas le résultat attendu."),
      ],
      rappels: [
        qcm("Un jeu est vendu en deux fichiers, l'un pour Windows, l'autre pour Mac. Quelle explication est la plus probable ?", ["Il a été compilé pour chaque système", "Il a été écrit deux fois par deux équipes", "Il est interprété au moment du lancement"], "Un compilateur produit un fichier pour un type d'ordinateur. Le même code peut servir aux deux versions."),
        qcm("Un programme affiche trois phrases, puis s'arrête sur une faute à la ligne suivante. Comment est-il probablement exécuté ?", ["Par un interpréteur, au fur et à mesure", "Par un compilateur, avant le lancement", "Directement par le processeur, sans traduction"], "Un compilateur aurait souvent signalé la faute avant d'afficher la première phrase."),
      ],
      sources: [["Grace Hopper (en anglais)", "https://en.wikipedia.org/wiki/Grace_Hopper"], ["Le bytecode, dans le glossaire de Python", "https://docs.python.org/fr/3/glossary.html#term-bytecode"], ["Le contenu du bytecode Python (en anglais)", "https://docs.python.org/3/library/dis.html"], ["Compilateur", "https://fr.wikipedia.org/wiki/Compilateur"]],
    },
    {
      id: "usages", titre: "À chaque langage son usage",
      cadre: "Une application utilise souvent plusieurs langages de programmation. Chacun a été créé pour un travail, comme décrire une page ou interroger des données. Les connaître tous n'est pas nécessaire. Il faut surtout savoir à quoi sert chaque famille, et ce qui guide le choix.",
      notions: [
        ["HTML", "« HyperText Markup Language »", "Il décrit le contenu d'une page."],
        ["CSS", "« Cascading Style Sheets », feuilles de style en cascade", "Il décrit l'apparence d'une page."],
        ["JavaScript", "JS", "Il fait réagir la page."],
        ["SQL", "« Structured Query Language »", "Il interroge une base de données."],
        ["Bibliothèque", "", "Du code déjà écrit, prêt à être réutilisé."],
      ],
      question: "Pourquoi ne pas utiliser un seul langage pour tout ?",
      recit: [
        { titre: "Chaque langage a été conçu pour un travail" },
        "HTML décrit bien une page, mais il n'a pas d'instruction pour calculer une moyenne. SQL interroge des données et ne sait pas dessiner un bouton. Un langage est plus à l'aise dans le travail pour lequel il a été conçu.",
        "Un débutant cherche souvent « le meilleur langage ». La question utile est plus précise : le meilleur pour quel travail, et à quel endroit ?",
        { cas: { titre: "Le bouton « Acheter »", texte: "Un doigt touche le bouton « Acheter » d'une boutique en ligne. La théière rejoint le panier, et la commande est enregistrée.\n\nUn langage a placé le bouton dans la page et un autre lui a donné sa couleur. Un troisième a réagi au toucher, puis le dernier a enregistré la commande." } },
        { titre: "Un seul bouton peut utiliser quatre langages" },
        {
          exemple: {
            moule: "pas", titre: "Le bouton « Acheter »",
            etapes: [
              { dit: "**HTML** dit ce que contient la page : un bouton, avec le mot « Acheter ».", vue: codeVue("<button>Acheter</button>") + `<div class="page"><button type="button">Acheter</button></div>` },
              { dit: "**CSS** décrit son apparence, sans toucher au contenu.", vue: codeVue("button {\n  background: crimson;\n  color: white;\n  border-radius: 20px;\n}") + `<div class="page"><button type="button" style="background:crimson;color:#fff;border:0;border-radius:20px;padding:.6rem 1.3rem">Acheter</button></div>` },
              { dit: "**JavaScript** dit quoi faire au moment du clic. Ce bouton-ci réagit.", vue: codeVue('bouton.onclick = () => {\n  panier.append("🫖");\n};') + `<div class="page"><button type="button" onclick="this.nextElementSibling.append('🫖')" style="background:crimson;color:#fff;border:0;border-radius:20px;padding:.6rem 1.3rem">Acheter</button><p>Panier : </p></div>` },
              { dit: "**SQL** enregistre la commande dans la base de données du site.", vue: codeVue("INSERT INTO commandes\nVALUES ('Théière', 35);") + tableau(["Article", "Prix"], [["Lampe", "60 €"], ["Théière", "35 €"]], (_, i) => (i ? "on" : "")) },
            ],
          },
        },
        "Chaque langage s'arrête là où le suivant commence. Sans CSS, le bouton fonctionne encore, avec l'apparence choisie par le navigateur. Sans JavaScript, celui-ci garde sa couleur, mais le toucher reste sans effet.",
        { pratique: { titre: "La pièce manquante", ...qcm("Un bouton est bien placé et bien coloré, mais rien ne se passe au clic. Quel langage faut-il regarder ?", ["JavaScript", "CSS", "HTML"], "HTML a placé le bouton et CSS l'a coloré. Dans cet exemple, la réaction au clic revient à JavaScript.") } },
        { titre: "Certains langages décrivent le résultat attendu" },
        "Ces quatre langages ne s'expriment pas de la même façon. HTML, CSS et SQL décrivent un résultat et laissent la machine trouver comment l'obtenir. Ce sont des langages **déclaratifs**.",
        "JavaScript donne plutôt des étapes à suivre, comme Python ou C. Cette façon d'écrire est dite **impérative**. Voici la même demande, trouver les clients de Lyon, écrite de deux manières.",
        {
          exemple: {
            moule: "cas", titre: "Les clients de Lyon",
            cas: [
              { nom: "Décrire, en SQL", vue: codeVue("SELECT nom\nFROM clients\nWHERE ville = 'Lyon';"), dit: "Le code dit quelle réponse est attendue. La base de données choisit elle-même comment la trouver." },
              { nom: "Donner les étapes, en Python", vue: codeVue('for client in clients:\n    if client.ville == "Lyon":\n        print(client.nom)'), dit: "Le code dit chaque geste : prendre un client, regarder sa ville, afficher son nom, passer au suivant." },
            ],
          },
        },
        { pratique: { titre: "Description ou étapes ?", ...qcm("« Le titre est bleu et centré. » Quel type de langage exprime cette idée ?", ["Un langage déclaratif, comme CSS", "Un langage impératif, comme C", "Le langage machine"], "La phrase décrit le résultat. Le navigateur trouve lui-même comment l'afficher.") } },
        { titre: "Le projet guide le choix du langage" },
        "Plusieurs langages savent parfois faire le même travail. Trois questions aident à choisir. Où le programme va-t-il s'exécuter ? Quels outils existent déjà ? Qui devra entretenir le code ?",
        {
          exemple: {
            moule: "table", titre: "Des choix courants",
            tete: ["Projet", "Langage", "Raison"],
            lignes: [["Page web", "**JavaScript**", "Les navigateurs l'exécutent directement"], ["Analyse de données", "**Python**", "Beaucoup d'outils existent déjà"], ["Moteur de jeu", "**C++**", "La mémoire se contrôle de près"], ["Application iPhone", "**Swift**", "Apple l'a conçu pour ses appareils"]],
          },
        },
        "Python n'est pas le langage le plus rapide. Il est pourtant courant pour analyser des données, car des **bibliothèques** toutes prêtes savent lire les fichiers et tracer les graphiques. Une bibliothèque est un ensemble de code écrit pour être réutilisé.",
        "La partie suivante présente dix langages, un par étape, avec le problème que chacun a voulu résoudre. SQL a la sienne dans la partie sur les données.",
        { pratique: { titre: "Dans le navigateur", ...qcm("Sur un site web, un menu doit s'ouvrir quand une personne touche une icône. Quel langage est le plus naturel ?", ["JavaScript", "SQL", "Python"], "Les navigateurs exécutent directement JavaScript. SQL interroge des bases de données.") } },
      ],
      retenir: "Chaque langage est à l'aise dans le travail pour lequel il a été conçu. Dans une page web, HTML décrit le contenu, CSS décrit l'apparence et JavaScript réagit aux clics. SQL sert à interroger une base de données.\n\nCes langages ne s'expriment pas de la même façon. Un langage **déclaratif**, comme SQL, décrit le résultat voulu, par exemple « les clients de Lyon ». Un langage **impératif**, comme Python, donne les étapes à suivre pour l'obtenir.\n\nPour choisir, il faut savoir où le programme va s'exécuter, quels outils existent déjà et qui devra l'entretenir. Le langage le plus rapide n'est donc pas toujours le meilleur choix.",
      quiz: [
        qcm("Un titre doit passer du noir au bleu sur un site. Quel langage faut-il modifier ?", ["CSS", "HTML", "SQL"], "CSS décrit l'apparence. HTML dit seulement que ce texte est un titre."),
        qcm("Quelle phrase ressemble à du code impératif ?", ["Prendre chaque note, l'ajouter, puis diviser", "Afficher tous les titres en rouge et au centre", "Donner la liste des clients de Lyon"], "Elle énumère des étapes. Les deux autres décrivent un résultat."),
        qcm("Une équipe analyse dix ans de relevés météo en Python. Quelle est la raison la plus probable ?", ["Beaucoup d'outils existent déjà pour ce travail", "C'est le langage le plus rapide", "Les autres calculent moins juste"], "Ses bibliothèques savent lire les données et tracer des graphiques, ce qui fait gagner du temps."),
        qcm("Le fichier CSS d'un site ne se charge pas. Que devient le bouton « Acheter » ?", ["Il s'affiche avec un style ordinaire", "Il disparaît de la page", "Il s'affiche, mais son texte est effacé"], "HTML a déjà placé le bouton. Le navigateur lui donne alors son apparence par défaut."),
        qcm("Une équipe connaît bien Python. Pourquoi hésiterait-elle à prendre un langage plus rapide, mais inconnu ?", ["Elle devrait d'abord l'apprendre, puis l'entretenir", "Un langage rapide calcule moins juste", "Un nouveau langage effacerait l'ancien code"], "Les personnes qui écrivent et entretiennent le code comptent autant que la vitesse."),
      ],
      rappels: [
        qcm("« Donner les livres publiés après 2010. » Quel type de langage exprime directement cette demande ?", ["Un langage déclaratif, comme SQL", "Un langage impératif, comme C", "Un langage de mise en forme, comme CSS"], "La phrase décrit le résultat voulu, sans dire comment parcourir les livres."),
        qcm("Un ami veut apprendre « le meilleur langage ». Quelle question lui poser d'abord ?", ["Pour quel projet ?", "Sur quelle marque d'ordinateur ?", "Avec quelle vitesse de frappe ?"], "Un langage convient plus ou moins bien selon le travail, l'endroit où il s'exécute et les outils disponibles."),
      ],
      sources: [["Apprendre le développement web, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development"], ["Programmation déclarative", "https://fr.wikipedia.org/wiki/Programmation_d%C3%A9clarative"]],
    },
    {
      id: "variables", titre: "Les variables et les types",
      cadre: "Un programme manipule des valeurs, comme un prix, un nom ou une température. Dans la mémoire, ce ne sont que des bits. Le code doit donc dire comment retrouver chaque valeur et ce qu'il est permis d'en faire. Le reste, comme l'unité de mesure, n'est connu que des personnes.",
      notions: [
        ["Variable", "", "Un nom associé à une valeur."],
        ["Type", "", "La nature d'une valeur, qui fixe les opérations possibles."],
        ["int, float", "« integer », « floating point »", "Un nombre entier, un nombre à virgule."],
        ["str", "« string », chaîne de caractères", "Un texte, écrit entre guillemets."],
        ["bool", "de George Boole, mathématicien", "Vrai ou faux."],
      ],
      question: "Comment un programme sait-il ce que représente une valeur ?",
      recit: [
        { titre: "Le programme connaît un nom et un type" },
        "Pour une machine, 100 est un nombre, qu'il s'agisse de kilos, de mètres ou d'euros. Un débutant pense souvent que l'ordinateur « sait » de quoi il parle. Il connaît seulement ce que le code lui indique.",
        "Le code lui donne un nom, pour retrouver la valeur, et un type, pour savoir quelles opérations sont possibles. L'unité reste l'affaire des personnes qui écrivent le programme.",
        { titre: "Un nom permet de retrouver la valeur" },
        "Une **variable** est un nom associé à une valeur. En Python, `carburant = 100` associe la valeur 100 au nom `carburant`. Le signe `=` donne un ordre : calculer ce qui est à droite, puis l'associer au nom de gauche.",
        "Voici une sonde imaginaire qui allume deux fois ses moteurs.",
        {
          exemple: {
            moule: "table", titre: "Le carburant de la sonde",
            tete: ["Ligne exécutée", "Valeur"],
            lignes: [["`carburant = 100`", "**100**"], ["`carburant = carburant - 30`", "**70**"], ["`carburant = carburant - 20`", "**50**"]],
          },
        },
        "La deuxième ligne n'aurait pas de sens en mathématiques. Python lit d'abord l'ancienne valeur, 100, et en retire 30. Il associe ensuite le résultat au même nom, qui ne désigne plus 100.",
        { pratique: { titre: "Prédire la valeur", ...qcm("Qu'affiche ce programme ?", ["15", "10", "prix + 5"], "La partie droite est calculée avec l'ancienne valeur, 10. Le résultat est ensuite associé à `prix`.", "prix = 10\nprix = prix + 5\nprint(prix)") } },
        { titre: "Un type indique les opérations possibles" },
        "Retirer 30 au nombre 100 a un sens, mais pas au mot « plein ». Chaque valeur a donc un **type**. En Python, les plus courants sont `int` pour un entier, `float` pour un nombre à virgule, `str` pour un texte et `bool` pour vrai ou faux.",
        "Des guillemets transforment un nombre en texte. Le signe `+` ne produit alors plus le même résultat.",
        {
          exemple: {
            moule: "table", titre: "Le signe + selon les types",
            tete: ["Code", "Résultat", "Explication"],
            lignes: [["`2 + 3`", "**5**", "Deux nombres s'additionnent"], ['`"2" + "3"`', "**23**", "Deux textes se mettent bout à bout"], ['`"2" + 3`', "**TypeError**", "Python refuse de mélanger les deux"]],
          },
        },
        "La dernière erreur rend service, car elle arrête le programme avant qu'un résultat faux ne se propage.",
        { pratique: { titre: "Le bon type", ...qcm("Quel type convient à un numéro de téléphone comme 06 12 34 56 78 ?", ["Du texte", "Un entier", "Un nombre à virgule"], "Un numéro de téléphone ne sert pas à calculer, et un entier perdrait le zéro du début.") } },
        { titre: "Le type ne dit rien de l'unité" },
        "Le type annonce que 100 est un nombre. Il ne dit pas si ce nombre compte des mètres, des euros ou des newtons. Quand deux programmes n'emploient pas la même unité, toutes les opérations restent permises et le résultat est faux.",
        { cas: { titre: "La sonde Mars Climate Orbiter", texte: "En septembre 1999, cette sonde devait survoler Mars à 226 kilomètres. Selon les calculs, elle est passée à 57 kilomètres. Le contact a été perdu.\n\nSur Terre, un logiciel donnait l'effet des moteurs dans une unité fondée sur la livre-force. Un autre lisait ces nombres comme s'ils étaient fondés sur le newton. Aucun message d'erreur n'est apparu." } },
        "Voici le même malentendu avec une force de 100.",
        { exemple: { moule: "figure", titre: "Un nombre juste, mal compris", vue: deuxUnites() } },
        "Une livre-force vaut environ 4,45 newtons, donc le second logiciel aurait dû lire 445. L'effet des moteurs était sous-estimé plus de quatre fois. L'écart s'est accumulé pendant le voyage.",
        "Un nom de variable peut rendre l'unité visible. Une personne qui compte en livres-force a une chance de remarquer le problème si elle lit `poussee_newtons`. Le nom `poussee` l'oblige à deviner.",
      ],
      retenir: "Un programme ne sait pas ce qu'une valeur représente. Il connaît seulement ce que le code lui indique, un nom et un type.\n\nUne **variable** est un nom associé à une valeur, pour la retrouver et la modifier. Le **type** indique la nature de cette valeur, comme un nombre ou un texte, et donc les opérations possibles. Deux nombres, 2 et 3, s'additionnent et donnent 5. Deux textes, « 2 » et « 3 », se mettent bout à bout et donnent « 23 ».\n\nEn général, le type ne dit rien de l'unité. Une sonde a été perdue près de Mars parce qu'un logiciel a confondu livres-force et newtons. Un nom précis, comme `poussee_newtons`, aide à éviter cette erreur.",
      quiz: [
        qcm("Qu'affiche ce programme ?", ["7", "3", "10"], "`b` reçoit la valeur qu'avait `a` à ce moment-là, 7. Changer `a` ensuite ne modifie pas `b`.", "a = 7\nb = a\na = 3\nprint(b)"),
        qcm('Que donne `"4" + "4"` en Python ?', ["Le texte 44", "Le nombre 8", "Une erreur de type"], "Les guillemets indiquent du texte. Deux textes se mettent bout à bout."),
        qcm("Un programme stocke la durée d'un film. Quel nom évite le mieux une erreur d'unité ?", ["duree_minutes", "duree_du_film", "duree_type_int"], "L'unité se voit à chaque utilisation. Savoir que la valeur est un entier ne dit pas si elle est en minutes."),
        qcm("Un formulaire enregistre l'âge « 12 » sous forme de texte. Que donne `\"12\" + 5` en Python ?", ["Une erreur", "Le nombre 17", "Le texte 125"], "Python refuse d'ajouter un nombre à un texte. Il faut d'abord convertir « 12 » en nombre."),
        qcm("Une variable `score` vaut 40, puis Python exécute `score = score + 2`. Que contient-elle ?", ["Le nombre 42", "Les nombres 40 et 42", "Une erreur, car 40 et 42 diffèrent"], "Le signe `=` donne un ordre. Le nom désigne maintenant le nouveau résultat."),
        qcm("Une valeur ne peut être que vraie ou fausse, comme « carte bloquée ». Quel type Python convient ?", ["`bool`", "`str`", "`float`"], "`bool` a deux valeurs, `True` pour vrai et `False` pour faux."),
      ],
      rappels: [
        qcm("Un site additionne une distance en miles et une autre en kilomètres. Python signale-t-il le problème ?", ["Non, il voit deux nombres", "Oui, les unités sont différentes", "Oui, mais seulement pour de grandes distances"], "Le type indique qu'il s'agit de nombres. L'unité doit être rendue visible par la personne qui écrit, par exemple dans le nom."),
        qcm("Un code postal comme 01000 perd son zéro et s'affiche 1000. Quelle est la cause probable ?", ["Il est enregistré comme un nombre entier", "Il est enregistré comme un texte", "Son nom est trop court"], "Un nombre entier n'a pas de zéro au début. Un code postal ne sert pas à calculer, donc le texte convient mieux."),
      ],
      sources: [["Mars Climate Orbiter, par la NASA (en anglais)", "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1998-073A"], ["L'erreur d'unité, dans le détail (en anglais)", "https://en.wikipedia.org/wiki/Mars_Climate_Orbiter"], ["Introduction à Python", "https://docs.python.org/fr/3/tutorial/introduction.html"]],
    },
    {
      id: "conditions", titre: "Les conditions",
      cadre: "Un programme ne fait pas la même chose dans toutes les situations. Il ouvre un compte si le mot de passe est juste, et affiche un refus sinon. Ces choix sont écrits à l'avance, sous forme de questions auxquelles la machine répond par vrai ou faux.",
      notions: [
        ["Condition", "", "Une question dont la réponse est vraie ou fausse."],
        ["if, else", "« si », « sinon »", "Les deux chemins possibles."],
        ["elif", "contraction de « else if »", "Une question de plus, posée si les précédentes sont fausses."],
        ["and, or, not", "« et », « ou », « non »", "Les mots qui combinent ou inversent des réponses."],
      ],
      question: "Comment un programme choisit-il entre deux actions, sans personne pour décider ?",
      recit: [
        { titre: "Une décision est une question préparée à l'avance" },
        "Un programme pose une question dont la réponse est vraie ou fausse, comme : le solde atteint-il 50 € ? La suite est déjà écrite pour chacune des deux réponses.",
        "Dire que la machine « décide » est donc un raccourci. Le choix a été fait par la personne qui a écrit le programme. La machine compare deux valeurs et suit le chemin prévu.",
        { cas: { titre: "Il manque un centime", texte: "Dans cet exemple inventé, un distributeur refuse un retrait de 50 €, alors qu'il reste 49,99 € sur le compte.\n\nUn employé de banque aurait peut-être tenu compte de la situation. La machine compare les deux nombres. Elle ne sait ni pourquoi l'argent est demandé, ni combien la différence est petite." } },
        { titre: "Les mots if et else ouvrent deux chemins" },
        "Une question à laquelle répond vrai ou faux s'appelle une **condition**. En Python, `if` veut dire « si » et `else` veut dire « sinon ». Les lignes décalées vers la droite appartiennent à chaque cas, et un seul des deux s'exécute.",
        {
          exemple: {
            moule: "curseurs", titre: "Un retrait de 50 €",
            etat: { solde: 49 },
            reglages: [{ nom: "Solde du compte", cle: "solde", min: 40, max: 60, format: (v) => v + " €" }],
            vue: ({ solde }) => { const ok = solde >= 50; return `<pre class="code suivi"><code><span class="on">if solde &gt;= 50:</span><span class="${ok ? "on" : ""}">    print("Voici 50 €")</span><span class="${ok ? "" : "on"}">else:</span><span class="${ok ? "" : "on"}">    print("Solde insuffisant")</span></code></pre><div style="margin-top:1rem">${grand(ok ? "Voici 50 €" : "Solde insuffisant", `${solde} ≥ 50 est ${ok ? "vrai" : "faux"}.`)}</div>`; },
          },
        },
        "Avec 49 €, la condition est fausse et le programme suit la partie `else`. À 50 € exactement, elle devient vraie, car `>=` signifie « supérieur ou égal ». Avec `>`, « strictement supérieur », ce même solde serait refusé.",
        { pratique: { titre: "Suivre le bon chemin", ...qcm("Qu'affiche ce programme ?", ["Veste", "Manteau", "Manteau, puis Veste"], "`12 < 10` est faux. Python ignore la première partie et exécute celle de `else`.", "temperature = 12\n\nif temperature < 10:\n    print(\"Manteau\")\nelse:\n    print(\"Veste\")") } },
        { titre: "Le mot elif ajoute d'autres questions" },
        "Le distributeur vérifie aussi le code de la carte. Le mot `elif`, contraction de « else if », ajoute autant de cas que nécessaire. Python pose les questions de haut en bas et s'arrête à la première réponse vraie.",
        { exemple: { moule: "figure", titre: "Deux questions avant les billets", vue: questionsDuDistributeur() } },
        "L'ordre des questions change le résultat. Une personne qui se trompe de code n'apprend rien sur le solde, car la seconde question n'est pas posée.",
        { pratique: { titre: "L'ordre compte", ...qcm("Une note de 18 devrait afficher « Excellent ». Pourquoi ce programme affiche-t-il « Réussi » ?", ["La première condition vraie arrête les questions", "Le nombre 18 n'est pas supérieur à 16", "Python choisit la dernière ligne"], "`18 >= 10` est déjà vrai. La condition la plus exigeante doit être posée en premier.", "if note >= 10:\n    print(\"Réussi\")\nelif note >= 16:\n    print(\"Excellent\")") } },
        { titre: "Les mots and et or réunissent deux questions" },
        "Deux vérifications peuvent tenir dans une seule condition. Avec `and`, elle est vraie si les deux parties sont vraies. Avec `or`, une seule partie vraie permet de continuer. Le mot `not` inverse une réponse.",
        {
          exemple: {
            moule: "table", titre: "Donner les billets ?",
            tete: ["Code juste", "Solde suffisant", "`and`", "`or`"],
            lignes: [["oui", "oui", "**vrai**", "**vrai**"], ["oui", "non", "faux", "**vrai**"], ["non", "oui", "faux", "**vrai**"], ["non", "non", "faux", "faux"]],
          },
        },
        "Le distributeur exige un code juste et un solde assez élevé, donc `and`. Avec `or`, la troisième ligne donnerait des billets à un voleur qui ignore le code.",
        "En français, « et » peut tromper. « La réduction s'applique aux étudiants et aux retraités » concerne deux groupes. Une personne appartient à l'un ou à l'autre, donc le programme utilise `or`.",
        { pratique: { titre: "Écrire la règle", ...qcm("L'entrée est gratuite pour les enfants et les étudiants. Quelle condition convient ?", ["`enfant or etudiant`", "`enfant and etudiant`", "`not etudiant`"], "Appartenir à l'un des deux groupes donne droit à la gratuité. Avec `and`, il faudrait appartenir aux deux.") } },
      ],
      retenir: "Un programme ne juge pas une situation. Il pose une question dont la réponse est vraie ou fausse, une **condition**, puis il suit le chemin que quelqu'un a écrit pour cette réponse.\n\nEn Python, `if` veut dire « si », `elif` « sinon, si » et `else` « sinon ». Quand il y a plusieurs questions, Python les pose de haut en bas et s'arrête à la première réponse vraie. Leur ordre peut donc changer le résultat.\n\nDeux questions peuvent être réunies. Avec `and`, les deux réponses doivent être vraies, comme le bon code et un solde assez élevé. Avec `or`, une seule réponse vraie permet de continuer.",
      quiz: [
        qcm("Un musée est gratuit pour les moins de 18 ans. Une visiteuse a exactement 18 ans. Que vaut `age < 18` ?", ["Faux", "Vrai", "Une erreur"], "`<` veut dire « strictement inférieur ». Pour inclure 18, il faudrait écrire `<=`."),
        qcm("Qu'affiche ce programme ?", ["Manteau", "Pull", "Manteau, puis Pull"], "`3 < 10` est vrai, donc le premier cas s'exécute. Les questions suivantes ne sont pas posées.", "temp = 3\nif temp < 10:\n    print(\"Manteau\")\nelif temp < 18:\n    print(\"Pull\")"),
        qcm("L'entrée est gratuite avant 10 ans et après 70 ans. Quelle condition convient ?", ["`age < 10 or age > 70`", "`age < 10 and age > 70`", "`age > 10 and age < 70`"], "Une des deux situations donne la gratuité. Aucun âge n'est à la fois inférieur à 10 et supérieur à 70."),
        qcm("Une porte s'ouvre avec un badge valide, pendant les heures de travail seulement. Quel mot réunit les deux questions ?", ["`and`", "`or`", "`not`"], "Les deux réponses doivent être vraies pour ouvrir la porte."),
        qcm("Un distributeur refuse un client à qui il manque un centime. Où la décision a-t-elle été prise ?", ["Dans la règle écrite à l'avance par une personne", "Dans l'historique des retraits", "Dans un calcul fait au hasard"], "La machine compare le solde au montant et suit le chemin prévu dans le programme."),
        qcm("Dans une suite `if`, `elif`, `elif`, `else`, deux conditions sont vraies. Combien de cas s'exécutent ?", ["Un seul", "Deux", "Les quatre"], "Python s'arrête à la première condition vraie, même si une autre l'est aussi plus bas."),
      ],
      rappels: [
        qcm("Un parc accepte les enfants « à partir de 120 cm ». Quelle condition laisse entrer un enfant de 120 cm ?", ["`taille >= 120`", "`taille > 120`", "`taille == 121`"], "« À partir de » inclut la limite. `>` signifie « strictement supérieur » et refuserait 120."),
        qcm("Un site offre la livraison aux abonnés et aux nouveaux clients. Quelle condition faut-il écrire ?", ["`abonne or nouveau`", "`abonne and nouveau`", "`not abonne`"], "Appartenir à l'un des deux groupes donne droit à la livraison gratuite. `and` exigerait les deux."),
      ],
      sources: [["L'instruction if, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/controlflow.html"]],
    },
    {
      id: "boucles", titre: "Les boucles",
      cadre: "Un ordinateur répète la même action des millions de fois sans se fatiguer. Écrire cette action autant de fois serait impossible. Les langages permettent donc de l'écrire une seule fois, puis d'indiquer quand la refaire. Toute la difficulté est de prévoir l'arrêt.",
      notions: [
        ["Boucle", "", "Un bloc de code que le programme répète."],
        ["Tour", "", "Un passage dans ce bloc."],
        ["for", "« pour »", "La boucle qui fait un tour par élément d'une liste."],
        ["while", "« tant que »", "La boucle qui continue tant qu'une condition est vraie."],
        ["Boucle infinie", "", "Une boucle qui n'atteint pas sa fin."],
      ],
      question: "Comment répéter une action sans la réécrire, et en étant sûr de s'arrêter ?",
      recit: [
        { titre: "Une boucle répète un bloc de code" },
        "Répéter demande peu de travail à une machine. L'action est écrite une fois, et le programme y revient autant que nécessaire. Ce bloc répété s'appelle une **boucle**. Un passage dans le bloc est un tour.",
        "La difficulté est de prévoir l'arrêt. Il est parfois connu d'avance, comme la fin d'une liste de morceaux. Il dépend parfois du calcul en cours.",
        { titre: "La boucle for suit une liste" },
        "Un baladeur doit lire trois morceaux. La boucle `for`, « pour », répète son bloc une fois par élément. À chaque tour, la variable `morceau` désigne l'élément du moment.",
        {
          exemple: {
            moule: "figure", titre: "Un tour par morceau",
            vue: codeVue('liste = ["Aube", "Midi", "Soir"]\n\nfor morceau in liste:\n    print("Lecture :", morceau)\nprint("Fin")') + tableau(["Tour", "`morceau`", "Affichage"], [["1", "Aube", "Lecture : Aube"], ["2", "Midi", "Lecture : Midi"], ["3", "Soir", "Lecture : Soir"], ["Après", "", "Fin"]]),
          },
        },
        "La dernière ligne du code n'est pas décalée. Elle ne fait donc pas partie de la boucle et s'exécute une seule fois. Avec trois cents morceaux dans la liste, les lignes de la boucle seraient les mêmes.",
        { pratique: { titre: "Compter les tours", ...qcm("`range(4)` fournit 0, 1, 2 et 3. Combien de fois « Bip » s'affiche-t-il ?", ["4 fois", "3 fois", "5 fois"], "De 0 à 3, il y a quatre valeurs, donc quatre tours. Le dernier nombre n'est pas le nombre de tours.", "for i in range(4):\n    print(\"Bip\")") } },
        { titre: "La boucle while dépend d'une condition" },
        "Le baladeur affiche aussi la date, alors qu'il ne garde qu'un nombre de jours. Pour trouver l'année, il retire 365 jours, puis encore 365, aussi longtemps qu'il en reste assez.",
        "Le nombre de tours n'est pas connu d'avance. La boucle `while`, « tant que », répète son bloc tant que sa condition est vraie. Voici le 800ᵉ jour à partir de janvier 2005.",
        {
          exemple: {
            moule: "figure", titre: "Le 800ᵉ jour",
            vue: codeVue("jours = 800\nannee = 2005\n\nwhile jours > 365:\n    jours = jours - 365\n    annee = annee + 1") + tableau(["Moment", "`jours`", "`annee`", "Encore plus de 365 ?"], [["Départ", "800", "2005", "oui"], ["Après 1 tour", "435", "2006", "oui"], ["Après 2 tours", "70", "2007", "**non**"]]),
          },
        },
        "La réponse est le 70ᵉ jour de 2007. La boucle s'est arrêtée parce que chaque tour diminue `jours`. La condition finit donc par devenir fausse.",
        { titre: "Une boucle sans progrès ne s'arrête pas" },
        "Chaque tour doit rapprocher la boucle de sa fin. Si rien ne change pendant un tour, la condition garde la même valeur et le tour suivant sera identique. C'est une **boucle infinie**. Le programme travaille sans arrêt et n'avance plus.",
        { cas: { titre: "Des milliers de baladeurs bloqués", texte: "Le 31 décembre 2008, des milliers de Zune, un baladeur vendu par Microsoft, restent figés sur l'image de démarrage. Un petit morceau de code y calcule la date, et ce jour est le 366ᵉ de l'année.\n\nL'appareil refait le même calcul sans en sortir. Il redevient utilisable le lendemain, une fois la batterie vidée puis rechargée." } },
        "Le programme montré plus haut ignore les années bissextiles. Celui du Zune en tenait compte. Pour une année de 366 jours, il ne retirait ces jours que s'il en restait plus de 366. Le 31 décembre 2008, il en restait exactement 366.",
        { exemple: { moule: "figure", titre: "Le tour qui ne change rien", vue: boucleDuZune() } },
        "Rien n'a changé pendant ce tour, donc il recommence. Une longue boucle n'est pas forcément infinie. Il faut vérifier que chaque tour la fait avancer, y compris dans un cas rare comme le dernier jour d'une année bissextile.",
        { pratique: { titre: "Trouver l'oubli", ...qcm("Pourquoi ce compte à rebours ne s'arrête-t-il pas ?", ["`n` augmente au lieu de diminuer", "`print` n'accepte pas les nombres", "La condition est fausse dès le début"], "Le programme affiche 5, 6, 7 et ainsi de suite. Il faut écrire `n = n - 1`.", "n = 5\nwhile n > 0:\n    print(n)\n    n = n + 1") } },
      ],
      retenir: "Une **boucle** répète un bloc de code écrit une seule fois. Chaque passage dans ce bloc s'appelle un tour.\n\nLa boucle `for` fait un tour pour chaque élément d'une liste, par exemple chaque morceau de musique, et s'arrête après le dernier. La boucle `while` recommence tant qu'une condition est vraie, par exemple tant qu'il reste plus de 365 jours à compter.\n\nAvec `while`, chaque tour doit rapprocher la condition du moment où elle sera fausse. Sinon, la boucle tourne sans fin et le programme se bloque. En 2008, une erreur de ce genre a figé pendant une journée des milliers de baladeurs Zune.",
      quiz: [
        qcm("Un programme envoie un message à chaque personne d'une liste de contacts. Quelle boucle convient le mieux ?", ["`for`", "`while`", "Aucune, il faut un `if`"], "La liste est connue, donc `for` fait un tour par contact. `if` choisit un chemin sans répéter."),
        qcm("Qu'affiche ce programme ?", ["6", "3", "1, puis 3, puis 6"], "`total` vaut 1, puis 3, puis 6. L'affichage n'a lieu qu'une fois, après la boucle.", "total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)"),
        qcm("Un programme redemande un mot de passe jusqu'à ce qu'il soit juste. Quelle boucle convient ?", ["`while`, car le nombre d'essais est inconnu", "`for`, car il y a un seul mot de passe", "`for`, car les essais sont des nombres"], "La boucle continue tant que le mot de passe est faux."),
        qcm("Une boucle fait un million de tours, puis s'arrête. Est-ce une boucle infinie ?", ["Non, sa condition devient fausse", "Oui, elle est bien trop longue", "Oui, si le programme semble figé"], "Une boucle infinie ne se rapproche pas de sa fin. Une boucle longue avance à chaque tour."),
        qcm("Une boucle `for` reçoit une liste vide. Que se passe-t-il ?", ["Elle ne fait aucun tour", "Elle fait un tour, sans élément", "Elle tourne sans fin"], "Il n'y a aucun élément à parcourir, donc le programme passe à la suite."),
        qcm("Combien de fois « Fin » s'affiche-t-il ?", ["1 fois", "3 fois", "4 fois"], "La dernière ligne n'est pas décalée, donc elle ne fait pas partie de la boucle.", "for i in range(3):\n    print(\"Tour\")\nprint(\"Fin\")"),
      ],
      rappels: [
        qcm("Une playlist contient 300 morceaux. Combien de fois faut-il écrire l'instruction `lire` dans une boucle `for` ?", ["Une fois", "300 fois", "299 fois"], "Le bloc est écrit une fois, et la boucle y revient pour chaque morceau."),
        qcm("Une boucle vide un réservoir « tant qu'il reste de l'eau », mais oublie de retirer l'eau à chaque tour. Que se passe-t-il ?", ["Elle ne s'arrête pas", "Elle s'arrête après un tour", "Elle vide le réservoir deux fois plus vite"], "Rien ne change d'un tour à l'autre, donc la condition reste vraie. C'est une boucle infinie."),
      ],
      sources: [["L'erreur du Zune, expliquée avec son code (en anglais)", "https://techcrunch.com/2008/12/31/zune-bug-explained-in-detail/"], ["Les boucles, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/controlflow.html#for-statements"]],
    },
    {
      id: "fonctions", titre: "Les fonctions",
      cadre: "Un même calcul sert souvent à plusieurs endroits d'un programme. Le recopier fonctionne jusqu'au jour où il faut le corriger partout. Les langages permettent donc de lui donner un nom et de l'utiliser autant de fois que nécessaire. Il peut même servir à d'autres programmes.",
      notions: [
        ["Fonction", "", "Un morceau de code qui porte un nom."],
        ["Paramètre", "", "Une valeur que la fonction reçoit."],
        ["return", "« rendre »", "Le mot qui indique le résultat de la fonction."],
        ["Appel", "", "La ligne qui lance la fonction."],
        ["Bibliothèque", "", "Un ensemble de fonctions prêtes à l'emploi."],
      ],
      question: "Comment réutiliser un morceau de programme au lieu de le réécrire ?",
      recit: [
        { titre: "Un calcul peut porter un nom" },
        "Recopier un calcul fonctionne tant qu'il ne change pas. Le jour où il faut le corriger, chaque copie doit être retrouvée. Les langages actuels permettent d'écrire le calcul une fois, puis de l'utiliser par son nom. C'est une **fonction**.",
        "Une fonction reçoit des valeurs, fait son travail et rend souvent un résultat. Une caisse de magasin en a besoin tous les jours, par exemple pour calculer un prix soldé.",
        { titre: "Une fonction s'écrit une fois et s'appelle souvent" },
        "Le calcul d'un prix soldé reste le même d'un article à l'autre. Seuls le prix et la remise changent. Ces deux valeurs sont les **paramètres** de la fonction. Le mot `return` indique le résultat qu'elle rend.",
        { exemple: { moule: "figure", titre: "Une veste à 80 €, remise de 25 %", vue: codeVue("def prix_solde(prix, remise):\n    baisse = prix * remise / 100\n    return prix - baisse\n\nprix_solde(80, 25)") + machineASoldes() } },
        "Les trois premières lignes préparent la fonction sans rien calculer, ce qui surprend souvent. C'est l'**appel**, `prix_solde(80, 25)`, qui lance le calcul. Il donne 80 à `prix` et 25 à `remise`. Pour un pull à 40 € soldé de 10 %, `prix_solde(40, 10)` rend 36.",
        "Le mot `return` compte aussi. Sans lui, la fonction calcule bien la baisse, mais ne transmet pas le résultat. Python rend alors `None`, une valeur qui signifie « rien ».",
        { pratique: { titre: "Suivre un appel", ...qcm("Qu'affiche ce programme ?", ["10", "5", "double(5)"], "La fonction reçoit 5, rend 5 × 2, et `print` affiche ce résultat.", "def double(n):\n    return n * 2\n\nprint(double(5))") } },
        { titre: "Une seule correction change tous les résultats" },
        "L'intérêt d'une fonction apparaît quand la règle change. Dans cet exemple, le taux de TVA passe de 20 % à 10 %. Une flèche signale chaque ligne à corriger.",
        {
          exemple: {
            moule: "cas", titre: "Quand la TVA change",
            cas: [
              { nom: "Calcul recopié", vue: codeVue("livre  = 12 * 1.20    ←\nstylo  = 3 * 1.20     ←\ncahier = 5 * 1.20     ←\nsac    = 40 * 1.20    ←"), dit: "Quatre lignes sont à corriger. Une seule ligne oubliée fausse la facture." },
              { nom: "Avec une fonction", vue: codeVue("def avec_tva(prix):\n    return prix * 1.20  ←\n\nlivre  = avec_tva(12)\nstylo  = avec_tva(3)\ncahier = avec_tva(5)\nsac    = avec_tva(40)"), dit: "Une seule ligne est à corriger, et les quatre prix changent." },
            ],
          },
        },
        "Quatre corrections restent possibles à la main. Dans un logiciel où la même règle apparaît deux cents fois, le risque d'en oublier une devient très élevé.",
        { titre: "Une bibliothèque réunit des fonctions partagées" },
        "Avec un nom clair, `avec_tva(12)` se comprend sans lire l'intérieur de la fonction. Elle peut donc servir à d'autres personnes. Un ensemble de fonctions prêtes à l'emploi s'appelle une **bibliothèque**.",
        { cas: { titre: "L'armoire de Cambridge", texte: "À Cambridge, en 1951, une armoire contient 87 calculs déjà écrits et vérifiés pour l'ordinateur EDSAC. Chacun est perforé sur une courte bande de papier. Une personne qui a besoin d'une racine carrée copie la bande dans son propre programme.\n\nCette armoire est déjà une bibliothèque. Aujourd'hui, un nom remplace la copie." } },
        { exemple: { moule: "figure", titre: "Une racine carrée, déjà écrite", vue: codeVue("import math\n\nmath.sqrt(49)") + grand("7.0"), dit: "La première ligne ouvre la bibliothèque de mathématiques de Python. La seconde appelle sa fonction `sqrt`, de l'anglais « square root », racine carrée." } },
        "Pour utiliser `sqrt`, il faut connaître son nom, ses paramètres et son résultat. La méthode de calcul reste à l'intérieur de la bibliothèque. Contrairement à la bande de papier, rien n'est recopié dans le programme.",
        { pratique: { titre: "Bien nommer", ...qcm("Quel nom convient à une fonction qui vérifie si une adresse e-mail est valide ?", ["`email_est_valide`", "`fonction_numero_2`", "`faire_email_et_autres`"], "Le nom annonce la question posée. La réponse sera vraie ou fausse.") } },
      ],
      retenir: "Une **fonction** est un morceau de code qui porte un nom. Elle est écrite une seule fois, puis utilisée par ce nom autant de fois que nécessaire.\n\nElle reçoit des valeurs, ses **paramètres**, et rend un résultat grâce au mot `return`. Une fonction qui calcule un prix soldé reçoit par exemple 80 € et une remise de 25 %, et rend 60 €. Elle ne s'exécute que lorsqu'elle est appelée.\n\nQuand la règle change, une seule correction met à jour tous les résultats. Un code recopié obligerait à corriger chaque copie. Un ensemble de fonctions écrites pour être partagées s'appelle une **bibliothèque**.",
      quiz: [
        qcm("Un programme définit une fonction `saluer`, mais ne l'appelle nulle part. Que fait-elle ?", ["Rien, elle attend un appel", "Elle s'exécute une fois au démarrage", "Elle provoque une erreur"], "`def` prépare la fonction. Son contenu s'exécute au moment d'un appel."),
        qcm("Une fonction calcule un total, mais n'a pas de `return`. Que rend-elle ?", ["`None`, qui signifie « rien »", "Le total qu'elle vient de calculer", "Zéro, la valeur par défaut"], "Le résultat reste à l'intérieur de la fonction, car rien ne demande de le transmettre."),
        qcm("Le même calcul de frais est recopié dans cinq pages d'un site. Quel est le risque principal ?", ["Corriger une copie et oublier les autres", "Obtenir un site cinq fois plus lent", "Dépasser le nombre de lignes autorisé"], "Une fonction garde la règle à un seul endroit."),
        qcm("Qu'affiche ce programme ?", ["7", "6", "12"], "L'appel intérieur reçoit 5 et rend 6. L'autre reçoit ce 6 et rend 7.", "def plus_un(n):\n    return n + 1\n\nprint(plus_un(plus_un(5)))"),
        qcm("Dans l'appel `aire(3, 4)`, la fonction est définie par `def aire(l, h):`. Que vaut `h` ?", ["4", "3", "12"], "Les valeurs sont données dans l'ordre des paramètres. `l` reçoit 3 et `h` reçoit 4."),
        qcm("Un programme a besoin d'une racine carrée. Pourquoi utiliser `math.sqrt` au lieu d'écrire le calcul ?", ["Il est déjà écrit et vérifié par d'autres", "Python interdit d'écrire ce calcul", "Une bibliothèque ne contient pas d'erreur"], "Réutiliser un code éprouvé fait gagner du temps. Une bibliothèque peut tout de même contenir des erreurs."),
      ],
      rappels: [
        qcm("Une recette de vinaigrette est recopiée dans vingt fiches, puis change. Quelle idée de programmation éviterait vingt corrections ?", ["Écrire la recette une fois et l'appeler par son nom", "Répéter la recette dans une boucle", "Donner un type à la recette"], "C'est le principe d'une fonction. Une seule correction met à jour tous les endroits qui l'utilisent."),
        qcm("`convertir(20)` rend 68, et `convertir(100)` rend 212. Qu'est-ce qui change entre les deux appels ?", ["La valeur du paramètre", "Le code de la fonction", "Le nom de la fonction"], "La fonction garde le même calcul. Elle reçoit une autre valeur, donc elle rend un autre résultat."),
      ],
      sources: [["L'EDSAC et ses 87 sous-programmes (en anglais)", "https://en.wikipedia.org/wiki/EDSAC"], ["Définir une fonction, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/controlflow.html#defining-functions"]],
    },
    {
      id: "listes", titre: "Les listes et les dictionnaires",
      cadre: "Un programme garde rarement une seule valeur. Il suit les morceaux d'une playlist, les contacts d'un téléphone ou les produits d'un magasin. Ces valeurs se rangent ensemble, sous un seul nom. Il faut alors choisir comment en retrouver une, par sa place ou par son nom.",
      notions: [
        ["Liste", "", "Des valeurs gardées dans l'ordre."],
        ["Indice", "", "Le numéro d'une valeur dans une liste, compté à partir de 0."],
        ["Dictionnaire", "", "Des valeurs retrouvées par un nom."],
        ["Clé", "", "Le nom qui mène à une valeur du dictionnaire."],
      ],
      question: "Comment ranger plusieurs valeurs pour les retrouver sans erreur ?",
      recit: [
        { titre: "Deux rangements répondent à deux questions" },
        "Créer une variable par valeur devient pénible dès qu'il y en a beaucoup. Il vaut mieux les réunir sous un seul nom, puis choisir comment en retrouver une.",
        "Deux questions sont possibles. « Qu'y a-t-il au premier étage ? » porte sur une place. « Quel est le numéro de Zoé ? » porte sur un nom. La liste sert à la première question et le dictionnaire à la seconde.",
        { titre: "La liste retrouve une valeur par sa place" },
        "Une **liste** garde des valeurs dans l'ordre, comme les étages d'un immeuble. Chacune a un numéro, son **indice**. Il commence à 0, car il compte les pas à faire depuis le début. Il faut zéro pas pour atteindre la première valeur et un pas pour la deuxième.",
        { cas: { titre: "Le premier étage", texte: "Une visiteuse américaine cherche la cafétéria, au premier étage. Chez elle, le premier étage est au niveau de la rue. Elle appuie donc sur 0 et arrive à l'accueil.\n\nEn France, le niveau de la rue est le rez-de-chaussée, souvent noté 0. De nombreux langages numérotent leurs listes comme cet ascenseur." } },
        { exemple: { moule: "figure", titre: "Une liste de quatre étages", vue: immeuble() } },
        "`etages[1]` donne donc « cafétéria », le deuxième élément. Avec quatre valeurs, le dernier indice est 3. Demander `etages[4]` arrête le programme avec une erreur, `IndexError`. Cet écart d'une unité est un piège très courant.",
        "Python accepte aussi `etages[-1]` pour le dernier élément. Une liste peut grandir : après `etages.append(\"toit\")`, l'indice 4 existe.",
        { pratique: { titre: "Le deuxième élément", ...qcm("Qu'affiche ce programme ?", ["thé", "café", "eau"], "« café » porte l'indice 0 et « thé » l'indice 1.", "boissons = [\"café\", \"thé\", \"eau\"]\nprint(boissons[1])") } },
        { titre: "Le dictionnaire retrouve une valeur par son nom" },
        "Dans un répertoire téléphonique, personne ne sait que Zoé est le contact numéro 212. Avec une liste sans ordre particulier, le programme lirait les noms un par un jusqu'au bon.",
        "Un **dictionnaire** associe chaque nom, sa **clé**, à une valeur. Python calcule un emplacement à partir de la clé, puis va directement à cet endroit.",
        { exemple: { moule: "figure", titre: "Deux recherches du numéro de Zoé", vue: deuxRecherches() + codeVue('numeros = {\n  "Zoé": "06 39 98 00 12"\n}\n\nnumeros["Zoé"]') } },
        "Avec quatre contacts, l'écart ne se voit pas. Avec un million, la liste peut demander un million de lectures. Le dictionnaire en demande en général une ou quelques-unes.",
        { pratique: { titre: "Lire une fiche", ...qcm("Comment obtenir l'âge de Zoé ?", ['`fiche["age"]`', "`fiche[1]`", '`fiche["31"]`'], "La valeur se demande par sa clé. Ce dictionnaire n'a pas de clé `1`.", 'fiche = {"nom": "Zoé", "age": 31}') } },
        { titre: "La question posée guide le choix" },
        "Pour savoir quel élément vient après un autre, une liste convient. Pour savoir quelle valeur correspond à un nom, un dictionnaire convient mieux.",
        "Les deux peuvent s'emboîter. Une playlist est une liste, car l'ordre des morceaux compte. Chaque morceau peut y être un dictionnaire, avec son titre, son artiste et sa durée.",
      ],
      retenir: "Une liste et un dictionnaire gardent plusieurs valeurs sous un seul nom. Le choix dépend de la façon de les retrouver, par leur place ou par leur nom.\n\nUne **liste** garde les valeurs dans l'ordre. Chacune a un numéro, l'**indice**, qui commence à 0. Dans une liste de quatre éléments, le premier porte donc le numéro 0 et le dernier le numéro 3.\n\nUn **dictionnaire** associe une valeur à un nom, sa **clé**. Le nom « Zoé » mène par exemple à son numéro de téléphone. Python va directement à la bonne valeur, alors qu'il pourrait devoir lire toute une liste. La liste convient quand l'ordre compte, et le dictionnaire quand la recherche se fait par nom.",
      quiz: [
        qcm("Une course compte 10 concurrents, rangés dans une liste par ordre d'arrivée. Quel indice a le dernier ?", ["9", "10", "1"], "Le premier porte l'indice 0, donc le dixième porte l'indice 9."),
        qcm("Un magasin veut trouver un prix à partir d'un code-barres. Quel rangement convient ?", ["Un dictionnaire", "Une liste", "Une variable par article"], "Le code-barres est la clé et le prix est la valeur."),
        qcm("Un programme doit afficher les étapes d'une recette, l'une après l'autre. Quel rangement convient ?", ["Une liste", "Un dictionnaire", "Une seule variable"], "L'ordre des étapes compte, et la liste garde cet ordre."),
        qcm("Que contient `notes` à la fin ?", ["`[12, 15, 9]`", "`[9, 12, 15]`", "`[12, 15]`"], "`append` ajoute un élément à la fin de la liste, sans la trier.", "notes = [12, 15]\nnotes.append(9)"),
        qcm("Que donne `jours[3]` ?", ["Une erreur", "mercredi", "lundi"], "La liste a trois éléments, d'indices 0, 1 et 2. L'indice 3 n'existe pas.", "jours = [\"lundi\", \"mardi\",\n         \"mercredi\"]"),
        qcm("Pourquoi un dictionnaire trouve-t-il un nom plus vite qu'une longue liste ?", ["Il calcule l'emplacement à partir de la clé", "Il contient moins de valeurs qu'une liste", "Il lit tous les noms en même temps"], "Une liste sans ordre se lit élément par élément, jusqu'au bon."),
      ],
      rappels: [
        qcm("Une liste contient les douze mois de l'année, en commençant par janvier. Quel indice donne mars ?", ["2", "3", "4"], "Janvier porte l'indice 0, février 1 et mars 2."),
        qcm("Une école veut retrouver un élève à partir de son numéro de badge. Quel rangement répond le plus directement ?", ["Un dictionnaire, avec le badge comme clé", "Une liste, dans l'ordre d'inscription", "Une liste, dans l'ordre alphabétique"], "La recherche part d'un nom ou d'un code. Le dictionnaire mène de cette clé à la fiche de l'élève."),
      ],
      sources: [["Les listes et les dictionnaires, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/datastructures.html"], ["Table de hachage", "https://fr.wikipedia.org/wiki/Table_de_hachage"]],
    },
    {
      id: "classes", titre: "Les classes et les objets",
      cadre: "Beaucoup de programmes suivent des choses semblables, comme des vélos, des comptes ou des ennemis dans un jeu. Elles se décrivent de la même façon, mais chacune change de son côté. Il faut donc écrire la description une seule fois et garder les valeurs de chacune à part.",
      notions: [
        ["Classe", "", "La description commune à une sorte de chose."],
        ["Objet", "", "Une chose précise, créée à partir d'une classe."],
        ["Attribut", "", "Une valeur gardée par un objet."],
        ["Méthode", "", "Une action d'un objet, écrite comme une fonction."],
      ],
      question: "Comment représenter des choses semblables qui changent chacune de leur côté ?",
      recit: [
        { titre: "Un modèle décrit, des objets existent" },
        "Les vélos d'un service de location ont tous un numéro et une batterie, et tous peuvent rouler. Le programme écrit cette description une seule fois, dans une **classe**. Il crée ensuite les vélos à partir d'elle. Chaque vélo créé est un **objet**.",
        "La classe ressemble à un emporte-pièce. Il donne la même forme à tous les biscuits, et chacun reçoit ensuite son propre glaçage. La comparaison a une limite. L'emporte-pièce ne fournit que la forme, alors que la classe contient aussi le code qui fait rouler les vélos.",
        "L'idée vient de Simula, un langage conçu à Oslo dans les années 1960 pour simuler des situations réelles. C++, Java, Python et beaucoup d'autres langages l'ont reprise.",
        { titre: "La classe réunit les valeurs et les actions" },
        "Un dictionnaire pourrait garder le numéro et la batterie. Le calcul qui vide la batterie se trouverait alors ailleurs dans le programme. Une classe garde les deux au même endroit.",
        {
          exemple: {
            moule: "figure", titre: "La description d'un vélo", vue: codeVue("class Velo:\n    def __init__(self, numero):\n        self.numero = numero\n        self.batterie = 100\n\n    def rouler(self, km):\n        self.batterie -= 2 * km"),
            etapes: [
              "`class Velo` donne un nom à la description.",
              "`__init__` prépare chaque nouveau vélo, avec son numéro et une batterie pleine.",
              "`rouler` est une action. Elle retire 2 % de batterie par kilomètre, une valeur choisie pour l'exemple.",
            ],
          },
        },
        "Les valeurs gardées par un objet s'appellent des **attributs**. Ses actions s'appellent des **méthodes**, et ce sont des fonctions rangées dans la classe. Le mot `self` désigne le vélo concerné, donc `self.batterie` est la batterie de ce vélo-là.",
        { titre: "Chaque objet garde ses propres valeurs" },
        "Écrire la classe ne crée aucun vélo. C'est `Velo(12)` qui en crée un, avec le numéro 12.",
        { cas: { titre: "Deux vélos à la même station", texte: "Deux vélos électriques sortent de la même usine et portent les numéros 12 et 47. Ce matin, le vélo 12 a parcouru 10 kilomètres, et le vélo 47 n'a pas bougé.\n\nLeur description est la même. Le programme du service, imaginaire, garde pourtant une batterie pour chacun." } },
        {
          exemple: {
            moule: "figure", titre: "Le trajet du vélo 12", vue: codeVue("a = Velo(12)\nb = Velo(47)\na.rouler(10)") + deuxVelos(),
          },
        },
        "Le point relie un objet à ce qu'il contient. `a.rouler(10)` demande au vélo 12 de parcourir 10 kilomètres, et sa batterie descend à 80 %. La batterie du vélo 47 reste pleine. Les deux objets partagent la même description, mais pas les mêmes valeurs.",
        { pratique: { titre: "Le bon vélo", ...qcm("Après ces lignes, que vaut `b.batterie` ?", ["90", "100", "70"], "Seul le trajet de 5 kilomètres concerne `b`, donc 100 - 2 × 5 = 90.", "a = Velo(12)\nb = Velo(47)\na.rouler(10)\nb.rouler(5)") } },
        { titre: "Un objet peut en contenir d'autres" },
        "La station a elle aussi des valeurs et des actions, donc sa propre classe. L'un de ses attributs est la liste de ses vélos.",
        {
          exemple: {
            moule: "figure", titre: "Une station et ses vélos", vue: codeVue("class Station:\n    def __init__(self):\n        self.velos = []\n\n    def prets(self):\n        n = 0\n        for velo in self.velos:\n            if velo.batterie > 20:\n                n += 1\n        return n"),
          },
        },
        "`station.prets()` compte les vélos dont la batterie dépasse 20 %. La personne qui écrit cette ligne n'a pas besoin de savoir comment une batterie se vide, car ce calcul reste dans la classe `Velo`.",
        { pratique: { titre: "Où ranger l'action ?", ...qcm("Le service veut pouvoir recharger un vélo. Où écrire cette action ?", ["Dans une méthode de la classe `Velo`", "Dans une fonction recopiée pour chaque vélo", "Dans un attribut de la station"], "L'action modifie la batterie d'un vélo. Écrite dans la classe, elle existe pour tous les vélos.") } },
      ],
      retenir: "Une **classe** décrit une sorte de chose, par exemple un vélo en libre-service. Un **objet** est une chose précise, créée à partir de cette description, comme le vélo 12 ou le vélo 47.\n\nLa classe réunit des valeurs, les **attributs**, comme le numéro et la batterie, et des actions, les **méthodes**, comme rouler. Une méthode est une fonction rangée dans une classe.\n\nChaque objet garde ses propres valeurs. Quand le vélo 12 roule, sa batterie baisse et celle du vélo 47 ne change pas. Un objet peut aussi en contenir d'autres, comme une station qui contient plusieurs vélos.",
      quiz: [
        qcm("Un jeu affiche cinquante ennemis du même genre, avec des points de vie différents. Combien de classes faut-il au minimum ?", ["Une", "Cinquante", "Cinquante et une"], "Une seule description permet de créer cinquante objets, qui gardent chacun leurs points de vie."),
        qcm("Deux vélos sont créés à partir de la même classe, puis l'un roule. Que devient la batterie de l'autre ?", ["Elle reste la même", "Elle baisse aussi, car la classe est commune", "Elle revient à 100 %"], "Les objets partagent la description, mais chacun garde ses propres valeurs."),
        qcm("Un programme contient `class Velo:` et rien d'autre. Combien de vélos existent ?", ["Aucun", "Un seul", "Une infinité"], "La classe décrit. Un vélo est créé quand le programme écrit par exemple `Velo(8)`."),
        qcm("Un compte bancaire a un solde et peut recevoir un dépôt. Que devient « déposer » dans une classe `Compte` ?", ["Une méthode", "Un attribut", "Un second objet"], "Déposer est une action, donc une méthode. Le solde est une valeur, donc un attribut."),
        qcm("Dans l'appel `a.rouler(10)`, que désigne `self` à l'intérieur de la méthode ?", ["Le vélo `a`", "La classe `Velo` entière", "Le nombre 10"], "`self` désigne l'objet sur lequel la méthode est appelée. Le nombre 10 est donné à `km`."),
      ],
      rappels: [
        qcm("Une application gère 200 chiens d'un refuge, avec leur nom et leur âge. Que représente chaque chien dans le programme ?", ["Un objet", "Une classe", "Une méthode"], "La classe décrit ce qu'est un chien. Chaque chien précis est un objet, avec son nom et son âge."),
        qcm("Deux minuteries viennent de la même classe. La première est mise en pause. Que fait la seconde ?", ["Elle continue", "Elle se met aussi en pause", "Elle repart de zéro"], "Chaque objet garde son propre état, même quand la description est commune."),
      ],
      sources: [["Les classes, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/classes.html"], ["Simula (en anglais)", "https://en.wikipedia.org/wiki/Simula"]],
    },
    {
      id: "algorithmes", titre: "Les algorithmes",
      cadre: "Un même problème a souvent plusieurs solutions justes. Pour trouver un nom dans une liste triée, un programme peut tout lire ou commencer par le milieu. Les deux méthodes donnent la bonne réponse, mais l'une demande beaucoup plus de travail. Cet écart grandit avec la quantité de données.",
      notions: [
        ["Algorithme", "d'après le nom du savant Al-Khwarizmi", "Une méthode faite d'étapes précises, qui se termine."],
        ["Recherche dichotomique", "du grec « couper en deux »", "Une recherche qui élimine la moitié des données à chaque étape."],
        ["Complexité", "notée O(…)", "La façon dont le travail grandit avec le nombre de données."],
      ],
      question: "Qu'est-ce qui distingue une bonne méthode d'une méthode qui marche ?",
      recit: [
        { titre: "Une bonne méthode limite le travail" },
        "Une méthode faite d'étapes précises, et qui se termine, s'appelle un **algorithme**. Il existe avant le code. Le même algorithme peut être suivi à la main ou écrit en Python.",
        "Plusieurs algorithmes peuvent donner la même réponse. Une bonne méthode la trouve avec un travail raisonnable, même quand les données deviennent très nombreuses.",
        "Un ordinateur plus rapide semble régler le problème. Il réduit la durée de chaque étape, mais pas leur nombre.",
        { titre: "Couper en deux élimine la moitié des possibilités" },
        "Pour trouver un nombre secret, il est possible de proposer toujours celui du milieu. Si la réponse est « plus petit » ou « plus grand », la moitié des possibilités disparaît.",
        { cas: { titre: "Deviner un nombre", texte: "« Je pense à un nombre entre 1 et 1 000 000. — 500 000 ? — Plus petit. — 250 000 ? — Plus grand. » Le nombre est trouvé en vingt questions au maximum.\n\nUne autre joueuse essaie 1, puis 2, puis 3. Elle trouvera aussi, peut-être après un million de questions." } },
        "Voici une partie plus courte, entre 1 et 100, quand le nombre secret est 70.",
        { exemple: { moule: "figure", titre: "Sept questions pour trouver 70", vue: septQuestions(), dit: "Chaque barre montre les nombres encore possibles." } },
        "Entre 1 et 100, sept questions sont le maximum. Cette méthode s'appelle la **recherche dichotomique**, ce qui veut dire « coupée en deux ».",
        "Elle exige des données triées. Dans un dictionnaire, l'ordre alphabétique permet d'écarter la moitié des pages. Dans un livre aux pages mélangées, ouvrir au milieu n'apprendrait rien.",
        { pratique: { titre: "Combien de coupes ?", ...qcm("Il reste 8 nombres possibles. Combien de coupes en deux faut-il pour n'en garder qu'un ?", ["3", "4", "7"], "Il en reste 4, puis 2, puis 1, soit trois coupes. Sept serait le nombre d'éliminations une par une.") } },
        { titre: "Des données sans ordre se lisent en entier" },
        "Couper en deux ne marche plus quand rien n'est trié. Pour trouver la photo la plus lourde d'un téléphone, le programme doit lire chaque taille. Il garde en mémoire un record et le compare à la photo suivante.",
        { exemple: { moule: "figure", titre: "La photo la plus lourde", vue: photoLaPlusLourde() } },
        "À la fin, le record est la réponse, 8 Mo. Le programme n'a jamais vu les quatre tailles ensemble. Pour quatre millions de photos, la méthode serait la même, avec quatre millions de lectures.",
        { pratique: { titre: "Écrire une méthode", q: "Un programme calcule la moyenne de plusieurs notes. Dans quel ordre procède-t-il ?", ordre: ["Il met le total à zéro", "Il ajoute chaque note au total", "Il divise le total par le nombre de notes", "Il affiche le résultat"], pourquoi: "Le total doit exister avant de recevoir les notes, et la division attend que toutes soient ajoutées." } },
        { titre: "La complexité mesure la croissance du travail" },
        "Une durée en secondes dépend de l'ordinateur. La **complexité** décrit plutôt comment le travail grandit avec le nombre de données, noté n.",
        "Couper en deux s'écrit `O(log n)`, et tout lire s'écrit `O(n)`. Pour trouver des photos en double, comparer chacune à toutes les autres s'écrit `O(n²)`.",
        {
          exemple: {
            moule: "figure", titre: "Le travail quand les données augmentent",
            vue: troisCourbes(),
          },
        },
        "Avec dix photos, l'écart ne se voit pas. Avec un million, la première méthode demande une vingtaine d'étapes et la deuxième un million. La troisième en demande environ mille milliards. À un milliard d'étapes par seconde, cela fait plus d'un quart d'heure.",
        { pratique: { titre: "Doubler les données", ...qcm("Une méthode en `O(n²)` prend 1 seconde. Combien de temps environ prendra-t-elle avec deux fois plus de données ?", ["4 secondes", "2 secondes", "1 seconde"], "Deux fois plus de données donnent 2 × 2 = 4 fois plus de travail.") } },
      ],
      retenir: "Un **algorithme** est une méthode faite d'étapes précises, qui se termine. Une bonne méthode donne le bon résultat et demande un travail raisonnable, même avec beaucoup de données.\n\nPour trouver un nombre secret entre 1 et un million, essayer chaque nombre peut demander un million de questions. Proposer celui du milieu en demande vingt au maximum, car chaque réponse élimine la moitié des possibilités. Cette méthode exige des données triées.\n\nLa **complexité** décrit comment le travail augmente avec la quantité de données. Elle permet de comparer deux méthodes sans dépendre de la vitesse d'un ordinateur.",
      quiz: [
        qcm("Une liste triée passe de 1 000 à 2 000 noms. Combien d'étapes de plus demande la recherche dichotomique ?", ["Environ une", "Environ mille", "Deux fois plus"], "Une coupe supplémentaire ramène la liste à 1 000 noms."),
        qcm("Une longue liste de courses n'est pas triée. Comment savoir si elle contient du sel ?", ["La lire jusqu'à trouver le sel", "L'ouvrir au milieu et garder une moitié", "Regarder le premier et le dernier article"], "Sans ordre, aucune moitié ne peut être écartée."),
        qcm("Deux ordinateurs cherchent des doublons parmi un très grand nombre de photos. Lequel finira le premier ?", ["Le plus lent, avec une méthode en `O(n)`", "Le plus rapide, avec une méthode en `O(n²)`", "Les deux finiront ensemble"], "Quand les données sont assez nombreuses, la croissance du travail compte plus que la vitesse."),
        qcm("Une méthode en `O(n)` traite 1 000 photos en 2 secondes. Combien de temps environ pour 3 000 photos ?", ["6 secondes", "18 secondes", "2 secondes"], "Le travail suit le nombre de données. Trois fois plus de photos demandent trois fois plus de temps."),
        qcm("Pourquoi la recherche dichotomique a-t-elle besoin de données triées ?", ["Pour savoir quelle moitié peut être écartée", "Pour éviter les valeurs en double", "Pour tout lire dans l'ordre"], "Si le mot cherché vient après celui du milieu, l'ordre garantit qu'il n'est pas dans la première moitié."),
        qcm("Une recette de cuisine est suivie à la main, sans ordinateur. Peut-elle être un algorithme ?", ["Oui, si ses étapes sont précises et se terminent", "Non, un algorithme doit être écrit en code", "Non, il faut des nombres"], "Un algorithme est une méthode. Le code n'est qu'une façon de l'écrire."),
      ],
      rappels: [
        qcm("Un annuaire trié contient un million de noms. Combien de coupes en deux faut-il au maximum, environ ?", ["20", "1 000", "500 000"], "Chaque coupe élimine la moitié des noms. Vingt coupes ramènent un million de noms à un seul."),
        qcm("Un programme compare chaque client à tous les autres. Le nombre de clients est multiplié par 10. Que devient le travail ?", ["Il est multiplié par 100 environ", "Il est multiplié par 10 environ", "Il reste presque le même"], "Il y a dix fois plus de clients, comparés chacun à dix fois plus de monde."),
      ],
      sources: [["Recherche dichotomique", "https://fr.wikipedia.org/wiki/Recherche_dichotomique"], ["Analyse de la complexité des algorithmes", "https://fr.wikipedia.org/wiki/Analyse_de_la_complexit%C3%A9_des_algorithmes"]],
    },
    {
      id: "erreurs", titre: "Les erreurs et les tests",
      cadre: "Presque tous les programmes contiennent un jour une erreur. Certaines l'arrêtent et affichent un message. D'autres passent inaperçues, car le programme continue avec un résultat faux. Il existe un outil pour chaque situation : le message d'erreur dans le premier cas, le test dans le second.",
      notions: [
        ["Bug", "« insecte » en anglais", "Une erreur dans un programme."],
        ["Trace", "« traceback »", "Le message de Python qui montre le chemin menant à l'erreur."],
        ["Test", "", "Une comparaison entre le résultat obtenu et le résultat attendu."],
        ["assert", "« affirmer »", "Le mot de Python qui vérifie une affirmation."],
      ],
      question: "Comment trouver une erreur dans un programme et éviter qu'elle revienne ?",
      recit: [
        { titre: "Certaines erreurs restent silencieuses" },
        "Une erreur dans un programme s'appelle un **bug**, « insecte » en anglais. Les ingénieurs employaient déjà ce mot au XIXᵉ siècle. En 1947, à Harvard, une équipe a collé dans son journal un vrai papillon de nuit, trouvé dans sa machine. La plaisanterie est restée célèbre.",
        "Il existe deux situations. Le programme peut s'arrêter et afficher un message, qu'il faut savoir lire. Il peut aussi continuer avec un résultat faux. Un programme qui ne se plaint pas n'est donc pas forcément juste.",
        { cas: { titre: "Une facture de 55 €", texte: "Une boutique imaginaire annonce la livraison gratuite « à partir de 50 € ». Une cliente commande pour 50 €, et sa facture indique 55 €.\n\nAucun message ne s'est affiché. Le programme a suivi la règle écrite dans son code, et cette règle est fausse pour ce montant précis." } },
        { titre: "Un message d'erreur se lit depuis la fin" },
        "Avant la facture à 55 €, le même programme s'était arrêté dès son premier essai. Il devait ajouter 5 € de livraison à un prix. Python affiche alors une **trace**, c'est-à-dire le chemin qui mène à l'erreur.",
        {
          exemple: {
            moule: "figure", titre: "Lire une trace",
            vue: codeVue('Traceback (most recent call last):\n  File "facture.py", line 4  ③\n    total = prix + 5         ②\nTypeError: can only          ①\n  concatenate str (not "int")\n  to str'),
            etapes: [
              "**La raison.** `TypeError` annonce un problème de type : Python ne peut pas ajouter un nombre, `int`, à un texte, `str`.",
              "**L'instruction.** C'est `total = prix + 5` qui a échoué.",
              "**L'endroit.** Elle se trouve dans le fichier `facture.py`, à la ligne 4. L'affichage est un peu raccourci.",
            ],
          },
        },
        "La recherche se réduit à une question : pourquoi `prix` est-il un texte ? Il vient d'un formulaire, et ce qui est tapé au clavier arrive ici sous forme de texte. Après conversion en nombre avec `float(prix)`, le programme s'exécute.",
        { pratique: { titre: "Trouver la ligne", q: "Python annonce `NameError: name 'totl' is not defined`. Quelle ligne est en cause ?", lignes: ["prix = 12", "quantite = 3", "total = prix * quantite", "print(totl)"], a: 3, pourquoi: "`totl` n'a jamais été défini : c'est une faute de frappe pour `total`." } },
        { titre: "Un test révèle une erreur silencieuse" },
        "La facture s'affiche désormais, mais elle est fausse pour 50 €. Python ne peut pas le savoir, car il ignore ce que la boutique avait promis. Un **test** compare le résultat obtenu avec le résultat attendu.",
        {
          exemple: {
            moule: "figure", titre: "Trois tests de la livraison",
            vue: codeVue("def livraison(panier):\n    if panier > 50:\n        return 0\n    return 5") + tableau(["Panier", "Attendu", "Obtenu"], [["80 €", "0 €", "0 €"], ["20 €", "5 €", "5 €"], ["50 €", "0 €", "5 €"]], (_, i) => (i === 2 ? "on" : "")),
          },
        },
        "Les deux premiers tests passent et ne révèlent rien. Le troisième vise la limite, là où la règle change. « À partir de 50 » inclut 50, donc la condition doit utiliser `>=`.",
        "Les erreurs se cachent souvent à ces endroits. Un panier vide ou un nombre négatif méritent aussi un test.",
        { pratique: { titre: "Le cas oublié", ...qcm("Une fonction calcule la moyenne d'une liste de notes. Quel test a le plus de chances de révéler un problème ?", ["Une liste vide", "Une liste de trois notes", "Une liste de vingt notes"], "La moyenne divise par le nombre de notes. Avec une liste vide, ce serait une division par zéro.") } },
        { titre: "Un test conservé surveille la suite" },
        "Une fois la ligne corrigée, les tests restent utiles. Ils sont gardés dans un fichier et relancés à chaque modification du programme.",
        { exemple: { moule: "figure", titre: "Les mêmes tests, gardés dans un fichier", vue: codeVue("assert livraison(80) == 0\nassert livraison(20) == 5\nassert livraison(50) == 0"), dit: "`assert` veut dire « vérifier que ». Si une ligne devient fausse, Python s'arrête et la désigne." } },
        "Dans six mois, quelqu'un réécrira peut-être cette fonction et remettra `>` par mégarde. Le troisième test échouera avant qu'une autre cliente reçoive une facture fausse.",
        "Des tests réussis ne prouvent pas que tout est juste. Ils prouvent que les cas essayés donnent le résultat attendu.",
      ],
      retenir: "Quand un programme s'arrête à cause d'une erreur, il affiche un message. En Python, ce message s'appelle une **trace**. Sa dernière partie donne la raison, et les lignes au-dessus indiquent l'endroit.\n\nUn programme peut aussi continuer avec un résultat faux. Pour le découvrir, un **test** compare le résultat obtenu au résultat attendu. Les erreurs se cachent souvent aux limites. Si la livraison est gratuite à partir de 50 €, il faut essayer un panier de 50 € exactement.\n\nUne fois l'erreur corrigée, le test est gardé et relancé à chaque modification. Si l'erreur revient, il échoue et la signale.",
      quiz: [
        qcm("Un programme se termine sans message d'erreur. Son résultat est-il forcément juste ?", ["Non, la règle écrite peut être fausse", "Oui, Python l'a vérifié", "Oui, s'il a déjà servi plusieurs fois"], "Python détecte ce qu'il ne peut pas exécuter. Il ne connaît pas le résultat voulu."),
        qcm("L'accès à un manège est interdit aux moins de 12 ans. Quel âge faut-il tester en priorité ?", ["12 ans", "30 ans", "5 ans"], "La règle change à 12 ans. Une confusion entre `>` et `>=` ne se voit qu'à cette limite."),
        qcm("Une trace Python se termine par `NameError: name 'prx' is not defined`. Que chercher d'abord ?", ["Une faute dans un nom", "Un nombre trop grand", "Une ligne trop longue"], "La dernière ligne donne la raison. Ici, le nom `prx` n'a pas été défini, sans doute à la place de `prix`."),
        qcm("Une erreur est corrigée et le programme fonctionne. Pourquoi garder le test qui l'a révélée ?", ["Pour être prévenu si elle revient", "Pour que le programme aille plus vite", "Pour prouver qu'il ne reste aucune erreur"], "Une modification future peut remettre l'erreur en place sans que personne le remarque."),
        qcm("Que fait `assert total == 10` si `total` vaut 12 ?", ["Il arrête le programme avec une erreur", "Il donne la valeur 10 à `total`", "Il affiche 12 et continue"], "`assert` vérifie une affirmation. Ici, elle est fausse."),
        qcm("Dix tests passent. Que prouvent-ils ?", ["Que ces dix cas donnent le résultat attendu", "Que le programme est sans erreur", "Que la règle est la bonne"], "Un cas auquel personne n'a pensé peut encore donner un résultat faux."),
      ],
      rappels: [
        qcm("Une remise s'applique « dès 3 articles ». Les tests essaient 1 et 10 articles. Quel test manque surtout ?", ["Un panier de 3 articles", "Un panier de 5 articles", "Un panier de 100 articles"], "La règle change à 3. C'est là que se voit une confusion entre `>` et `>=`."),
        qcm("Une application calcule un total faux, sans rien signaler. Pourquoi ne s'arrête-t-elle pas ?", ["Le calcul est possible, même s'il est faux", "L'erreur est trop petite pour être vue", "Les erreurs s'affichent le lendemain"], "La machine exécute ce qui est écrit. Seul un test compare le résultat à ce qui était attendu."),
      ],
      sources: [["Erreurs et exceptions, dans la documentation de Python", "https://docs.python.org/fr/3/tutorial/errors.html"], ["L'histoire du mot « bug » (en anglais)", "https://en.wikipedia.org/wiki/Bug_(engineering)"]],
    },
  ],
});
