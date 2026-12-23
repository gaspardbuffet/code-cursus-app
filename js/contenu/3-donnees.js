partie({
  titre: "Les données",
  intro: "Ranger l'information, la retrouver, puis en tirer quelque chose sans se tromper.",
  sujets: [
    {
      id: "bases", titre: "Les bases de données",
      accroche: "Deux clientes d'une même boutique s'appellent Léa Martin. La commande de l'une part chez l'autre.\n\nPourtant, les deux adresses étaient bien enregistrées.",
      question: "Comment garder des milliers d'informations sans les mélanger ni les perdre ?",
      boucles: [
        {
          nom: "La table et la clé",
          idee: "Dans un vestiaire, deux manteaux noirs se ressemblent. Les tickets, eux, portent tous un numéro différent.",
          notion: "Une **base de données** conserve des informations de façon organisée et durable. Dans une base relationnelle, elles sont rangées en **tables**. Une **clé primaire** identifie chaque ligne, sans doublon possible.",
          exemple: {
            moule: "comparaison", titre: "Quelle Léa Martin ?",
            consigne: "Rechercher la cliente par son nom, puis par son numéro.",
            versions: [
              { nom: "Par nom", vue: tableau(["id", "Nom", "Ville"], [["1", "Léa Martin", "Lyon"], ["2", "Hugo Petit", "Nantes"], ["3", "Léa Martin", "Lille"]], (l) => (l[1] === "Léa Martin" ? "on" : "")), dit: "Deux lignes répondent. Rien ne permet de choisir." },
              { nom: "Par id", vue: tableau(["id", "Nom", "Ville"], [["1", "Léa Martin", "Lyon"], ["2", "Hugo Petit", "Nantes"], ["3", "Léa Martin", "Lille"]], (l) => (l[0] === "3" ? "on" : "")), dit: "Une seule ligne porte le numéro 3." },
            ],
            lien: "Le nom décrit la personne, la clé l'identifie. Un déménagement ou un mariage ne change pas la clé.",
          },
          pratique: { titre: "Choisir une clé", ...qcm("Quelle colonne peut servir de clé primaire pour des livres en rayon, exemplaire par exemplaire ?", ["Un numéro attribué à chaque exemplaire", "Le titre, suivi du nom de l'auteur", "Le nom de l'auteur"], "Une bibliothèque peut posséder deux exemplaires du même titre. Chacun a besoin de son propre numéro.") },
        },
        {
          nom: "Relier les tables",
          idee: "Sur un colis, il suffit d'inscrire un numéro de client. L'adresse complète reste dans une seule fiche, facile à corriger.",
          notion: "Une **clé étrangère** est une colonne qui contient la clé d'une autre table. Elle relie les informations sans les recopier.",
          exemple: {
            moule: "interrupteurs", titre: "Suivre le fil",
            consigne: "Choisir une commande pour retrouver sa cliente ou son client.",
            etat: { c: 0 },
            reglages: [{ type: "choix", nom: "Commande", cle: "c", options: ["Théière", "Lampe", "Tapis"].map((nom, valeur) => ({ nom, valeur })) }],
            vue: ({ c }) => { const cmd = [["10", "Théière", "3"], ["11", "Lampe", "1"], ["12", "Tapis", "3"]]; return `<p class="etiquette">Commandes</p>` + tableau(["id", "Article", "client_id"], cmd, (_, i) => (i === c ? "on" : "")) + `<p class="etiquette">Clients</p>` + tableau(["id", "Nom", "Ville"], [["1", "Léa Martin", "Lyon"], ["2", "Hugo Petit", "Nantes"], ["3", "Léa Martin", "Lille"]], (l) => (l[0] === cmd[c][2] ? "on" : "")); },
            lien: "La théière part à Lille. Le numéro 3 relie les deux tables sans ambiguïté.",
          },
          pratique: { titre: "Une adresse change", ...qcm("Léa Martin, de Lille, a passé 40 commandes et déménage. Combien de lignes faut-il corriger ?", ["Une", "40", "41"], "La ville est écrite une seule fois, dans la table des clients. Les commandes ne contiennent que son numéro.") },
        },
        {
          nom: "Tout ou rien",
          idee: "Dans un échange de clés entre voisins, personne ne veut donner la sienne sans recevoir l'autre. L'échange a lieu en entier, ou pas du tout.",
          notion: "Une **transaction** regroupe plusieurs modifications. Si l'une échoue, la base annule les autres et revient à l'état de départ.",
          exemple: {
            moule: "panne", titre: "Un virement interrompu",
            consigne: "Alice envoie 50 € à Bob. Une panne survient après le retrait, juste avant le dépôt.",
            vue: tableau(["Alice", "Bob", "Total"], [["200 €", "100 €", "300 €"]]),
            actions: [
              { nom: "Panne sans transaction", vue: tableau(["Alice", "Bob", "Total"], [["150 €", "100 €", "250 €"]]), dit: "50 € ont disparu. Le retrait a été enregistré sans le dépôt." },
              { nom: "Panne avec transaction", vue: tableau(["Alice", "Bob", "Total"], [["200 €", "100 €", "300 €"]]), dit: "La base annule le retrait. Le virement n'a pas eu lieu, mais rien n'est perdu." },
            ],
            lien: "La transaction ne supprime pas la panne. Elle empêche de rester au milieu du gué.",
          },
          pratique: { titre: "Repérer le besoin", ...qcm("Quelle opération a le plus besoin d'une transaction ?", ["Réserver un siège et encaisser le paiement", "Afficher la liste des films", "Compter les visiteurs du jour par tranche d'âge"], "Les deux modifications vont ensemble. Encaisser sans réserver, ou l'inverse, laisserait une situation fausse.") },
        },
      ],
      retenir: "Chaque chose est écrite une fois, porte une clé et se relie aux autres par cette clé. Les transactions protègent les changements qui vont ensemble.",
      quiz: [
        qcm("À quoi sert une clé primaire ?", ["Identifier une ligne sans doublon", "Protéger la base par un mot de passe", "Trier les lignes par ordre alphabétique"], "Malgré son nom, elle n'ouvre rien : c'est un identifiant."),
        qcm("Dans une table de commandes, que contient `client_id` ?", ["La clé d'un client", "Le nom complet d'un client", "Le nombre de clients"], "C'est une clé étrangère : elle mène à la bonne ligne de la table des clients."),
        qcm("Pourquoi éviter de recopier l'adresse dans chaque commande ?", ["Une correction oubliée créerait des versions différentes", "Une base ne peut pas contenir d'adresses", "Les commandes à la même adresse seraient refusées"], "Certaines boutiques gardent tout de même l'adresse utilisée ce jour-là, à titre d'historique. C'est alors un choix volontaire."),
        qcm("Une étape d'une transaction échoue. Que fait la base ?", ["Elle annule toutes les étapes", "Elle garde les étapes réussies", "Elle recommence sans fin"], "C'est le principe du tout ou rien."),
      ],
      sources: [["Base de données relationnelle", "https://fr.wikipedia.org/wiki/Base_de_donn%C3%A9es_relationnelle"], ["Transaction informatique", "https://fr.wikipedia.org/wiki/Transaction_informatique"]],
    },
    {
      id: "sql", titre: "SQL",
      accroche: "Le gâteau d'anniversaire a disparu de la cuisine du bureau, entre 14 h et 15 h. Il était au chocolat.\n\nHeureusement, le bureau tient une base de données très complète.",
      question: "Comment poser une question précise à une base de données ?",
      boucles: [
        {
          nom: "Choisir et filtrer",
          idee: "Un enquêteur ne lit pas la vie de chaque suspect. Il demande : « Qui était dans la cuisine à 14 h ? », et raye les autres noms.",
          notion: "En **SQL**, une question s'appelle une **requête**. `SELECT` choisit les colonnes, `FROM` la table, et `WHERE` garde les lignes qui remplissent une condition.",
          exemple: {
            moule: "enquete", titre: "Qui a mangé le gâteau ?",
            consigne: "Ajouter les indices un par un. Chaque indice devient une condition dans la requête.",
            tete: ["Nom", "Étage", "Pause", "Allergie"],
            lignes: [["Inès", "2", "14 h", "aucune"], ["Paul", "2", "14 h", "chocolat"], ["Sami", "1", "14 h", "aucune"], ["Jade", "2", "16 h", "aucune"], ["Noé", "3", "12 h", "noix"]],
            filtres: [
              { nom: "La cuisine est au 2ᵉ étage", garde: (l) => l[1] === "2", sql: "etage = 2" },
              { nom: "Le vol a eu lieu à 14 h", garde: (l) => l[2] === "14 h", sql: "pause = '14 h'" },
              { nom: "Le gâteau était au chocolat", garde: (l) => l[3] !== "chocolat", sql: "allergie <> 'chocolat'" },
            ],
            bilan(reste, etat) {
              const c = this.filtres.filter((_, i) => etat[i]).map((f) => f.sql);
              return `\`SELECT nom FROM collegues${c.length ? " WHERE " + c.join(" AND ") : ""}\`\n${reste.length === 1 ? ` → **${reste[0][0]}** est démasquée.` : ` → ${reste.length} suspects.`}`;
            },
            lien: "La requête décrit la personne recherchée. La base se charge de parcourir les lignes.",
          },
          pratique: { titre: "Lire une requête", ...qcm("Que renvoie cette requête ?", ["Les titres des films sortis après 2000", "Tous les films, avec leur titre et leur année", "Le nombre de films depuis 2000"], "`SELECT` ne demande que le titre, et `WHERE` garde les années supérieures à 2000.", "SELECT titre\nFROM films\nWHERE annee > 2000;") },
        },
        {
          nom: "Regrouper et compter",
          idee: "Pour savoir quel parfum de glace se vend le mieux, un glacier trie ses tickets en piles, une par parfum, puis compte chaque pile.",
          notion: "`GROUP BY` rassemble les lignes qui ont la même valeur. `COUNT` compte chaque groupe, `SUM` additionne, `AVG` calcule une moyenne.",
          exemple: {
            moule: "pas", titre: "Les piles du glacier",
            consigne: "Suivre la requête, étape par étape.",
            code: ["SELECT parfum, COUNT(*)", "FROM ventes", "GROUP BY parfum;"],
            etapes: [
              { ligne: 1, vue: puces(["vanille", "fraise", "vanille", "citron", "vanille", "fraise"]), dit: "La base part de toutes les ventes." },
              { ligne: 2, vue: tableau(["Pile", "Contenu"], [["vanille", "▮ ▮ ▮"], ["fraise", "▮ ▮"], ["citron", "▮"]]), dit: "Elle forme une pile par parfum." },
              { ligne: 0, vue: tableau(["parfum", "COUNT(*)"], [["vanille", "3"], ["fraise", "2"], ["citron", "1"]]), dit: "Elle compte chaque pile et renvoie une ligne par parfum." },
            ],
            lien: "Six ventes deviennent trois lignes. Le détail disparaît, la réponse apparaît.",
          },
          pratique: { titre: "Compléter la requête", ...qcm("Il faut connaître le nombre de clients par ville. Quelle fin convient ?", ["GROUP BY ville", "WHERE ville", "ORDER BY ville"], "`ORDER BY` trierait les lignes sans les rassembler.", "SELECT ville, COUNT(*)\nFROM clients\n…") },
        },
        {
          nom: "Croiser deux tables",
          idee: "Une liste contient des numéros de places, une autre les noms des passagers. Posées côte à côte et alignées sur le même numéro, elles disent qui est assis où.",
          notion: "`JOIN` réunit les lignes de deux tables. `ON` indique la règle : souvent, une clé étrangère égale à une clé primaire.",
          exemple: {
            moule: "comparaison", titre: "Poser les tables côte à côte",
            consigne: "Comparer les données avant et après la jointure.",
            versions: [
              { nom: "Séparées", vue: tableau(["Article", "client_id"], [["Théière", "3"], ["Lampe", "1"]]) + `<p class="etiquette">Clients</p>` + tableau(["id", "Nom"], [["1", "Hugo"], ["3", "Léa"]]), dit: "Il faut faire l'aller-retour pour savoir qui a commandé quoi." },
              { nom: "Jointes", vue: codeVue("SELECT article, nom\nFROM commandes\nJOIN clients\n  ON client_id = clients.id;") + `<div style="margin-top:.8rem">${tableau(["article", "nom"], [["Théière", "Léa"], ["Lampe", "Hugo"]])}</div>`, dit: "Chaque commande retrouve son client grâce à la règle après `ON`." },
            ],
            lien: "Les informations restent rangées séparément, et se rejoignent au moment de la question.",
          },
          pratique: { titre: "La bonne règle", ...qcm("La table `livres` contient `auteur_id`. La table `auteurs` contient `id` et `nom`. Quelle règle les relie ?", ["livres.auteur_id = auteurs.id", "livres.id = auteurs.id", "livres.auteur_id = auteurs.nom"], "La clé étrangère du livre correspond à la clé primaire de l'auteur.") },
        },
      ],
      retenir: "Une requête SQL décrit la réponse attendue : quelles colonnes, de quelles tables, avec quelles conditions. La base trouve le chemin.",
      quiz: [
        qcm("Quel mot filtre les lignes ?", ["WHERE", "SELECT", "FROM"], "`SELECT` choisit les colonnes et `FROM` la table."),
        qcm("Que fait `SELECT nom FROM eleves` ?", ["Affiche le nom de chaque élève", "Affiche un seul élève", "Supprime les noms de la table"], "Sans `WHERE`, toutes les lignes sont gardées. `SELECT` ne modifie rien."),
        qcm("Une table contient 500 ventes dans 4 magasins. Combien de lignes donne un `GROUP BY magasin` ?", ["4", "500", "125"], "Une ligne par groupe, quel que soit le nombre de ventes."),
        qcm("Pourquoi utiliser `JOIN` ?", ["Pour réunir des informations de deux tables", "Pour copier définitivement une table dans une autre", "Pour ajouter une colonne à une table"], "Le résultat est temporaire. Les tables restent telles quelles."),
      ],
      sources: [["SQL", "https://fr.wikipedia.org/wiki/Structured_Query_Language"], ["Tutoriel de SQLite", "https://www.sqlite.org/lang_select.html"]],
    },
    {
      id: "analyse", titre: "L'analyse",
      accroche: "Londres, 1854. Le choléra frappe le quartier de Soho. Le médecin John Snow place les décès sur une carte.\n\nLes points se serrent autour d'une pompe à eau, dans Broad Street. Une liste de noms n'aurait rien montré de tel.",
      question: "Comment faire parler des données sans leur faire dire n'importe quoi ?",
      boucles: [
        {
          nom: "Résumer",
          idee: "Dix personnes sont assises dans un café. Un milliardaire entre. En moyenne, tout le monde vient de devenir très riche.",
          notion: "La **moyenne** partage le total à parts égales. La **médiane** est la valeur du milieu, une fois les données triées. Une valeur extrême déplace beaucoup la moyenne et très peu la médiane.",
          exemple: {
            moule: "interrupteurs", titre: "Le milliardaire au café",
            consigne: "Faire varier le salaire de la dernière personne.",
            etat: { s: 2600 },
            reglages: [{ type: "curseur", nom: "Cinquième salaire", cle: "s", min: 2600, max: 102600, pas: 1000, format: (v) => nombre(v) + " €" }],
            vue: ({ s }) => { const l = [1800, 2000, 2200, 2400, s], m = Math.round(l.reduce((a, b) => a + b) / 5); return puces(l.map((x) => nombre(x) + " €"), [4]) + tableau(["Moyenne", "Médiane"], [[nombre(m) + " €", "2 200 €"]]) + `<p class="note">${l.filter((x) => x < m).length} personnes sur 5 gagnent moins que la moyenne.</p>`; },
            lien: "Les deux nombres sont exacts. La médiane décrit mieux la situation d'une personne ordinaire.",
          },
          pratique: { titre: "Le prix des maisons", ...qcm("Une rue compte neuf maisons modestes et un château. Quel nombre décrit le mieux le prix d'une maison ordinaire ?", ["La médiane", "La moyenne", "Le prix le plus élevé"], "Le château tire la moyenne vers le haut. La médiane reste parmi les maisons modestes.") },
        },
        {
          nom: "Montrer",
          idee: "Une photo prise de très près peut faire passer un chat pour un tigre. Le cadrage change l'impression, sans changer l'animal.",
          notion: "Un **graphique** répond à une question. Son **échelle** influence la lecture : des barres qui ne partent pas de zéro exagèrent les écarts.",
          exemple: {
            moule: "comparaison", titre: "Une hausse spectaculaire ?",
            consigne: "Les mêmes ventes, 96 puis 100, dessinées avec deux échelles.",
            versions: [
              { nom: "Échelle de 95 à 100", vue: barres([["L'an dernier", 20, "96"], ["Cette année", 100, "100"]]), dit: "Les ventes semblent multipliées par cinq." },
              { nom: "Échelle de 0 à 100", vue: barres([["L'an dernier", 96, "96"], ["Cette année", 100, "100"]]), dit: "La hausse est d'environ 4 %." },
            ],
            lien: "Aucun chiffre n'est faux. Lire l'échelle avant les barres évite le piège.",
          },
          pratique: { titre: "Choisir une forme", ...qcm("Il faut montrer l'évolution de la température pendant un an. Quel graphique est le plus lisible ?", ["Une courbe", "Un camembert", "Un tableau de 365 lignes"], "Une courbe montre un changement dans le temps. Un camembert montre les parts d'un tout.") },
        },
        {
          nom: "Interpréter",
          idee: "Chaque matin, le coq chante et le soleil se lève. Personne n'en conclut que le coq fait lever le soleil.",
          notion: "Une **corrélation** signifie que deux choses varient ensemble. Une **causalité** signifie que l'une provoque l'autre. La première ne prouve pas la seconde.",
          exemple: {
            moule: "interrupteurs", titre: "Glaces et coups de soleil",
            consigne: "Faire varier la température. Les chiffres sont inventés pour l'exemple.",
            etat: { t: 14 },
            reglages: [{ type: "curseur", nom: "Température", cle: "t", min: 10, max: 36, format: (v) => v + " °C" }],
            vue: ({ t }) => barres([["Glaces vendues", (t - 8) * 3.5, String((t - 8) * 20)], ["Coups de soleil", (t - 8) * 3.2, String((t - 8) * 3)]]),
            lien: "Les deux barres montent ensemble. La glace ne brûle pas la peau : le beau temps explique les deux.",
          },
          pratique: { titre: "Chercher l'autre cause", ...qcm("Les villes qui ont le plus de pompiers ont aussi le plus d'incendies. Quelle explication est la plus probable ?", ["Les grandes villes ont plus des deux", "Les pompiers provoquent les incendies", "Les incendies attirent les habitants"], "La taille de la ville influence les deux nombres.") },
        },
      ],
      retenir: "Choisir le bon résumé, une échelle honnête, puis chercher ce qui pourrait expliquer autrement le résultat.",
      quiz: [
        qcm("Quelle est la médiane de 3, 5, 100 ?", ["5", "36", "100"], "Une fois triées, la valeur du milieu est 5. La moyenne vaut 36."),
        qcm("Que vérifier en premier sur un graphique en barres ?", ["Si l'échelle part de zéro", "Si les couleurs sont assorties", "Si le titre est en gras"], "Une échelle coupée peut transformer un petit écart en différence spectaculaire."),
        qcm("Les élèves qui ont beaucoup de livres chez eux ont de meilleures notes. Que peut-on conclure ?", ["Les deux varient ensemble, la cause reste à étudier", "Acheter plus de livres augmentera les notes des élèves", "Les bonnes notes font apparaître des livres"], "D'autres facteurs, comme le temps ou les moyens de la famille, peuvent jouer sur les deux."),
        qcm("Une enquête sur le sport interroge les clients d'une salle de sport. Quel est le problème ?", ["Le groupe interrogé ne représente pas tout le monde", "Le sport ne se mesure pas", "Il faut toujours interroger un million de personnes"], "C'est un biais de sélection : ces personnes font déjà du sport."),
      ],
      sources: [["John Snow et l'épidémie de Broad Street", "https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak"], ["Médiane", "https://fr.wikipedia.org/wiki/M%C3%A9diane_(statistiques)"]],
    },
  ],
});
