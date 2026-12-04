"""Vérifie le rendu : aucune page ne déborde sur un petit téléphone, aucune erreur. python3 -I outils/tester.py"""
import os,subprocess,sys,time
from playwright.sync_api import sync_playwright
racine=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen([sys.executable,'-m','http.server','8799','-d',racine],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
echec=False
try:
    with sync_playwright() as p:
        b=p.chromium.launch()
        for langue in ('fr','en'):
            for w,h in ((360,640),(1440,900)):
                c=b.new_context(viewport={'width':w,'height':h},service_workers='block');c.add_init_script(f"localStorage.setItem('langue','{langue}')")
                pg=c.new_page();err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.goto('http://localhost:8799/');pg.wait_for_timeout(1500)
                trop=pg.evaluate("[...document.querySelectorAll('.art[id]')].flatMap(a=>[...a.querySelectorAll('.page')].map((p,k)=>[a.id,k+1,p.scrollHeight-p.clientHeight]).filter(x=>x[2]>2))")
                n=pg.evaluate("document.querySelectorAll('.art[id]').length")
                print(langue,w,h,'articles',n,'débordements',trop,'erreurs',err);echec=echec or bool(trop or err or not n);c.close()
        b.close()
finally: srv.terminate()
sys.exit(1 if echec else 0)
