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
  [["Inès", 3], ["Sami", 2], ["Jade", 1]].map(([n, k], i) => { const y = 4 + i * 38; return [mot(60, y + 22, n, "nom debut-ligne"), Array.from({ length: k }, (_, j) => boite(130 + j * 40, y + 2, 36, 30, [], { classe: "plein" })), mot(290, y + 23, k, "nom")]; }));

// Le quartier de Soho, en plan simplifié : une marque rouge par décès, un bloc pour la pompe.
const planDeSoho = () => { const p = [[150, 78], [163, 96], [176, 76], [190, 98], [204, 78], [168, 62], [186, 58], [214, 96], [138, 96], [196, 114], [174, 116], [156, 116], [222, 74], [148, 60], [206, 60], [128, 78], [232, 100], [182, 128], [60, 40], [300, 130], [84, 134], [290, 48]];
  return dessin(170, "Plan simplifié d'un quartier. Les marques rouges, une par décès, se serrent autour d'une pompe à eau.",
    trace("M4 88H356M110 4V166M250 4V166", "pale"), p.map(([x, y]) => `<rect class="fond-vif" x="${x - 3}" y="${y - 6}" width="6" height="12"/>`), `<rect class="fond-encre" x="168" y="76" width="25" height="25"/>`); };

partie({
  titre: "Les données",
  intro: "Ranger l'information, la retrouver, puis en tirer quelque chose sans se tromper.",
  sujets: [
    {
      id: "bases", titre: "Les bases de données",
      cadre: "Une boutique, une école ou une banque garde des informations sur des milliers de personnes. Elles changent souvent, et plusieurs programmes les lisent en même temps. Une base de données les range en tables et fait respecter des règles, pour éviter les confusions et les pertes.",
      notions: [
        ["Base de données", "BDD, ou DB, « database »", "Des informations organisées, protégées par des règles."],
        ["Table", "", "Un tableau où chaque ligne décrit un seul élément."],
        ["Clé primaire", "", "Le numéro unique d'une ligne."],
        ["Clé étrangère", "", "Une colonne qui contient la clé d'une ligne d'une autre table."],
        ["Transaction", "", "Des modifications qui réussissent ensemble ou s'annulent."],
      ],
      question: "Comment garder des milliers d'informations sans les mélanger ni les perdre ?",
      recit: [
        { titre: "Des règles protègent les informations" },
        "Une **base de données** range des informations de façon organisée et fait respecter des règles. Les plus courantes les rangent en tables, comme une table pour les clients et une autre pour les commandes. Chaque ligne d'une table décrit un seul élément.",
        "Un tableau de calcul semble rendre le même service. Il laisse en général écrire n'importe quoi dans une case. Une base peut refuser une ligne qui ne respecte pas ses règles, et répondre à de nombreuses personnes à la fois.",
        "Elle garde aussi les informations dans le stockage. Si le site s'arrête puis redémarre, les commandes sont encore là. SQLite range toute une base dans un fichier, alors que PostgreSQL fonctionne comme un programme à part, souvent sur un serveur.",
        { titre: "Chaque ligne a son propre numéro" },
        "Un nom ne suffit pas pour désigner une personne, car deux clientes peuvent porter le même. La ville ne convient pas non plus, car une personne peut déménager. La base attribue donc à chaque ligne un numéro unique, sa **clé primaire**.",
        { cas: { titre: "Deux clientes nommées Léa Martin", texte: "Une théière commandée à Lille arrive à Lyon. Dans cette boutique imaginaire, deux clientes s'appellent Léa Martin, l'une à Lyon et l'autre à Lille. L'étiquette du colis a été préparée à partir du nom.\n\nLes deux adresses étaient justes. Il manquait un numéro pour relier la commande à la bonne personne." } },
        { exemple: { moule: "table", titre: "La table des clients", tete: ["id", "nom", "ville"], lignes: [["**1**", "Léa Martin", "Lyon"], ["**2**", "Hugo Petit", "Nantes"], ["**3**", "Léa Martin", "Lille"]] } },
        "La colonne `id` contient cette clé. Le nom décrit une cliente, tandis que la clé l'identifie. La cliente numéro 3 est celle de Lille, même si une troisième Léa Martin s'inscrit demain. La base refuse d'enregistrer deux lignes avec la même clé.",
        { pratique: { titre: "Choisir une clé", ...qcm("Une bibliothèque enregistre chaque exemplaire de ses livres. Quelle colonne peut servir de clé primaire ?", ["Un numéro propre à chaque exemplaire", "Le titre, suivi du nom de l'auteur", "Le nom de l'auteur"], "La bibliothèque peut posséder deux exemplaires du même livre. Chacun a besoin de son propre numéro.") } },
        { titre: "Un numéro relie deux tables" },
        "Il reste à dire à qui appartient chaque commande. Recopier le nom ramènerait la même confusion. Recopier l'adresse obligerait à la corriger partout en cas de déménagement.",
        "La table des commandes contient donc le numéro de la cliente. Une colonne qui renvoie à la clé d'une autre table s'appelle une **clé étrangère**.",
        { exemple: { moule: "figure", titre: "De la commande à la bonne cliente", vue: deuxTables() } },
        "La théière porte le numéro 3, qui mène à Lille. Si cette cliente déménage, sa ville est corrigée à un seul endroit pour toutes ses commandes.",
        { pratique: { titre: "Une adresse change", ...qcm("Léa Martin, de Lille, a passé 40 commandes et déménage. Combien de lignes faut-il corriger ?", ["Une", "40", "41"], "La ville est écrite une seule fois, dans la table des clients. Les commandes ne contiennent que son numéro.") } },
        { titre: "Une transaction réussit en entier ou s'annule" },
        "Avec plusieurs tables, une commande demande plusieurs enregistrements. Il faut noter le paiement, puis créer la commande. Une panne peut survenir entre les deux.",
        {
          exemple: {
            moule: "cas", titre: "Une panne pendant la commande",
            cas: [
              { nom: "Étapes séparées", vue: commandeCoupee(false), dit: "Le paiement est noté, mais la commande n'existe pas. Personne n'enverra la théière." },
              { nom: "Étapes réunies dans une transaction", vue: commandeCoupee(true), dit: "La base annule aussi le paiement noté. La commande est à refaire, et les tables restent justes." },
            ],
          },
        },
        "Une **transaction** regroupe des modifications qui n'ont de sens qu'ensemble. Elle n'empêche pas la panne. Elle garantit que la base ne garde pas une moitié de commande.",
        { pratique: { titre: "Repérer le besoin", ...qcm("Quelle opération a le plus besoin d'une transaction ?", ["Déplacer 50 € d'un compte à un autre", "Afficher la liste des films de la semaine", "Compter les visiteurs du jour"], "Le retrait et le dépôt vont ensemble. Si l'un réussit sans l'autre, 50 € disparaissent ou apparaissent.") } },
      ],
      retenir: "Une **base de données** range les informations selon des règles, souvent dans des tables. Chaque ligne a un numéro unique, sa **clé primaire**. Deux clientes qui portent le même nom restent donc distinctes.\n\nPour relier une commande à une cliente, la base y inscrit son numéro. Cette colonne est une **clé étrangère**. L'adresse reste écrite à un seul endroit, donc un déménagement ne demande qu'une correction.\n\nUne **transaction** réunit des modifications qui vont ensemble, comme noter un paiement et créer la commande. Si une panne survient au milieu, la base annule l'ensemble. Elle ne garde donc pas une opération à moitié faite.",
      quiz: [
        qcm("Un club inscrit deux joueurs nommés Paul Durand, nés le même jour. Comment les distinguer à coup sûr ?", ["Par la clé primaire de chaque ligne", "Par leur nom et leur date de naissance", "Par l'ordre alphabétique de leur prénom"], "La clé est unique dans la table. Deux personnes peuvent partager toutes les autres informations."),
        qcm("Dans une table de commandes, la colonne `client_id` contient 3. Que signifie ce nombre ?", ["La commande appartient au client numéro 3", "Le client a passé trois commandes", "La commande contient trois articles"], "C'est une clé étrangère. Elle mène à la ligne numéro 3 de la table des clients."),
        qcm("Une boutique recopie l'adresse de la cliente dans chaque commande. Quel problème cela crée-t-il après un déménagement ?", ["Plusieurs adresses différentes pour une même personne", "Un refus des nouvelles commandes", "Une seconde clé primaire"], "Une correction oubliée laisse une ancienne adresse. Certaines boutiques gardent quand même l'adresse du jour, volontairement, comme historique."),
        qcm("Un virement retire 50 € d'un compte, puis le serveur tombe en panne avant le dépôt. Que fait la transaction ?", ["Elle annule le retrait", "Elle garde le retrait et attend", "Elle dépose les 50 € deux fois"], "Une transaction réussit en entier ou ne laisse aucun changement."),
        qcm("Pourquoi une adresse e-mail est-elle une clé primaire fragile ?", ["Une personne peut en changer", "Elle contient trop de lettres", "Deux personnes partagent souvent la même"], "Les autres tables renvoient à la clé. Si elle change, tous ces liens doivent être corrigés."),
        qcm("Un site redémarre après une panne de courant. Pourquoi les commandes de la veille sont-elles encore là ?", ["La base les garde dans le stockage", "La mémoire vive les a conservées", "Le navigateur des clients les renvoie"], "Le stockage garde ses données sans électricité, contrairement à la mémoire vive."),
      ],
      rappels: [
        qcm("Une école range ses élèves dans une table et leurs notes dans une autre. Que faut-il noter à côté de chaque note ?", ["Le numéro de l'élève", "Le prénom de l'élève", "L'adresse de l'élève"], "Ce numéro est une clé étrangère. Il désigne un seul élève, même si deux élèves portent le même prénom."),
        qcm("Un site de concerts attribue une place, puis enregistre le paiement. Une panne coupe les deux étapes. Quel outil évite une place attribuée sans paiement ?", ["Une transaction", "Une clé primaire", "Une seconde table"], "Une transaction regroupe les deux étapes. Si l'une échoue, l'autre est annulée."),
      ],
      sources: [["Les transactions, par PostgreSQL (en anglais)", "https://www.postgresql.org/docs/current/tutorial-transactions.html"], ["Les clés et les contraintes, par PostgreSQL (en anglais)", "https://www.postgresql.org/docs/current/ddl-constraints.html"], ["SQLite, une base sans serveur (en anglais)", "https://www.sqlite.org/serverless.html"]],
    },
    {
      id: "sql", titre: "SQL",
      cadre: "Une base de données peut contenir des millions de lignes. Personne ne les lit une par une. SQL est le langage qui sert à lui poser des questions, comme « quels clients habitent Lyon ? ». La plupart des bases organisées en tables le comprennent, avec de petites différences.",
      notions: [
        ["SQL", "« Structured Query Language », langage de requête structuré", "Le langage qui interroge les tables."],
        ["Requête", "« query »", "Une question posée à une base de données."],
        ["SELECT, FROM, WHERE", "« choisir », « depuis », « où »", "Les colonnes à afficher, la table à lire, les conditions à remplir."],
        ["JOIN", "« joindre »", "Il réunit deux tables le temps d'une requête."],
        ["GROUP BY", "« grouper par »", "Il rassemble les lignes qui ont la même valeur."],
      ],
      question: "Comment poser une question précise à une base de données ?",
      recit: [
        { titre: "Une requête décrit la réponse attendue" },
        "Une question posée à une base s'appelle une **requête**. Elle s'écrit le plus souvent en **SQL**, un langage conçu pour les tables.",
        "Un débutant s'attend à devoir expliquer comment chercher. Une requête décrit plutôt ce que la réponse doit contenir. La base choisit elle-même comment parcourir ses tables, même quand elles contiennent des millions de lignes.",
        { titre: "Trois mots choisissent colonnes, table et lignes" },
        "`SELECT` indique les colonnes à afficher, `FROM` la table à lire, et `WHERE` les conditions que les lignes doivent remplir. `AND` ajoute une condition, et `<>` veut dire « différent de ».",
        { cas: { titre: "Le gâteau du deuxième étage", texte: "Dans un bureau imaginaire, un gâteau au chocolat a disparu à 14 heures. Quatre collègues sont suspects. Une table indique pour chacun son étage, l'heure de sa pause et ses allergies.\n\nChaque indice peut devenir une condition. La base écarte alors les lignes qui n'y répondent pas." } },
        "L'enquête a trois indices. La cuisine est au 2ᵉ étage, le vol a eu lieu à 14 h, et une personne allergique au chocolat aurait laissé le gâteau.",
        {
          exemple: {
            moule: "figure", titre: "Trois indices, trois conditions",
            vue: codeVue("SELECT nom\nFROM collegues\nWHERE etage = 2\n  AND pause = 14\n  AND allergie <> 'chocolat';") + tableau(["id", "nom", "etage", "pause", "allergie"], [["1", "Inès", "2", "14", "aucune"], ["2", "Paul", "2", "14", "**chocolat**"], ["3", "Sami", "**1**", "14", "aucune"], ["4", "Jade", "2", "**16**", "aucune"]], (_, i) => (i ? "exclue" : "on")),
          },
        },
        "Chaque ligne barrée échoue à une condition, notée en gras. Une seule remplit les trois, et la base répond « Inès ». Cette réponse dépend des indices choisis. Si l'un d'eux est faux, la requête désigne la mauvaise personne sans le signaler.",
        { pratique: { titre: "Lire une requête", ...qcm("Que renvoie cette requête ?", ["Les titres des films sortis après 2000", "Les films sortis après 2000, avec leur année", "Le nombre de films sortis après 2000"], "`SELECT` ne demande que le titre, et `WHERE` garde les années supérieures à 2000.", "SELECT titre\nFROM films\nWHERE annee > 2000;") } },
        { titre: "Le mot JOIN réunit deux tables" },
        "`JOIN` réunit deux tables le temps d'une requête. La règle qui associe les lignes vient après `ON`.",
        "Dans la même base, une table `parts` enregistre chaque part de gâteau prise dans l'année. Elle contient le numéro du collègue, mais pas son nom. Ce numéro doit donc être égal à la clé d'une ligne de la table des collègues.",
        {
          exemple: {
            moule: "figure", titre: "Remplacer les numéros par des noms",
            vue: `<p class="etiquette">La table parts, en partie</p>` + tableau(["gateau", "collegue_id"], [["Pommes", "1"], ["Citron", "3"], ["Poires", "1"]]) + `<p class="etiquette">La requête</p>` + codeVue("SELECT gateau, nom\nFROM parts\nJOIN collegues\n  ON collegue_id = id;") + `<p class="etiquette">La réponse</p>` + tableau(["gateau", "nom"], [["Pommes", "**Inès**"], ["Citron", "**Sami**"], ["Poires", "**Inès**"]]),
          },
        },
        "Le résultat est temporaire. Dans la base, les deux tables restent séparées, et rien n'a été recopié.",
        { pratique: { titre: "La bonne règle", ...qcm("La table `livres` contient `auteur_id`. La table `auteurs` contient `id` et `nom`. Quelle règle les relie ?", ["`livres.auteur_id = auteurs.id`", "`livres.id = auteurs.id`", "`livres.auteur_id = auteurs.nom`"], "La clé étrangère du livre correspond à la clé primaire de l'auteur. Le nom de la table, placé devant, évite de confondre les deux `id`.") } },
        { titre: "Les mots GROUP BY rassemblent les lignes" },
        "Une longue liste se lit mal quand il faut un total par personne. `GROUP BY` rassemble les lignes qui ont la même valeur, puis `COUNT(*)` compte les lignes de chaque groupe.",
        { exemple: { moule: "figure", titre: "Combien de parts chacun ?", vue: codeVue("SELECT nom, COUNT(*)\nFROM parts\nJOIN collegues\n  ON collegue_id = id\nGROUP BY nom;") + partsRegroupees() } },
        "Six lignes en donnent trois, une par personne. Le détail des gâteaux n'apparaît plus, et le total de chacun se lit d'un coup d'œil.",
        { pratique: { titre: "Compléter la requête", ...qcm("Il faut connaître le nombre de clients par ville. Quelle fin convient ?", ["`GROUP BY ville`", "`WHERE ville`", "`ORDER BY ville`"], "`ORDER BY` trierait les lignes sans les rassembler.", "SELECT ville, COUNT(*)\nFROM clients\n…") } },
      ],
      retenir: "**SQL** est un langage qui sert à interroger une base de données, où les informations sont rangées dans des tables. Une question s'appelle une **requête**. Elle décrit la réponse attendue, et la base choisit comment la trouver.\n\nDans une requête, `SELECT` indique les colonnes à afficher, `FROM` la table à lire et `WHERE` les conditions à remplir. Par exemple, ces trois mots permettent de demander le nom des collègues du deuxième étage.\n\n`JOIN` réunit deux tables le temps d'une question, par exemple pour afficher un nom à la place d'un numéro. `GROUP BY` rassemble les lignes qui ont une valeur commune, pour les compter ou en calculer le total.",
      quiz: [
        qcm("Une table contient 500 ventes faites dans 4 magasins. Combien de lignes donne un `GROUP BY magasin` ?", ["4", "500", "125"], "Le résultat contient une ligne par groupe, quel que soit le nombre de ventes."),
        qcm("Que garde la condition `WHERE ville <> 'Paris'` ?", ["Les lignes dont la ville n'est pas Paris", "Les lignes dont la ville est Paris", "Toutes les lignes, avec Paris en dernier"], "`<>` veut dire « différent de »."),
        qcm("Une table `ventes` contient `produit_id`, et les noms sont dans `produits`. Que faut-il pour afficher les noms ?", ["`JOIN`", "`GROUP BY`", "`COUNT(*)`"], "Les informations sont dans deux tables. `JOIN` les réunit le temps de la requête."),
        qcm("Un responsable veut le nombre de commandes de chaque client. Que faut-il utiliser ?", ["`GROUP BY` et `COUNT(*)`", "`WHERE` et `AND`", "`SELECT` et `FROM` seulement"], "`GROUP BY` rassemble les commandes par client, et `COUNT(*)` les compte."),
        qcm("Que fait `SELECT nom FROM eleves` sur une table de 30 élèves ?", ["Affiche 30 noms", "Affiche un seul nom", "Supprime la colonne `nom`"], "Sans `WHERE`, toutes les lignes sont gardées. `SELECT` lit sans rien modifier."),
        qcm("Une requête ne dit pas dans quel ordre lire les lignes. Pourquoi fonctionne-t-elle ?", ["La base choisit elle-même comment chercher", "La base lit une ligne au hasard", "La table contient toujours très peu de lignes"], "SQL décrit le résultat attendu. La méthode est l'affaire de la base."),
      ],
      rappels: [
        qcm("Une association veut les prénoms de ses membres qui habitent à Brest. Quel mot SQL sert à garder seulement Brest ?", ["`WHERE`", "`SELECT`", "`FROM`"], "`WHERE` donne la condition que les lignes doivent remplir. `SELECT` choisirait la colonne des prénoms."),
        qcm("Une boulangerie enregistre chaque vente sur une ligne. Comment obtenir le nombre de ventes par jour en SQL ?", ["Regrouper par jour, puis compter", "Afficher toutes les lignes d'un jour", "Réunir la table avec une autre"], "`GROUP BY` rassemble les ventes du même jour, et `COUNT(*)` compte les lignes de chaque groupe."),
      ],
      sources: [["L'instruction SELECT, par SQLite (en anglais)", "https://www.sqlite.org/lang_select.html"], ["SQL", "https://fr.wikipedia.org/wiki/Structured_Query_Language"]],
    },
    {
      id: "analyse", titre: "L'analyse",
      cadre: "Des données accumulées ne disent rien d'elles-mêmes. Il faut les résumer, les dessiner, puis chercher ce qui explique le résultat. À chaque étape, un calcul exact peut mener à une conclusion fausse. Quelques vérifications simples évitent les pièges les plus fréquents.",
      notions: [
        ["Moyenne", "", "Le total partagé à parts égales."],
        ["Médiane", "", "La valeur du milieu, une fois les données triées."],
        ["Biais de sélection", "", "L'erreur qui vient du choix des personnes comptées."],
        ["Corrélation", "", "Deux choses qui varient ensemble, sans que l'une cause forcément l'autre."],
      ],
      question: "Comment tirer une conclusion de données sans leur faire dire ce qui n'y est pas ?",
      recit: [
        { titre: "Chaque étape peut éclairer ou tromper" },
        "Une longue liste ne montre rien d'un coup d'œil. Il faut la résumer, la représenter, puis chercher une cause. Un calcul exact peut pourtant mener à une conclusion fausse, si le résumé cache l'essentiel ou si une autre cause a été oubliée.",
        { titre: "La médiane résiste aux valeurs extrêmes" },
        "Le résumé le plus courant est la **moyenne**, le total partagé à parts égales. Une seule valeur très haute la déplace beaucoup. La **médiane** est la valeur du milieu, une fois les données triées.",
        "Voici cinq salaires. Le dernier est celui d'une personne beaucoup mieux payée que les autres.",
        {
          exemple: {
            moule: "curseurs", titre: "Un salaire tire la moyenne",
            etat: { s: 52600 },
            reglages: [{ nom: "Cinquième salaire", cle: "s", min: 2600, max: 102600, pas: 1000, format: (v) => nombre(v) + " €" }],
            vue: ({ s }) => { const l = [1800, 2000, 2200, 2400, s], m = Math.round(l.reduce((a, b) => a + b) / 5); return puces(l.map((x) => nombre(x) + " €"), [2]) + barres([["Moyenne", m / 220, nombre(m) + " €"], ["Médiane", 10, "2 200 €"]]) + `<p class="note">${l.filter((x) => x < m).length} personnes sur 5 gagnent moins que la moyenne.</p>`; },
          },
        },
        "La moyenne suit le cinquième salaire, tandis que la médiane reste à 2 200 €. Les deux calculs sont exacts. Pour décrire une personne ordinaire de ce groupe, la médiane convient mieux.",
        "Il faut aussi savoir qui a été compté. Des salaires relevés à la sortie d'une banque d'affaires ne décrivent pas toute la ville. Ce défaut s'appelle un **biais de sélection**.",
        { pratique: { titre: "Le prix des maisons", ...qcm("Une rue compte neuf maisons modestes et un château. Quel nombre décrit le mieux le prix d'une maison ordinaire ?", ["La médiane", "La moyenne", "Le prix le plus élevé"], "Le château tire la moyenne vers le haut. La médiane reste parmi les maisons modestes.") } },
        { titre: "Un graphique montre l'endroit ou l'écart" },
        "Un résumé efface souvent une information utile, comme un lieu ou une date. Un graphique bien choisi la garde, et fait apparaître ce qu'une liste cachait.",
        { cas: { titre: "Le plan du choléra", texte: "En 1854, le choléra frappe Soho, à Londres. Le docteur John Snow marque chaque décès sur un plan, à l'adresse de la victime. Les marques se serrent autour de la pompe à eau de Broad Street.\n\nLa plupart des médecins accusaient alors le mauvais air. Le plan attire l'attention sur l'eau. Sur ce dessin simplifié, les positions des décès sont inventées." } },
        "Un graphique peut aussi exagérer un écart, surtout par son échelle. Voici deux dessins des mêmes ventes, 96 puis 100.",
        {
          exemple: {
            moule: "cas", titre: "Les mêmes ventes, deux échelles",
            cas: [
              { nom: "L'échelle commence à 95", vue: barres([["L'an dernier", 20, "96"], ["Cette année", 100, "100"]]), dit: "La seconde barre est cinq fois plus longue que la première." },
              { nom: "L'échelle commence à 0", vue: barres([["L'an dernier", 96, "96"], ["Cette année", 100, "100"]]), dit: "La hausse est d'environ 4 %." },
            ],
          },
        },
        "Aucun chiffre n'est faux. Des barres qui ne partent pas de zéro grossissent les écarts. L'échelle doit donc être lue avant la longueur des barres.",
        { titre: "Un lien ne prouve pas une cause" },
        "Deux choses qui varient ensemble forment une **corrélation**. Elle ne prouve pas que l'une cause l'autre. À Soho, les décès et la pompe vont ensemble, mais l'air pourrait aussi être plus mauvais dans cette rue. Il faut écarter les autres explications pour parler d'une cause.",
        "John Snow a donc examiné les exceptions. Les ouvriers d'une brasserie voisine respiraient le même air, mais ils recevaient de la bière et ne buvaient pas l'eau de cette pompe. Aucun cas de choléra n'a été signalé parmi eux. L'eau explique mieux cette différence que l'air.",
        "Le même raisonnement sert ailleurs. Les ventes de glaces et les coups de soleil augmentent ensemble. La glace ne brûle pas la peau, car le beau temps provoque les deux.",
        { pratique: { titre: "Chercher l'autre cause", ...qcm("Les villes qui ont le plus de pompiers ont aussi le plus d'incendies. Quelle explication est la plus probable ?", ["Une grande ville a plus des deux", "Les pompiers provoquent des incendies", "Les incendies attirent les habitants"], "La taille de la ville influence les deux nombres.") } },
      ],
      retenir: "Analyser des données consiste à les résumer, à les représenter, puis à vérifier la cause supposée. Chacune de ces étapes peut mener à une conclusion fausse, même avec des calculs exacts.\n\nLa **moyenne** se déplace beaucoup à cause d'une seule valeur très haute. La **médiane**, la valeur du milieu, décrit souvent mieux un cas ordinaire. Il faut aussi savoir qui a été compté et lire l'échelle d'un graphique avant ses barres.\n\nUne **corrélation** montre que deux choses varient ensemble, sans prouver que l'une cause l'autre. Les ventes de glaces et les coups de soleil augmentent en même temps à cause du beau temps. Avant de conclure, il faut chercher et écarter les autres explications.",
      quiz: [
        qcm("Cinq loyers valent 500, 520, 540, 560 et 3 000 €. Quel nombre décrit le mieux un loyer ordinaire ?", ["540 €", "1 024 €", "1 750 €"], "540 € est la médiane. La moyenne, 1 024 €, est tirée vers le haut par le dernier loyer."),
        qcm("Un graphique montre une barre deux fois plus longue que l'autre. Que faut-il vérifier avant de conclure ?", ["Si l'échelle part de zéro", "Si les couleurs sont différentes", "Si les barres sont assez larges"], "Une échelle coupée peut transformer un petit écart en grande différence."),
        qcm("Les élèves qui ont beaucoup de livres chez eux ont de meilleures notes. Que montre cette information seule ?", ["Un lien, dont la cause reste à étudier", "Que les livres font monter les notes", "Que les bonnes notes font acheter des livres"], "Le temps ou les moyens de la famille peuvent influencer les deux."),
        qcm("Une enquête sur le sport interroge les clients d'une salle de sport. Pourquoi son résultat est-il trompeur ?", ["Ces clients font déjà du sport", "Il faut interroger au moins un million de personnes", "Le sport ne peut pas se mesurer"], "C'est un biais de sélection. Le groupe interrogé ne représente pas toute la population."),
        qcm("Snow s'intéresse aux ouvriers qui ne tombent pas malades. Pourquoi cette exception est-elle utile ?", ["Elle permet de comparer deux explications", "Elle fait baisser la moyenne des décès", "Elle montre que la maladie disparaît"], "Ces ouvriers respirent le même air, mais ne boivent pas la même eau. L'hypothèse de l'air explique mal leur bonne santé."),
        qcm("Dix personnes ont un revenu proche de 2 000 €. Un milliardaire rejoint le groupe. Quel nombre change le moins ?", ["La médiane", "La moyenne", "Le total"], "La valeur du milieu reste proche de 2 000 €. Le total et la moyenne augmentent énormément."),
      ],
      rappels: [
        qcm("Quand il y a plus de parapluies dans la rue, il y a aussi plus d'accidents. Quelle explication est la plus probable ?", ["La pluie favorise les deux", "Les parapluies gênent les conducteurs", "Les accidents font sortir les parapluies"], "Deux choses peuvent varier ensemble à cause d'une troisième. Une corrélation ne prouve pas une cause."),
        qcm("Un site affiche une note moyenne calculée sur les avis de ses clients les plus fidèles. Quel est le défaut ?", ["Ce groupe ne représente pas tous les clients", "La moyenne ne s'applique pas aux notes", "Les clients fidèles notent moins vite"], "Des clients fidèles sont souvent plus satisfaits que les autres. C'est un biais de sélection."),
      ],
      sources: [["L'épidémie de Broad Street et la brasserie (en anglais)", "https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak"], ["Médiane", "https://fr.wikipedia.org/wiki/M%C3%A9diane_(statistiques)"]],
    },
  ],
});
