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
    Array.from({ length: 2 ** n }, (_, c) => Array.from({ length: n }, (_, b) => `<rect class="${(c >> (n - 1 - b)) & 1 ? "lampe" : "numero"}" x="${94 + (c % 4) * 68 + b * 16}" y="${y - 4 + Math.floor(c / 4) * 28}" width="12" height="12"/>`))]; }));

// Treize en décimal puis en binaire : la valeur de chaque place est au-dessus de son chiffre.
const deuxSystemes = () => dessin(176, "Treize s'écrit 13 en décimal, soit une dizaine et trois unités. Il s'écrit 1101 en binaire, soit 8 plus 4 plus 1.",
  [["Décimal", [10, 1], [1, 3], "10 + 3"], ["Binaire", [8, 4, 2, 1], [1, 1, 0, 1], "8 + 4 + 1"]].map(([nom, places, chiffres, somme], l) => {
    const y = 30 + l * 92, x = (i) => 84 + (4 - places.length + i) * 48;
    return [mot(2, y + 28, nom, "nom debut-ligne"), places.map((p, i) => [mot(x(i) + 22, y - 10, `${p}`, "petit"), boite(x(i), y, 44, 44, `${chiffres[i]}`, { classe: chiffres[i] ? "" : "eteint" })]), mot(320, y + 28, somme)];
  }));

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
      cadre: "Un ordinateur garde des textes, des photos et des programmes sous forme de signaux électriques. Ses circuits de calcul n'en distinguent que deux. Toute information doit donc être écrite avec deux signes, 0 et 1. Un signe seul dit très peu de chose, mais leur nombre n'est pas limité.",
      notions: [
        ["Bit", "« binary digit », chiffre binaire", "Une information à deux valeurs, 0 ou 1."],
        ["Octet", "", "Un groupe de huit bits, l'unité qui mesure la taille des fichiers."],
        ["Décimal", "", "L'écriture habituelle des nombres, avec dix chiffres."],
        ["Binaire", "", "L'écriture des nombres avec deux chiffres, 0 et 1."],
      ],
      question: "Comment tout écrire avec seulement deux signes, 0 et 1 ?",
      recit: [
        { titre: "Deux états suffisent pour écrire une information" },
        "Une information qui n'a que deux valeurs possibles s'appelle un **bit**. Ses deux valeurs sont notées `0` et `1`. Aucun chiffre n'est inscrit dans la machine. Les signes 0 et 1 sont les noms donnés à deux états électriques, comme une tension basse et une tension haute.",
        "Distinguer dix niveaux de tension serait possible, mais fragile. À la moindre perturbation, un 6 passerait pour un 7. Deux niveaux très éloignés se confondent beaucoup moins. Les circuits qui calculent n'utilisent donc que deux états.",
        { cas: { titre: "Un immeuble transformé en écran", texte: "À l'automne 2001, un club d'informatique place une lampe derrière 144 fenêtres d'un immeuble de Berlin. Un ordinateur allume ou éteint chacune d'elles. Des passants y jouent à Pong avec leur téléphone.\n\nUne fenêtre a deux états, comme un bit. Seule, elle ne montre presque rien. L'image naît de l'ensemble." } },
        { titre: "Chaque bit ajouté double les possibilités" },
        "Une lampe éteinte ou allumée est un bit. Elle permet deux messages. Avec une deuxième lampe, chacun de ces deux messages existe en deux versions, ce qui en fait quatre. La troisième lampe double encore le total.",
        { exemple: { moule: "figure", titre: "Une, deux, puis trois lampes", vue: combinaisons() } },
        "Six lampes donnent donc 64 combinaisons, en comptant celle où toutes sont éteintes. Huit bits forment un **octet**, l'unité qui sert à mesurer la taille des fichiers. Un octet permet 256 combinaisons, et deux octets en permettent 65 536.",
        { pratique: { titre: "Cinq interrupteurs", ...qcm("Un boîtier a cinq interrupteurs, chacun levé ou baissé. Combien de réglages sont possibles ?", ["32", "10", "25"], "Chaque interrupteur double le total : 2, 4, 8, 16, puis 32. Multiplier 5 par 2 oublie que les positions se combinent.") } },
        { titre: "Le décimal compte par dix, le binaire par deux" },
        "Les nombres de tous les jours s'écrivent en **décimal**, avec dix chiffres, de 0 à 9. Après 9, il n'y a plus de chiffre disponible. Il faut ouvrir une place à gauche et écrire 10, soit une dizaine et zéro unité. Chaque place vaut donc dix fois celle de sa droite : 1, 10, 100.",
        "Le **binaire** suit la même règle avec deux chiffres seulement, 0 et 1. La place à gauche s'ouvre donc bien plus tôt. Après 1, le nombre deux s'écrit déjà `10`. Chaque place vaut donc deux fois celle de sa droite : 1, 2, 4, 8.",
        { exemple: { moule: "figure", titre: "Le nombre treize, écrit deux fois", vue: deuxSystemes() } },
        "Les deux écritures désignent la même quantité. Pour lire un nombre binaire, il faut additionner les places marquées `1`. Une lampe allumée peut tenir le rôle du `1`, et une lampe éteinte celui du `0`.",
        {
          exemple: {
            moule: "lampes", titre: "Le nombre 13, avec quatre lampes", valeurs: [8, 4, 2, 1], etat: [[1, 1, 0, 1]],
            vue: ([l]) => { const v = [8, 4, 2, 1].filter((_, i) => l[i]); return grand(`${l.join("")} = ${v.reduce((a, b) => a + b, 0)}`, v.join(" + ") || "Toutes les lampes sont éteintes."); },
          },
        },
        "Les lampes 8, 4 et 1 sont allumées, donc 13 s'écrit `1101`. Avec quatre bits, le plus grand nombre possible est 15. Pour écrire 16, il faut une place de plus à gauche.",
        { pratique: { titre: "Lire un autre nombre", ...qcm("Les places valent 4, 2 et 1. Que vaut `110` ?", ["6", "3", "110"], "Les places 4 et 2 sont marquées 1, donc 4 + 2 = 6. Lire « cent dix » serait appliquer la règle des dizaines.") } },
        { titre: "Une règle donne leur sens aux bits" },
        "Les mêmes bits peuvent représenter autre chose qu'un nombre. Rangés en grille, comme les fenêtres de l'immeuble, vingt-cinq bits forment une petite mosaïque où `1` désigne un carreau clair et `0` un carreau foncé.",
        {
          exemple: {
            moule: "lampes", mosaique: true, titre: "Un cœur en vingt-cinq bits",
            etat: [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]],
            vue: (e) => codeVue(e.map((l) => l.join(" ")).join("\n")),
          },
        },
        "Rien dans ces 0 et ces 1 n'indique qu'il s'agit d'un cœur. Il faut connaître la règle de lecture, choisie à l'avance. À Berlin aussi, l'ordinateur devait savoir quelle fenêtre correspondait à chaque bit.",
      ],
      retenir: "Un ordinateur assemble des éléments qui n'ont que deux états, notés 0 et 1. Une information à deux valeurs s'appelle un **bit**. Chaque bit ajouté double le nombre de possibilités. Huit bits, soit un **octet**, en donnent 256.\n\nL'écriture habituelle des nombres, le **décimal**, a dix chiffres. Chaque place y vaut dix fois celle de sa droite. Le **binaire** n'a que deux chiffres, donc chaque place y vaut seulement le double. Ainsi, `1101` vaut 8 + 4 + 0 + 1, c'est-à-dire 13.\n\nLes mêmes bits peuvent aussi représenter une lettre ou un dessin. Ils n'ont pas de sens par eux-mêmes : une règle de lecture, choisie à l'avance, dit comment les comprendre.",
      quiz: [
        qcm("Une machine range ses pièces en deux tas, « bonne » ou « mauvaise ». Combien de bits par pièce faut-il pour noter le résultat ?", ["Un seul", "Deux", "Huit"], "Deux valeurs possibles tiennent dans un bit. Il en faudrait deux pour distinguer quatre tas."),
        qcm("Un cadenas a trois molettes, et chacune n'a que les chiffres 0 et 1. Combien de codes sont possibles ?", ["8", "6", "9"], "Chaque molette double le total : 2, puis 4, puis 8."),
        qcm("Que vaut `1001` si les places valent 8, 4, 2 et 1 ?", ["9", "3", "1 001"], "Les places 8 et 1 sont marquées 1, donc 8 + 1 = 9."),
        qcm("Léo lit `011` et trouve 6. D'où vient son erreur ?", ["Il a lu les places dans le mauvais sens", "Il a compté deux fois le bit du milieu", "Il a oublié le premier bit"], "De gauche à droite, les places valent 4, 2 et 1. `011` vaut donc 2 + 1 = 3."),
        qcm("Un musée veut donner un numéro différent à 300 objets, sur huit bits. Est-ce possible ?", ["Non, il manque 44 numéros", "Oui, il restera 500 numéros libres", "Oui, si les objets sont bien triés"], "Huit bits donnent 256 combinaisons. Un neuvième bit porterait le total à 512."),
        qcm("Pourquoi les circuits de calcul utilisent-ils deux états plutôt que dix ?", ["Deux états éloignés se confondent beaucoup moins", "Deux états occupent moins de place", "Dix états ne peuvent pas exister dans un circuit"], "Deux niveaux de tension très éloignés restent reconnaissables malgré les perturbations."),
      ],
      rappels: [
        qcm("Une guirlande a quatre ampoules, chacune allumée ou éteinte. Combien de motifs différents peut-elle afficher ?", ["16", "8", "4"], "Chaque ampoule double le nombre de motifs : 2, 4, 8, puis 16."),
        qcm("Un capteur enregistre `01000001`. Le résultat est-il un nombre ou une lettre ?", ["Les bits seuls ne le disent pas", "Un nombre, puisque ce sont des chiffres", "Une lettre, puisqu'il y a huit bits"], "Les mêmes bits peuvent valoir 65 ou désigner la lettre A. C'est la règle de lecture qui tranche."),
      ],
      sources: [["Blinkenlights, l'immeuble devenu écran (en anglais)", "https://blinkenlights.de/en/blinkenlights"], ["Système binaire", "https://fr.wikipedia.org/wiki/Syst%C3%A8me_binaire"]],
    },
    {
      id: "medias", titre: "Texte, images et sons",
      cadre: "Un fichier ne contient ni lettres, ni couleurs, ni sons. Il contient des bits, qui se lisent comme des nombres. Pour garder un texte, une photo ou une chanson, il faut donc une règle qui les transforme en nombres. La même règle sert ensuite à les relire.",
      notions: [
        ["Encodage", "", "La règle qui relie un contenu à des nombres."],
        ["Unicode", "", "La liste qui donne un numéro à chaque caractère."],
        ["UTF-8", "« Unicode Transformation Format », sur 8 bits", "L'encodage de texte le plus courant sur le web."],
        ["Pixel", "« picture element », élément d'image", "Un point d'une image, avec une seule couleur."],
        ["Échantillonnage", "", "La mesure d'un son à intervalles réguliers."],
      ],
      question: "Comment une lettre, une photo ou une chanson devient-elle une suite de nombres ?",
      recit: [
        { titre: "Une règle relie chaque élément à des nombres" },
        "Un texte, une image et un son n'ont pas la même forme. Chacun a donc sa propre règle pour devenir une suite de nombres, puis pour redevenir lisible, visible ou audible.",
        "Cette règle s'appelle un **encodage**. Relire un fichier avec un autre encodage que le sien donne un résultat faux, même si le fichier est intact.",
        { titre: "Chaque caractère du texte a un numéro" },
        "Pour le texte, tout commence par une grande liste où chaque caractère reçoit un numéro. Elle s'appelle **Unicode** et couvre la plupart des écritures du monde, ainsi que les émojis. La lettre A y porte le numéro 65, et la lettre é le numéro 233.",
        "Il reste à écrire ces numéros en octets. L'encodage le plus courant sur le web s'appelle **UTF-8**. Il utilise un octet pour une lettre sans accent, et de deux à quatre octets pour les autres caractères. Le « é » de « café » en occupe deux.",
        { cas: { titre: "Un menu illisible", texte: "Sur le site d'un restaurant imaginaire, le menu propose un « cafÃ© crÃ¨me ». Le gérant a pourtant bien tapé « café crème », et son fichier s'affiche correctement sur son ordinateur.\n\nLe fichier n'est pas abîmé. Il est écrit en UTF-8, et le site le lit avec une autre règle." } },
        { exemple: { moule: "figure", titre: "Deux octets, deux lectures", vue: deuxLectures() } },
        "Les deux octets sont les mêmes des deux côtés. Le site suit une ancienne règle, où chaque octet vaut un caractère. Il affiche donc « Ã » puis « © » à la place de « é ». Le menu redevient lisible dès que le site utilise UTF-8.",
        { pratique: { titre: "La taille d'un mot", ...qcm("Combien d'octets occupe le mot « café » en UTF-8 ?", ["5", "4", "8"], "Les lettres c, a et f prennent un octet chacune, et é en prend deux.") } },
        { titre: "Une photo est une grille de points colorés" },
        "Une photo est découpée en une grille de petits éléments, les **pixels**. Chacun a une seule couleur, qu'il faut encore écrire en nombres.",
        "Un écran produit ses couleurs avec trois lumières, une rouge, une verte et une bleue. Trois nombres décrivent donc un pixel. Chacun va de 0, lumière éteinte, à 255, lumière au maximum, et tient dans un octet.",
        {
          exemple: {
            moule: "curseurs", titre: "Le brun du café",
            etat: { r: 150, v: 90, b: 40 },
            reglages: [{ nom: "Rouge", cle: "r", min: 0, max: 255 }, { nom: "Vert", cle: "v", min: 0, max: 255 }, { nom: "Bleu", cle: "b", min: 0, max: 255 }],
            vue: ({ r, v, b }) => `<div class="pastille" style="background:rgb(${r},${v},${b})"></div>` + puces([r, v, b].map((x) => x.toString(2).padStart(8, "0"))),
          },
        },
        "Ce brun contient surtout du rouge, moins de vert et peu de bleu. Trois lumières éteintes donnent du noir, et trois lumières au maximum donnent du blanc.",
        "À trois octets par pixel, une photo de 12 millions de pixels occuperait 36 millions d'octets. Un format comme JPEG réduit beaucoup cette taille, en simplifiant des détails que l'œil distingue mal.",
        { pratique: { titre: "Mélanger des lumières", ...qcm("Quelle couleur donne un pixel réglé sur `255, 255, 0` ?", ["Jaune", "Violet", "Marron"], "Le rouge et le vert sont au maximum, sans bleu. Deux lumières qui s'ajoutent donnent du jaune, contrairement à deux peintures.") } },
        { titre: "Un son est une suite de mesures" },
        "Un son est une vibration de l'air, qui monte et descend en continu. L'ordinateur relève son niveau à intervalles réguliers et note chaque mesure. Cette opération s'appelle l'**échantillonnage**.",
        {
          exemple: {
            moule: "curseurs", titre: "Reconstruire une vibration",
            etat: { n: 10 },
            reglages: [{ nom: "Nombre de mesures", cle: "n", min: 4, max: 60 }],
            vue: ({ n }) => { const pts = (k) => Array.from({ length: k + 1 }, (_, i) => `${((i / k) * 300).toFixed(1)},${onde(i / k).toFixed(1)}`); return `<svg viewBox="-4 0 308 120" role="img" aria-label="Vibration mesurée ${n} fois"><polyline points="${pts(200).join(" ")}" fill="none" stroke="var(--pale)" stroke-width="2"/><polyline points="${pts(n).join(" ")}" fill="none" stroke="var(--vif)" stroke-width="2.5"/>${pts(n).map((p) => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="3" fill="var(--vif)"/>`).join("")}</svg>`; },
          },
        },
        "La courbe pâle est la vibration d'origine, et la courbe rouge est reconstruite à partir des mesures. Quand les mesures sont rares, les variations rapides passent entre deux points et disparaissent. Un CD en contient 44 100 par seconde, assez pour les sons les plus aigus que perçoit l'oreille humaine.",
        { pratique: { titre: "Moins de mesures", ...qcm("Un même son est enregistré avec dix fois moins de mesures. Que se passe-t-il ?", ["Le fichier est plus petit, et des détails manquent", "Le fichier est plus petit, et le son reste identique", "Le son devient dix fois plus rapide"], "Moins de mesures occupent moins de place, mais les vibrations rapides ne sont plus captées.") } },
        { titre: "Le format indique la règle à suivre" },
        "L'octet `01000001` vaut 65. Dans un texte, c'est la lettre A. Dans une photo, c'est une lumière assez faible. Dans un son, c'est une mesure parmi des milliers. Rien dans l'octet lui-même ne permet de trancher.",
        "Un fichier annonce donc son format, souvent par la fin de son nom, comme `.txt`, `.jpg` ou `.mp3`. Une page web, elle, précise son encodage dans son code. Sur le site du restaurant, cette précision manquait, et le navigateur s'est trompé de règle.",
      ],
      retenir: "Un fichier ne contient que des nombres. Un **encodage** est la règle qui transforme un texte, une image ou un son en nombres, et qui permet ensuite de les relire.\n\nDans un texte, chaque caractère a un numéro. Une photo est une grille de petits éléments, les **pixels**, dont la couleur s'écrit avec trois nombres. Le premier règle le rouge, le deuxième le vert et le troisième le bleu. Un son est mesuré des milliers de fois par seconde, et chaque mesure est un nombre.\n\nPour relire un fichier, il faut la règle qui a servi à l'écrire. Avec une autre règle, « café » s'affiche « cafÃ© », alors que le fichier est intact.",
      quiz: [
        qcm("Un e-mail affiche « Ã© » à la place de chaque « é ». Que faut-il corriger ?", ["L'encodage utilisé pour afficher le message", "Les fautes de frappe de l'auteur", "Les octets abîmés pendant l'envoi"], "Les octets sont intacts. Le logiciel les lit avec une autre règle que celle qui a servi à les écrire."),
        qcm("Un pixel est réglé sur `255, 0, 0`. De quelle couleur est-il ?", ["Rouge", "Noir", "Blanc"], "Le premier nombre règle le rouge, qui est au maximum. Le vert et le bleu sont éteints."),
        qcm("Une image double en largeur et en hauteur. Combien de pixels contient-elle ?", ["Quatre fois plus", "Deux fois plus", "Autant, mais plus gros"], "Il y a deux fois plus de colonnes et deux fois plus de lignes, donc 2 × 2 = 4."),
        qcm("Une photo est ouverte par erreur dans un éditeur de texte. Que montre-t-il ?", ["Une suite de caractères sans aucun sens", "La même photo, en noir et blanc", "Une phrase qui décrit la photo"], "L'éditeur applique la règle du texte à des octets qui décrivent des couleurs."),
        qcm("Deux textes ont 100 caractères, l'un en anglais, l'autre en chinois. Lequel est le plus lourd en UTF-8 ?", ["Le texte en chinois", "Le texte en anglais", "Aucun, ils pèsent autant"], "Une lettre anglaise occupe un octet, alors qu'un caractère chinois en occupe en général trois."),
        qcm("Un enregistrement perd ses sons aigus. Quelle est la cause la plus probable ?", ["Les mesures sont trop espacées", "Les mesures sont trop nombreuses", "Le fichier porte un nom trop long"], "Un son aigu varie très vite. Entre deux mesures trop éloignées, ses variations passent inaperçues."),
      ],
      rappels: [
        qcm("Une photo contient 1 000 pixels, avec trois octets par pixel et sans compression. Quelle est sa taille ?", ["3 000 octets", "1 000 octets", "333 octets"], "Chaque pixel demande trois nombres d'un octet, pour le rouge, le vert et le bleu."),
        qcm("Un fichier affiche « Ã‰cole » sur un ordinateur et « École » sur un autre. Qu'est-ce qui diffère ?", ["La règle de lecture des octets", "Le contenu du fichier enregistré", "La langue du clavier branché"], "Le fichier est le même. Un seul des deux ordinateurs le lit avec le bon encodage."),
      ],
      sources: [["UTF-8, la norme (en anglais)", "https://www.rfc-editor.org/rfc/rfc3629"], ["UTF-8, expliqué en français", "https://fr.wikipedia.org/wiki/UTF-8"], ["Les couleurs en rouge, vert et bleu, par MDN", "https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Values/color_value/rgb"], ["Le son d'un CD", "https://en.wikipedia.org/wiki/Compact_Disc_Digital_Audio"]],
    },
    {
      id: "processeur", titre: "Le processeur et la mémoire",
      cadre: "Un ordinateur lit et modifie sans cesse des données, comme le texte d'un document ou les images d'un jeu. Une pièce calcule, et d'autres gardent ces données. Aucune mémoire n'est à la fois très rapide, très grande et durable sans électricité. Un ordinateur en réunit donc plusieurs, qui se complètent.",
      notions: [
        ["Processeur", "CPU, « central processing unit »", "Il exécute les instructions des programmes."],
        ["Mémoire vive", "RAM, « random access memory »", "Elle garde ce qui est en cours d'utilisation et s'efface sans courant."],
        ["Stockage", "SSD, « solid-state drive », ou disque dur", "Il garde les fichiers et les programmes, même sans courant."],
        ["Cache", "", "Une petite mémoire très rapide, placée dans la puce du processeur."],
      ],
      question: "Pourquoi un ordinateur a-t-il besoin de plusieurs mémoires ?",
      recit: [
        { titre: "La mémoire vive s'efface, le stockage reste" },
        "Le **stockage**, un SSD ou un disque dur, garde les fichiers et les programmes sans électricité. La **mémoire vive**, aussi appelée RAM, contient ce qui est en cours d'utilisation. Elle répond beaucoup plus vite, mais elle s'efface quand le courant s'arrête.",
        "Voir un texte à l'écran donne l'impression qu'il est en sécurité. C'est une erreur courante. L'écran montre le contenu de la mémoire vive, qu'une copie existe ailleurs ou non.",
        { titre: "Enregistrer crée une copie durable" },
        "À l'ouverture d'un document, l'ordinateur le copie du stockage vers la mémoire vive. Chaque lettre tapée modifie ensuite cette copie. La commande « Enregistrer » fait le chemin inverse, de la mémoire vive vers le stockage.",
        {
          exemple: {
            moule: "figure", titre: "Ce que fait « Enregistrer »", vue: enregistrer(),
          },
        },
        "Tant que cette copie n'est pas faite, les derniers changements n'existent que dans la mémoire vive. Beaucoup de logiciels enregistrent donc eux-mêmes le document à intervalles réguliers.",
        { cas: { titre: "Une coupure de courant", texte: "Trois pages d'un rapport sont à l'écran, et elles n'ont jamais été enregistrées. Le courant se coupe. Au redémarrage, les photos de l'été dernier s'ouvrent normalement, mais le rapport a disparu.\n\nLes photos étaient dans le stockage. Le rapport n'existait que dans la mémoire vive, qui s'est vidée à la coupure." } },
        { pratique: { titre: "La version gardée", ...qcm("Un document enregistré à midi est modifié jusqu'à 13 h, puis le courant se coupe. Que retrouve son auteur ?", ["La version de midi", "La version de 13 h", "Un document vide"], "Le stockage garde la dernière copie enregistrée. Les changements suivants n'étaient qu'en mémoire vive.") } },
        { titre: "La mémoire vive évite de longues attentes" },
        "Travailler directement sur le stockage éviterait ce risque. L'ordinateur ne le fait pas, à cause du **processeur**, la pièce qui exécute les instructions des programmes. Chaque instruction est minuscule : lire une valeur, additionner, comparer ou écrire un résultat. Pour ajouter 1 au nombre de mots d'un document, il en faut trois.",
        {
          exemple: {
            moule: "figure", titre: "Un mot de plus dans le compteur", vue: compterUnMot(),
            etapes: ["**Lire** le nombre de mots dans la mémoire vive : 512.", "**Ajouter** 1, à l'intérieur du processeur.", "**Écrire** le résultat, 513, dans la mémoire vive."],
          },
        },
        "Un processeur courant exécute environ trois milliards d'opérations simples par seconde. Il doit d'abord recevoir les données. Pendant qu'il en attend une, il laisse passer le temps d'en faire beaucoup d'autres.",
        {
          exemple: {
            moule: "table", titre: "Ce que coûte l'attente d'une seule donnée",
            tete: ["La donnée se trouve", "Opérations perdues"],
            lignes: [["En mémoire vive", "**300**"], ["Sur un SSD", "**300 000**"], ["Sur un disque dur", "**30 millions**"]],
            dit: "Ce sont des ordres de grandeur, calculés pour trois milliards d'opérations par seconde.",
          },
        },
        "Aller chercher une donnée sur un SSD coûte environ mille fois plus de temps que la lire en mémoire vive. L'ordinateur copie donc le document en mémoire vive dès son ouverture, puis travaille sur cette copie rapide et fragile.",
        { pratique: { titre: "Dix points de plus", q: "Une joueuse gagne 10 points. Dans quel ordre le processeur met-il son score à jour ?", ordre: ["Il lit l'ancien score dans la mémoire vive", "Il ajoute 10 à ce score", "Il écrit le nouveau score dans la mémoire vive"], pourquoi: "Le calcul se fait dans le processeur. Il va d'abord chercher la valeur, puis il remplace l'ancienne par le résultat." } },
        { titre: "Le cache rapproche les données du processeur" },
        "Trois cents opérations perdues à chaque lecture restent un coût élevé. Le processeur garde donc une copie des données récentes dans une petite mémoire placée dans la même puce, le **cache**. Si la donnée s'y trouve, l'attente devient très courte.",
        "Le cache ne peut pas tout contenir, car cette mémoire occupe beaucoup de place sur la puce et coûte cher. Les données sont donc réparties sur trois niveaux.",
        { exemple: { moule: "figure", titre: "Trois niveaux de mémoire", vue: niveauxDeMemoire() } },
        "Chaque niveau offre plus de place que le précédent, mais répond moins vite. Quand la mémoire vive est pleine, l'ordinateur déplace une partie de son contenu vers le stockage. Il ralentit alors nettement.",
        { pratique: { titre: "Trop d'onglets", ...qcm("Un ordinateur ralentit quand cinquante onglets et trois logiciels sont ouverts. Quelle ressource manque probablement ?", ["La mémoire vive", "Le stockage", "La taille de l'écran"], "Ce qui est ouvert occupe la mémoire vive. Une fois pleine, elle déborde sur le stockage, bien plus lent.") } },
      ],
      retenir: "Un ordinateur réunit un **processeur**, qui exécute les instructions des programmes, et plusieurs mémoires, qui gardent les données.\n\nLe **stockage**, un SSD ou un disque dur, conserve les fichiers sans électricité. La **mémoire vive**, ou RAM, contient ce qui est en cours d'utilisation et s'efface quand le courant s'arrête. Enregistrer un document copie son contenu de la mémoire vive vers le stockage. Sans cette copie, une coupure de courant fait perdre les derniers changements.\n\nL'ordinateur travaille en mémoire vive, car elle répond environ mille fois plus vite qu'un SSD. Le **cache**, encore plus rapide mais très petit, garde les données récentes dans la puce du processeur.",
      quiz: [
        qcm("Un ordinateur portable s'éteint, batterie vide. Quelles données sont encore là au redémarrage ?", ["Celles du stockage", "Celles de la mémoire vive", "Celles du cache et de la mémoire vive"], "Le stockage garde ses données sans électricité. Les deux autres mémoires s'effacent."),
        qcm("Une application est installée, mais fermée. Où se trouve-t-elle ?", ["Sur le stockage", "En mémoire vive", "Dans le processeur"], "Elle est copiée en mémoire vive au moment où elle s'ouvre."),
        qcm("Un document est modifié, mais pas encore enregistré. Quelle version se trouve sur le stockage ?", ["L'ancienne version", "La version affichée à l'écran", "Aucune, le fichier est ouvert ailleurs"], "Les modifications n'existent encore que dans la mémoire vive."),
        qcm("Pourquoi un jeu copie-t-il ses images en mémoire vive au début d'un niveau ?", ["Pour que le processeur les obtienne plus vite", "Pour les garder après l'arrêt de la console", "Pour libérer de la place"], "Aller les chercher sur le stockage à chaque instant ralentirait le jeu."),
        qcm("Pourquoi un ordinateur n'a-t-il pas uniquement du cache comme mémoire ?", ["Le cache coûte cher et prend de la place", "Le cache est plus lent que la mémoire vive", "Le cache garde ses données trop longtemps"], "Chaque niveau de mémoire est un compromis entre la vitesse, la place et le prix."),
        qcm("Une calculatrice additionne deux nombres. Quelle pièce fait l'addition ?", ["Le processeur", "La mémoire vive", "Le stockage"], "La mémoire garde les valeurs. Le processeur les lit, calcule, puis écrit le résultat."),
      ],
      rappels: [
        qcm("Un romancier écrit pendant une heure sans enregistrer, puis son ordinateur s'éteint brutalement. Où était son texte ?", ["Dans la mémoire vive", "Dans le stockage", "Dans l'écran"], "La mémoire vive contient le travail en cours et s'efface sans courant. Enregistrer l'aurait copié dans le stockage."),
        qcm("Un logiciel de montage copie une vidéo en mémoire vive avant de la traiter. Quel est l'intérêt ?", ["Le processeur attend moins longtemps les données", "La vidéo survivra à une coupure", "La vidéo occupera moins de place"], "La mémoire vive répond environ mille fois plus vite qu'un SSD, mais elle s'efface sans courant."),
      ],
      sources: [["Mémoire vive", "https://fr.wikipedia.org/wiki/M%C3%A9moire_vive"], ["Hiérarchie de mémoire", "https://fr.wikipedia.org/wiki/Hi%C3%A9rarchie_de_m%C3%A9moire"], ["Processeur", "https://fr.wikipedia.org/wiki/Processeur"]],
    },
    {
      id: "systeme", titre: "Le système d'exploitation",
      cadre: "Un téléphone a un écran, une mémoire vive et un processeur. Beaucoup de programmes veulent pourtant s'en servir au même moment. L'un d'eux a un rôle à part, car il répartit la machine entre tous les autres.",
      notions: [
        ["Système d'exploitation", "OS, « operating system »", "Le programme qui partage la machine entre les applications."],
        ["Processus", "", "Un programme en cours d'exécution."],
        ["Cœur", "", "La partie d'un processeur qui fait avancer un processus à la fois."],
        ["Autorisation", "", "La décision qui ouvre à une application l'accès aux contacts ou à la caméra."],
      ],
      question: "Comment plusieurs applications partagent-elles un appareil sans se gêner ?",
      recit: [
        { titre: "Un programme organise le partage" },
        "Les applications ouvertes ont besoin du même processeur et de la même mémoire vive. Chacune a été écrite sans connaître les autres, donc aucune ne peut organiser le partage.",
        "C'est le rôle du **système d'exploitation**, un programme placé entre les applications et la machine. Windows, macOS, Linux, Android et iOS en sont. Il décide qui utilise le processeur, réserve de la mémoire à chacun et contrôle les accès.",
        { cas: { titre: "Trois applications sur un téléphone", texte: "La musique joue, la carte suit le trajet et un message arrive. Chaque application se comporte comme si elle avait le téléphone pour elle seule.\n\nLe système leur donne le processeur à tour de rôle. Il garde aussi leurs données séparées." } },
        { titre: "Chaque application travaille à son tour" },
        "Quand une application s'ouvre, le système copie son programme du stockage vers la mémoire vive. Un programme en cours d'exécution s'appelle un **processus**.",
        "Le système confie le processeur à un processus pendant un temps très court, souvent quelques millisecondes. Il l'interrompt ensuite, note où il en était et passe au suivant. Grâce à cette note, le processus reprendra au bon endroit.",
        {
          exemple: {
            moule: "figure", titre: "Quatre tours de processeur", vue: friseDuProcesseur(),
            etapes: [
              "La musique a le processeur. Elle exécute ses instructions 1 à 500 et prépare la suite du morceau.",
              "Le système l'interrompt et note 500. Il donne le processeur à la carte, qui calcule la position.",
              "Il interrompt la carte et note 300. Les messages passent à leur tour.",
              "La musique retrouve le processeur et reprend à l'instruction 501. Les nombres sont inventés pour l'exemple.",
            ],
          },
        },
        "La musique a été interrompue pendant deux tours. Rien ne s'entend, car elle avait préparé un peu de son d'avance et ces pauses sont très courtes.",
        "Les applications semblent avancer en même temps, alors qu'elles se relaient. Un processeur récent a plusieurs cœurs, et chaque cœur fait avancer un processus à la fois. Les processus restent bien plus nombreux que les cœurs, donc le relais reste nécessaire.",
        "En 1991, l'étudiant Linus Torvalds a observé ce relais sur son ordinateur. Un programme affichait des A, un autre affichait des B, et le processeur passait de l'un à l'autre. Ce petit essai est devenu Linux, le système sur lequel repose Android.",
        { pratique: { titre: "L'application figée", ...qcm("Une application ne répond plus, mais la musique continue. Pourquoi ?", ["Le système redonne son tour à la musique", "La musique n'a pas besoin du processeur", "L'application figée s'est déjà fermée"], "Le système interrompt chaque processus à la fin de son tour. Une application figée ne peut pas garder le processeur.") } },
        { titre: "Chaque application garde sa zone de mémoire" },
        "Pendant ces relais, les données des trois applications restent en mémoire vive. Si la carte pouvait écrire dans la partie réservée à la musique, une seule erreur de sa part couperait le son.",
        "Le système attribue donc à chaque processus sa propre zone. Le processeur bloque les accès en dehors de cette zone. Si la carte tombe en panne, le système peut la fermer et récupérer sa place pendant que la musique continue.",
        { titre: "Le système contrôle les fichiers et les capteurs" },
        "Il reste ce que les applications se partagent, comme les fichiers, la caméra ou la position. Une application n'y accède pas directement. Elle adresse une demande au système, qui effectue l'opération ou la refuse.",
        "La question « Autoriser l'accès aux contacts ? » apparaît quand le système attend une décision. Cette décision s'appelle une **autorisation**. Voici les demandes d'une quatrième application, une lampe de poche trop curieuse.",
        { exemple: { moule: "figure", titre: "Trois demandes, une seule acceptée", vue: demandesAuSysteme(), dit: "Le système allume le flash pour l'application. Pour les contacts et la position, elle ne reçoit rien." } },
        "La lampe éclaire malgré deux refus, car ni les contacts ni la position ne servent à éclairer. Une demande sans rapport avec l'usage de l'application peut être refusée.",
        { pratique: { titre: "Le trajet d'une demande", ...qcm("Une application de retouche veut ouvrir une photo. Quel chemin suit la demande ?", ["Application, système, stockage", "Application, stockage, système", "Application, processeur, écran"], "L'application demande. Le système vérifie l'autorisation, puis lit le fichier dans le stockage.") } },
      ],
      retenir: "Un **système d'exploitation**, comme Windows, macOS, Android ou iOS, est le programme qui partage un appareil entre les applications. Elles utilisent la même machine sans se connaître entre elles.\n\nIl donne le processeur à chaque application à tour de rôle, si vite qu'elles semblent avancer en même temps. Il réserve aussi à chacune sa propre zone de mémoire. Une application en panne n'empêche donc pas les autres de continuer.\n\nIl contrôle enfin l'accès aux fichiers, à la caméra ou à la position. L'application fait une demande, et le système peut la refuser si la personne n'a pas donné son **autorisation**.",
      quiz: [
        qcm("Deux applications semblent avancer en même temps sur un processeur à un seul cœur. Que se passe-t-il vraiment ?", ["Le système alterne très vite entre elles", "Chacune utilise la moitié du processeur en continu", "La seconde attend la fermeture de la première"], "Un cœur fait avancer un seul processus à la fois. L'alternance est trop rapide pour être vue."),
        qcm("Le même navigateur est installé sur deux ordinateurs, mais lancé sur un seul. Où est-il un processus ?", ["Là où il est lancé", "Sur les deux ordinateurs", "Là où il a été installé en premier"], "Un processus est un programme en cours d'exécution. Un programme installé, mais fermé, n'en est pas un."),
        qcm("Un jeu de cartes hors ligne demande l'accès au micro. Quel choix est raisonnable ?", ["Refuser, le jeu n'en a pas besoin", "Accepter, sinon le téléphone s'arrêtera", "Accepter, un jeu ne peut rien enregistrer"], "Une autorisation refusée peut en général être accordée plus tard, si un besoin apparaît."),
        qcm("Un processeur a huit cœurs, et deux cents processus sont ouverts. Que fait le système ?", ["Il les fait passer tour à tour sur les cœurs", "Il refuse d'en ouvrir plus de huit", "Il ferme les plus anciens"], "Chaque cœur fait avancer un processus à la fois. Les autres attendent leur tour très peu de temps."),
        qcm("Une application tente de lire la mémoire d'une application bancaire ouverte à côté. Que se passe-t-il normalement ?", ["L'accès est bloqué", "Elle lit les données affichées", "Les deux applications échangent leurs zones"], "Chaque processus a sa propre zone de mémoire, et le processeur bloque les accès en dehors."),
        qcm("Une carte tombe en panne pendant que la musique joue. Pourquoi le son continue-t-il ?", ["Les deux applications ont des zones de mémoire séparées", "La musique redémarre aussitôt", "Le son ne passe pas par le système"], "L'erreur de la carte reste dans sa propre zone. Le système peut la fermer sans toucher à la musique."),
      ],
      rappels: [
        qcm("Une minuterie et un jeu tournent ensemble sur un appareil à un seul cœur. Comment le système fait-il ?", ["Il leur donne le processeur tour à tour", "Il leur donne le processeur en même temps", "Il laisse finir le jeu, puis lance la minuterie"], "Les tours durent quelques millisecondes, ce qui donne l'impression d'une avancée simultanée."),
        qcm("Une application de calculatrice demande l'accès aux photos. Qui peut l'empêcher de les lire ?", ["Le système d'exploitation", "La mémoire vive", "L'application Photos"], "L'application passe par le système pour lire un fichier. Sans autorisation, il refuse."),
      ],
      sources: [["Les débuts de Linux, racontés par Linus Torvalds (en anglais)", "https://www.cs.cmu.edu/~awb/linux.history.html"], ["Le noyau d'Android, par Google (en anglais)", "https://source.android.com/docs/core/architecture/kernel"], ["L'isolement des applications sur Android (en anglais)", "https://source.android.com/docs/security/app-sandbox"], ["Système d'exploitation", "https://fr.wikipedia.org/wiki/Syst%C3%A8me_d%27exploitation"]],
    },
  ],
});
