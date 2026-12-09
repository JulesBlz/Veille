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

## Fil rouge
Quand un article reprend un sujet déjà traité (cherche dans `data/sujets.txt`), il porte un champ `liens` : liste de `{"date":"AAAA-MM-JJ","id":"…","titre":"…"}` désignant les articles antérieurs (titre dans la langue du fichier). Ils apparaissent dans « Sources et notes », section « Plus tôt sur ce sujet ». Seulement si le lien est réel et utile ; la date et l'id doivent exister dans `sujets.txt`. Pas de lien, pas de champ.

## Photos
On cherche une image pour chaque article (hors fiche « À essayer »), placée au-dessus du titre sur la couverture. Jamais obligatoire : le sujet prime, et un article sans image est acceptable. Ne jamais changer de sujet à cause d'une image.

Sources autorisées, et seulement elles : Wikimedia Commons, NASA, ESA, NIH, NOAA, USGS, Smithsonian, Europeana (domaine public ou licence libre), Unsplash, Pexels, Pixabay (leur licence gratuite). Jamais l'image d'un article de presse, d'un réseau social ou d'un site d'entreprise, même si l'article la montre : elle est protégée. Lire la page de l'image pour vérifier licence, auteur et contenu ; ne jamais deviner une adresse. Pas de photo de personne reconnaissable.

Ordre de préférence : (1) une image qui montre vraiment le sujet (l'objet, le lieu, l'instrument, l'organisme) ; (2) à défaut, une belle image d'ambiance proche du sujet, déclarée `"genre":"illustration"` avec une légende qui commence par « Illustration » pour ne pas faire croire que c'est l'image de l'événement. Une vue d'artiste est aussi une illustration. Choisir une image nette, sobre, belle.

Méthode avant de renoncer : chercher l'objet ou le lieu concret du sujet, pas le titre de l'actualité ; regarder les images de la page Wikipédia ou Commons du sujet ; photothèque NASA pour l'espace, la physique et le climat ; essayer au moins quatre requêtes différentes en français et en anglais, puis une banque libre pour l'illustration.

Fichier : ne jamais appeler l'image chez son hébergeur. La télécharger avec `python3 -I outils/image.py <url de l'image> <date>-<id article>` (réduite en WebP, rangée dans `img/`, moins de 200 Ko), puis la commiter avec l'édition. Si le téléchargement est bloqué par le réseau, pas d'image, et le dire dans le compte rendu.

Champ `photo` de l'article : `url` (le chemin `img/….webp` affiché par l'outil), `page` (page de l'image sur le site source), `credit` (auteur, licence), `genre` (`photo` ou `illustration`), `legende`, `alt`. Les trois derniers sont traduits en anglais.

## Types de page
`texte`, `tableau`, `etapes` (pictos : `ouvert`, `ferme`, `cle`, `puce`, `goutte`, `soleil`, `loupe`, `pile`, `fusee`, `atome`, `cellule`), `frise`, `barres`, `reperes`, `courbe` (`unite`, `points` : paires `[nombre en abscisse, valeur]`, par exemple des années, `legende`), `exemple` (`code` : texte à recopier tel quel, 400 caractères au plus, `texte` qui dit ce qu'il fait), `symbole` (`symbole` : un chiffre clé ou un signe de 12 caractères au plus, `texte` qui l'explique). Choisir selon le contenu. 3 étapes au plus par page.

Chaque article : `une` (résumé court), 4 à 6 pages, au moins 450 mots en français (résumé et pages, hors citation, note et sources) et au maximum environ 120 mots par page pour tenir sur un petit écran. La longueur vient de contexte, d'explications et d'exemples utiles, jamais de répétitions. Voir `data/latest.json` comme modèle de format.
