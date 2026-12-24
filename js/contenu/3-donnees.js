// Deux commandes, reliées à leurs clientes par un numéro.
const deuxTables = () => { const y = (i) => 28 + i * 52; return dessin(122, "La théière porte le numéro 3 : Léa Martin, de Lille. La lampe porte le numéro 1 : Léa Martin, de Lyon.",
  mot(2, 14, "Commandes", "nom debut-ligne"), mot(200, 14, "Clients", "nom debut-ligne"),
  [["Théière", 3], ["Lampe", 1]].map(([a, n], i) => [boite(2, y(i), 82, 38, a), boite(84, y(i), 36, 38, n, { classe: "plein" })]),
  [[1, "Léa, Lyon"], [3, "Léa, Lille"]].map(([n, v], i) => [boite(200, y(i), 36, 38, n, { classe: "plein" }), boite(236, y(i), 122, 38, v)]),
  fleche(123, 47, 197, 95, "r"), fleche(123, 99, 197, 51)); };

// Une commande en deux étapes, coupée au milieu.
const commandeCoupee = (transaction) => dessin(62, transaction ? "La panne arrive avant la création de la commande. Le paiement est annulé." : "Le paiement est enregistré, puis la panne arrive. La commande n'existe pas.",
  boite(2, 4, 130, 54, ["Paiement", transaction ? "annulé" : "enregistré"], { classe: transaction ? "eteint" : "" }), croix(180, 22), mot(180, 52, "panne"), boite(228, 4, 130, 54, ["Commande", "absente"], { classe: "eteint" }));

// Les parts regroupées par personne, puis comptées.
const partsRegroupees = () => dessin(118, "Inès, 3 parts. Sami, 2 parts. Jade, 1 part.",
  [["Inès", 3], ["Sami", 2], ["Jade", 1]].map(([n, k], i) => { const y = 4 + i * 38; return [mot(60, y + 22, n, "nom debut-ligne"), Array.from({ length: k }, (_, j) => `<rect class="fond-encre" x="${130 + j * 40}" y="${y + 4}" width="32" height="26"/>`), mot(290, y + 23, k, "nom")]; }));

// Le quartier de Soho, en plan simplifié : un point par décès, un carré pour la pompe.
const planDeSoho = () => { const p = [[150, 78], [163, 96], [176, 76], [190, 98], [204, 78], [168, 62], [186, 58], [214, 96], [138, 96], [196, 114], [174, 116], [156, 116], [222, 74], [148, 60], [206, 60], [128, 78], [232, 100], [182, 128], [60, 40], [300, 130], [84, 134], [290, 48]];
  return dessin(170, "Plan simplifié d'un quartier. Les points, qui marquent les décès, se serrent autour d'une pompe à eau.",
    trace("M4 88H356M110 4V166M250 4V166", "pale"), p.map(([x, y]) => `<circle class="fond-encre" cx="${x}" cy="${y}" r="4"/>`), `<rect class="fond-vif" x="171" y="79" width="18" height="18"/>`); };

partie({
  titre: "Les données",
  intro: "Ranger l'information, la retrouver, puis en tirer quelque chose sans se tromper.",
  sujets: [
    {
      id: "bases", titre: "Les bases de données",
      accroche: "Une boutique en ligne a deux clientes qui s'appellent Léa Martin. La première habite à Lyon, la seconde à Lille. Un jour, la théière commandée par la cliente de Lille est envoyée à Lyon.\n\nLa boutique avait pourtant les deux adresses, et elles étaient justes. L'étiquette du colis a été préparée à partir du nom, et ce nom désigne deux personnes. Avec dix clients, quelqu'un aurait sans doute remarqué l'erreur. Avec dix mille, il faut une organisation qui la rende impossible.",
      question: "Comment garder des milliers d'informations sans les mélanger ni les perdre ?",
      recit: [
        { titre: "Des tables et des règles" },
        "La boutique avait les bonnes informations, mais aucun moyen sûr de les relier. Une **base de données** apporte ce qui manquait : une organisation, et des règles que chaque enregistrement doit respecter. Dans la plupart des cas, elle range les informations en **tables**, une pour les clients, une pour les commandes, une pour les articles.",
        { titre: "Chaque ligne a son numéro" },
        "Chaque client occupe une ligne de sa table. Le nom ne suffit pas à désigner la bonne : deux lignes répondent à « Léa Martin ». La ville non plus, car une personne peut déménager. La base donne donc à chaque ligne un numéro qui n'appartient qu'à elle et ne change jamais : sa **clé primaire**.",
        { exemple: { moule: "table", titre: "La table des clients", tete: ["id", "nom", "ville"], lignes: [["**1**", "Léa Martin", "Lyon"], ["**2**", "Hugo Petit", "Nantes"], ["**3**", "Léa Martin", "Lille"]] } },
        "La colonne `id` contient la clé. Le nom décrit une personne, la clé l'identifie : la cliente numéro 3 est forcément celle de Lille. La base refuse d'ailleurs d'enregistrer deux lignes avec la même clé.",
        { pratique: { titre: "Choisir une clé", ...qcm("Une bibliothèque enregistre chaque exemplaire de ses livres. Quelle colonne peut servir de clé primaire ?", ["Un numéro attribué à chaque exemplaire", "Le titre, suivi du nom de l'auteur", "Le nom de l'auteur"], "La bibliothèque peut posséder deux exemplaires du même titre. Chacun a besoin de son propre numéro.") } },
        { titre: "Les tables se relient par ces numéros" },
        "Il reste à dire à qui appartient chaque commande. Recopier le nom ramènerait la confusion du départ. Recopier l'adresse obligerait à la corriger partout en cas de déménagement. La table des commandes contient donc seulement le numéro du client. Cette colonne, qui renvoie à la clé d'une autre table, s'appelle une **clé étrangère**.",
        { exemple: { moule: "figure", titre: "Du colis à la bonne adresse", vue: deuxTables() } },
        "La théière porte le numéro 3 : elle part à Lille, sans hésitation possible. Et si cette cliente déménage, sa ville est corrigée à un seul endroit, pour toutes ses commandes.",
        { pratique: { titre: "Une adresse change", ...qcm("Léa Martin, de Lille, a passé 40 commandes et déménage. Combien de lignes faut-il corriger ?", ["Une", "40", "41"], "La ville est écrite une seule fois, dans la table des clients. Les commandes ne contiennent que son numéro.") } },
        { titre: "Une transaction s'enregistre en entier, ou pas du tout" },
        "Séparer les informations crée un nouveau risque. Une seule commande touche maintenant plusieurs tables : il faut enregistrer le paiement dans l'une, puis créer la commande dans l'autre. Une panne peut survenir entre ces deux étapes.",
        {
          exemple: {
            moule: "cas", titre: "Une panne pendant la commande",
            cas: [
              { nom: "Étapes séparées", vue: commandeCoupee(false), dit: "La cliente a payé, mais sa commande n'existe pas. Personne n'enverra la théière." },
              { nom: "Étapes réunies dans une transaction", vue: commandeCoupee(true), dit: "La base annule aussi le paiement. La commande est à refaire, mais rien n'est faux." },
            ],
          },
        },
        "Une **transaction** regroupe des modifications qui n'ont de sens qu'ensemble. Elle réussit en entier, ou elle ne laisse aucune trace. Elle n'empêche pas la panne, elle empêche d'enregistrer une moitié de commande.",
        { pratique: { titre: "Repérer le besoin", ...qcm("Quelle opération a le plus besoin d'une transaction ?", ["Déplacer 50 € d'un compte à un autre", "Afficher la liste des films de la semaine", "Compter les visiteurs du jour"], "Le retrait et le dépôt vont ensemble. Si l'un réussit sans l'autre, 50 € disparaissent ou apparaissent.") } },
      ],
      retenir: "Une **base de données** range les informations dans des tables, par exemple une pour les clients et une pour les commandes. Chaque ligne a un numéro unique, sa **clé primaire**. Deux clientes qui portent le même nom ne peuvent donc pas être confondues.\n\nPour savoir à qui appartient une commande, la base y inscrit seulement le numéro de la cliente. L'adresse reste écrite à un seul endroit : si la cliente déménage, une seule correction suffit.\n\nEnfin, une **transaction** réunit des modifications qui vont ensemble, comme encaisser un paiement et créer la commande. Si une panne survient au milieu, la base annule tout. Rien n'est enregistré à moitié.",
      quiz: [
        qcm("À quoi sert une clé primaire ?", ["Identifier une ligne sans doublon", "Protéger la base par un mot de passe", "Trier les lignes par ordre alphabétique"], "Malgré son nom, elle n'ouvre rien : c'est un identifiant."),
        qcm("Dans une table de commandes, que contient `client_id` ?", ["La clé d'un client", "Le nom complet d'un client", "Le nombre de clients"], "C'est une clé étrangère : elle mène à la bonne ligne de la table des clients."),
        qcm("Pourquoi éviter de recopier l'adresse dans chaque commande ?", ["Une correction oubliée créerait des versions différentes", "Une base ne peut pas contenir d'adresses", "Les commandes à la même adresse seraient refusées"], "Certaines boutiques gardent tout de même l'adresse utilisée ce jour-là, à titre d'historique. C'est alors un choix volontaire."),
        qcm("Une étape d'une transaction échoue. Que fait la base ?", ["Elle annule toutes les étapes", "Elle garde les étapes réussies", "Elle recommence sans fin"], "C'est le principe du tout ou rien."),
        qcm("Une boutique tente d'enregistrer deux clients avec le même `id`. Que fait la base ?", ["Elle refuse le second", "Elle garde les deux", "Elle réunit leurs commandes"], "Une clé primaire est unique. C'est une règle que la base fait respecter."),
        qcm("Pourquoi éviter une adresse e-mail comme clé primaire ?", ["Une personne peut en changer", "Une adresse contient trop de lettres", "Une base ne sait pas lire le signe @"], "Une clé doit rester la même pour toujours. Un numéro attribué par la base ne change jamais."),
      ],
      sources: [["Base de données relationnelle", "https://fr.wikipedia.org/wiki/Base_de_donn%C3%A9es_relationnelle"], ["Transaction informatique", "https://fr.wikipedia.org/wiki/Transaction_informatique"]],
    },
    {
      id: "sql", titre: "SQL",
      accroche: "Dans un bureau imaginaire, un gâteau au chocolat attend dans la cuisine du deuxième étage. À 14 heures, il disparaît. Quatre collègues travaillent ce jour-là, et aucun n'avoue.\n\nHeureusement, ce bureau tient une base de données très complète. Une table indique, pour chaque collègue, son étage, l'heure de sa pause et ses allergies. Les indices sont donc déjà enregistrés. Il reste à poser la bonne question à la base, dans un langage qu'elle comprend.",
      question: "Comment poser une question précise à une base de données ?",
      recit: [
        { titre: "SQL est le langage des questions" },
        "Lire la table des collègues ligne par ligne finirait par désigner quelqu'un. Mais une base peut contenir des millions de lignes, et elle sait chercher seule, à condition de recevoir une question précise. Le langage de ces questions s'appelle **SQL**, et une question s'appelle une **requête**.",
        { titre: "SELECT, FROM et WHERE décrivent la réponse" },
        "Une requête décrit la réponse attendue en trois mots principaux. `SELECT` dit quelles colonnes afficher, `FROM` dit dans quelle table, et `WHERE` donne les conditions à remplir. `AND` permet d'en ajouter plusieurs.",
        "L'enquête a trois indices : la cuisine est au 2ᵉ étage, le vol a eu lieu à 14 h, et une personne allergique au chocolat n'aurait pas touché au gâteau. En SQL, `<>` veut dire « différent de ».",
        {
          exemple: {
            moule: "figure", titre: "Trois indices, trois conditions",
            vue: codeVue("SELECT nom\nFROM collegues\nWHERE etage = 2\n  AND pause = 14\n  AND allergie <> 'chocolat';") + tableau(["id", "nom", "etage", "pause", "allergie"], [["1", "Inès", "2", "14", "aucune"], ["2", "Paul", "2", "14", "**chocolat**"], ["3", "Sami", "**1**", "14", "aucune"], ["4", "Jade", "2", "**16**", "aucune"]], (_, i) => (i ? "exclue" : "on")),
          },
        },
        "Chaque ligne barrée échoue à une condition, notée en gras. Une seule remplit les trois, et la base répond « Inès ». La requête ne dit pas comment chercher : elle décrit la personne, et la base se charge de parcourir la table.",
        { pratique: { titre: "Lire une requête", ...qcm("Que renvoie cette requête ?", ["Les titres des films sortis après 2000", "Tous les films, avec leur titre et leur année", "Le nombre de films depuis 2000"], "`SELECT` ne demande que le titre, et `WHERE` garde les années supérieures à 2000.", "SELECT titre\nFROM films\nWHERE annee > 2000;") } },
        { titre: "JOIN réunit deux tables" },
        "Inès avoue, mais assure que c'est la première fois. Une autre table, `parts`, enregistre chaque part de gâteau prise dans l'année. Comme dans toute base bien rangée, elle ne contient pas les noms, seulement le numéro du collègue.",
        "`JOIN` réunit deux tables le temps d'une question. La règle qui aligne les lignes vient après `ON` : ici, le numéro noté dans `parts` doit être égal à la clé du collègue.",
        {
          exemple: {
            moule: "figure", titre: "Remplacer les numéros par des noms",
            vue: `<p class="etiquette">La table parts, en partie</p>` + tableau(["gateau", "collegue_id"], [["Pommes", "1"], ["Citron", "3"], ["Poires", "1"]]) + `<p class="etiquette">La requête</p>` + codeVue("SELECT gateau, nom\nFROM parts\nJOIN collegues\n  ON collegue_id = id;") + `<p class="etiquette">La réponse</p>` + tableau(["gateau", "nom"], [["Pommes", "**Inès**"], ["Citron", "**Sami**"], ["Poires", "**Inès**"]]),
          },
        },
        "Le résultat est temporaire. Les deux tables restent séparées dans la base, et se rejoignent seulement au moment de la question.",
        { pratique: { titre: "La bonne règle", ...qcm("La table `livres` contient `auteur_id`. La table `auteurs` contient `id` et `nom`. Quelle règle les relie ?", ["livres.auteur_id = auteurs.id", "livres.id = auteurs.id", "livres.auteur_id = auteurs.nom"], "La clé étrangère du livre correspond à la clé primaire de l'auteur. Le nom de la table, placé devant, évite de confondre les deux `id`.") } },
        { titre: "GROUP BY regroupe les lignes pour les compter" },
        "Sur une année entière, la liste devient longue. Pour l'enquête, seul le total par personne compte. `GROUP BY` rassemble les lignes qui ont la même valeur, puis `COUNT(*)` compte les lignes de chaque groupe. `SUM` ferait la somme d'une colonne, et `AVG` sa moyenne.",
        { exemple: { moule: "figure", titre: "Combien de parts chacun ?", vue: codeVue("SELECT nom, COUNT(*)\nFROM parts\nJOIN collegues\n  ON collegue_id = id\nGROUP BY nom;") + partsRegroupees() } },
        "Six lignes sont devenues trois, une par personne. Le détail des gâteaux a disparu, mais la réponse est claire : Inès en est à sa troisième part.",
        { pratique: { titre: "Compléter la requête", ...qcm("Il faut connaître le nombre de clients par ville. Quelle fin convient ?", ["GROUP BY ville", "WHERE ville", "ORDER BY ville"], "`ORDER BY` trierait les lignes sans les rassembler.", "SELECT ville, COUNT(*)\nFROM clients\n…") } },
      ],
      retenir: "**SQL** est le langage qui sert à poser des questions à une base de données, où les informations sont rangées dans des tables. Une question s'appelle une **requête**. Elle décrit la réponse attendue, et la base se charge de la trouver.\n\nUne requête simple contient trois mots. `SELECT` indique les colonnes à afficher, `FROM` indique la table où chercher, et `WHERE` indique les conditions que les lignes doivent remplir.\n\nDeux autres mots permettent d'aller plus loin. `JOIN` réunit deux tables, par exemple pour afficher le nom d'une personne à la place de son numéro. `GROUP BY` rassemble les lignes qui ont un point commun, pour les compter ou en faire le total.",
      quiz: [
        qcm("Quel mot filtre les lignes ?", ["WHERE", "SELECT", "FROM"], "`SELECT` choisit les colonnes et `FROM` la table."),
        qcm("Que fait `SELECT nom FROM eleves` ?", ["Affiche le nom de chaque élève", "Affiche un seul élève", "Supprime les noms de la table"], "Sans `WHERE`, toutes les lignes sont gardées. `SELECT` ne modifie rien."),
        qcm("Une table contient 500 ventes dans 4 magasins. Combien de lignes donne un `GROUP BY magasin` ?", ["4", "500", "125"], "Une ligne par groupe, quel que soit le nombre de ventes."),
        qcm("Pourquoi utiliser `JOIN` ?", ["Pour réunir des informations de deux tables", "Pour copier définitivement une table dans une autre", "Pour ajouter une colonne à une table"], "Le résultat est temporaire. Les tables restent telles quelles."),
        qcm("Que garde la condition `WHERE ville <> 'Paris'` ?", ["Les lignes dont la ville n'est pas Paris", "Les lignes dont la ville est Paris", "Les lignes sans ville"], "`<>` veut dire « différent de »."),
        qcm("Il faut connaître le nombre de commandes de chaque client. Que faut-il utiliser ?", ["`GROUP BY` et `COUNT(*)`", "`WHERE` et `AND`", "`JOIN` et `ON`"], "`GROUP BY` rassemble les commandes par client, et `COUNT(*)` les compte."),
      ],
      sources: [["SQL", "https://fr.wikipedia.org/wiki/Structured_Query_Language"], ["Tutoriel de SQLite", "https://www.sqlite.org/lang_select.html"]],
    },
    {
      id: "analyse", titre: "L'analyse",
      accroche: "En 1854, une épidémie de choléra frappe le quartier de Soho, à Londres. Des centaines de personnes meurent en quelques semaines. À l'époque, la plupart des médecins pensent que la maladie se transmet par le mauvais air.\n\nLe docteur John Snow soupçonne plutôt l'eau d'une pompe publique, mais il ne sait pas ce qui la contamine. Il ne peut donc pas en apporter la preuve directe. Il lui reste des données : la liste des victimes et l'endroit où elles vivaient. Bien utilisées, ces données peuvent désigner la cause. Mal utilisées, elles peuvent accuser n'importe quoi.",
      question: "Comment faire parler des données sans leur faire dire n'importe quoi ?",
      recit: [
        { titre: "Trois étapes, et un piège à chacune" },
        "Une longue liste de décès ne dit rien par elle-même. Il faut la résumer, la montrer, puis en chercher la cause. Chacune de ces étapes peut éclairer ou tromper, à Londres en 1854 comme dans un tableau de bord d'aujourd'hui.",
        { titre: "Résumer : la moyenne et la médiane" },
        "Le résumé le plus courant est la **moyenne** : le total, partagé à parts égales. Elle a un défaut, car une seule valeur extrême suffit à la déplacer. La **médiane** résiste mieux. C'est la valeur du milieu, une fois les données triées : la moitié est en dessous, l'autre moitié au-dessus.",
        "Voici cinq salaires. Le dernier est celui d'une personne beaucoup mieux payée que les autres.",
        {
          exemple: {
            moule: "curseurs", titre: "Un salaire tire la moyenne",
            etat: { s: 52600 },
            reglages: [{ nom: "Cinquième salaire", cle: "s", min: 2600, max: 102600, pas: 1000, format: (v) => nombre(v) + " €" }],
            vue: ({ s }) => { const l = [1800, 2000, 2200, 2400, s], m = Math.round(l.reduce((a, b) => a + b) / 5); return puces(l.map((x) => nombre(x) + " €"), [2]) + barres([["Moyenne", m / 220, nombre(m) + " €"], ["Médiane", 10, "2 200 €"]]) + `<p class="note">${l.filter((x) => x < m).length} personnes sur 5 gagnent moins que la moyenne.</p>`; },
          },
        },
        "La moyenne suit le cinquième salaire, la médiane reste à 2 200 €. Les deux calculs sont exacts, mais la médiane décrit mieux la situation d'une personne ordinaire.",
        "Avant de calculer, une question passe en premier : qui a été compté ? Des salaires relevés à la sortie d'une banque d'affaires ne disent rien du reste de la ville. Ce défaut s'appelle un **biais de sélection**.",
        { pratique: { titre: "Le prix des maisons", ...qcm("Une rue compte neuf maisons modestes et un château. Quel nombre décrit le mieux le prix d'une maison ordinaire ?", ["La médiane", "La moyenne", "Le prix le plus élevé"], "Le château tire la moyenne vers le haut. La médiane reste parmi les maisons modestes.") } },
        { titre: "Montrer : le plan et l'échelle" },
        "À Soho, ni une moyenne ni une médiane n'auraient suffi, car elles effacent l'essentiel : l'endroit. Snow place donc chaque décès sur un plan du quartier.",
        { exemple: { moule: "figure", titre: "Le quartier, en plan simplifié", vue: planDeSoho(), dit: "Chaque point est un décès, et le carré rouge est la pompe à eau de Broad Street. Les positions sont inventées pour l'exemple." } },
        "Les points se serrent autour d'une pompe, celle de Broad Street. Un bon **graphique** répond ainsi à une question d'un seul regard. Il peut aussi tromper, surtout par son échelle. Ces deux dessins montrent les mêmes ventes, 96 puis 100.",
        {
          exemple: {
            moule: "cas", titre: "Les mêmes ventes, deux échelles",
            cas: [
              { nom: "L'échelle commence à 95", vue: barres([["L'an dernier", 20, "96"], ["Cette année", 100, "100"]]), dit: "Les ventes semblent multipliées par cinq." },
              { nom: "L'échelle commence à 0", vue: barres([["L'an dernier", 96, "96"], ["Cette année", 100, "100"]]), dit: "La hausse est d'environ 4 %." },
            ],
          },
        },
        "Aucun chiffre n'est faux. Mais des barres qui ne partent pas de zéro exagèrent les écarts, donc l'échelle se lit avant les barres.",
        { titre: "Expliquer : la différence entre un lien et une cause" },
        "Le plan de Snow montre que les décès et la pompe vont ensemble. C'est une **corrélation**, et elle ne prouve pas encore que l'eau tue. L'air pourrait être plus mauvais dans cette rue, par exemple. Pour parler de **causalité**, il faut écarter les autres explications.",
        "Snow cherche donc des exceptions. Les ouvriers d'une brasserie voisine respirent le même air, mais boivent la bière de leur employeur plutôt que l'eau de la pompe. Ils sont épargnés. L'air n'explique pas cette différence, l'eau l'explique. Entre-temps, Snow a convaincu les autorités de mettre la pompe hors service.",
        "Le même réflexe sert tous les jours. Les ventes de glaces et les coups de soleil augmentent ensemble, sans que la glace brûle la peau : le beau temps provoque les deux.",
        { pratique: { titre: "Chercher l'autre cause", ...qcm("Les villes qui ont le plus de pompiers ont aussi le plus d'incendies. Quelle explication est la plus probable ?", ["Une grande ville a plus de pompiers et plus d'incendies", "Les pompiers provoquent les incendies", "Les incendies attirent les habitants"], "La taille de la ville influence les deux nombres.") } },
      ],
      retenir: "Pour faire parler des données, il faut les résumer, les montrer, puis chercher une cause. Chaque étape peut induire en erreur.\n\nPour résumer, la **moyenne** est vite faussée par une seule valeur très élevée. La **médiane**, la valeur du milieu, décrit mieux un cas ordinaire. Il faut aussi savoir qui a été compté, car un groupe particulier ne représente pas tout le monde. Pour montrer, un graphique dont l'échelle ne part pas de zéro peut faire paraître énorme un petit écart.\n\nEnfin, deux choses qui augmentent ensemble n'ont pas forcément de lien de cause à effet. Les ventes de glaces et les coups de soleil augmentent en même temps, à cause du beau temps. Avant de conclure, il faut écarter les autres explications.",
      quiz: [
        qcm("Quelle est la médiane de 3, 5, 100 ?", ["5", "36", "100"], "Une fois triées, la valeur du milieu est 5. La moyenne vaut 36."),
        qcm("Que faut-il vérifier en premier sur un graphique en barres ?", ["Si l'échelle part de zéro", "Si les couleurs sont assorties", "Si le titre est en gras"], "Une échelle coupée peut transformer un petit écart en différence spectaculaire."),
        qcm("Les élèves qui ont beaucoup de livres chez eux ont de meilleures notes. Que peut-on conclure ?", ["Les deux varient ensemble, la cause reste à étudier", "Acheter plus de livres augmentera les notes des élèves", "Les bonnes notes font apparaître des livres"], "D'autres facteurs, comme le temps ou les moyens de la famille, peuvent jouer sur les deux."),
        qcm("Une enquête sur le sport interroge les clients d'une salle de sport. Quel est le problème ?", ["Le groupe interrogé ne représente pas tout le monde", "Le sport ne se mesure pas", "Il faut toujours interroger un million de personnes"], "C'est un biais de sélection : ces personnes font déjà du sport."),
        qcm("Cinq loyers valent 500, 520, 540, 560 et 3 000 €. Quel nombre décrit le mieux un loyer ordinaire ?", ["540 €", "1 024 €", "3 000 €"], "540 € est la médiane. La moyenne, 1 024 €, est tirée vers le haut par le dernier loyer."),
        qcm("Quand il y a plus de parapluies dans la rue, il y a aussi plus d'accidents. Quelle explication est la plus probable ?", ["La pluie provoque les deux", "Les parapluies gênent les conducteurs", "Les accidents font sortir les parapluies"], "Une troisième cause suffit à expliquer que les deux augmentent ensemble."),
      ],
      sources: [["John Snow et l'épidémie de Broad Street", "https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak"], ["Médiane", "https://fr.wikipedia.org/wiki/M%C3%A9diane_(statistiques)"]],
    },
  ],
});
