"""Vérifie une édition (français, anglais, index) avant publication : python3 outils/valider.py data/latest.json"""
import json,sys,os
d=json.load(open(sys.argv[1],encoding='utf-8'));err=[]
anglais=sys.argv[1].endswith('.en.json')
dossier=os.path.dirname(sys.argv[1]) or '.'
if not anglais:
    chemin=sys.argv[1][:-5]+'.en.json'
    if not os.path.exists(chemin): err.append('version anglaise manquante : '+chemin)
    else:
        e=json.load(open(chemin,encoding='utf-8'))
        forme=lambda x:(x.get('date'),[(a.get('id'),[p.get('type') for p in a.get('pages',[])],bool(a.get('citation')),(a.get('photo') or {}).get('url'),[s.get('url') for s in a.get('sources',[])]) for a in x.get('articles',[])])
        if forme(d)!=forme(e): err.append('la version anglaise ne correspond pas à la française')
        if '—' in json.dumps(e,ensure_ascii=False): err.append('tiret long dans la version anglaise')
    index=json.load(open(os.path.join(dossier,'index.json'),encoding='utf-8'))
    if not any(x['date']==d.get('date') and x['resume'].get('fr') and x['resume'].get('en') for x in index): err.append('édition absente de index.json')
REQUIS={'texte':['paragraphes'],'tableau':['lignes'],'etapes':['etapes'],'frise':['jalons'],'barres':['barres'],'reperes':['dates']}
for k in ('date','titre','chapo','articles'):
    if not d.get(k): err.append('champ manquant : '+k)
attendu=7 if d.get('date')<='2026-12-04' else 5
if len(d.get('articles',[]))!=attendu: err.append(f'une édition compte {attendu} articles')
HOTES=('https://commons.wikimedia.org/','https://upload.wikimedia.org/','https://assets.science.nasa.gov/','https://science.nasa.gov/','https://images-assets.nasa.gov/')
for a in d.get('articles',[]):
    i=a.get('id','?')
    for k in ('id','rubrique','titre','une','pages','sources'):
        if not a.get(k): err.append(f'{i} : champ manquant {k}')
    for p in a.get('pages',[]):
        t=p.get('type')
        if t not in REQUIS or not p.get('titre') or any(not p.get(k) for k in REQUIS.get(t,[])): err.append(f'{i} : page invalide ({t})')
    f=a.get('photo')
    if f:
        if any(not f.get(k) for k in ('url','page','credit','legende','alt')): err.append(f'{i} : photo incomplète')
        elif not all(f[k].startswith(HOTES) for k in ('url','page')): err.append(f'{i} : photo hors Wikimedia Commons ou NASA')
    c=a.get('citation')
    if c:
        if any(not c.get(k) for k in ('fr','vo','qui','contexte')): err.append(f'{i} : citation incomplète')
        elif len(c['vo'].split())>=15: err.append(f'{i} : citation de 15 mots ou plus')
    for s in a.get('sources',[]):
        if not str(s.get('url','')).startswith('https://') or not s.get('titre') or not s.get('date'): err.append(f'{i} : source incomplète')
    if '—' in json.dumps(a,ensure_ascii=False): err.append(f'{i} : tiret long')
print('\n'.join(err) or 'édition valide');sys.exit(1 if err else 0)
