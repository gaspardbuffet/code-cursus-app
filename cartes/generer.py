"""Vérifie les cartes, puis écrit donnees/cartes.json (lu par l'app) et docs/cartes.md (à lire).

Une ligne de cartes.txt : nom|phrase|étiquettes|nom anglais|phrase anglaise
Un titre est un seul nom, au singulier, sans parenthèses ni article : le sigle s'il est courant, sinon le mot
le plus utilisé. L'autre mot peut aller dans la phrase. Une carte = une notion : jamais « X et Y ».
La phrase dit d'abord ce
que la chose est, pour elle-même, et non ce qu'elle a inspiré ou une remarque à son sujet.
Une ligne de sigles.txt : sigle|développé français, vide si c'est l'anglais|développé anglais
(« ChatGPT=GPT » : le mot ChatGPT contient le sigle GPT)
Une carte développée : developpees/<id>.fr.html et <id>.en.html
Lancer : python3 cartes/generer.py
"""
import collections, json, pathlib, re, sys, unicodedata

ICI = pathlib.Path(__file__).parent
DOCS = ICI.parent / "docs"


def simple(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))


def ident(s):
    s = s.replace("œ", "oe").replace("#", "-diese").replace("++", "-plus-plus")
    return re.sub("[^a-z0-9]+", "-", simple(s)).strip("-")


EXPRESSIONS = {"Disagree and commit"}  # une seule notion, malgré « and »
cartes = []
for n, ligne in enumerate((ICI / "cartes.txt").read_text().splitlines(), 1):
    champs = [c.strip() for c in ligne.split("|")]
    if len(champs) != 5 or not all(champs):
        sys.exit(f"cartes.txt:{n} : il faut cinq champs : {ligne}")
    nom, phrase, tags, en, en_phrase = champs
    if nom not in EXPRESSIONS and re.search(r"[(,]| et | and ", nom + "|" + en):
        sys.exit(f"cartes.txt:{n} : une carte = une notion, sans « et » ni parenthèses : {nom} / {en}")
    cartes.append((ident(nom), nom, phrase, [t.strip() for t in tags.split(",")], en, en_phrase))

doublons = [i for i, c in collections.Counter(c[0] for c in cartes).items() if c > 1]
if doublons:
    sys.exit(f"Cartes en double : {doublons}")

sigles = {}
for ligne in (ICI / "sigles.txt").read_text().splitlines():
    mot, fr, en = ligne.split("|")
    mot, _, sigle = mot.partition("=")
    sigles[mot] = (sigle or mot, fr, en)

CONNUS = {"IA", "AI", "ELIZA"}  # compris de tous, ou simple prénom : pas de forme complète
inconnus = set()


def developpe(nom, phrase, langue):
    """Les sigles d'une carte, sauf ceux que son nom ou sa phrase écrit déjà en entier."""
    vus, texte = [], simple(nom + " " + phrase).replace("-", " ")
    for mot in re.findall(r"[^\W_]+", nom + " " + phrase):
        cle = mot if mot in sigles else mot.removesuffix("s")
        if cle not in sigles:
            if re.search("[A-Z]{2}", mot) and mot not in CONNUS and not re.fullmatch("[IVX]+ᵉ?", mot):
                inconnus.add(mot)
            continue
        sigle, fr, en = sigles[cle]
        entier = fr if langue == "fr" and fr else en
        ligne = [sigle, entier, "en" if langue == "fr" and not fr else ""]
        if simple(entier).replace("-", " ") not in texte and ligne not in vus:
            vus.append(ligne)
    return vus


doublons = [n for n, c in collections.Counter(c[4].lower() for c in cartes).items() if c > 1]
if doublons:
    sys.exit(f"Titres anglais en double : {doublons}")

tags = collections.Counter(t for c in cartes for t in c[3])
lignes = [
    "# Les cartes", "",
    f"{len(cartes)} cartes à plat, par ordre alphabétique. Fichier écrit par `cartes/generer.py` : modifier `cartes/cartes.txt`.", "",
    "**Étiquettes** : " + ", ".join(f"{t} ({n})" for t, n in sorted(tags.items(), key=lambda x: simple(x[0]))) + ".", "",
    "| Carte | En une phrase | Étiquettes | En anglais |", "|---|---|---|---|",
]
lignes += [f"| {nom} | {phrase} | {', '.join(t)} | {en} |" for _, nom, phrase, t, en, _ in sorted(cartes, key=lambda c: simple(c[1]))]
lignes += [
    "", "## Sources consultées", "",
    "Les noms de notions ont été comparés à des listes extérieures. Les phrases sont écrites pour ce projet et restent à vérifier une par une quand chaque carte sera développée.", "",
    "- [roadmap.sh](https://roadmap.sh) : parcours front-end, back-end, DevOps, IA, sécurité, conception de systèmes, architecte logiciel, informatique, produit, UX, jeu vidéo et blockchain",
    "- [Glossaire MDN](https://developer.mozilla.org/en-US/docs/Glossary) : web",
    "- [Glossaire du machine learning de Google](https://developers.google.com/machine-learning/glossary) : IA et données",
    "- Glossaires de Wikipédia en anglais : informatique, matériel, physique, biologie, branches des mathématiques", "",
]
(DOCS / "cartes.md").write_text("\n".join(lignes))

ids, developpees = {c[0] for c in cartes}, []
for f in sorted((ICI / "developpees").glob("*.fr.html")):
    i = f.name.removesuffix(".fr.html")
    tout = f.read_text() + (f.parent / f"{i}.en.html").read_text()
    faux = {i, *re.findall('data-carte="([^"]*)"', tout), *" ".join(re.findall('data-voir="([^"]*)"', tout)).split()} - ids
    if faux:
        sys.exit(f"{f.name} : cartes inconnues : {faux}")
    developpees.append(i)

# Une carte par ligne, pour que les différences se lisent dans git
lignes = ",\n".join(
    json.dumps([i, nom, phrase, t, en, ep, developpe(nom, phrase, "fr"), developpe(en, ep, "en")], ensure_ascii=False)
    for i, nom, phrase, t, en, ep in cartes)
sortie = ICI.parent / "donnees" / "cartes.json"
sortie.parent.mkdir(exist_ok=True)
sortie.write_text(f'{{"developpees": {json.dumps(developpees)},\n"cartes": [\n{lignes}\n]}}\n')
print(len(cartes), "cartes, dont", len(developpees), "développées")
if inconnus:
    print("Sigles à ajouter dans sigles.txt :", ", ".join(sorted(inconnus)))
