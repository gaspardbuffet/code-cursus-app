const cesar = (t, n) => t.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + n) % 26) + 65));
function duree(s) {
  if (s < 1) return "Moins d'une seconde";
  for (const [d, nom, pluriel] of [[31557600, "an", "ans"], [86400, "jour", "jours"], [3600, "heure", "heures"], [60, "minute", "minutes"], [1, "seconde", "secondes"]]) {
    if (s >= d) { const v = s / d; return v >= 1e9 ? "Plus d'un milliard d'années" : v >= 1e6 ? `${nombre(Math.round(v / 1e6))} million${v >= 1.5e6 ? "s" : ""} d'années` : `${nombre(Math.round(v))} ${Math.round(v) > 1 ? pluriel : nom}`; }
  }
}

// Schéma de branches Git, étape par étape.
function branches(n) {
  const pt = (x, y, on) => `<circle cx="${x}" cy="${y}" r="9" fill="${on ? "var(--vif)" : "var(--doux)"}"/>`;
  const l = (d) => `<path d="${d}" fill="none" stroke="var(--pale)" stroke-width="3"/>`;
  return `<svg viewBox="0 0 320 130" role="img" aria-label="Branches, étape ${n}">${l(`M30 40H${n > 3 ? 285 : n > 2 ? 200 : 90}`)}${n > 1 ? l("M90 40Q110 95 140 95H200") : ""}${n > 3 ? l("M200 95Q250 95 285 40") : ""}${pt(30, 40)}${pt(90, 40, n === 1)}${n > 1 ? pt(140, 95, n === 2) + pt(200, 95, n === 2) : ""}${n > 2 ? pt(200, 40, n === 3) : ""}${n > 3 ? pt(285, 40, true) : ""}<text x="22" y="18" fill="var(--encre)" font-size="13">principale</text>${n > 1 ? `<text x="128" y="122" fill="var(--encre)" font-size="13">nouvelle-fin</text>` : ""}</svg>`;
}

partie({
  titre: "La fabrication d'un logiciel",
  intro: "Passer d'une idée à une application en ligne, à plusieurs, sans tout casser en route.",
  sujets: [
    {
      id: "terminal", titre: "Le terminal",
      accroche: "Dans les films, un écran noir couvert de texte annonce un pirate de génie.\n\nDans la réalité, c'est souvent quelqu'un qui renomme des photos de vacances.",
      question: "Pourquoi taper des commandes quand il existe des fenêtres et des boutons ?",
      boucles: [
        {
          nom: "Se déplacer",
          idee: "Un ordinateur range ses fichiers dans des dossiers, eux-mêmes placés dans d'autres dossiers. Le terminal se trouve toujours dans l'un d'eux, comme une personne dans une pièce de la maison.",
          notion: "Le **terminal** permet de donner des ordres par écrit. `pwd` affiche le dossier actuel, `ls` son contenu, `cd` change de dossier et `mkdir` en crée un.",
          exemple: {
            moule: "pas", titre: "Visite guidée",
            consigne: "Avancer commande après commande.",
            etapes: [
              { vue: codeVue("$ pwd\n/maison/lea"), dit: "`pwd` (print working directory) répond à la question « où ? »." },
              { vue: codeVue("$ ls\nphotos   recettes   notes.txt"), dit: "`ls` (list) montre deux dossiers et un fichier." },
              { vue: codeVue("$ cd photos\n$ pwd\n/maison/lea/photos"), dit: "`cd` (change directory) entre dans un dossier. Aucun message : tout s'est bien passé." },
              { vue: codeVue("$ mkdir ete\n$ ls\nete   chat.jpg   mer.jpg"), dit: "`mkdir` (make directory) crée un dossier, ici `ete`." },
              { vue: codeVue("$ cd ..\n$ pwd\n/maison/lea"), dit: "Deux points désignent le dossier au-dessus." },
            ],
            lien: "Ce sont les mêmes gestes que dans une fenêtre de fichiers, avec des mots.",
          },
          pratique: { titre: "Suivre le trajet", ...qcm("Le point de départ est `/maison/lea`. Quel est le dossier à l'arrivée ?", ["/maison/lea/recettes", "/maison/lea/photos/recettes", "/maison/recettes"], "`cd photos` entre, `cd ..` ressort, puis `cd recettes` entre dans l'autre dossier.", "cd photos\ncd ..\ncd recettes") },
        },
        {
          nom: "Enchaîner",
          idee: "Dans une chaîne d'usine, chaque poste fait une seule chose et passe la pièce au suivant. Ensemble, ils fabriquent une voiture.",
          notion: "Le **pipe**, noté `|`, envoie le résultat d'une commande à la suivante. De petits outils simples forment alors un outil sur mesure.",
          exemple: {
            moule: "interrupteurs", titre: "Compter les photos",
            consigne: "Ajouter les commandes une par une.",
            etat: { n: 1 },
            reglages: [{ type: "curseur", nom: "Commandes enchaînées", cle: "n", min: 1, max: 3 }],
            vue: ({ n }) => codeVue("$ " + ["ls", 'grep ".jpg"', "wc -l"].slice(0, n).join(" | ")) + codeVue(["chat.jpg\nfacture.pdf\nmer.jpg\nnotes.txt\nvelo.jpg", "chat.jpg\nmer.jpg\nvelo.jpg", "3"][n - 1]) + `<p class="note">${["`ls` liste tout.", "`grep` garde les lignes qui contiennent « .jpg ».", "`wc -l` compte les lignes reçues."].map(ligne)[n - 1]}</p>`,
            lien: "Avec cinq fichiers, l'œil suffit. Avec cinquante mille, la même ligne fonctionne encore.",
          },
          pratique: { titre: "Avant d'appuyer sur Entrée", ...qcm("Un site inconnu conseille de coller une longue commande dans le terminal. Que faire ?", ["Comprendre chaque morceau avant de la lancer", "La lancer, le terminal bloque les dangers", "La lancer deux fois pour vérifier"], "Le terminal exécute ce qui lui est demandé. Une commande comme `rm` supprime sans passer par la corbeille.") },
        },
      ],
      retenir: "Une commande est précise, se répète et se combine avec d'autres. Pour un geste unique, la souris convient ; pour mille, le terminal gagne.",
      quiz: [
        qcm("Que fait `ls` ?", ["Liste le contenu du dossier", "Supprime le dossier actuel", "Change de dossier"], "Pour changer de dossier, c'est `cd`."),
        qcm("Que fait `cd ..` ?", ["Remonte d'un dossier", "Ferme le terminal", "Crée deux dossiers"], "`..` désigne le dossier parent."),
        qcm("À quoi sert `|` ?", ["Passer un résultat à la commande suivante", "Séparer deux fichiers", "Annuler la commande qui vient de partir"], "La sortie de la première devient l'entrée de la seconde."),
        qcm("Une commande `cd` n'affiche rien. Qu'en conclure ?", ["Elle a probablement réussi", "Elle a échoué", "Elle attend une confirmation"], "Beaucoup de commandes restent silencieuses quand tout va bien et n'écrivent qu'en cas d'erreur."),
      ],
      sources: [["Interface en ligne de commande", "https://fr.wikipedia.org/wiki/Interface_en_ligne_de_commande"], ["Les tubes sous Unix", "https://fr.wikipedia.org/wiki/Tube_(shell)"]],
    },
    {
      id: "git", titre: "Git",
      accroche: "rapport.doc, rapport_v2.doc, rapport_final.doc, rapport_final_VRAI.doc, rapport_final_VRAI_corrigé.doc.\n\nEn 2005, Linus Torvalds, le créateur de Linux, écrit un outil pour gérer des milliers de fichiers modifiés par des centaines de personnes.",
      question: "Comment garder toutes les versions, et travailler à plusieurs sans s'écraser ?",
      boucles: [
        {
          nom: "Le commit",
          idee: "Dans un jeu vidéo, sauvegarder avant un passage difficile permet de recommencer sans tout perdre. Une bonne sauvegarde porte un nom clair.",
          notion: "**Git** garde l'historique d'un projet. Un **commit** est une photo du projet à un moment donné, avec un message qui explique le changement.",
          exemple: {
            moule: "interrupteurs", titre: "Remonter le temps",
            consigne: "Déplacer le curseur pour revoir chaque version de la recette.",
            etat: { n: 3 },
            reglages: [{ type: "curseur", nom: "Commit", cle: "n", min: 1, max: 4 }],
            vue: ({ n }) => tableau(["N°", "Message"], [["1", "Écrire la recette de base"], ["2", "Remplacer le beurre par de l'huile"], ["3", "Ajouter des noix"], ["4", "Retirer les noix, allergie de Noé"]], (l) => (Number(l[0]) === n ? "on" : "")) + codeVue(["farine, sucre, beurre", "farine, sucre, huile", "farine, sucre, huile, noix", "farine, sucre, huile"][n - 1]),
            lien: "Le contenu montre ce qui a changé. Le message explique pourquoi, ce que le fichier seul ne dirait pas.",
          },
          pratique: { titre: "Un message utile", ...qcm("Quel message de commit aidera le plus dans six mois ?", ["Corriger le total quand le panier est vide", "Modifications diverses et petites corrections", "Version finale 2"], "Il dit ce qui change et dans quelle situation.") },
        },
        {
          nom: "Les branches",
          idee: "Un auteur veut essayer une autre fin sans abîmer son roman. Il écrit sur une copie, puis garde la nouvelle fin, ou l'oublie.",
          notion: "Une **branche** est une ligne de travail séparée. **Fusionner** réunit deux branches. Si les mêmes lignes ont changé des deux côtés, Git signale un **conflit** et laisse un humain choisir.",
          exemple: {
            moule: "pas", titre: "Une nouvelle fin",
            consigne: "Suivre le travail sur deux lignes à la fois.",
            etapes: [
              { vue: branches(1), dit: "La branche principale contient deux commits." },
              { vue: branches(2), dit: "Une branche « nouvelle-fin » est créée. L'essai commence à l'écart." },
              { vue: branches(3), dit: "Pendant ce temps, une collègue corrige une faute sur la branche principale." },
              { vue: branches(4), dit: "L'essai est réussi. La fusion réunit la correction et la nouvelle fin." },
            ],
            lien: "Chacun avance sans attendre l'autre. La version principale reste utilisable du début à la fin.",
          },
          pratique: { titre: "Le conflit", ...qcm("Deux personnes ont modifié la même ligne différemment. Que fait Git au moment de fusionner ?", ["Il demande de choisir", "Il garde toujours la plus récente", "Il supprime la ligne"], "Git ne sait pas laquelle est juste. Il montre les deux versions et attend une décision.") },
        },
      ],
      retenir: "Chaque commit garde une version et sa raison. Les branches permettent d'essayer à l'écart, puis de réunir le travail.",
      quiz: [
        qcm("Qu'est-ce qu'un commit ?", ["Une version enregistrée avec un message", "Une copie envoyée par e-mail", "Une copie du dossier avec un autre nom"], "L'historique est une suite de commits."),
        qcm("Pourquoi créer une branche ?", ["Travailler sans toucher à la version principale", "Accélérer le programme", "Effacer les anciennes versions devenues inutiles"], "L'essai peut être fusionné ou abandonné sans conséquence."),
        qcm("Quelle différence entre Git et GitHub ?", ["Git gère les versions, GitHub les héberge en ligne", "Aucune, ce sont deux noms du même outil", "GitHub est la version récente, Git est l'ancienne"], "Git fonctionne aussi sans connexion. GitHub ajoute le partage, les discussions et les relectures."),
        qcm("Quand se produit un conflit ?", ["Quand les mêmes lignes changent des deux côtés", "Quand deux personnes créent un commit le même jour", "Quand un message est trop long"], "Si les changements touchent des endroits différents, Git les réunit en général sans aide."),
      ],
      sources: [["Git", "https://fr.wikipedia.org/wiki/Git"], ["Le livre Pro Git, en français", "https://git-scm.com/book/fr/v2"]],
    },
    {
      id: "projet", titre: "Le projet",
      accroche: "En 1984, à Moscou, Alexeï Pajitnov programme un jeu où des formes tombent et s'emboîtent. Son ordinateur n'affiche même pas de vraies images : les blocs sont dessinés avec du texte.\n\nTetris était déjà amusant.",
      question: "Par où commencer quand l'idée est grande ?",
      boucles: [
        {
          nom: "Partir du besoin",
          idee: "« Je veux un pont » est une solution. « Je veux traverser la rivière » est un besoin, et une barque suffit peut-être.",
          notion: "Un **besoin** décrit une personne, une situation et un problème. Le formuler avant de coder évite de construire une réponse à une question que personne ne pose.",
          exemple: {
            moule: "comparaison", titre: "Derrière la demande",
            consigne: "Une association demande une application. Comparer la demande et le besoin.",
            versions: [
              { nom: "La demande", vue: grand("« Une application mobile avec messagerie et carte »"), dit: "Des mois de travail, sans savoir ce qui sera utile." },
              { nom: "Le besoin", vue: grand("« Le samedi, les bénévoles ignorent qui apporte quoi »"), dit: "Une page avec une liste partagée peut déjà régler le problème." },
            ],
            lien: "Quelques questions avant de coder peuvent économiser des mois.",
          },
          pratique: { titre: "Reconnaître un besoin", ...qcm("Quelle phrase décrit un besoin ?", ["Les parents oublient les dates de cantine", "Il faut une application avec des notifications", "Le site doit utiliser une IA"], "Les deux autres imposent déjà une solution, sans dire à quel problème elle répond.") },
        },
        {
          nom: "La plus petite version utile",
          idee: "Pour savoir si un gâteau plaira, mieux vaut un petit gâteau complet qu'un étage entier sans crème ni cuisson.",
          notion: "Le **MVP**, ou produit minimum viable, est la plus petite version qui rend service à quelqu'un. Elle sert à apprendre avant d'aller plus loin.",
          exemple: {
            moule: "interrupteurs", titre: "Une semaine, pas plus",
            consigne: "Une bibliothèque de quartier veut suivre ses prêts. Choisir ce qui entre dans cinq jours de travail.",
            etat: { a: false, b: false, c: true, d: true, e: false },
            reglages: [{ nom: "Noter un prêt (2 jours)", cle: "a" }, { nom: "Voir les livres en retard (2 jours)", cle: "b" }, { nom: "Comptes avec photo (4 jours)", cle: "c" }, { nom: "Thème sombre (1 jour)", cle: "d" }, { nom: "Recommandations par IA (6 jours)", cle: "e" }],
            vue: (e) => { const j = 2 * e.a + 2 * e.b + 4 * e.c + 1 * e.d + 6 * e.e; return barres([["Temps utilisé", (j / 5) * 100, `${j} / 5 jours`]]) + `<p class="note">${j > 5 ? "Trop long. Il faut retirer quelque chose." : e.a && e.b ? "La bibliothécaire peut suivre ses prêts dès la semaine prochaine." : e.a ? "Les prêts sont notés, mais les retards restent invisibles." : "Cette version ne permet pas encore de suivre un prêt."}</p>`; },
            lien: "Une version utile tient souvent en deux fonctions. Le reste dépendra des premiers retours.",
          },
          pratique: { titre: "La suite des opérations", q: "Remettre un petit projet dans l'ordre.", ordre: ["Observer le problème d'une vraie personne", "Construire la plus petite version utile", "La faire essayer", "Améliorer selon ce qui a été observé"], pourquoi: "Chaque tour apprend quelque chose, et le suivant part de ce qui a été vu." },
        },
      ],
      retenir: "Commencer par un problème réel, construire la plus petite version qui aide, puis la montrer et recommencer.",
      quiz: [
        qcm("Que contient un MVP ?", ["Le minimum pour rendre service", "Toutes les fonctions, en version rapide", "Uniquement des maquettes"], "Il est petit, mais il fonctionne et quelqu'un peut l'utiliser."),
        qcm("Un ami demande « une application pour ma cave à vin ». Quelle première question poser ?", ["Dans quelle situation manque-t-elle aujourd'hui ?", "Sur quels téléphones devra-t-elle fonctionner ?", "Quel langage faut-il choisir ?"], "La réponse révélera le besoin : éviter un doublon, savoir quoi ouvrir, ou autre chose."),
        qcm("Pourquoi faire essayer tôt une version incomplète ?", ["Pour découvrir les erreurs de direction à temps", "Pour éviter d'écrire des tests", "Pour finir plus vite toutes les fonctions prévues"], "Changer d'avis coûte moins cher au bout d'une semaine qu'au bout d'un an."),
      ],
      sources: [["Tetris", "https://fr.wikipedia.org/wiki/Tetris"], ["Produit minimum viable", "https://fr.wikipedia.org/wiki/Produit_minimum_viable"]],
    },
    {
      id: "securite", titre: "La sécurité",
      accroche: "En mai 2017, le logiciel malveillant WannaCry bloque des centaines de milliers d'ordinateurs, dont ceux d'hôpitaux britanniques.\n\nMicrosoft avait publié la mise à jour qui corrigeait la faille deux mois plus tôt.",
      question: "Comment protéger ses comptes et ses données sans être expert ?",
      boucles: [
        {
          nom: "Le mot de passe",
          idee: "Un cadenas à trois chiffres s'ouvre en essayant mille combinaisons. Avec dix chiffres, il en faudrait dix milliards.",
          notion: "La **longueur** et le **hasard** rendent un mot de passe difficile à deviner. Un **gestionnaire de mots de passe** en crée un différent pour chaque compte. La **double authentification** demande une seconde preuve.",
          exemple: {
            moule: "interrupteurs", titre: "Le temps qu'il faut",
            consigne: "Hypothèse : dix milliards d'essais par seconde, sur un mot de passe tiré au hasard.",
            etat: { n: 6, t: false },
            reglages: [{ type: "curseur", nom: "Longueur", cle: "n", min: 4, max: 20 }, { nom: "Majuscules et chiffres en plus", cle: "t" }],
            vue: ({ n, t }) => grand(duree(Math.pow(t ? 62 : 26, n) / 1e10), `Pour essayer toutes les combinaisons de ${n} caractères.`),
            lien: "Ajouter quelques caractères protège souvent plus que compliquer un mot court. « Azerty123 » reste fragile : il figure déjà dans les listes à essayer.",
          },
          pratique: { titre: "Une fuite de données", ...qcm("Un site de recettes se fait voler ses mots de passe. Quel compte est le plus en danger ?", ["Celui qui utilise le même mot de passe ailleurs", "Celui dont le mot de passe est unique", "Celui dont le mot de passe a été changé hier"], "Les voleurs essaient les mêmes identifiants sur d'autres services, à commencer par la messagerie.") },
        },
        {
          nom: "L'hameçonnage",
          idee: "Un faux livreur n'a pas besoin de forcer la porte. Il lui suffit d'un uniforme et d'une bonne raison d'entrer.",
          notion: "L'**hameçonnage** imite un service de confiance pour obtenir une information ou un clic. Il joue souvent sur l'urgence, la peur ou une bonne surprise.",
          exemple: {
            moule: "indices", titre: "Le colis suspect",
            consigne: "Toucher les éléments suspects de ce message.",
            morceaux: [
              { texte: "De : service@colis-livraison-info.example", indice: "**L'adresse** ne correspond pas à celle d'un transporteur connu." },
              { texte: "Bonjour," },
              { texte: "Votre colis est en attente dans notre entrepôt." },
              { texte: "Sans réponse sous 2 heures, il sera détruit.", indice: "**L'urgence** pousse à agir avant de réfléchir." },
              { texte: "Frais à régler : 1,99 €. Saisir la carte bancaire ici.", indice: "**La petite somme** paraît sans risque. L'objectif est le numéro de carte." },
              { texte: "Le service client" },
            ],
            lien: "Le bon réflexe : ne pas utiliser le lien, et ouvrir soi-même le site ou l'application du transporteur.",
          },
          pratique: { titre: "L'appel de la banque", ...qcm("Une personne se dit conseillère bancaire et demande le code reçu par SMS. Que faire ?", ["Raccrocher et rappeler le numéro habituel", "Donner le code, il change à chaque fois", "Donner seulement la moitié du code"], "Ce code est la seconde preuve d'identité. Le transmettre revient à ouvrir la porte.") },
        },
        {
          nom: "Le chiffrement",
          idee: "Jules César décalait les lettres de ses messages. Un messager capturé ne livrait qu'un texte incompréhensible.",
          notion: "Le **chiffrement** transforme un message pour le rendre illisible sans la bonne **clé**. Il protège les messages en transit et les données d'un appareil volé.",
          exemple: {
            moule: "interrupteurs", titre: "La méthode de César",
            consigne: "Trouver le décalage qui rend ce message lisible.",
            etat: { n: 0 },
            reglages: [{ type: "curseur", nom: "Décalage", cle: "n", min: 0, max: 25 }],
            vue: ({ n }) => grand(cesar(cesar("RENDEZ VOUS A MIDI", 3), n), n === 23 ? "Message déchiffré." : ""),
            lien: "Vingt-six essais suffisent à casser ce code. Les clés modernes ont tant de possibilités qu'il est impossible, en pratique, de toutes les essayer.",
          },
          pratique: { titre: "Le téléphone oublié", ...qcm("Un téléphone verrouillé et chiffré est volé. Que protège le chiffrement ?", ["Le contenu, tant que le code reste inconnu", "Le téléphone, qui ne peut plus être revendu", "La batterie contre l'usure"], "Le voleur a l'appareil, mais les données restent illisibles sans la clé. Un code trop simple affaiblit cette protection.") },
        },
      ],
      retenir: "Des mots de passe longs et uniques, une seconde preuve, des mises à jour rapides, et le temps de réfléchir avant de cliquer.",
      quiz: [
        qcm("Quel choix protège le mieux plusieurs comptes ?", ["Un mot de passe différent et long pour chacun", "Le même mot de passe, très compliqué", "Le même mot de passe, changé chaque année"], "Une fuite ne touche alors qu'un seul compte. Un gestionnaire s'occupe de les retenir."),
        qcm("Quel signe doit alerter dans un message ?", ["Une menace avec un délai très court", "Une longue formule de politesse", "L'absence d'image"], "L'urgence empêche de vérifier. Un message bien écrit peut aussi être un piège."),
        qcm("Pourquoi installer rapidement les mises à jour ?", ["Elles corrigent des failles connues", "Elles effacent les anciens fichiers", "Elles rendent le mot de passe inutile"], "Une fois la correction publiée, les attaquants savent aussi où chercher."),
        qcm("Des photos comptent beaucoup. Quelle habitude protège d'une panne ou d'un rançongiciel ?", ["Garder une copie déconnectée, ailleurs", "Les ranger dans un dossier caché", "Les renommer régulièrement"], "Si l'original est perdu ou bloqué, la copie reste intacte."),
      ],
      sources: [["WannaCry", "https://fr.wikipedia.org/wiki/WannaCry"], ["Conseils de Cybermalveillance.gouv.fr", "https://www.cybermalveillance.gouv.fr/"], ["Chiffrement par décalage", "https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage"]],
    },
    {
      id: "en-ligne", titre: "La mise en ligne",
      accroche: "« Chez moi, ça marche. »\n\nCette phrase est devenue une plaisanterie de développeurs, parce qu'un programme qui fonctionne sur une seule machine n'est utile qu'à une seule personne.",
      question: "Comment rendre une application disponible pour tout le monde, à toute heure ?",
      boucles: [
        {
          nom: "Héberger",
          idee: "Une exposition dans un salon ferme quand son propriétaire part en vacances. Dans une galerie, quelqu'un tient la porte ouverte.",
          notion: "**Héberger** une application, c'est la placer sur des machines allumées et connectées en permanence. Le **cloud** consiste à louer ces machines, ou des services tout prêts, chez un fournisseur.",
          exemple: {
            moule: "panne", titre: "Le blog dans un ordinateur portable",
            consigne: "Un blog fonctionne sur un ordinateur personnel. Choisir un événement.",
            vue: grand("Blog en ligne", "Trois amis le lisent."),
            actions: [
              { nom: "Fermer l'ordinateur", vue: grand("Site injoignable"), dit: "La machine dort, le blog aussi." },
              { nom: "Recevoir 10 000 visiteurs", vue: grand("Site très lent"), dit: "Une seule machine et une connexion domestique ne suffisent plus." },
              { nom: "Passer chez un hébergeur", vue: grand("Blog en ligne"), dit: "Les machines restent allumées. D'autres peuvent prendre le relais en cas d'affluence, selon l'offre choisie." },
            ],
            lien: "Le code n'a pas changé. Seul l'endroit où il s'exécute est différent.",
          },
          pratique: { titre: "Le nuage", ...qcm("Des photos sont « dans le cloud ». Où se trouvent-elles ?", ["Sur les machines d'un fournisseur", "Dans l'air, entre les antennes", "Uniquement dans le téléphone"], "Le cloud désigne des ordinateurs bien réels, installés dans des centres de données.") },
        },
        {
          nom: "Mettre à jour sans casser",
          idee: "Avant de servir un nouveau plat, un restaurant le goûte en cuisine. En salle, il garde l'ancienne recette, au cas où.",
          notion: "L'**intégration continue** lance les tests à chaque changement. Le **déploiement** publie la nouvelle version. En cas de problème, il doit être possible de revenir à la précédente.",
          exemple: {
            moule: "comparaison", titre: "Le tapis roulant",
            consigne: "Suivre deux changements sur le même parcours.",
            versions: [
              { nom: "Changement correct", vue: puces(["Code", "Tests", "Publication", "Surveillance"], [0, 1, 2, 3]) + grand("Version 2 en ligne"), dit: "Les tests passent. La nouvelle version est publiée, puis surveillée." },
              { nom: "Changement cassé", vue: puces(["Code", "Tests : échec", "Publication", "Surveillance"], [0, 1]) + grand("Version 1 en ligne"), dit: "Un test échoue. Le tapis s'arrête, et les visiteurs ne remarquent rien." },
            ],
            lien: "Un parcours automatique vérifie la même chose à chaque fois, même un vendredi soir.",
          },
          pratique: { titre: "La panne du soir", ...qcm("Juste après une mise à jour, plus personne ne peut payer. Quel est le premier geste raisonnable ?", ["Revenir à la version précédente", "Chercher la cause pendant deux jours", "Ajouter une nouvelle fonction"], "Rétablir le service vient d'abord. La cause se cherche ensuite, au calme.") },
        },
      ],
      retenir: "L'application vit sur des machines toujours allumées. Chaque changement est testé, publié, puis surveillé, avec un retour en arrière possible.",
      quiz: [
        qcm("Que veut dire héberger un site ?", ["Le placer sur une machine accessible en permanence", "Acheter un nom de domaine et une adresse e-mail", "Le traduire dans plusieurs langues"], "Le nom de domaine s'achète séparément, puis mène à cette machine."),
        qcm("Que se passe-t-il quand un test automatique échoue ?", ["La publication s'arrête", "Le site est supprimé", "Le test est ignoré"], "C'est son rôle : bloquer le problème avant les visiteurs."),
        qcm("Pourquoi surveiller une application déjà testée ?", ["Les tests ne prévoient pas toutes les situations", "Les tests disparaissent après la publication", "Les visiteurs lancent les tests"], "Affluence, panne d'un service, données inattendues : le réel réserve des surprises."),
      ],
      sources: [["Intégration continue", "https://fr.wikipedia.org/wiki/Int%C3%A9gration_continue"], ["Cloud computing", "https://fr.wikipedia.org/wiki/Cloud_computing"]],
    },
  ],
});
