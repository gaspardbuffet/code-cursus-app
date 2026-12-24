const onde = (x) => 60 - 42 * Math.sin(x * Math.PI * 4) * (0.65 + 0.35 * Math.cos(x * Math.PI * 2));

// Quatre tours de processeur. Une seule application travaille à la fois.
const friseDuProcesseur = () => {
  const x = (t) => 82 + 69 * t, y = [24, 74, 124];
  return dessin(172, "Tour 1 : la musique travaille. Tour 2 : la carte. Tour 3 : les messages. Tour 4 : de nouveau la musique. Les autres sont en pause.",
    ["Musique", "Carte", "Messages"].map((n, l) => mot(2, y[l] + 6, n, "nom debut-ligne")), [[1, 3, 0], [2, 4, 1], [3, 4, 2]].map(([a, b, l]) => trace(`M${x(a) + 6} ${y[l]}H${x(b) - 6}`, "tirets")),
    [[0, 0], [1, 1], [2, 2], [3, 0]].map(([t, l]) => boite(x(t), y[l] - 18, 69, 36, t + 1, { classe: "vif" })), fleche(82, 160, 358, 160, "pale"), mot(2, 165, "Temps", "debut-ligne"));
};

// Les demandes d'une application s'arrêtent au système, qui en laisse passer une seule.
const demandesAuSysteme = () => dessin(204, "La lampe de poche fait trois demandes au système. Il accepte le flash et refuse les contacts et la position.",
  boite(2, 72, 84, 60, "Lampe"), fleche(88, 102, 128, 102), boite(130, 4, 84, 196, "Système"),
  ["Flash", "Contacts", "Position"].map((n, i) => { const y = 34 + i * 68; return [i ? trace(`M216 ${y}H238M238 ${y - 9}V${y + 9}`) : fleche(216, y, 256, y, "r"), boite(262, y - 24, 96, 48, n, { classe: i ? "eteint" : "vif" })]; }));

// Toutes les combinaisons d'une, deux et trois lampes.
const combinaisons = () => dessin(166, "Une lampe donne 2 messages, deux lampes en donnent 4, trois lampes en donnent 8.",
  [1, 2, 3].map((n) => { const y = n * 46 - 26; return [mot(2, y, `${n} lampe${n > 1 ? "s" : ""}`, "nom debut-ligne"), mot(2, y + 17, `${2 ** n} messages`, "petit debut-ligne"),
    Array.from({ length: 2 ** n }, (_, c) => Array.from({ length: n }, (_, b) => `<rect class="${(c >> (n - 1 - b)) & 1 ? "fond-vif" : "numero"}" x="${94 + (c % 4) * 68 + b * 16}" y="${y - 4 + Math.floor(c / 4) * 28}" width="12" height="12"/>`))]; }));

// Les deux octets de « é », lus avec deux règles.
const deuxLectures = () => dessin(172, "Les deux mêmes octets, lus ensemble, donnent é. Lus séparément, ils donnent deux autres caractères.",
  boite(96, 4, 84, 40, "octet 1"), boite(180, 4, 84, 40, "octet 2"), fleche(130, 48, 92, 88), fleche(230, 48, 268, 88, "r"),
  boite(40, 92, 92, 46, "é"), mot(86, 162, "lus ensemble"), boite(216, 92, 52, 46, "Ã", { classe: "vif" }), boite(268, 92, 52, 46, "©", { classe: "vif" }), mot(268, 162, "lus séparément"));

// Enregistrer : une copie de la mémoire vive vers le stockage.
const enregistrer = () => dessin(96, "Enregistrer copie le rapport de la mémoire vive vers le stockage. Sans courant, la mémoire vive s'efface et le stockage reste.",
  boite(2, 4, 126, 54, "Mémoire vive"), fleche(132, 31, 228, 31, "r"), mot(180, 21, "Enregistrer", "nom"), boite(232, 4, 126, 54, "Stockage"),
  mot(73, 84, "s'efface sans courant"), mot(295, 84, "reste sans courant"));

// Trois instructions pour compter un mot de plus.
const compterUnMot = () => dessin(118, "Le processeur lit 512 dans la mémoire vive, ajoute 1, puis écrit 513 dans la mémoire vive.",
  boite(2, 4, 112, 110, "Mémoire vive"), boite(246, 4, 112, 110, "Processeur"), numero(302, 24, 2),
  fleche(118, 44, 242, 44), numero(158, 24, 1), mot(196, 30, "512", "nom"), fleche(242, 98, 118, 98, "r"), numero(158, 78, 3), mot(196, 84, "513", "nom"));

// Plus la mémoire est rapide, plus elle est petite.
const niveauxDeMemoire = () => dessin(172, "Le cache est très rapide et tout petit. La mémoire vive est rapide et plus grande. Le stockage est lent et très grand.",
  boite(100, 4, 160, 50, ["Cache", "très rapide, tout petit"]), boite(56, 61, 248, 50, ["Mémoire vive", "rapide, plus grande"]), boite(4, 118, 352, 50, ["Stockage", "lent, très grand"]));

partie({
  titre: "La machine",
  intro: "Ce qui se passe sous l'écran : des 0, des 1 et des composants qui les font circuler.",
  sujets: [
    {
      id: "binaire", titre: "Le binaire",
      accroche: "En avril 1775, près de Boston, des habitants guettent l'arrivée des troupes britanniques. Ils se sont mis d'accord sur un signal : une lanterne allumée dans un clocher si les soldats arrivent par la terre, deux s'ils arrivent par la mer. Quelques lumières dans la nuit suffisent à transmettre une information décisive.\n\nUn ordinateur fonctionne sur le même principe. Il ne contient ni lettres, ni images, seulement d'innombrables petits circuits qui sont dans un état ou dans l'autre, comme une lanterne éteinte ou allumée. Ces deux états sont notés 0 et 1. Pourtant, il enregistre des livres entiers, des photos et des films.",
      question: "Comment tout écrire avec seulement deux signes, 0 et 1 ?",
      recit: [
        { titre: "Deux états pour éviter les erreurs" },
        "Un ordinateur est fait de circuits électriques. Leur faire distinguer dix niveaux de tension serait fragile : à la moindre perturbation, un 6 passerait pour un 7. Avec deux niveaux très éloignés, la confusion devient presque impossible. Les circuits n'utilisent donc que deux états, notés `0` et `1`.",
        "Une information qui n'a que deux valeurs possibles s'appelle un **bit**. Une lampe éteinte ou allumée en est un. Seul, un bit répond tout juste à une question par oui ou par non. Tout le reste vient de la façon de les assembler.",
        { titre: "Chaque lampe double le nombre de messages" },
        "Une lampe permet deux messages : éteinte ou allumée. Une deuxième lampe, posée à côté, donne deux versions à chacun de ces messages, selon qu'elle est elle-même éteinte ou allumée. Cela fait quatre messages. La troisième lampe double encore le total.",
        { exemple: { moule: "figure", titre: "Les messages possibles avec une, deux et trois lampes", vue: combinaisons() } },
        "Le doublement va vite. Huit bits forment un **octet**, l'unité qui sert à mesurer la taille des fichiers, et permettent déjà 256 combinaisons. Seize bits en donnent 65 536, et trente-deux, plus de quatre milliards.",
        { pratique: { titre: "Cinq interrupteurs", ...qcm("Un boîtier a cinq interrupteurs, chacun levé ou baissé. Combien de réglages sont possibles ?", ["32", "10", "25"], "Chaque interrupteur double le total : 2, 4, 8, 16, puis 32.") } },
        { titre: "Chaque place a une valeur" },
        "Ces combinaisons ne veulent encore rien dire. Pour écrire des nombres, il faut décider ce que vaut chaque lampe. L'écriture habituelle fait déjà ce choix : dans 13, le 1 vaut dix et le 3 vaut trois, parce que chaque place vaut dix fois celle de sa droite.",
        "Avec deux signes au lieu de dix, chaque place vaut deux fois celle de sa droite : 1, 2, 4, 8, et ainsi de suite. Le nombre est la somme des places allumées. Cette écriture s'appelle le **binaire**.",
        {
          exemple: {
            moule: "lampes", titre: "Le nombre 13, avec quatre lampes", valeurs: [8, 4, 2, 1], etat: [[1, 1, 0, 1]],
            vue: ([l]) => { const v = [8, 4, 2, 1].filter((_, i) => l[i]); return grand(`${l.join("")} = ${v.reduce((a, b) => a + b, 0)}`, v.join(" + ") || "Toutes les lampes sont éteintes."); },
          },
        },
        "Les lampes 8, 4 et 1 sont allumées, la lampe 2 est éteinte : 13 s'écrit `1101`. Allumer aussi la lampe 2 donne 15, le plus grand nombre possible avec quatre bits. Pour aller plus loin, il faut une place de plus à gauche, qui vaut 16.",
        { pratique: { titre: "Lire un autre nombre", ...qcm("Les places valent 4, 2 et 1. Que vaut `110` ?", ["6", "3", "110"], "Les places 4 et 2 sont allumées : 4 + 2 = 6.") } },
        { titre: "Les mêmes bits peuvent former un dessin" },
        "Rien n'oblige à lire des bits comme un nombre. Rangés en grille, vingt-cinq bits deviennent une mosaïque : `1` pour un carreau clair, `0` pour un carreau foncé.",
        {
          exemple: {
            moule: "lampes", mosaique: true, titre: "Un cœur en vingt-cinq bits",
            etat: [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]],
            vue: (e) => codeVue(e.map((l) => l.join(" ")).join("\n")),
          },
        },
        "Ce sont les mêmes 0 et les mêmes 1 que dans un nombre. Seule la règle de lecture change, et elle est fixée à l'avance, comme le code des lanternes.",
      ],
      retenir: "Les circuits d'un ordinateur ne distinguent que deux états, notés 0 et 1. Une information à deux valeurs s'appelle un **bit**.\n\nSeul, un bit permet deux messages. Chaque bit ajouté double le nombre de possibilités : huit bits, soit un **octet**, en donnent 256. Pour écrire un nombre, chaque place vaut le double de celle de sa droite : `1101` vaut 8 + 4 + 0 + 1, donc 13.\n\nLes mêmes bits peuvent aussi représenter un dessin ou un texte. Tout dépend de la règle de lecture, qui doit être décidée à l'avance.",
      quiz: [
        qcm("Qu'est-ce qu'un bit ?", ["Une information à deux valeurs", "Un chiffre entre 0 et 9", "Un groupe de huit valeurs binaires"], "Un bit vaut 0 ou 1. Un groupe de huit bits est un octet."),
        qcm("Combien de combinaisons donnent quatre bits ?", ["16", "8", "4"], "2 × 2 × 2 × 2 = 16."),
        qcm("Que vaut `1001` ?", ["9", "3", "10"], "Les places valent 8, 4, 2 et 1. Ici : 8 + 1 = 9."),
        qcm("Léo lit `011` et trouve 6. D'où vient l'erreur ?", ["Les places sont lues dans le mauvais sens", "Le bit du milieu a été compté deux fois", "Il n'y a pas d'erreur"], "Les places valent 4, 2 et 1, de gauche à droite. `011` vaut donc 2 + 1 = 3."),
        qcm("Huit bits suffisent-ils pour donner un numéro différent à 300 objets ?", ["Non, ils ne permettent que 256 numéros", "Oui, ils permettent 800 numéros", "Oui, si les objets sont rangés dans l'ordre"], "Il faut un neuvième bit, qui porte le total à 512."),
        qcm("Comment s'écrit 5 en binaire, avec les places 4, 2 et 1 ?", ["`101`", "`110`", "`011`"], "Les places 4 et 1 sont allumées : 4 + 1 = 5."),
      ],
      sources: [["Paul Revere et les lanternes de 1775", "https://fr.wikipedia.org/wiki/Paul_Revere"], ["Système binaire", "https://fr.wikipedia.org/wiki/Syst%C3%A8me_binaire"]],
    },
    {
      id: "medias", titre: "Texte, images et sons",
      accroche: "Un restaurant met son menu en ligne. À la place de « café crème », les clients lisent « cafÃ© crÃ¨me ». La personne qui a tapé le menu n'a pourtant fait aucune faute de frappe, et le fichier n'est pas abîmé.\n\nL'explication tient à la façon dont un ordinateur enregistre un texte. Il ne garde pas des lettres, mais des nombres qui les représentent. Ici, les nombres sont les bons, mais l'ordinateur qui les affiche les lit avec la mauvaise règle. Les images et les sons sont eux aussi transformés en nombres, chacun à sa façon.",
      question: "Comment une lettre, une photo ou une chanson devient-elle une suite de nombres ?",
      recit: [
        { titre: "Une règle relie chaque élément à des nombres" },
        "Un ordinateur n'enregistre que des nombres, écrits en binaire. Pour garder autre chose, il lui faut une règle qui transforme chaque élément en nombres, et qui permet de faire le chemin inverse. Cette règle s'appelle un **encodage**.",
        "Il en existe pour le texte, pour les images et pour les sons. Ce restaurant a besoin des trois : pour les mots de son menu, pour la photo de la tasse et pour la musique de la salle.",
        { titre: "Chaque lettre a un numéro" },
        "Pour le texte, la règle commence par une liste où chaque caractère reçoit un numéro. La liste utilisée aujourd'hui s'appelle **Unicode**. Elle couvre presque toutes les écritures du monde, et même les émojis. A y porte le numéro 65, et é le numéro 233.",
        "Il reste à écrire ces numéros en octets. C'est le rôle d'**UTF-8**, l'encodage le plus répandu sur le web. Les lettres sans accent y tiennent dans un seul octet, les autres caractères en occupent deux, trois ou quatre. Le « é » de « café » en occupe deux, et c'est là que l'affichage peut dérailler.",
        { exemple: { moule: "figure", titre: "Deux octets, deux lectures", vue: deuxLectures() } },
        "Les deux octets sont les mêmes des deux côtés. Lus ensemble, comme le prévoit UTF-8, ils forment « é ». Un logiciel qui suit une ancienne règle, où chaque octet vaut un caractère, y voit « Ã » puis « © ». Rien n'est perdu : le menu redevient lisible dès que le bon encodage est choisi.",
        { pratique: { titre: "La taille d'un mot", ...qcm("Combien d'octets occupe le mot « café » en UTF-8 ?", ["5", "4", "8"], "`c`, `a` et `f` prennent un octet chacun, et `é` en prend deux.") } },
        { titre: "Une image est une grille de points colorés" },
        "La photo de la tasse n'a pas de lettres à numéroter. Elle est donc découpée en une grille de petits carrés, les **pixels**, qui ont chacun une seule couleur. Il reste à écrire cette couleur en nombres.",
        "Un écran fabrique toutes ses couleurs avec trois lumières : une rouge, une verte et une bleue. Trois nombres suffisent, un par lumière, de 0 quand elle est éteinte à 255 quand elle est au maximum. Ce codage s'appelle **RVB**, et chacun des trois nombres tient dans un octet.",
        {
          exemple: {
            moule: "curseurs", titre: "Le brun du café",
            etat: { r: 150, v: 90, b: 40 },
            reglages: [{ nom: "Rouge", cle: "r", min: 0, max: 255 }, { nom: "Vert", cle: "v", min: 0, max: 255 }, { nom: "Bleu", cle: "b", min: 0, max: 255 }],
            vue: ({ r, v, b }) => `<div class="pastille" style="background:rgb(${r},${v},${b})"></div>` + puces([r, v, b].map((x) => x.toString(2).padStart(8, "0"))),
          },
        },
        "Ce brun contient surtout du rouge, un peu de vert et très peu de bleu. Les trois lumières éteintes donnent du noir, les trois au maximum donnent du blanc.",
        "Avec trois octets par pixel, une photo de 12 millions de pixels en demande 36 millions. Des formats comme JPEG réduisent beaucoup ce total, en simplifiant les détails que l'œil distingue mal.",
        { pratique: { titre: "Mélanger des lumières", ...qcm("Quelle couleur donne un pixel réglé sur `255, 255, 0` ?", ["Jaune", "Violet", "Marron"], "Le rouge et le vert sont au maximum, sans bleu. Mélangées, ces deux lumières donnent du jaune, contrairement à la peinture.") } },
        { titre: "Un son est une suite de mesures" },
        "La musique pose un dernier problème, car un son ne se découpe pas en carrés. C'est une vibration de l'air, qui monte et descend en continu. L'ordinateur relève donc son niveau à intervalles réguliers et enregistre chaque mesure sous forme de nombre. Cette opération s'appelle l'**échantillonnage**.",
        {
          exemple: {
            moule: "curseurs", titre: "Reconstruire une vibration",
            etat: { n: 10 },
            reglages: [{ nom: "Nombre de mesures", cle: "n", min: 4, max: 60 }],
            vue: ({ n }) => { const pts = (k) => Array.from({ length: k + 1 }, (_, i) => `${((i / k) * 300).toFixed(1)},${onde(i / k).toFixed(1)}`); return `<svg viewBox="-4 0 308 120" role="img" aria-label="Vibration mesurée ${n} fois"><polyline points="${pts(200).join(" ")}" fill="none" stroke="var(--pale)" stroke-width="2"/><polyline points="${pts(n).join(" ")}" fill="none" stroke="var(--vif)" stroke-width="2.5"/>${pts(n).map((p) => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="3" fill="var(--vif)"/>`).join("")}</svg>`; },
          },
        },
        "La courbe pâle est la vibration d'origine. La courbe rouge est reconstruite à partir des mesures. Quand elles sont trop rares, les variations rapides passent entre deux points et disparaissent. Un CD en enregistre 44 100 par seconde, assez pour restituer les sons les plus aigus que l'oreille humaine perçoit.",
        { pratique: { titre: "Moins de mesures", ...qcm("Un même son est enregistré avec dix fois moins de mesures. Que se passe-t-il ?", ["Le fichier est plus petit et des détails se perdent", "Le fichier est plus petit et le son reste identique", "Le son devient dix fois plus rapide"], "Moins de mesures prennent moins de place, mais les vibrations rapides ne sont plus captées.") } },
        { titre: "Le format du fichier indique la règle à suivre" },
        "Le menu, la photo et la musique sont maintenant des octets, et rien ne les distingue. L'octet `01000001`, qui vaut 65, est un « A » dans un texte, une lumière assez faible dans une photo et une simple mesure dans un son.",
        "Chaque fichier annonce donc son format, souvent par la fin de son nom : `.txt`, `.jpg` ou `.mp3`. Le logiciel sait alors quelle règle appliquer. Quand l'indication manque ou se trompe, le café devient « cafÃ© ».",
      ],
      retenir: "Un ordinateur n'enregistre que des nombres. Un **encodage** est la règle qui transforme un texte, une image ou un son en nombres, et qui permet ensuite de les relire.\n\nDans un texte, chaque caractère a un numéro. Une image est découpée en petits carrés, les **pixels**, et la couleur de chacun s'écrit avec trois nombres, pour le rouge, le vert et le bleu. Un son est mesuré des milliers de fois par seconde, et chaque mesure devient un nombre.\n\nPour relire les données, il faut la règle qui a servi à les écrire. Avec une autre, « café » devient « cafÃ© ».",
      quiz: [
        qcm("À quoi sert un encodage de texte ?", ["Associer chaque caractère à des nombres", "Corriger les fautes d'orthographe", "Rendre un message illisible sans la clé"], "Un encodage est une règle publique et partagée. Rendre un message secret est le rôle du chiffrement."),
        qcm("Que décrivent trois nombres comme `255, 0, 0` ?", ["Un pixel rouge", "Un pixel noir", "Trois pixels voisins"], "Le premier nombre règle le rouge. Il est au maximum, les deux autres sont à zéro."),
        qcm("Une image double en largeur et en hauteur. Combien de pixels contient-elle ?", ["Quatre fois plus", "Deux fois plus", "Autant qu'avant"], "2 fois plus de colonnes et 2 fois plus de lignes : 2 × 2 = 4."),
        qcm("Une photo est ouverte par erreur dans un éditeur de texte. Que s'affiche-t-il ?", ["Des caractères sans aucun sens", "La photo, mais en noir et blanc", "Une phrase qui décrit la photo"], "L'éditeur applique la règle du texte à des octets qui décrivent des couleurs."),
        qcm("Deux textes ont le même nombre de caractères, l'un en anglais, l'autre en chinois. Lequel est le plus lourd en UTF-8 ?", ["Le texte en chinois", "Le texte en anglais", "Ils ont la même taille"], "Une lettre sans accent occupe un octet. Un caractère chinois en occupe en général trois."),
        qcm("De quelle couleur est un pixel réglé sur `40, 40, 40` ?", ["Gris très foncé", "Blanc", "Bleu foncé"], "Les trois lumières ont la même intensité, et elle est faible."),
      ],
      sources: [["UTF-8", "https://fr.wikipedia.org/wiki/UTF-8"], ["Rouge vert bleu", "https://fr.wikipedia.org/wiki/Rouge_vert_bleu"], ["Échantillonnage du signal", "https://fr.wikipedia.org/wiki/%C3%89chantillonnage_(signal)"]],
    },
    {
      id: "processeur", titre: "Le processeur et la mémoire",
      accroche: "Une personne tape un rapport sur son ordinateur. Elle en est à la troisième page et n'a pas encore cliqué sur « Enregistrer ». Soudain, une coupure de courant éteint la machine.\n\nQuand l'électricité revient, elle rallume l'ordinateur. Les photos de l'été dernier, rangées dans un dossier, s'ouvrent normalement. Mais les trois pages du rapport ont disparu, alors qu'elles étaient affichées à l'écran quelques minutes plus tôt. L'ordinateur ne gardait donc pas les photos et le rapport au même endroit.",
      question: "Où se trouvait ce texte, et pourquoi a-t-il disparu alors que les photos sont restées ?",
      recit: [
        { titre: "Deux mémoires aux rôles différents" },
        "Un ordinateur garde ses données à deux endroits. Le **stockage**, un SSD ou un disque dur, les conserve même sans électricité : c'est là que se trouvaient les photos. La **mémoire vive**, ou RAM, contient ce qui est en cours d'utilisation, et elle a besoin de courant pour ne pas tout oublier.",
        "Les trois pages du rapport n'existaient que dans la mémoire vive. Les voir à l'écran donnait l'impression qu'elles étaient en sécurité, alors qu'il n'en existait aucune copie ailleurs.",
        { titre: "Enregistrer, c'est copier" },
        "Quand un document s'ouvre, l'ordinateur le copie du stockage vers la mémoire vive. Chaque lettre tapée modifie ensuite cette copie, et elle seule. La commande « Enregistrer » fait le chemin inverse : elle copie le texte de la mémoire vive vers le stockage.",
        {
          exemple: {
            moule: "figure", titre: "Ce que fait « Enregistrer »", vue: enregistrer(),
          },
        },
        "Le rapport n'a jamais été copié. Quand le courant s'est coupé, la mémoire vive s'est effacée, et le stockage n'avait rien reçu. Beaucoup de logiciels évitent ce problème en lançant la copie eux-mêmes, toutes les quelques minutes : c'est la sauvegarde automatique.",
        { titre: "La mémoire vive fait gagner du temps au processeur" },
        "Écrire directement sur le stockage éviterait ces pertes. Mais le texte doit aussi être traité par le **processeur**, la pièce qui exécute les instructions des programmes. Chacune est minuscule : lire une valeur, additionner, comparer, écrire un résultat. Même le compteur de mots, en bas de la page, lui en demande trois à chaque nouveau mot.",
        {
          exemple: {
            moule: "figure", titre: "Un mot de plus dans le compteur", vue: compterUnMot(),
            etapes: ["**Lire** le nombre de mots dans la mémoire vive : 512.", "**Ajouter** 1, à l'intérieur du processeur.", "**Écrire** le résultat, 513, dans la mémoire vive."],
          },
        },
        "Un processeur fait environ trois milliards de calculs simples par seconde, à condition d'avoir les données sous la main. Quand il en manque une, il doit la faire venir et attendre. Cette attente paraît minuscule, mais elle suffirait à faire beaucoup d'autres calculs.",
        {
          exemple: {
            moule: "table", titre: "Ce que coûte l'attente d'une seule donnée",
            tete: ["La donnée se trouve", "Calculs perdus"],
            lignes: [["En mémoire vive", "**300**"], ["Sur un SSD", "**300 000**"], ["Sur un disque dur", "**30 millions**"]],
            dit: "Ce sont des ordres de grandeur.",
          },
        },
        "Lire une donnée sur un SSD fait perdre mille fois plus de temps que la lire en mémoire vive. C'est pourquoi l'ordinateur copie le document en mémoire vive dès son ouverture, puis travaille sur cette copie. L'inconvénient est connu : sans courant, elle disparaît.",
        { pratique: { titre: "Dix points de plus", q: "Une joueuse gagne 10 points. Dans quel ordre le processeur met-il son score à jour ?", ordre: ["Il lit l'ancien score dans la mémoire vive", "Il ajoute 10 à ce score", "Il écrit le nouveau score dans la mémoire vive"], pourquoi: "Le calcul se fait dans le processeur. Il va d'abord chercher la valeur, puis il remplace l'ancienne par le résultat." } },
        { titre: "Le cache réduit encore l'attente" },
        "Trois cents calculs perdus à chaque donnée, c'est encore beaucoup. Le processeur garde donc tout près de lui une copie des données qu'il vient d'utiliser, dans une petite **mémoire cache**. S'il en a de nouveau besoin, il n'attend presque plus : quelques calculs perdus au lieu de trois cents.",
        "Tout mettre dans le cache serait idéal, mais cette mémoire est coûteuse et prend beaucoup de place. Un ordinateur en a très peu et répartit ses données sur trois niveaux.",
        { exemple: { moule: "figure", titre: "Trois niveaux de mémoire", vue: niveauxDeMemoire() } },
        "Chaque niveau échange de la place contre de la vitesse. Quand la mémoire vive est pleine, l'ordinateur déplace une partie de son contenu vers le stockage, et tout ralentit.",
        { pratique: { titre: "Trop d'onglets", ...qcm("Un ordinateur ralentit quand cinquante onglets et trois logiciels sont ouverts. Quelle ressource manque probablement ?", ["La mémoire vive", "Le stockage", "La taille de l'écran"], "Tout ce qui est ouvert occupe la mémoire vive. Une fois pleine, la machine se rabat sur le stockage, bien plus lent.") } },
      ],
      retenir: "Le texte se trouvait seulement dans la **mémoire vive**, l'espace où l'ordinateur garde ce qui est en cours d'utilisation. Cette mémoire se vide quand le courant est coupé.\n\nEnregistrer un texte, c'est le copier vers le **stockage**, un SSD ou un disque dur, qui conserve les données sans électricité. Ici, rien n'avait été enregistré : il n'existait donc aucune copie.\n\nL'ordinateur travaille quand même en mémoire vive, car elle est environ mille fois plus rapide qu'un SSD. Avec le stockage seul, le **processeur**, la pièce qui fait les calculs, passerait presque tout son temps à attendre les données.",
      quiz: [
        qcm("Que fait le processeur ?", ["Il exécute des instructions", "Il conserve les fichiers", "Il affiche les couleurs"], "Lire, calculer, comparer, écrire : le processeur enchaîne des instructions très simples."),
        qcm("Que devient la mémoire vive sans courant ?", ["Elle se vide", "Elle se copie sur le SSD", "Elle garde les derniers fichiers"], "La mémoire vive a besoin d'électricité pour conserver ses données."),
        qcm("Une application est installée mais fermée. Où se trouve-t-elle ?", ["Sur le stockage", "En mémoire vive", "Dans le processeur"], "Elle attend sur le stockage. À l'ouverture, elle est copiée en mémoire vive."),
        qcm("Pourquoi ne pas remplacer toute la mémoire par du cache ?", ["Le cache est rapide, mais petit et coûteux", "Le cache est plus lent que la mémoire vive", "Le cache ne fonctionne que pour les jeux"], "Chaque niveau est un compromis entre la vitesse, la place et le prix."),
        qcm("Un document est ouvert et modifié, mais pas enregistré. Quelle version se trouve sur le stockage ?", ["L'ancienne version", "La nouvelle version", "Aucune version"], "Les modifications ne sont encore que dans la mémoire vive."),
        qcm("Pourquoi un jeu copie-t-il ses images en mémoire vive au début d'un niveau ?", ["Pour que le processeur les obtienne plus vite", "Pour les conserver après l'arrêt de la machine", "Pour libérer de la place sur le stockage"], "Aller les chercher sur le stockage à chaque instant ralentirait le jeu."),
      ],
      sources: [["Processeur", "https://fr.wikipedia.org/wiki/Processeur"], ["Mémoire vive", "https://fr.wikipedia.org/wiki/M%C3%A9moire_vive"], ["Hiérarchie de mémoire", "https://fr.wikipedia.org/wiki/Hi%C3%A9rarchie_de_m%C3%A9moire"]],
    },
    {
      id: "systeme", titre: "Le système d'exploitation",
      accroche: "En 1991, un étudiant finlandais, Linus Torvalds, cherche à comprendre comment fonctionne son ordinateur. Il écrit deux petits programmes : le premier affiche des A à l'écran, le second affiche des B. Il en écrit ensuite un troisième, qui laisse travailler le premier un court instant, puis le second, et ainsi de suite. Les deux semblent alors fonctionner en même temps.\n\nCe troisième programme, complété pendant des mois, est devenu Linux, un système d'exploitation. Linux fait aujourd'hui fonctionner les téléphones Android, où des dizaines d'applications se partagent un seul appareil. Elles ont remplacé les A et les B, mais le problème à résoudre est resté le même.",
      question: "Que fait un système d'exploitation, et pourquoi en faut-il un ?",
      recit: [
        { titre: "Un programme qui partage la machine" },
        "Un téléphone peut jouer un morceau, suivre un trajet et recevoir un message au même moment. Ces trois applications ont besoin du même processeur et de la même mémoire, mais chacune est écrite sans connaître les autres. Aucune ne peut donc organiser le partage.\n\nC'est le travail du **système d'exploitation** : un programme placé entre les applications et la machine. Windows, macOS, Linux, Android et iOS en sont.",
        { titre: "Chaque application a son tour" },
        "Quand une application s'ouvre, le système la copie du stockage vers la mémoire vive. Elle devient alors un **processus**, c'est-à-dire un programme en cours d'exécution.\n\nLe système confie ensuite le processeur à un processus pendant un temps très court, souvent quelques millisecondes. Puis il l'interrompt, note où il en était, et passe au suivant. Grâce à cette note, chaque processus reprend plus tard exactement au même endroit.\n\nVoici quatre tours de suite sur un téléphone où la musique, la carte et les messages sont ouverts. Les numéros d'instructions sont inventés :",
        {
          exemple: {
            moule: "figure", titre: "Trois applications, un processeur", vue: friseDuProcesseur(),
            etapes: [
              "La musique a le processeur. Elle exécute ses instructions 1 à 500 et prépare la suite du morceau.",
              "Le système l'interrompt et note 500. Il donne le processeur à la carte, qui calcule la position.",
              "Il interrompt la carte et note 300. Les messages passent à leur tour.",
              "La musique retrouve le processeur et reprend à l'instruction 501, comme si elle ne s'était jamais arrêtée.",
            ],
          },
        },
        "La musique s'est donc arrêtée pendant deux tours. Rien ne s'entend, car elle avait préparé un peu de son d'avance et ces pauses sont très courtes.\n\nLes processeurs actuels ont plusieurs cœurs, et chaque cœur peut exécuter un processus. Mais il y a bien plus de processus que de cœurs : l'alternance reste nécessaire.",
        { titre: "Chaque application a sa zone de mémoire" },
        "Pendant ces pauses, les données de chaque application restent en mémoire vive, les unes à côté des autres. Si la carte pouvait écrire dans la partie réservée à la musique, une seule erreur de sa part suffirait à couper le son.\n\nLe système attribue donc à chaque processus sa propre zone de mémoire, et le processeur bloque tout accès en dehors. Une application en panne n'abîme pas les autres : le système peut la fermer et récupérer sa place.",
        { pratique: { titre: "L'application figée", ...qcm("Une application ne répond plus, mais la musique continue. Pourquoi ?", ["Chaque application a sa mémoire et son tour", "La musique n'a pas besoin du processeur", "L'application figée s'est fermée toute seule"], "L'application figée ne peut ni toucher à la mémoire de la musique, ni garder le processeur : le système l'interrompt à la fin de son tour.") } },
        { titre: "Les accès passent par le système" },
        "Il reste ce que toutes les applications partagent : les fichiers, la caméra, le micro, la position. Là encore, aucune n'y accède directement. Elle adresse une demande au système, qui effectue l'opération à sa place.\n\nPuisque chaque demande passe par lui, le système peut aussi la refuser. C'est le principe des **autorisations**. La question « Autoriser l'accès aux contacts ? » s'affiche quand une application a fait une demande et que le système attend une réponse.\n\nVoici ce qui se passe avec une application de lampe de poche qui demande plus que nécessaire :",
        { exemple: { moule: "figure", titre: "Trois demandes, une seule acceptée", vue: demandesAuSysteme(), dit: "Le système allume le flash pour l'application. Pour les contacts et la position, elle ne reçoit rien." } },
        "La lampe éclaire malgré deux refus, car ni les contacts ni la position ne servent à éclairer. Une demande sans rapport avec l'usage de l'application peut être refusée.",
        { pratique: { titre: "Le trajet d'une demande", ...qcm("Une application de retouche veut ouvrir une photo. Quel chemin suit la demande ?", ["Application, système, stockage", "Application, stockage, système", "Application, processeur, écran"], "L'application demande. Le système vérifie l'autorisation, puis lit le fichier sur le stockage.") } },
      ],
      retenir: "Un **système d'exploitation**, comme Windows, macOS, Android ou iOS, est le programme qui partage l'ordinateur entre les applications. Il est nécessaire parce qu'elles utilisent toutes la même machine, sans se connaître entre elles.\n\nIl donne le processeur à chaque application à tour de rôle, si vite que toutes semblent avancer en même temps. Il réserve aussi à chacune sa propre zone de mémoire : si l'une tombe en panne, les autres continuent.\n\nEnfin, il contrôle l'accès aux fichiers, à la caméra ou à la position. Une application doit demander, et le système peut refuser.",
      quiz: [
        qcm("Lequel est un système d'exploitation ?", ["Android", "Google Chrome", "Wi-Fi"], "Chrome est un programme qui tourne sur un système. Le Wi-Fi est un moyen de communication."),
        qcm("Qu'est-ce qu'un processus ?", ["Un programme en cours d'exécution", "Un programme installé, mais fermé", "Une pièce du processeur"], "Le même programme peut être installé sans être lancé. Il devient un processus quand il s'exécute."),
        qcm("Pourquoi plusieurs applications semblent-elles avancer en même temps ?", ["Le système alterne très vite entre elles", "Chacune possède son propre ordinateur", "Elles attendent toutes la même seconde"], "Le système distribue de très courts tours de processeur, sur un ou plusieurs cœurs."),
        qcm("Un jeu de cartes hors ligne demande l'accès au micro. Que faire ?", ["Refuser, l'accès semble inutile au jeu", "Accepter, sinon le téléphone s'arrête", "Accepter, le micro ne capte rien"], "Une autorisation peut souvent être accordée plus tard, si un besoin apparaît."),
        qcm("Un processeur a huit cœurs, et deux cents processus sont ouverts. Que fait le système ?", ["Il les fait passer tour à tour sur les huit cœurs", "Il refuse d'en ouvrir plus de huit", "Il ferme les plus anciens"], "Chaque cœur exécute un processus à la fois. Les autres attendent leur tour, pendant un temps très court."),
        qcm("Une carte tente de lire les données d'une application bancaire ouverte à côté. Que se passe-t-il ?", ["L'accès est bloqué", "Elle lit les données sans difficulté", "Le téléphone lui envoie une copie"], "Chaque application a sa propre zone de mémoire, et rien ne permet d'en sortir."),
      ],
      sources: [["Système d'exploitation", "https://fr.wikipedia.org/wiki/Syst%C3%A8me_d%27exploitation"], ["Les débuts de Linux, racontés par Linus Torvalds", "https://www.cs.cmu.edu/~awb/linux.history.html"]],
    },
  ],
});
