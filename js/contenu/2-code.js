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

partie({
  titre: "Le code",
  intro: "Donner des instructions à une machine, puis trouver la bonne méthode pour résoudre un problème.",
  sujets: [
    {
      id: "niveaux", titre: "Les niveaux de langage",
      accroche: "Une photo de 1969 montre l'ingénieure Margaret Hamilton debout à côté d'une pile de papier aussi haute qu'elle. Ces feuilles contiennent le code de guidage des missions Apollo, celles qui ont emmené des humains sur la Lune. Elle l'a écrit avec son équipe, au MIT.\n\nSi la pile est si haute, c'est en partie parce que ce code est très proche de la machine. Chaque ligne, ou presque, demande au processeur un seul petit geste, comme prendre un nombre ou l'ajouter à un autre. Aujourd'hui, une seule ligne de Python peut en déclencher des milliers. Les deux façons d'écrire existent pourtant toujours.",
      question: "Pourquoi existe-t-il plusieurs façons de dire la même chose à un ordinateur ?",
      recit: [
        { titre: "Des langages plus ou moins proches de la machine" },
        "Un processeur ne comprend que ses propres instructions, et chacune est un nombre. Écrites en 0 et en 1, elles forment le **langage machine**. Rédiger un programme entier sous cette forme est possible, mais très long, et une seule erreur de chiffre change tout.",
        "Les programmeurs ont donc inventé des langages plus faciles à lire, qu'un autre programme traduit ensuite pour la machine. Chacun s'éloigne un peu plus du processeur et se rapproche de la pensée humaine.",
        { titre: "La même instruction dans quatre langages" },
        "Pour comparer ces langages, il suffit de leur demander la même chose : retenir le nombre 5.",
        {
          exemple: {
            moule: "cas", titre: "Retenir le nombre 5",
            cas: [
              { nom: "Langage machine", vue: codeVue("10111000 00000101\n00000000 00000000\n00000000"), dit: "Cinq octets, pour un processeur de type x86. Le premier veut dire « retenir un nombre », les quatre autres donnent ce nombre." },
              { nom: "Assembleur", vue: codeVue("mov eax, 5"), dit: "La même instruction, avec des mots. `mov` signifie « déplacer », et `eax` désigne un emplacement à l'intérieur du processeur." },
              { nom: "C", vue: codeVue("int x = 5;"), dit: "L'emplacement a disparu. Il reste un nom, `x`, et une précision : `int` annonce un nombre entier." },
              { nom: "Python", vue: codeVue("x = 5"), dit: "Il ne reste que l'intention. Python voit de lui-même que 5 est un entier." },
            ],
          },
        },
        "L'**assembleur** donne un mot à chaque instruction du processeur. Un langage de **haut niveau**, comme Python, laisse de côté presque tout ce qui concerne la machine. L'écart se creuse vite : `print(\"Bonjour\")` tient sur une ligne, alors que le processeur exécute des milliers d'instructions pour afficher ce mot.",
        { pratique: { titre: "Du plus bas au plus haut", q: "Du plus proche de la machine au plus proche de l'humain, dans quel ordre se placent ces langages ?", ordre: ["Langage machine", "Assembleur", "C", "Python"], pourquoi: "Chaque niveau cache quelques détails du précédent." } },
        { titre: "Chaque niveau a son avantage" },
        "Si le haut niveau est plus simple, pourquoi garder les autres ? L'ordinateur de bord d'Apollo donne la réponse. Il avait environ 4 000 octets de mémoire vive, à peine de quoi garder deux pages de texte. L'équipe devait choisir elle-même la place de chaque valeur.",
        "Un langage de bas niveau donne ce **contrôle**. Un langage de haut niveau fait gagner du **temps** à la personne qui écrit, mais ses programmes demandent en général plus de mémoire et de calcul. Le bon choix dépend donc de ce qui manque le plus au projet.",
        {
          exemple: {
            moule: "figure", titre: "Trois projets, trois niveaux", vue: echelleDesNiveaux(),
            etapes: [
              "**L'ordinateur de bord d'Apollo.** La mémoire manque : chaque octet est compté.",
              "**Un moteur de jeu vidéo.** Il doit préparer 60 images par seconde. C++ laisse surveiller la mémoire de près, tout en restant lisible.",
              "**Un tri de photos de vacances.** L'ordinateur s'en charge en quelques secondes dans tous les cas. Le temps à économiser est celui de l'écriture.",
            ],
          },
        },
        "Un niveau plus bas n'est donc pas plus savant. Il répond à une autre contrainte.",
        { pratique: { titre: "Un script pour demain", ...qcm("Il faut renommer 300 fichiers avant demain matin. Quel choix est le plus raisonnable ?", ["Python, rapide à écrire", "L'assembleur, rapide à exécuter", "Le langage machine, sans intermédiaire"], "Ici, le temps d'écriture compte bien plus que le temps de calcul.") } },
      ],
      retenir: "Un processeur ne comprend que le **langage machine**, fait de 0 et de 1 et presque illisible pour un humain. D'autres langages ont donc été créés, et un programme les traduit en langage machine.\n\nCertains restent proches du processeur, comme l'**assembleur**, qui donne un mot à chacune de ses instructions. Ils permettent de contrôler précisément la mémoire et la vitesse. D'autres, comme Python, s'occupent seuls de ces détails et font gagner du temps à la personne qui écrit.\n\nLe choix dépend du projet. L'ordinateur d'Apollo avait si peu de mémoire qu'il fallait tout contrôler. Pour trier des photos, mieux vaut écrire vite.",
      quiz: [
        qcm("Que peut exécuter directement un processeur ?", ["Du langage machine", "Du Python", "De l'assembleur"], "Même l'assembleur doit être traduit, mais cette traduction est presque mot à mot."),
        qcm("Qu'apporte un langage de haut niveau ?", ["Un code plus proche de l'intention", "Un accès direct à chaque circuit", "Un programme sans aucune erreur"], "Il cache des détails de la machine. Les erreurs de raisonnement restent possibles."),
        qcm("Pourquoi écrire un moteur de jeu en C++ ?", ["Pour maîtriser la mémoire et la vitesse", "Pour écrire le moins de lignes possible", "Parce que Python ne sait pas calculer"], "Un jeu dispose de quelques millisecondes par image : le contrôle devient précieux."),
        qcm("Dans quel langage est écrit `mov eax, 5` ?", ["L'assembleur", "Python", "Le langage machine"], "`mov` est le nom donné à une instruction du processeur. En langage machine, il n'y aurait que des 0 et des 1."),
        qcm("Un petit capteur a très peu de mémoire. Quel type de langage convient à son programme ?", ["Un langage proche de la machine", "Un langage de haut niveau", "N'importe lequel, la mémoire ne change rien"], "Il permet de décider de la place de chaque valeur."),
      ],
      sources: [["Margaret Hamilton", "https://fr.wikipedia.org/wiki/Margaret_Hamilton_(scientifique)"], ["L'ordinateur de bord d'Apollo", "https://en.wikipedia.org/wiki/Apollo_Guidance_Computer"], ["Langage de programmation de haut niveau", "https://fr.wikipedia.org/wiki/Langage_de_programmation_de_haut_niveau"]],
    },
    {
      id: "traduction", titre: "De mon code à la machine",
      accroche: "Au début des années 1950, programmer un ordinateur consiste à lui donner de longues suites de nombres. La mathématicienne Grace Hopper a une autre idée : laisser l'ordinateur préparer lui-même une partie de ces instructions. Elle racontera plus tard que personne n'y croyait. Un ordinateur, lui disait-on, ne sait faire que de l'arithmétique.\n\nSon programme, A-0, est l'un des ancêtres des outils actuels. Depuis, le code s'écrit avec des mots comme `print` ou `if`, et il se lit presque comme un texte. Le processeur, lui, n'a pas changé de langue : il ne comprend toujours que des nombres.",
      question: "Comment un texte lisible devient-il des instructions que le processeur peut exécuter ?",
      recit: [
        { titre: "Un programme sert de traducteur" },
        "Le processeur n'exécute que du langage machine, et presque plus personne ne l'écrit à la main. Entre le code et lui, il faut donc une traduction. L'idée de Grace Hopper était de confier ce travail à l'ordinateur lui-même : le traducteur est un programme comme un autre.",
        "Ce programme peut intervenir à deux moments : avant le lancement, ou pendant.",
        { titre: "La traduction a lieu avant ou pendant l'exécution" },
        "Un **compilateur** lit tout le code et produit un nouveau fichier, en langage machine. Ce fichier se lance ensuite autant de fois que nécessaire, sans le compilateur. Un **interpréteur** ne produit pas ce fichier : il lit le code et le fait exécuter au fur et à mesure.",
        { exemple: { moule: "figure", titre: "Deux chemins vers le processeur", vue: deuxTraductions() } },
        "La différence se voit dès qu'une erreur se glisse dans le code. Ici, la troisième ligne utilise un nom, `prenom`, qui n'a jamais été défini.",
        {
          exemple: {
            moule: "cas", titre: "La même erreur, découverte à deux moments",
            cas: [
              { nom: "Compilé, en C", vue: codeVue('puts("Bonjour");\nputs("Ça va ?");\nputs(prenom);') + `<p class="etiquette">Résultat</p>` + codeVue("Erreur : prenom n'est pas déclaré"), dit: "Le compilateur a tout lu avant de commencer. Il refuse de produire le fichier, et rien ne s'affiche." },
              { nom: "Interprété, en Python", vue: codeVue('print("Bonjour")\nprint("Ça va ?")\nprint(prenom)') + `<p class="etiquette">Résultat</p>` + codeVue("Bonjour\nÇa va ?\nNameError: name 'prenom'\nis not defined"), dit: "Les deux premières lignes s'exécutent. L'erreur n'apparaît qu'en arrivant à la troisième." },
            ],
          },
        },
        "La compilation repère donc certaines erreurs plus tôt. L'interprétation, elle, permet d'essayer une ligne dès qu'elle est écrite, ce qui aide beaucoup à apprendre.",
        { pratique: { titre: "Reconnaître la méthode", ...qcm("Un développeur produit un fichier exécutable, puis l'envoie sans son code. Quelle méthode a-t-il utilisée ?", ["La compilation", "L'interprétation", "Aucune des deux"], "Le fichier contient déjà des instructions pour la machine. Le code d'origine n'est plus nécessaire pour le lancer.") } },
        { titre: "Une étape intermédiaire pour fonctionner partout" },
        "Le fichier compilé a une limite : il vise un seul type de processeur et un seul système. Un programme compilé pour Windows ne démarre pas sur un Mac. L'interpréteur évite ce problème, puisqu'il suffit d'en installer un sur chaque machine. Mais relire le texte du programme à chaque instruction serait lent.",
        "Beaucoup de langages combinent donc les deux méthodes. Python traduit d'abord le programme en **bytecode**, un code intermédiaire plus rapide à lire que le texte, qui ne vise aucun processeur en particulier. Une **machine virtuelle**, adaptée à chaque système, exécute ensuite ce bytecode.",
        { exemple: { moule: "figure", titre: "Une traduction, trois systèmes", vue: bytecode() } },
        "Java et JavaScript suivent un principe proche. « Compilé » et « interprété » sont donc deux extrêmes, et beaucoup de langages actuels se placent entre les deux.",
        { pratique: { titre: "Changer d'ordinateur", ...qcm("Le même fichier Python fonctionne sur Mac et sur Windows. Pourquoi ?", ["Chaque système a sa propre version de Python", "Les processeurs récents lisent directement le Python", "Le fichier contient deux versions du code"], "Python est adapté à chaque système. Le fichier du programme, lui, peut rester identique.") } },
      ],
      retenir: "Un processeur n'exécute que du **langage machine**, des instructions écrites en 0 et en 1. Un autre programme doit donc traduire le code.\n\nUn **compilateur** traduit tout le code avant le lancement et produit un fichier prêt à être exécuté, pour un seul type d'ordinateur. Un **interpréteur** ne produit pas ce fichier : il lit le code et le fait exécuter au fur et à mesure.\n\nPython combine les deux. Il traduit d'abord le code dans une forme intermédiaire, le **bytecode**, puis un programme adapté à chaque système l'exécute. Le même code fonctionne ainsi sur Mac, Windows ou Linux.",
      quiz: [
        qcm("Que fait un compilateur ?", ["Il traduit le programme avant son lancement", "Il corrige seul les erreurs de logique", "Il exécute le programme ligne après ligne"], "Il peut signaler certaines erreurs, mais il ne devine pas l'intention de l'auteur."),
        qcm("Quel est l'avantage d'un interpréteur pour apprendre ?", ["Une ligne peut être essayée aussitôt", "Le code n'a plus besoin d'être exact", "Le programme est toujours plus rapide"], "Il n'y a pas d'étape de traduction à lancer avant d'observer le résultat."),
        qcm("Qu'est-ce que le bytecode ?", ["Un code intermédiaire pour une machine virtuelle", "Un autre nom du langage machine des processeurs", "Une façon de compresser les images"], "Il est plus simple à exécuter que le code d'origine, sans viser un processeur précis."),
        qcm("Un programme compilé pour Windows ne démarre pas sur un Mac. Pourquoi ?", ["Il a été traduit pour un autre système", "Le Mac n'a pas assez de mémoire", "Le code contient forcément une erreur"], "Il faut compiler le même code une seconde fois, pour le Mac."),
        qcm("La ligne 200 d'un programme Python utilise un nom qui n'existe pas. Quand l'erreur apparaît-elle ?", ["Quand l'exécution arrive à cette ligne", "Avant l'exécution de la première ligne", "Jamais, Python ignore cette ligne"], "Les 199 premières lignes s'exécutent. Un compilateur aurait signalé le problème plus tôt."),
      ],
      sources: [["Grace Hopper", "https://en.wikipedia.org/wiki/Grace_Hopper"], ["Compilateur", "https://fr.wikipedia.org/wiki/Compilateur"], ["Le bytecode Python", "https://docs.python.org/fr/3/glossary.html#term-bytecode"]],
    },
    {
      id: "usages", titre: "À chaque langage son usage",
      accroche: "Sur un site de vente, une personne touche le bouton « Acheter ». L'article rejoint son panier, un message le confirme, et la commande est enregistrée. Tout semble venir d'un seul programme.\n\nEn réalité, ce bouton a demandé quatre langages. Le premier place le bouton dans la page, le deuxième lui donne sa couleur, le troisième réagit au clic, et le quatrième enregistre la commande. Il serait plus simple de n'en apprendre qu'un, et pourtant presque tous les sites en utilisent plusieurs.",
      question: "Pourquoi ne pas utiliser un seul langage pour tout ?",
      recit: [
        { titre: "Chaque langage a sa spécialité" },
        "Chaque langage a été conçu pour un travail. Celui qui décrit bien une page n'a pas de mot pour calculer une moyenne, et celui qui interroge des données ne sait pas dessiner. Le bouton « Acheter » permet de voir ce partage, un langage après l'autre.",
        { titre: "Quatre langages se partagent un bouton" },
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
        "Chaque langage s'arrête où le suivant commence. Sans CSS, le bouton fonctionne encore, mais il est gris. Sans JavaScript, il est joli et ne fait rien.",
        { titre: "Certains langages décrivent, d'autres donnent des ordres" },
        "Ces quatre langages ne s'expriment pas de la même façon. HTML, CSS et SQL décrivent un résultat, sans dire comment l'obtenir : ils sont **déclaratifs**. JavaScript donne des étapes à suivre : il est **impératif**, comme Python ou C.",
        "Une même demande s'écrit donc de deux manières. Ici, il s'agit de trouver les clients de Lyon.",
        {
          exemple: {
            moule: "cas", titre: "Les clients de Lyon",
            cas: [
              { nom: "Décrire, en SQL", vue: codeVue("SELECT nom\nFROM clients\nWHERE ville = 'Lyon';"), dit: "Le code dit quelle réponse est attendue. La base de données choisit elle-même comment la trouver." },
              { nom: "Donner des ordres, en Python", vue: codeVue('for client in clients:\n    if client.ville == "Lyon":\n        print(client.nom)'), dit: "Le code dit chaque geste : prendre un client, regarder sa ville, afficher son nom, passer au suivant." },
            ],
          },
        },
        { pratique: { titre: "Description ou étapes ?", ...qcm("« Le titre est bleu et centré. » Quel type de langage exprime cette idée ?", ["Un langage déclaratif, comme CSS", "Un langage impératif, comme C", "Le langage machine"], "La phrase décrit le résultat. Le navigateur trouve lui-même comment l'afficher.") } },
        { titre: "Le choix dépend du projet" },
        "Plusieurs langages savent parfois faire le même travail. Trois questions aident alors à choisir : où le programme va-t-il s'exécuter, quels outils existent déjà, et qui devra entretenir le code ?",
        "Une équipe qui veut analyser dix ans de relevés météo choisira souvent Python. Des bibliothèques toutes prêtes savent déjà lire les données et tracer les graphiques, et beaucoup de scientifiques les connaissent.",
        {
          exemple: {
            moule: "table", titre: "Des choix courants",
            tete: ["Projet", "Langage", "Raison"],
            lignes: [["Page web", "**JavaScript**", "Tous les navigateurs l'exécutent"], ["Analyse de données", "**Python**", "Beaucoup d'outils existent déjà"], ["Moteur de jeu", "**C++**", "La mémoire se contrôle de près"], ["Application iPhone", "**Swift**", "Apple l'a conçu pour ses appareils"]],
          },
        },
        { pratique: { titre: "Dans le navigateur", ...qcm("Un menu doit s'ouvrir quand une personne touche une icône, sur un site web. Quel langage est le plus naturel ?", ["JavaScript", "SQL", "Python"], "JavaScript s'exécute directement dans les navigateurs. SQL interroge des bases de données.") } },
      ],
      retenir: "Chaque langage a été conçu pour un travail, et aucun ne convient à tout. Dans une page web, HTML décrit le contenu, CSS décrit l'apparence et JavaScript réagit aux clics. SQL, lui, sert à interroger une base de données.\n\nCes langages ne s'expriment pas de la même façon. Un langage **déclaratif**, comme SQL, décrit le résultat voulu : « les clients de Lyon ». Un langage **impératif**, comme Python, donne les étapes à suivre : prendre chaque client, regarder sa ville, afficher son nom.\n\nPour choisir un langage, il faut savoir où le programme va s'exécuter, quels outils existent déjà et qui devra l'entretenir.",
      quiz: [
        qcm("Que décrit HTML ?", ["Le contenu et la structure d'une page", "Les couleurs et les polices d'une page", "Les calculs du serveur"], "Titres, paragraphes, images, boutons : HTML dit ce que la page contient."),
        qcm("Quelle phrase ressemble à du code impératif ?", ["Prendre chaque note, l'ajouter, puis diviser", "Afficher les titres en rouge et les centrer", "Donner les clients de Lyon"], "Elle énumère des étapes. Les deux autres décrivent un résultat."),
        qcm("Pourquoi Python est-il courant en analyse de données ?", ["De nombreux outils existent déjà", "C'est le langage le plus rapide", "Il est le seul à savoir calculer"], "Ses bibliothèques font gagner du temps. Les calculs lourds y sont souvent écrits en C."),
        qcm("Un bouton est bien placé et bien coloré, mais rien ne se passe au clic. Quel langage manque ?", ["JavaScript", "CSS", "HTML"], "HTML a placé le bouton et CSS l'a coloré. La réaction au clic revient à JavaScript."),
        qcm("Une équipe connaît bien Python. Pourquoi hésiterait-elle à choisir un langage plus rapide, mais inconnu ?", ["Il faudrait l'apprendre avant d'avancer", "Un langage rapide donne des résultats moins justes", "Un nouveau langage efface l'ancien code"], "Les personnes qui écrivent et entretiennent le code comptent autant que la vitesse."),
      ],
      sources: [["Les langages du web, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development"], ["Programmation déclarative", "https://fr.wikipedia.org/wiki/Programmation_d%C3%A9clarative"]],
    },
    {
      id: "variables", titre: "Les variables et les types",
      accroche: "En septembre 1999, la sonde Mars Climate Orbiter arrive près de Mars après neuf mois de voyage. Elle devait passer à environ 226 kilomètres de la planète. Elle passe beaucoup trop près, à moins de 60 kilomètres selon les calculs, et disparaît.\n\nL'enquête trouve l'erreur dans les logiciels restés sur Terre. L'un calculait l'effet des moteurs dans une unité anglo-saxonne, la livre-force. L'autre lisait les mêmes nombres comme des newtons, l'unité internationale. Chacun avait bien fait son calcul, mais aucun n'a remarqué que ces nombres ne voulaient pas dire la même chose.",
      question: "Comment un programme sait-il ce que représente une valeur ?",
      recit: [
        { titre: "Le programme ne sait que ce que le code précise" },
        "Un programme ne devine pas ce que représente une valeur. Pour une machine, 100 est un nombre, qu'il s'agisse de kilos, de mètres ou d'euros. Le programme ne dispose que de ce que le code précise : un nom pour retrouver la valeur, et un type pour savoir comment la traiter. Le reste dépend des humains.",
        { titre: "Un nom pour retrouver la valeur" },
        "Une **variable** est un nom associé à une valeur. En Python, `carburant = 100` associe la valeur 100 au nom `carburant`. Le signe `=` n'affirme pas une égalité, il donne un ordre : calculer ce qui est à droite, puis l'associer au nom de gauche.",
        "Voici une sonde imaginaire qui allume deux fois ses moteurs.",
        {
          exemple: {
            moule: "table", titre: "Le carburant de la sonde",
            tete: ["Ligne exécutée", "Valeur"],
            lignes: [["`carburant = 100`", "**100**"], ["`carburant = carburant - 30`", "**70**"], ["`carburant = carburant - 20`", "**50**"]],
          },
        },
        "La deuxième ligne serait absurde en mathématiques. Ici, Python lit l'ancienne valeur, 100, en retire 30, puis associe le résultat au même nom. L'ancienne valeur est oubliée.",
        { pratique: { titre: "Prédire la valeur", ...qcm("Qu'affiche ce programme ?", ["15", "10", "prix + 5"], "La droite est calculée avec l'ancienne valeur, 10, puis le résultat est associé à `prix`.", "prix = 10\nprix = prix + 5\nprint(prix)") } },
        { titre: "Un type pour savoir quoi en faire" },
        "Retirer 30 à 100 a un sens. Retirer 30 au mot « plein » n'en a pas. Chaque valeur a donc un **type**, qui détermine les opérations possibles. En Python, les plus courants sont `int` pour un nombre entier, `float` pour un nombre à virgule, `str` pour un texte et `bool` pour vrai ou faux.",
        "Des guillemets suffisent à passer du nombre au texte, et le même signe `+` ne fait alors plus la même chose.",
        {
          exemple: {
            moule: "table", titre: "Le signe +, selon les types",
            tete: ["Code", "Résultat", "Explication"],
            lignes: [["`2 + 3`", "**5**", "Deux nombres s'additionnent"], ['`"2" + "3"`', "**23**", "Deux textes se mettent bout à bout"], ['`"2" + 3`', "**TypeError**", "Python refuse de mélanger les deux"]],
          },
        },
        "Cette dernière erreur rend service. Elle arrête le programme avant qu'un résultat faux ne se propage.",
        { pratique: { titre: "Le bon type", ...qcm("Quel type convient à un numéro de téléphone comme 06 12 34 56 78 ?", ["Du texte", "Un entier", "Un nombre à virgule"], "Un numéro ne sert pas à calculer, et un entier perdrait le zéro du début.") } },
        { titre: "L'unité reste à la charge des humains" },
        "Les types n'auraient pourtant pas sauvé Mars Climate Orbiter. Les deux logiciels échangeaient bien des nombres, et toutes les opérations étaient permises. Mais le premier comptait en livres-force et le second en newtons.",
        { exemple: { moule: "figure", titre: "Un nombre juste, mal compris", vue: deuxUnites() } },
        "Une livre-force vaut environ 4,45 newtons : le second logiciel aurait dû lire 445. Aucun message d'erreur ne s'est affiché, car pour la machine tout était correct. L'effet des moteurs était sous-estimé plus de quatre fois, et l'écart s'est accumulé pendant des mois.",
        "La protection la plus simple tient dans le nom de la variable. `poussee_newtons` rappelle l'unité à chaque utilisation, alors que `poussee` la laisse deviner.",
      ],
      retenir: "Un programme ne sait pas ce qu'une valeur représente. Il connaît seulement ce que le code lui indique : un nom et un type.\n\nUne **variable** est un nom associé à une valeur, pour la retrouver et la modifier. Le **type** indique la nature de cette valeur, par exemple un nombre ou un texte, et donc les opérations possibles. Deux nombres, 2 et 3, s'additionnent et donnent 5. Deux textes, « 2 » et « 3 », se mettent bout à bout et donnent « 23 ».\n\nL'unité, elle, n'est jamais vérifiée. Une sonde a été perdue près de Mars parce qu'un logiciel a pris des livres-force pour des newtons. Un nom précis, comme `poussee_newtons`, aide à éviter cette erreur.",
      quiz: [
        qcm("Que fait `age = 30` en Python ?", ["Associe la valeur 30 au nom age", "Vérifie que age vaut 30", "Affiche la valeur 30 à l'écran"], "Pour vérifier une égalité, Python utilise deux signes : `==`."),
        qcm("Que donne `\"4\" + \"4\"` ?", ["44", "8", "Une erreur"], "Les guillemets indiquent du texte. Les deux textes sont mis bout à bout."),
        qcm("Qu'affiche ce programme ?", ["7", "3", "10"], "`b` reçoit la valeur de `a` à ce moment-là, 7. Changer `a` ensuite ne modifie pas `b`.", "a = 7\nb = a\na = 3\nprint(b)"),
        qcm("Quel nom de variable aide le plus à éviter une erreur d'unité ?", ["duree_minutes", "duree_du_film", "d"], "L'unité est visible à chaque utilisation. Le type ne suffirait pas à la donner."),
        qcm("Quel est le type de la valeur `True` en Python ?", ["`bool`", "`str`", "`int`"], "`bool` n'a que deux valeurs : `True` pour vrai et `False` pour faux."),
        qcm("Un formulaire enregistre l'âge « 12 » sous forme de texte. Que donne `\"12\" + 5` ?", ["Une erreur", "17", "125"], "Python refuse d'ajouter un nombre à un texte. Il faut d'abord convertir « 12 » en nombre."),
      ],
      sources: [["Mars Climate Orbiter", "https://fr.wikipedia.org/wiki/Mars_Climate_Orbiter"], ["Introduction à Python", "https://docs.python.org/fr/3/tutorial/introduction.html"]],
    },
    {
      id: "conditions", titre: "Les conditions",
      accroche: "Une personne veut retirer 50 € à un distributeur. Il reste 49,99 € sur son compte. Il ne manque qu'un centime, et pourtant la machine refuse le retrait.\n\nUn employé de banque aurait peut-être fait un geste. Le distributeur, lui, n'a regardé ni la raison du retrait, ni la petitesse de la somme qui manque. Personne n'a d'ailleurs pris cette décision au moment du refus. Elle a été écrite longtemps à l'avance, dans un programme, et elle est la même pour tous les clients.",
      question: "Comment un programme prend-il une décision ?",
      recit: [
        { titre: "Une question, et une suite prévue pour chaque réponse" },
        "Le programme du distributeur pose une question dont la réponse est vraie ou fausse : le solde suffit-il ? Pour chacune des deux réponses, la suite est déjà prévue. Le programme ne juge pas la situation, il suit le chemin qui correspond.",
        { titre: "if et else ouvrent deux chemins" },
        "Cette question s'appelle une **condition**. En Python, `if` veut dire « si » et `else` veut dire « sinon ». Les lignes décalées vers la droite appartiennent à chaque cas, et une seule des deux parties s'exécute.",
        {
          exemple: {
            moule: "curseurs", titre: "Un retrait de 50 €",
            etat: { solde: 49 },
            reglages: [{ nom: "Solde du compte", cle: "solde", min: 40, max: 60, format: (v) => v + " €" }],
            vue: ({ solde }) => { const ok = solde >= 50; return `<pre class="code suivi"><code><span class="on">if solde &gt;= 50:</span><span class="${ok ? "on" : ""}">    print("Voici 50 €")</span><span class="${ok ? "" : "on"}">else:</span><span class="${ok ? "" : "on"}">    print("Solde insuffisant")</span></code></pre><div style="margin-top:1rem">${grand(ok ? "Voici 50 €" : "Solde insuffisant", `${solde} ≥ 50 est ${ok ? "vrai" : "faux"}.`)}</div>`; },
          },
        },
        "Avec 49 €, la condition est fausse et le programme passe à la partie `else`. À 50 € tout juste, elle devient vraie, car `>=` signifie « plus grand ou égal ». Avec `>`, qui veut dire « strictement plus grand », ce même solde serait refusé.",
        { pratique: { titre: "Suivre le bon chemin", ...qcm("Qu'affiche ce programme ?", ["Veste", "Manteau", "Manteau, puis Veste"], "12 < 10 est faux. Python ignore la première partie et exécute celle de `else`.", 'temperature = 12\n\nif temperature < 10:\n    print("Manteau")\nelse:\n    print("Veste")') } },
        { titre: "elif ajoute d'autres chemins" },
        "Un vrai distributeur pose plus d'une question : le code de la carte est-il faux, le solde est-il trop bas ? Le mot `elif`, contraction de « sinon, si », ajoute autant de cas que nécessaire. Python pose les questions de haut en bas et s'arrête à la **première** réponse vraie.",
        { exemple: { moule: "figure", titre: "Deux questions avant les billets", vue: questionsDuDistributeur() } },
        "L'ordre a donc un effet. Une personne qui se trompe de code n'apprend rien sur le solde, puisque la question n'est jamais posée.",
        { pratique: { titre: "L'ordre compte", ...qcm("Une note de 18 devrait afficher « Excellent ». Pourquoi ce programme affiche-t-il « Réussi » ?", ["La première condition vraie arrête les tests", "18 n'est pas plus grand que 16", "Python choisit toujours la dernière ligne"], "18 ≥ 10 est déjà vrai. Il faut tester la condition la plus exigeante en premier.", 'if note >= 10:\n    print("Réussi")\nelif note >= 16:\n    print("Excellent")') } },
        { titre: "and et or réunissent deux questions" },
        "Quand deux vérifications mènent au même résultat, elles peuvent se combiner. Avec `and`, la condition est vraie si les deux parties sont vraies. Avec `or`, une seule suffit. Et `not` inverse une réponse : `not bloquee` est vrai si la carte n'est pas bloquée.",
        {
          exemple: {
            moule: "table", titre: "Donner les billets ?",
            tete: ["Code juste", "Solde suffisant", "`and`", "`or`"],
            lignes: [["oui", "oui", "**vrai**", "**vrai**"], ["oui", "non", "faux", "**vrai**"], ["non", "oui", "faux", "**vrai**"], ["non", "non", "faux", "faux"]],
          },
        },
        "Le distributeur exige les deux, donc `and`. Avec `or`, la troisième ligne donnerait des billets à un voleur : un compte bien rempli suffirait, même sans le code.",
        { pratique: { titre: "Écrire la règle", ...qcm("La réduction s'applique aux étudiants et aux demandeurs d'emploi. Quelle condition convient ?", ["etudiant or sans_emploi", "etudiant and sans_emploi", "not etudiant"], "En français, « et » réunit ici deux groupes. Appartenir à l'un des deux suffit : c'est `or`.") } },
      ],
      retenir: "Un programme ne juge pas une situation. Il pose une question dont la réponse est vraie ou fausse, une **condition**, puis il suit le chemin prévu pour cette réponse.\n\nEn Python, `if` veut dire « si », `elif` veut dire « sinon, si » et `else` veut dire « sinon ». Quand il y a plusieurs questions, Python les pose de haut en bas et s'arrête à la première réponse vraie. Leur ordre change donc le résultat.\n\nDeux questions peuvent aussi être réunies. Avec `and`, les deux réponses doivent être vraies. Avec `or`, une seule suffit.",
      quiz: [
        qcm("Si `age` vaut 18, que vaut `age > 18` ?", ["Faux", "Vrai", "18"], "`>` veut dire « strictement plus grand ». Pour inclure 18, il faut écrire `>=`."),
        qcm("Dans une suite `if`, `elif`, `else`, combien de blocs s'exécutent ?", ["Un seul", "Tous ceux dont la condition est vraie", "Toujours les trois"], "Les tests s'arrêtent à la première condition vraie. `else` sert si aucune ne convient."),
        qcm("Quand `a and b` est-il vrai ?", ["Quand a et b sont vrais", "Quand a ou b est vrai", "Quand a et b sont différents"], "`and` exige les deux conditions."),
        qcm("Qu'affiche ce programme ?", ["Manteau", "Pull", "Manteau puis Pull"], "3 < 10 est vrai : le premier bloc s'exécute et les autres sont ignorés.", 'temp = 3\nif temp < 10:\n    print("Manteau")\nelif temp < 18:\n    print("Pull")'),
        qcm("L'entrée est gratuite avant 10 ans et après 70 ans. Quelle condition convient ?", ["`age < 10 or age > 70`", "`age < 10 and age > 70`", "`age < 70`"], "Une seule des deux situations suffit. Avec `and`, il faudrait avoir à la fois moins de 10 ans et plus de 70 ans."),
        qcm("Que vaut `not (3 > 5)` ?", ["Vrai", "Faux", "3"], "`3 > 5` est faux, et `not` inverse la réponse."),
      ],
      sources: [["Les instructions if, documentation Python", "https://docs.python.org/fr/3/tutorial/controlflow.html"]],
    },
    {
      id: "boucles", titre: "Les boucles",
      accroche: "Le Zune est un baladeur numérique vendu par Microsoft dans les années 2000. Le 31 décembre 2008, des milliers d'entre eux se bloquent le même jour. L'écran reste figé, et plus aucun bouton ne répond.\n\nLa cause est le calendrier. L'année 2008 est bissextile : elle compte 366 jours au lieu de 365. Au 366ᵉ jour, un petit morceau de code chargé de calculer la date recommence le même calcul encore et encore, sans jamais s'arrêter. Pour débloquer l'appareil, il faut laisser la batterie se vider et attendre le lendemain.",
      question: "Comment répéter une action sans la réécrire, et surtout sans oublier de s'arrêter ?",
      recit: [
        { titre: "Un bloc de code peut se répéter" },
        "Répéter est facile pour une machine : l'action est écrite une fois, et le programme y revient autant que nécessaire. Ce bloc répété s'appelle une **boucle**. La difficulté est de savoir quand s'arrêter. Parfois la fin est connue d'avance, parfois elle dépend du calcul en cours.",
        { titre: "for répète une fois par élément" },
        "Un baladeur doit lire une liste de trois morceaux. La fin est connue : après le dernier. La boucle **`for`** convient, car elle répète son bloc une fois par élément. À chaque tour, la variable `morceau` contient l'élément du moment.",
        {
          exemple: {
            moule: "figure", titre: "Un tour par morceau",
            vue: codeVue('liste = ["Aube", "Midi", "Soir"]\n\nfor morceau in liste:\n    print("Lecture :", morceau)\nprint("Fin")') + tableau(["Tour", "`morceau`", "Affichage"], [["1", "Aube", "Lecture : Aube"], ["2", "Midi", "Lecture : Midi"], ["3", "Soir", "Lecture : Soir"], ["Après", "", "Fin"]]),
          },
        },
        "La dernière ligne du code n'est pas décalée : elle ne fait pas partie de la boucle et s'exécute une seule fois. Avec trois cents morceaux dans la liste, le reste du programme serait exactement le même.",
        { pratique: { titre: "Compter les tours", ...qcm("`range(4)` fournit 0, 1, 2 et 3. Combien de fois « Bip » s'affiche-t-il ?", ["4 fois", "3 fois", "5 fois"], "De 0 à 3, il y a quatre valeurs, donc quatre tours.", 'for i in range(4):\n    print("Bip")') } },
        { titre: "while répète tant qu'une condition est vraie" },
        "Le baladeur doit aussi afficher la date, alors qu'il ne retient qu'un nombre de jours. Le 800ᵉ jour à partir de janvier 2005, par exemple, tombe en quelle année ? La méthode consiste à retirer une année de 365 jours, puis une autre, tant qu'il en reste assez.",
        "Ici, le nombre de tours n'est pas connu d'avance. C'est le rôle de **`while`**, qui répète son bloc **tant que** sa condition est vraie.",
        {
          exemple: {
            moule: "figure", titre: "Le 800ᵉ jour",
            vue: codeVue("jours = 800\nannee = 2005\n\nwhile jours > 365:\n    jours = jours - 365\n    annee = annee + 1") + tableau(["Moment", "`jours`", "`annee`", "Encore plus de 365 ?"], [["Départ", "800", "2005", "oui"], ["Après 1 tour", "435", "2006", "oui"], ["Après 2 tours", "70", "2007", "**non**"]]),
          },
        },
        "La réponse est le 70ᵉ jour de 2007. La boucle s'est arrêtée parce que chaque tour diminue `jours`, et finit donc par rendre la condition fausse.",
        { titre: "Une boucle infinie ne change plus rien" },
        "Ce petit programme oublie les années bissextiles, qui comptent 366 jours. Celui du Zune y pensait : pour une année bissextile, il ne retirait les jours que s'il en restait plus de 366. Le 31 décembre 2008, il en restait exactement 366.",
        { exemple: { moule: "figure", titre: "Le tour qui ne change rien", vue: boucleDuZune() } },
        "Rien n'a changé pendant le tour, donc la condition de départ reste vraie, et le tour suivant sera identique. C'est une **boucle infinie** : le baladeur calcule sans arrêt et ne répond plus.",
        "Pour l'éviter, chaque tour doit rapprocher la boucle de sa fin, dans tous les cas, même celui qui n'arrive qu'un jour tous les quatre ans.",
        { pratique: { titre: "Trouver l'oubli", ...qcm("Pourquoi ce compte à rebours ne s'arrête-t-il jamais ?", ["n augmente au lieu de diminuer", "print n'accepte pas les nombres", "La condition est fausse dès le début"], "5, 6, 7… `n` reste toujours plus grand que 0. Il faut écrire `n = n - 1`.", "n = 5\nwhile n > 0:\n    print(n)\n    n = n + 1") } },
      ],
      retenir: "Une **boucle** répète un bloc de code qui n'est écrit qu'une fois.\n\nLa boucle `for` fait un tour pour chaque élément d'une liste, par exemple chaque morceau de musique, et s'arrête après le dernier. La boucle `while` recommence tant qu'une condition est vraie, par exemple tant qu'il reste plus de 365 jours à compter.\n\nAvec `while`, chaque tour doit changer quelque chose, pour que la condition finisse par devenir fausse. Sinon, la boucle tourne sans fin et le programme se bloque. C'est ce qui est arrivé aux baladeurs Zune, le dernier jour de 2008.",
      quiz: [
        qcm("Quelle boucle choisir pour envoyer un message à chaque contact ?", ["for", "while", "if"], "La liste des contacts est connue : `for` la parcourt. `if` ne répète rien."),
        qcm("Qu'est-ce qu'une boucle infinie ?", ["Une boucle dont la condition reste vraie", "Une boucle avec beaucoup d'éléments", "Une boucle placée dans une autre boucle"], "Même très longue, une boucle qui progresse finit par s'arrêter."),
        qcm("Qu'affiche ce programme ?", ["6", "3", "123"], "`total` vaut 1, puis 1 + 2 = 3, puis 3 + 3 = 6. L'affichage a lieu après la boucle.", "total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)"),
        qcm("Que se passe-t-il si une boucle `for` reçoit une liste vide ?", ["Aucun tour n'est exécuté", "Un tour est exécuté", "La boucle devient infinie"], "Il n'y a aucun élément à parcourir. Le programme passe à la suite."),
        qcm("Un programme redemande un mot de passe jusqu'à ce qu'il soit correct. Quelle boucle convient ?", ["while", "for", "Aucune des deux"], "Le nombre d'essais n'est pas connu d'avance. La boucle continue tant que le mot de passe est faux."),
        qcm("Combien de fois « Fin » s'affiche-t-il ?", ["1 fois", "3 fois", "4 fois"], "La dernière ligne n'est pas décalée. Elle ne fait donc pas partie de la boucle.", "for i in range(3):\n    print(\"Tour\")\nprint(\"Fin\")"),
      ],
      sources: [["La panne des Zune du 31 décembre 2008", "https://en.wikipedia.org/wiki/Zune_30"], ["Les boucles, documentation Python", "https://docs.python.org/fr/3/tutorial/controlflow.html#for-statements"]],
    },
    {
      id: "fonctions", titre: "Les fonctions",
      accroche: "Au début des années 1950, à Cambridge, l'équipe de l'ordinateur EDSAC écrit souvent les mêmes calculs. Beaucoup de programmes ont besoin d'une racine carrée ou d'une division. Repartir de zéro à chaque fois prend du temps et ajoute des erreurs.\n\nL'équipe conserve donc ces calculs, une fois écrits et vérifiés, sur des bandes de papier perforé. Pour s'en servir, il suffit de copier la bande voulue dans le nouveau programme. En 1951, cette collection contient déjà 87 morceaux de programme prêts à l'emploi. Les langages actuels ont gardé l'idée, et l'ont rendue beaucoup plus simple.",
      question: "Comment réutiliser un morceau de programme au lieu de le réécrire ?",
      recit: [
        { titre: "Un calcul peut porter un nom" },
        "Un calcul utile revient souvent, dans le même programme ou dans un autre. Le recopier fonctionne, jusqu'au jour où il faut corriger toutes les copies. Les langages actuels proposent mieux : écrire le calcul une seule fois, lui donner un nom, puis l'utiliser par ce nom. C'est une **fonction**.",
        { titre: "Une fonction s'écrit une fois, puis s'appelle" },
        "Un magasin affiche des prix soldés. Le calcul est toujours le même, seuls le prix et la remise changent d'un article à l'autre. Ces deux valeurs sont les **paramètres** de la fonction. Le mot `return` indique le résultat qu'elle rend.",
        { exemple: { moule: "figure", titre: "Une veste à 80 €, remise de 25 %", vue: codeVue("def prix_solde(prix, remise):\n    baisse = prix * remise / 100\n    return prix - baisse\n\nprix_solde(80, 25)") + machineASoldes() } },
        "Les trois premières lignes préparent la fonction, sans rien calculer. C'est l'**appel**, `prix_solde(80, 25)`, qui donne 80 à `prix`, 25 à `remise`, et lance le calcul. Pour un pull à 40 € soldé de 10 %, `prix_solde(40, 10)` rend 36, sans une ligne de plus à écrire.",
        "Le mot `return` est indispensable. Sans lui, la fonction ferait le calcul, puis garderait le résultat pour elle. Python rendrait alors `None`, c'est-à-dire rien.",
        { pratique: { titre: "Suivre un appel", ...qcm("Qu'affiche ce programme ?", ["10", "5", "double(5)"], "La fonction reçoit 5, rend 5 × 2, et `print` affiche ce résultat.", "def double(n):\n    return n * 2\n\nprint(double(5))") } },
        { titre: "Une seule correction suffit" },
        "L'intérêt d'une fonction apparaît surtout quand la règle change. Sur cette facture, le taux de TVA passe de 20 % à 10 %. Une flèche signale chaque ligne à corriger.",
        {
          exemple: {
            moule: "cas", titre: "Quand la TVA change",
            cas: [
              { nom: "Calcul recopié", vue: codeVue("livre  = 12 * 1.20    ←\nstylo  = 3 * 1.20     ←\ncahier = 5 * 1.20     ←\nsac    = 40 * 1.20    ←"), dit: "Quatre lignes à corriger. En oublier une suffit à fausser la facture." },
              { nom: "Avec une fonction", vue: codeVue("def avec_tva(prix):\n    return prix * 1.20  ←\n\nlivre  = avec_tva(12)\nstylo  = avec_tva(3)\ncahier = avec_tva(5)\nsac    = avec_tva(40)"), dit: "Une seule ligne à corriger. Les quatre prix suivent." },
            ],
          },
        },
        "Quatre corrections restent faciles à faire. Dans un logiciel où la même règle apparaît deux cents fois, l'oubli devient presque certain.",
        { titre: "Les fonctions peuvent se partager" },
        "Avec un nom clair, `avec_tva(12)` se comprend sans lire l'intérieur de la fonction. Elle peut donc passer d'une personne à l'autre, comme les bandes de Cambridge. Un ensemble de fonctions prêtes à l'emploi s'appelle toujours une **bibliothèque**.",
        { exemple: { moule: "figure", titre: "Une racine carrée, déjà écrite", vue: codeVue("import math\n\nmath.sqrt(49)") + grand("7.0"), dit: "La première ligne ouvre la bibliothèque de mathématiques de Python. La seconde appelle sa fonction `sqrt`, de l'anglais « square root », racine carrée." } },
        "La méthode de calcul est cachée dans la bibliothèque. Pour s'en servir, il suffit de connaître le nom, les paramètres et le résultat.",
        { pratique: { titre: "Bien nommer", ...qcm("Quel nom convient à une fonction qui vérifie si une adresse e-mail est valide ?", ["email_est_valide", "fonction2", "faire_email_et_autres"], "Le nom annonce la question posée. La réponse sera vraie ou fausse.") } },
      ],
      retenir: "Une **fonction** est un morceau de code qui porte un nom. Elle est écrite une seule fois, puis ce nom suffit pour l'utiliser autant de fois que nécessaire.\n\nElle reçoit des valeurs, ses **paramètres**, et rend un résultat grâce au mot `return`. Une fonction qui calcule un prix soldé reçoit par exemple le prix, 80 €, et la remise, 25 %. Elle rend 60 €.\n\nSi le calcul doit changer, une seule correction suffit, là où un code recopié obligerait à corriger chaque copie. Un ensemble de fonctions écrites pour être partagées s'appelle une **bibliothèque**.",
      quiz: [
        qcm("Que se passe-t-il si une fonction est définie, mais jamais appelée ?", ["Son contenu ne s'exécute pas", "Elle s'exécute une fois", "Python l'efface du fichier"], "`def` prépare la fonction. Seul un appel lance son contenu."),
        qcm("Dans `def aire(l, h):`, que sont `l` et `h` ?", ["Des paramètres", "Des résultats", "Des conditions"], "Ils reçoivent les valeurs données à l'appel, par exemple `aire(3, 4)`."),
        qcm("Une fonction calcule un total mais n'a pas de `return`. Que rend-elle ?", ["None, c'est-à-dire rien", "Le total calculé", "Zéro, la valeur par défaut"], "Sans `return`, le résultat reste à l'intérieur de la fonction et Python rend `None`."),
        qcm("Le même calcul apparaît cinq fois dans un programme. Quel est le risque principal ?", ["Corriger une copie et oublier les autres", "Dépasser le nombre de lignes autorisé", "Obtenir cinq fois plus d'erreurs de syntaxe"], "Une fonction garde la règle à un seul endroit."),
        qcm("Qu'affiche ce programme ?", ["7", "6", "12"], "Le premier appel reçoit 5 et rend 6. Le second reçoit ce 6 et rend 7.", "def plus_un(n):\n    return n + 1\n\nprint(plus_un(plus_un(5)))"),
        qcm("À quoi sert `import math` ?", ["À utiliser une bibliothèque de fonctions", "À copier un fichier dans un dossier", "À lancer tous les calculs du programme"], "Les fonctions de cette bibliothèque deviennent disponibles, comme `math.sqrt`."),
      ],
      sources: [["EDSAC et ses sous-programmes", "https://en.wikipedia.org/wiki/EDSAC"], ["Définir des fonctions, documentation Python", "https://docs.python.org/fr/3/tutorial/controlflow.html#defining-functions"]],
    },
    {
      id: "listes", titre: "Les listes et les dictionnaires",
      accroche: "Dans un immeuble français, le premier étage n'est pas tout en bas : il se trouve au-dessus du rez-de-chaussée. Dans l'ascenseur, le rez-de-chaussée est d'ailleurs souvent noté 0. Une personne habituée à compter autrement peut donc se tromper d'un étage.\n\nLa plupart des langages de programmation comptent comme cet ascenseur. Quand un programme garde plusieurs valeurs à la suite, comme les morceaux d'une playlist, la première porte le numéro 0. Ce numéro sert à retrouver chaque valeur. Il n'est pas toujours pratique : personne ne connaît ses contacts par leur numéro d'ordre.",
      question: "Comment ranger plusieurs valeurs pour les retrouver facilement ?",
      recit: [
        { titre: "Deux façons de regrouper des valeurs" },
        "Une variable par valeur suffit pour deux ou trois valeurs, pas pour trois cents contacts. Il faut les regrouper sous un seul nom, et choisir comment en retrouver une : par sa place, ou par un nom. À ces deux choix correspondent deux rangements, la liste et le dictionnaire.",
        { titre: "La liste range par place" },
        "Une **liste** garde des valeurs dans l'ordre, comme les étages d'un immeuble. Chacune a un numéro, son **indice**. Il commence à 0 parce qu'il compte les pas à faire depuis le début : aucun pas pour atteindre la première valeur, un pas pour la deuxième.",
        { exemple: { moule: "figure", titre: "Une liste de quatre étages", vue: immeuble() } },
        "`etages[1]` donne donc « cafétéria », le deuxième élément. Avec quatre valeurs, le dernier indice est 3. Demander `etages[4]` arrête le programme avec une erreur, `IndexError` : cet écart d'une unité est un piège très courant. Pour atteindre le dernier élément sans compter, Python accepte `etages[-1]`.",
        "Une liste peut aussi grandir. `etages.append(\"toit\")` ajoute un élément à la fin, et l'indice 4 existe alors.",
        { pratique: { titre: "Le deuxième élément", ...qcm("Qu'affiche ce programme ?", ["thé", "café", "eau"], "« café » porte l'indice 0, « thé » l'indice 1.", 'boissons = ["café", "thé", "eau"]\nprint(boissons[1])') } },
        { titre: "Le dictionnaire range par nom" },
        "Pour un répertoire téléphonique, la place n'aide pas : il faudrait savoir que Zoé est le contact numéro 212. Avec une simple liste, le programme doit lire les noms un par un jusqu'à trouver le bon.",
        "Un **dictionnaire** associe directement chaque nom, appelé **clé**, à une valeur. Python calcule un emplacement à partir de la clé et va droit au bon endroit.",
        { exemple: { moule: "figure", titre: "Le numéro de Zoé", vue: deuxRecherches() + codeVue('numeros = {\n  "Zoé": "06 39 98 00 12"\n}\n\nnumeros["Zoé"]') } },
        "Avec quatre contacts, l'écart ne se voit pas. Avec un million, la liste peut demander un million de lectures, alors que le dictionnaire en demande à peu près toujours une seule.",
        { pratique: { titre: "Lire une fiche", ...qcm("Comment obtenir l'âge de Zoé ?", ['fiche["age"]', "fiche[1]", 'fiche["31"]'], "Dans un dictionnaire, la valeur se demande par sa clé.", 'fiche = {"nom": "Zoé", "age": 31}') } },
        { titre: "Le choix dépend de la question posée" },
        "Le bon rangement dépend de la question qui sera posée ensuite. « Quel est l'élément suivant ? » appelle une liste. « Quelle valeur correspond à ce nom ? » appelle un dictionnaire.",
        "Les deux s'emboîtent aussi. Une playlist est une liste, car l'ordre compte, et chaque morceau y est un dictionnaire, avec son titre, son artiste et sa durée.",
      ],
      retenir: "Deux rangements permettent de garder plusieurs valeurs sous un seul nom : la liste et le dictionnaire.\n\nUne **liste** garde les valeurs dans l'ordre. Chacune se retrouve par son numéro, l'**indice**, qui commence à 0. Dans une liste de quatre éléments, le premier porte donc le numéro 0 et le dernier le numéro 3.\n\nUn **dictionnaire** associe chaque valeur à un nom, sa **clé** : le nom « Zoé » mène par exemple à son numéro de téléphone. Python va droit à la bonne valeur, alors qu'il devrait lire une liste élément par élément. La liste convient quand l'ordre compte, le dictionnaire quand il faut chercher par nom.",
      quiz: [
        qcm("Une liste contient 10 éléments. Quel est l'indice du dernier ?", ["9", "10", "11"], "La numérotation commence à 0, donc elle s'arrête à 9."),
        qcm("Quel rangement choisir pour les étapes d'une recette ?", ["Une liste", "Un dictionnaire", "Une seule variable"], "L'ordre des étapes compte : c'est la force d'une liste."),
        qcm("Quel rangement choisir pour trouver un prix à partir d'un code-barres ?", ["Un dictionnaire", "Une liste", "Un simple texte"], "Le code-barres est la clé, le prix est la valeur."),
        qcm("Que contient `notes` à la fin ?", ["[12, 15, 9]", "[9, 12, 15]", "[12, 15]"], "`append` ajoute un élément à la fin de la liste, sans trier.", "notes = [12, 15]\nnotes.append(9)"),
        qcm("Que donne `jours[-1]` ?", ["mercredi", "lundi", "Une erreur"], "L'indice `-1` désigne toujours le dernier élément.", "jours = [\"lundi\", \"mardi\",\n         \"mercredi\"]"),
        qcm("Un programme cherche un nom dans une liste d'un million de noms, sans ordre. Combien de lectures faut-il, dans le pire des cas ?", ["Un million", "Une seule", "Une centaine"], "Le nom peut être le dernier. Un dictionnaire éviterait ce parcours."),
      ],
      sources: [["Structures de données, documentation Python", "https://docs.python.org/fr/3/tutorial/datastructures.html"], ["Table de hachage", "https://fr.wikipedia.org/wiki/Table_de_hachage"]],
    },
    {
      id: "algorithmes", titre: "Les algorithmes",
      accroche: "Voici un jeu à deux. Une personne choisit en secret un nombre entre 1 et 1 000 000. L'autre propose des nombres, et la réponse est chaque fois « plus petit », « plus grand » ou « c'est lui ».\n\nEn essayant au hasard, la partie peut durer des heures. Avec la bonne méthode, vingt questions suffisent, quel que soit le nombre choisi. Un ordinateur rencontre sans cesse ce genre de problème, par exemple pour retrouver un contact parmi des milliers. Sa vitesse l'aide, mais la méthode compte souvent bien plus.",
      question: "Qu'est-ce qui distingue une bonne méthode d'une méthode qui marche ?",
      recit: [
        { titre: "Une bonne méthode marche et reste rapide" },
        "Demander « est-ce 1 ? », puis « est-ce 2 ? », finit aussi par donner la réponse, après un million de questions dans le pire des cas. Les deux méthodes marchent, mais une seule est utilisable.",
        "Une méthode faite d'étapes précises, et qui se termine toujours, s'appelle un **algorithme**. Il existe avant le code et peut s'écrire dans n'importe quel langage.",
        { titre: "Couper en deux élimine la moitié du travail" },
        "La méthode en vingt questions propose toujours le nombre du milieu. Quelle que soit la réponse, la moitié des possibilités disparaît. Voici comment elle trouve 70, entre 1 et 100.",
        { exemple: { moule: "figure", titre: "Sept questions pour trouver 70", vue: septQuestions(), dit: "Chaque barre montre les nombres encore possibles." } },
        "Entre 1 et 100, sept questions suffisent dans tous les cas. Cette méthode s'appelle la **recherche dichotomique**. Elle a une condition : les données doivent être **triées**. Un mot se trouve vite dans un dictionnaire parce que l'ordre alphabétique permet d'écarter la moitié des pages. Dans un livre aux pages mélangées, ouvrir au milieu n'apprendrait rien.",
        { pratique: { titre: "Combien de coupes ?", ...qcm("Avec 8 nombres possibles, combien de coupes en deux faut-il pour n'en garder qu'un ?", ["3", "4", "8"], "8, puis 4, puis 2, puis 1 : trois coupes.") } },
        { titre: "Sans ordre, il faut tout lire" },
        "Quand les données ne sont pas triées, il faut les lire toutes. Une méthode reste nécessaire, car une machine ne voit qu'une valeur à la fois. Pour trouver la photo la plus lourde d'un téléphone, elle garde un record et le compare à chaque nouvelle photo.",
        { exemple: { moule: "figure", titre: "La photo la plus lourde", vue: photoLaPlusLourde() } },
        "À la fin, le record est la réponse : 8 Mo. La machine n'a jamais vu les quatre photos ensemble, et la méthode fonctionnerait aussi bien pour quatre millions. Elle demanderait seulement quatre millions de lectures.",
        { pratique: { titre: "Écrire une méthode", q: "Un programme calcule la moyenne de plusieurs notes. Dans quel ordre procède-t-il ?", ordre: ["Il met le total à zéro", "Il ajoute chaque note au total", "Il divise le total par le nombre de notes", "Il affiche le résultat"], pourquoi: "Le total doit exister avant de recevoir les notes, et la division attend que toutes soient ajoutées." } },
        { titre: "La complexité permet de comparer" },
        "Mesurer des secondes ne suffit pas pour comparer, car elles dépendent de l'ordinateur. La **complexité** décrit plutôt comment le travail grandit avec le nombre de données, noté n. Couper en deux s'écrit `O(log n)`, tout lire s'écrit `O(n)`. Et chercher des photos en double, en comparant chacune à toutes les autres, s'écrit `O(n²)`.",
        {
          exemple: {
            moule: "figure", titre: "Le travail, quand les données augmentent",
            vue: troisCourbes(),
          },
        },
        "Avec dix photos, les trois méthodes se valent. Avec un million de photos, la première demande une vingtaine d'opérations, la deuxième un million, et la dernière mille milliards, soit au moins un quart d'heure de calcul. Un ordinateur dix fois plus rapide n'y changerait pas grand-chose : c'est la méthode qu'il faut changer.",
        { pratique: { titre: "Doubler les données", ...qcm("Une méthode en `O(n²)` prend 1 seconde. Combien de temps environ prendra-t-elle avec deux fois plus de données ?", ["4 secondes", "2 secondes", "1 seconde"], "Deux fois plus de données donnent 2 × 2 = 4 fois plus de travail.") } },
      ],
      retenir: "Un **algorithme** est une méthode faite d'étapes précises, qui se termine toujours. Pour être bonne, elle doit donner le bon résultat, mais aussi demander un travail raisonnable quand les données sont très nombreuses.\n\nVoici un exemple : trouver un nombre secret entre 1 et un million. Essayer tous les nombres peut demander un million de questions. Proposer chaque fois celui du milieu en demande vingt au maximum, car chaque réponse, « plus petit » ou « plus grand », élimine la moitié des possibilités. Cette méthode exige des données triées.\n\nLa **complexité** décrit comment le travail augmente avec la quantité de données. Elle permet de comparer deux méthodes, quelle que soit la vitesse de l'ordinateur.",
      quiz: [
        qcm("Qu'est-ce qu'un algorithme ?", ["Une suite finie d'étapes précises", "Un langage réservé aux calculs", "Un ordinateur très rapide"], "La même méthode peut être suivie à la main ou écrite en Python, en C ou en JavaScript."),
        qcm("Que faut-il pour chercher en coupant en deux ?", ["Des données triées", "Un nombre pair de données", "Des données toutes différentes"], "Sans ordre, rien ne dit dans quelle moitié continuer."),
        qcm("Une liste triée passe de 1 000 à 2 000 noms. Combien d'étapes la recherche dichotomique demande-t-elle en plus ?", ["Environ une", "Environ mille", "Deux fois plus"], "Une seule coupe supplémentaire suffit pour revenir à 1 000 noms."),
        qcm("Quel ordinateur termine le premier, sur un très grand nombre de données ?", ["Un ordinateur lent, avec une méthode en O(log n)", "Un ordinateur rapide, avec une méthode en O(n²)", "Les deux terminent en même temps"], "Quand les données sont assez nombreuses, la méthode compte plus que la machine."),
        qcm("Une longue liste de courses n'est pas triée. Comment savoir si elle contient du sel ?", ["La lire jusqu'à trouver le sel", "L'ouvrir au milieu, puis garder une moitié", "Regarder seulement le premier article"], "Sans ordre, aucune moitié ne peut être écartée."),
        qcm("Une méthode en `O(n)` traite 1 000 photos en 2 secondes. Combien de temps environ prendra-t-elle pour 3 000 photos ?", ["6 secondes", "18 secondes", "2 secondes"], "Le travail augmente au même rythme que les données : trois fois plus de photos, trois fois plus de temps."),
      ],
      sources: [["Recherche dichotomique", "https://fr.wikipedia.org/wiki/Recherche_dichotomique"], ["Analyse de la complexité des algorithmes", "https://fr.wikipedia.org/wiki/Analyse_de_la_complexit%C3%A9_des_algorithmes"]],
    },
    {
      id: "erreurs", titre: "Les erreurs et les tests",
      accroche: "En 1947, à l'université Harvard, les ingénieurs d'un énorme calculateur trouvent un papillon de nuit coincé dans un relais, une pièce qui laisse passer ou coupe le courant. Ils le collent dans leur journal de bord, avec la note « premier cas réel de bug trouvé ».\n\nC'est une plaisanterie. « Bug » veut dire « insecte » en anglais, et les ingénieurs utilisaient déjà ce mot pour parler d'une panne. Dans un programme, un bug est une erreur d'écriture ou de raisonnement. Aucun papillon ne la signale, et elle peut rester cachée pendant des années.",
      question: "Comment trouver une erreur, et éviter qu'elle revienne ?",
      recit: [
        { titre: "Certaines erreurs se voient, d'autres non" },
        "Dans un programme, une erreur se manifeste de deux façons. Soit il s'arrête et affiche un message, qu'il faut savoir lire. Soit il continue et donne un résultat faux, sans prévenir, et il faut alors aller chercher l'erreur. Le programme de facturation d'une boutique va connaître les deux.",
        { titre: "Un message d'erreur se lit de bas en haut" },
        "Ce programme ajoute 5 € de livraison à un prix. Au lancement, Python s'arrête et affiche une **trace** : le chemin qui mène à l'erreur. Elle se lit de bas en haut.",
        {
          exemple: {
            moule: "figure", titre: "Lire une trace",
            vue: codeVue('Traceback (most recent call last):\n  File "facture.py", line 4  ③\n    total = prix + 5         ②\nTypeError: can only          ①\n  concatenate str (not "int")\n  to str'),
            etapes: [
              "**La raison.** `TypeError` annonce un problème de type : Python ne peut pas ajouter un nombre, `int`, à un texte, `str`.",
              "**L'instruction.** C'est `total = prix + 5` qui a échoué.",
              "**L'endroit.** Elle se trouve dans le fichier `facture.py`, à la ligne 4.",
            ],
          },
        },
        "Le message réduit la recherche à une seule question : pourquoi `prix` est-il un texte ? Parce qu'il vient d'un formulaire, et que tout ce qui est tapé au clavier arrive sous forme de texte. `float(prix)` le convertit en nombre, et le programme fonctionne.",
        { pratique: { titre: "Trouver la ligne", q: "Python annonce `NameError: name 'totl' is not defined`. Quelle ligne est en cause ?", lignes: ["prix = 12", "quantite = 3", "total = prix * quantite", "print(totl)"], a: 3, pourquoi: "`totl` n'a jamais été défini : c'est une faute de frappe pour `total`." } },
        { titre: "Un test révèle les erreurs silencieuses" },
        "La facture s'affiche, mais un client se plaint. Le site annonce la livraison gratuite à partir de 50 €, et sa commande de 50 € lui a été facturée 55 €. Python n'a rien signalé : il exécute ce qui est écrit, sans connaître l'intention.",
        "Pour trouver ce genre d'erreur, un **test** compare le résultat obtenu avec le résultat attendu.",
        {
          exemple: {
            moule: "figure", titre: "Trois tests de la livraison",
            vue: codeVue("def livraison(panier):\n    if panier > 50:\n        return 0\n    return 5") + tableau(["Panier", "Attendu", "Obtenu"], [["80 €", "0 €", "0 €"], ["20 €", "5 €", "5 €"], ["50 €", "0 €", "5 €"]], (_, i) => (i === 2 ? "on" : "")),
          },
        },
        "Les deux premiers tests passent et ne révèlent rien. Le troisième vise la **limite**, là où la règle change, et trouve l'erreur : « à partir de 50 » inclut 50, donc il faut écrire `>=`. Zéro et les valeurs vides méritent aussi leur test, car ce sont des cas auxquels personne ne pense.",
        { pratique: { titre: "Le cas oublié", ...qcm("Une fonction calcule la moyenne d'une liste de notes. Quel test a le plus de chances de révéler un problème ?", ["Une liste vide", "Une liste de trois notes", "Une liste de quatre notes"], "La moyenne divise par le nombre de notes. Avec une liste vide, ce serait une division par zéro.") } },
        { titre: "Un test conservé signale le retour d'une erreur" },
        "Une fois la ligne corrigée, les tests restent utiles. Ils s'écrivent dans un fichier à part et se relancent automatiquement à chaque modification du programme.",
        { exemple: { moule: "figure", titre: "Les mêmes tests, gardés dans un fichier", vue: codeVue("assert livraison(80) == 0\nassert livraison(20) == 5\nassert livraison(50) == 0"), dit: "`assert` veut dire « vérifier que ». Si une ligne devient fausse, Python s'arrête et la désigne." } },
        "Dans six mois, quelqu'un réécrira peut-être cette fonction et remettra `>` par mégarde. Le troisième test échouera aussitôt, avant qu'un client ne s'en aperçoive.",
      ],
      retenir: "Quand un programme s'arrête à cause d'une erreur, il affiche un message. En Python, ce message donne la raison de l'arrêt, l'instruction qui a échoué et la ligne où elle se trouve. La raison est écrite à la fin.\n\nParfois, le programme ne s'arrête pas, mais son résultat est faux. Il faut alors écrire des **tests**, qui comparent le résultat obtenu au résultat attendu. Les erreurs se cachent souvent aux limites : si la livraison est gratuite à partir de 50 €, il faut essayer un panier de 50 € exactement.\n\nUne fois l'erreur corrigée, le test est gardé et relancé à chaque modification. Si l'erreur revient, il échoue et la signale.",
      quiz: [
        qcm("Quelle partie d'une trace Python faut-il lire en premier ?", ["La dernière ligne", "La première ligne", "Le nom de l'ordinateur"], "Elle donne le type d'erreur et une explication."),
        qcm("Un programme se termine sans message d'erreur. Est-il forcément juste ?", ["Non, le résultat peut être faux", "Oui, Python l'a vérifié", "Oui, sauf s'il a été très lent"], "Python détecte ce qu'il ne peut pas exécuter. Il ignore ce que l'auteur voulait obtenir."),
        qcm("L'accès est interdit aux moins de 12 ans. Quel âge faut-il tester en priorité ?", ["12 ans", "30 ans", "5 ans"], "Les erreurs de `>` et `>=` se cachent sur le seuil."),
        qcm("Pourquoi garder un test après avoir corrigé une erreur ?", ["Pour être alerté si elle revient", "Pour accélérer le programme", "Pour remplacer la documentation"], "Une modification future peut réintroduire le problème sans que personne ne le remarque."),
        qcm("Que fait `assert total == 10` si `total` vaut 12 ?", ["Il arrête le programme avec une erreur", "Il donne la valeur 10 à `total`", "Il ne fait rien"], "`assert` vérifie une affirmation. Ici, elle est fausse."),
        qcm("Une trace Python indique `line 27`. Qu'est-ce que cela signifie ?", ["Le programme s'est arrêté à la ligne 27", "Le programme contient 27 erreurs", "Les 27 premières lignes sont fausses"], "C'est par là qu'il faut commencer. La cause peut toutefois se trouver un peu plus haut."),
      ],
      sources: [["Le mot « bug » avant l'informatique", "https://en.wikipedia.org/wiki/Bug_(engineering)"], ["Erreurs et exceptions, documentation Python", "https://docs.python.org/fr/3/tutorial/errors.html"]],
    },
  ],
});
