# veille

Veille quotidienne tech, IA et sciences, en français. Application web installable.

## Publier une édition
Écrire `data/AAAA-MM-JJ.json` sur le modèle des éditions existantes, le copier dans `data/latest.json`, puis lancer `python3 outils/valider.py data/latest.json`.

## Règles de rédaction
Faits vérifiés sur des sources datées, primaires quand c'est possible, liées sous chaque article. Phrases directes, sans accroche ni formule de chute, sans tiret long. Chaque chiffre dit qui l'a produit. Une citation seulement si elle est réelle, intéressante, de moins de 15 mots, avec son original. Une seule citation par source.

## Types de page
`texte`, `tableau`, `etapes` (pictos : `ouvert`, `ferme`, `cle`), `frise`, `barres`, `reperes`. Choisir selon le contenu. Environ 120 mots par page.
