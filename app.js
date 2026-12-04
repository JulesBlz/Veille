const lire=(s,k)=>{try{return window[s].getItem(k)}catch(e){return null}},noter=(s,k,v)=>{try{window[s].setItem(k,v)}catch(e){}};
const langue=lire('localStorage','langue')==='en'?'en':'fr',en=langue==='en';
document.documentElement.lang=langue;
const demande=new URLSearchParams(location.search).get('ed'),edition=/^\d{4}-\d{2}-\d{2}$/.test(demande)?demande:null;
const T=en?{menu:'Menu',editions:'Editions',langue:'Language',fermer:'Close',sources:'Sources and notes',aime:'Like',naime:'Dislike',a:' to ',mot:': ',page:'Page ',articles:'Articles',
 suite:'Earlier editions will appear here as new ones are published.',panne:'This edition is unavailable. Check your connection, then reopen the app.',liste:'The list of editions is unavailable offline.'}
:{menu:'Menu',editions:'Éditions',langue:'Langue',fermer:'Fermer',sources:'Sources et notes',aime:'J’aime',naime:'Je n’aime pas',a:' à ',mot:' : ',page:'Page ',articles:'Articles',
 suite:'Les éditions précédentes s’ajouteront ici au fil des publications.',panne:'Édition indisponible. Vérifie ta connexion puis rouvre l’application.',liste:'La liste des éditions est indisponible hors ligne.'};
const jour=(iso,o)=>new Intl.DateTimeFormat(en?'en-GB':'fr-FR',{...o,timeZone:'UTC'}).format(new Date(iso+'T00:00:00Z'));
const $=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};
const nombre=n=>n.toLocaleString(langue);

// menu latéral : éditions et langue
const bouton=$('button','burger',$('i'),$('i'),$('i'));bouton.setAttribute('aria-label',T.menu);bouton.setAttribute('aria-haspopup','dialog');
document.querySelector('header .droite').append(bouton);
const menu=$('dialog'),liste=$('nav'),clore=$('button','',T.fermer);menu.id='menu';menu.setAttribute('aria-label',T.menu);menu.tabIndex=-1;liste.setAttribute('aria-label',T.editions);
const choix=[['fr','Français'],['en','English']].map(([code,nom])=>{const b=$('button','',$('i'),nom);b.lang=code;b.setAttribute('aria-pressed',code===langue);
 b.onclick=()=>{if(code===langue)return menu.close();noter('localStorage','langue',code);
  const a=[...document.querySelectorAll('.art[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight*.4).pop();if(a)noter('sessionStorage','reprise',a.id);location.reload()};return b});
menu.append($('div','tete',$('span','nom','veille',$('i')),clore),$('h2','',T.editions),liste,$('h2','',T.langue),$('div','langues',...choix));
document.body.append(menu);
clore.onclick=()=>menu.close();menu.onclick=e=>{if(e.target===menu&&e.clientX>menu.getBoundingClientRect().right)menu.close()};
bouton.onclick=()=>{menu.showModal();menu.focus()};
fetch('data/index.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(l=>{
 l.sort((x,y)=>y.date.localeCompare(x.date));
 l.forEach((e,k)=>{const lien=$('a','',$('i'),$('div','',$('b','',jour(e.date,{day:'numeric',month:'long',year:'numeric'})),$('span','s',e.resume[langue])));
  lien.href=k?'?ed='+e.date:'./';if(edition?e.date===edition:!k)lien.setAttribute('aria-current','page');liste.append(lien)});
 if(l.length<2)liste.append($('p','s',T.suite))}).catch(()=>liste.append($('p','s',T.liste)));

const afficher=N=>{
document.getElementById('date').textContent=en?jour(N.date,{day:'numeric',month:'short'}):N.date.slice(8)+'.'+N.date.slice(5,7);

const typo=s=>s.replace(/'/g,'’').replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»').replace(/(\d) (?=\d{3}|%|€|km|kg|h\b|milliards|billion|million)/g,'$1\u00a0').replace(/ ([?!;])/g,' $1').replace(/ :/g,' :');
const P=(t,c)=>$('p',c||'',typo(t)),lab=t=>P(t,'s'),H3=t=>$('h3','',typo(t));
const fil=document.getElementById('fil');
const page=(c,...k)=>$('section','page '+c,...k);
fil.append($('article','art couv',$('h2','',typo(N.titre)),$('p','s',typo(N.chapo))));
const R='#d7261e';
const rc=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'currentColor')+'"/>';
const anse=d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="5"/>';
const AP={ouvert:anse('M18 28V9h20v9')+rc(10,25,36,25)+rc(25,34,6,6,R),ferme:anse('M18 28V9h20v19')+rc(10,25,36,25)+rc(25,34,6,6,R),
 cle:rc(4,18,20,20)+rc(10,24,8,8,'#fff')+rc(24,25,28,6)+rc(38,31,5,9,R)+rc(47,31,5,7,R),pouce:rc(6,25,9,25)+'<path d="M19 25h5l8-19h7v15h13l-5 29H19z" fill="currentColor"/>'};
const picto=(nom,taille,delai)=>{const s=$('span','picto');if(delai!==undefined)s.style.setProperty('--d',delai+'s');s.innerHTML='<svg width="'+taille+'" height="'+taille+'" viewBox="0 0 56 56" aria-hidden="true">'+AP[nom]+'</svg>';return s};
const ligne=l=>$('div','ligne',$('div','',$('b','',l.nom),lab(l.role)),$('span','s etat'+(l.marque?' oui':''),$('i'),l.etat));
const etape=(e,i)=>$('div','etape',AP[e.picto]?picto(e.picto,52,.25+i*.35):$('span'),$('div','',$('b','',typo(e.titre)),lab(e.texte)));
const jalon=(j,fin)=>{const e=$('div',j.ici?'ici':'',$('i'),$('b','',j.date),$('span','s',typo(j.texte)));e.style.top=j.mois/fin*364+'px';e.style.setProperty('--d',(.3+j.mois/fin*1.3)+'s');return e};
const barre=(b,m)=>{const x=$('i'),y=$('i');x.style.width=b.min/m*100+'%';y.style.width=(b.max-b.min)/m*100+'%';return $('div','barre'+(b.ici?' ici':''),lab(b.label),$('div','chiffre',b.min===b.max?nombre(b.min):nombre(b.min)+T.a+nombre(b.max)),$('div','piste',x,y))};
const legende=p=>p.legende?[lab(p.legende)]:[];
const TYPES={
 texte:p=>p.paragraphes.map(x=>P(x)),
 tableau:p=>[...p.lignes.map(ligne),...legende(p)],
 etapes:p=>p.etapes.map(etape),
 frise:p=>{const fin=Math.max(...p.jalons.map(j=>j.mois));return[$('div','temps',...p.jalons.map(j=>jalon(j,fin)))]},
 barres:p=>{const m=Math.max(...p.barres.map(b=>b.max));return[...p.barres.map(b=>barre(b,m)),...legende(p)]},
 reperes:p=>p.dates.map(([an,q])=>$('div','date',$('b','',an),$('span','',typo(q))))};
const large=matchMedia('(min-width:1000px)'),grand=large.matches;large.onchange=()=>location.reload();
const pouce=bas=>{const s=picto('pouce',26);if(bas)s.firstChild.style.transform='rotate(180deg)';return s};
const feuille=$('dialog'),corps=$('div'),fermer=$('button','',T.fermer);
fermer.onclick=()=>feuille.close();feuille.append($('div','tete',$('b','',T.sources),fermer),corps);feuille.setAttribute('aria-label',T.sources);feuille.tabIndex=-1;
feuille.onclick=e=>{if(e.target===feuille&&e.clientY<feuille.getBoundingClientRect().top)feuille.close()};document.body.append(feuille);
const ouvrir=a=>{corps.replaceChildren(...(a.mots||[]).map(([m,d])=>P(m+T.mot+d,'s')),...(a.note?[P(a.note,'s')]:[]),...a.sources.map(x=>{const l=$('a','s',x.titre+', '+x.date);l.href=x.url;l.target='_blank';l.rel='noopener';return l}));feuille.showModal();feuille.focus();feuille.scrollTop=0};
N.articles.forEach(a=>{
 const avis=[T.aime,T.naime].map((l,k)=>{const b=$('button','',pouce(k));b.setAttribute('aria-label',l);b.setAttribute('aria-pressed','false');const cle='avis:'+N.date+':'+a.id;try{if(localStorage.getItem(cle)===String(k))b.setAttribute('aria-pressed','true')}catch(e){}b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';avis.forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',on);try{on?localStorage.setItem(cle,k):localStorage.removeItem(cle)}catch(e){}};return b});
 const couv=page('une',lab(a.rubrique),$('h2','',typo(a.titre)),...a.une.map(t=>P(t)));
 const milieu=a.pages.filter(p=>TYPES[p.type]).map(p=>page('',H3(p.titre),...TYPES[p.type](p)));
 const c=a.citation;
 const btn=$('button','ouvrir',T.sources+' +');btn.onclick=()=>ouvrir(a);
 let fin=null;
 if(c){// en anglais la citation est déjà dans sa langue d'origine
  const dit=[P(en?'“'+c.vo+'”':'« '+c.fr+' »','phrase')];if(!en){const vo=P(c.vo,'s');vo.lang='en';dit.push(vo)}
  fin=page('ret',$('div','point'),$('blockquote','',...dit),P(c.qui,'s qui'),P(en?c.contexte:c.contexte+' Traduit de l’anglais.','s ctx'),$('div','actions',...avis),btn)}
 else milieu.at(-1).append($('div','actions',...avis),btn);
 const ps=[couv,...milieu,...(fin?[fin]:[])];
 ps.forEach(p=>[...p.children].forEach((c,i)=>c.style.setProperty('--i',i)));
 const piste=$('div','pages',...ps),rep=$('div','rep'),num=$('span','s num'),art=$('article','art',piste,rep,num);
 const aller=k=>piste.scrollTo({left:k*piste.clientWidth,behavior:'smooth'});
 const ts=ps.map((_,k)=>{const b=$('button');b.setAttribute('aria-label',T.page+(k+1));b.onclick=()=>aller(k);rep.append(b);return b});
 let cur=0;const maj=()=>{cur=Math.round(piste.scrollLeft/(piste.clientWidth||1));ts.forEach((b,k)=>b.className=k===cur?'on':k<cur?'vu':'');num.textContent=(cur+1)+' / '+ps.length;jouer()};
 const jouer=()=>{if(!grand)ps.forEach((p,k)=>p.classList.toggle('la',art.actif===true&&k===cur))};art.id='a-'+a.id;piste.addEventListener('scroll',maj,{passive:true});art.aller=d=>aller(cur+d);art.jouer=jouer;maj();fil.append(art)});
fil.querySelectorAll('.etat i').forEach((x,i)=>x.style.setProperty('--d',(.35+(i%4)*.2)+'s'));
const cv=$('canvas'),g=cv.getContext('2d'),calme=matchMedia('(prefers-reduced-motion:reduce)');cv.id='onde';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
let W,H,dernier=0;
const onde=t=>{g.clearRect(0,0,W,H);for(let x=8;x<W;x+=16)for(let y=8;y<H;y+=16){const v=(Math.sin(x/90+y/140-t*.5)+Math.sin(y/70-x/200+t*.32)+2)/4,c=1+v*2.4;g.fillStyle='rgba(17,17,17,'+(.03+v*v*.11).toFixed(3)+')';g.fillRect(x-c/2,y-c/2,c,c)}};
const dim=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);onde(calme.matches?0:performance.now()/1000)};
addEventListener('resize',dim);dim();
const boucle=ms=>{if(!calme.matches&&ms-dernier>40){dernier=ms;onde(ms/1000)}requestAnimationFrame(boucle)};requestAnimationFrame(boucle);
const vue=new IntersectionObserver(es=>es.forEach(e=>{e.target.actif=e.intersectionRatio>.6;e.target.jouer?.()}),{threshold:[0,.6,1]});[...fil.children].forEach(a=>vue.observe(a));
if(grand){
 // grand écran : les pages se révèlent en arrivant, et un repère latéral suit la lecture
 const voir=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('la');voir.unobserve(e.target)}}),{threshold:.15});
 fil.querySelectorAll('.page').forEach(p=>voir.observe(p));
 const rail=$('nav','rail');rail.setAttribute('aria-label',T.articles);
 const liens=N.articles.map(a=>{const b=$('button','',$('i'),a.rubrique);b.title=a.titre;b.onclick=()=>document.getElementById('a-'+a.id).scrollIntoView({behavior:'smooth'});rail.append(b);return b});
 document.body.append(rail);
 const suivre=()=>{let k=-1;N.articles.forEach((a,i)=>{if(document.getElementById('a-'+a.id).getBoundingClientRect().top<innerHeight*.4)k=i});liens.forEach((b,i)=>b.setAttribute('aria-current',i===k))};
 fil.addEventListener('scroll',suivre,{passive:true});suivre();
}
const reprise=lire('sessionStorage','reprise');if(reprise){try{sessionStorage.removeItem('reprise')}catch(e){}document.fonts.ready.then(()=>document.getElementById(reprise)?.scrollIntoView())}
addEventListener('keydown',e=>{if(grand||document.querySelector('dialog[open]'))return;const a=fil.children[Math.round(fil.scrollTop/fil.clientHeight)];if(e.key==='ArrowRight')a.aller?.(1);if(e.key==='ArrowLeft')a.aller?.(-1)});

};
fetch('data/'+(edition||'latest')+(en?'.en':'')+'.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(afficher).catch(()=>{document.getElementById('fil').textContent=T.panne;document.getElementById('fil').style.padding='96px 32px'});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
