# veille

Veille quotidienne tech, IA et sciences, en français et en anglais. Application web installable.

## Publier une édition
1. Écrire `data/AAAA-MM-JJ.json` sur le modèle des éditions existantes et le copier dans `data/latest.json`.
2. Écrire sa version anglaise `data/AAAA-MM-JJ.en.json` (même structure, mêmes sources) et la copier dans `data/latest.en.json`. En anglais, `citation.fr` reprend la citation originale.
3. Ajouter l'édition en tête de `data/index.json` : `{"date": "AAAA-MM-JJ", "resume": {"fr": chapo, "en": chapo anglais}}`. Ne jamais supprimer les anciennes éditions.
4. Lancer `python3 outils/valider.py data/latest.json` puis `python3 -I outils/tester.py`.

## Ligne éditoriale
Une édition par jour, 7 articles, environ 12 minutes de lecture. Culture générale tech, IA et sciences, pour un lecteur curieux et non spécialiste : des idées larges et de grandes avancées, le technique seulement quand il s'explique simplement. Chaque édition comprend :
- au moins un article sur l'IA ;
- un article `Le concept`, qui explique de zéro une notion durable, si possible liée à l'actualité du jour ;
- un article `Économie` (entreprise, levée de fonds), avec le vocabulaire expliqué à un débutant ;
- quatre sujets dans des domaines variés (espace, santé, énergie, mathématiques, climat, biologie, matériaux, société...), sans deux fois le même domaine.

Le lecteur retient difficilement : chaque article redonne le contexte, définit ses termes dans `mots` et ne suppose pas les éditions précédentes lues. Aucun sujet ni concept déjà traité, sauf fait nouveau important (lire les anciennes éditions dans `data/`). La `note` dit ce qui n'a pas pu être vérifié et d'où vient un possible biais. Quand l'article concerne Anthropic, dire que la veille est rédigée par Claude, développé par Anthropic.

## Règles de rédaction
Faits vérifiés sur des sources datées, primaires quand c'est possible, liées sous chaque article. Phrases directes, sans accroche ni formule de chute, sans tiret long. Chaque chiffre dit qui l'a produit. Une citation seulement si elle est réelle, intéressante, de moins de 15 mots, avec son original. Une seule citation par source.

Points de départ utiles : sources primaires (revues, agences, annonces officielles), Nature Briefing, Quanta Magazine, Import AI. Vérifier la date de chaque information.

## Types de page
`texte`, `tableau`, `etapes` (pictos : `ouvert`, `ferme`, `cle`), `frise`, `barres`, `reperes`. Choisir selon le contenu. Environ 120 mots par page.

Chaque article : `une` (résumé court), 3 à 5 pages, et au maximum environ 120 mots par page pour tenir sur un petit écran. Voir `data/2026-12-04.json` comme modèle.
