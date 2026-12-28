// Un message en quatre paquets : reçu dans le désordre, puis réparé.
const quatrePaquets = () => { const m = ["", "BONN", "ES V", "ACAN", "CES"], rang = (y, titre, l, vif) => [mot(2, y, titre, "nom debut-ligne"), l.map((n, i) => boite(2 + i * 90, y + 10, 84, 50, [m[Math.abs(n)], n < 0 ? "perdu" : `n° ${n}`], { classe: n < 0 ? "eteint" : n === vif ? "vif" : "" }))];
  return dessin(166, "À l'arrivée : paquets 2, 1 et 4, le 3 est perdu. Une fois le 3 renvoyé : 1, 2, 3, 4.",
    rang(14, "À l'arrivée", [2, 1, 4, -3]), rang(104, "Après réparation", [1, 2, 3, 4], 3)); };

// Londres est coupé, le message passe par Madrid.
const routeCoupee = () => dessin(184, "De New York à Paris, la liaison par Londres est coupée. Les paquets passent par Madrid.",
  trace("M48 92L180 26L312 92", "tirets"), croix(114, 59), fleche(94, 106, 134, 138, "r"), fleche(226, 138, 266, 106, "r"),
  boite(2, 70, 92, 42, "New York"), boite(134, 4, 92, 42, "Londres", { classe: "plein" }), boite(134, 134, 92, 42, "Madrid", { classe: "vif" }), boite(266, 70, 92, 42, "Paris"));

// Les trois morceaux d'une adresse web.
const morceauxAdresse = () => dessin(112, "https : une connexion chiffrée. exemple.fr : le nom du site. /menu : la page demandée.",
  [["https://", 2, 104, "Connexion", "chiffrée"], ["exemple.fr", 110, 132, "Nom", "du site"], ["/menu", 246, 112, "Page", "demandée"]].map(([t, x, l, a, b]) => [boite(x, 4, l, 42, ""), mot(x + l / 2, 31, t, "mono fort"), trace(`M${x + l / 2} 48V62`), mot(x + l / 2, 80, a), mot(x + l / 2, 98, b)]));

// Le navigateur interroge le DNS, puis le serveur.
const echangeWeb = () => dessin(166, "Le navigateur interroge le DNS, qui répond. Il demande ensuite la page au serveur, qui l'envoie.",
  boite(2, 4, 104, 158, "Navigateur"), boite(254, 4, 104, 66, "DNS"), boite(254, 96, 104, 66, "Serveur"),
  [[24, 1, 0], [52, 2, 1], [116, 3, 0], [144, 4, 1]].map(([y, n, retour]) => [retour ? fleche(250, y, 110, y, "r") : fleche(110, y, 250, y), numero(180, y, n)]));

// La page en mémoire, sous forme d'arbre, avec la branche ajoutée.
const arbreDeLaPage = () => dessin(150, "La liste ul porte deux branches li, Farine et Œufs. Une troisième, Citrons, vient d'être ajoutée.",
  boite(130, 4, 100, 42, ["ul", "la liste"]), trace("M180 48V74M60 98V74H180M180 74V98"), trace("M180 74H300V98", "r"),
  ["Farine", "Œufs", "Citrons"].map((n, i) => boite(8 + i * 120, 98, 104, 46, ["li", n], { classe: i === 2 ? "vif" : "" })));

// Le même écran avant et après l'arrivée d'une photo. Le doigt reste au même endroit.
const pageQuiSaute = (reserve) => {
  const ecran = (x, titre, arrivee) => { const y = reserve || arrivee ? 88 : 34; return [mot(x + 76, 14, titre, "nom"), trace(`M${x} 24h152v160h-152Z`, "d"),
    arrivee ? boite(x + 8, 34, 136, 48, "Photo", { classe: "plein" }) : reserve ? trace(`M${x + 8} 34h136v48h-136Z`, "tirets") : "",
    boite(x + 8, y, 136, 40, "Annuler", { classe: !reserve && arrivee ? "vif" : "" }), boite(x + 8, y + 46, 136, 40, "Modifier", { classe: reserve || !arrivee ? "vif" : "" })]; };
  return dessin(194, reserve ? "Avant et après l'arrivée de la photo, les boutons gardent leur place." : "Avant, « Modifier » est au milieu de l'écran. Après l'arrivée de la photo, « Annuler » a pris sa place.", ecran(4, "Avant", false), ecran(204, "Après", true)); };

// L'aller et le retour d'une demande de météo.
const allerRetour = () => dessin(84, "Le téléphone envoie une demande au serveur, qui lui répond.",
  boite(2, 4, 110, 76, "Téléphone"), boite(248, 4, 110, 76, "Serveur"), fleche(116, 26, 244, 26), numero(180, 26, 1), fleche(244, 58, 116, 58, "r"), numero(180, 58, 2));

// Un prix trafiqué, accepté ou vérifié.
const venteDuVelo = (verifie) => dessin(verifie ? 118 : 58, verifie ? "Le prix envoyé est ignoré. Le total vient de la base de données : 400 euros." : "Le prix envoyé, 1 euro, devient le total.",
  boite(2, 4, 150, 50, ["Prix envoyé", "1 €"], { classe: verifie ? "eteint" : "" }), verifie ? boite(2, 64, 150, 50, ["Prix de la base", "400 €"]) : "",
  fleche(156, verifie ? 89 : 29, 224, verifie ? 89 : 29, "r"), boite(228, verifie ? 64 : 4, 130, 50, ["Total", verifie ? "400 €" : "1 €"], { classe: "vif" }));

// Deux fiches fabriquées par le même composant.
const deuxFiches = () => dessin(70, "Deux fiches de même forme : Carnet, 4 euros, et Stylo, 2 euros.",
  boite(40, 4, 130, 62, ["Carnet", "4 €"], { classe: "plein" }), boite(190, 4, 130, 62, ["Stylo", "2 €"], { classe: "plein" }));

// La page contient l'état et le transmet à deux composants.
const arbreDeBoutique = () => dessin(146, "La page garde l'état du panier. Elle contient l'en-tête, la liste des fiches et le bouton. L'en-tête et le bouton reçoivent l'état.",
  boite(100, 4, 160, 50, ["Page", "panier : 3"], { classe: "vif" }), fleche(140, 58, 62, 94, "r"), trace("M180 54V94"), fleche(220, 58, 298, 94, "r"),
  boite(2, 96, 108, 46, "En-tête"), boite(126, 96, 108, 46, "Fiches"), boite(250, 96, 108, 46, "Bouton"));

// Le sens de l'appel, avec une bibliothèque puis avec un framework.
const quiAppelle = () => dessin(158, "Le code de l'équipe appelle la bibliothèque. Le framework appelle le code de l'équipe.",
  [["Avec une bibliothèque", "Code de l'équipe", "Bibliothèque"], ["Avec un framework", "Framework", "Code de l'équipe"]].map(([t, a, b], i) => { const y = i * 84; return [mot(2, y + 14, t, "nom debut-ligne"),
    boite(2, y + 24, 136, 46, a, { classe: i ? "" : "vif" }), fleche(142, y + 47, 218, y + 47, "r"), mot(180, y + 38, "appelle"), boite(222, y + 24, 136, 46, b, { classe: i ? "vif" : "" })]; }));

// La carte d'une séance, la même dans les deux écritures.
const carteSeance = () => `<div class="page" style="margin-top:.9rem"><div style="display:inline-block;background:#f2d5cd;color:#111;border-radius:16px;padding:20px">Séance de 20 h</div></div>`;

// Les trois contrôles d'une demande.
const troisControles = () => dessin(92, "Une demande passe le pare-feu, puis l'authentification, puis l'autorisation.",
  [["Pare-feu", "par où ?"], ["Identité", "qui ?"], ["Droits", "quoi ?"]].map((n, i) => [boite(2 + i * 126, 32, 104, 56, n, { classe: i === 2 ? "vif" : "" }), numero(54 + i * 126, 14, i + 1), i < 2 ? fleche(108 + i * 126, 60, 125 + i * 126, 60, "r") : ""]));

partie({
  titre: "Les réseaux et le web",
  intro: "Ce qui se passe entre le moment où un doigt touche un lien et celui où la page s'affiche.",
  sujets: [
    {
      id: "internet", titre: "Internet",
      cadre: "Aucun fil direct ne relie un ordinateur de New York à un ordinateur de Paris. Entre les deux se trouvent des milliers de réseaux, tenus par des entreprises différentes. Internet est l'ensemble de ces réseaux, et les règles communes qui permettent à un message de les traverser.",
      notions: [
        ["Internet", "de l'anglais « internetwork », entre réseaux", "Des réseaux du monde entier, reliés entre eux."],
        ["Paquet", "", "Un petit morceau numéroté d'un message."],
        ["Adresse IP", "« Internet Protocol »", "Le numéro de la machine à atteindre."],
        ["Routeur", "", "La machine qui transmet chaque paquet vers l'étape suivante."],
        ["TCP", "« Transmission Control Protocol »", "Les règles qui réparent les pertes et remettent de l'ordre."],
      ],
      question: "Comment un message traverse-t-il le monde sans se perdre ?",
      recit: [
        { titre: "Le message voyage en morceaux, de relais en relais" },
        "**Internet** relie des dizaines de milliers de réseaux. Il n'y a presque jamais de fil direct entre deux ordinateurs éloignés, donc un message passe de machine en machine.",
        "Deux idées l'aident à résister aux pannes. Le message est découpé en morceaux, et chaque relais choisit l'étape suivante. Un débutant imagine parfois un chemin fixé au départ, mais aucune machine ne décide de l'itinéraire complet.",
        { cas: { titre: "Une photo pendant une coupure", texte: "Une photo part de New York vers Paris. En chemin, elle traverse des machines de plusieurs pays. Un câble sous-marin vient d'être coupé, et certains morceaux de la photo se perdent.\n\nQuelques secondes plus tard, la photo s'affiche en entier. Le réseau a renvoyé les morceaux perdus et changé de route, sans rien demander à la personne." } },
        "Le réseau ARPANET, l'un des ancêtres d'Internet, a transmis son premier message en 1969, entre deux ordinateurs de Californie. Le mot prévu était « login ». Le système est tombé en panne après les deux premières lettres.",
        { titre: "Des numéros permettent de réparer le message" },
        "La photo est découpée en petits morceaux, les **paquets**. Chacun porte un numéro, qui indique sa place. Pour rendre l'exemple lisible, voici un court texte à la place de la photo.",
        { exemple: { moule: "figure", titre: "« BONNES VACANCES » en quatre paquets", vue: quatrePaquets() } },
        "Les paquets sont arrivés mélangés, et le numéro 3 manque. Les règles de réparation les plus courantes s'appellent **TCP**. L'ordinateur d'arrivée confirme ce qu'il reçoit. Si la confirmation d'un paquet n'arrive pas, l'expéditeur le renvoie.",
        "Sans découpage, une seule perte obligerait à renvoyer toute la photo. Les petits paquets permettent aussi à plusieurs messages de partager le même câble.",
        { pratique: { titre: "Un appel vidéo", ...qcm("Pendant un appel vidéo, un paquet d'image se perd. Pourquoi vaut-il souvent mieux ne pas le redemander ?", ["Il arriverait trop tard pour servir", "Les images en direct n'ont pas de paquets", "Les paquets d'image ne se perdent pas"], "En direct, une image d'il y a une seconde n'est plus utile. Beaucoup d'appels utilisent UDP, des règles plus légères qui ne renvoient rien.") } },
        { titre: "Les routeurs choisissent l'étape suivante" },
        "Chaque paquet porte aussi l'**adresse IP** de la machine à atteindre, comme `203.0.113.7`. Des machines appelées **routeurs** lisent cette adresse et transmettent le paquet à un voisin mieux placé pour l'atteindre.",
        "Quand une liaison est coupée, les routeurs proches le détectent et préviennent leurs voisins. Les paquets suivants prennent une autre route, s'il en existe une.",
        { exemple: { moule: "figure", titre: "De New York à Paris, sans passer par Londres", vue: routeCoupee() } },
        "La liaison avec Londres est coupée. Les paquets passent donc par Madrid et mettent un peu plus de temps. L'expéditeur n'a rien à faire. Un ordinateur relié par un seul câble n'aurait pas cette chance, car il n'aurait pas d'autre route.",
        { pratique: { titre: "Le rôle du routeur", ...qcm("Que lit un routeur pour savoir où envoyer un paquet ?", ["L'adresse IP de destination", "Les premiers mots du message", "Le nom de l'expéditeur"], "La destination permet de choisir l'étape suivante. Le routeur n'a pas besoin de lire la photo.") } },
      ],
      retenir: "Un message envoyé sur **Internet** est découpé en petits morceaux numérotés, les **paquets**. Ils passent de machine en machine jusqu'à leur destination.\n\nChaque paquet porte l'**adresse IP** de l'ordinateur à atteindre. Des machines appelées **routeurs** lisent cette adresse et choisissent l'étape suivante. Si une liaison est coupée, elles utilisent une autre route quand il en existe une.\n\nÀ l'arrivée, les numéros permettent de remettre les paquets dans l'ordre et de repérer ceux qui manquent. L'expéditeur renvoie alors les paquets perdus, sans recommencer tout le message.",
      quiz: [
        qcm("Une photo est envoyée en 500 paquets, et un seul se perd. Que renvoie l'expéditeur avec TCP ?", ["Le paquet perdu", "Les 500 paquets", "Rien, la photo garde un trou"], "Le numéro manquant montre quel paquet renvoyer."),
        qcm("Les paquets d'une photo arrivent dans le désordre. Que se passe-t-il ?", ["L'ordinateur les remet dans l'ordre", "La photo s'affiche mélangée", "L'expéditeur renvoie toute la photo"], "Chaque paquet porte un numéro, qui indique sa place."),
        qcm("Un câble sous-marin est coupé entre deux pays. Que se passe-t-il le plus souvent ?", ["Le trafic emprunte d'autres routes", "Internet s'arrête dans le monde entier", "Les messages attendent la réparation"], "Les routeurs utilisent un autre chemin quand il existe, parfois plus lentement."),
        qcm("Deux paquets d'un même message peuvent-ils suivre des chemins différents ?", ["Oui, chaque routeur choisit l'étape suivante", "Non, le trajet est fixé au départ", "Non, le second serait perdu"], "Aucune machine ne décide de l'itinéraire complet. Il peut changer d'un paquet à l'autre."),
        qcm("Un village est relié au reste du monde par un seul câble, qui se rompt. Que peuvent faire les routeurs ?", ["Rien, il n'existe pas d'autre route", "Envoyer les paquets deux fois plus vite", "Réduire la taille des paquets"], "Les routeurs contournent une panne si un autre chemin existe."),
        qcm("Pourquoi découper un gros fichier en paquets au lieu de l'envoyer d'un bloc ?", ["Une perte ne coûte qu'un petit renvoi", "Le fichier devient secret", "Le fichier perd du poids"], "Le découpage permet aussi à plusieurs messages de partager les mêmes câbles. Il ne chiffre rien."),
      ],
      rappels: [
        qcm("Un livre est envoyé page par page dans des enveloppes séparées. Quelle information permet au destinataire de le reconstituer ?", ["Le numéro de chaque page", "La taille de chaque enveloppe", "L'heure de chaque envoi"], "Les paquets d'Internet portent eux aussi un numéro, pour être remis dans l'ordre à l'arrivée."),
        qcm("Une liaison tombe en panne pendant un téléchargement, qui continue pourtant. Qui a trouvé un autre chemin ?", ["Les routeurs", "Le site web", "L'ordinateur qui télécharge"], "Les routeurs lisent l'adresse de destination et choisissent une autre route quand une liaison est coupée."),
      ],
      sources: [["Le premier message d'ARPANET, raconté à UCLA (en anglais)", "https://www.lk.cs.ucla.edu/internet_first_words.html"], ["TCP, la norme (en anglais)", "https://www.rfc-editor.org/rfc/rfc9293"], ["Transmission Control Protocol", "https://fr.wikipedia.org/wiki/Transmission_Control_Protocol"]],
    },
    {
      id: "web", titre: "Le web",
      cadre: "Le web est l'un des services qui utilisent Internet. Il relie des pages rangées sur des machines du monde entier. Pour en ouvrir une, une personne tape une adresse ou touche un lien. Plusieurs machines échangent alors des messages, souvent en moins d'une seconde.",
      notions: [
        ["URL", "« Uniform Resource Locator »", "L'adresse d'une page."],
        ["DNS", "« Domain Name System »", "L'annuaire qui donne l'adresse IP d'un site d'après son nom."],
        ["Client", "", "Le programme qui demande, comme un navigateur."],
        ["Serveur", "", "La machine ou le programme qui répond."],
        ["HTTPS", "« HyperText Transfer Protocol Secure »", "Les règles de l'échange, avec une connexion chiffrée."],
      ],
      question: "Que se passe-t-il entre une adresse tapée et une page affichée ?",
      recit: [
        { titre: "Le navigateur cherche une machine, puis demande la page" },
        "Le **web** est un ensemble de pages et de services reliés par des liens. Il utilise Internet pour les transporter. Les deux mots sont souvent confondus, alors qu'Internet transporte aussi les e-mails et les appels vidéo.",
        "Pour afficher une page, le navigateur lit son adresse, trouve la machine du site et lui demande la page. Il dessine ensuite ce qu'il a reçu.",
        { cas: { titre: "Le premier serveur du web", texte: "En 1989, au CERN, près de Genève, Tim Berners-Lee veut relier les documents des chercheurs. Ils sont dispersés dans des universités et des instituts du monde entier.\n\nSa proposition est devenue le web. L'adresse, le lien et la page viennent de ce projet. L'ordinateur de son bureau en a été le premier serveur." } },
        { titre: "L'adresse indique le site et la page" },
        "L'adresse d'une page s'appelle une **URL**. Voici celle du menu d'un restaurant. Elle contient trois parties.",
        { exemple: { moule: "figure", titre: "Une adresse en trois parties", vue: morceauxAdresse() } },
        "La première partie dit comment communiquer, la deuxième avec quel site et la troisième quelle page demander. Le « s » de `https` indique une connexion chiffrée. Une personne qui l'intercepte ne peut pas lire son contenu.",
        "Le navigateur signale souvent cette connexion par un cadenas. Il ne garantit pas que le site est honnête, car un site frauduleux peut aussi chiffrer ses échanges.",
        { titre: "Le DNS donne l'adresse de la machine" },
        "Les machines d'Internet se joignent par leur adresse IP. Le navigateur consulte donc le **DNS**, un annuaire qui associe le nom `exemple.fr` à cette adresse.",
        "Il peut alors s'adresser à la machine qui fournit la page, le **serveur**. Le programme qui demande, ici le navigateur, s'appelle le **client**.",
        {
          exemple: {
            moule: "figure", titre: "Quatre messages avant l'affichage", vue: echangeWeb(),
            etapes: [
              "Le navigateur demande au DNS l'adresse de `exemple.fr`.",
              "Le DNS la lui donne.",
              "Le navigateur envoie sa demande au serveur. `GET` veut dire « obtenir ».",
              "Le serveur renvoie la page, précédée d'un code. `200` signifie que la demande a réussi.",
            ],
          },
        },
        "Le navigateur garde souvent l'adresse trouvée pendant un certain temps. À la page suivante du même site, il n'a donc pas toujours besoin d'interroger le DNS.",
        { pratique: { titre: "L'annuaire en panne", ...qcm("Le DNS ne répond plus, mais le reste d'Internet fonctionne. Que se passe-t-il ?", ["Beaucoup de sites deviennent introuvables par leur nom", "Le contenu des sites est effacé", "Les pages s'affichent sans images"], "Les serveurs fonctionnent encore, mais leurs noms ne mènent plus à leurs adresses.") } },
        { titre: "Un code signale le résultat de la demande" },
        "La réponse du serveur commence par un code à trois chiffres. S'il commence par 4, le problème vient de la demande. S'il commence par 5, il vient du serveur.",
        { exemple: { moule: "table", titre: "Trois réponses du restaurant", tete: ["Demande", "Code", "Explication"], lignes: [["`/menu`", "**200**", "La page existe et arrive."], ["`/mneu`", "**404**", "Aucune page ne porte ce nom. L'adresse est mal tapée."], ["`/reserver`", "**500**", "La page existe, mais son programme a échoué."]] } },
        "Une erreur 404 donne donc une information utile. Un serveur a reçu la demande et y a répondu, mais il n'a pas trouvé cette page. Une erreur 500 se règle chez lui, et le visiteur peut seulement réessayer plus tard.",
        { pratique: { titre: "Qui doit agir ?", ...qcm("Un lien partagé par un ami affiche une erreur 404. Quelle première vérification est la plus utile ?", ["Relire l'adresse", "Redémarrer le serveur du site", "Changer de téléphone"], "Le serveur a répondu, mais il ne trouve pas la page demandée. Une lettre peut manquer dans l'adresse.") } },
      ],
      retenir: "Le **web** est un ensemble de pages reliées par des liens. Il utilise Internet, le réseau qui transporte aussi les e-mails et les appels.\n\nPour ouvrir une page, le navigateur lit son adresse, puis consulte le **DNS**, un annuaire qui indique l'adresse IP de la machine du site. Il demande ensuite la page à cette machine, le **serveur**, et affiche ce qu'il reçoit.\n\nLa réponse contient un code. 200 signifie que la demande a réussi, 404 que la page est introuvable et 500 que le serveur a rencontré un problème. Avec `https`, l'échange est chiffré, donc illisible en chemin. Le cadenas ne garantit pas que le site est honnête.",
      quiz: [
        qcm("Une application de messagerie fonctionne, mais aucun navigateur n'est ouvert. Utilise-t-elle Internet ?", ["Oui, Internet ne se limite pas au web", "Non, sans navigateur il n'y a pas d'Internet", "Seulement si elle affiche des pages"], "Le web est l'un des services qui utilisent Internet."),
        qcm("Un site affiche une erreur 500. Où se trouve le problème ?", ["Sur le serveur du site", "Dans l'adresse tapée", "Dans l'écran du visiteur"], "La demande est arrivée, mais le serveur n'a pas réussi à la traiter."),
        qcm("Un site inconnu affiche un cadenas et demande une carte bancaire. Que prouve le cadenas ?", ["La connexion est chiffrée", "Le vendeur a été contrôlé", "Le paiement sera remboursé"], "Un site frauduleux peut aussi chiffrer ses échanges. Le cadenas ne juge pas le site."),
        qcm("Dans `https://exemple.fr/contact`, quelle partie change pour ouvrir le menu du même site ?", ["`/contact`", "`exemple.fr`", "`https://`"], "La fin désigne la page demandée. Le nom du site et la connexion restent les mêmes."),
        qcm("Un restaurant garde son nom de site, mais change de machine. Que faut-il mettre à jour ?", ["L'adresse IP associée au nom dans le DNS", "Le texte du menu", "Les liens de tous les visiteurs"], "Le DNS associe le nom à la machine. Les visiteurs continuent d'utiliser le même nom."),
        qcm("Une tablette affiche une page de recettes. Qui joue le rôle du client ?", ["Le navigateur de la tablette", "Le serveur de recettes", "La personne qui a écrit les recettes"], "Le client est le programme qui demande. Le serveur est celui qui répond."),
      ],
      rappels: [
        qcm("Un site s'ouvre avec son adresse IP, mais pas avec son nom. Quel service faut-il soupçonner ?", ["Le DNS", "Le stockage de l'ordinateur", "La page HTML"], "Le DNS est l'annuaire qui associe un nom à une adresse IP. La machine du site fonctionne, puisqu'elle répond."),
        qcm("Une page affiche « 404 ». Le serveur du site est-il forcément en panne ?", ["Non, il a répondu que la page est introuvable", "Oui, il n'a pas pu répondre", "Oui, il faut attendre son redémarrage"], "Le code 404 fait partie d'une réponse. Une panne du serveur donnerait plutôt un code qui commence par 5, ou aucune réponse."),
      ],
      sources: [["La naissance du web, par le CERN", "https://home.cern/fr/science/computing/birth-web"], ["Les codes de réponse HTTP, par MDN", "https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status"]],
    },
    {
      id: "page-web", titre: "La page web",
      cadre: "Une page web arrive sous forme de texte, écrit en HTML, en CSS et en JavaScript. Le navigateur doit en faire des titres, des couleurs et des boutons. Il travaille par étapes, toujours dans le même ordre. Les connaître aide à comprendre une page lente ou un bouton qui se déplace.",
      notions: [
        ["Navigateur", "", "Le programme qui affiche les pages, comme Firefox ou Chrome."],
        ["DOM", "« Document Object Model »", "L'arbre que le navigateur construit à partir du HTML."],
        ["Mise en page", "« layout »", "Le calcul de la taille et de la place de chaque élément."],
        ["Décalage de mise en page", "CLS, « cumulative layout shift », pour sa mesure", "Le saut d'une page quand un élément arrive en retard."],
      ],
      question: "Que fait le navigateur pour transformer trois langages en une page affichée ?",
      recit: [
        { titre: "Trois langages arrivent ensemble" },
        "HTML, CSS et JavaScript ont chacun une étape dans la partie sur les langages. Voici leur rôle en quelques mots, sur la page d'une réservation de voyage.",
        {
          exemple: {
            moule: "table", titre: "Le rappel",
            tete: ["Langage", "Son rôle", "Dans la page"],
            lignes: [["**HTML**", "Le contenu et ses rôles", "Un titre, une photo, deux boutons"], ["**CSS**", "L'apparence", "Des boutons larges, un fond clair"], ["**JavaScript**", "Les réactions", "Un clic sur « Modifier » ouvre le formulaire"]],
          },
        },
        "Un seul des trois est indispensable. Une page peut contenir du HTML seul, et elle reste lisible. CSS et JavaScript ont besoin d'une page à présenter ou à faire réagir.",
        { pratique: { titre: "Quel langage ?", ...qcm("Le bouton « Modifier » est bien affiché, mais le toucher ne fait rien. Où chercher d'abord ?", ["Dans le JavaScript", "Dans le CSS", "Dans le texte du titre"], "Le bouton existe et il est visible. Il manque la réaction au clic.") } },
        { titre: "Le navigateur construit la page par étapes" },
        "Le navigateur lit le HTML et construit une version de la page en mémoire vive, sous forme d'arbre. Elle s'appelle le **DOM**. Il lit aussi les règles CSS et trouve celles qui concernent chaque élément.",
        "Vient ensuite la **mise en page**, le calcul de la taille et de la position de chaque élément. Le navigateur peut alors dessiner les pixels.",
        {
          exemple: {
            moule: "pas", titre: "Du code à l'écran",
            etapes: [
              { dit: "**Lire** le HTML. Chaque balise devient un élément de l'arbre.", vue: codeVue("<h1>Voyage à Brest</h1>\n<button>Modifier</button>") },
              { dit: "**Associer** les règles CSS. Le bouton doit prendre toute la largeur.", vue: codeVue("button {\n  width: 100%;\n  height: 48px;\n}") },
              { dit: "**Mesurer.** Sur un écran de 360 pixels, chaque élément reçoit une place précise.", vue: tableau(["Élément", "Haut", "Largeur", "Hauteur"], [["Titre", "0 px", "360 px", "40 px"], ["Bouton", "40 px", "360 px", "48 px"]]) },
              { dit: "**Dessiner.** Les pixels sont coloriés. Si l'écran tourne, les mesures et le dessin sont refaits.", vue: `<div class="page"><div style="font-size:1.5rem;font-weight:700">Voyage à Brest</div><div style="margin-top:.5rem;padding:.7rem;border:1px solid #888;text-align:center">Modifier</div></div>` },
            ],
          },
        },
        { pratique: { titre: "Remettre dans l'ordre", q: "Dans quel ordre le navigateur travaille-t-il ?", ordre: ["Construire l'arbre à partir du HTML", "Trouver les règles CSS de chaque élément", "Calculer les tailles et les positions", "Dessiner les pixels"], pourquoi: "Le navigateur ne peut pas dessiner un élément avant de connaître son apparence et sa place." } },
        { titre: "JavaScript modifie l'arbre, pas le fichier" },
        "Il est tentant de croire qu'un programme change le fichier HTML. Il change le DOM, et le navigateur refait les étapes nécessaires. Ici, un clic ajoute des citrons à une liste de courses.",
        {
          exemple: {
            moule: "figure", titre: "Une branche de plus",
            vue: codeVue('const li = document\n  .createElement("li");      ①\nli.textContent = "Citrons";  ②\nliste.append(li);            ③') + arbreDeLaPage(),
            etapes: [
              "**Créer** un élément `li`. Il est vide et n'est encore nulle part dans la page.",
              "**Écrire** « Citrons » à l'intérieur.",
              "**L'accrocher** à la fin de la liste. Le navigateur recalcule la mise en page, puis dessine.",
            ],
          },
        },
        "Au prochain chargement, les citrons auront disparu, car le navigateur repartira du fichier resté intact. Pour les garder, il faudrait les enregistrer, par exemple sur un serveur.",
        "Tous les changements ne coûtent pas le même travail. Une nouvelle couleur demande surtout de redessiner. Une nouvelle largeur peut déplacer les éléments voisins, et une partie de la page est mesurée de nouveau.",
        { titre: "Une place réservée évite les sauts" },
        "Une photo arrive souvent après le texte. Le navigateur ne connaît pas encore sa hauteur, donc il ne lui garde aucune place. Quand elle arrive, tout ce qui suit descend. Ce saut s'appelle un **décalage de mise en page**.",
        { cas: { titre: "« Annuler » à la place de « Modifier »", texte: "Sur un site imaginaire, une voyageuse ouvre sa réservation et vise le bouton « Modifier ». Au même instant, une photo finit de charger. Tout descend d'un coup, et son doigt touche « Annuler le voyage ».\n\nLe texte est juste et les boutons fonctionnent. La page a seulement changé de forme pendant qu'elle était utilisée." } },
        {
          exemple: {
            moule: "cas", titre: "Une photo arrive en retard",
            cas: [
              { nom: "Sans dimensions", vue: codeVue("<img src=\"brest.jpg\">") + pageQuiSaute(false), dit: "Le doigt vise « Modifier ». Quand la photo s'affiche, « Annuler » se trouve à cet endroit." },
              { nom: "Avec dimensions", vue: codeVue("<img src=\"brest.jpg\"\n  width=\"800\" height=\"400\">") + pageQuiSaute(true), dit: "Le navigateur connaît la forme de la photo et garde sa place. Les boutons ne bougent plus." },
            ],
          },
        },
        "Les deux nombres donnent aussi la proportion de l'image. Si le CSS la réduit pour un téléphone, le navigateur sait encore calculer sa hauteur. La même précaution vaut pour une vidéo ou une publicité.",
        { pratique: { titre: "Corriger le saut", ...qcm("Un article descend de dix lignes quand une publicité s'affiche au-dessus. Quelle correction convient ?", ["Réserver la place de la publicité", "Écrire le texte plus gros", "Recharger la page deux fois"], "Si la hauteur est connue à l'avance, l'arrivée de la publicité ne déplace plus le texte.") } },
      ],
      retenir: "Une page web est écrite en trois langages, HTML, CSS et JavaScript, que le navigateur transforme par étapes. Il construit un arbre à partir du HTML, le **DOM**. Il trouve ensuite les règles CSS de chaque élément, calcule la **mise en page**, puis dessine les pixels.\n\nJavaScript modifie cet arbre, et le navigateur refait le travail nécessaire. Le fichier d'origine ne change pas. Une modification qui n'est pas enregistrée disparaît au rechargement.\n\nUn élément qui arrive en retard peut déplacer tout ce qui le suit. C'est un **décalage de mise en page**. Donner la largeur et la hauteur d'une image permet de réserver sa place.",
      quiz: [
        qcm("Une liste reçoit un nouvel article grâce à JavaScript, puis la page est rechargée. Que devient l'article s'il n'a pas été enregistré ?", ["Il disparaît", "Il reste affiché", "Il apparaît deux fois"], "Seule la page en mémoire avait changé. Le navigateur repart du fichier d'origine."),
        qcm("Un bouton descend juste avant d'être touché. Quelle cause est la plus probable ?", ["Une image arrivée sans place réservée", "Un texte écrit en HTML", "Un clic trop rapide pour l'écran"], "Le navigateur ne connaissait pas la hauteur de l'image. Il a décalé la suite à son arrivée."),
        qcm("Une fenêtre passe de 1 200 à 600 pixels de large. Quel travail le navigateur doit-il refaire ?", ["La mise en page et le dessin", "Le téléchargement du site entier", "L'écriture du fichier HTML"], "Les tailles et les positions dépendent de la largeur. Le contenu reçu reste le même."),
        qcm("Quel changement risque le plus de déplacer les éléments voisins ?", ["Doubler la hauteur d'une photo", "Passer un texte du noir au bleu", "Changer la couleur du fond"], "Une hauteur différente oblige à mesurer de nouveau. Une couleur ne change pas les places."),
        qcm("Le JavaScript d'un article de journal ne se charge pas. Le texte est écrit dans le HTML. Que voit le lecteur ?", ["L'article, sans certaines réactions", "Une page blanche", "Le code du programme"], "Le navigateur affiche le contenu du HTML. Il manque ce que le programme devait ajouter ou modifier."),
        qcm("Pourquoi écrire `width` et `height` sur une image que le CSS va réduire ?", ["Le navigateur en tire sa proportion", "L'image devient plus nette", "Le fichier pèse moins lourd"], "Avec la proportion et la largeur affichée, il calcule la hauteur avant l'arrivée de l'image."),
      ],
      rappels: [
        qcm("Un compteur de clics affiche 7, puis revient à 0 quand la page est rechargée. Pourquoi ?", ["Il n'existait que dans la page en mémoire", "Le navigateur refuse les nombres", "Le septième clic a causé une erreur"], "JavaScript modifie le DOM. Au rechargement, le navigateur repart du fichier d'origine."),
        qcm("Une vidéo s'affiche en haut d'une page et repousse tout le texte. Comment l'éviter ?", ["Indiquer sa largeur et sa hauteur", "La placer dans un titre", "Retirer le CSS de la page"], "Le navigateur réserve alors sa place avant qu'elle arrive."),
      ],
      sources: [["Du code aux pixels, par MDN (en anglais)", "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path"], ["Éviter les décalages, par web.dev (en anglais)", "https://web.dev/articles/optimize-cls"], ["Le premier site web, au CERN (en anglais)", "http://info.cern.ch/hypertext/WWW/TheProject.html"]],
    },
    {
      id: "composants", titre: "Les composants",
      cadre: "Une page moderne affiche souvent la même information à plusieurs endroits, et des dizaines de blocs qui se ressemblent. Corriger chaque endroit à la main mène vite à un oubli. Des outils comme React demandent plutôt de garder l'information une fois et de découper la page en morceaux.",
      notions: [
        ["État", "« state »", "Les informations qui changent pendant l'utilisation de la page."],
        ["Composant", "« component »", "Un morceau de page réutilisable, avec son contenu et ses réactions."],
        ["React", "", "Un outil JavaScript qui construit des pages avec des composants."],
      ],
      question: "Comment garder une page cohérente quand la même information s'affiche à plusieurs endroits ?",
      recit: [
        { titre: "L'affichage se calcule à partir d'une seule valeur" },
        "Une page affiche par exemple le nombre d'articles d'un panier en haut, au milieu et en bas. Une première méthode demande au code de retrouver chaque morceau à corriger après un clic. Elle fonctionne tant que rien n'est oublié.",
        { cas: { titre: "Trois carnets ou deux ?", texte: "Dans une boutique imaginaire, une cliente ajoute un troisième carnet à son panier. L'icône affiche 3. Le bouton du bas propose pourtant de « Commander 2 articles », et le total correspond à deux carnets.\n\nLe code a corrigé l'icône après le clic et oublié les deux autres endroits." } },
        "Une autre méthode garde ce nombre à un seul endroit et calcule tous les affichages à partir de lui. Quand le nombre change, l'icône, le total et le bouton sont calculés de nouveau.",
        { titre: "L'état contient ce qui peut changer" },
        "Les informations qui changent pendant l'utilisation forment l'**état** de la page. Ici, il tient en un nombre, la quantité de carnets dans le panier. Un carnet coûte 4 €.",
        {
          exemple: {
            moule: "curseurs", titre: "Un nombre, trois affichages",
            etat: { n: 3 },
            reglages: [{ nom: "Carnets dans le panier", cle: "n", min: 1, max: 9 }],
            vue: ({ n }) => tableau(["Endroit", "Affichage"], [["Icône", `**${n}**`], ["Total", `**${n * 4} €**`], ["Bouton", `Commander **${n}** article${n > 1 ? "s" : ""}`]]),
          },
        },
        "Le curseur modifie seulement ce nombre. Le total n'a pas besoin d'être gardé dans l'état, puisqu'il se calcule. Le garder à part permettrait une nouvelle contradiction.",
        { pratique: { titre: "Trouver l'état", ...qcm("Une page affiche des tâches, leur nombre et un message quand la liste est vide. Quelle information faut-il garder ?", ["La liste des tâches", "Le nombre de tâches et le message", "Les trois, chacune à part"], "Le nombre et le message se déduisent de la liste. Les garder à part permettrait des contradictions.") } },
        { titre: "Un composant est un morceau réutilisable" },
        "La boutique affiche beaucoup de fiches d'articles semblables. Un **composant** décrit une fiche une seule fois, avec son contenu et ses réactions. En voici un, écrit avec **React**, un outil JavaScript publié en 2013 par Facebook, aujourd'hui Meta.",
        {
          exemple: {
            moule: "figure", titre: "Une fiche, écrite une fois", vue: codeVue("function Fiche({ nom, prix }) {\n  return (\n    <article>\n      <h2>{nom}</h2>\n      <p>{prix} €</p>\n    </article>\n  );\n}") + `<p class="etiquette">Utilisation</p>` + codeVue('<Fiche nom="Carnet" prix={4} />\n<Fiche nom="Stylo" prix={2} />') + deuxFiches(),
          },
        },
        "Un composant React est une fonction. `nom` et `prix` sont les valeurs qu'elle reçoit, et elle rend un morceau de page. Si les fiches doivent montrer une photo, la correction se fait dans ce seul composant.",
        { titre: "Les composants se placent les uns dans les autres" },
        "La page entière est un composant qui en contient d'autres. L'état se place dans celui qui entoure tous les morceaux concernés, puis il leur est transmis.",
        { exemple: { moule: "figure", titre: "La boutique, en composants", vue: arbreDeBoutique(), dit: "L'état du panier se trouve dans la page. L'en-tête et le bouton le reçoivent tous les deux." } },
        "Un clic sur « Ajouter » change l'état. React calcule le nouvel affichage, le compare au précédent, puis modifie seulement ce qui diffère dans la page. Vue et Svelte ont le même objectif, avec d'autres façons d'y parvenir.",
        "Ces outils demandent un apprentissage et des mises à jour. Pour une page qui change peu, HTML, CSS et quelques lignes de JavaScript conviennent souvent mieux.",
        { pratique: { titre: "Faut-il un composant ?", ...qcm("Quel morceau d'un site gagne le plus à devenir un composant ?", ["Une carte de recette, affichée deux cents fois", "Un texte légal, affiché sur une seule page", "Le nom du site, dans l'adresse"], "Un composant est utile quand un morceau se répète ou réagit à plusieurs actions.") } },
      ],
      retenir: "Quand une page affiche une information à plusieurs endroits, elle doit la garder une seule fois. Cette information fait partie de l'**état**, comme le nombre d'articles d'un panier. L'icône, le total et le bouton sont calculés à partir d'elle.\n\nUn **composant** est un morceau de page réutilisable, comme la fiche d'un article. Il reçoit des valeurs, un nom et un prix par exemple, et rend le morceau à afficher. Une page est faite de composants placés les uns dans les autres.\n\n**React** est un outil JavaScript qui suit cette méthode. Quand l'état change, il met à jour les parties concernées. Une page qui change peu n'en a généralement pas besoin.",
      quiz: [
        qcm("Un jeu affiche le score en haut de l'écran et dans le menu. Combien de fois faut-il garder ce score ?", ["Une fois", "Deux fois", "Une fois par point marqué"], "Les deux affichages se calculent à partir de la même valeur, donc ils restent d'accord."),
        qcm("Un panier garde la liste des articles et, à part, leur nombre. Quel est le risque ?", ["Les deux peuvent se contredire", "La liste ne peut plus changer", "Le nombre devient un simple texte"], "Le nombre se calcule à partir de la liste. Le garder à part oblige à corriger deux informations."),
        qcm("Une fiche s'affiche sur cent articles et doit changer de couleur. Où faut-il faire la correction, si la fiche est un composant ?", ["Dans le composant", "Sur les cent pages", "Dans l'état du panier"], "Les cent fiches viennent de la même description."),
        qcm("L'en-tête et le bouton ont besoin du nombre d'articles. Où placer cet état ?", ["Dans le composant qui contient les deux", "Dans l'en-tête, puisqu'il est tout en haut", "Dans chacun des deux"], "Le composant qui les entoure garde la valeur et la transmet à chacun."),
        qcm("Un musée publie une page avec ses horaires, rarement modifiés. Faut-il React ?", ["Non, HTML et CSS conviennent", "Oui, pour afficher du texte", "Oui, toute page moderne en a besoin"], "React aide surtout quand beaucoup de morceaux réagissent aux actions d'une personne."),
      ],
      rappels: [
        qcm("Une application affiche « 5 messages non lus » dans le menu et « 4 » dans le titre. Quelle erreur de construction est probable ?", ["Le nombre est gardé à deux endroits", "Le menu est trop éloigné du titre", "Les messages sont trop longs"], "L'information devrait être gardée une seule fois. Les deux affichages seraient calculés à partir d'elle."),
        qcm("Un site affiche 60 cartes de films, de même forme. Pourquoi en faire un composant ?", ["La carte est décrite une seule fois", "Chaque film doit avoir son propre code", "Les films se chargent sans Internet"], "Le composant reçoit le titre et l'image de chaque film. Une correction de la carte vaut pour les soixante."),
      ],
      sources: [["Penser en React, dans sa documentation", "https://fr.react.dev/learn/thinking-in-react"], ["React (en anglais)", "https://en.wikipedia.org/wiki/React_(software)"]],
    },
    {
      id: "frameworks", titre: "Les frameworks du web",
      cadre: "Tous les sites ont des besoins communs, comme associer une adresse à une page ou contrôler un formulaire. Un framework apporte une solution déjà écrite, avec ses propres règles. React, Next.js, Angular et Tailwind CSS sont souvent cités ensemble, alors qu'ils n'ont pas le même rôle.",
      notions: [
        ["Framework", "« charpente », cadre de travail", "Du code déjà écrit, qui fixe la place du code de l'équipe."],
        ["Bibliothèque", "« library »", "Du code prêt à l'emploi, que le programme appelle quand il veut."],
        ["Next.js", "", "Un framework construit avec React."],
        ["Angular", "", "Un framework complet, sans React."],
        ["Tailwind CSS", "", "Des classes CSS déjà nommées, pour régler l'apparence."],
      ],
      question: "Qu'apporte un framework à une équipe qui construit un site, et que lui demande-t-il en échange ?",
      recit: [
        { titre: "Un framework fixe la place du code" },
        "Beaucoup de sites ont les mêmes besoins, comme associer une adresse à une page ou contrôler un formulaire. Un **framework** apporte une réponse déjà écrite à ces besoins. Il impose aussi des règles sur la place et la forme du code. Le mot anglais désigne une charpente.",
        "**Next.js** est un framework publié en 2016. L'une de ses règles donne à chaque adresse son dossier.",
        { exemple: { moule: "table", titre: "Une adresse, un dossier", tete: ["Adresse", "Fichier à ouvrir"], lignes: [["`/`", "`app/page.js`"], ["`/seances`", "`app/seances/page.js`"], ["`/films`", "`app/films/page.js`"]] } },
        "Une personne qui connaît cette règle se repère dans un projet Next.js organisé ainsi, même écrit par une autre équipe. Sans framework, chaque équipe choisit son propre rangement et doit l'expliquer aux nouveaux venus.",
        { cas: { titre: "Une faute à corriger dès le premier matin", texte: "Une développeuse rejoint l'équipe qui gère le site d'un cinéma imaginaire. Le titre de la page des séances contient une faute. Le projet compte des centaines de fichiers, et ses collègues sont en réunion.\n\nElle ouvre le dossier `app`, puis `seances`, puis le fichier `page.js`. La faute est là. Elle n'avait jamais vu ce projet, mais elle connaissait la règle de Next.js." } },
        { pratique: { titre: "Ajouter une page", ...qcm("Le cinéma veut une page à l'adresse `/tarifs`. Quel fichier faut-il créer ?", ["`app/tarifs/page.js`", "`app/page/tarifs.js`", "`tarifs/app/page.js`"], "Le dossier porte le nom de l'adresse, et le fichier garde le nom `page.js`.") } },
        { titre: "Le framework appelle le code de l'équipe" },
        "Une **bibliothèque** est un ensemble de fonctions prêtes à l'emploi, que le programme appelle quand il en a besoin. Avec un framework, l'appel va dans l'autre sens. L'équipe écrit la page des séances, puis Next.js l'exécute lui-même, par exemple quand une personne demande `/seances`.",
        { exemple: { moule: "figure", titre: "Qui appelle qui ?", vue: quiAppelle(), dit: "En haut, le code de l'équipe garde la main. En bas, le framework décide du moment où ce code s'exécute." } },
        "La boîte à formes d'un enfant donne une image de cette organisation, car chaque pièce y a sa place prévue. La comparaison a une limite. La boîte attend les pièces sans rien faire, alors qu'un framework exécute le code qu'il reçoit.",
        { pratique: { titre: "Bibliothèque ou framework ?", ...qcm("Un outil lit les fichiers d'un dossier précis et les exécute lui-même au bon moment. À quoi ressemble-t-il le plus ?", ["À un framework", "À une bibliothèque", "À un navigateur"], "L'outil fixe la place du code et décide quand l'exécuter. Une bibliothèque attend que le programme l'appelle.") } },
        { titre: "Quatre noms désignent des rôles différents" },
        "React, Next.js, Angular et Tailwind CSS sont souvent cités ensemble. Un débutant peut croire qu'il faut en choisir un parmi les quatre. Ils ne font pourtant pas le même travail, et plusieurs se combinent.",
        {
          exemple: {
            moule: "cas", titre: "Le rôle de chaque outil",
            cas: [
              { nom: "React", vue: tableau(["Besoin", "Fourni"], [["Composants", "oui"], ["Adresses des pages", "non"], ["Apparence", "non"]]), dit: "React se présente comme une bibliothèque. Il affiche des composants et laisse l'équipe choisir le reste." },
              { nom: "Next.js", vue: tableau(["Besoin", "Fourni"], [["Composants", "avec React"], ["Adresses des pages", "oui"], ["HTML préparé sur le serveur", "oui"]]), dit: "Next.js s'ajoute à React. La liste des séances peut arriver déjà écrite en HTML et s'afficher avant la fin du chargement du JavaScript." },
              { nom: "Angular", vue: tableau(["Besoin", "Fourni"], [["Composants", "oui"], ["Adresses des pages", "oui"], ["Formulaires", "oui"]]), dit: "Angular est maintenu par une équipe de Google. Il réunit dans un même ensemble ce qu'une équipe React choisit outil par outil." },
              { nom: "Tailwind CSS", vue: tableau(["Besoin", "Fourni"], [["Composants", "non"], ["Adresses des pages", "non"], ["Apparence", "oui"]]), dit: "Tailwind CSS s'occupe seulement de l'apparence. Il s'emploie avec React, Next.js, Angular ou une page en HTML." },
            ],
          },
        },
        "Le site du cinéma emploie Next.js, donc aussi React. L'équipe y a ajouté Tailwind CSS. Elle aurait pu prendre Angular à la place de React et de Next.js.",
        { titre: "Tailwind CSS place l'apparence dans le HTML" },
        "En CSS, l'équipe invente le nom d'une classe et écrit sa règle dans un autre fichier. **Tailwind CSS** fournit des classes déjà nommées. Chacune règle un détail, comme une marge ou un arrondi.",
        {
          exemple: {
            moule: "cas", titre: "La même carte, deux écritures",
            cas: [
              { nom: "CSS", vue: codeVue('<div class="carte">Séance de 20 h</div>\n\n.carte {\n  border-radius: 16px;\n  padding: 20px;\n}') + carteSeance(), dit: "La règle est rangée à part. Elle s'applique à tous les éléments de la classe « carte »." },
              { nom: "Tailwind CSS", vue: codeVue('<div class="rounded-2xl p-5">\n  Séance de 20 h\n</div>') + carteSeance(), dit: "`rounded-2xl` donne un arrondi de 16 pixels. `p-5` donne une marge intérieure de 20 pixels, soit 4 pixels par unité avec les réglages habituels." },
            ],
          },
        },
        "L'apparence se lit au même endroit que le contenu, mais la liste des classes peut devenir longue. Un composant limite ce défaut. La carte d'une séance est écrite une fois, donc ses classes aussi.",
        { pratique: { titre: "Régler une marge", ...qcm("Une unité vaut 4 pixels. Quelle classe donne une marge intérieure de 12 pixels ?", ["`p-3`", "`p-12`", "`p-4`"], "Trois unités de 4 pixels font 12 pixels. Le nombre de la classe compte des unités.") } },
        { titre: "Les règles communes ont un coût" },
        "Il faut apprendre les règles du framework et suivre ses nouvelles versions. Il ajoute souvent du code à charger dans le navigateur. Un cinéma qui publie une seule page d'horaires peut s'en passer. Avec la réservation, les comptes et plusieurs développeurs, les règles communes font gagner plus de temps.",
        "Ces outils changent plus vite que les langages qu'ils utilisent. Un composant finit en éléments HTML, et `p-5` devient une règle CSS. Connaître HTML, CSS et JavaScript aide donc à comprendre une erreur et à passer d'un framework à un autre.",
      ],
      retenir: "Un **framework** apporte des réponses déjà écrites aux besoins courants d'un site, comme associer une adresse à une page. Il fixe la place du code et l'exécute au bon moment. Une **bibliothèque** laisse le programme l'appeler.\n\nReact affiche des composants. Next.js lui ajoute les adresses et la préparation des pages sur le serveur. Angular réunit ces besoins dans un seul ensemble. Tailwind CSS s'occupe de l'apparence et se combine avec les autres.\n\nLes règles communes aident une équipe à se repérer dans un grand projet. Elles demandent un apprentissage et des mises à jour. Un petit site qui change peu peut s'en passer.",
      quiz: [
        qcm("Un nouveau collègue trouve vite la page des films dans un projet qu'il découvre. Qu'est-ce qui l'a aidé ?", ["Les règles de rangement du framework", "La vitesse de son ordinateur", "Le petit nombre de pages du site"], "Le framework donne à chaque adresse une place prévue. Ces règles valent d'un projet à l'autre."),
        qcm("Un programme appelle une fonction qui met une date en français. Que vient-il d'utiliser ?", ["Une bibliothèque", "Un framework", "Un serveur"], "Le programme décide quand appeler la fonction. Un framework appellerait lui-même le code de l'équipe."),
        qcm("Une équipe utilise React et veut des pages préparées sur le serveur. Quel outil peut-elle ajouter ?", ["Next.js", "Angular", "Tailwind CSS"], "Next.js est construit autour de React. Angular le remplacerait, et Tailwind CSS s'occupe seulement de l'apparence."),
        qcm("Deux personnes hésitent entre Angular et Tailwind CSS. Quelle est leur erreur ?", ["Ces outils ont des rôles différents", "Angular est réservé aux téléphones", "Tailwind CSS remplace JavaScript dans la page"], "Angular organise l'application, Tailwind CSS règle son apparence. Un même site peut employer les deux."),
        qcm("Que règle la classe `p-2` si une unité vaut 4 pixels ?", ["Une marge intérieure de 8 pixels", "Un texte de 2 pixels de haut", "Un arrondi de 4 pixels"], "La lettre `p` vient de « padding », la marge intérieure. Deux unités font 8 pixels."),
        qcm("Une association publie une page avec son adresse et ses horaires. Que choisir pour commencer ?", ["HTML et CSS", "Angular, avec ses formulaires", "Next.js, avec un serveur"], "Le besoin est petit et change peu. Un framework ajouterait un apprentissage et des mises à jour."),
      ],
      rappels: [
        qcm("Une équipe place un fichier dans un dossier précis, et l'outil l'exécute à chaque visite sans qu'elle l'appelle. Quel type d'outil utilise-t-elle ?", ["Un framework", "Une bibliothèque", "Une base de données"], "Un framework fixe la place du code et décide quand l'exécuter. Une bibliothèque attend d'être appelée."),
        qcm("Une offre d'emploi demande React et Tailwind CSS. Pourquoi les deux ?", ["L'un affiche des composants, l'autre règle l'apparence", "L'un est l'ancienne version de l'autre", "L'un sert pour les ordinateurs, l'autre pour les téléphones"], "Ces outils ont des rôles différents et se combinent dans un même site."),
      ],
      sources: [["React", "https://fr.react.dev/"], ["Les pages et les dossiers de Next.js (en anglais)", "https://nextjs.org/docs/app/getting-started/layouts-and-pages"], ["Angular (en anglais)", "https://angular.dev/overview"], ["Les classes de Tailwind CSS (en anglais)", "https://tailwindcss.com/docs/styling-with-utility-classes"], ["Qui appelle qui, par Martin Fowler (en anglais)", "https://martinfowler.com/bliki/InversionOfControl.html"]],
    },
    {
      id: "serveur", titre: "Le serveur et les API",
      cadre: "Une application de météo, de train ou de commerce affiche des informations qu'elle ne possède pas. Elles sont gardées ailleurs, sur une machine qui répond aux demandes. Les deux programmes ont parfois été écrits par des équipes différentes. Ils ont donc besoin d'un langage commun et de règles.",
      notions: [
        ["Serveur", "", "Le programme qui répond, ou la machine qui l'héberge."],
        ["API", "« Application Programming Interface »", "Les demandes possibles entre deux programmes, et la forme des réponses."],
        ["JSON", "« JavaScript Object Notation »", "Un texte organisé en noms et en valeurs."],
        ["GET, POST, DELETE", "« obtenir », « envoyer », « supprimer »", "Les verbes qui commencent une demande."],
      ],
      question: "D'où viennent les informations qu'une application affiche ?",
      recit: [
        { titre: "L'application interroge un serveur" },
        "Une application demande ses informations à un **serveur**, un programme qui répond aux demandes d'autres machines. Le même mot désigne souvent l'ordinateur qui l'héberge. L'application est son client.",
        "L'application envoie une demande, reçoit des données et choisit comment les montrer. Ces données n'étaient donc pas dans le téléphone au départ, même si l'écran en donne l'impression.",
        { cas: { titre: "La pluie de Brest, lue à Marseille", texte: "Il pleut à Brest, et il fait 12 °C. Le téléphone qui l'affiche est à Marseille, au fond d'une poche. Il n'a ni pluviomètre ni station météo.\n\nSon application a posé la question à un serveur, qui avait reçu les mesures de Brest." } },
        { titre: "Une API fixe les règles de l'échange" },
        "Les deux programmes suivent une **API**. Elle décrit les demandes possibles et la forme des réponses. Sur le web, ces réponses sont souvent écrites en **JSON**, un texte organisé en noms et en valeurs.",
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
        "Une autre application pourrait lire ces valeurs à voix haute ou les dessiner sous forme de courbe. Pour une ville inconnue, l'API renvoie une erreur prévue à l'avance, que l'application traduit en message.",
        "Chaque demande commence par un verbe. `GET` lit une information, `POST` envoie de nouvelles données, `DELETE` demande une suppression. La documentation de l'API donne la liste des demandes possibles, avec des exemples.",
        { pratique: { titre: "Lire du JSON", ...qcm("Quelle information cette réponse donne-t-elle ?", ["Le train de Lille a 10 minutes de retard", "Le train de Lille part dans 10 minutes", "Il y a 10 trains pour Lille"], "Chaque valeur est accompagnée de son nom, ici `retard_minutes`.", "{\n  \"destination\": \"Lille\",\n  \"retard_minutes\": 10\n}") } },
        { titre: "Le serveur vérifie ce qu'il reçoit" },
        "Lire la météo présente peu de risques. Acheter un vélo à 400 € est plus délicat. La page du magasin s'exécute sur l'appareil de l'acheteur, qui peut modifier ce que son navigateur envoie.",
        {
          exemple: {
            moule: "cas", titre: "Un vélo à 1 € ?",
            cas: [
              { nom: "Le serveur croit la demande", vue: venteDuVelo(false), dit: "Le vélo part pour 1 €, alors que la page affichait le bon prix." },
              { nom: "Le serveur cherche le prix lui-même", vue: venteDuVelo(true), dit: "Il retient seulement le nom de l'article. Le prix vient de sa propre base de données." },
            ],
          },
        },
        "La vérification faite dans la page reste utile, car elle signale vite une faute de frappe. Elle peut toutefois être contournée. La vérification qui protège se trouve sur le serveur.",
        "Pour la même raison, une clé secrète ne s'écrit pas dans le code d'une page. Ce code est envoyé à chaque visiteur, qui peut le lire.",
        { pratique: { titre: "Où vérifier ?", ...qcm("Seul l'auteur d'un message peut le supprimer. Où faut-il placer la vérification indispensable ?", ["Sur le serveur", "Dans la couleur du bouton", "Uniquement dans la page"], "Masquer le bouton améliore la page, mais une demande peut être envoyée sans passer par lui.") } },
      ],
      retenir: "Une application reçoit souvent ses informations d'un **serveur**, une machine ou un programme qui répond à des demandes. Une application météo envoie par exemple le nom d'une ville, reçoit une température et choisit comment l'afficher.\n\nLes deux programmes suivent une **API**, qui fixe les demandes possibles et la forme des réponses. Ces réponses sont souvent écrites en **JSON**, un texte organisé en noms et en valeurs.\n\nLe serveur doit vérifier ce qu'il reçoit, car une personne peut modifier les demandes envoyées par son appareil. Si une commande indique un vélo à 1 €, il doit ignorer ce prix et utiliser celui de sa base de données.",
      quiz: [
        qcm("Deux applications très différentes affichent exactement la même météo. Quelle explication est la plus probable ?", ["Elles interrogent la même API", "Elles ont été dessinées par la même personne", "L'une lit l'écran de l'autre"], "Un même serveur peut répondre à plusieurs applications. Chacune choisit ensuite son affichage."),
        qcm("Une commande arrive avec un prix de 0 €. Que doit faire le serveur ?", ["Utiliser le prix de sa base de données", "Accepter le prix indiqué par le client", "Demander au client si ce prix est juste"], "Un prix reçu a pu être modifié. Celui de la base est la référence du magasin."),
        qcm("Un formulaire vérifie l'âge dans la page. Pourquoi le serveur doit-il aussi le vérifier ?", ["La vérification de la page peut être contournée", "La page calcule moins bien que le serveur", "Le serveur ne reçoit pas les nombres"], "Une demande peut être envoyée au serveur sans utiliser le formulaire."),
        qcm("Une clé secrète est écrite dans le code JavaScript d'un site. Qui peut la lire ?", ["Chaque visiteur du site", "Personne, le code est caché", "Uniquement l'hébergeur du site"], "Le code d'une page est envoyé au navigateur. Un secret doit rester sur le serveur."),
        qcm("Une API reçoit `GET /livres/12`. Que demande probablement l'application ?", ["Lire la fiche du livre 12", "Supprimer douze livres", "Ajouter un livre à 12 €"], "`GET` lit une information. La fin de l'adresse désigne le livre demandé."),
        qcm("Le format JSON d'une réponse contient `\"ville\": \"Brest\"`. Que doit faire l'application ?", ["Choisir comment afficher cette valeur", "Afficher ce texte avec ses guillemets", "Le traduire en langage machine"], "La réponse transporte des données. Leur présentation est l'affaire de l'application."),
      ],
      rappels: [
        qcm("Un jeu en ligne envoie le score de la partie au serveur. Pourquoi ce score ne peut-il pas être cru sans contrôle ?", ["Le joueur peut le modifier", "Le serveur reçoit seulement du texte", "Le score change pendant le trajet"], "Le jeu s'exécute sur l'appareil du joueur. Le serveur doit vérifier ce qu'il reçoit."),
        qcm("Un site de voyages affiche les vols de dix compagnies sans stocker lui-même leurs horaires. Que fait-il probablement ?", ["Il interroge leurs API", "Il devine les horaires", "Il copie l'écran de leurs employés"], "Une API fixe les demandes possibles et la forme des réponses entre deux programmes."),
      ],
      sources: [["Travailler avec JSON, par MDN", "https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON"], ["Interface de programmation", "https://fr.wikipedia.org/wiki/Interface_de_programmation"]],
    },
    {
      id: "comptes", titre: "Les comptes et les accès",
      cadre: "Un site ouvert à tous reçoit des demandes de personnes très différentes. Certaines sont inconnues, d'autres ont un compte, et quelques-unes administrent le site. Avant d'agir, le serveur doit savoir qui demande et ce que cette personne a le droit de faire. Ce sont deux questions distinctes.",
      notions: [
        ["Pare-feu", "« firewall »", "Il bloque les accès inutiles à une machine."],
        ["Authentification", "", "La vérification de l'identité."],
        ["Cookie", "« biscuit »", "Une petite note que le navigateur garde et renvoie au site."],
        ["Empreinte", "« hash »", "Le résultat d'un calcul très difficile à inverser."],
        ["Autorisation", "", "La vérification des droits, à chaque action."],
      ],
      question: "Comment un site sait-il qui fait une demande, et s'il doit l'accepter ?",
      recit: [
        { titre: "Trois contrôles répondent à trois questions" },
        "Être connecté ne donne pas tous les droits. Le site vérifie d'abord si la demande peut atteindre la machine, puis de qui elle vient. Il vérifie enfin si cette personne a le droit de faire cette action.",
        { cas: { titre: "La soupe de Karim", texte: "Sur un site de recettes imaginaire, l'adresse de la tarte de Léa finit par `/recettes/12`. Par curiosité, elle remplace 12 par 13 et arrive sur la soupe de Karim. Elle est connectée, avec le bon mot de passe.\n\nElle peut lire cette recette. Si elle demande à la supprimer, le site doit la reconnaître et refuser quand même." } },
        { exemple: { moule: "figure", titre: "Le chemin d'une demande", vue: troisControles() } },
        { titre: "Le pare-feu ferme les accès inutiles" },
        "Un serveur fait souvent tourner plusieurs programmes. Chacun attend les demandes derrière un numéro, son port. Un **pare-feu** laisse passer certaines demandes et bloque les autres.",
        { exemple: { moule: "table", titre: "Les règles du pare-feu", tete: ["Programme", "Port", "Depuis Internet"], lignes: [["Site chiffré", "443", "**ouvert**"], ["Base de données PostgreSQL", "5432", "fermé"], ["Tout le reste", "", "fermé"]], dit: "Le site, lui, peut toujours parler à la base : la demande vient de l'intérieur." } },
        "La règle la plus prudente ferme tous les ports, puis ouvre ceux qui sont nécessaires. La demande de Léa passe, car elle vise le port du site. Le pare-feu ne sait pas qu'elle concerne la recette de Karim.",
        { titre: "La connexion établit l'identité" },
        "Vérifier qu'une personne est bien celle qu'elle prétend être s'appelle l'**authentification**. Le mot de passe en est une preuve courante, mais le demander à chaque page serait pénible. Le serveur donne donc au navigateur un numéro secret, valable un certain temps.",
        {
          exemple: {
            moule: "pas", titre: "Léa se connecte",
            etapes: [
              { dit: "Léa envoie son adresse e-mail et son mot de passe, par une connexion chiffrée." },
              { dit: "Le serveur les vérifie, puis ouvre une **session**. Il lui attribue un long numéro tiré au hasard." },
              { dit: "Le navigateur garde ce numéro dans un **cookie**.", vue: codeVue("session=9f2c7a41e8…") },
              { dit: "À chaque page, le navigateur renvoie le cookie. Le serveur retrouve la session et reconnaît Léa." },
            ],
          },
        },
        "Le navigateur garde ce numéro dans un **cookie**, une petite note qu'il renvoie au site. Lou Montulli a proposé ce système en 1994, parce que le web ne gardait aucune mémoire d'une page à l'autre. Une personne qui volerait ce numéro pourrait se faire passer pour Léa.",
        "Le serveur ne doit pas garder les mots de passe lisibles. Il enregistre une **empreinte**, le résultat d'un calcul très difficile à inverser. À la connexion, il refait le calcul et compare.",
        { pratique: { titre: "Le mot de passe oublié", ...qcm("Un site envoie par e-mail l'ancien mot de passe d'une personne. Qu'est-ce que cela révèle ?", ["Il peut encore lire ses mots de passe", "Il enregistre seulement une empreinte", "Il n'a pas de base de données"], "À partir d'une empreinte, le site ne saurait pas retrouver le mot de passe. Il proposerait d'en choisir un nouveau.") } },
        { titre: "Les droits se vérifient à chaque action" },
        "Le serveur a reconnu Léa. Il doit encore vérifier qu'elle peut supprimer cette recette précise. Ce contrôle s'appelle l'**autorisation**.",
        { exemple: { moule: "table", titre: "La même action, trois personnes", consigne: "La demande : supprimer la recette 13, écrite par Karim.", tete: ["Qui demande ?", "Réponse"], lignes: [["Une personne non connectée", "**401** : se connecter d'abord"], ["Léa, connectée", "**403** : interdit"], ["Karim, connecté", "**200** : recette supprimée"]] } },
        "Cacher le bouton « Supprimer » ne protège pas la soupe, car la demande peut être envoyée sans lui. Le contrôle se fait sur le serveur. Les défauts de ce type occupent la première place de la liste publiée en 2025 par l'OWASP, une organisation spécialisée dans la sécurité du web.",
        { pratique: { titre: "Quel contrôle a manqué ?", ...qcm("Un client connecté change un numéro dans l'adresse et voit la facture d'un autre. Quel contrôle a été oublié ?", ["L'autorisation", "L'authentification", "Le chiffrement"], "Le site sait qui est ce client. Il n'a pas vérifié que la facture lui appartient.") } },
      ],
      retenir: "Un site vérifie une demande en plusieurs temps. Un **pare-feu** bloque d'abord les accès inutiles. Les visiteurs atteignent le site, mais pas directement sa base de données.\n\nL'**authentification** vérifie l'identité, par exemple avec un mot de passe. Le navigateur garde ensuite un numéro secret dans un **cookie**, pour que le serveur reconnaisse la personne à chaque page.\n\nL'**autorisation** vérifie les droits. Une personne connectée peut modifier ses recettes, mais pas celles des autres. Le serveur refait ce contrôle à chaque action, car un bouton caché n'empêche pas d'envoyer la demande.",
      quiz: [
        qcm("Une employée se connecte avec son vrai mot de passe et tente d'ouvrir les salaires. Le site refuse. Quel contrôle a agi ?", ["L'autorisation", "L'authentification", "Le pare-feu"], "Son identité est correcte. Ses droits ne couvrent pas cette page."),
        qcm("Une personne connectée reçoit une erreur 403. Que veut-elle dire ?", ["L'action est interdite", "Son mot de passe est faux", "La page n'existe pas"], "Le serveur a compris la demande et la refuse. Une page absente donnerait plutôt 404."),
        qcm("Une base de données est joignable depuis Internet alors que seul le site l'utilise. Que faut-il corriger ?", ["La règle du pare-feu", "Le cookie de session", "La couleur du site"], "Le port de la base peut rester fermé aux visiteurs. Le site lui parle de l'intérieur."),
        qcm("Pourquoi le navigateur renvoie-t-il le cookie de session à chaque page ?", ["Pour que le serveur reconnaisse la personne", "Pour afficher les images plus vite", "Pour changer le mot de passe en secret"], "Sans lui, le serveur ne pourrait pas relier cette demande à la connexion précédente."),
        qcm("Une base volée contient des empreintes et aucun mot de passe. Quel est l'avantage ?", ["Les mots de passe sont difficiles à retrouver", "Les voleurs ne peuvent pas ouvrir le fichier", "Les comptes sont supprimés aussitôt"], "Une empreinte s'inverse très difficilement. Un mot de passe trop courant peut quand même être deviné."),
        qcm("Le bouton « Supprimer » est caché aux visiteurs. Pourquoi contrôler encore sur le serveur ?", ["La demande peut partir sans lui", "Le bouton peut changer de couleur", "Le serveur doit dessiner la page"], "Le navigateur n'est pas le seul programme capable d'envoyer une demande."),
      ],
      rappels: [
        qcm("Dans un hôtel, un client a une vraie clé, mais elle ouvre seulement sa chambre. À quel contrôle d'un site cela ressemble-t-il ?", ["L'autorisation", "L'authentification", "Le pare-feu"], "L'autorisation décide de ce qu'une personne reconnue peut faire. L'authentification vérifie seulement qui elle est."),
        qcm("Un site reconnaît une visiteuse le lendemain, sans lui redemander son mot de passe. Qu'a gardé son navigateur ?", ["Un cookie", "Une adresse IP", "Une clé primaire"], "Le cookie contient un numéro secret que le navigateur renvoie au site à chaque page."),
      ],
      sources: [["La naissance des cookies, par Lou Montulli (en anglais)", "https://montulli.blogspot.com/2013/05/the-reasoning-behind-web-cookies.html"], ["Les cookies, par MDN", "https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Cookies"], ["Les dix risques principaux du web en 2025, par l'OWASP (en anglais)", "https://owasp.org/Top10/2025/"], ["Pare-feu", "https://fr.wikipedia.org/wiki/Pare-feu_(informatique)"]],
    },
  ],
});
