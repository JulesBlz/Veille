const lire=(s,k)=>{try{return window[s].getItem(k)}catch(e){return null}},noter=(s,k,v)=>{try{window[s].setItem(k,v)}catch(e){}};
const langue=lire('localStorage','langue')==='en'?'en':'fr',en=langue==='en';
document.documentElement.lang=langue;
const demande=new URLSearchParams(location.search).get('ed'),edition=/^\d{4}-\d{2}-\d{2}$/.test(demande)?demande:null;
const T=en?{menu:'Menu',editions:'Editions',langue:'Language',fermer:'Close',sources:'Sources and notes',aime:'Like',naime:'Dislike',a:' to ',mot:': ',page:'Page ',articles:'Articles',retard:'No new edition has arrived. The latest one is from ',copier:'Copy',copie:'Copied',nocopie:'Select the text to copy it',avant:'Previous page',apres:'Next page',mots:'Words',note:'Worth knowing',
 suite:'Earlier editions will appear here as new ones are published.',panne:'This edition is unavailable. Check your connection, then reopen the app.',liste:'The list of editions is unavailable offline.',garder:'Save',favoris:'Saved',aucunfav:'Tap the bookmark under an article to keep it here.',chercher:'Search all editions',aucun:'No result.',lies:'Earlier articles on this topic'}
:{menu:'Menu',editions:'Éditions',langue:'Langue',fermer:'Fermer',sources:'Sources et notes',aime:'J’aime',naime:'Je n’aime pas',a:' à ',mot:' : ',page:'Page ',articles:'Articles',retard:'La nouvelle édition n’est pas arrivée. La dernière date du ',copier:'Copier',copie:'Copié',nocopie:'Sélectionne le texte pour le copier',avant:'Page précédente',apres:'Page suivante',mots:'Les mots',note:'À savoir',
 suite:'Les éditions précédentes s’ajouteront ici au fil des publications.',panne:'Édition indisponible. Vérifie ta connexion puis rouvre l’application.',liste:'La liste des éditions est indisponible hors ligne.',garder:'Garder',favoris:'Gardés',aucunfav:'Touche le signet sous un article pour le garder ici.',chercher:'Chercher dans toutes les éditions',aucun:'Aucun résultat.',lies:'Plus tôt sur ce sujet'};
const jour=(iso,o)=>new Intl.DateTimeFormat(en?'en-GB':'fr-FR',{...o,timeZone:'UTC'}).format(new Date(iso+'T00:00:00Z'));
const $=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};
const nombre=n=>n.toLocaleString(langue);

// un panneau repart d'où il vient avant de se fermer (croix, Échap, clic à côté)
const croix=()=>{const b=$('button','burger',$('i'),$('i'),$('i'));b.setAttribute('aria-label',T.fermer);return b};
const fermable=(d,b)=>{let sortie;
 const replier=()=>{if(!d.open||sortie)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return d.close();d.classList.add('sort');sortie=setTimeout(()=>{sortie=0;d.close();d.classList.remove('sort')},260)};
 b.onclick=replier;d.addEventListener('cancel',e=>{e.preventDefault();replier()});
 d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&e.detail&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top))replier()};
 return replier};

// menu latéral : éditions et langue
const bouton=$('button','burger',$('i'),$('i'),$('i'));bouton.setAttribute('aria-label',T.menu);bouton.setAttribute('aria-haspopup','dialog');
document.querySelector('header .droite').append(bouton);
const menu=$('dialog'),liste=$('nav'),clore=croix();menu.id='menu';menu.setAttribute('aria-label',T.menu);menu.tabIndex=-1;liste.setAttribute('aria-label',T.editions);
const choix=[['fr','Français'],['en','English']].map(([code,nom])=>{const b=$('button','',$('i'),nom);b.lang=code;b.setAttribute('aria-pressed',code===langue);
 b.onclick=()=>{if(code===langue)return replier();noter('localStorage','langue',code);
  const a=[...document.querySelectorAll('.art[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight*.4).pop();if(a)noter('sessionStorage','reprise',a.id);location.reload()};return b});
// favoris et recherche : tout reste sur l'appareil
const favoris=()=>{try{return JSON.parse(lire('localStorage','favoris')||'[]')}catch(e){return[]}};
const voir=(date,id)=>{noter('sessionStorage','reprise',id);location.href='?ed='+date};
const ligneArt=(date,id,titre,sous)=>{const l=$('a','entree',$('b','',titre),$('span','s',sous));l.href='?ed='+date;l.onclick=e=>{e.preventDefault();voir(date,id)};return l};
const zoneFav=$('div'),zoneRech=$('div'),champ=$('input');
champ.type='search';champ.placeholder=T.chercher;champ.setAttribute('aria-label',T.chercher);champ.autocomplete='off';
const rafraichirFav=()=>{const f=favoris();zoneFav.replaceChildren(...(f.length?f.map(x=>ligneArt(x.date,x.id,x.titre,jour(x.date,{day:'numeric',month:'long',year:'numeric'}))):[$('p','s',T.aucunfav)]))};
const plat=(o,r=[])=>{if(typeof o==='string')r.push(o);else if(Array.isArray(o))o.forEach(x=>plat(x,r));else if(o&&typeof o==='object')for(const k in o)if(k!=='sources'&&k!=='photo'&&k!=='url')plat(o[k],r);return r};
const nu=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let corpus=null;
const charger=()=>corpus||(corpus=fetch('data/index.json').then(r=>r.json()).then(l=>Promise.all(l.map(e=>fetch('data/'+e.date+(en?'.en':'')+'.json').then(r=>r.ok?r.json():null).catch(()=>null)))).then(eds=>eds.filter(Boolean).flatMap(d=>d.articles.map(a=>({date:d.date,id:a.id,titre:a.titre,rubrique:a.rubrique,texte:nu(plat([a.titre,a.une,a.pages,a.mots,a.note,a.citation]).join(' '))})))).catch(()=>{corpus=null;return[]}));
let attente;
champ.oninput=()=>{clearTimeout(attente);attente=setTimeout(async()=>{const mots=nu(champ.value).split(/\s+/).filter(m=>m.length>1);if(!mots.length)return zoneRech.replaceChildren();
 const tout=await charger(),r=tout.filter(a=>mots.every(m=>a.texte.includes(m))).sort((x,y)=>y.date.localeCompare(x.date)).slice(0,20);
 zoneRech.replaceChildren(...(r.length?r.map(a=>ligneArt(a.date,a.id,a.titre,jour(a.date,{day:'numeric',month:'long'})+' · '+a.rubrique)):[$('p','s',T.aucun)]))},180)};
rafraichirFav();
menu.append($('div','tete',$('span','nom','veille',$('i')),clore),champ,zoneRech,$('h2','',T.favoris),zoneFav,$('h2','',T.editions),liste,$('h2','',T.langue),$('div','langues',...choix));
document.body.append(menu);
const replier=fermable(menu,clore);
bouton.onclick=()=>{rafraichirFav();menu.showModal();menu.focus()};
fetch('data/index.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(l=>{
 l.sort((x,y)=>y.date.localeCompare(x.date));
 const mois=new Map();
 l.forEach((e,k)=>{const lien=$('a','',$('i'),$('div','',$('b','',jour(e.date,{day:'numeric',month:'long'})),$('span','s',e.resume[langue])));
  lien.href=k?'?ed='+e.date:'./';const ici=edition?e.date===edition:!k;if(ici)lien.setAttribute('aria-current','page');
  const cle=e.date.slice(0,7);if(!mois.has(cle)){const m=$('details','',$('summary','s',jour(cle+'-01',{month:'long',year:'numeric'})));m.open=!mois.size;m.style.setProperty('--k',mois.size+1);mois.set(cle,m);liste.append(m)}
  const m=mois.get(cle);if(ici)m.open=true;m.append(lien)});
 if(l.length<2)liste.append($('p','s',T.suite))}).catch(()=>liste.append($('p','s',T.liste)));

// décompte des pouces par catégorie, conservé sur l'appareil ; rien ne s'en sert pour l'instant
const noterAvis=(cle,categorie,v)=>{let j={};try{j=JSON.parse(lire('localStorage','avis-journal'))||{}}catch(e){}
 if(v===null)delete j[cle];else j[cle]={c:categorie,v};
 const stats={};Object.values(j).forEach(x=>{const s=stats[x.c]||(stats[x.c]={aime:0,naimepas:0});s[x.v?'naimepas':'aime']++});
 noter('localStorage','avis-journal',JSON.stringify(j));noter('localStorage','avis-stats',JSON.stringify(stats))};

const afficher=N=>{
document.getElementById('date').textContent=en?jour(N.date,{day:'numeric',month:'short'}):N.date.slice(8)+'.'+N.date.slice(5,7);

const typo=s=>s.replace(/(\p{L})-(?=\p{L})/gu,'$1-\u2060').replace(/'/g,'’').replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»').replace(/(\d) (?=\d{3}|%|€|km|kg|h\b|milliards|billion|million)/g,'$1\u00a0').replace(/ ([?!;])/g,' $1').replace(/ :/g,' :');
const P=(t,c)=>$('p',c||'',typo(t)),lab=t=>P(t,'s'),H3=t=>$('h3','',typo(t));
const fil=document.getElementById('fil');
const page=(c,...k)=>$('section','page '+c,...k);
fil.append($('article','art couv',$('h2','',typo(N.titre)),$('p','s',typo(N.chapo))));
// après 8 h, une dernière édition d'hier signale une publication manquée ; plus ancienne, à toute heure
if(!edition){const h=new Date(),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const attendue=iso(new Date(h.getFullYear(),h.getMonth(),h.getDate()-(h.getHours()<8?1:0)));
 if(N.date<attendue)fil.firstChild.append($('p','s retard',$('i'),typo(T.retard+jour(N.date,{day:'numeric',month:'long'})+'.')))}
const R='#d7261e';
const rc=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'currentColor')+'"/>';
const anse=d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="5"/>';
const AP={ouvert:anse('M18 28V9h20v9')+rc(10,25,36,25)+rc(25,34,6,6,R),ferme:anse('M18 28V9h20v19')+rc(10,25,36,25)+rc(25,34,6,6,R),
 puce:rc(15,15,26,26)+[19,27,35].map(v=>rc(v,6,3,7)+rc(v,43,3,7)+rc(6,v,7,3)+rc(43,v,7,3)).join('')+rc(24,24,8,8,R),
 goutte:'<path d="M28 5C28 5 12 25 12 36a16 15 0 0 0 32 0C44 25 28 5 28 5z" fill="currentColor"/>'+rc(25,34,6,6,R),
 soleil:rc(18,18,20,20)+rc(25,4,6,9)+rc(25,43,6,9)+rc(4,25,9,6)+rc(43,25,9,6)+rc(25,25,6,6,R),
 loupe:'<circle cx="23" cy="23" r="14" fill="none" stroke="currentColor" stroke-width="7"/><path d="M33 33l16 16" stroke="'+R+'" stroke-width="7"/>',
 pile:rc(6,18,40,22)+rc(46,24,5,10)+rc(11,23,12,12,R),
 fusee:'<path d="M28 3c9 8 11 19 9 34H19C17 22 19 11 28 3z" fill="currentColor"/><path d="M19 27L9 43h10zM37 27l10 16H37z" fill="currentColor"/>'+rc(24,41,8,11,R)+rc(25,18,6,6,'#fff'),
 atome:rc(21,21,14,14,R)+rc(24,3,8,8)+rc(5,40,8,8)+rc(43,40,8,8),
 cellule:'<circle cx="28" cy="28" r="21" fill="none" stroke="currentColor" stroke-width="6"/>'+rc(23,23,11,11,R),
 cle:rc(4,18,20,20)+rc(10,24,8,8,'#fff')+rc(24,25,28,6)+rc(38,31,5,9,R)+rc(47,31,5,7,R),signet:'<path d="M14 5h28v47L28 39 14 52z" fill="currentColor"/>',pouce:rc(6,25,9,25)+'<path d="M19 25h5l8-19h7v15h13l-5 29H19z" fill="currentColor"/>'};
const picto=(nom,taille,delai)=>{const s=$('span','picto');if(delai!==undefined)s.style.setProperty('--d',delai+'s');s.innerHTML='<svg width="'+taille+'" height="'+taille+'" viewBox="0 0 56 56" aria-hidden="true">'+AP[nom]+'</svg>';return s};
const ligne=l=>$('div','ligne',$('div','',$('b','',l.nom),lab(l.role)),$('span','s etat'+(l.marque?' oui':''),$('i'),l.etat));
const etape=(e,i)=>$('div','etape',AP[e.picto]?picto(e.picto,52,.25+i*.35):$('span'),$('div','',$('b','',typo(e.titre)),lab(e.texte)));
const jalon=(j,fin)=>{const e=$('div',j.ici?'ici':'',$('i'),$('b','',j.date),$('span','s',typo(j.texte)));e.style.top='calc((100% - 16px) * '+j.mois/fin+')';e.style.setProperty('--d',(.3+j.mois/fin*1.3)+'s');return e};
const barre=(b,m)=>{const x=$('i'),y=$('i');x.style.width=b.min/m*100+'%';y.style.width=(b.max-b.min)/m*100+'%';return $('div','barre'+(b.ici?' ici':''),lab(b.label),$('div','chiffre',b.min===b.max?nombre(b.min):nombre(b.min)+T.a+nombre(b.max)),$('div','piste',x,y))};
const legende=p=>p.legende?[lab(p.legende)]:[];
// courbe : les abscisses sont des nombres, l'espacement suit donc le temps réel
const courbe=p=>{const pts=p.points,xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),bas=Math.min(0,...ys),haut=Math.max(...ys);
 const X=x=>24+(x-x0)/((x1-x0)||1)*252,Y=y=>168-(y-bas)/((haut-bas)||1)*136,tous=pts.length<=6,montre=k=>tous||k===0||k===pts.length-1||ys[k]===haut;
 const ecrit=(x,y,t,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="'+c+'">'+t+'</text>';
 const d=$('div','courbe');
 d.innerHTML='<svg viewBox="0 0 300 196" role="img"><path class="base" d="M12 '+Y(0)+'H288"/><path class="trace" pathLength="1" d="M'+pts.map(q=>X(q[0])+' '+Y(q[1])).join('L')+'"/>'
  +pts.map((q,k)=>'<rect x="'+(X(q[0])-3.5)+'" y="'+(Y(q[1])-3.5)+'" width="7" height="7"'+(k===pts.length-1?' class="fin"':'')+'/>'+(montre(k)?ecrit(X(q[0]),Y(q[1])-10,nombre(q[1]),'v')+ecrit(X(q[0]),188,Number(q[0]),'a'):'')).join('')+'</svg>';
 d.firstChild.setAttribute('aria-label',pts.map(q=>q[0]+T.mot+nombre(q[1])+' '+p.unite).join(', '));
 const dit=q=>Number(q[0])+T.mot+nombre(q[1]),lu=$('p','s lu',dit(pts[pts.length-1]));d.append(lu);
 d.querySelectorAll('rect').forEach((r,k)=>{const z=r.cloneNode();z.setAttribute('class','zone');z.setAttribute('x',+r.getAttribute('x')-9);z.setAttribute('y',+r.getAttribute('y')-9);z.setAttribute('width',25);z.setAttribute('height',25);
  z.onclick=z.onpointerenter=()=>lu.textContent=dit(pts[k]);r.after(z)});return d};
// exemple à recopier : commande ou demande, avec un bouton pour la copier
const exemple=p=>{const b=$('button','copier',T.copier);b.onclick=()=>navigator.clipboard.writeText(p.code).then(()=>{b.textContent=T.copie;setTimeout(()=>b.textContent=T.copier,1600)},()=>{b.textContent=T.nocopie});
 return[$('pre','code',p.code),b,P(p.texte)]};
const TYPES={
 exemple,
 courbe:p=>[lab(p.unite),courbe(p),...legende(p)],
 symbole:p=>[$('div','symbole',typo(p.symbole)),P(p.texte)],
 texte:p=>p.paragraphes.map(x=>P(x)),
 tableau:p=>[...p.lignes.map(ligne),...legende(p)],
 etapes:p=>p.etapes.map(etape),
 frise:p=>{const fin=Math.max(...p.jalons.map(j=>j.mois));return[$('div','temps',...p.jalons.map(j=>jalon(j,fin)))]},
 barres:p=>{const m=Math.max(...p.barres.map(b=>b.max));return[...p.barres.map(b=>barre(b,m)),...legende(p)]},
 reperes:p=>p.dates.map(([an,q])=>$('div','date',$('b','',an),$('span','',typo(q))))};
const large=matchMedia('(min-width:1000px)'),tres=matchMedia('(min-width:1360px)'),grand=large.matches;
// sur grand écran le titre reste à gauche et les pages défilent à droite, une ou deux à la fois
const parVue=grand&&tres.matches?2:1,ecart=grand?56:0;large.onchange=tres.onchange=()=>location.reload();
const pouce=bas=>{const s=picto('pouce',26);if(bas)s.firstChild.style.transform='rotate(180deg)';return s};
const feuille=$('dialog'),corps=$('div'),fermer=croix();
feuille.id='feuille';feuille.append($('div','tete',$('b','',T.sources),fermer),corps);feuille.setAttribute('aria-label',T.sources);feuille.tabIndex=-1;
fermable(feuille,fermer);document.body.append(feuille);
const partie=(titre,...k)=>$('section','',$('h2','',titre),...k);
const ouvrir=a=>{corps.replaceChildren(
  ...((a.mots||[]).length?[partie(T.mots,...a.mots.map(([m,d])=>$('div','entree',$('b','',typo(m)),lab(d))))]:[]),
  ...(a.note?[partie(T.note,$('div','entree',lab(a.note)))]:[]),
  ...((a.liens||[]).length?[partie(T.lies,...a.liens.map(l=>ligneArt(l.date,l.id,l.titre,jour(l.date,{day:'numeric',month:'long',year:'numeric'}))))]:[]),
  partie('Sources',...a.sources.map(x=>{const l=$('a','entree',$('span','',x.titre),$('span','s',x.date));l.href=x.url;l.target='_blank';l.rel='noopener';return l})));
 feuille.showModal();feuille.focus();feuille.scrollTop=0};
N.articles.forEach(a=>{
 const avis=[T.aime,T.naime].map((l,k)=>{const b=$('button','',pouce(k));b.setAttribute('aria-label',l);b.setAttribute('aria-pressed','false');const cle='avis:'+N.date+':'+a.id;const ref=N.date+':'+a.id,categorie=a.categorie||a.rubrique;if(lire('localStorage',cle)===String(k)){b.setAttribute('aria-pressed','true');noterAvis(ref,categorie,k)}b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';avis.forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',on);try{on?localStorage.setItem(cle,k):localStorage.removeItem(cle)}catch(e){}noterAvis(ref,categorie,on?k:null)};return b});
 const sig=$('button','',picto('signet',26));sig.setAttribute('aria-label',T.garder);{const garde=()=>favoris().some(x=>x.date===N.date&&x.id===a.id);sig.setAttribute('aria-pressed',garde());
  sig.onclick=()=>{const avant=garde(),f=favoris().filter(x=>!(x.date===N.date&&x.id===a.id));if(!avant)f.unshift({date:N.date,id:a.id,titre:a.titre});noter('localStorage','favoris',JSON.stringify(f));sig.setAttribute('aria-pressed',!avant)}}
 const couv=page('une',lab(a.rubrique),$('h2','',typo(a.titre)),...a.une.map(t=>P(t)));
 if(a.photo){const f=a.photo,img=$('img'),lien=$('a','',f.credit);img.src=f.url;img.alt=f.alt;img.referrerPolicy='no-referrer';lien.href=f.page;lien.target='_blank';lien.rel='noopener';
  const cadre=$('figure','',img,$('figcaption','s',typo(f.legende)+' ',lien));img.onerror=()=>cadre.remove();couv.prepend(cadre)} // hors ligne ou image disparue : la page reste lisible
 const milieu=a.pages.filter(p=>TYPES[p.type]).map(p=>page('',H3(p.titre),...TYPES[p.type](p)));
 const c=a.citation;
 const btn=$('button','ouvrir',T.sources+' +');btn.onclick=()=>ouvrir(a);
 let fin=null;
 if(c){// en anglais la citation est déjà dans sa langue d'origine
  const dit=[P(en?'“'+c.vo+'”':'« '+c.fr+' »','phrase')];if(!en){const vo=P(c.vo,'s');vo.lang='en';dit.push(vo)}
  fin=page('ret',$('div','point'),$('blockquote','',...dit),P(c.qui,'s qui'),P(en?c.contexte:c.contexte+' Traduit de l’anglais.','s ctx'),$('div','actions',...avis,sig),btn)}
 else milieu.at(-1).append($('div','actions',...avis,sig),btn);
 const ps=[couv,...milieu,...(fin?[fin]:[])];
 ps.forEach(p=>[...p.children].forEach((c,i)=>c.style.setProperty('--i',i)));
 const suite=grand?ps.slice(1):ps;
 const piste=$('div','pages',...suite),rep=$('div','rep'),num=$('span','s num'),art=$('article','art',piste,rep,num);
 while(suite.length&&piste.children.length%parVue)piste.append($('div','page vide-page'));
 const vues=Math.ceil(suite.length/parVue),pas=()=>piste.clientWidth+ecart;
 let cur=0;
 const aller=k=>piste.scrollTo({left:Math.max(0,Math.min(vues-1,k))*pas(),behavior:'smooth'});
 const ts=Array.from({length:vues},(_,k)=>{const b=$('button');b.setAttribute('aria-label',T.page+(k+1));b.onclick=()=>aller(k);rep.append(b);return b});
 let fleches=[];
 if(grand){fleches=[[-1,'←',T.avant],[1,'→',T.apres]].map(([d,signe,nom])=>{const b=$('button','fleche',signe);b.setAttribute('aria-label',nom);b.onclick=()=>aller(cur+d);return b});
  art.replaceChildren(couv,piste,$('div','commandes',...fleches,rep,num))}
 const jouer=()=>{const on=art.actif===true;if(grand)couv.classList.toggle('la',on);suite.forEach((p,k)=>p.classList.toggle('la',on&&Math.floor(k/parVue)===cur))};
 const maj=()=>{cur=Math.round(piste.scrollLeft/(pas()||1));ts.forEach((b,k)=>b.className=k===cur?'on':k<cur?'vu':'');num.textContent=(cur+1)+' / '+vues;fleches.forEach((b,k)=>b.disabled=k?cur>=vues-1:cur<=0);jouer()};
 art.id='a-'+a.id;piste.addEventListener('scroll',maj,{passive:true});art.aller=d=>aller(cur+d);art.jouer=jouer;maj();fil.append(art)});
fil.querySelectorAll('.etat i').forEach((x,i)=>x.style.setProperty('--d',(.35+(i%4)*.2)+'s'));
const cv=$('canvas'),g=cv.getContext('2d'),calme=matchMedia('(prefers-reduced-motion:reduce)');cv.id='onde';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
let W,H,dernier=0;
const onde=t=>{g.clearRect(0,0,W,H);for(let x=8;x<W;x+=16)for(let y=8;y<H;y+=16){const v=(Math.sin(x/90+y/140-t*.5)+Math.sin(y/70-x/200+t*.32)+2)/4,c=1+v*2.4;g.fillStyle='rgba(17,17,17,'+(.03+v*v*.11).toFixed(3)+')';g.fillRect(x-c/2,y-c/2,c,c)}};
const dim=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);onde(calme.matches?0:performance.now()/1000)};
addEventListener('resize',dim);dim();
const boucle=ms=>{if(!calme.matches&&ms-dernier>40){dernier=ms;onde(ms/1000)}requestAnimationFrame(boucle)};requestAnimationFrame(boucle);
const vue=new IntersectionObserver(es=>es.forEach(e=>{e.target.actif=e.intersectionRatio>.6;e.target.jouer?.()}),{threshold:[0,.6,1]});[...fil.children].forEach(a=>vue.observe(a));
if(grand){
 // grand écran : un repère latéral suit la lecture
 // un geste de molette ou de pavé tactile avance d'un seul article
 let repos,pris=false;
 fil.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||Math.abs(e.deltaY)<4)return;
  const d=Math.sign(e.deltaY),p=e.target.closest('.page');
  if(p&&p.scrollHeight-p.clientHeight>2&&(d>0?p.scrollTop+p.clientHeight<p.scrollHeight-1:p.scrollTop>0))return;
  e.preventDefault();clearTimeout(repos);repos=setTimeout(()=>pris=false,220);
  if(pris)return;pris=true;fil.children[Math.round(fil.scrollTop/fil.clientHeight)+d]?.scrollIntoView({behavior:'smooth'})},{passive:false});
 const rail=$('nav','rail');rail.setAttribute('aria-label',T.articles);
 const liens=N.articles.map(a=>{const b=$('button','',$('i'),a.rubrique);b.title=a.titre;b.onclick=()=>document.getElementById('a-'+a.id).scrollIntoView({behavior:'smooth'});rail.append(b);return b});
 document.body.append(rail);
 const suivre=()=>{let k=-1;N.articles.forEach((a,i)=>{if(document.getElementById('a-'+a.id).getBoundingClientRect().top<innerHeight*.4)k=i});liens.forEach((b,i)=>b.setAttribute('aria-current',i===k))};
 fil.addEventListener('scroll',suivre,{passive:true});suivre();
}
const reprise=lire('sessionStorage','reprise');if(reprise){try{sessionStorage.removeItem('reprise')}catch(e){}document.fonts.ready.then(()=>document.getElementById(reprise)?.scrollIntoView())}
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;const i=Math.round(fil.scrollTop/fil.clientHeight),a=fil.children[i];
 const v={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key];if(v){e.preventDefault();fil.children[i+v]?.scrollIntoView({behavior:'smooth'});return}
 if(e.key==='ArrowRight')a.aller?.(1);if(e.key==='ArrowLeft')a.aller?.(-1)});

};
fetch('data/'+(edition||'latest')+(en?'.en':'')+'.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(afficher).catch(()=>{document.getElementById('fil').textContent=T.panne;document.getElementById('fil').style.padding='96px 32px'});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
