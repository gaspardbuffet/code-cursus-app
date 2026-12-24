// Un message en quatre paquets : reçu dans le désordre, puis réparé.
const quatrePaquets = () => { const m = ["", "BONN", "ES V", "ACAN", "CES"], rang = (y, titre, l, vif) => [mot(2, y, titre, "nom debut-ligne"), l.map((n, i) => boite(2 + i * 90, y + 10, 84, 50, [m[Math.abs(n)], n < 0 ? "perdu" : `n° ${n}`], { classe: n < 0 ? "eteint" : n === vif ? "vif" : "" }))];
  return dessin(166, "À l'arrivée : paquets 2, 1 et 4, le 3 est perdu. Une fois le 3 renvoyé : 1, 2, 3, 4.",
    rang(14, "À l'arrivée", [2, 1, 4, -3]), rang(104, "Après réparation", [1, 2, 3, 4], 3)); };

// Londres est coupé, le message passe par Madrid.
const routeCoupee = () => { const v = (x, y, n, c = "numero", dy = 26) => `<circle class="${c}" cx="${x}" cy="${y}" r="9"/>${mot(x, y + dy, n, "nom")}`;
  return dessin(184, "De New York à Paris, la liaison par Londres est coupée. Les paquets passent par Madrid.",
    trace("M44 90L180 36L306 82", "tirets"), croix(112, 63), trace("M44 90L180 142L306 82", "r"), v(40, 90, "New York", "fond-encre"), v(180, 36, "Londres", "numero", -16), v(180, 142, "Madrid", "fond-vif"), v(310, 82, "Paris", "fond-encre")); };

// Les trois morceaux d'une adresse web.
const morceauxAdresse = () => dessin(112, "https : une connexion chiffrée. exemple.fr : le nom du site. /menu : la page demandée.",
  [["https://", 2, 104, "Connexion", "chiffrée"], ["exemple.fr", 110, 132, "Nom", "du site"], ["/menu", 246, 112, "Page", "demandée"]].map(([t, x, l, a, b]) => [boite(x, 4, l, 42, ""), mot(x + l / 2, 31, t, "mono fort"), trace(`M${x + l / 2} 48V62`), mot(x + l / 2, 80, a), mot(x + l / 2, 98, b)]));

// Le navigateur interroge le DNS, puis le serveur.
const echangeWeb = () => dessin(166, "Le navigateur interroge le DNS, qui répond. Il demande ensuite la page au serveur, qui l'envoie.",
  boite(2, 4, 104, 158, "Navigateur"), boite(254, 4, 104, 66, "DNS"), boite(254, 96, 104, 66, "Serveur"),
  [[24, 1, 0], [52, 2, 1], [116, 3, 0], [144, 4, 1]].map(([y, n, retour]) => [retour ? fleche(250, y, 110, y, "r") : fleche(110, y, 250, y), numero(180, y, n)]));

// La même page sur un téléphone et sur un ordinateur.
const deuxEcrans = () => dessin(182, "Sur téléphone, trois cartes empilées. Sur ordinateur, les trois mêmes cartes côte à côte.",
  trace("M20 4h84v150h-84Z", "d"), [0, 1, 2].map((i) => boite(28, 14 + i * 46, 68, 38, i + 1, { classe: "plein" })), mot(62, 176, "Téléphone"),
  trace("M144 34h204v106h-204ZM132 154h228M144 140l-12 14M348 140l12 14", "d"), [0, 1, 2].map((i) => boite(154 + i * 63, 58, 57, 58, i + 1, { classe: "plein" })), mot(246, 176, "Ordinateur"));

// La page en mémoire, sous forme d'arbre, avec la branche ajoutée.
const arbreDeLaPage = () => dessin(150, "La liste ul porte deux branches li, Farine et Œufs. Une troisième, Citrons, vient d'être ajoutée.",
  boite(130, 4, 100, 42, ["ul", "la liste"]), trace("M180 48V74M60 98V74H180M180 74V98"), trace("M180 74H300V98", "r"),
  ["Farine", "Œufs", "Citrons"].map((n, i) => boite(8 + i * 120, 98, 104, 46, ["li", n], { classe: i === 2 ? "vif" : "" })));

// L'aller et le retour d'une demande de météo.
const allerRetour = () => dessin(84, "Le téléphone envoie une demande au serveur, qui lui répond.",
  boite(2, 4, 110, 76, "Téléphone"), boite(248, 4, 110, 76, "Serveur"), fleche(116, 26, 244, 26), numero(180, 26, 1), fleche(244, 58, 116, 58, "r"), numero(180, 58, 2));

// Un prix trafiqué, accepté ou vérifié.
const venteDuVelo = (verifie) => dessin(verifie ? 118 : 58, verifie ? "Le prix envoyé est ignoré. Le total vient de la base de données : 400 euros." : "Le prix envoyé, 1 euro, devient le total.",
  boite(2, 4, 150, 50, ["Prix envoyé", "1 €"], { classe: verifie ? "eteint" : "" }), verifie ? boite(2, 64, 150, 50, ["Prix de la base", "400 €"]) : "",
  fleche(156, verifie ? 89 : 29, 224, verifie ? 89 : 29, "r"), boite(228, verifie ? 64 : 4, 130, 50, ["Total", verifie ? "400 €" : "1 €"], { classe: "vif" }));

partie({
  titre: "Les réseaux et le web",
  intro: "Ce qui se passe entre le moment où un doigt touche un lien et celui où la page s'affiche.",
  sujets: [
    {
      id: "internet", titre: "Internet",
      accroche: "Le 29 octobre 1969, à l'université UCLA, en Californie, une équipe tente de se connecter à un ordinateur situé à plus de 500 kilomètres. Elle doit taper le mot « LOGIN ». La machine distante plante après deux lettres. Le premier message du réseau ARPANET, l'ancêtre d'Internet, est donc « LO ».\n\nCette liaison réunissait deux ordinateurs. Internet relie aujourd'hui des milliards d'appareils, et une photo envoyée de Paris à Tokyo passe par de nombreuses machines avant d'arriver. En chemin, un câble peut être coupé et des morceaux peuvent se perdre. La photo s'affiche pourtant en entier, en quelques secondes.",
      question: "Comment un message traverse-t-il le monde sans se perdre ?",
      recit: [
        { titre: "Un réseau fait de milliers de réseaux" },
        "Entre deux ordinateurs éloignés, il n'existe presque jamais de fil direct. **Internet** relie des dizaines de milliers de réseaux entre eux, et un message y passe de machine en machine. Il résiste aux pannes grâce à deux idées : il est découpé en morceaux, et chaque machine choisit elle-même l'étape suivante.",
        { titre: "Le message est découpé en paquets" },
        "Envoyé d'un bloc, un long message occuperait la ligne, et la moindre coupure obligerait à tout recommencer. Il est donc découpé en petits morceaux, les **paquets**, qui voyagent séparément. Chacun porte un numéro, pour que l'ordinateur d'arrivée puisse reconstituer l'ensemble.",
        { exemple: { moule: "figure", titre: "« BONNES VACANCES » en quatre paquets", vue: quatrePaquets() } },
        "Les paquets sont arrivés mélangés et le numéro 3 manque. Les règles qui permettent de réparer s'appellent **TCP**. L'ordinateur d'arrivée confirme ce qu'il reçoit. Sans confirmation, l'expéditeur renvoie le paquet absent, et lui seul.",
        { pratique: { titre: "Un appel vidéo", ...qcm("Pendant un appel vidéo, un paquet d'image se perd. Pourquoi vaut-il souvent mieux ne pas le redemander ?", ["Il arriverait trop tard pour être utile", "Les images en direct n'utilisent pas de paquets", "Les paquets d'image ne sont jamais perdus"], "En direct, une image d'il y a une seconde ne sert plus. Ces applications préfèrent souvent UDP, un protocole plus simple qui ne redemande rien.") } },
        { titre: "Les routeurs choisissent le chemin" },
        "Chaque paquet porte aussi une destination : l'**adresse IP** de la machine à atteindre, une suite de nombres comme `203.0.113.7`. Sur le trajet, des machines appelées **routeurs** lisent cette adresse et transmettent le paquet au voisin le mieux placé. Aucun routeur ne prévoit l'itinéraire complet.",
        "Cette organisation supporte bien les pannes. Quand une liaison est coupée, les routeurs proches s'en aperçoivent et choisissent un autre voisin.",
        { exemple: { moule: "figure", titre: "De New York à Paris, sans passer par Londres", vue: routeCoupee() } },
        "Les paquets passent par Madrid et arrivent un peu plus tard. L'expéditeur n'a rien à faire : personne ne lui signale même que la route a changé.",
        { pratique: { titre: "Le rôle du routeur", ...qcm("Que lit un routeur pour savoir où envoyer un paquet ?", ["L'adresse IP de destination", "Les premiers mots du message", "Le nom de l'expéditeur"], "La destination lui suffit pour choisir l'étape suivante. Il n'a pas besoin de lire le contenu.") } },
      ],
      retenir: "Sur Internet, un message est découpé en petits morceaux numérotés, les **paquets**, qui voyagent séparément.\n\nChaque paquet porte l'**adresse IP** de l'ordinateur à atteindre, une suite de nombres. Des machines appelées **routeurs** lisent cette adresse et se transmettent le paquet, l'une après l'autre, jusqu'à destination. Si un câble est coupé, elles le font passer par un autre chemin.\n\nÀ l'arrivée, les numéros permettent de remettre les paquets dans l'ordre et de repérer ceux qui manquent. L'expéditeur les envoie alors une seconde fois.",
      quiz: [
        qcm("Pourquoi découper un message en paquets ?", ["Un morceau perdu peut être renvoyé seul", "Le message devient secret", "Chaque paquet voyage plus vite que la lumière"], "Le découpage permet aussi à plusieurs messages de partager les mêmes câbles."),
        qcm("Que fait TCP quand un paquet manque ?", ["Il le fait renvoyer", "Il invente son contenu", "Il annule tout le message"], "Le numéro absent révèle le paquet à redemander."),
        qcm("À quoi sert une adresse IP ?", ["Indiquer la destination des paquets", "Donner un mot de passe au réseau", "Mesurer la vitesse de connexion"], "Elle joue le rôle de l'adresse sur une enveloppe."),
        qcm("Un câble sous-marin est coupé. Que se passe-t-il le plus souvent ?", ["Le trafic prend d'autres routes", "Internet s'arrête dans le monde entier", "Les messages attendent la réparation"], "S'il existe un autre chemin, les routeurs l'utilisent, parfois plus lentement."),
        qcm("Les paquets d'une photo arrivent dans le désordre. Que se passe-t-il ?", ["L'ordinateur les remet dans l'ordre", "La photo s'affiche mélangée", "La photo est renvoyée en entier"], "Chaque paquet porte un numéro, qui indique sa place."),
        qcm("Deux paquets d'un même message peuvent-ils suivre des chemins différents ?", ["Oui, chaque routeur choisit l'étape suivante", "Non, le trajet est fixé au départ", "Non, le second serait perdu"], "Le trajet complet n'est décidé nulle part. Il peut changer d'un paquet à l'autre."),
      ],
      sources: [["Le premier message d'ARPANET", "https://fr.wikipedia.org/wiki/ARPANET"], ["Transmission Control Protocol", "https://fr.wikipedia.org/wiki/Transmission_Control_Protocol"]],
    },
    {
      id: "web", titre: "Le web",
      accroche: "En 1989, des milliers de chercheurs travaillent avec le CERN, près de Genève. Leurs documents sont dispersés sur des ordinateurs différents, et il est difficile de s'y retrouver. Tim Berners-Lee propose de les relier entre eux par des liens. Son responsable note sur la première page du projet : « Vague but exciting », vague mais passionnant.\n\nCe projet est devenu le web. Aujourd'hui, il suffit de taper une adresse ou de toucher un lien pour qu'une page s'affiche, même si elle se trouve sur un ordinateur à l'autre bout du monde. L'attente dure environ une seconde, et rien ne montre le travail accompli pendant ce temps.",
      question: "Que se passe-t-il entre une adresse tapée et une page affichée ?",
      recit: [
        { titre: "Trois étapes avant l'affichage" },
        "Le **web** est un ensemble de pages reliées par des liens. Il utilise Internet pour les transporter, comme le font aussi les e-mails et les appels vidéo. Afficher une page demande trois choses : lire son adresse, trouver la machine qui la possède, puis la lui demander.",
        { titre: "L'adresse dit où aller et quoi demander" },
        "L'adresse d'une page s'appelle une **URL**. Celle du menu d'un restaurant, `https://exemple.fr/menu`, se compose de trois parties.",
        { exemple: { moule: "figure", titre: "Une adresse en trois parties", vue: morceauxAdresse() } },
        "La première partie dit comment communiquer, la deuxième avec qui, et la troisième quoi demander. Le « s » de `https` signifie que l'échange est chiffré : personne ne peut le lire en chemin. C'est tout ce que promet le cadenas du navigateur. Un site malhonnête peut l'afficher aussi.",
        { titre: "Le DNS trouve la machine, le serveur envoie la page" },
        "Le nom `exemple.fr` est commode pour un humain, mais les routeurs d'Internet ne connaissent que les adresses IP. Le navigateur consulte donc le **DNS**, l'annuaire qui associe chaque nom à une adresse. Il peut ensuite s'adresser à la bonne machine, le **serveur**. Celui qui demande, ici le navigateur, s'appelle le **client**.",
        {
          exemple: {
            moule: "figure", titre: "Quatre messages avant l'affichage", vue: echangeWeb(),
            etapes: [
              "Le navigateur demande au DNS l'adresse de `exemple.fr`.",
              "Le DNS la lui donne.",
              "Le navigateur envoie sa **requête** au serveur. `GET` veut dire « obtenir ».",
              "Le serveur renvoie la page, précédée d'un code. `200` signifie que tout va bien.",
            ],
          },
        },
        "Il ne reste au navigateur qu'à dessiner la page. L'ensemble prend souvent moins d'une seconde.",
        { pratique: { titre: "L'annuaire en panne", ...qcm("Le DNS ne répond plus, mais le reste d'Internet fonctionne. Que se passe-t-il ?", ["Les sites semblent injoignables par leur nom", "Tous les sites sont effacés", "Les pages s'affichent sans images ni couleurs"], "Les serveurs fonctionnent, mais leurs noms ne mènent plus à leurs adresses.") } },
        { titre: "Le code de réponse signale les problèmes" },
        "Le code de la réponse sert surtout quand quelque chose échoue. Son premier chiffre indique déjà de quel côté chercher : 4 pour un problème dans la demande, 5 pour un problème sur le serveur.",
        { exemple: { moule: "table", titre: "Trois réponses du restaurant", tete: ["Demande", "Code", "Explication"], lignes: [["`/menu`", "**200**", "La page existe et arrive."], ["`/mneu`", "**404**", "Aucune page ne porte ce nom. L'adresse est mal tapée."], ["`/reserver`", "**500**", "La page existe, mais son programme a échoué."]] } },
        "Une erreur 404 prouve donc que le serveur fonctionne : il a reçu la demande et y a répondu. Une erreur 500 se règle chez lui, et recommencer plus tard est souvent la seule chose à faire.",
        { pratique: { titre: "Qui doit agir ?", ...qcm("Un lien partagé par un ami affiche une erreur 404. Quelle première vérification est la plus utile ?", ["Relire l'adresse", "Redémarrer le serveur du site", "Changer de téléphone"], "Le serveur a bien répondu. Il ne trouve simplement pas la page demandée.") } },
      ],
      retenir: "Le **web** est un ensemble de pages reliées par des liens. Internet est le réseau qui les transporte.\n\nQuand une adresse comme `https://exemple.fr/menu` est tapée, le navigateur consulte d'abord le **DNS**, un annuaire qui lui indique où se trouve la machine du site. Il demande ensuite la page à cette machine, le **serveur**, qui la lui envoie. Il ne reste au navigateur qu'à l'afficher.\n\nLa réponse du serveur contient un code : 200 si tout va bien, 404 si la page est introuvable, 500 si le serveur a un problème. Le cadenas affiché près de l'adresse garantit que l'échange est chiffré, donc illisible en chemin. Il ne garantit pas que le site est honnête.",
      quiz: [
        qcm("Quel est le rôle du DNS ?", ["Traduire un nom en adresse IP", "Dessiner la page", "Chiffrer les mots de passe"], "C'est l'annuaire d'Internet."),
        qcm("Quelle est la différence entre Internet et le web ?", ["Le web est un service qui utilise Internet", "Ce sont deux noms du même réseau mondial", "Internet est une page du web"], "Internet transporte aussi les e-mails, les appels et les jeux en ligne."),
        qcm("Que signifie un code 500 ?", ["Le serveur a rencontré un problème", "La page demandée n'existe pas", "Tout s'est bien passé"], "La demande est arrivée, mais le serveur n'a pas réussi à la traiter."),
        qcm("Que garantit le cadenas de https ?", ["La connexion avec le site est chiffrée", "Le contenu du site a été vérifié", "Le site est honnête"], "Un site frauduleux peut aussi avoir un cadenas. Il protège le trajet, sans juger la destination."),
        qcm("Dans `https://exemple.fr/contact`, que désigne `/contact` ?", ["La page demandée", "Le nom du site", "Le type de connexion"], "`exemple.fr` est le nom du site, et `https` indique une connexion chiffrée."),
        qcm("Une page s'affiche sur un téléphone. Lequel joue le rôle du client ?", ["Le navigateur", "Le serveur du site", "Le DNS"], "Le client est celui qui demande. Le serveur est celui qui répond."),
      ],
      sources: [["Naissance du web, par le CERN", "https://home.cern/fr/science/computing/birth-web"], ["Codes de réponse HTTP, par MDN", "https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status"]],
    },
    {
      id: "html-css", titre: "HTML et CSS",
      accroche: "Le tout premier site web a été créé au CERN au début des années 1990, et il est toujours consultable. Il présente le projet du web en quelques lignes de texte noir sur un fond blanc, avec des liens vers d'autres pages.\n\nIl s'affiche sans difficulté sur un téléphone, un appareil que personne n'imaginait à l'époque. Beaucoup de sites plus récents, dessinés pour un grand écran, y sont au contraire difficiles à lire. Tout dépend de la façon dont la page a été écrite : elle peut décrire son contenu, ou fixer la place de chaque élément sur un écran précis.",
      question: "Comment décrire une page pour qu'elle s'affiche partout ?",
      recit: [
        { titre: "Le contenu d'un côté, l'apparence de l'autre" },
        "Cette page a bien vieilli parce qu'elle ne dit rien de l'écran. Elle indique seulement le rôle de chaque morceau : ceci est un titre, ceci est un paragraphe, ceci est un lien. Le navigateur décide comment les montrer. Le contenu et l'apparence s'écrivent encore aujourd'hui dans deux langages séparés, HTML et CSS.",
        { titre: "HTML donne un rôle à chaque morceau" },
        "**HTML** entoure chaque morceau de **balises** qui annoncent son rôle. La plupart s'ouvrent, puis se ferment avec une barre oblique. Voici une recette telle qu'elle est écrite, puis telle que le navigateur l'affiche.",
        {
          exemple: {
            moule: "page", titre: "Une recette en HTML",
            code: "<h1>Tarte aux fraises</h1>\n<p>Prête en 40 minutes.</p>\n<ul>\n  <li>Fraises</li>\n  <li>Pâte sablée</li>\n</ul>\n<a href=\"/\">Accueil</a>",
            html: `<div style="font-size:1.7rem;font-weight:700">Tarte aux fraises</div><p>Prête en 40 minutes.</p><ul style="list-style:disc;padding-left:1.4rem"><li>Fraises</li><li>Pâte sablée</li></ul><p style="color:#0000ee;text-decoration:underline">Accueil</p>`,
          },
        },
        "`h1` marque le titre principal, `p` un paragraphe et `a` un lien. `ul` ouvre une liste, et `li` en désigne chaque élément. Ces rôles aident aussi les personnes qui ne voient pas l'écran : un lecteur vocal s'en sert pour annoncer les titres et les liens.",
        { pratique: { titre: "La bonne balise", ...qcm("Une recette énumère ses ustensiles. Quelle balise convient à chacun d'eux ?", ["`<li>`", "`<h1>`", "`<a>`"], "Chaque ustensile est un élément de liste. `<h1>` en ferait un titre et `<a>` un lien.") } },
        { titre: "CSS donne une apparence à ces morceaux" },
        "La recette est lisible, mais sans mise en forme. **CSS** s'en charge avec des **règles**. Chacune commence par un **sélecteur**, qui désigne les éléments à modifier. Elle fixe ensuite des propriétés : une couleur, une taille, un espace.",
        {
          exemple: {
            moule: "curseurs", titre: "La carte de la recette",
            etat: { r: 16, p: 20 },
            reglages: [{ nom: "Arrondi", cle: "r", min: 0, max: 40, format: (v) => v + " px" }, { nom: "Marge intérieure", cle: "p", min: 0, max: 40, format: (v) => v + " px" }],
            vue: ({ r, p }) => codeVue(`.carte {\n  background: pink;\n  border-radius: ${r}px;\n  padding: ${p}px;\n}`) + `<div class="page" style="margin-top:.9rem"><div style="display:inline-block;background:pink;border-radius:${r}px;padding:${p}px">Tarte aux fraises</div></div>`,
          },
        },
        "Ici, le sélecteur `.carte` vise tous les éléments qui portent le nom « carte » dans le HTML. Si le site contient trois cents recettes, cette seule règle les habille toutes. Et si le fichier CSS ne se charge pas, le HTML reste lisible, comme le tout premier site.",
        { pratique: { titre: "Lire une règle", ...qcm("Que fait cette règle ?", ["Elle met tous les paragraphes en bleu", "Elle met un seul paragraphe en bleu", "Elle ajoute un paragraphe bleu"], "Le sélecteur `p` vise chaque paragraphe existant. CSS ne crée pas de contenu ici.", "p {\n  color: blue;\n}") } },
        { titre: "La mise en page s'adapte à l'écran" },
        "Une mise en page soignée pose un problème que le premier site n'avait pas. Trois colonnes de recettes sont agréables sur un ordinateur et illisibles sur un téléphone. Une page dont la disposition s'adapte à la place disponible est dite **responsive**. En CSS, une **media query** réserve certaines règles à certains écrans.",
        { exemple: { moule: "figure", titre: "Trois recettes, deux écrans", vue: codeVue("@media (min-width: 600px) {\n  .recettes {\n    grid-template-columns:\n      1fr 1fr 1fr;\n  }\n}") + deuxEcrans() } },
        "Sur le téléphone, large de 360 pixels, la règle est ignorée et les recettes s'empilent. À partir de 600 pixels, elle s'applique et crée trois colonnes de même largeur. Le HTML est le même dans les deux cas.",
        { pratique: { titre: "Trop étroit", ...qcm("Sur téléphone, un site affiche trois colonnes illisibles. Quelle correction est la plus adaptée ?", ["Passer à une colonne sur petit écran", "Supprimer deux colonnes de contenu", "Demander d'agrandir la page avec les doigts"], "Le contenu reste complet, empilé dans l'ordre de lecture.") } },
      ],
      retenir: "Une page web s'écrit avec deux langages séparés. **HTML** donne un rôle à chaque morceau : ceci est un titre, ceci est un paragraphe, ceci est un lien. **CSS** décrit leur apparence : les couleurs, les tailles, les espaces.\n\nCette séparation permet d'afficher la même page partout. Des règles CSS peuvent s'appliquer seulement à certains écrans, par exemple trois colonnes sur un ordinateur et une seule sur un téléphone. Le contenu, lui, ne change pas.\n\nLes rôles donnés par HTML sont utiles même sans apparence. La page reste lisible si le CSS ne se charge pas, et un logiciel peut la lire à voix haute aux personnes qui ne voient pas l'écran.",
      quiz: [
        qcm("Quel langage indique qu'un texte est un titre ?", ["HTML", "CSS", "DNS"], "CSS peut l'agrandir, mais c'est HTML qui dit que c'est un titre."),
        qcm("Dans `h2 { color: red; }`, que désigne `h2` ?", ["Les éléments à modifier", "La couleur choisie", "Le nom du fichier CSS"], "C'est le sélecteur."),
        qcm("Que se passe-t-il si le fichier CSS ne se charge pas ?", ["Le contenu s'affiche, sans mise en forme", "La page reste blanche jusqu'à son retour", "Le site est supprimé"], "HTML suffit pour lire. Le navigateur applique alors son style par défaut."),
        qcm("À quoi sert une media query ?", ["Appliquer une règle selon l'écran", "Ajouter une vidéo à la page", "Poser une question au visiteur"], "Elle peut aussi tenir compte du thème sombre ou d'une préférence pour moins d'animations."),
        qcm("Les titres d'un site de 200 pages doivent devenir verts. Que faut-il modifier ?", ["Une règle CSS", "Les 200 pages HTML", "Le nom de domaine"], "Une seule règle s'applique à tous les titres du site."),
        qcm("Qu'est-ce qui aide un lecteur vocal à annoncer les titres d'une page ?", ["Les balises HTML", "La taille des lettres", "La couleur du fond"], "La balise `<h1>` dit que le texte est un titre. Sa taille ne concerne que l'écran."),
      ],
      sources: [["Le premier site web", "http://info.cern.ch/hypertext/WWW/TheProject.html"], ["HTML, par MDN", "https://developer.mozilla.org/fr/docs/Web/HTML"], ["CSS, par MDN", "https://developer.mozilla.org/fr/docs/Web/CSS"]],
    },
    {
      id: "javascript", titre: "JavaScript",
      accroche: "Au début du web, une page ressemble à une feuille de papier. Elle s'affiche, elle se lit, et il faut en charger une autre pour que quelque chose change. En mai 1995, Brendan Eich crée en une dizaine de jours la première version d'un langage capable de faire réagir une page : JavaScript.\n\nTrente ans plus tard, presque tous les sites l'utilisent, y compris celui-ci. Un menu s'ouvre, un article rejoint le panier, un message apparaît, et le reste de la page ne bouge pas. Le navigateur n'a pourtant pas chargé de nouvelle page.",
      question: "Comment une page réagit-elle à ce que fait une personne ?",
      recit: [
        { titre: "Un programme travaille à l'intérieur de la page" },
        "HTML et CSS décrivent une page immobile. Pour qu'un bouton ajoute un article à une liste, il faut un programme qui attende le clic, puis modifie la page. **JavaScript** fait ces deux choses, et tous les navigateurs savent l'exécuter. Malgré son nom, c'est un autre langage que Java.",
        { titre: "Un événement lance une fonction" },
        "Un clic, une touche enfoncée, la fin d'un chargement : le navigateur signale chacun de ces faits par un **événement**. `addEventListener` demande à une fonction d'attendre un événement précis.",
        {
          exemple: {
            moule: "page", titre: "Une liste de courses",
            code: 'bouton.addEventListener(\n  "click",\n  ajouterCitrons\n);',
            html: `<ul style="list-style:disc;padding-left:1.4rem"><li>Farine</li><li>Œufs</li></ul><button type="button">Ajouter des citrons</button>`,
            reagir: (page) => page.querySelector("button").addEventListener("click", () => { const li = document.createElement("li"); li.textContent = "Citrons"; page.querySelector("ul").append(li); }),
          },
        },
        "Ce bouton fonctionne vraiment. Tant que personne n'y touche, la fonction `ajouterCitrons` est prête, mais ne s'exécute pas. À chaque clic, le navigateur l'appelle une fois.",
        { pratique: { titre: "Le bon moment", ...qcm("Un champ doit signaler une adresse e-mail invalide quand la personne a fini de la taper. Quel événement faut-il écouter ?", ["La sortie du champ", "Le chargement de la page", "La fermeture du navigateur"], "En JavaScript, cet événement s'appelle `blur`. Au chargement, le champ est encore vide.") } },
        { titre: "La fonction modifie la page en mémoire" },
        "Que fait `ajouterCitrons` ? Elle ne touche pas au fichier HTML. En ouvrant la page, le navigateur en a construit une version en mémoire, sous forme d'arbre : le **DOM**. JavaScript peut y trouver un élément, le changer, le retirer ou en ajouter un.",
        {
          exemple: {
            moule: "figure", titre: "Une branche de plus",
            vue: codeVue('function ajouterCitrons() {\n  const li = document\n    .createElement("li");    ①\n  li.textContent = "Citrons"; ②\n  liste.append(li);          ③\n}') + arbreDeLaPage(),
            etapes: [
              "**Créer** un élément `li`. Il est vide et n'est encore nulle part dans la page.",
              "**Écrire** « Citrons » à l'intérieur.",
              "**L'accrocher** à la fin de la liste. Le navigateur l'affiche aussitôt.",
            ],
          },
        },
        "Une seule branche a changé, et la page n'a pas été rechargée. Au prochain chargement, les citrons auront disparu : le navigateur repartira du fichier HTML, qui n'a pas bougé. Pour les conserver, il faudrait les envoyer à un serveur.",
        { pratique: { titre: "Masquer une bannière", q: "Un clic sur un bouton doit masquer une bannière. Dans quel ordre le code procède-t-il ?", ordre: ["Il trouve le bouton et la bannière dans la page", "Il attend un clic sur le bouton", "Il masque la bannière"], pourquoi: "Le code prépare d'abord ce dont il a besoin, puis réagit au moment de l'événement." } },
      ],
      retenir: "Une page écrite avec HTML et CSS est immobile. **JavaScript** est le langage qui la fait réagir.\n\nIl attend un **événement**, comme un clic ou une touche enfoncée. Quand cet événement se produit, il lance la fonction prévue, c'est-à-dire un morceau de code écrit à l'avance. Cette fonction peut modifier la page, par exemple ajouter un article à une liste.\n\nLa modification se fait dans la version de la page que le navigateur garde en mémoire, appelée **DOM**. Elle s'affiche aussitôt. Elle disparaît quand la page est rechargée, car le fichier d'origine n'a pas été modifié.",
      quiz: [
        qcm("Qu'est-ce qu'un événement ?", ["Un signal que quelque chose s'est produit", "Une erreur que le navigateur doit corriger", "Une date dans le calendrier"], "Clic, défilement, touche du clavier : la page en reçoit en permanence."),
        qcm("Qu'est-ce que le DOM ?", ["La page en mémoire, modifiable par le code", "Le nom du site", "Le serveur qui envoie les fichiers du site"], "Le fichier HTML d'origine, lui, ne change pas."),
        qcm("JavaScript et Java, est-ce la même chose ?", ["Non, deux langages différents", "Oui, JavaScript est l'abréviation", "Oui, sauf sur téléphone"], "Le nom a surtout profité de la popularité de Java en 1995."),
        qcm("Pourquoi ce bouton ne réagit-il pas ?", ["Aucune fonction n'est associée au clic", "Un bouton ne peut pas avoir de couleur", "La page a trop de mémoire"], "Le code change la couleur au chargement. Rien n'est prévu pour le clic.", 'const b = document.querySelector("button");\nb.style.background = "gold";'),
        qcm("JavaScript ajoute un article à une liste, puis la page est rechargée. Que devient l'article ?", ["Il disparaît", "Il reste affiché", "Il apparaît deux fois"], "Seule la page en mémoire avait changé. Le navigateur repart du fichier d'origine."),
        qcm("Une fonction est associée au clic sur un bouton. Quand s'exécute-t-elle ?", ["À chaque clic sur ce bouton", "Une seule fois, au chargement", "En continu, toutes les secondes"], "Entre deux clics, elle attend."),
      ],
      sources: [["JavaScript", "https://fr.wikipedia.org/wiki/JavaScript"], ["Introduction aux événements, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/Events"]],
    },
    {
      id: "serveur", titre: "Le serveur et les API",
      accroche: "Une application météo annonce 12 °C et de la pluie à Brest. Le téléphone qui l'affiche est peut-être à Marseille, au fond d'une poche. Il n'a ni thermomètre extérieur, ni satellite, et il n'a donc rien mesuré lui-même.\n\nL'application a posé la question à une autre machine, par Internet. C'est aussi le cas pour les horaires de train, les messages ou les prix d'une boutique : la plupart des informations affichées viennent d'ailleurs. Les deux machines doivent se comprendre, alors qu'elles ont souvent été programmées par des équipes qui ne se connaissent pas.",
      question: "D'où viennent les informations qu'une application affiche ?",
      recit: [
        { titre: "Un serveur répond aux demandes" },
        "Les prévisions se trouvent sur un **serveur**, un ordinateur qui répond aux demandes d'autres machines. L'application du téléphone est son **client** : elle demande, reçoit, puis affiche. Pour se comprendre, les deux programmes ont besoin d'une façon commune d'échanger.",
        { titre: "L'API fixe les règles de l'échange" },
        "Cette façon commune s'appelle une **API**. Elle fixe les demandes que le serveur accepte et la forme de ses réponses. Sur le web, les réponses arrivent souvent en **JSON**, un texte organisé en noms et en valeurs, facile à lire pour un programme.",
        {
          exemple: {
            moule: "pas", titre: "La météo de Brest", vue: allerRetour(),
            etapes: [
              { dit: "L'application envoie sa demande, avec le nom de la ville.", vue: codeVue("GET /meteo?ville=brest") },
              { dit: "Le serveur consulte ses données et répond en JSON. Les valeurs sont inventées.", vue: codeVue('{\n  "ville": "brest",\n  "temperature": 12,\n  "ciel": "pluie"\n}') },
              { dit: "L'application choisit comment montrer la réponse.", vue: grand("🌧 12 °C") },
            ],
          },
        },
        "La réponse ne contient ni couleur ni icône. Une autre application pourrait afficher les mêmes données sous forme de courbe, ou les lire à voix haute. L'API prévoit aussi les échecs : pour une ville inconnue, elle répond par une erreur, que l'application traduit en message clair.",
        { pratique: { titre: "Lire du JSON", ...qcm("Quelle information cette réponse donne-t-elle ?", ["Le train de Lille a 10 minutes de retard", "Le train pour Lille part dans 10 minutes", "Il y a 10 trains pour Lille"], "Chaque valeur est accompagnée de son nom : ici, `retard_minutes`.", '{\n  "destination": "Lille",\n  "retard_minutes": 10\n}') } },
        { titre: "Le serveur vérifie chaque demande" },
        "Lire la météo ne présente aucun risque. Acheter un vélo à 400 € est plus délicat. La page du magasin s'exécute sur l'ordinateur de l'acheteur, qui peut modifier tout ce que son navigateur envoie. Rien ne l'empêche de demander le vélo en écrivant lui-même le prix : 1 €.",
        {
          exemple: {
            moule: "cas", titre: "Un vélo à 1 € ?",
            cas: [
              { nom: "Le serveur croit la demande", vue: venteDuVelo(false), dit: "Le vélo part pour 1 €. Le prix affiché sur la page était pourtant correct." },
              { nom: "Le serveur cherche le prix lui-même", vue: venteDuVelo(true), dit: "Il ne retient que le nom de l'article. Le prix vient de sa propre base de données." },
            ],
          },
        },
        "Le serveur vérifie de la même façon l'identité de la personne et ce qu'elle a le droit de faire. Une vérification dans la page reste utile pour signaler tout de suite une faute de frappe, mais elle peut être contournée.",
        "Pour la même raison, une clé secrète ne s'écrit jamais dans le code d'une page. Ce code est envoyé à chaque visiteur, et n'importe qui peut le lire.",
        { pratique: { titre: "Où vérifier ?", ...qcm("Seul l'auteur d'un message peut le supprimer. Où faut-il placer la vérification indispensable ?", ["Sur le serveur", "Dans la couleur du bouton", "Uniquement dans la page"], "Masquer le bouton améliore la page, mais une demande peut être envoyée sans passer par lui.") } },
      ],
      retenir: "Une application reçoit souvent ses informations d'un **serveur**, un ordinateur qui répond aux demandes d'autres machines. Une application météo, par exemple, envoie le nom d'une ville, reçoit la température, puis choisit comment l'afficher.\n\nPour se comprendre, les deux programmes suivent une **API**. Elle fixe les demandes possibles et la forme des réponses, souvent un texte organisé en noms et en valeurs, le **JSON**.\n\nLe serveur doit vérifier tout ce qu'il reçoit, car une personne peut modifier ce que son appareil envoie. Si la demande indique un vélo à 1 €, le serveur doit ignorer ce prix et utiliser celui de sa propre base de données.",
      quiz: [
        qcm("À quoi sert une API ?", ["Permettre à des programmes d'échanger", "Dessiner les boutons et les menus", "Remplacer la base de données"], "Elle fixe les demandes possibles et la forme des réponses."),
        qcm("Qu'est-ce que JSON ?", ["Un format de texte pour échanger des données", "Un langage pour créer des animations", "Un type de serveur qui stocke des données"], "Il est lisible par un humain et facile à lire pour un programme."),
        qcm("Pourquoi une clé secrète ne doit-elle pas être écrite dans le code d'une page web ?", ["N'importe quel visiteur peut lire ce code", "Le navigateur refuse les longs textes", "Le JSON l'effacerait"], "Le code d'une page est envoyé au navigateur. Un secret doit rester sur le serveur."),
        qcm("Un formulaire vérifie l'âge dans la page. Est-ce suffisant ?", ["Non, le serveur doit aussi vérifier", "Oui, la page bloque déjà l'envoi", "Oui, si le bouton est désactivé"], "La vérification dans la page est pratique et rapide, mais elle peut être contournée."),
        qcm("Deux applications différentes affichent exactement la même météo. Comment est-ce possible ?", ["Elles interrogent la même API", "Elles ont forcément le même auteur", "L'une lit l'écran de l'autre"], "Le même serveur répond aux deux. Chacune choisit ensuite comment afficher les données."),
        qcm("Une boutique reçoit une commande où le prix indiqué est 0 €. Que doit faire le serveur ?", ["Utiliser le prix de sa base de données", "Accepter, puisque le client l'a indiqué", "Effacer l'article du site"], "Un prix reçu a pu être modifié. Seul celui de la base est fiable."),
      ],
      sources: [["Interface de programmation", "https://fr.wikipedia.org/wiki/Interface_de_programmation"], ["Travailler avec JSON, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON"]],
    },
  ],
});
