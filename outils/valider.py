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
        forme=lambda x:(x.get('date'),[(a.get('id'),a.get('categorie'),[p.get('type') for p in a.get('pages',[])],bool(a.get('citation')),(a.get('photo') or {}).get('url'),[s.get('url') for s in a.get('sources',[])],[(l.get('date'),l.get('id')) for l in a.get('liens',[])]) for a in x.get('articles',[])])
        if forme(d)!=forme(e): err.append('la version anglaise ne correspond pas à la française')
        if '—' in json.dumps(e,ensure_ascii=False): err.append('tiret long dans la version anglaise')
    index=json.load(open(os.path.join(dossier,'index.json'),encoding='utf-8'))
    if not any(x['date']==d.get('date') and x['resume'].get('fr') and x['resume'].get('en') for x in index): err.append('édition absente de index.json')
REQUIS={'texte':['paragraphes'],'tableau':['lignes'],'etapes':['etapes'],'frise':['jalons'],'barres':['barres'],'reperes':['dates'],'courbe':['points','unite','legende'],'symbole':['symbole','texte'],'exemple':['code','texte']}
PICTOS={'ouvert','ferme','cle','puce','goutte','soleil','loupe','pile','fusee','atome','cellule'}
for k in ('date','titre','chapo','articles'):
    if not d.get(k): err.append('champ manquant : '+k)
fiches=[a for a in d.get('articles',[]) if a.get('categorie')=='pratique']
if len(d.get('articles',[]))-len(fiches)!=5: err.append('une édition compte 5 articles, hors fiche À essayer')
if d.get('date','')>'2026-12-04' and (len(fiches)!=1 or d['articles'][-1] is not fiches[0]): err.append('une fiche À essayer (categorie pratique), en dernier')
HOTES=('https://commons.wikimedia.org/','https://upload.wikimedia.org/','https://science.nasa.gov/','https://images.nasa.gov/','https://images-assets.nasa.gov/','https://www.esa.int/','https://www.nih.gov/','https://www.noaa.gov/','https://www.usgs.gov/','https://www.si.edu/','https://www.europeana.eu/','https://unsplash.com/','https://www.pexels.com/','https://pixabay.com/')
import os
RACINE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if not anglais and d.get('date','')>'2026-12-04':
    r=[a.get('rubrique') for a in d.get('articles',[])]
    for k in ('Intelligence artificielle','Tech'):
        if k not in r: err.append('rubrique fixe manquante : '+k)
CATEGORIES={'ia','tech','espace','sante','energie','maths','climat','biologie','materiaux','societe','economie','concept','pratique','autre'}
registre=open(os.path.join(dossier,'sujets.txt'),encoding='utf-8').read().splitlines() if os.path.exists(os.path.join(dossier,'sujets.txt')) else []
for a in d.get('articles',[]):
    if a.get('categorie') not in CATEGORIES: err.append(f"{a.get('id')} : catégorie inconnue")
    if not any(l.startswith(f"{d.get('date')} | {a.get('categorie')} | {a.get('id')} | ") for l in registre): err.append(f"{a.get('id')} : absent de sujets.txt")
def mots(o,cle=None):
    if cle in ('type','picto'): return 0
    if isinstance(o,dict): return sum(mots(v,k) for k,v in o.items())
    if isinstance(o,list): return sum(mots(v) for v in o)
    return len(o.split()) if isinstance(o,str) else 0
for a in d.get('articles',[]):
    i=a.get('id','?')
    # longueur : résumé et pages, en français, hors citation, mots définis, note et sources
    n=mots([a.get('une'),a.get('pages')])
    if a.get('categorie')=='pratique':
        if not 2<=len(a.get('pages',[]))<=3: err.append(f'{i} : la fiche compte 2 ou 3 pages')
    elif not anglais and d.get('date','')>'2026-12-04' and n<450: err.append(f'{i} : {n} mots, 450 au minimum')
    for k in ('id','rubrique','titre','une','pages','sources'):
        if not a.get(k): err.append(f'{i} : champ manquant {k}')
    for p in a.get('pages',[]):
        t=p.get('type')
        if t not in REQUIS or not p.get('titre') or any(not p.get(k) for k in REQUIS.get(t,[])): err.append(f'{i} : page invalide ({t})')
    f=a.get('photo')
    for p in a.get('pages',[]):
        if p.get('type')=='etapes' and any(e.get('picto') not in PICTOS for e in p.get('etapes',[])): err.append(f'{i} : picto inconnu')
        if p.get('type')=='courbe' and (len(p.get('points',[]))<5 or not all(len(q)==2 and all(isinstance(v,(int,float)) for v in q) for q in p.get('points',[]))): err.append(f'{i} : courbe à 5 points numériques au minimum')
        if p.get('type')=='symbole' and len(str(p.get('symbole','')))>12: err.append(f'{i} : symbole trop long (12 signes)')
    if f and d.get('date','')<'2026-12-09': pass  # anciennes éditions : photos distantes
    elif f:
        if any(not f.get(k) for k in ('url','page','credit','legende','alt')): err.append(f'{i} : photo incomplète')
        else:
            fic=os.path.join(RACINE,f['url'])
            if not f['url'].startswith('img/') or not f['url'].endswith('.webp') or not os.path.isfile(fic): err.append(f"{i} : photo absente du dépôt (attendu img/….webp, produit par outils/image.py)")
            elif os.path.getsize(fic)>200000: err.append(f'{i} : image trop lourde (200 Ko max)')
            if not f['page'].startswith(HOTES): err.append(f'{i} : page source hors des sites autorisés')
            if f.get('genre') not in ('photo','illustration'): err.append(f'{i} : photo.genre doit valoir photo ou illustration')
            elif f['genre']=='illustration' and not f['legende'].lower().startswith('illustration'): err.append(f'{i} : une illustration doit commencer sa légende par « Illustration »')
    for l in a.get('liens',[]):
        if any(not l.get(k) for k in ('date','id','titre')) or not any(r.startswith(f"{l['date']} | ") and f" | {l['id']} | " in r for r in registre) or l['date']>=d.get('date',''): err.append(f"{i} : lien vers un article antérieur introuvable dans sujets.txt ({l.get('date')} {l.get('id')})")
    c=a.get('citation')
    if c:
        if any(not c.get(k) for k in ('fr','vo','qui','contexte')): err.append(f'{i} : citation incomplète')
        elif len(c['vo'].split())>=15: err.append(f'{i} : citation de 15 mots ou plus')
    for s in a.get('sources',[]):
        if not str(s.get('url','')).startswith('https://') or not s.get('titre') or not s.get('date'): err.append(f'{i} : source incomplète')
    if '—' in json.dumps(a,ensure_ascii=False): err.append(f'{i} : tiret long')
print('\n'.join(err) or 'édition valide');sys.exit(1 if err else 0)
