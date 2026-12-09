# veille

Veille quotidienne tech, IA et sciences, en français et en anglais. Application web installable.

## Publier une édition
1. Écrire `data/AAAA-MM-JJ.json` sur le modèle des éditions existantes et le copier dans `data/latest.json`.
2. Écrire sa version anglaise `data/AAAA-MM-JJ.en.json` (même structure, mêmes sources) et la copier dans `data/latest.en.json`. En anglais, `citation.fr` reprend la citation originale.
3. Ajouter l'édition en tête de `data/index.json` : `{"date": "AAAA-MM-JJ", "resume": {"fr": chapo, "en": chapo anglais}}`. Ne jamais supprimer les anciennes éditions.
4. Donner à chaque article un champ `categorie`, identique dans les deux langues, parmi `ia`, `tech`, `espace`, `sante`, `energie`, `maths`, `climat`, `biologie`, `materiaux`, `societe`, `economie`, `concept`, `pratique`, `autre`.
5. Ajouter à la fin de `data/sujets.txt` une ligne par article : `AAAA-MM-JJ | categorie | id | titre français`.
6. Faire relire l'édition par un second lecteur qui n'a pas participé à la rédaction : chaque chiffre, date, nom, citation et lien est comparé à sa source ; ce qui ne se confirme pas est corrigé ou retiré.
7. Lancer `python3 outils/valider.py data/latest.json` puis `python3 -I outils/tester.py`.

## Ligne éditoriale
Une édition par jour : 5 articles et une fiche « À essayer », environ 12 minutes de lecture. Culture générale tech, IA et sciences, pour un lecteur curieux et non spécialiste : des idées larges et de grandes avancées, le technique seulement quand il s'explique simplement. Chaque édition comprend, dans cet ordre :
- un article `Intelligence artificielle` ;
- un article `Tech` : une avancée ou une nouveauté technologique hors IA (puces, réseaux, sécurité, robotique, batteries, internet, appareils...) ;
- trois articles au choix selon l'actualité (espace, santé, énergie, mathématiques, climat, biologie, matériaux, société, économie...), de domaines différents et variés d'un jour à l'autre.

Un article `Le concept`, qui explique de zéro une notion durable, ou `Économie` (entreprise, levée de fonds, vocabulaire expliqué à un débutant) peut occuper une des trois places libres quand le sujet le mérite. Aucun des deux n'est obligatoire. La rubrique des deux articles fixes s'écrit exactement comme ci-dessus (`Artificial intelligence` et `Tech` en anglais).

Le lecteur retient difficilement : chaque article redonne le contexte, définit ses termes dans `mots` et ne suppose pas les éditions précédentes lues. Aucun sujet ni concept déjà traité, sauf fait nouveau important : lire `data/sujets.txt`, le registre, plutôt que les anciennes éditions (n'en ouvrir une qu'en cas de doute, ou comme modèle). La `note` dit ce qui n'a pas pu être vérifié et d'où vient un possible biais. Quand l'article concerne Anthropic, dire que la veille est rédigée par Claude, développé par Anthropic.

## Fiche « À essayer »
En plus des cinq articles et toujours en dernier, une fiche courte qui apprend à faire une chose avec l'IA, nouvelle ou non. Rubrique `À essayer` (`Try it` en anglais), `categorie` `pratique`, 2 ou 3 pages (environ 200 à 300 mots) : à quoi ça sert dans un cas concret, comment faire avec un exemple à recopier (page `exemple`), puis les limites et ce qu'il faut pour y accéder (abonnement, outil, version). Alterner d'un jour à l'autre entre Claude Code ou un autre produit Anthropic, et l'IA en général (techniques de demande, vérification, autres outils) : la veille est rédigée par Claude, elle ne doit pas devenir une vitrine, et la `note` le rappelle quand la fiche porte sur un produit Anthropic. Chaque fonction, commande et réglage est vérifié le jour même dans la documentation officielle (pour Anthropic : docs.claude.com, code.claude.com, support.claude.com, anthropic.com), liée dans `sources` ; ne rien écrire de mémoire. Jamais de commande qui supprime des données, installe depuis une source non officielle, désactive une protection ou demande de coller une clé secrète. Ne pas reprendre un geste déjà présent dans `data/sujets.txt`.

## Règles de rédaction
Faits vérifiés sur des sources datées, primaires quand c'est possible, liées sous chaque article. Phrases directes, sans accroche ni formule de chute, sans tiret long. Chaque chiffre dit qui l'a produit. Une citation seulement si elle est réelle, intéressante, de moins de 15 mots, avec son original. Une seule citation par source.

Points de départ utiles : sources primaires (revues, agences, annonces officielles), Nature Briefing, Quanta Magazine, Import AI. Vérifier la date de chaque information.

## Médias
Aucun minimum : un article peut n'être que du texte. Un média n'est ajouté que s'il porte une information précise et riche en données, qu'une phrase dirait moins bien. Préférer une courbe d'au moins 5 points (davantage si la source les donne), un tableau chiffré à plusieurs lignes ou des barres comparant plusieurs valeurs. Toujours indiquer l'unité, la période, et dans `legende` qui a produit les chiffres. Chaque valeur vient d'une source lue ; ne jamais estimer ni compléter une série, ne comparer qu'une même grandeur mesurée de la même façon. Éviter les pages de pictogrammes et les grands chiffres isolés : seulement s'ils expliquent un mécanisme ou donnent un ordre de grandeur que le reste ne montre pas.

## Photos
On cherche une photo pour chaque article (hors fiche « À essayer »), placée au-dessus du titre sur la couverture. Ce n'est jamais obligatoire : le sujet prime, et un article sans photo est parfaitement acceptable. Champ `photo` de l'article : `url` (fichier image), `page` (page qui décrit l'image), `credit`, `legende`, `alt`, les trois derniers traduits en anglais. Uniquement Wikimedia Commons (domaine public, CC0, CC BY, CC BY-SA, licence nommée dans le crédit) ou NASA. Lire la page de l'image pour vérifier licence, auteur et sujet ; ne jamais deviner une adresse. Choisir une image nette, belle et en rapport direct avec le sujet : mieux vaut une image sobre et exacte (lieu, instrument, organisme, objet) qu'une image décorative. Pas de photo de personne reconnaissable. Une vue d'artiste ou une illustration est annoncée comme telle dans la légende. Méthode, avant de renoncer : (1) chercher sur Wikimedia Commons l'objet ou le lieu concret du sujet (instrument, site, organisme, bâtiment, paysage, espèce, molécule, type de machine), pas le titre de l'actualité ; (2) ouvrir la page Wikipédia ou Commons du sujet et regarder ses images ; (3) pour l'espace, la physique et le climat, la photothèque de la NASA ; (4) essayer au moins quatre requêtes différentes, en français et en anglais, avant de conclure qu'il n'y a rien. Une image générique mais exacte (un centre de données pour un article sur le cloud, une grotte pour un site préhistorique) vaut mieux que pas d'image. Si malgré cela aucune image sûre et pertinente n'existe, pas de photo : ne jamais changer de sujet à cause d'une image, ni forcer une image douteuse ou décorative.

## Types de page
`texte`, `tableau`, `etapes` (pictos : `ouvert`, `ferme`, `cle`, `puce`, `goutte`, `soleil`, `loupe`, `pile`, `fusee`, `atome`, `cellule`), `frise`, `barres`, `reperes`, `courbe` (`unite`, `points` : paires `[nombre en abscisse, valeur]`, par exemple des années, `legende`), `exemple` (`code` : texte à recopier tel quel, 400 caractères au plus, `texte` qui dit ce qu'il fait), `symbole` (`symbole` : un chiffre clé ou un signe de 12 caractères au plus, `texte` qui l'explique). Choisir selon le contenu. 3 étapes au plus par page.

Chaque article : `une` (résumé court), 4 à 6 pages, au moins 450 mots en français (résumé et pages, hors citation, note et sources) et au maximum environ 120 mots par page pour tenir sur un petit écran. La longueur vient de contexte, d'explications et d'exemples utiles, jamais de répétitions. Voir `data/latest.json` comme modèle de format.
