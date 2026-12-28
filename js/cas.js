// Les images des exemples : une par étape, quand aucune illustration en pixel art ne montre déjà le cas.
// Une étape absente d'ici utilise une illustration, choisie par « cas » dans legendes.js.
const fenetre = (x, y, l, ht, titre, classe = "") => `<g class="${classe}"><path class="d" d="M${x} ${y}h${l}v${ht}h${-l}Z"/></g>` + trace(`M${x} ${y + 26}h${l}`, "pale") + mot(x + 10, y + 18, titre, "petit debut-ligne");
const grise = (x, y, l) => trace(`M${x} ${y}h${l}`, "trait pale");
const plein = (x, y, l, ht, classe = "fond-vif") => `<path class="${classe}" d="M${x} ${y}h${l}v${ht}h${-l}Z"/>`;
const rond = (x, y, r, classe = "") => trace(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, classe);

const velo = (x, n, charge, classe) => [rond(x + 28, 84, 22), rond(x + 112, 84, 22), trace(`M${x + 28} 84L${x + 52} 46H${x + 96}L${x + 70} 84ZM${x + 112} 84L${x + 92} 34H${x + 106}M${x + 52} 46L${x + 70} 84M${x + 50} 38H${x + 40}M${x + 45} 38L${x + 52} 46`, "trait"),
  mot(x + 70, 20, `Vélo ${n}`, "nom"), `<path class="d" d="M${x + 20} 122h100v16h-100Z"/>`, plein(x + 22, 124, 96 * charge / 100, 12, classe), mot(x + 70, 158, `${charge} %`)];

const CAS = {
  binaire: dessin(172, "La façade d'un immeuble, avec 18 colonnes de 8 fenêtres. Les fenêtres allumées dessinent deux raquettes et une balle.",
    `<path class="d" d="M6 6h348v160h-348Z"/>`, Array.from({ length: 144 }, (_, i) => { const x = i % 18, y = Math.floor(i / 18), on = (x === 0 && y > 0 && y < 4) || (x === 17 && y > 3 && y < 7) || (x === 11 && y === 4); return `<rect class="${on ? "lampe" : "sombre"}" x="${11 + x * 19}" y="${11 + y * 19}" width="15" height="15"/>`; })),

  medias: dessin(112, "Dans le fichier, le menu contient « café crème ». Sur le site, les lettres accentuées sont remplacées par d'autres caractères.",
    fenetre(2, 4, 160, 100, "Le fichier du gérant"), mot(82, 64, "café crème", "nom"), mot(82, 86, "2,80 €"), fleche(168, 60, 192, 60),
    fenetre(198, 4, 160, 100, "Le site"), mot(278, 64, "cafÃ© crÃ¨me", "nom rouge"), mot(278, 86, "2,80 €")),

  traduction: dessin(74, "Une suite de codes entre dans A-0, qui en tire un programme complet pour la machine.",
    boite(2, 4, 106, 60, ["Codes", "à la main"]), fleche(112, 36, 140, 36), boite(144, 4, 72, 60, ["A-0", "1952"], { classe: "vif" }), fleche(220, 36, 248, 36), boite(252, 4, 106, 60, ["Programme", "machine"])),

  usages: dessin(134, "Avant le toucher, la page montre une théière et le bouton Acheter. Après, le panier contient un article.",
    fenetre(2, 4, 150, 124, "Avant"), mot(77, 58, "Théière"), boite(28, 76, 98, 38, "Acheter", { classe: "vif" }), fleche(160, 66, 200, 66, "r"),
    fenetre(208, 4, 150, 124, "Après"), mot(283, 58, "Panier : 1 article", "nom"), mot(283, 82, "Commande"), mot(283, 100, "enregistrée")),

  conditions: dessin(150, "L'écran d'un distributeur. Le solde est de 49,99 €, le retrait demandé de 50 €. L'écran répond : solde insuffisant.",
    fenetre(60, 4, 240, 140, "Distributeur"), mot(80, 58, "Solde", "debut-ligne"), mot(280, 58, "49,99 €", "nom fin-ligne"), mot(80, 82, "Retrait demandé", "debut-ligne"), mot(280, 82, "50,00 €", "nom fin-ligne"),
    trace("M80 96H280", "pale"), mot(180, 124, "Solde insuffisant", "nom rouge")),

  boucles: dessin(164, "Un baladeur reste sur son écran de démarrage. À côté, le calendrier indique le 31 décembre 2008, 366e jour de l'année.",
    `<path class="d" d="M50 4h92v154h-92Z"/>`, trace("M60 14h72v78h-72Z", "pale"), mot(96, 50, "Démarrage", "petit"), trace("M72 64h48", "trait pale"), trace("M72 64h20", "trait r"), rond(96, 124, 20), rond(96, 124, 7),
    fenetre(200, 24, 120, 104, "Décembre 2008"), mot(260, 86, "31", "geant"), mot(260, 112, "366ᵉ jour", "rouge nom")),

  classes: dessin(166, "Deux vélos identiques. La batterie du vélo 12 est à 80 %, celle du vélo 47 à 100 %.", velo(10, 12, 80, "fond-vif"), velo(206, 47, 100, "fond-partie")),

  erreurs: dessin(150, "Le site annonce la livraison gratuite à partir de 50 €. La facture compte 50 € de commande et 5 € de livraison, soit 55 €.",
    fenetre(2, 24, 150, 90, "Le site"), mot(77, 74, "Livraison gratuite", "nom"), mot(77, 96, "à partir de 50 €"), fenetre(188, 4, 170, 140, "La facture"),
    mot(200, 56, "Commande", "debut-ligne"), mot(346, 56, "50 €", "fin-ligne"), mot(200, 82, "Livraison", "debut-ligne rouge"), mot(346, 82, "5 €", "fin-ligne rouge nom"), trace("M200 96H346", "pale"), mot(200, 122, "Total", "debut-ligne nom"), mot(346, 122, "55 €", "fin-ligne nom")),

  c: dessin(132, "La mémoire du capteur se remplit à chaque mesure. Elle est presque vide au départ, à moitié pleine après 50 minutes et pleine après 100 minutes.",
    [["Départ", 0], ["50 min", 50], ["100 min", 100]].map(([n, p], i) => { const x = 24 + i * 120; return [mot(x + 36, 16, n, "nom"), `<path class="d" d="M${x} 26h72v80h-72Z"/>`, p ? plein(x, 106 - p * 0.8, 72, p * 0.8, p === 100 ? "fond-vif" : "fond-partie") : "", mot(x + 36, 126, ["libre", "à moitié pleine", "bloqué"][i], p === 100 ? "rouge nom" : "")]; })),

  cpp: dessin(146, "Simula donne un programme clair mais lent. Le langage proche de la machine donne un programme rapide mais pénible à écrire. C++ cherche à réunir les deux qualités.",
    boite(2, 4, 162, 58, ["Simula", "clair, trop lent"]), boite(196, 4, 162, 58, ["Proche de la machine", "rapide, pénible"]), fleche(83, 66, 130, 88), fleche(277, 66, 230, 88), boite(90, 90, 180, 52, ["C++", "clair et rapide"], { classe: "vif" })),

  java: dessin(134, "L'ancien processeur du magnétoscope a son programme. Le nouveau processeur demande un programme réécrit.",
    [["Ancien modèle", "Processeur A", "Programme"], ["Nouveau modèle", "Processeur B", "À réécrire"]].map(([t, p, g], i) => { const x = 2 + i * 196; return [mot(x + 80, 16, t, "nom"), boite(x, 28, 160, 44, g, { classe: i ? "vif" : "" }), boite(x, 80, 160, 44, p)]; }), fleche(168, 80, 192, 80)),

  python: dessin(130, "Des radiotélescopes envoient leurs mesures. Un programme en Python les réunit et donne l'image d'un anneau.",
    [0, 1, 2].map((i) => { const x = 28 + i * 32, y = 34 + (i % 2) * 34; return trace(`M${x - 14} ${y - 12}Q${x} ${y + 14} ${x + 14} ${y - 12}ZM${x} ${y + 2}V${y + 22}M${x - 8} ${y + 22}H${x + 8}`, "trait"); }), mot(60, 122, "Mesures"),
    fleche(118, 54, 142, 54), boite(146, 28, 92, 52, ["Python", "et NumPy"]), fleche(242, 54, 264, 54), plein(270, 10, 88, 88, "noir"), `<circle class="anneau" cx="314" cy="54" r="24"/>`, mot(314, 122, "Image")),

  go: dessin(136, "Le programme vérifie un lien, attend une seconde, puis passe au suivant. Le lien 1 000 n'est vérifié qu'après 16 minutes et 40 secondes.",
    [["Lien 1", 0, "1 s"], ["Lien 2", 1, "2 s"], ["Lien 3", 2, "3 s"], ["Lien 1 000", 5, "16 min 40 s"]].map(([n, d, t], i) => { const y = 22 + i * 30 + (i === 3 ? 12 : 0), x = 84 + d * 32; return [mot(2, y, n, "debut-ligne"), plein(x, y - 13, 28, 16, i === 3 ? "fond-vif" : "fond-partie"), i === 3 ? mot(x - 8, y, t, "fin-ligne rouge nom") : mot(x + 36, y, t, "debut-ligne")]; }), mot(180, 101, "…", "nom")),

  rust: dessin(196, "Un immeuble de vingt et un étages. L'ascenseur est arrêté en bas, l'appartement est tout en haut.",
    `<path class="d" d="M120 4h110v186h-110Z"/>`, Array.from({ length: 21 }, (_, i) => trace(`M120 ${190 - i * 8.86}h110`, "pale")), `<path class="d" d="M160 4h30v186h-30Z"/>`, trace("M175 4V166", "tirets"), plein(163, 166, 24, 22), croix(175, 156),
    mot(242, 18, "21ᵉ étage", "debut-ligne nom"), mot(242, 182, "En panne", "debut-ligne rouge nom")),

  haskell: dessin(148, "Avant le tri, la liste contient Zoé, Ali et Mia. Après le tri, elle contient Ali, Mia et Zoé. Le diplôme prend le premier nom, donc Ali.",
    [["Arrivée", ["Zoé", "Ali", "Mia"]], ["Après le tri", ["Ali", "Mia", "Zoé"]]].map(([t, l], i) => { const x = 2 + i * 118; return [mot(x + 45, 16, t, "nom"), l.map((n, j) => boite(x, 26 + j * 38, 90, 36, n, { classe: i && !j ? "vif" : "" }))]; }), fleche(94, 82, 116, 82),
    fleche(214, 46, 244, 46, "r"), fenetre(248, 20, 110, 90, "Diplôme"), mot(303, 70, "1ʳᵉ place", "petit"), mot(303, 92, "Ali", "nom rouge")),

  html: dessin(156, "Deux recettes se ressemblent. Dans la première, chaque titre est marqué h2. Dans la seconde, rien ne marque les titres.",
    [["Premier site", true], ["Second site", false]].map(([t, ok], i) => { const x = 2 + i * 186; return [fenetre(x, 4, 170, 120, t), ["Ingrédients", "Cuisson"].map((m, j) => [mot(x + 12, 52 + j * 44, m, "debut-ligne nom"), grise(x + 12, 64 + j * 44, 110), ok ? mot(x + 158, 52 + j * 44, "h2", "mono fin-ligne rouge") : ""]), mot(x + 85, 146, ok ? "2 titres trouvés" : "aucun titre trouvé", ok ? "" : "rouge")]; })),

  css: dessin(168, "Une même recette sur trois écrans. Une colonne sur le téléphone, deux sur la tablette, trois sur l'ordinateur.",
    [["Téléphone", 10, 54, 1], ["Tablette", 90, 104, 2], ["Ordinateur", 212, 146, 3]].map(([n, x, l, c]) => { const w = (l - 8 * (c + 1)) / c; return [`<path class="d" d="M${x} 6h${l}v130h${-l}Z"/>`, Array.from({ length: 3 }, (_, i) => { const a = x + 8 + (i % c) * (w + 8), y = 14 + Math.floor(i / c) * 40; return [plein(a, y, w, 22, "fond-partie"), grise(a, y + 30, w * 0.8)]; }), mot(x + l / 2, 158, n)]; })),

  javascript: dessin(150, "La caisse contient 4 crêpes. Après un toucher sur « Ajouter 2 », elle affiche 42 crêpes et un total de 126 €.",
    fenetre(2, 4, 150, 138, "Caisse"), mot(18, 58, "Crêpes", "debut-ligne"), mot(136, 58, "4", "fin-ligne nom"), boite(26, 84, 104, 42, "Ajouter 2"), fleche(160, 104, 200, 104, "r"),
    fenetre(208, 4, 150, 138, "Caisse"), mot(224, 58, "Crêpes", "debut-ligne"), mot(342, 58, "42", "fin-ligne nom rouge"), mot(224, 86, "Total", "debut-ligne"), mot(342, 86, "126 €", "fin-ligne nom rouge")),

  analyse: planDeSoho(),

  composants: dessin(160, "La page de la boutique. L'icône du panier affiche 3 articles. Le total est de 8 € et le bouton propose de commander 2 articles.",
    fenetre(70, 4, 220, 150, "Boutique"), mot(256, 22, "Panier", "petit fin-ligne"), plein(262, 9, 18, 17), mot(271, 22, "3", "clair nom"), mot(88, 62, "Carnets", "debut-ligne"), mot(272, 62, "Total : 8 €", "fin-ligne nom"), trace("M88 78H272", "pale"), boite(88, 94, 184, 44, "Commander 2 articles")),

  frameworks: dessin(158, "Le dossier app contient le dossier seances, qui contient le fichier page.js, où se trouve la faute.",
    boite(2, 4, 100, 42, "app"), trace("M50 48V77H78"), boite(80, 56, 120, 42, "seances"), trace("M140 100V129H168"), boite(170, 108, 110, 42, "page.js", { classe: "vif" }), mot(290, 136, "la faute", "debut-ligne rouge")),

  comptes: dessin(142, "Léa est connectée. Elle peut lire et supprimer sa recette, numéro 12. Elle peut lire la recette 13, de Karim, mais pas la supprimer.",
    [["/recettes/12", "Tarte de Léa", true], ["/recettes/13", "Soupe de Karim", false]].map(([a, r, ok], i) => { const x = 2 + i * 186; return [fenetre(x, 4, 170, 130, a), mot(x + 85, 56, r, "nom"), mot(x + 24, 86, "Lire", "debut-ligne"), mot(x + 146, 86, "oui", "fin-ligne"), mot(x + 24, 112, "Supprimer", "debut-ligne"), mot(x + 146, 112, ok ? "oui" : "non", ok ? "fin-ligne" : "fin-ligne rouge nom")]; })),

  git: dessin(148, "Un dossier contient quatre fichiers : rapport.doc, rapport_v2.doc, rapport_final.doc et rapport_final_VRAI.doc.",
    fenetre(50, 4, 260, 138, "Rapport d'Inès et Paul"), ["rapport.doc", "rapport_v2.doc", "rapport_final.doc", "rapport_final_VRAI.doc"].map((n, i) => [trace(`M66 ${41 + i * 25}h8l4 4v11h-12Z`), mot(90, 54 + i * 25, n, "mono debut-ligne")]), mot(284, 98, "?", "geant rouge")),

  securite: dessin(116, "Microsoft publie la correction le 14 mars 2017. L'attaque a lieu le 12 mai, environ deux mois plus tard.",
    fleche(10, 60, 354, 60, "pale"), plein(58, 50, 20, 20, "fond-partie"), plein(270, 50, 20, 20), mot(68, 36, "14 mars 2017", "nom"), mot(68, 94, "correction publiée"), mot(280, 36, "12 mai 2017", "nom rouge"), mot(280, 94, "WannaCry"), mot(174, 48, "59 jours", "petit")),

  environnement: dessin(196, "Un projet utilise un outil, qui en utilise un autre, qui a besoin de left-pad. Le bloc left-pad, tout en bas, a disparu.",
    ["Un projet", "Un outil", "Un autre outil"].map((n, i) => boite(100, 4 + i * 48, 160, 44, n)), boite(140, 150, 80, 42, "left-pad", { classe: "eteint" }), mot(236, 178, "retiré", "debut-ligne rouge nom")),

  "en-ligne": dessin(128, "Chez l'autrice, le blog affiche l'article. Chez son ami, la même adresse affiche une erreur.",
    fenetre(2, 4, 164, 116, "Chez l'autrice"), mot(16, 54, "Mon voyage", "debut-ligne nom"), [70, 84, 98].map((y, i) => grise(16, y, [136, 120, 90][i])), fenetre(194, 4, 164, 116, "Chez son ami"), mot(276, 70, "Page introuvable", "nom rouge"), croix(276, 92)),

  equipe: dessin(134, "La page d'une recette. Le bouton Modifier existe déjà. Le bouton Supprimer, en pointillés, reste à écrire.",
    fenetre(50, 4, 260, 124, "Site de recettes"), mot(66, 54, "Tarte aux pommes", "debut-ligne nom"), grise(66, 68, 180), boite(66, 80, 106, 38, "Modifier"), boite(186, 80, 108, 38, "Supprimer", { classe: "eteint" })),

  llm: dessin(136, "Un échange avec ELIZA. La personne écrit : ma mère m'inquiète. Le programme répond : parlez-moi de votre famille.",
    `<path class="d" d="M2 4h206v44h-206Z"/>`, mot(16, 31, "Ma mère m'inquiète.", "debut-ligne"), mot(218, 31, "la personne", "petit debut-ligne"), `<g class="plein"><path class="d" d="M118 78h240v44h-240Z"/></g>`, mot(132, 105, "Parlez-moi de votre famille.", "debut-ligne nom"), mot(108, 105, "ELIZA", "petit fin-ligne")),

  metiers: dessin(168, "L'intérieur du boîtier d'un ordinateur, couvert de signatures gravées.",
    `<path class="d" d="M90 4h180v158h-180Z"/>`, trace("M100 14h160v138h-160Z", "pale"),
    Array.from({ length: 35 }, (_, i) => { const x = 108 + (i % 5) * 30, y = 28 + Math.floor(i / 5) * 18, a = 3 + (i * 7) % 5; return trace(`M${x} ${y}q3 ${-2 * a} 6 0t6 0t5 ${-a / 2}t5 ${a / 2}`, i === 17 ? "r" : ""); })),

  evolution: dessin(74, "Il faut d'abord étudier les plans et préparer le problème, pendant des semaines. Il faut ensuite régler les câbles, pendant des jours. Le calcul vient à la fin.",
    boite(2, 4, 112, 62, ["Préparer", "des semaines"]), fleche(117, 38, 134, 38), boite(138, 4, 112, 62, ["Câbler", "des jours"], { classe: "vif" }), fleche(253, 38, 270, 38), boite(274, 4, 84, 62, "Calculer")),

  suite: dessin(84, "Le passe-temps d'un étudiant, en 1991, est devenu Linux, qui fait fonctionner des téléphones et des serveurs.",
    boite(2, 4, 142, 72, ["Un passe-temps", "août 1991"]), fleche(150, 42, 190, 42, "r"), boite(196, 4, 162, 72, ["Linux", "téléphones, serveurs"], { classe: "vif" })),
};
