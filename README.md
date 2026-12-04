# veille

Veille quotidienne tech, IA et sciences, en français et en anglais. Application web installable.

## Publier une édition
1. Écrire `data/AAAA-MM-JJ.json` sur le modèle des éditions existantes et le copier dans `data/latest.json`.
2. Écrire sa version anglaise `data/AAAA-MM-JJ.en.json` (même structure, mêmes sources) et la copier dans `data/latest.en.json`. En anglais, `citation.fr` reprend la citation originale.
3. Ajouter l'édition en tête de `data/index.json` : `{"date": "AAAA-MM-JJ", "resume": {"fr": chapo, "en": chapo anglais}}`. Ne jamais supprimer les anciennes éditions.
4. Lancer `python3 outils/valider.py data/latest.json`.

## Règles de rédaction
Faits vérifiés sur des sources datées, primaires quand c'est possible, liées sous chaque article. Phrases directes, sans accroche ni formule de chute, sans tiret long. Chaque chiffre dit qui l'a produit. Une citation seulement si elle est réelle, intéressante, de moins de 15 mots, avec son original. Une seule citation par source.

## Types de page
`texte`, `tableau`, `etapes` (pictos : `ouvert`, `ferme`, `cle`), `frise`, `barres`, `reperes`. Choisir selon le contenu. Environ 120 mots par page.
