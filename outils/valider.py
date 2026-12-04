"""Vérifie une édition avant publication : python3 outils/valider.py data/latest.json"""
import json,sys
d=json.load(open(sys.argv[1],encoding='utf-8'));err=[]
REQUIS={'texte':['paragraphes'],'tableau':['lignes'],'etapes':['etapes'],'frise':['jalons'],'barres':['barres'],'reperes':['dates']}
for k in ('date','titre','chapo','articles'):
    if not d.get(k): err.append('champ manquant : '+k)
for a in d.get('articles',[]):
    i=a.get('id','?')
    for k in ('id','rubrique','titre','une','pages','sources'):
        if not a.get(k): err.append(f'{i} : champ manquant {k}')
    for p in a.get('pages',[]):
        t=p.get('type')
        if t not in REQUIS or not p.get('titre') or any(not p.get(k) for k in REQUIS.get(t,[])): err.append(f'{i} : page invalide ({t})')
    c=a.get('citation')
    if c:
        if any(not c.get(k) for k in ('fr','vo','qui','contexte')): err.append(f'{i} : citation incomplète')
        elif len(c['vo'].split())>=15: err.append(f'{i} : citation de 15 mots ou plus')
    for s in a.get('sources',[]):
        if not str(s.get('url','')).startswith('https://') or not s.get('titre') or not s.get('date'): err.append(f'{i} : source incomplète')
    if '—' in json.dumps(a,ensure_ascii=False): err.append(f'{i} : tiret long')
print('\n'.join(err) or 'édition valide');sys.exit(1 if err else 0)
