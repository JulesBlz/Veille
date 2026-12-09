#!/usr/bin/env python3
"""Télécharge une image libre, la réduit et la range dans img/ (WebP, 1200 px, < 200 Ko).
Usage : python3 -I outils/image.py <url-de-l-image> <AAAA-MM-JJ>-<id-article>
Affiche le chemin à mettre dans photo.url. Remplir ensuite credit, page, genre, legende, alt."""
import sys, io, os, urllib.request
from PIL import Image
if len(sys.argv)!=3: sys.exit(__doc__)
url,nom=sys.argv[1:]
if not url.startswith('https://'): sys.exit('adresse https requise')
req=urllib.request.Request(url,headers={'User-Agent':'veille-bot/1.0 (https://github.com/JulesBlz/Veille)'})
data=urllib.request.urlopen(req,timeout=30).read()
im=Image.open(io.BytesIO(data)); im=im.convert('RGB'); im.thumbnail((1200,1200))
dest=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'img',nom+'.webp')
for q in (78,70,62,54):
    im.save(dest,'WEBP',quality=q,method=6)
    if os.path.getsize(dest)<150000: break
print(f"img/{nom}.webp  {im.size[0]}x{im.size[1]}  {os.path.getsize(dest)//1024} Ko")
