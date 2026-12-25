(()=>{'use strict';
const $=s=>document.querySelector(s),canvas=$('#game'),ctx=canvas.getContext('2d');
const COURSES=[
 {id:'forest',name:'Forêt des Racines',emoji:'🌲',km:8,length:11200,mode:'forest',difficulty:1,desc:'Sous-bois, passages boueux et petit ruisseau'},
 {id:'crest',name:'Crêtes du Vent',emoji:'⛰️',km:21,length:16000,mode:'mountain',difficulty:2,desc:'Alpages, sentier pierreux et dénivelé'},
 {id:'night',name:'Ultra Nocturne',emoji:'🌙',km:45,length:21200,mode:'night',difficulty:3,desc:'Nuit, frontale, racines et brouillard'},
 {id:'millau',name:'Viaduc de Millau',emoji:'🌉',km:23.7,length:17800,mode:'millau',difficulty:3,desc:'Panoramas HD, viaduc et arrivée en centre-ville'},
 {id:'saintelyon',name:'SaintéLyon',emoji:'🌌',km:80,length:24600,mode:'saintelyon',difficulty:4,desc:'Course nocturne, crêtes des Monts du Lyonnais et arrivée sur Lyon'},
 {id:'utmb',name:'UTMB',emoji:'🏔️',km:174,length:30200,mode:'utmb',difficulty:5,desc:'Tour du Mont-Blanc entre vallées, cols alpins et haute montagne'},
 {id:'diagonale',name:'Diagonale des Fous',emoji:'🌋',km:180,length:31800,mode:'diagonale',difficulty:6,desc:'Forêts tropicales, remparts volcaniques et ravines réunionnaises'},
 {id:'mds',name:'Marathon des Sables',emoji:'🏜️',km:250,length:28400,mode:'mds',difficulty:5,desc:'Sahara, dunes, hamada rocheuse et bivouac en autosuffisance'},
 {id:'western',name:'Western States 100',emoji:'🤠',km:161,length:29600,mode:'western',difficulty:5,desc:'High country, canyons brûlants et rivière américaine'},
 {id:'backyard',name:'Défi des 25 boucles',emoji:'⏱️',km:147.5,length:85000,mode:'backyard',difficulty:4,loops:25,desc:'5,9 km +180 m D+ par boucle · nouveau départ toutes les heures'}
];
const SHOP=[
 {id:'shoes',emoji:'👟',name:'Chaussures de trail',sub:['Semelles du dimanche','Crampons solides','Accroche de bouquetin','Carbone tout terrain','Tenue de roc','Semelles légendaires'],prices:[0,260,850,2250,5600,11500],effect:'Jusqu’à +3 cœurs, crampons améliorés'},
 {id:'vest',emoji:'🎒',name:'Gilet d’hydratation',sub:['Mini poche','Deux flasques','Gilet léger','Réserve longue distance','Autonomie d’ultra','Moteur infatigable'],prices:[0,260,850,2250,5600,11500],effect:'Réduit la consommation d’énergie'},
 {id:'gel',emoji:'🍯',name:'Nutrition sportive',sub:['Petit goûter','Gel classique','Gel caféine','Ravito sérieux','Stratégie pro','Cuisine d’ultra'],prices:[0,260,850,2250,5600,11500],effect:'Récupération d’énergie aux ravitos'},
 {id:'lamp',emoji:'🔦',name:'Lampe frontale',sub:['Frontale simple','Lampe renforcée','Trail nocturne','Longue portée','Ultra lumière','Projecteur des étoiles'],prices:[0,260,850,2250,5600,11500],effect:'Améliore la visibilité nocturne'}
];
// Collectors : personnages et marques cités en clins d'œil non officiels.
// Un collector occupe un seul emplacement. On conserve la propriété même déséquipé.
const SPECIALS=[
 {id:'clemShirt',slot:'top',emoji:'👕',name:'T-shirt « Bonjour » · ClemQuiCourt',price:4800,bonus:'+25 % de pièces ramassées',tag:'Violet · évocation graphique non officielle',blurb:'Clin d’œil à la collection Bonjour : tee-shirt violet, inscription simplifiée.'},
 {id:'mathieuWatch',slot:'wrist',emoji:'⌚',name:'Montre GPS · Mathieu Blanchard',price:6700,bonus:'+12 % de vitesse en montée',tag:'Montre robuste façon fēnix · non officielle',blurb:'Un petit compteur GPS au poignet, pour dompter les côtes.'},
 {id:'trailGlasses',slot:'eyes',emoji:'🕶️',name:'Lunettes anti-chaleur',price:2200,bonus:'−45 % de fatigue liée à la chaleur',tag:'Visière fumée · désert',blurb:'Des verres sportifs pour survivre aux dunes.'},
 {id:'carbonPoles',slot:'hands',emoji:'🥢',name:'Bâtons carbone',price:3300,bonus:'+15 % de vitesse en montée',tag:'Montée technique',blurb:'Deux bâtons légers et visibles pendant la foulée.'},
 {id:'ultraCap',slot:'head',emoji:'🧢',name:'Casquette grand raid',price:1900,bonus:'−20 % de fatigue liée à la chaleur',tag:'Casquette ivoire',blurb:'Protège du soleil et affiche un style ultra.'},
 {id:'raceShoes',slot:'feet',emoji:'👟',name:'Chaussures de compétition',price:5700,bonus:'+5 % de vitesse en course',tag:'Chaussures corail fluo',blurb:'Une paire de trail rapide, plus lumineuse et visible.'},
 {id:'softFlask',slot:'waist',emoji:'🧃',name:'Flasque d’ultra',price:2500,bonus:'+12 énergie à chaque ravito',tag:'Ceinture souple',blurb:'Un petit ravitaillement toujours à portée de main.'},
 {id:'backyardFinisher',slot:'top',emoji:'🏅',name:'Maillot finisher · 25 boucles',price:0,unlock:'backyard25',bonus:'+8 % de pièces ramassées',tag:'Récompense du défi endurance',blurb:'À débloquer en terminant les 25 boucles. Design original TRAIL RUN.'}
];
const SPECIAL_SLOTS={top:'Maillot',wrist:'Poignet',eyes:'Visage',hands:'Mains',head:'Tête',feet:'Pieds',waist:'Ceinture'};
const SKINS=[
{id:'sprite',name:'Original',tag:'Pixel officiel',top:'#f4f5f6',shadow:'#cad0d7',short:'#2a2f36',cap:'#183e8d',sole:'#ff7c16',stripe:'#ffffff',vest:'#163978',flask:'#b8d7ff'},
{id:'corail',name:'Corail',tag:'Trail classique',top:'#fa674b',shadow:'#b63e36',short:'#1c3340',cap:'#c8ed77',sole:'#eefff7',stripe:'#9bead8',vest:'#255764',flask:'#83e8ed'},
{id:'alpage',name:'Alpage',tag:'Rapide & léger',top:'#b9e46f',shadow:'#538e57',short:'#244c57',cap:'#e9f8d0',sole:'#f7fbf8',stripe:'#52d6bf',vest:'#255c52',flask:'#e1f9b2'},
{id:'nocturne',name:'Nocturne',tag:'Ultra de nuit',top:'#8c86ef',shadow:'#574aa8',short:'#233246',cap:'#ecb768',sole:'#dfe8ff',stripe:'#d1caff',vest:'#354c67',flask:'#a1daf1'}
];
const defaults={coins:0,levels:{shoes:0,vest:0,gel:0,lamp:0},unlocked:0,wins:0,best:{},sound:false,skin:"sprite",owned:{},equipped:{},backyardBest:0,backyardTrainingBest:0};
let stored=null;try{stored=JSON.parse(localStorage.getItem('trail-chaos-runner-v2')||'null')}catch(_){}
let profile={...defaults,...(stored&&typeof stored==='object'?stored:{}),levels:{...defaults.levels,...(stored?.levels||{})},owned:{...(stored?.owned||{})},equipped:{...(stored?.equipped||{})}};
if(!SKINS.some(s=>s.id===profile.skin))profile.skin='sprite';
for(const [slot,id] of Object.entries(profile.equipped)){const item=SPECIALS.find(s=>s.id===id&&s.slot===slot);if(!item||!profile.owned[id])delete profile.equipped[slot]}
const wearing=id=>SPECIALS.some(s=>s.id===id&&profile.equipped[s.slot]===id&&profile.owned[id]);
const save=()=>{try{localStorage.setItem('trail-chaos-runner-v2',JSON.stringify(profile))}catch(_){}};
const CHARACTER_KEY='trail-chaos-character-v1';
const CHARACTER_DEFAULT={size:1,head:.96,stride:1.02,arms:.92,pack:.9,top:'',short:'',cap:'',shoe:'',hair:'#6b4026',skin:'#f1bd95',pixels:[]};
let custom={...CHARACTER_DEFAULT};
try{const decoded=JSON.parse(localStorage.getItem(CHARACTER_KEY)||'null');if(decoded&&typeof decoded==='object'){
  for(const k of ['size','head','stride','arms','pack']){const v=Number(decoded[k]);if(Number.isFinite(v))custom[k]=Math.max(.55,Math.min(1.65,v))}
  for(const k of ['top','short','cap','shoe','hair','skin']){if(typeof decoded[k]==='string'&&(decoded[k]===''||/^#[0-9a-fA-F]{6}$/.test(decoded[k])))custom[k]=decoded[k]}
  if(Array.isArray(decoded.pixels))custom.pixels=decoded.pixels.filter(p=>p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=-24&&p.x<=30&&p.y>=-67&&p.y<=6&&/^#[0-9a-fA-F]{6}$/.test(p.c||'')).slice(-300)
}}catch(_){}

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,fract=v=>v-Math.floor(v),hash=(a,b=0)=>fract(Math.sin(a*127.18+b*312.7+42.19)*43758.5453);
const fmt=n=>Math.floor(n).toLocaleString('fr-FR');
let W=400,H=760,DPR=1,last=0,sceneTime=0,screen='home',selected=0,run=null,toastTimer=0,camX=-116,camHeight=0,fx=[];
const keys={boost:false,duck:false},swipe={active:false,x:0,y:0,id:null};
function showToast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('on'),1350)}

function display(html,variant=''){
 const isHome=variant==='home';
 $('#panel').innerHTML=isHome?html:`<section class="sheet">${html}</section>`;
 $('#panel').classList.remove('hide');
 $('#panel').classList.toggle('home-panel',isHome);
 $('#app').classList.add('menu-active');
 $('#app').classList.toggle('menu-home',isHome);
 $('#hud').classList.remove('on');$('#backyardHud').classList.remove('on');
 $('#controls').classList.remove('on');$('#modal').classList.remove('on');
 $('#bank').textContent=fmt(profile.coins);

 $('#level').textContent='Niv. '+rank()+' · '+profile.xp%1000+' XP';
 const dock=$('#dock');
 dock.innerHTML=['Accueil','Stats','Parcours','Équip.','Boutique','Aide'].map((n,i)=>`<button>${homeIcon(['home','stats','map','bag','trophy','options'][i])}${n}</button>`).join('');
 [...dock.children].forEach((el,i)=>el.onclick=()=>i===4?shop(true):nav(['home','progress','courses','shop','market','help'][i]));
}
function nav(target){
 screen=target;
 switch(target){
  case 'home':home();break;
  case 'courses':courses();break;
  case 'shop':shop();break;
  case 'challenges':challenges();break;
  case 'progress':progression();break;
  case 'help':help();break;
  default:home();
 }
}

function homeIcon(name){
 const common='fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
 const paths={
 play:'<path fill="currentColor" stroke="none" d="M8 4L22 14 8 24Z"/>',
 bag:'<rect x="5" y="9" width="18" height="18" rx="3"/><path d="M9 9V6a5 5 0 0 1 10 0v3M9 14v8M19 14v8M5 17H2M23 17h3"/>',
 trophy:'<path d="M8 4h12v9a6 6 0 0 1-12 0V4ZM8 6H3v4a5 5 0 0 0 5 5M20 6h5v4a5 5 0 0 1-5 5M14 19v5M9 26h10"/>',
 chart:'<path d="M4 26V17h5v9M13 26V11h5v15M22 26V5h5v21"/>',
 map:'<path d="M3 7l8-3 8 3 8-3v19l-8 3-8-3-8 3V7ZM11 4v19M19 7v19"/><path d="M23 11a4 4 0 1 0-8 0c0 4 4 8 4 8s4-4 4-8Z" fill="currentColor" stroke="none"/>',
 home:'<path d="m3 14 11-9 11 9v12h-8v-8h-6v8H3Z"/>',
 stats:'<path d="M5 25v-8h5v8M13 25V9h5v16M21 25V4h5v21"/>',
 records:'<path d="M7 5h14v8a7 7 0 0 1-14 0V5ZM7 7H3v4a5 5 0 0 0 4 4M21 7h4v4a5 5 0 0 1-4 4M14 20v6M9 26h10"/>',
 options:'<circle cx="14" cy="14" r="4"/><path d="M12 2h4l1 4 3 1 4-2 3 4-3 3v4l3 3-3 4-4-2-3 1-1 4h-4l-1-4-3-1-4 2-3-4 3-3v-4l-3-3 3-4 4 2 3-1Z"/>',
 info:'<circle cx="14" cy="14" r="12"/><path d="M14 13v7M14 8v.5"/>'
 };
 return '<svg aria-hidden="true" viewBox="0 0 28 28" '+common+'>'+paths[name]+'</svg>';
}
function home(){
 const c=COURSES[selected];
 const level=rank();
 const levelPct=profile.xp%1000/10;
 const ctag=c.mode==='millau'?'VIADUC DE MILLAU':c.name.toUpperCase();
 display(`<div class="home-ui v71-home">
  <div class="home-topbar">
    <div class="home-profile" role="group" aria-label="Profil du coureur">
      <span class="home-avatar"><span class="avatar-pixel"><svg viewBox="0 0 40 40" aria-hidden="true" shape-rendering="crispEdges"><path fill="#173f65" d="M4 31h31v9H4z"/><path fill="#1f2837" d="M10 15h18v15H10z"/><path fill="#c68c64" d="M11 19h18v11H11z"/><path fill="#f0bd8e" d="M14 17h13v12H14z"/><path fill="#3d2b27" d="M9 17h5v12H9zM16 29h12v4H16z"/><path fill="#112640" d="M20 21h3v3h-3z"/><path fill="#182d4e" d="M5 10h28v7H5zM10 6h20v5H10zM25 14h12v4H25z"/><path fill="#466d93" d="M12 8h12v2H12z"/><path fill="#eff5ee" d="M17 12h7v2h-7z"/><path fill="#db8e53" d="M27 25h4v3h-4z"/></svg></span></span>
      <span class="home-profile-info"><strong>${profile.runner==='femme'?'MA COUREUSE':'MON COUREUR'}</strong>
       <span class="home-level"><b>Niv. ${level}</b><span class="home-profile-meter"><i style="width:${levelPct}%"></i></span></span>
      </span>
    </div>
    <div class="home-coin" aria-label="${fmt(profile.coins)} pièces"><span class="coin-graphic">●</span><strong>${fmt(profile.coins)}</strong><span class="coin-cross" aria-hidden="true">+</span></div>
  </div>
  <div class="home-brand">
    <svg class="home-mountain-mark" viewBox="0 0 320 72" aria-hidden="true"><path d="M5 58 63 35 94 44 159 4 224 43 251 25 311 56" fill="none" stroke="#fff8e1" stroke-width="8" stroke-linejoin="miter"/><path d="m133 25 26-21 25 22m51 21 16-22 20 22" fill="none" stroke="#fff8e1" stroke-width="6"/><path d="M247 14q9-4 13 2l7 12m-11-9-9 10m13-2 13 7" stroke="#fff8e1" fill="none" stroke-width="5" stroke-linecap="round"/></svg>
    <strong><span>TRAIL</span> <em>RUN</em></strong>
    <i class="home-brand-line"></i>
  </div>
  <div class="home-content">
   <div class="home-runner-stand" aria-hidden="true"><span class="home-runner-sprite"></span></div>
   <nav class="home-menu" aria-label="Menu principal">
     <button class="home-primary" id="homePlay">
       <span class="menu-glyph">${homeIcon('play')}</span>
       <span class="menu-words"><strong>JOUER</strong><small>${ctag} · ${decimal(c.km)} km</small></span>
     </button>
     <button id="homeGear"><span class="menu-glyph">${homeIcon('bag')}</span><span class="menu-words"><strong>ÉQUIPEMENT</strong><small>Améliorer mon coureur</small></span></button>
     <button id="homeChallenges"><span class="menu-glyph">${homeIcon('trophy')}</span><span class="menu-words"><strong>DÉFIS</strong><small>Objectifs et récompenses</small></span></button>
     <button id="homeStats"><span class="menu-glyph">${homeIcon('chart')}</span><span class="menu-words"><strong>PROGRESSION</strong><small>Stats, records et parcours</small></span></button>
     <button id="homeCourses"><span class="menu-glyph">${homeIcon('map')}</span><span class="menu-words"><strong>COURSES</strong><small>Découvrir les parcours</small></span></button>
   </nav>
  </div>
  <nav class="home-bottom" aria-label="Navigation principale">
    <button class="active" id="homeNav"><span>${homeIcon('home')}</span>ACCUEIL</button>
    <button id="statsNav"><span>${homeIcon('stats')}</span>STATS</button>
    <button id="courseNav"><span>${homeIcon('records')}</span>PARCOURS</button>
    <button id="marketNav"><span>${homeIcon("bag")}</span>BOUTIQUE</button><button id="helpNav"><span>${homeIcon('options')}</span>AIDE</button>
  </nav>
 </div>`,'home');
 $('.home-avatar').style.backgroundImage='url(assets/'+(profile.runner==='femme'?'Female':'Male')+'.webp)';
 $('.home-profile').onclick=()=>shop();
 $('.home-coin').onclick=()=>shop(true);
 $('#homePlay').onclick=()=>begin();
 $('#homeGear').onclick=()=>nav('shop');
 $('#homeChallenges').onclick=()=>nav('challenges');
 $('#homeStats').onclick=()=>nav('progress');
 $('#homeCourses').onclick=()=>nav('courses');
 $('#homeNav').onclick=()=>nav('home');
 $('#statsNav').onclick=()=>nav('progress');
 $('#courseNav').onclick=()=>nav('courses');
 $('#marketNav').onclick=()=>shop(true);
 $('#helpNav').onclick=()=>nav('help');
}
function progression(){
 const finished=COURSES.filter(c=>profile.best[c.id]).length,total=Math.max(1,COURSES.length);
 display(`<span class="eyebrow">📊 CARNET DE TRAIL</span><h2>Ma progression</h2>
 <p>Niveau ${rank()} · ${fmt(profile.xp)} XP · ${fmt(1000-profile.xp%1000)} XP avant le niveau suivant.</p><p>Retrouve tes records et ton équipement. Les résultats restent enregistrés sur cet appareil.</p>
 <div class="stats"><span class="stat">🏆 ${profile.wins} arrivées</span><span class="stat">🗺️ ${finished}/${total} parcours avec record</span><span class="stat">🟡 ${fmt(profile.coins)} pièces</span></div>
 <div class="challenge-tile"><strong>🏔️ Parcours terminés</strong><span class="challenge-value">${finished} / ${total}</span><div class="progress-line"><b style="width:${Math.round(100*finished/total)}%"></b></div></div>
 <div class="challenge-tile"><strong>⏱️ Records personnels</strong>${COURSES.filter(c=>profile.best?.[c.id]).map(c=>`<p>${c.emoji} <b>${c.name}</b> · ${Math.floor(profile.best[c.id].time/60)} min ${Math.floor(profile.best[c.id].time%60)} s</p>`).join('')||'<p>Aucun record pour le moment. Lance ta première course !</p>'}</div>
 <div class="challenge-tile"><strong>🎒 Équipement</strong><p>Chaussures : niv. ${profile.levels.shoes+1} · Gilet : niv. ${profile.levels.vest+1}</p><p>Nutrition : niv. ${profile.levels.gel+1} · Frontale : niv. ${profile.levels.lamp+1}</p></div>
 <div class="actions"><button class="btn alt" id="back">← ACCUEIL</button><button class="btn" id="progressCourses">🗺️ PARCOURS</button></div>`);
 $('#back').onclick=()=>nav('home');$('#progressCourses').onclick=()=>nav('courses');
}
function challenges(){
 const wins=profile.wins||0,back=profile.backyardBest||0;
 display(`<span class="eyebrow">🏆 OBJECTIFS ET RÉCOMPENSES</span><h2>Défis Trail Run</h2>
 <p>Accumule les arrivées et tente le défi backyard. Tes récompenses sont sauvegardées.</p>
 <div class="challenge-tile"><strong>🥉 Première arrivée</strong><span class="challenge-value">${Math.min(wins,1)} / 1 ${wins>=1?'✓':''}</span><div class="progress-line"><b style="width:${wins>=1?100:0}%"></b></div></div>
 <div class="challenge-tile"><strong>🥈 Habitué des sentiers</strong><span class="challenge-value">${Math.min(wins,5)} / 5 arrivées ${wins>=5?'✓':''}</span><div class="progress-line"><b style="width:${Math.min(wins/5*100,100)}%"></b></div></div>
 <div class="challenge-tile"><strong>🏅 Défi 25 boucles</strong><p>5,9 km et +180 m D+ par boucle, ravitaillements et départs horaires accélérés.</p><span class="challenge-value">Record : ${back} / 25 boucles</span><div class="progress-line"><b style="width:${Math.min(back/25*100,100)}%"></b></div>
 <div class="actions"><button class="btn alt" id="challengeTrial">TEST · 5 BOUCLES</button><button class="btn" id="challengeStart">▶ 25 BOUCLES</button></div></div>
 <button id="back" class="btn alt full">← RETOUR À L'ACCUEIL</button>`);
 $('#challengeTrial').onclick=()=>{selected=COURSES.findIndex(c=>c.mode==='backyard');begin('training')};
 $('#challengeStart').onclick=()=>{selected=COURSES.findIndex(c=>c.mode==='backyard');begin()};
 $('#back').onclick=()=>nav('home');
}
function atelier(){
 const clothes=SKINS.find(x=>x.id===profile.skin)||SKINS[0];
 const collectorCount=Object.keys(profile.owned).filter(id=>profile.owned[id]&&SPECIALS.some(s=>s.id===id)).length;
 display(`<span class="eyebrow">🎒 ATELIER DU COUREUR</span><h2>Équipement <span class="accent">🟡 ${fmt(profile.coins)}</span></h2>
 <p>Les améliorations coûtent maintenant davantage et possèdent 6 niveaux. Les collectors sont achetés <b>une seule fois</b>, puis équipés ou retirés librement. Ta progression actuelle est conservée.</p>
 <div class="shop-summary"><span>🎒 ${collectorCount}/${SPECIALS.length} collectors</span><span>⚡ Bonus actifs : ${Object.keys(profile.equipped).filter(slot=>SPECIALS.some(i=>i.id===profile.equipped[slot]&&profile.owned[i.id])).length}</span></div>
 <div class="eyebrow">🏃 Couleurs de tenue — gratuites</div>
 <div class="skin-picker">${SKINS.map(s=>`<button class="skin-card ${profile.skin===s.id?'selected':''}" data-skin="${s.id}"><span class="skin-dot" style="background:linear-gradient(130deg,${s.top} 0 55%,${s.short} 55% 100%)"></span>${s.name}<small>${profile.skin===s.id?'✓ Équipée':s.tag}</small></button>`).join('')}</div>
 <div class="eyebrow">⚙️ Matériel évolutif</div>
 ${SHOP.map(g=>{const lvl=clamp(profile.levels[g.id]||0,0,g.prices.length-1),next=lvl+1,max=next>=g.prices.length,cost=g.prices[next];return `<div class="gear"><span class="pic">${g.emoji}</span><div><strong>${g.name} <span class="accent">${lvl+1}/${g.prices.length}</span></strong><small>${g.sub[lvl]} · ${g.effect}</small></div><button data-buy="${g.id}" ${max||profile.coins<cost?'disabled':''}>${max?'MAX':`🟡 ${fmt(cost)}`}</button></div>`}).join('')}
 <div class="eyebrow" style="margin-top:22px">✨ Équipement collector — achetables & amovibles</div>
 <p class="muted">Un seul objet par emplacement. Un collector possédé reste dans ton inventaire même quand tu le retires.</p>
 ${SPECIALS.map(it=>{const owned=!!profile.owned[it.id],worn=wearing(it.id),price=it.price,locked=it.unlock==='backyard25'&&(profile.backyardBest||0)<25;return `<div class="collector ${worn?'equipped':''}"><div class="collector-preview" aria-hidden="true">${it.id==='clemShirt'?'<span class="minishirt">BON<br>JOUR</span>':it.emoji}</div><div class="collector-description"><strong>${it.name}</strong><small>${it.tag} · ${SPECIAL_SLOTS[it.slot]}</small><span class="collector-bonus">${it.bonus}</span><small>${it.blurb}</small></div><button class="collector-action ${owned?(worn?'active':'owned'):''}" data-special="${it.id}" ${(locked||(!owned&&profile.coins<price))?'disabled':''}>${locked?'🔒 25 BOUCLES':owned?(worn?'RETIRER':'ÉQUIPER'):'🟡 '+fmt(price)}</button></div>`}).join('')}
 <p class="muted">Clin d’œil de fan non officiel : les objets associés à ClemQuiCourt et Mathieu Blanchard ne sont ni des reproductions exactes ni des partenariats. Pour voir le véritable motif du tee-shirt, consulte <a href="https://clemquicourt.com/products/baekdu-daegan-edition-n-2-bonjour" target="_blank" rel="noopener noreferrer" style="color:#d5f777">la boutique officielle</a>.</p>
 <a id="editor" href="./atelier-perso.html"  class="btn alt full" style="display:block;text-align:center;text-decoration:none;margin-top:14px">✏️ Personnaliser le personnage</a><button class="btn alt full" id="back" style="margin-top:9px">← Retour</button>`);
 document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const g=SHOP.find(i=>i.id===b.dataset.buy),lvl=clamp(profile.levels[g.id]||0,0,g.prices.length-1),cost=g.prices[lvl+1];if(lvl+1>=g.prices.length||profile.coins<cost)return;const scroll=$('#panel .sheet').scrollTop;profile.coins-=cost;profile.levels[g.id]=lvl+1;save();atelier();$('#panel .sheet').scrollTop=scroll;showToast('⚙️ Matériel amélioré !')});
 document.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{const scroll=$('#panel .sheet').scrollTop;profile.skin=b.dataset.skin;profile.runner='atelier';save();atelier();$('#panel .sheet').scrollTop=scroll;showToast('🎽 Tenue '+SKINS.find(x=>x.id===profile.skin).name+' équipée !')});
 document.querySelectorAll('[data-special]').forEach(b=>b.onclick=()=>{const it=SPECIALS.find(i=>i.id===b.dataset.special);if(!it||(it.unlock==='backyard25'&&(profile.backyardBest||0)<25))return;const scroll=$('#panel .sheet').scrollTop;
 if(!profile.owned[it.id]){if(profile.coins<it.price)return;profile.coins-=it.price;profile.owned[it.id]=true;profile.equipped[it.slot]=it.id;showToast('✨ Collector acheté et équipé !')}
 else if(profile.equipped[it.slot]===it.id){delete profile.equipped[it.slot];showToast('🎒 Objet retiré')}
 else{profile.equipped[it.slot]=it.id;showToast('✅ Collector équipé !')}
 save();atelier();$('#panel .sheet').scrollTop=scroll});
 $('#editor').onclick=()=>{profile.runner='atelier';save()};$('#back').onclick=()=>shop()
}
function help(){display(`<span class="eyebrow">🎮 Comment jouer</span><h2>Maîtrise le terrain</h2><div class="tip"><b>Sur iPhone / téléphone</b><br>Glisse ton doigt <b>vers le haut</b> sur l’écran pour sauter.<br>Glisse <b>vers le bas</b> pour te baisser sous les branches.<br>Un appui rapide sur le terrain déclenche aussi un saut.<br>Maintiens ⚡ pour sprinter (cela consomme de l’énergie).<br>Les boutons du bas fonctionnent aussi.<br><br><b>Sur ordinateur</b><br>↑ / Espace : saut · ↓ : se baisser · Maj : sprint · P : pause</div><div class="stats"><span class="stat">🪵 Tronc → saute</span><span class="stat">🌿 Branche → baisse-toi</span><span class="stat">🟫 Boue → saute ou ralentis</span><span class="stat">🪨 Roche → saute</span><span class="stat">🌳 Racines → saute</span><span class="stat">🟡 Pièces → collecte</span></div><article>Prends 30 XP par obstacle et 10 XP par pièce. Une étoile rapporte sa prime une fois. Le chrono arcade suit le temps joué. Les objectifs utilisent le temps simulé, adapté à la distance. Saute au-dessus des flasques pour éviter un ravitaillement. Eau et gel se prennent aussi avec E et G.</article><button class="btn full" id="learn">Entraînement · Forêt 1,2 km</button><button class="btn alt full" id="back">C'est parti !</button>`);$('#learn').onclick=()=>{selected=0;begin('training')};$('#back').onclick=()=>nav('home')}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function hill(x,mid,width,height){const t=Math.abs(x-mid)/width;return t>=1?0:height*.5*(1+Math.cos(Math.PI*t))}
const BACKYARD_LAP_LENGTH=3400,BACKYARD_KM=5.9,BACKYARD_CLOCK=2.6;
const ROUTE_DATA={
 backyard:{actual:false,dplus:180,profile:[[0,675],[.9,705],[1.9,800],[2.65,855],[3.2,832],[4.1,744],[5.1,690],[5.9,675]],segments:[
 {km:0,name:'Camp de départ · boucle',scene:0,weather:'sun',surface:'trail',hazards:['log','rock']},
 {km:1.0,name:'Montée des pins',scene:1,weather:'sun',surface:'trail',hazards:['branch','rock','stump']},
 {km:2.65,name:'Crête des Pyrénées',scene:2,weather:'wind',surface:'scree',hazards:['rock','gravel']},
 {km:4.1,name:'Descente vers le camp',scene:1,weather:'sun',surface:'trail',hazards:['log','branch','mud']},
 {km:5.25,name:'Retour au camp · ravito',scene:0,weather:'sun',surface:'trail',hazards:['log','rock']} ]},
 millau:{actual:false,dplus:310,profile:[[0,380],[2,380],[5,386],[7,475],[8.3,610],[9.4,658],[10,668],[12.8,670],[15.7,666],[17,626],[18,644],[20,515],[22.5,410],[23.7,380]],segments:[
 {km:0,name:'Vallée du Tarn · sentier',scene:0,weather:'sun',surface:'trail',hazards:['rock','root'],water:false},
 {km:2.5,name:'Bords du Tarn · vallon',scene:0,weather:'sun',surface:'trail',hazards:['rock','stump'],water:false},
 {km:5,name:'Montée vers le Viaduc',scene:1,weather:'sun',surface:'gravel',hazards:['rock','gravel'],water:false},
 {km:8.3,name:'Lacets du causse · ravito',scene:1,weather:'sun',surface:'gravel',hazards:['gravel','rock'],water:true},
 {km:9.5,name:'Route d’accès au viaduc',scene:1,weather:'sun',surface:'road',hazards:['barrier','rock'],water:false},
 {km:10,name:'Traversée · premiers pylônes',scene:2,weather:'wind',surface:'bridge',hazards:['barrier'],water:false},
 {km:12.8,name:'Au cœur des haubans',scene:2,weather:'wind',surface:'bridge',hazards:['barrier'],water:true},
 {km:15,name:'Derniers pylônes',scene:2,weather:'wind',surface:'bridge',hazards:['barrier'],water:false},
 {km:15.7,name:'Sortie du viaduc · Causse Rouge',scene:1,weather:'sun',surface:'gravel',hazards:['rock','gravel'],water:false},
 {km:17,name:'Plateau caussenard · ravito',scene:1,weather:'sun',surface:'gravel',hazards:['rock','gravel'],water:true},
 {km:20,name:'Descente vers Millau',scene:0,weather:'sun',surface:'trail',hazards:['rock','root'],water:false},
 {km:21.8,name:'Faubourgs de Millau',scene:0,weather:'sun',surface:'road',hazards:['barrier'],water:false},
 {km:22.4,name:'Millau · rues du centre',scene:0,weather:'sun',surface:'road',hazards:['barrier'],water:false},
 {km:23.1,name:'Centre-ville · public en fête',scene:0,weather:'sun',surface:'road',hazards:['barrier'],water:false},
 {km:23.5,name:'Dernière ligne droite · arrivée',scene:0,weather:'sun',surface:'road',hazards:['barrier'],water:false}]},
 saintelyon:{actual:false,dplus:2500,profile:[[0,510],[17,740],[32,685],[46,780],[60,400],[67,480],[80,180]],segments:[
 {km:0,name:'Saint-Étienne · départ',scene:0,weather:'night',surface:'road',hazards:['barrier','rock']},
 {km:17,name:'Saint-Christo · ravito',scene:1,weather:'night',surface:'mud',hazards:['mud','rock','log'],water:true},
 {km:32,name:'Sainte-Catherine · ravito',scene:1,weather:'fog',surface:'trail',hazards:['mud','branch','log'],water:true},
 {km:46,name:'Saint-Genou · ravito',scene:1,weather:'night',surface:'trail',hazards:['rock','mud'],water:true},
 {km:60,name:'Soucieu-en-Jarrest',scene:2,weather:'dawn',surface:'road',hazards:['rock','barrier'],water:true},
 {km:67,name:'Chaponost · ravito',scene:2,weather:'dawn',surface:'road',hazards:['barrier','rock'],water:true},
 {km:76,name:'Lumières de Lyon',scene:2,weather:'dawn',surface:'road',hazards:['barrier']} ]},
 utmb:{actual:false,dplus:9700,profile:[[0,1035],[15,1230],[36,2460],[48,1120],[70,2540],[85,1210],[100,2530],[119,1460],[144,2150],[160,1120],[174,1035]],segments:[
 {km:0,name:'Chamonix · départ',scene:0,weather:'dusk',surface:'trail',hazards:['log','rock']},
 {km:25,name:'Col alpin · haute pente',scene:1,weather:'wind',surface:'scree',hazards:['rock','gravel','creek']},
 {km:48,name:'Courmayeur · ravito',scene:0,weather:'sun',surface:'road',hazards:['barrier','rock'],water:true},
 {km:80,name:'Grand col · glacier',scene:2,weather:'snow',surface:'scree',hazards:['rock','gravel']},
 {km:115,name:'Vallée suisse · ravito',scene:0,weather:'rain',surface:'trail',hazards:['creek','mud'],water:true},
 {km:145,name:'Trient · sentier technique',scene:1,weather:'fog',surface:'scree',hazards:['rock','log'],water:true},
 {km:160,name:'Dernière descente · Chamonix',scene:0,weather:'dawn',surface:'trail',hazards:['rock','stump']} ]},
 diagonale:{actual:false,dplus:10200,profile:[[0,20],[20,490],[48,2200],[63,1100],[92,2230],[120,920],[148,1870],[165,650],[180,10]],segments:[
 {km:0,name:'Saint-Pierre · nuit',scene:0,weather:'night',surface:'road',hazards:['barrier','rock']},
 {km:20,name:'Forêt tropicale',scene:0,weather:'rain',surface:'mud',hazards:['mud','branch','creek']},
 {km:48,name:'Remparts volcaniques',scene:1,weather:'fog',surface:'scree',hazards:['rock','gravel']},
 {km:75,name:'Cirques & ravines',scene:2,weather:'rain',surface:'trail',hazards:['creek','rock','branch'],water:true},
 {km:108,name:'Mafate · sentiers',scene:0,weather:'fog',surface:'trail',hazards:['stump','mud','rock'],water:true},
 {km:145,name:'Crêtes vertigineuses',scene:2,weather:'wind',surface:'scree',hazards:['rock','gravel']},
 {km:170,name:'Descente sur Saint-Denis',scene:0,weather:'dawn',surface:'trail',hazards:['mud','rock'],water:true} ]},
 mds:{actual:false,profile:[[0,430],[32,500],[72,580],[104,490],[186,620],[228,540],[250,480]],segments:[
 {km:0,name:'Étape 1 · dunes',scene:0,weather:'heat',surface:'sand',hazards:['dune','heat','rock']},
 {km:32,name:'Étape 2 · hamada',scene:1,weather:'heat',surface:'scree',hazards:['rock','gravel','heat'],water:true},
 {km:72,name:'Étape 3 · erg',scene:0,weather:'heat',surface:'sand',hazards:['dune','heat'],water:true},
 {km:104,name:'Étape longue · 82 km',scene:1,weather:'sun',surface:'sand',hazards:['dune','rock','heat'],water:true},
 {km:186,name:'Étape 5 · bivouac',scene:2,weather:'dusk',surface:'sand',hazards:['dune','heat'],water:true},
 {km:228,name:'Étape finale · 21 km',scene:2,weather:'sun',surface:'sand',hazards:['dune','rock'],water:true} ]},
 western:{actual:false,profile:[[0,1900],[25,2400],[52,1100],[82,480],[115,880],[140,300],[161,370]],segments:[
 {km:0,name:'Olympic Valley · départ',scene:0,weather:'sun',surface:'trail',hazards:['rock','log']},
 {km:25,name:'High Country',scene:0,weather:'wind',surface:'scree',hazards:['rock','gravel']},
 {km:52,name:'Descentes des canyons',scene:1,weather:'heat',surface:'scree',hazards:['rock','heat']},
 {km:82,name:'Canyons brûlants',scene:1,weather:'heat',surface:'trail',hazards:['gravel','heat','rock'],water:true},
 {km:115,name:'American River',scene:2,weather:'sun',surface:'river',hazards:['creek','rock'],water:true},
 {km:140,name:'Forêts vers Auburn',scene:2,weather:'sun',surface:'trail',hazards:['log','stump']},
 {km:157,name:'Auburn · arrivée',scene:2,weather:'dusk',surface:'road',hazards:['barrier']} ]}
};
const TERRAIN_SCALE={forest:1,mountain:1.36,night:1.07};
function kmOf(x,c){return clamp(x/c.length,0,1)*c.km}
function lapKmOf(x,c){return c.mode==='backyard'?clamp((x%BACKYARD_LAP_LENGTH)/BACKYARD_LAP_LENGTH,0,1)*BACKYARD_KM:kmOf(x,c)}
function backyardRound(x){return Math.floor(Math.max(0,x)/BACKYARD_LAP_LENGTH)}
function sectionFor(c,x){const race=ROUTE_DATA[c.mode];if(!race)return null;const km=lapKmOf(x,c);let i=0;while(i<race.segments.length-1&&km>=race.segments[i+1].km)i++;const lap=backyardRound(x);const segment={...race.segments[i],index:i};if(c.mode==='backyard'){segment.weather=lap>=8&&lap<18?'night':lap>=18?'dawn':lap>=6?'dusk':segment.weather}return segment}
function altitudeAt(c,km){const race=ROUTE_DATA[c.mode];if(!race)return null;if(c.mode==='backyard')km=((km%BACKYARD_KM)+BACKYARD_KM)%BACKYARD_KM;const pts=race.profile;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(km<=b[0]){const t=clamp((km-a[0])/(b[0]-a[0]),0,1);const eased=t*t*(3-2*t);return a[1]+(b[1]-a[1])*eased}}return pts[pts.length-1][1]}
function elevation(x,c=COURSES[selected]){if(c.id==='training'){
 const p=[0,-6,-36,-24,29,-5,-52,-38,18,-9,-34,21,-5,-56,0,-18];
 const f=clamp(x/c.length*15,0,14.9999),idx=Math.floor(f);
 return -mix(p[idx],p[idx+1],smooth(f-idx));
 }
 const d=ROUTE_DATA[c.mode];if(d){const km=kmOf(x,c);const alt=altitudeAt(c,km)-d.profile[0][1];const spread=c.mode==='millau'?.21:c.mode==='mds'?.20:c.mode==='saintelyon'?.48:c.mode==='backyard'?.44:c.mode==='forest'?.43:.10;const uneven=(Math.sin(x*.0021)*4.8+Math.sin(x*.0065)*2.2)* (c.mode==='millau'?(sectionFor(c,x)?.surface==='bridge'?.035:.26):c.mode==='mds'?.5:1);return alt*spread+uneven} const a=TERRAIN_SCALE[c.mode]||1;let y=a*(29*Math.sin(x*.0025+.4)+15*Math.sin(x*.0062+.5)+6*Math.sin(x*.014));let zone=Math.floor(x/1700);for(let i=zone-1;i<=zone+1;i++){const center=i*1700+820+hash(i,8)*300;const high=55+hash(i,11)*54; y+=hill(x,center,440+hash(i,3)*140,high)}return y}
function slope(x,c){return (elevation(x+20,c)-elevation(x-20,c))/40}
const BIOMES={
backyard:[
 {name:'CAMP DE BASE',sky:['#6e9bab','#efcbac'],ground:'#7c986f',soil:'#866c56',edge:'#c5b198',trees:['#396550','#5b8062'],flower:'#ffcfa6',accent:'#f8ca77',back:'#6e8a9a',fog:'#e1dbb8'},
 {name:'PINÈDE',sky:['#6c9ba9','#d1cbb7'],ground:'#5d8d63',soil:'#79634e',edge:'#b6a384',trees:['#245a43','#44775a'],flower:'#c9daed',accent:'#a9c475',back:'#496874',fog:'#cbd7cd'},
 {name:'CRÊTE PYRÉNÉENNE',sky:['#688faa','#c5b4a5'],ground:'#8e947f',soil:'#817569',edge:'#cfbeaa',trees:['#667669','#849289'],flower:'#dde4eb',accent:'#e5d99c',back:'#6a7083',fog:'#c9d3cf'}],
forest:[
 {name:'SOUS-BOIS',sky:['#70b8c4','#e5d5ab'],ground:'#4c8b62',soil:'#8e6744',edge:'#c4a47a',trees:['#276344','#358254'],flower:'#f1d7e9',accent:'#7cb56c',back:'#204d3d',fog:'#dcefd8'},
 {name:'CLAIRIÈRE',sky:['#90cfd9','#f2ebbf'],ground:'#73a56d',soil:'#94714d',edge:'#dabc8f',trees:['#3f7b52','#5b8f5d'],flower:'#f6e5ba',accent:'#f4d36c',back:'#6ea16d',fog:'#f5efd0'},
 {name:'RUISSEAU ROCHEUX',sky:['#6fa9bc','#bdcfb6'],ground:'#4a7b63',soil:'#71553d',edge:'#ad8b65',trees:['#1c5641','#315f49'],flower:'#d9ecff',accent:'#74c6d8',back:'#2f6157',fog:'#d2e8e9'}],
mountain:[
 {name:'ALPAGE',sky:['#75bbd7','#eaf1d5'],ground:'#8caa69',soil:'#a18a63',edge:'#dcc39a',trees:['#628354','#87a16e'],flower:'#fff2cb',accent:'#bcd97a',back:'#92b179',fog:'#eef5de'},
 {name:'PIERRIER',sky:['#80b8d0','#e2e6d4'],ground:'#8d9b87',soil:'#99836a',edge:'#c9b99d',trees:['#657a65','#839386'],flower:'#ecf3e6',accent:'#c4c8bf',back:'#7f897a',fog:'#e6e6de'},
 {name:'CRÊTE',sky:['#eea276','#f8ddae'],ground:'#a4a17a',soil:'#b4936d',edge:'#f2d7a9',trees:['#747e63','#a6a477'],flower:'#fff0b7',accent:'#ffd08a',back:'#9b8a69',fog:'#fbdfb4'}],
night:[
 {name:'CRÉPUSCULE',sky:['#576a97','#d5b0a1'],ground:'#4d776c',soil:'#786558',edge:'#b2a393',trees:['#2b574e','#42675d'],flower:'#b9dbdd',accent:'#efb18a',back:'#4e6079',fog:'#d4bbc1'},
 {name:'CLAIRIÈRE NOCTURNE',sky:['#10263a','#31545b'],ground:'#355d55',soil:'#696054',edge:'#a59b83',trees:['#123e39','#286052'],flower:'#82a4a8',accent:'#9dd8ca',back:'#233948',fog:'#7893a0'},
 {name:'CRÊTE SOUS LA LUNE',sky:['#091a35','#31596c'],ground:'#29464b',soil:'#73675c',edge:'#c0b2a0',trees:['#164342','#2b5558'],flower:'#a0c7cc',accent:'#d3f0ff',back:'#1b3047',fog:'#7aa2b8'}],
millau:[
 {name:'BORDS DU TARN',sky:['#8ac7dc','#efe3bf'],ground:'#7aa36a',soil:'#9a7552',edge:'#d4bb92',trees:['#497957','#6a9368'],flower:'#cfeeff',accent:'#6ec4d4',back:'#7aa4a8',fog:'#eef5e5'},
 {name:'MONTÉE SOUS LES PILES',sky:['#95bfd3','#e4d7bf'],ground:'#92a279',soil:'#9c8061',edge:'#d3c1a5',trees:['#667561','#80917c'],flower:'#efe8cf',accent:'#c0d0d0',back:'#9ca8a6',fog:'#ebe5d8'},
 {name:'VIADUC & CAUSSE',sky:['#7db9d4','#f3d9ad'],ground:'#9ea27c',soil:'#aa8761',edge:'#ead1a8',trees:['#7a8361','#a2a06f'],flower:'#fff1b7',accent:'#ffffff',back:'#9f8b72',fog:'#f4dcc1'}],
saintelyon:[
 {name:'SORTIE DE SAINT-ÉTIENNE',sky:['#425174','#d1ab90'],ground:'#5f715e',soil:'#67584e',edge:'#b0a188',trees:['#283b42','#44554b'],flower:'#c8d2df',accent:'#f5c06f',back:'#57607a',fog:'#ccb7b0'},
 {name:'CRÊTES DES MONTS',sky:['#1e2740','#5b6670'],ground:'#55685a',soil:'#62574e',edge:'#a89983',trees:['#213837','#355149'],flower:'#9fb1b7',accent:'#d5df92',back:'#313e50',fog:'#7d8c92'},
 {name:'LUMIÈRES DE LYON',sky:['#091931','#394b59'],ground:'#425954',soil:'#655d55',edge:'#ac9c88',trees:['#1f3c43','#35595f'],flower:'#bdd0db',accent:'#ffd57e',back:'#283544',fog:'#97a6b0'}],
utmb:[
 {name:'VALLÉE DE CHAMONIX',sky:['#84bfdc','#ecf2d4'],ground:'#8faf77',soil:'#9e8765',edge:'#dbc49c',trees:['#567852','#7fa16a'],flower:'#fff1c9',accent:'#d0ec8c',back:'#8aa2b5',fog:'#eef5e6'},
 {name:'COL ALPIN',sky:['#6ca9cf','#dfe9f1'],ground:'#8f9787',soil:'#8c7c71',edge:'#d1c1b7',trees:['#6d756c','#8a9589'],flower:'#ecf5ff',accent:'#c4def4',back:'#7a8c9e',fog:'#e8edf1'},
 {name:'HAUTE MONTAGNE',sky:['#4476a2','#dbe6f5'],ground:'#7d8b8e',soil:'#84756d',edge:'#c7cdd6',trees:['#758287','#a6b2b6'],flower:'#f7fbff',accent:'#ffffff',back:'#667382',fog:'#e1e8f0'}],
diagonale:[
 {name:'FORÊT TROPICALE',sky:['#75b7b3','#d4efc0'],ground:'#4b8d58',soil:'#755842',edge:'#b79a73',trees:['#1f6a43','#2f8b57'],flower:'#f4d576',accent:'#8fe56d',back:'#1d5c47',fog:'#d6efd6'},
 {name:'RAMPES VOLCANIQUES',sky:['#8ab1be','#d8d2b8'],ground:'#6f8266',soil:'#6f5e52',edge:'#b79e8e',trees:['#45584c','#627261'],flower:'#d9dde0',accent:'#ba9c83',back:'#596967',fog:'#d6d3c9'},
 {name:'RAVINES & CRÊTES',sky:['#5c7ea6','#d2c19f'],ground:'#60705f',soil:'#66564d',edge:'#b8ab8f',trees:['#2f4f4e','#436562'],flower:'#d9e7ec',accent:'#9bd7e6',back:'#47545f',fog:'#cfceb8'}],
mds:[
 {name:'ERG DE DUNES',sky:['#efc27e','#f8ebc9'],ground:'#d8bb74',soil:'#c99c58',edge:'#f2d79d',trees:['#caa565','#dfbe87'],flower:'#fff2c8',accent:'#ffd067',back:'#d4a86b',fog:'#faeccd'},
 {name:'HAMADA ROCHEUSE',sky:['#e0b07d','#f5d9ae'],ground:'#cda06b',soil:'#aa7d4f',edge:'#eac38b',trees:['#b98c5b','#d2ab76'],flower:'#fbe7bf',accent:'#f1b463',back:'#ba875b',fog:'#f3ddba'},
 {name:'BIVOUAC DU SAHARA',sky:['#6a5b8e','#f2c27d'],ground:'#b99663',soil:'#946742',edge:'#daba84',trees:['#ad8d64','#c6a37b'],flower:'#ffdcb1',accent:'#ffea9b',back:'#8c6c59',fog:'#eac295'}],
western:[
 {name:'HIGH COUNTRY',sky:['#81b8d7','#e9efdf'],ground:'#90a270',soil:'#96795a',edge:'#d4bd95',trees:['#597454','#799465'],flower:'#fff0c2',accent:'#d4df8a',back:'#88a4b0',fog:'#edf2e1'},
 {name:'CANYONS BRÛLANTS',sky:['#d79060','#f0d3aa'],ground:'#a78663',soil:'#9d6e47',edge:'#d6aa7e',trees:['#7f6a50','#9e8260'],flower:'#fbe3b0',accent:'#efbf66',back:'#a07055',fog:'#e6c1a0'},
 {name:'AMERICAN RIVER',sky:['#8dc0d2','#dde8cf'],ground:'#7d946a',soil:'#8d775d',edge:'#d1c3a0',trees:['#4f6e53','#6b8863'],flower:'#dcefd9',accent:'#6fc8d2',back:'#7ea29e',fog:'#e6ebd7'}]
};
function biomeSet(c=run?.course||COURSES[selected]){return BIOMES[c.mode]||BIOMES.forest}
function stage(c,x){const zones=biomeSet(c),section=sectionFor(c,x);if(section){return{...zones[section.scene],name:section.name,index:section.index,weather:section.weather,surface:section.surface}}const i=Math.min(2,Math.floor(clamp(x/c.length,0,.999)*3));return{...zones[i],index:i}}
function stageBlend(c=run?.course||COURSES[selected],x=run?.x||0){const zones=biomeSet(c),sec=sectionFor(c,x);if(sec){const next=ROUTE_DATA[c.mode].segments[sec.index+1];if(!next)return{from:zones[sec.scene],to:zones[sec.scene],t:0,index:sec.index};const km=lapKmOf(x,c),dist=next.km-km;const t=dist<1.4?smooth(1-dist/1.4):0;return{from:zones[sec.scene],to:zones[next.scene],t,index:sec.index}}const seg=c.length/3,raw=clamp(x/seg,0,2.999),i=Math.floor(raw),t=smooth(raw-i);return{from:zones[i],to:zones[Math.min(2,i+1)],t,index:i}}
function hexToRgb(hex){hex=hex.replace('#','');return[parseInt(hex.slice(0,2),16),parseInt(hex.slice(2,4),16),parseInt(hex.slice(4,6),16)]}
function mixColor(a,b,t){const A=hexToRgb(a),B=hexToRgb(b),m=n=>Math.round(A[n]+(B[n]-A[n])*t);return`rgb(${m(0)},${m(1)},${m(2)})`}
function alphaColor(color,alpha){if(color.startsWith('#')){const rgb=hexToRgb(color);return`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`}const nums=color.match(/[\d.]+/g);return nums&&nums.length>=3?`rgba(${nums[0]},${nums[1]},${nums[2]},${alpha})`:'rgba(100,120,110,'+alpha+')'}
// Palette de la position du décor, et pas seulement celle du coureur :
// les nouveaux paysages entrent progressivement par la droite de l'écran.
function worldPalette(x,c=run?.course||COURSES[selected]){const b=stageBlend(c,x);return{ground:mixColor(b.from.ground,b.to.ground,b.t),soil:mixColor(b.from.soil,b.to.soil,b.t),edge:mixColor(b.from.edge,b.to.edge,b.t),trees:[mixColor(b.from.trees[0],b.to.trees[0],b.t),mixColor(b.from.trees[1],b.to.trees[1],b.t)],accent:mixColor(b.from.accent,b.to.accent,b.t),flower:mixColor(b.from.flower,b.to.flower,b.t),name:b.t<.5?b.from.name:b.to.name,index:b.index}}

const boots=[
 {
  "id": "shoe_01",
  "name": "Trail Origin",
  "inspiration_reelle": "Kiprun MT3",
  "specialite": "Polyvalente",
  "terrain_favorable": "Sentier",
  "prix_pieces": 0,
  "niveau_requis": 1,
  "bonus_jeu": {
   "adherence": 2
  },
  "description": "Chaussure de départ, aucune spécialité pénalisante."
 },
 {
  "id": "shoe_02",
  "name": "Gravel Flow",
  "inspiration_reelle": "Nike Pegasus Trail 5",
  "specialite": "Mixte route et sentier",
  "terrain_favorable": "Route/Piste",
  "prix_pieces": 450,
  "niveau_requis": 1,
  "bonus_jeu": {
   "vitesse_route": 6,
   "adherence_boue": -3
  },
  "description": "Rapide sur la piste, moins efficace dans la boue."
 },
 {
  "id": "shoe_03",
  "name": "Mud Fang",
  "inspiration_reelle": "Salomon Speedcross 6",
  "specialite": "Boue et terrain meuble",
  "terrain_favorable": "Boue",
  "prix_pieces": 900,
  "niveau_requis": 3,
  "bonus_jeu": {
   "adherence_boue": 12,
   "vitesse_route": -3
  },
  "description": "Crampons agressifs pour les courses humides."
 },
 {
  "id": "shoe_04",
  "name": "Ridge Balance",
  "inspiration_reelle": "Brooks Cascadia 19",
  "specialite": "Protection polyvalente",
  "terrain_favorable": "Rochers",
  "prix_pieces": 1050,
  "niveau_requis": 4,
  "bonus_jeu": {
   "stabilite_terrain_technique": 8,
   "adherence_rochers": 4
  },
  "description": "Stabilité pour chemins variés et pierriers."
 },
 {
  "id": "shoe_05",
  "name": "Natural Flex",
  "inspiration_reelle": "Altra Lone Peak 9",
  "specialite": "Mobilité et confort",
  "terrain_favorable": "Forêt/Racines",
  "prix_pieces": 1150,
  "niveau_requis": 5,
  "bonus_jeu": {
   "endurance_foret": 6,
   "adherence_rochers": -2
  },
  "description": "Chaussure à silhouette ample pour les sentiers naturels."
 },
 {
  "id": "shoe_06",
  "name": "Alpine Shield",
  "inspiration_reelle": "La Sportiva Bushido III",
  "specialite": "Montagne technique",
  "terrain_favorable": "Rochers/Pentes",
  "prix_pieces": 1450,
  "niveau_requis": 7,
  "bonus_jeu": {
   "stabilite_rochers": 12,
   "montee": 5,
   "vitesse_route": -4
  },
  "description": "Accroche ferme et protection de la semelle."
 },
 {
  "id": "shoe_07",
  "name": "Ultra Cushion",
  "inspiration_reelle": "HOKA Speedgoat 6",
  "specialite": "Amorti et longues distances",
  "terrain_favorable": "Ultra-trail",
  "prix_pieces": 1700,
  "niveau_requis": 9,
  "bonus_jeu": {
   "fatigue_longue_distance": -10,
   "adherence": 4,
   "vitesse": -2
  },
  "description": "Amorti généreux pour garder de la fraîcheur."
 },
 {
  "id": "shoe_08",
  "name": "Storm Guard",
  "inspiration_reelle": "La Sportiva Cyklon Cross GTX",
  "specialite": "Pluie et froid",
  "terrain_favorable": "Humide",
  "prix_pieces": 1850,
  "niveau_requis": 10,
  "bonus_jeu": {
   "adherence_mouille": 10,
   "protection_froid": 8,
   "vitesse_route": -3
  },
  "description": "Tige protectrice pour les conditions difficiles."
 },
 {
  "id": "shoe_09",
  "name": "Speed Light",
  "inspiration_reelle": "Saucony Peregrine",
  "specialite": "Chaussure légère",
  "terrain_favorable": "Terrain sec",
  "prix_pieces": 2050,
  "niveau_requis": 12,
  "bonus_jeu": {
   "vitesse_sec": 8,
   "adherence_sec": 4,
   "adherence_boue": -4
  },
  "description": "Légèreté et rythme rapide sur sentier sec."
 },
 {
  "id": "shoe_10",
  "name": "Carbon Rush",
  "inspiration_reelle": "adidas Terrex Agravic Speed Ultra",
  "specialite": "Compétition",
  "terrain_favorable": "Piste/Roulant",
  "prix_pieces": 2950,
  "niveau_requis": 17,
  "bonus_jeu": {
   "vitesse_roulant": 13,
   "stabilite_terrain_technique": -6
  },
  "description": "Chaussure de course rapide, exigeante en terrain technique."
 },
 {
  "id": "shoe_11",
  "name": "Ice Claw",
  "inspiration_reelle": "Chaussures à crampons pour terrain gelé",
  "specialite": "Neige et verglas",
  "terrain_favorable": "Neige",
  "prix_pieces": 2400,
  "niveau_requis": 14,
  "bonus_jeu": {
   "adherence_neige_glace": 15,
   "vitesse_route": -6
  },
  "description": "Pointes métalliques, parfaites pour le gel."
 },
 {
  "id": "shoe_12",
  "name": "Summit Legend",
  "inspiration_reelle": "HOKA Tecton X 3 (inspiration compétition)",
  "specialite": "Récompense ultime",
  "terrain_favorable": "Elite",
  "prix_pieces": 4900,
  "niveau_requis": 23,
  "bonus_jeu": {
   "vitesse": 8,
   "montee": 7,
   "fatigue_longue_distance": -6
  },
  "description": "Équipement élite, très cher et débloqué tardivement."
 }
];
const families=['Chaussures','Frontales','Bâtons','Gilets','Tenues','Nutrition','Accessoires'];
const series=[
 'Halo|Luciole|Orion|Scout|Minuit|Givre|Solo|Iris|Lynx|Polaire|Bivouac|Aurore',
 'Élan|Compact|Ridge|Sprint|Cairn|Duo|Sky|Altitude|Pinède|Carbone|Alpin|Ultra',
 'Sprint 2 L|Source 3 L|Flash 4 L|Bivouac|Vento|Torrent|Ultra 8 L|Pulse|Alizé|Raid 12 L|Summit 15 L|Enduro',
 'Volcan|Océan|Tempête|Glacier|Mistral|Éclair|Ombre|Tropique|Lichen|Altitude|Exploration|Éclipse',
 'Gel orange|Gommes fruits|Gourde sport|Flasque souple|Isotonique|Électrolytes|Protéines|Purée de fruits|Barre céréales|Fruits secs|Gel caféiné|Pâte de fruits',
 'Montre GPS|Tour de cou|Casquette|Lunettes|Gants|Manchons|Pochette|Ceinture|Étui|Trousse de soin|Couverture|Guêtres'
];
const effects=[null,'Éclairage','Vitesse en montée','Autonomie en eau','Économie d’énergie','Énergie par gel','Résistance aux chocs'];
const catalog=[boots.map(b=>({...b,cost:b.prix_pieces,level:b.niveau_requis})),...series.map((str,j)=>str.split('|').map((name,i)=>({
 name,id:'kit'+j+'_'+i,cost:120+i*175+j*15,level:1+i,boost:(j===1?2:4)+i*(j===1?1:2)
})))];
profile.kit??={};
profile.goals??={};
profile.xp??=Math.floor((profile.wins||0)/3)*1000;
profile.owned.shoe_01=true;
const currentGear=j=>catalog[j].find(b=>profile.owned[b.id]&&profile.kit[j]===b.id)||(j?{boost:0,name:'Aucun'}:boots[0]);
const bonus=j=>currentGear(j).boost||0;
const runnerName=()=>profile.runner==='femme'?'Coureuse':profile.runner==='atelier'?'Atelier':'Coureur';
const gearIcon=(j,i)=>`<span class="itemArt" style="background-image:url(assets/${j?'gear-'+(j-1):'boots'}.webp);background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`;
function effectText(b,j){
 if(j)return effects[j]+' +'+b.boost+(j===5?' pts':' %');
 return Object.entries(b.bonus_jeu).map(([k,v])=>k.replaceAll('_',' ')+' '+(v>0?'+':'')+v+' %').join(' · ');
}
let group=0,itemIndex=0;
function shop(store=false,returnToRace=false){
 const list=catalog[group], b=list[itemIndex],owned=profile.owned[b.id],active=currentGear(group).id===b.id;
 const redraw=()=>shop(store,returnToRace);
 display(`<div class="tabs"><button class="${store?'':'sel'}" id="wardrobe">Équipement</button><button class="${store?'sel':''}" id="market">Boutique</button><button id="legacy">Atelier</button></div>
 ${!store?`<div class="models">${['homme','femme'].map((m,i)=>`<button data-runner="${m}" class="${(profile.runner||'homme')===m?'sel':''}"><span style="background-image:url(assets/${i?'Female':'Male'}.webp)"></span>${i?'Coureuse':'Coureur'}</button>`).join('')}</div>`:''}
 <div class="families">${families.map((n,j)=>`<button data-group="${j}" class="${group===j?'sel':''}">${n}</button>`).join('')}</div>
 <article class="focusGear">${gearIcon(group,itemIndex)}<div><h3>${b.name}</h3>${group?'Niv. '+b.level:b.specialite+' · '+b.inspiration_reelle}<p>${effectText(b,group)}</p></div>
 <button class="btn full" id="acquire" ${(active&&!group)||(!owned&&(rank()<b.level||profile.coins<b.cost))?'disabled':''}>${active?(group?'Retirer':'✓ Équipées'):owned?'Équiper':rank()<b.level?'Niveau '+b.level+' requis':'Acheter et équiper · '+fmt(b.cost)+' ●'}</button></article>
 <div class="gearGrid">${list.map((it,i)=>`<button data-item="${i}" class="${i===itemIndex?'picked':''}">${gearIcon(group,i)}${it.name}<small>${it.id===currentGear(group).id?'✓ Actif':profile.owned[it.id]?'Acquis':rank()<it.level?'Niv. '+it.level:fmt(it.cost)+' ●'}</small></button>`).join('')}</div>
 <article><h3>Bonus actifs · niveau ${rank()}</h3>${catalog.map((_,j)=>currentGear(j).id?`<div>${currentGear(j).name} · ${effectText(currentGear(j),j)}</div>`:'').join('')}</article>
 <button class="btn alt full" id="collectors">Améliorations et collectors</button>
 ${returnToRace?'<button class="btn full launch" id="toRace">Retour à la course</button>':''}`);
 $('#wardrobe').onclick=()=>{store=false;redraw()};
 $('#market').onclick=()=>{store=true;redraw()};
 $('#legacy').onclick=$('#collectors').onclick=atelier;
 if(returnToRace)$('#toRace').onclick=details;
 document.querySelectorAll('[data-runner]').forEach(el=>el.onclick=()=>{profile.runner=el.dataset.runner;save();redraw()});
 document.querySelectorAll('[data-group]').forEach(el=>el.onclick=()=>{group=+el.dataset.group;itemIndex=Math.max(0,catalog[group].findIndex(x=>x.id===currentGear(group).id));redraw()});
 document.querySelectorAll('[data-item]').forEach(el=>el.onclick=()=>{itemIndex=+el.dataset.item;redraw()});
 $('#acquire').onclick=()=>{
  if(!profile.owned[b.id]){
   if(rank()<b.level||profile.coins<b.cost)return;
   profile.coins-=b.cost;profile.owned[b.id]=true;
  }
  profile.kit[group]=active&&group?null:b.id;
  save();redraw();showToast(b.name+(active?' retiré':' équipé'));
 };
}
function equipmentModifiers(c,s,grade){
 const b=currentGear(0).bonus_jeu,road=['road','bridge','gravel'].includes(s.surface),
 wet=['rain','fog'].includes(s.weather)||['river','mud'].includes(s.surface),
 snow=s.weather==='snow',rock=['scree','gravel'].includes(s.surface)||c.mode==='mountain',
 dry=!wet&&!snow,technical=rock||wet||snow;
 let pace=(b.vitesse||0)+(road?b.vitesse_route||0:0)+(grade>.02?(b.montee||0)+bonus(2):0)
  +(dry?b.vitesse_sec||0:0)+(road||(!technical&&Math.abs(grade)<.05)?b.vitesse_roulant||0:0);
 let grip=(b.adherence||0)+(wet?b.adherence_mouille||0:0)+(dry?b.adherence_sec||0:0)
  +(snow?b.adherence_neige_glace||0:0)+(rock?(b.stabilite_rochers||0)+(b.adherence_rochers||0):0)
  +(technical?b.stabilite_terrain_technique||0:0);
 const fatigue=100-bonus(4)+(c.km>=40?b.fatigue_longue_distance||0:0)
  -(c.mode==='forest'||s.surface==='forest'?b.endurance_foret||0:0)
  -(snow||s.weather==='night'?b.protection_froid||0:0);
 return {pace:1+pace/100,fatigue:fatigue/100,grip, mud:b.adherence_boue||0};
}

// Les distances affichées et les coordonnées du moteur utilisent la même échelle.
COURSES.push(
 {id:'sancy',mode:'sancy',name:'Puy de Sancy',km:32.4,length:19000,difficulty:4,emoji:'⛰️',desc:'Montée au sommet, crêtes et éboulis du massif du Sancy.'},
 {id:'express',mode:'express',name:'SaintéLyon · 45 km',km:45,length:20200,difficulty:4,emoji:'🌙',desc:'De Lyon à Saint-Étienne, entre sous-bois de nuit et chemins boueux.'}
);
selected=Math.max(0,COURSES.findIndex(c=>c.id===profile.course));
BIOMES.sancy=BIOMES.mountain;
BIOMES.express=BIOMES.saintelyon;
function route(dplus,profile,areas){
 return {dplus,actual:false,profile,segments:areas.map(([km,name,scene,surface,hazards,weather='sun',water=false])=>({km,name,scene,surface,hazards:hazards.split(' '),weather,water}))};
}
ROUTE_DATA.forest=route(320,[[0,750],[1,820],[2,810],[3,895],[4,900],[5.3,1070],[6,994],[7,870],[8,780]],[
 [0,'Sous-bois',0,'forest','root rock log branch'],[2,'Les racines',1,'mud','mud root log branch','rain'],
 [4,'Clairière · ravito',0,'forest','branch stump root','sun',true],[5.4,'Le ruisseau',2,'river','creek rock mud'],[6.7,'Retour en forêt',0,'trail','log root branch']
]);
ROUTE_DATA.sancy=route(1850,[[0,1050],[4,1360],[8,1210],[12,1600],[15,1530],[17,1886],[20,1450],[23,1660],[26,1320],[28,1550],[32.4,1050]],[
 [0,'Pied du Sancy',0,'trail','root log rock'],[7,'Alpages',1,'trail','rock creek','sun',true],[14,'Crête du Sancy',2,'scree','gravel rock','wind'],[20,'Col · ravito',1,'trail','rock gravel','fog',true],[27,'Descente',0,'forest','branch stump log']
]);
ROUTE_DATA.express=route(1250,[[0,180],[5,240],[10,330],[14,280],[17,425],[23,345],[29,520],[34,430],[39,640],[43,730],[45,615]],[
 [0,'Lyon',0,'road','barrier rock','night'],[8,'Chemins de nuit',1,'trail','root rock branch','night',true],[21,'Sous-bois',1,'mud','mud log branch','fog',true],[35,'Dernière montée',1,'trail','rock gravel','night',true],[42,'Saint-Étienne',2,'road','barrier','dawn']
]);
for(const [id,km,plus] of [['utmb',171,10040],['diagonale',173,10220]]){
 const c=COURSES.find(c=>c.id===id), f=km/c.km,d=ROUTE_DATA[id];
 d.profile.forEach(p=>p[0]*=f);d.segments.forEach(s=>s.km*=f);c.km=km;d.dplus=plus;
}
ROUTE_DATA.millau.dplus=780;
ROUTE_DATA.millau.profile=[[0,382],[2,430],[5,538],[7,762],[8.3,910],[9.4,1100],[10,1155],[12.8,1162],[15.7,1158],[17,985],[18,940],[20,715],[22.5,502],[23.7,382]];
// Lieux, illustration, terrains, primes des objectifs, chrono indicatif, catégorie.
const races={
 forest:['Chaîne des Puys','forest','Sentier 55 · Racines 20 · Rochers 15 · Bois 10',[300,500,800],55,0],
 millau:['Aveyron','millau','Sentier 65 · Piste 15 · Route 15 · Rochers 5',[500,800,1000],140,1],
 express:['Lyon → Saint-Étienne','lyon','Sentier 50 · Boue 20 · Piste 20 · Route 10',[1000,1500,2000],270,1],
 utmb:['Chamonix · France, Italie, Suisse','utmb','Sentier 52 · Pierrier 18 · Alpage 15 · Glacier 15',[2000,3000,5000],2790,2],
 diagonale:['La Réunion','diago','Forêt 40 · Pierrier 20 · Sentier 30 · Volcan 10',[5000,8000,10000],2640,2],
 sancy:['Massif du Sancy','sancy','Sentier 58 · Prairie 20 · Éboulis 14 · Piste 8',[600,1000,1200],330,0],
 saintelyon:['Saint-Étienne → Lyon','lyon','Forêt 45 · Chemins 35 · Route 20',[1500,2000,2500],520,1],
 night:['Traversée de nuit','lyon','Forêt · Sentier · Boue',[650,850,1000],300,0],
 crest:['Alpages','sancy','Prairie · Crêtes · Rochers',[450,600,800],155,0],
 mds:['Sahara','sand','Dunes · Hamada · Sable',[2600,3400,5100],2880,2],
 western:['Olympic Valley → Auburn','valley','Canyons · Rivière · Piste',[1800,2500,3500],1680,2],
 backyard:['25 × 5,9 km','forest_back','Pinède · Montée · Descente',[2000,2500,4200],1500,1]
};
const categories=['Tous','Classiques','Événements','Légendaires'];
const decimal=v=>v.toLocaleString('fr-FR',{maximumFractionDigits:2});
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const duration=min=>Math.floor(min/60)+' h '+String(min%60).padStart(2,'0');
const rank=()=>1+Math.floor(profile.xp/1000);
const goalKey=(c,i)=>c.id+'-'+i;
const goalDone=(c,i)=>!!profile.goals[goalKey(c,i)];
function objectives(c){
 const [, , ,prizes,minutes]=races[c.id==="training"?"forest":c.id==="backyard-5"?"backyard":c.id],noAid=['millau','express','utmb'].includes(c.mode);
 const goals=[
  ['Terminer la course',prizes[0],()=>true],
  ['Moins de '+duration(minutes),prizes[1],r=>raceTime(r)<minutes*60],
  [noAid?'Sans ravitaillement':'Sans faute',prizes[2],r=>noAid?!r.supplies:!r.misses]
 ];
 if(c.mode==='sancy')goals.push(['Moins de 4 ravitos',800,r=>r.supplies<4]);
 return goals;
}
function raceTime(r){
 if(r.course.mode==='backyard')return (r.restMinutes+r.elapsed*BACKYARD_CLOCK)*60;
 return r.elapsed*baseSpeed(r.course)*races[r.course.id][4]*60/r.course.length;
}
function profileSVG(c){
 const length=c.mode==='backyard'?BACKYARD_LAP_LENGTH:c.length;
 const heights=Array.from({length:101},(_,i)=>altitudeAt(c,i/100*(c.mode==='backyard'?5.899:c.km))??elevation(length*i/100,c));
 const lo=Math.min(...heights),range=Math.max(...heights)-lo||1;
 const path=heights.map((v,i)=>i*3+','+(72-64*(v-lo)/range).toFixed(1)).join(' ');
 return `<svg class="trace" viewBox="0 0 300 78" preserveAspectRatio="none" aria-label="Profil du parcours"><polygon fill="#ffc40040" points="0,78 ${path} 300,78"/><polyline fill="none" stroke="#ffdb24" stroke-width="3" points="${path}"/></svg>`;
}
let filter=0,courseScroll=0;
function courses(){
 display(`<h2>Parcours</h2><div class="tabs">${categories.map((n,i)=>`<button data-filter="${i}" class="${filter===i?'sel':''}">${n}</button>`).join('')}</div>
 ${Object.keys(races).map(id=>{
  const i=COURSES.findIndex(c=>c.id===id),c=COURSES[i],d=ROUTE_DATA[c.mode], [loc,pic,,prizes,,cat]=races[id];
  if(filter&&cat!==filter-1)return '';
  return `<button class="race ${i===selected?'picked':''}" data-course="${i}">
  <span style="background-image:url(assets/${pic}.webp)">${profile.best[id]?'✓ FINISHER':''}</span>
  <div><strong>${c.name}</strong><small>${loc}</small><b>${decimal(c.km)} km ${d?.dplus?' · +'+fmt(d.dplus*(c.loops||1))+' m':''}</b>
  <small>${profile.best[id]?'Record  '+clock(profile.best[id].time):['','Facile','Modéré','Sportif','Difficile','Expert','Extrême'][c.difficulty]}</small></div>
  <aside><i>▶</i>${goalDone(c,0)?'Détails':'● '+fmt(prizes[0])}</aside></button>`
 }).join('')}`);
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;courseScroll=0;courses()});
 document.querySelectorAll('[data-course]').forEach(b=>b.onclick=()=>{courseScroll=$('.sheet').scrollTop;selected=+b.dataset.course;profile.course=COURSES[selected].id;save();details()});
 $('.sheet').scrollTop=courseScroll;
}
function details(){
 const c=COURSES[selected],d=ROUTE_DATA[c.mode],[loc,pic,terrain,,minutes]=races[c.id==="training"?"forest":c.id==="backyard-5"?"backyard":c.id],record=profile.best[c.id],by=c.mode==='backyard';
 const tips=({express:'Frontale et crampons pour la boue.',night:'Améliore ta frontale avant la nuit.',utmb:'Privilégie les crampons neige et les bâtons.',millau:'Garde du souffle pour la montée au viaduc.',mds:'Bois régulièrement et protège-toi de la chaleur.',backyard:'Termine chaque boucle avant la prochaine heure.'})[c.mode]||'Économise ton énergie en montée et relance sur le plat.';
 display(`<button class="backlink" id="list">‹ PARCOURS</button>
 <div class="hero" style="background-image:url(assets/${pic}.webp)"><h2>${c.name}</h2><b>${loc}</b>
 <div>${decimal(c.km)} km ${d?.dplus?' · +'+fmt(d.dplus*(c.loops||1))+' m':''} · ${duration(minutes)} · ${c.difficulty}/6</div></div>
 <div class="pair"><article><h3>Profil ${by?'d’une boucle':''}</h3>${profileSVG(c)}<small>${d?'Altitude simulée · '+Math.min(...d.profile.map(a=>a[1]))+' à '+Math.max(...d.profile.map(a=>a[1]))+' m':'Relief simulé'}</small></article>
 <article><h3>Terrain</h3>${terrain.split(' · ').map(t=>`<div>${t.replace(/(\d+)$/,'$1 %')}</div>`).join('')}</article></div>
 <article><h3>Objectifs · prime unique</h3>${objectives(c).map(([label,price],i)=>`<div class="goal">${goalDone(c,i)?'★':'☆'} ${label}<b>${goalDone(c,i)?'Validé':'+'+fmt(price)+' ●'}</b></div>`).join('')}</article>
 <article><h3>Conseils</h3>${c.desc}. ${tips} ${by?'<br>Ravito à chaque boucle.':d?'<br>Ravitos aux km '+d.segments.filter(s=>s.water).map(s=>decimal(s.km)).join(' · '):''}</article>
 <article><h3>Record arcade</h3>${record?clock(record.time):'À établir'} · ${runnerName()} · ${currentGear(0).name}</article>
 <div class="actions launch"><button class="btn alt" id="gear">Équipement</button><button class="btn" id="go">▶ Lancer la course</button></div>`);
 $('#list').onclick=courses;$('#go').onclick=()=>begin();$('#gear').onclick=()=>shop(false,true);
}
const JUMP={duration:1.02,height:66,minSpeed:110,clearanceSpeed:132};
const OBSTACLE_DEFS={
 roots:{slot:0,crop:[11,114,338,101],w:68,h:20,left:-30,right:30,height:16,action:"jump"},
 rock:{slot:1,crop:[43,76,274,139],w:61,h:31,left:-26,right:26,height:27,action:"jump"},
 log:{slot:2,crop:[10,76,339,139],w:76,h:31,left:-34,right:34,height:26,action:"jump"},
 branch:{slot:3,crop:[8,10,343,205],w:145,h:87,left:-62,right:60,top:87,bottom:62,action:"duck"},
 mud:{slot:4,crop:[12,96,336,119],w:84,h:18,left:-39,right:39,height:5,action:"slow"},
 stream:{slot:5,crop:[9,75,339,140],w:82,h:29,left:-38,right:38,height:15,action:"slow"}
};
const RUN_HEIGHTS={homme:[[172,171,163,157,166,170,169,169],[134,147,154,130,123,142],[133,114,89,76,123,136]],femme:[[171,172,163,160,162,167,166,168],[130,144,151,124,131,140],[131,106,82,73,123,130]]};

const baseSpeed=c=>c.mode==='backyard'?182:c.id==='training'?105:112+6*c.difficulty;
const running=()=>screen==='run'&&run&&!run.finished&&!run.paused;
function jump(){
 if(!running()||!run.grounded||run.duck>0)return;
 // A brief input buffer accepts a tap just before the take-off mark.
 const next=run.objects.slice(run.first,run.first+14).find(o=>o.x>run.x&&!o.hit&&OBSTACLE_DEFS[o.type]);
 const early=next?next.x-run.x-clamp(run.speed,132,192)*.51:0;
 if(next&&next.type!=='branch'&&early>6&&early<=31){run.jumpAt=next.x-clamp(run.speed,132,192)*.51;return}
 run.jumpAt=null;
 run.airtime=0;run.jumpStarted=run.elapsed;run.grounded=false;run.jumpY=1;
 run.takeoff=clamp(run.speed,132,192);
 burst(run.x,groundY(run.x)-3,'dust',5);
}
function duck(){
 if(!running()||!run.grounded)return;
 run.jumpAt=null;run.duck=Math.max(1.38,208/clamp(run.speed*.86,104,161));
}
function supply(gel){
 if(!running())return;
 const r=run;
 if(gel){
  if(!r.gels||r.energy>=99)return showToast(r.gels?'Énergie au maximum':'Plus de gel');
  r.gels--;r.energy=Math.min(100,r.energy+32+bonus(5));
 }else{
  if(!r.flasks||r.water>=99)return showToast(r.flasks?'Hydratation au maximum':'Flasques vides');
  r.flasks--;r.water=Math.min(100,r.water+24);r.energy=Math.min(100,r.energy+8);
 }
 r.supplies++;updateHUD();
}
function poseFor(r){
 const air=!r.grounded,low=r.duck>0||r.flex>.12,u=r.airtime/JUMP.duration;
 const row=air||(!low&&r.land>0)?1:low?2:0;
 const frame=air?(u<.16?0:u<.34?1:u<.65?2:u<.84?3:4):
 low?(r.duck>0?(r.flex>.74?3:r.flex>.44?2:r.flex>.2?1:0):r.flex>.36?4:5):r.land>0?5:Math.floor(r.cycle)%8;
 const gender=profile.runner==='femme'?'femme':'homme';
 return {row,frame,gender,height:RUN_HEIGHTS[gender][row][frame]*116/192};
}
Object.assign(OBSTACLE_DEFS,{root:OBSTACLE_DEFS.roots,creek:OBSTACLE_DEFS.stream});
for(const [type,radius,height,action] of [['stump',21,33],['barrier',26,23],['heat',36,10,'slow'],['dune',36,21,'slow'],['gravel',26,11,'slow']]){
 OBSTACLE_DEFS[type]={left:-radius,right:radius,height,action:action||'jump'};
}
function contact(r,o,d,pose){
 const foot=pose.row===2?20:17,dist=r.x-o.x;
 if(dist-foot>=d.right)return 'past';
 if(dist+foot<=d.left)return false;
 const q=clamp(0,dist-foot,dist+foot);
 const y=groundY(r.x)-1-r.jumpY,gy=groundY(o.x)-q*slope(o.x,r.course);
 if(d.action==='duck')return y>gy-d.top&&y-pose.height<gy-d.bottom;
 const shape=d.action==='slow'||o.type==='barrier'?1:.45+.55*Math.sqrt(Math.max(0,1-(q/d.right)**2));
 return y>gy-d.height*shape+2&&y-pose.height<gy+3;
}
function resolve(r,mods){
 const pose=poseFor(r);
 while(r.first<r.objects.length&&r.objects[r.first].x<r.x-115)r.first++;
 for(let i=r.first;i<r.objects.length;i++){
  const o=r.objects[i],dx=o.x-r.x;
  if(dx>100)break;
  if(o.done)continue;
  if(o.type==='coin'||o.type==='drink'){
   if(Math.abs(dx)<25&&(o.type==='drink'?r.jumpY<24:Math.abs(r.jumpY+43-o.alt)<65)){
    collect(o);
    if(o.type==='coin')r.score+=10;
    else {r.supplies++;r.water=100;r.flasks=3;r.gels=Math.max(r.gels,2)}
   }
   continue;
  }
  const d=OBSTACLE_DEFS[o.type],state=contact(r,o,d,pose);
  if(state==='past'){
   o.done=true;
   if(!o.hit){r.score+=30;r.cleared++}
  }else if(state&&!o.hit){
   o.hit=true;r.misses++;
   const loss=1-(mods.grip+(o.type==='mud'?mods.mud:0))/100;
   if(d.action==='slow'){
    r.slow=1.6*loss;r.energy=Math.max(0,r.energy-9*loss);
    showToast(({mud:'Boue',creek:'Ruisseau',dune:'Sable',gravel:'Pierrier',heat:'Chaleur'})[o.type]+' · ralentissement');
   }else if(!r.inv){
    hit(o.type);r.stumble*=loss*(1-bonus(6)/100);
    if(r.finished)return;
   }
  }
 }
}
function update(dt){
 if(!running())return;
 sceneTime+=dt;
 const r=run,c=r.course,by=c.mode==='backyard';
 r.elapsed+=dt;
 if(by&&(r.lapElapsed+=dt)*BACKYARD_CLOCK>=60){finish(false);return}
 for(const t of ['inv','stumble','slow','duck','land'])r[t]=Math.max(0,r[t]-dt);
 if(keys.duck&&r.grounded)r.duck=Math.max(r.duck,.09);
 if(r.jumpAt!=null&&r.x>=r.jumpAt){r.jumpAt=null;jump()}
 r.flex=mix(r.flex,r.duck?1:0,Math.min(1,dt*14));
 if(!r.grounded){
  r.airtime+=dt;
  const u=Math.min(1,r.airtime/JUMP.duration);
  r.jumpY=4*JUMP.height*u*(1-u);
  if(u>=1){r.grounded=true;r.land=.10;burst(r.x,groundY(r.x)-3,'dust',6)}
 }
 const grade=slope(r.x,c),s=stage(c,r.x),mods=equipmentModifiers(c,s,grade);
 const sprint=keys.boost&&r.energy>8&&!r.duck&&r.grounded;
 let speed=baseSpeed(c)*mods.pace*clamp(1-grade*1.1,.76,1.17);
 if(grade>.02&&wearing('carbonPoles'))speed*=1.15;
 if(grade>.02&&wearing('mathieuWatch'))speed*=1.12;
 if(wearing('raceShoes'))speed*=1.05;
 if(s.surface==='sand')speed*=.86;
 if(s.surface==='scree')speed*=.93;
 if(sprint)speed*=1.48;
 if(r.slow)speed*=.58;
 if(r.stumble)speed*=.52;
 if(r.energy<6)speed*=.67;
 const target=!r.grounded?r.takeoff:r.duck?clamp(speed*.86,104,161):Math.min(speed,by?225:205);
 r.speed+=clamp(target-r.speed,-300*dt,240*dt);
 r.x=Math.min(c.length,r.x+r.speed*dt);
 r.cycle+=r.speed*dt*.103;
 r.lean=mix(r.lean,r.grounded?clamp(-Math.atan(grade)*.7,-.23,.23):0,dt*9);
 const heat=s.weather==='heat'?(wearing('trailGlasses')?.55:1)*(wearing('ultraCap')?.8:1):0;
 const loss=(sprint?19:r.duck?3:1.6)+Math.max(0,grade)*7+heat*2+(by?.08*r.lapsDone:0);
 r.water=Math.max(0,r.water-dt*((sprint?.75:.36)+heat*.48)*(1-bonus(3)/100));
 r.energy=clamp(r.energy+dt*((sprint||r.duck?0:5.7)-loss*mods.fatigue*(1-profile.levels.vest*.09)-(r.water<6?7:0)),0,100);
 if(s.index!==r.stage){r.stage=s.index;if(r.x>100)showToast(s.name)}
 resolve(r,mods);if(r.finished)return;
 camX=mix(camX,r.x-W*.27,Math.min(1,dt*10));
 camHeight=mix(camHeight,elevation(r.x,c),Math.min(1,dt*5));
 updateEffects(dt);
 if(++r.steps%4===0)updateHUD();
 if(by&&r.x>=(r.lapsDone+1)*BACKYARD_LAP_LENGTH){backyardPit();return}
 if(r.x>=c.length)finish(true);
}
function finish(win){
 if(!run||run.finished)return;
 const r=run,c=r.course,training=c.id==='training'||c.id==='backyard-5';
 r.finished=true;screen='results';keys.boost=keys.duck=false;stopBoost();
 $('#hud').classList.remove('on');$('#controls').classList.remove('on');
 let amount=r.coins+(win&&!training?20+c.difficulty*20:0),xp=r.score+(win?300:0);
 let marks='';
 if(win&&!training){
  profile.wins++;
  profile.unlocked=Math.max(profile.unlocked,Math.min(COURSES.length-1,selected+1));
  if(c.loops===25)profile.owned.backyardFinisher=true;
  objectives(c).forEach(([name,price,ok],i)=>{
   const reward=ok(r)&&!goalDone(c,i);
   if(reward){amount+=price;profile.goals[goalKey(c,i)]=true}
   marks+=`<div class="goal">${ok(r)?'★':'☆'} ${name}<b>${reward?'+'+fmt(price)+' ●':goalDone(c,i)?'Validé':'—'}</b></div>`;
  });
 }
 if(win&&(!profile.best[c.id]||r.elapsed<profile.best[c.id].time))profile.best[c.id]={time:r.elapsed,coins:r.coins};
 profile.coins+=amount;profile.xp+=xp;save();
 $('#modal').classList.add('on');
 $('#modal').innerHTML=`<div class="dialog"><span class="eyebrow">${c.name}</span><h2>${win?'Arrivée !':r.hearts<=0?'Fin de course':r.lapElapsed*BACKYARD_CLOCK>=60?'Départ manqué':'Course arrêtée'}</h2>
 <div class="result"><div><b>${decimal(kmOf(r.x,c))}</b><small>km</small></div><div><b>${fmt(amount)}</b><small>pièces</small></div><div><b>${clock(r.elapsed)}</b><small>chrono arcade</small></div></div>
 <p>+${fmt(xp)} XP · ${r.cleared} obstacles franchis · ${r.misses} faute(s)</p>
 ${training?'Entraînement':'Temps simulé · '+duration(Math.floor(raceTime(r)/60))}${c.loops?' · '+r.lapsDone+' boucles':''}
 ${win&&c.loops===25?'<p>Maillot finisher débloqué !</p>':''}${marks}
 <div class="actions"><button class="btn alt" id="resShop">Boutique</button><button class="btn" id="retry">↻ Rejouer</button></div><button class="btn out full" id="resHome">Camp de base</button></div>`;
 $('#resShop').onclick=()=>shop(true);$('#retry').onclick=()=>begin(training?'training':undefined);$('#resHome').onclick=()=>nav('home');
}
function makeWorld(c){if(c.id==='training'){
 const obstacles=[[510,'root'],[925,'rock'],[1390,'branch'],[1760,'mud'],[2140,'log'],[2500,'rock'],[2900,'root'],[3210,'branch'],[3540,'creek'],[3900,'rock'],[4210,'log'],[4610,'branch'],[5020,'root']].map(([x,type])=>({x,type}));
 return [...obstacles,...Array.from({length:28},(_,i)=>({x:320+i*184+(hash(i+70)-.5)*58,type:'coin',alt:44}))].sort((a,b)=>a.x-b.x);
 }
 const objects=[],rng=c.difficulty*23;const gap=c.difficulty<=2?390-(c.difficulty-1)*40:c.difficulty===3?345:Math.max(280,355-(c.difficulty-3)*14);
 for(let i=0,x=730;x<c.length-240;i++,x+=gap+hash(i,rng)*110){
   const sec=sectionFor(c,x),st=stage(c,x),roll=hash(i+3,rng+4);let type;
   if(c.mode==='backyard'&&(x%BACKYARD_LAP_LENGTH<180||x%BACKYARD_LAP_LENGTH>BACKYARD_LAP_LENGTH-190))continue;
   if(sec){const list=sec.hazards;type=list[Math.min(list.length-1,Math.floor(roll*list.length))];}
   else if(st.name.includes('SOUS-BOIS'))type=['log','rock','branch','mud','stump'][Math.floor(roll*5)];
   else if(st.name.includes('RUISSEAU'))type=['creek','rock','log','branch'][Math.floor(roll*4)];
   else type=['rock','log','branch','mud','stump'][Math.floor(roll*5)];
   if(i===0&&(type==='branch'||type==='barrier'))type='log';
   // Racines apparentes dans les zones boisées, jamais sur le bitume, le désert ou le tablier.
   const wooded=(['forest','night','backyard','saintelyon','western','diagonale','utmb'].includes(c.mode))&&
     (!sec||['trail','mud','river','forest'].includes(sec.surface))&&
     !['PIERRIER','COL ALPIN','CANYONS BRÛLANTS','LUMIÈRES DE LYON'].some(s=>st.name.includes(s));
   if(wooded&&((type==='stump'&&hash(i,72)<.67)||(type==='log'&&hash(i,72)<.21)))type='root';
   // No obstacles in a real refreshment area; retain a clear run-up.
   if(sec&&sec.water&&Math.abs(kmOf(x,c)-sec.km)<.35)type='coin';
   objects.push({x,type,done:false,r:30,alt:type==='coin'?42:0,value:1});
   const start=x-200;for(let j=0;j<4;j++){const cx=start+j*47;if(cx<40||cx>=c.length)continue;const arc=i%5===2?Math.sin(Math.PI*j/3)*48:0;objects.push({x:cx,type:'coin',alt:44+arc,done:false,r:20,value:1})}
   if(!ROUTE_DATA[c.mode]&&i%7===5)objects.push({x:x+165,type:'drink',alt:45,done:false,r:25});
 }
 if(c.mode==='backyard'){for(let lap=0;lap<(c.loops||25);lap++){const x=(lap+1)*BACKYARD_LAP_LENGTH-140;objects.push({x,type:'drink',alt:45,r:25,done:false,checkpoint:'Ravito de la boucle '+(lap+1)})}return objects.sort((a,b)=>a.x-b.x)}
 const race=ROUTE_DATA[c.mode];if(race){for(const s of race.segments){if(!s.water)continue;const x=s.km/c.km*c.length+64;if(x<c.length-200)objects.push({x,type:'drink',alt:45,r:25,done:false,checkpoint:s.name})}}
 return objects.sort((a,b)=>a.x-b.x)}
function begin(mode){const original=COURSES[selected];const c=mode==='training'&&original.mode==='forest'?{...original,id:'training',name:'Forêt · entraînement',km:1.2,length:5600}:original.mode==='backyard'&&mode==='training'?{...original,id:'backyard-5',name:'Backyard · 5 boucles',km:29.5,length:BACKYARD_LAP_LENGTH*5,loops:5}:original;fx=[];last=0;run={course:c,x:0,speed:baseSpeed(c),water:100,flasks:3,gels:2,misses:0,supplies:0,score:0,cleared:0,first:0,cycle:0,flex:0,airtime:0,land:0,lean:0,slow:0,elapsed:0,energy:100,hearts:c.id==="training"?6:4+Math.min(3,profile.levels.shoes),coins:0,objects:makeWorld(c),jumpY:0,vy:0,duck:0,stumble:0,inv:0,paused:false,finished:false,grounded:true,jumpStarted:-100,steps:0,stage:-1,preview:false,lapsDone:0,lapElapsed:0,lastLapMinutes:0,restMinutes:0,waiting:false};camX=-W*.29;camHeight=elevation(0,c);keys.boost=false;keys.duck=false;screen='run';$('#app').classList.remove('menu-active','menu-home');$('#panel').classList.remove('home-panel');$('#modal').classList.remove('on');$('#panel').classList.add('hide');$('#hud').classList.add('on');$('#backyardHud').classList.toggle('on',c.mode==='backyard');$('#controls').classList.add('on');$('#courseName').textContent=c.name.toUpperCase();updateHUD();showToast(c.emoji+' '+c.name+' · GO !')}
function updateHUD(){if(!run)return;const c=run.course;$('#distance').textContent=c.mode==='backyard'?(lapKmOf(run.x,c).toFixed(1)+' / 5,9 km'):(run.x/c.length*c.km).toFixed(1)+' / '+c.km+' km';$('#progress').style.width=clamp((c.mode==='backyard'?(run.x%BACKYARD_LAP_LENGTH)/BACKYARD_LAP_LENGTH:run.x/c.length)*100,0,100)+'%';$('#hearts').textContent='♥ × '+run.hearts;$('#energy').style.width=clamp(run.energy,0,100)+'%';$('#energy').style.background=run.energy<25?'#ff8473':'#77ebd3';$('#wallet').textContent='🟡 '+run.coins;const sec=sectionFor(c,run.x);$('#sectionLabel').textContent=sec?sec.name:stage(c,run.x).name;if(c.mode==='backyard'){$('#byLap').textContent='BOUCLE '+String(Math.min(run.lapsDone+1,c.loops)).padStart(2,'0')+' / '+c.loops;const minutes=Math.min(60,Math.floor(run.lapElapsed*BACKYARD_CLOCK));$('#byClock').textContent='⏱ '+String(minutes).padStart(2,'0')+' / 60 MIN';$('#byClock').classList.toggle('urgent',minutes>=50);$('#byDplus').textContent='+180 m D+'}const alt=c.id==='training'?null:altitudeAt(c,kmOf(run.x,c));$('#altLabel').textContent=alt===null?'Profil arcade':Math.round(alt)+' m '+(ROUTE_DATA[c.mode].actual?'':'≈');$('#timer').textContent='◷ '+clock(run.elapsed);
 $('#energyNo').textContent=Math.round(run.energy)+' %';
 $('#waterNo').textContent=Math.round(run.water)+' %';
 $('#water').style.width=run.water+'%';
 $('#gel').textContent='⚡ Gel × '+run.gels;
 $('#drink').textContent='💧 Boire × '+run.flasks;
 const next=run.objects.slice(run.first,run.first+14).find(o=>!o.done&&!o.hit&&OBSTACLE_DEFS[o.type]&&o.x>=run.x);
 const cue=next&&run.grounded&&!run.duck&&next.x-run.x<(next.type==='branch'?122:clamp(run.speed,132,192)*.51+23);
 $('#leftKm').classList.toggle('cue',!!cue);
 $('#leftKm').textContent=cue?(next.type==='branch'?'↓ Baisse-toi':'↑ Saute !'):decimal(Math.max(0,c.km-kmOf(run.x,c)))+' km restants';
 $('#distance').textContent=$('#distance').textContent.replaceAll('.',',');
 drawRouteProfile()}
function drawRouteProfile(){const el=$('#routeProfile'),g=el.getContext('2d');const c=run?.course||COURSES[selected];if(!el)return;const pts=c.id==="training"?null:ROUTE_DATA[c.mode]?.profile;const routeKm=c.mode==='backyard'?BACKYARD_KM:c.km;const w=el.width,h=el.height;g.clearRect(0,0,w,h);g.fillStyle='rgba(4,32,38,.16)';g.fillRect(0,0,w,h);
 if(pts){const low=Math.min(...pts.map(a=>a[1])),high=Math.max(...pts.map(a=>a[1])),span=Math.max(100,high-low);const yy=v=>h-6-((v-low)/span)*(h-13);g.beginPath();for(let i=0;i<=160;i++){const km=i/160*routeKm,v=altitudeAt(c,km);i===0?g.moveTo(0,yy(v)):g.lineTo(w*i/160,yy(v))}g.strokeStyle='#ffdc41';g.lineWidth=2;g.stroke();g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fillStyle='rgba(255,194,44,.28)';g.fill()}
 else{g.beginPath();for(let i=0;i<=140;i++){const v=elevation(i/140*c.length,c);const y=h*.58-v*.12;i===0?g.moveTo(0,y):g.lineTo(i*w/140,y)}g.strokeStyle='#a7edd1';g.lineWidth=1.6;g.stroke()}
 const pos=clamp(c.mode==='backyard'?((run?.x||0)%BACKYARD_LAP_LENGTH)/BACKYARD_LAP_LENGTH:(run?.x||0)/c.length,0,1)*w;g.fillStyle='#eeff94';g.beginPath();g.arc(pos,pts?h-6-((altitudeAt(c,kmOf(run?.x||0,c))-Math.min(...pts.map(p=>p[1])))/Math.max(100,Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1]))))*(h-13):h*.5,3.8,0,7);g.fill();}
function hit(type){if(run.inv>0)return;burst(run.x,groundY(run.x)-18,'hit',15);run.hearts--;run.energy=clamp(run.energy-7,0,100);run.inv=1.2;run.stumble=.5;showToast(({rock:'🪨 Rocher !',log:'🪵 Tronc !',stump:'🌳 Souche !',branch:'🌿 Oups, la branche !',creek:'💦 Bain de pieds !',root:'🌳 Racines apparentes !',barrier:'🚧 Barrière !',dune:'🏜️ Dune molle !'}[type])||'Aïe !');if(run.hearts<=0)finish(false)}
function collect(o){o.done=true;burst(o.x,groundY(o.x)-(o.alt||42),o.type==='coin'?'coin':'water',o.type==='coin'?6:13);if(o.type==='coin'){run.coins+=(o.value||1);if(wearing('clemShirt')||wearing('backyardFinisher')){run.coinBonus=(run.coinBonus||0)+(o.value||1)*(wearing('clemShirt')?.25:.08);const extra=Math.floor(run.coinBonus);run.coins+=extra;run.coinBonus-=extra}}else{run.energy=clamp(run.energy+25+profile.levels.gel*12+(wearing('softFlask')?12:0),0,100);showToast('🧃 Ravito : énergie récupérée !')}}
function backyardPit(){const r=run,c=r.course;const minutes=Math.round(r.lapElapsed*BACKYARD_CLOCK);const spare=Math.max(0,60-minutes);stopBoost();keys.duck=false;r.waiting=true;r.paused=true;keys.boost=false;
 r.lapsDone++;r.lastLapMinutes=minutes;r.coins+=12+Math.min(12,r.lapsDone);if(r.lapsDone<c.loops)r.restMinutes+=spare;
 const recordKey=c.loops===5?'backyardTrainingBest':'backyardBest';profile[recordKey]=Math.max(profile[recordKey]||0,r.lapsDone);save();
 if(r.lapsDone>=c.loops){r.x=c.length;finish(true);return}
 $('#modal').classList.add('on');$('#modal').innerHTML=`<div class="dialog"><span class="eyebrow">⏱ DÉPART HORAIRE · ${String(r.lapsDone).padStart(2,'0')}/${c.loops}</span><h2>BOUCLE VALIDÉE !</h2><p>Tu as couvert 5,9 km et +180 m D+ en <b>${minutes} minutes virtuelles</b>. Prochain départ à l'heure pile.</p><div class="backyard-pit"><div class="line"><span>⏳ Pause disponible</span><span class="value">${spare} min</span></div><div class="line"><span>⚡ Énergie actuelle</span><strong>${Math.round(r.energy)}%</strong></div><div class="line"><span>🏁 Distance cumulée</span><strong>${(r.lapsDone*BACKYARD_KM).toFixed(1).replace('.',',')} km</strong></div></div><button id="byRest" class="btn full" ${spare<12?'disabled':''}>🥤 RAVITO COMPLET · +30 énergie</button><button id="byQuick" class="btn alt full" style="margin-top:10px">⚡ RAVITO EXPRESS · +10 énergie</button><p class="muted">Le temps est accéléré pour le jeu. Il n'y a pas d'attente réelle entre les départs.</p></div>`;
 const continueLap=(gain)=>{r.water=100;r.flasks=3;r.gels=2;r.energy=clamp(r.energy+gain+Math.min(15,profile.levels.gel*3),0,100);r.paused=false;r.waiting=false;r.lapElapsed=0;r.stage=-1;r.x=r.lapsDone*BACKYARD_LAP_LENGTH;$('#modal').classList.remove('on');$('#bank').textContent=fmt(profile.coins);showToast('🔔 DÉPART BOUCLE '+(r.lapsDone+1)+' !');updateHUD()};
 $('#byQuick').onclick=()=>continueLap(10);if(spare>=12)$('#byRest').onclick=()=>continueLap(30)
}
function pause(){if(screen!=='run'||!run||run.finished||run.waiting)return;keys.duck=false;stopBoost();run.paused=!run.paused;keys.boost=false;$('#modal').classList.toggle('on',run.paused);if(run.paused){$('#modal').innerHTML=`<div class="dialog"><div style="font-size:48px">⏸️</div><h2>Pause ravito</h2><p>« Il ne reste qu’une petite bosse » — le plus grand mensonge du trail.</p><button class="btn full" id="resume">▶ Reprendre</button><button class="btn alt full" id="quit" style="margin-top:10px">Abandonner et garder les pièces</button></div>`;$('#resume').onclick=pause;$('#quit').onclick=()=>finish(false)}}
function path(paint){ctx.beginPath();paint()}
function groundY(world){return H*.637-(elevation(world,run?.course||COURSES[selected])-camHeight)}
function biomeColors(){const b=stageBlend();return{sky:[mixColor(b.from.sky[0],b.to.sky[0],b.t),mixColor(b.from.sky[1],b.to.sky[1],b.t)],ground:mixColor(b.from.ground,b.to.ground,b.t),soil:mixColor(b.from.soil,b.to.soil,b.t),edge:mixColor(b.from.edge,b.to.edge,b.t),trees:[mixColor(b.from.trees[0],b.to.trees[0],b.t),mixColor(b.from.trees[1],b.to.trees[1],b.t)],flower:mixColor(b.from.flower,b.to.flower,b.t),accent:mixColor(b.from.accent,b.to.accent,b.t),back:mixColor(b.from.back,b.to.back,b.t),fog:mixColor(b.from.fog,b.to.fog,b.t),name:b.t<.5?b.from.name:b.to.name,index:b.index}}
// Effets légers et déterministes : pas d'images externes ni de dépendance.
function burst(worldX,worldY,type,n){if(!run)return;const palette={dust:['#c4af85','#ddd0ad'],coin:['#ffdf6a','#fff6b6'],water:['#7bd9eb','#e0ffff'],mud:['#9c7147','#61432d'],hit:['#ffb19b','#ffe1a0']};const colors=palette[type]||palette.dust;for(let i=0;i<n&&fx.length<85;i++){const a=(i/n)*Math.PI*2+hash(i,worldX)*.7,v=(type==='hit'?85:55)*(0.4+hash(i,worldX+23));fx.push({x:worldX,y:worldY,type,color:colors[i%2],vx:Math.cos(a)*v,vy:Math.sin(a)*v-(type==='water'?60:22),life:.35+hash(i,worldX)*.45,max:.8,rad:type==='coin'?2.5:1.5+hash(i,worldX+9)*2})}}
function updateEffects(dt){for(const p of fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.type==='water'?135:75)*dt;p.life-=dt}fx=fx.filter(p=>p.life>0)}
function drawEffects(){for(const p of fx){const xx=p.x-camX;if(xx< -30||xx>W+30)continue;ctx.globalAlpha=clamp(p.life/p.max,0,.9);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(xx,p.y,p.rad,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
function drawSkyParticles(){const c=run?.course||COURSES[selected],st=biomeColors(),weather=sectionFor(c,run?.x||0)?.weather,night=weather==='night'||c.mode==='night',rock=st.name.includes('PIERRIER')||st.name.includes('CRÊTE'),water=st.name.includes('RUISSEAU'),open=st.name.includes('CLAIRIÈRE')||st.name==='ALPAGE';let kind=weather==='heat'?'dust':weather==='rain'?'rain':weather==='snow'?'pollen':weather==='fog'?'mist':night?'fireflies':rock?'dust':water?'rain':open?'pollen':'mist';
 if(kind==='mist'){for(let i=0;i<6;i++){const y=H*(.34+i*.07),xx=((i*151+sceneTime*5*(i%2?1:-1))%(W+220))-110;const g=ctx.createLinearGradient(xx-100,y,xx+130,y);g.addColorStop(0,'rgba(235,248,235,0)');g.addColorStop(.5,'rgba(235,248,235,.07)');g.addColorStop(1,'rgba(235,248,235,0)');ctx.fillStyle=g;ctx.fillRect(xx-100,y,230,36)}}
 else if(kind==='rain'){ctx.strokeStyle='rgba(202,236,249,.35)';ctx.lineWidth=1.1;for(let i=0;i<34;i++){const xx=((i*83+sceneTime*95+camX*.08)%(W+40))-20,yy=(i*73+sceneTime*135)%(H*.76);ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-3.5,yy+12);ctx.stroke()}}
 else if(kind==='dust'||kind==='pollen'){for(let i=0;i<22;i++){let xx=((i*61+sceneTime*(kind==='dust'?-11:7)+camX*.1)%(W+80)+W+80)%(W+80)-40,yy=((i*97+sceneTime*(kind==='dust'?9:-7))%(H*.7)+H*.7)%(H*.7);ctx.fillStyle=kind==='dust'?'rgba(223,200,155,.24)':'rgba(255,247,180,.33)';ctx.beginPath();ctx.arc(xx,yy,1+(i%4)*.6,0,7);ctx.fill()}}
 else{for(let i=0;i<20;i++){const xx=(i*101+Math.sin(sceneTime*.6+i)*13+W*2)%(W+25),yy=H*.19+(i*59)%(H*.53);ctx.globalAlpha=.24+.32*(.5+.5*Math.sin(sceneTime*2+i));ctx.fillStyle=i%3===0?'#dbfbff':'#b9ee95';ctx.beginPath();ctx.arc(xx,yy,1.2+(i%3)*.6,0,7);ctx.fill()}ctx.globalAlpha=1}
}

function drawViaduct(x,y,s=.85,behind=false){ctx.save();ctx.translate(x,y);ctx.globalAlpha=behind?.38:.82;
  ctx.fillStyle=behind?'#9aa6af':'#d8e3e9';ctx.fillRect(-125*s,0,250*s,5*s);ctx.fillStyle=behind?'#798c97':'#a7b9c3';ctx.fillRect(-125*s,5*s,250*s,3*s);
  for(const px of [-78,-22,48,108]){ctx.fillStyle=behind?'#82909b':'#c7d0d6';ctx.beginPath();ctx.moveTo((px-5)*s,8*s);ctx.lineTo((px+5)*s,8*s);ctx.lineTo((px+2)*s,73*s);ctx.lineTo((px-2)*s,73*s);ctx.closePath();ctx.fill()}
  for(const px of [-72,56]){ctx.fillStyle=behind?'#c4c9ce':'#eff4f5';ctx.beginPath();ctx.moveTo((px-3)*s,-1*s);ctx.lineTo((px-2)*s,-83*s);ctx.lineTo((px+2)*s,-83*s);ctx.lineTo((px+4)*s,-1*s);ctx.closePath();ctx.fill();ctx.strokeStyle=behind?'#a4b4bd':'#f5fbfc';ctx.lineWidth=1.2*s;for(let k=1;k<=5;k++){let off=k*15*s;ctx.beginPath();ctx.moveTo(px*s,-80*s);ctx.lineTo(px*s-off,-2*s);ctx.moveTo(px*s,-80*s);ctx.lineTo(px*s+off,-2*s);ctx.stroke()}}
  ctx.restore();ctx.globalAlpha=1}
// V7.3 — Aucun pylône ou hauban n'est dessiné par-dessus la photo du viaduc.
// Les pylônes du panorama HD suffisent ; le garde-corps de la piste est conservé.
function millauBridge(c=run?.course||COURSES[selected],world=run?.x||0){
 return c.mode==='millau'&&sectionFor(c,world)?.surface==='bridge';
}
function drawMillauBridgeRail(){
 const c=run?.course||COURSES[selected];if(!millauBridge(c))return;
 ctx.save();
 // Parapet discret de la chaussée sur lequel se déplace le coureur.
 for(let x=-12;x<W+28;x+=6){const y=groundY(camX+x);if(x===-12){ctx.beginPath();ctx.moveTo(x,y-24)}else ctx.lineTo(x,y-24)}
 ctx.strokeStyle='rgba(240,245,248,.91)';ctx.lineWidth=2.2;ctx.stroke();
 ctx.beginPath();for(let x=-12;x<W+28;x+=6){const y=groundY(camX+x);if(x===-12)ctx.moveTo(x,y-12);else ctx.lineTo(x,y-12)}
 ctx.strokeStyle='rgba(173,189,200,.68)';ctx.lineWidth=1.3;ctx.stroke();
 for(let world=Math.floor(camX/60)*60;world<camX+W+60;world+=60){const x=world-camX,y=groundY(world);ctx.strokeStyle='rgba(206,221,227,.74)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-23);ctx.lineTo(x,y-6);ctx.stroke()}
 ctx.restore();
}
function drawCourseLandmarks(c,prog,st){
 if(c.mode==='backyard'){
  const lap=backyardRound(run?.x||0),local=(run?.x||0)%BACKYARD_LAP_LENGTH,night=lap>=8&&lap<18;
  ctx.fillStyle=night?'rgba(165,179,210,.35)':'rgba(226,230,232,.55)';ctx.beginPath();ctx.moveTo(W*.08,H*.48);ctx.lineTo(W*.26,H*.23);ctx.lineTo(W*.43,H*.48);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(W*.33,H*.5);ctx.lineTo(W*.56,H*.27);ctx.lineTo(W*.77,H*.5);ctx.closePath();ctx.fill();
  if(local<520||local>BACKYARD_LAP_LENGTH-550){ctx.fillStyle='rgba(29,68,65,.78)';ctx.fillRect(W*.16,H*.59,112,35);for(let i=0;i<3;i++){const tx=W*(.08+i*.34),ty=H*.655;ctx.fillStyle=i%2?'#e0a86c':'#e2c08f';ctx.beginPath();ctx.moveTo(tx-32,ty+9);ctx.lineTo(tx,ty-23);ctx.lineTo(tx+32,ty+9);ctx.closePath();ctx.fill();ctx.fillStyle='#334848';ctx.fillRect(tx-5,ty-8,10,16)}ctx.fillStyle='#d5f6bb';ctx.font='900 12px system-ui';ctx.fillText('BASE CAMP',W*.2,H*.60);}
  else{ctx.fillStyle='rgba(36,72,68,.30)';for(let i=0;i<4;i++){const tx=W*(.1+i*.24);ctx.beginPath();ctx.moveTo(tx,H*.59);ctx.lineTo(tx-19,H*.71);ctx.lineTo(tx+19,H*.71);ctx.closePath();ctx.fill()}}
  if(night){ctx.fillStyle='rgba(245,240,182,.75)';for(let i=0;i<15;i++){const px=(i*79)%W,py=H*.05+(i*31)%(H*.31);ctx.fillRect(px,py,1.5,1.5)}}
 } else if(c.mode==='millau'){
  const km=prog*c.km;
  // Avant le viaduc, les pylônes grandissent puis se rapprochent de la caméra.
  if(km<5){drawViaduct(W*(.78-(km/5)*.18),H*.43,.48+km*.037,false);ctx.fillStyle='rgba(85,171,199,.22)';ctx.fillRect(0,H*.63,W*.55,7)}
  else if(km<10){drawViaduct(W*(.67-(km-5)*.035),H*.37,.72+(km-5)*.17,false);ctx.fillStyle='rgba(119,131,116,.26)';ctx.beginPath();ctx.moveTo(W*.3,H*.66);ctx.lineTo(W*.65,H*.48);ctx.lineTo(W,H*.66);ctx.fill()}
  else if(km<=15.7){
   // Sur le tablier, aucune silhouette du viaduc n'est dessinée à l'arrière-plan.
   // Le paysage de la vallée reste visible entre les pylônes.
  }
  else{drawViaduct(W*(.25-(km-15.7)*.019),H*.44,.8-(km-15.7)*.038,true);ctx.fillStyle='rgba(97,121,129,.22)';for(let i=0;i<6;i++)ctx.fillRect(W*(.6+i*.06),H*.59-(i%3)*6,12,13)}
 } else if(c.mode==='saintelyon'){
  for(let i=0;i<48;i++){const xx=(i*31)%W,yy=H*(prog>.72?.62:.69)+Math.sin(i)*3;ctx.fillStyle=(i%3===0?'rgba(255,210,126,.55)':'rgba(255,239,179,.34)');if((prog<.15&&xx<W*.24)||(prog>.8&&xx>W*.7)){ctx.fillRect(xx,yy,2,2)}}
  ctx.strokeStyle='rgba(197,226,148,.22)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W;x+=12){ctx.lineTo(x,H*.54+Math.sin((x+camX*.03)/90)*8)}ctx.stroke()
 } else if(c.mode==='utmb'){
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(W*.08,H*.43);ctx.lineTo(W*.2,H*.18);ctx.lineTo(W*.32,H*.43);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(W*.26,H*.45);ctx.lineTo(W*.42,H*.2);ctx.lineTo(W*.57,H*.45);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(177,198,211,.44)';ctx.fillRect(W*.1,H*.45,W*.5,6)
 } else if(c.mode==='diagonale'){
  ctx.fillStyle='rgba(78,88,88,.44)';ctx.beginPath();ctx.moveTo(W*.08,H*.56);ctx.lineTo(W*.22,H*.26);ctx.lineTo(W*.34,H*.55);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(W*.3,H*.58);ctx.lineTo(W*.48,H*.28);ctx.lineTo(W*.62,H*.58);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(124,185,98,.35)';ctx.lineWidth=4;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(W*(.66+i*.05),H*.7);ctx.lineTo(W*(.64+i*.05),H*.58);ctx.moveTo(W*(.66+i*.05),H*.7);ctx.lineTo(W*(.69+i*.05),H*.6);ctx.stroke()}
 } else if(c.mode==='mds'){
  for(let i=0;i<3;i++){const bx=W*(.15+i*.28),by=H*(.59-.03*i),w=W*.22;ctx.fillStyle=i%2?'rgba(242,208,138,.32)':'rgba(219,171,98,.28)';ctx.beginPath();ctx.moveTo(bx-w*.5,by);ctx.quadraticCurveTo(bx,by-38-i*10,bx+w*.5,by);ctx.closePath();ctx.fill()}ctx.fillStyle='rgba(78,53,36,.35)';ctx.fillRect(W*.72,H*.61,34,12);ctx.fillStyle='rgba(173,116,70,.46)';ctx.fillRect(W*.7,H*.58,70,14)
 } else if(c.mode==='western'){
  ctx.fillStyle='rgba(152,98,65,.34)';ctx.fillRect(W*.08,H*.47,W*.16,H*.12);ctx.fillRect(W*.3,H*.41,W*.2,H*.18);ctx.fillStyle='rgba(117,177,188,.28)';ctx.fillRect(W*.58,H*.67,W*.26,6);ctx.fillStyle='rgba(96,72,55,.3)';ctx.fillRect(W*.58,H*.55,W*.18,H*.1)
 }
}
// V7.3 — panoramas originaux en pixel-art pour Millau.
// Les couches 2D sont précalculées à résolution réduite. Aucun dessin lourd par frame.
const MILLAU_VISUAL_ZONES=[
 {km:0,name:'Vallée du Tarn',sky:['#3e8cbd','#9bd3dc','#e9e6ca'],far:['#91a99a','#6f8d8b'],mid:['#708f78','#47755f'],land:'#638c64',stone:'#d6c59d',accent:'#71cbd5'},
 {km:5,name:'Montée sous les piles',sky:['#468fbf','#a6ceda','#e6ddc5'],far:['#a4b5a9','#809d99'],mid:['#a9aa87','#7c866a'],land:'#8b956c',stone:'#d8bd92',accent:'#c4ad82'},
 {km:10,name:'Sur le viaduc',sky:['#4086b9','#a9c9da','#dce8db'],far:['#93b8b6','#6b9b97'],mid:['#709a87','#437e76'],land:'#6c947f',stone:'#e7dec2',accent:'#7dd2de'},
 {km:15.7,name:'Causse Rouge',sky:['#427db0','#9ec6d5','#f3d0ad'],far:['#a5b1a6','#8b9888'],mid:['#b69c76','#987e63'],land:'#998866',stone:'#e2be90',accent:'#dcae75'},
 {km:20,name:'Descente vers Millau',sky:['#367ba8','#8ac1ca','#eee4ca'],far:['#8eaaaa','#699a90'],mid:['#719b82','#487d65'],land:'#5a9777',stone:'#d2bea0',accent:'#6fc9da'}
];
const MILLAU_ART_W=768,MILLAU_ART_H=480;
const millauArtCache=new Map();
function millauRand(n){const x=Math.sin(n*127.19+78.233)*43758.5453;return x-Math.floor(x)}
function millauBlend(km){
 let i=0;while(i<MILLAU_VISUAL_ZONES.length-1&&km>=MILLAU_VISUAL_ZONES[i+1].km+.45)i++;
 const next=MILLAU_VISUAL_ZONES[i+1];if(!next)return{a:i,b:i,mix:0};
 const start=next.km-.8,end=next.km+.45;
 return{a:i,b:i+1,mix:km<=start?0:km>=end?1:smooth((km-start)/(end-start))};
}
function paintMillauArt(zoneIndex,depth){
 const z=MILLAU_VISUAL_ZONES[zoneIndex],cw=MILLAU_ART_W,ch=MILLAU_ART_H;
 const cn=document.createElement('canvas');cn.width=cw;cn.height=ch;
 const p=cn.getContext('2d',{alpha:depth>0});p.imageSmoothingEnabled=false;
 const fill=(color,x,y,w,h)=>{p.fillStyle=color;p.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
 const poly=(color,points)=>{p.fillStyle=color;p.beginPath();p.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)p.lineTo(points[i][0],points[i][1]);p.closePath();p.fill()};
 const rowHill=(base,amp,waves,color,salt)=>{
  const pts=[[0,ch]];for(let x=0;x<=cw;x+=4){const a=x/cw*Math.PI*2;const y=base+Math.sin(a*waves+salt)*amp+Math.sin(a*(waves*2)+salt*.3)*amp*.35+Math.sin(a*4)*amp*.15;pts.push([x,Math.round(y/2)*2])}pts.push([cw,ch]);poly(color,pts);
 };
 const blockCloud=(x,y,s,alpha=1)=>{
  p.globalAlpha=alpha;
  fill('#d8e9e8',x-18*s,y+1*s,38*s,4*s);
  fill('#f4f4de',x-11*s,y-5*s,22*s,7*s);
  fill('#faf5df',x-5*s,y-9*s,13*s,5*s);
  fill('#ffffff',x-20*s,y,y===0?0:14*s,3*s);
  p.globalAlpha=1;
 };
 const fir=(x,base,h,salt,colors)=>{
  const w=h*.3;fill(colors[1],x-2,base-h*.7,4,h*.7);
  for(let j=0;j<4;j++){
   const y=base-h*(.95-j*.18),span=w*(.4+j*.20);
   poly(j%2?colors[0]:colors[1],[[x,y],[x-span,y+h*.25],[x+span,y+h*.25]]);
  }
 };
 const leafy=(x,base,h,salt)=>{
  fill('#665a47',x-3,base-h*.59,7,h*.60);
  for(let j=0;j<12;j++){
   const a=j*2.399+salt,r=h*(.08+.18*millauRand(j+salt*30)),size=h*(.11+.05*millauRand(j*13+salt));
   fill(j%4===0?'#a4bf70':j%3===0?'#42694d':'#6e995f',x+Math.cos(a)*r-size*.5,base-h*.75+Math.sin(a)*r*.65-size*.4,size,size*.67);
  }
 };
 const stoneTexture=(x,y,w,h,seed)=>{
  for(let i=0;i<80;i++){
   const xx=x+millauRand(i+seed)*w, yy=y+millauRand(i*17+seed)*h;
   const r=millauRand(i*31+seed);
   fill(r>.65?'#efe1b5':r>.28?'#bd9572':'#a28a75',xx,yy,2+4*r,1+3*r);
  }
 };
 if(depth===0){
  // Grand ciel discretement pixellisé et nuages à pans rectilignes.
  const sky=p.createLinearGradient(0,0,0,ch);sky.addColorStop(0,z.sky[0]);sky.addColorStop(.54,z.sky[1]);sky.addColorStop(.85,z.sky[2]);sky.addColorStop(1,z.sky[2]);p.fillStyle=sky;p.fillRect(0,0,cw,ch);
  for(let i=0;i<9;i++){
   const xx=(i*121+zoneIndex*37)%cw,yy=55+(i*31+zoneIndex*19)%108,s=.8+millauRand(i+zoneIndex)*.9;
   blockCloud(xx,yy,s,.7);
  }
  if(zoneIndex===3){ // lumière chaude sur le plateau
   fill('#f8d9a1',578,66,34,30);fill('#fff0bc',584,71,23,20);fill('#fff9d9',591,77,10,10)
  }else {fill('#ffe7ae',574,81,27,26);fill('#fff1c4',579,86,18,18)}
  rowHill(246,36,1,z.far[0],.24);
  rowHill(290,30,2,z.far[1],1.5);
  // Falaises jurassiques lointaines avec facettes claires.
  for(let k=0;k<5;k++){
   const x=k*183-25,y=256+(k%3)*18,ht=54+(k*19)%45;
   poly(z.stone,[[x,y+ht],[x+7,y+11],[x+33,y-9],[x+95,y+1],[x+133,y+ht]]);
   poly('#998f7b',[[x+73,y+2],[x+95,y+1],[x+133,y+ht],[x+104,y+ht]]);
   fill('#e5d9b7',x+22,y+5,43,4);
   stoneTexture(x+15,y+8,75,ht*.62,k*55+23);
  }
  // Bande de vallée et cours du Tarn au fond.
  rowHill(363,24,1,'#628b77',2.2);
  if(zoneIndex===0||zoneIndex===2||zoneIndex===4){
   const riverColor=zoneIndex===2?'#62bdcf':'#70b9ce';
   poly(riverColor,[[0,442],[91,421],[207,438],[342,409],[496,422],[638,396],[768,418],[768,480],[0,480]]);
   for(let k=0;k<20;k++){const x=(k*77)%768,y=416+(k*13)%36;fill('#c3edec',x,y,15+(k%4)*5,2)}
  }
  // Ville à l'horizon visible au départ et au retour.
  if(zoneIndex===0||zoneIndex===4){
   for(let i=0;i<50;i++){
    const x=i*17-3+(i%3)*2,base=389+(i%5)*2,h=12+(i*7)%24;
    fill(i%3===0?'#e2ceb0':'#ddcfb4',x,base-h,14,h);
    poly(i%2===0?'#a66b53':'#ba805f',[[x-2,base-h],[x+7,base-h-7],[x+16,base-h]]);
    if(i%4===0)fill('#755b50',x+5,base-h+7,3,4)
   }
   fill('#e8dcc1',380,335,17,59);poly('#b78765',[[377,335],[388,322],[401,335]]);fill('#8a806b',387,326,3,5);
  }
  if(zoneIndex===1){ // le viaduc devient visible dans la montée
   p.globalAlpha=.7;
   fill('#d7e2e4',300,301,10,123);fill('#d7e2e4',475,309,8,100);
   fill('#e9eeec',246,330,304,7);
   for(let j=0;j<5;j++){p.strokeStyle='#f2f7f2';p.lineWidth=2;p.beginPath();p.moveTo(305,307);p.lineTo(239+j*31,331);p.moveTo(479,313);p.lineTo(417+j*31,330);p.stroke()}
   p.globalAlpha=1;
  }
  if(zoneIndex===2){ // vue vertigineuse depuis le tablier
   for(let i=0;i<17;i++){
    const x=i*57+6,y=420+Math.sin(i*.67)*5;
    fill(i%3===0?'#dbe6d5':'#a4c7b3',x,y,39,3)
   }
  }
 }else if(depth===1){
  // Reliefs proches, plus contrastés, qui évoluent selon le biome.
  if(zoneIndex===0||zoneIndex===4){
   rowHill(384,18,2,'#4c826c',2.6);
   rowHill(429,22,2,'#346d60',.3);
   for(let k=0;k<17;k++)fir(k*48+5,435+(k%3)*4,47+(k*23)%46,k,['#285e51','#347968']);
   if(zoneIndex===0){
    // Clocher et belvédère de Millau sur le coteau
    fill('#d8caa7',600,382,20,43);fill('#ad7757',605,372,11,11);
    poly('#a86a4e',[[598,382],[610,363],[623,382]]);
   }
  }else if(zoneIndex===1){
   rowHill(390,35,2,'#8e9d83',2.2);rowHill(432,26,3,'#738b70',.3);
   for(let k=0;k<15;k++){
    const x=k*57+8,h=31+((k*17)%36),y=424+(k%3)*3;
    poly('#b99f77',[[x-27,y],[x-22,y-h],[x+7,y-h-7],[x+24,y-h*.55],[x+37,y]]);
    fill('#e2cc9b',x-16,y-h-2,21,5);
    if(k%4===0)fir(x+30,425,32,k,['#4c6d4e','#6a8b5a']);
   }
  }else if(zoneIndex===2){
   rowHill(408,31,2,'#3d8074',.5);rowHill(450,18,2,'#346d68',2.9);
   for(let k=0;k<19;k++)fir(k*43-10,448,39+(k*11)%29,k,['#295d57','#32756b']);
  }else{
   rowHill(403,27,2,'#a48e70',1.6);rowHill(440,19,3,'#857b66',.8);
   for(let k=0;k<19;k++){
    const x=k*43+6,y=427+(k%5)*4,r=14+(k%4)*8;
    poly('#bba078',[[x-r,y+9],[x-r*.48,y-r*.77],[x+r*.31,y-r],[x+r,y+10]]);
    fill('#dfbf92',x-r*.3,y-r*.65,r*.55,3);
    if(k%3===0){fill('#61795a',x+r,y-3,4,7);fill('#8aa16c',x+r-5,y-8,12,6)}
   }
  }
 }else{
  // Plan proche : feuillages, escarpements, branches et végétation.
  const dry=zoneIndex===1||zoneIndex===3;
  for(let i=0;i<14;i++){
   const x=i*61+millauRand(i+zoneIndex*29)*32,y=468+(i%3)*6;
   if(dry){
    poly(i%2===0?'#d5b08a':'#ac8d70',[[x-20,y+11],[x-15,y-9],[x+6,y-23],[x+23,y+11]]);
    fill('#ead2a1',x-13,y-9,16,2);
    if(i%2===0){fill('#5c7957',x+24,y+6,3,16);fill('#a1ad6c',x+17,y+3,17,5)}
   }else{
    if(i%3===0)leafy(x,488,58+(i*7)%27,i);
    else fir(x,489,57+(i*17)%48,i,['#245c4b','#377d57']);
   }
  }
  for(let i=0;i<45;i++){
   const x=i*19+3, y=451+(i*11)%19;
   if(dry){fill(i%2?'#d8c4a5':'#7b8b61',x,y,5,2)}
   else {fill(i%3?'#a1cb7f':'#44885b',x,y,3,4)}
  }
 }
 return cn;
}
function millauArt(zone,depth){const key=zone+':'+depth;if(!millauArtCache.has(key))millauArtCache.set(key,paintMillauArt(zone,depth));return millauArtCache.get(key)}

// V7.3 — Cinq panoramas HD. Les bandes floues `vallee-*.webp` sous la piste
// ont été supprimées. Le paysage et le sol sont désormais deux plans distincts.
const MILLAU_STAGE_LIMITS=[0,5,10,15.7,20,23.7];
const millauScenes=Array.from({length:5},(_,i)=>{
 const pano=new Image();
 pano.decoding='async';
 pano.src='./assets/millau/panorama-'+(i+1)+'.webp?v=61';
 return {pano};
});
function millauSceneReady(){return millauScenes.every(s=>s.pano.complete&&s.pano.naturalWidth>0)}
function millauStagePan(stage,km,img,visibleWidth){
 const a=MILLAU_STAGE_LIMITS[stage],b=MILLAU_STAGE_LIMITS[stage+1];
 const t=smooth(clamp((km-a)/(b-a),0,1));
 const room=Math.max(0,img.naturalWidth-visibleWidth);
 const edges=[[.22,.94],[.10,.82],[.015,.95],[.15,.92],[.16,.86]];
 return Math.max(0,Math.min(room,room*(edges[stage][0]+(edges[stage][1]-edges[stage][0])*t)));
}
function millauImageStage(image,stage,km,alpha,y,renderHeight){
 if(!image.complete||!image.naturalWidth||alpha<.002)return;
 const scale=renderHeight/image.naturalHeight;
 const sourceWidth=Math.min(image.naturalWidth,Math.max(1,W/scale));
 const sx=millauStagePan(stage,km,image,sourceWidth);
 ctx.globalAlpha=alpha;
 ctx.imageSmoothingEnabled=true;
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,sx,0,sourceWidth,image.naturalHeight,0,y,W,renderHeight);
}
function millauBlendLayers(km,y,height){
 const b=millauBlend(km);
 ctx.save();
 millauImageStage(millauScenes[b.a].pano,b.a,km,1,y,height);
 if(b.a!==b.b&&b.mix>.003)
  millauImageStage(millauScenes[b.b].pano,b.b,km,b.mix,y,height);
 ctx.restore();
}
function drawMillauPhotoLandscape(c,prog){
 if(!millauSceneReady())return false;
 const km=prog*c.km;
 const skyTop=ctx.createLinearGradient(0,0,0,H*.75);
 skyTop.addColorStop(0,'#1370c7');skyTop.addColorStop(.5,'#339ee1');skyTop.addColorStop(1,'#c4e0cb');
 ctx.fillStyle=skyTop;ctx.fillRect(0,0,W,H);
 millauBlendLayers(km,0,H*.765);
 return true;
}
// La surface reste liée aux véritables sections du parcours, pas à l'image.
function millauPhotoSurface(c,world){return sectionFor(c,world)?.surface||'trail'}
function drawMillauPhotoGround(c){
 if(!millauSceneReady())return false;
 // Tout ce qui est sous la piste est un sol cohérent, plus une seconde image
 // recadrée (fleurs/rochers flous) qui donnait l'impression d'un décor coupé.
 ctx.save();
 ctx.beginPath();ctx.moveTo(0,H);
 for(let sx=0;sx<=W+8;sx+=4)ctx.lineTo(sx,groundY(camX+sx));
 ctx.lineTo(W,H);ctx.closePath();ctx.clip();
 for(let sx=0;sx<W+16;sx+=12){
  const wx=camX+sx,gy=groundY(wx),surf=millauPhotoSurface(c,wx);
  const base=surf==='bridge'?'#354d63':surf==='road'?'#465765':surf==='gravel'?'#84745c':'#827253';
  ctx.fillStyle=base;ctx.fillRect(sx,gy,13,H-gy+2);
 }
 // Profondeur douce et uniforme pour éviter le grand aplat de couleur.
 const shade=ctx.createLinearGradient(0,H*.72,0,H);
 shade.addColorStop(0,'rgba(6,24,29,0)');
 shade.addColorStop(1,'rgba(7,21,26,.65)');
 ctx.fillStyle=shade;ctx.fillRect(0,H*.7,W,H*.3);
 // Quelques petits minéraux statiques : ils suivent le monde en défilant.
 for(let i=Math.floor(camX/42)-2;i<=Math.ceil((camX+W)/42)+2;i++){
  const wx=i*42,x=wx-camX,gy=groundY(wx),surf=millauPhotoSurface(c,wx);
  const c1=surf==='bridge'||surf==='road'?'#8496a3':'#b9a387';
  const c2=surf==='bridge'||surf==='road'?'#263949':'#645944';
  for(let k=0;k<3;k++){
   const yy=gy+19+k*39+hash(i,k+87)*14;
   if(yy>H-6)continue;
   ctx.globalAlpha=k===0?.40:.19;
   ctx.fillStyle=k%2?c2:c1;
   ctx.fillRect(Math.round(x+hash(i,k+9)*23),Math.round(yy),3+Math.round(hash(i,k+31)*6),2);
  }
 }
 ctx.globalAlpha=1;
 ctx.restore();
 // Bord supérieur et texture praticable inchangés : le coureur touche la
 // même ligne de sol que les collisions et les obstacles.
 ctx.save();
 ctx.beginPath();
 for(let sx=0;sx<=W+6;sx+=4){
  if(sx===0)ctx.moveTo(sx,groundY(camX+sx));
  else ctx.lineTo(sx,groundY(camX+sx));
 }
 ctx.strokeStyle='#dac9a8';ctx.lineWidth=2.5;ctx.stroke();
 for(let i=Math.floor(camX/17)-2;i<=Math.ceil((camX+W)/17)+2;i++){
  const wx=i*17,x=wx-camX,y=groundY(wx),surf=millauPhotoSurface(c,wx);
  ctx.fillStyle=surf==='bridge'||surf==='road'?(i%3?'#8494a3':'#aab9c5'):(i%3?'#c4aa7e':'#e0c99c');
  ctx.fillRect(Math.round(x+2),Math.round(y+5+(i%3)*4),i%4===0?8:4,2);
 }
 // Marquage uniquement sur les portions de chaussée, pas sur les sentiers.
 for(let m=Math.floor(camX/95)*95;m<camX+W+95;m+=95){
  if(!['road','bridge'].includes(millauPhotoSurface(c,m)))continue;
  const x=m-camX;
  ctx.strokeStyle='rgba(245,248,249,.76)';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(x,groundY(m)+18);ctx.lineTo(x+39,groundY(m+39)+18);ctx.stroke();
 }
 // Tablier et joints discrètement visibles lors de la traversée.
 const x0=Math.max(0,10/c.km*c.length-camX),x1=Math.min(W,15.7/c.km*c.length-camX);
 if(x1>x0){
  ctx.save();ctx.beginPath();ctx.rect(x0,0,x1-x0,H);ctx.clip();
  ctx.strokeStyle='#a5b7c5';ctx.lineWidth=3;
  ctx.beginPath();
  for(let x=x0;x<=x1+5;x+=5){
   if(x===x0)ctx.moveTo(x,groundY(camX+x)+43);
   else ctx.lineTo(x,groundY(camX+x)+43);
  }
  ctx.stroke();
  for(let wx=Math.floor(camX/105)*105;wx<camX+W+105;wx+=105){
   const x=wx-camX,y=groundY(wx);
   ctx.fillStyle='#7e95a5';ctx.fillRect(x,y+24,2,12);
  }
  ctx.restore();
 }
 ctx.restore();
 return true;
}
function drawMillauPixelLandscape(c,prog){
 const km=prog*c.km,blend=millauBlend(km);
 ctx.save();ctx.imageSmoothingEnabled=false;
 for(let depth=0;depth<3;depth++){
  const speed=[.035,.105,.27][depth],scroll=camX*speed;
  for(const [idx,opacity] of [[blend.a,1-blend.mix],[blend.b,blend.mix]]){
   if(opacity<.005)continue;
   const art=millauArt(idx,depth),tileWidth=H*(MILLAU_ART_W/MILLAU_ART_H);
   const off=((scroll+idx*133)%tileWidth+tileWidth)%tileWidth;
   ctx.globalAlpha=opacity;
   for(let x=-off;x<W;x+=tileWidth)ctx.drawImage(art,Math.round(x),0,Math.ceil(tileWidth)+1,H);
  }
 }
 ctx.restore();
}
function drawMillauPixelProps(){
 const c=run?.course||COURSES[selected];if(c.mode!=='millau'||millauSceneReady())return;
 // Détails géographiques ancrés dans le monde, à défilement normal.
 for(let i=Math.floor(camX/490)-1;i<=Math.ceil((camX+W)/490)+1;i++){
  const wx=i*490+310,x=wx-camX,y=groundY(wx),sec=sectionFor(c,wx),surf=sec?.surface;
  if(x<-65||x>W+65||surf==='bridge')continue;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(surf==='road'){
   ctx.fillStyle='#dde4db';ctx.fillRect(Math.round(x)-3,Math.round(y)-38,6,38);
   ctx.fillStyle='#174b64';ctx.fillRect(Math.round(x)-16,Math.round(y)-53,33,17);
   ctx.fillStyle='#e9efd5';ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillText('MILLAU',Math.round(x),Math.round(y)-41);
  }else{
   ctx.fillStyle='#d2b28b';ctx.fillRect(Math.round(x)-12,Math.round(y)-8,24,8);
   ctx.fillStyle='#a58968';ctx.fillRect(Math.round(x)-8,Math.round(y)-15,17,8);
   ctx.fillStyle='#e0d0a8';ctx.fillRect(Math.round(x)-4,Math.round(y)-20,9,5);
   ctx.fillStyle='#597958';ctx.fillRect(Math.round(x)+18,Math.round(y)-13,3,13);
   ctx.fillStyle='#8ca56e';ctx.fillRect(Math.round(x)+12,Math.round(y)-17,18,6);
  }
  ctx.restore();
 }
}


// V7.3 — Derniers kilomètres en ville : façades millavoises dessinées en Canvas.
// Aucune image basse résolution : bâtiments et public défilent dans le monde.
function drawMillauCityBackdrop(c){
 const km=kmOf(run?.x||0,c);
 if(km<21.05)return;
 const opacity=smooth(clamp((km-21.05)/1.28,0,1));
 const start=c.length*21.45/c.km;
 ctx.save();ctx.globalAlpha=opacity;
 // Skyline arrière : façades claires et toitures en terre cuite, profondeur 0.72.
 const pale=['#c4b59d','#d6c5a8','#b6ad9b','#dac4ad','#c6b9a0'];
 for(let i=0;i<26;i++){
  const wx=start+i*104,x=(wx-camX)*.72,w=106;
  if(x<-140||x>W+140)continue;
  const y=groundY(wx)-52,h=107+(i*29%74);
  ctx.fillStyle=pale[i%pale.length];ctx.fillRect(x,y-h,w-4,h);
  ctx.fillStyle='#a7634b';ctx.beginPath();
  ctx.moveTo(x-7,y-h+3);ctx.lineTo(x+w*.46,y-h-23);ctx.lineTo(x+w+4,y-h+3);
  ctx.closePath();ctx.fill();
  ctx.fillStyle='#877d6f';
  for(let j=0;j<3;j++)for(let k=0;k<2;k++)ctx.fillRect(x+17+k*42,y-h+22+j*34,13,20);
 }
 // Beffroi stylisé du centre ancien : placé derrière les façades de la rue.
 const towerWorld=c.length*22.66/c.km,tx=towerWorld-camX*.84-towerWorld*.16;
 if(tx>-100&&tx<W+110){
  const ty=groundY(towerWorld)-31;
  ctx.fillStyle='#9d826c';ctx.fillRect(tx-39,ty-284,77,284);
  ctx.fillStyle='#cfb69b';ctx.fillRect(tx-34,ty-279,62,270);
  ctx.fillStyle='#b39378';ctx.fillRect(tx-45,ty-287,87,13);
  for(let k=0;k<5;k++){ctx.fillStyle=k%2?'#b39378':'#dbc5ae';ctx.fillRect(tx-39+k*16,ty-302,13,19)}
  for(let j=0;j<3;j++){
   const by=ty-244+j*62;ctx.fillStyle='#765e50';ctx.beginPath();
   ctx.arc(tx-4,by,10,Math.PI,0);ctx.rect(tx-14,by,20,27);ctx.fill();
   ctx.strokeStyle='#e7d1b8';ctx.lineWidth=2;ctx.strokeRect(tx-16,by-2,24,30);
  }
  ctx.fillStyle='#877567';ctx.fillRect(tx-17,ty-39,30,39);
 }
 // Rue principale : immeubles R+2/R+3, volets, commerces et toits de tuiles.
 const walls=['#e7c59f','#d9b4a1','#ead6b9','#e2b98a','#cbb4a0','#e7caaa'];
 const roofs=['#b96244','#ad6b50','#c4794a','#a75e48'];
 for(let i=0;i<24;i++){
  const wx=start+110+i*121,x=wx-camX,w=115;
  if(x<-140||x>W+140)continue;
  const road=groundY(wx),bottom=road-15,h=176+(i*41%87),top=bottom-h;
  ctx.fillStyle='rgba(23,35,41,.18)';ctx.fillRect(x+5,top+9,w,bottom-top);
  ctx.fillStyle=walls[i%walls.length];ctx.fillRect(x,top,w-5,h);
  ctx.fillStyle='#b69a82';ctx.fillRect(x,top,w-5,5);
  ctx.fillStyle=roofs[i%roofs.length];ctx.beginPath();
  ctx.moveTo(x-8,top+1);ctx.lineTo(x+w*.43,top-25-(i%3)*5);
  ctx.lineTo(x+w+2,top+1);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(80,55,47,.35)';ctx.lineWidth=1;ctx.beginPath();
  ctx.moveTo(x-7,top+1);ctx.lineTo(x+w+1,top+1);ctx.stroke();
  for(let floor=0;floor<2;floor++)for(let col=0;col<2;col++){
   const px=x+18+col*53,py=top+28+floor*58;
   ctx.fillStyle='#f5e4cb';ctx.fillRect(px-4,py-4,30,38);
   ctx.fillStyle='#526878';ctx.fillRect(px,py,22,29);
   ctx.fillStyle='#a6c3d0';ctx.fillRect(px+2,py+3,18,20);
   ctx.fillStyle='#ffffff77';ctx.fillRect(px+4,py+4,5,16);
   ctx.fillStyle=i%3===0?'#4d786a':'#78685d';
   ctx.fillRect(px-7,py-1,5,30);ctx.fillRect(px+24,py-1,5,30);
   ctx.fillStyle='#b7987f';ctx.fillRect(px-5,py+29,30,4);
  }
  // Arcades et devantures — le joueur est au premier plan.
  ctx.fillStyle='#6b675c';ctx.fillRect(x+8,bottom-53,w-25,49);
  ctx.fillStyle='#314b54';ctx.fillRect(x+13,bottom-48,w-35,37);
  ctx.fillStyle='#7ab3b1';ctx.fillRect(x+18,bottom-44,w-46,19);
  ctx.fillStyle=roofs[(i+1)%roofs.length];ctx.fillRect(x+6,bottom-64,w-21,13);
  ctx.fillStyle='#fff0d3';ctx.font='bold 10px system-ui';ctx.textAlign='center';
  if(i%4===0)ctx.fillText('CAFÉ',x+w*.5,bottom-54);
  else if(i%5===0)ctx.fillText('MILLAU',x+w*.5,bottom-54);
  ctx.fillStyle='#aa8e74';ctx.fillRect(x,bottom-6,w-5,6);
 }
 // Fanions de course au-dessus de la rue (ancrés au monde).
 if(km>22.25){
  for(let i=0;i<14;i++){
   const wx=start+260+i*170,x=wx-camX,y=groundY(wx)-153;
   if(x<-170||x>W+180)continue;
   ctx.strokeStyle='rgba(249,235,203,.65)';ctx.lineWidth=1.2;
   ctx.beginPath();ctx.moveTo(x-65,y);ctx.quadraticCurveTo(x,y+7,x+75,y-2);ctx.stroke();
   for(let k=0;k<8;k++){
    const xx=x-58+k*17,yy=y+Math.sin(k/7*Math.PI)*5;
    ctx.fillStyle=['#e6c764','#c26847','#eae2ca','#356b68'][k%4];
    ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+10,yy);ctx.lineTo(xx+5,yy+11);ctx.closePath();ctx.fill();
   }
  }
 }
 ctx.restore();
}
function drawMillauCityCrowd(c){
 const km=kmOf(run?.x||0,c);if(km<22.35)return;
 const fade=smooth(clamp((km-22.35)/.44,0,1));
 const start=c.length*22.55/c.km,last=c.length-90;
 ctx.save();ctx.globalAlpha=fade;
 for(let i=Math.floor(start/54);i<=Math.ceil(last/54);i++){
  const wx=i*54;if(wx<start||wx>last)continue;
  const x=wx-camX;if(x<-50||x>W+50)continue;
  const y=groundY(wx);
  for(let p=0;p<2;p++){
   const px=x-13+p*21,by=y-20;
   const shirt=['#e6c054','#51897f','#d36b62','#567bb3','#ad7094'][(i+p)%5];
   ctx.fillStyle='#495058';ctx.fillRect(px-4,by-7,4,12);ctx.fillRect(px+2,by-7,4,12);
   ctx.fillStyle=shirt;ctx.fillRect(px-7,by-24,15,18);
   ctx.fillStyle='#e7b997';ctx.beginPath();ctx.arc(px,by-31,7,0,7);ctx.fill();
   ctx.strokeStyle=shirt;ctx.lineWidth=3;ctx.beginPath();
   ctx.moveTo(px-6,by-20);ctx.lineTo(px-13,by-26-(i%3)*6);
   ctx.moveTo(px+7,by-20);ctx.lineTo(px+13,by-32+((i+p)%3)*3);ctx.stroke();
  }
  // Barrières de spectateurs derrière la zone de course : non dangereuses.
  ctx.strokeStyle='#ced6d4';ctx.lineWidth=3;ctx.strokeRect(x-23,y-25,50,18);
  ctx.strokeStyle='#e7ece7';ctx.lineWidth=2;ctx.beginPath();
  ctx.moveTo(x-23,y-16);ctx.lineTo(x+27,y-16);ctx.stroke();
  ctx.fillStyle='#cb6247';ctx.fillRect(x-18,y-22,16,5);
  ctx.fillStyle='#d9d5c7';ctx.fillRect(x+3,y-22,17,5);
 }
 if(km>23.25){
  const startFX=c.length*23.30/c.km;
  for(let i=0;i<70;i++){
   const wx=startFX+i*9,x=wx-camX;
   if(x<-6||x>W+6)continue;
   const y=groundY(wx)-65-hash(i,43)*115+Math.sin(sceneTime*2+i)*3;
   ctx.fillStyle=['#f1d061','#f6f0e5','#de7b64','#68ad9b'][i%4];
   ctx.fillRect(x,y,3+(i%2)*2,2+(i%3));
  }
 }
 ctx.restore();
}

function drawBackground(){const c=run?.course||COURSES[selected],st=biomeColors(),prog=clamp((run?.x||0)/c.length,0,1);
 if(c.mode==='millau'){if(!drawMillauPhotoLandscape(c,prog))drawMillauPixelLandscape(c,prog);drawMillauCityBackdrop(c);return;}

 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,st.sky[0]);g.addColorStop(.56,st.sky[1]);g.addColorStop(1,st.ground);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const byNight=c.mode==='backyard'&&backyardRound(run?.x||0)>=8&&backyardRound(run?.x||0)<18,nightSky=c.mode==='night'||byNight;const sunX=W*(.78-.18*prog)+Math.sin(sceneTime*.03)*9,sunY=H*(nightSky?.18:.16);ctx.fillStyle=nightSky?'rgba(235,246,255,.7)':'rgba(255,242,193,.45)';ctx.beginPath();ctx.arc(sunX,sunY,nightSky?27:35,0,7);ctx.fill();if(byNight){ctx.fillStyle='rgba(3,15,36,.65)';ctx.fillRect(0,0,W,H*.75)}
 ctx.fillStyle=alphaColor(st.fog,.09);ctx.fillRect(0,H*.5,W,H*.16);
 for(let layer=0;layer<3;layer++){const par=[.10,.18,.28][layer],base=[.49,.57,.67][layer]*H,amp=[70,52,34][layer],width=[280,210,150][layer];ctx.fillStyle=layer===0?st.back:st.trees[Math.min(1,layer-1)];ctx.beginPath();ctx.moveTo(-20,H);for(let x=-20;x<=W+25;x+=12){const world=x+camX*par,y=base-(Math.sin(world/width)+Math.sin(world/(width*.57)+layer))*amp-(hash(Math.floor(world/55),layer)-.5)*amp*.22;ctx.lineTo(x,y)}ctx.lineTo(W+25,H);ctx.closePath();ctx.globalAlpha=[.34,.28,.19][layer];ctx.fill();ctx.globalAlpha=1}
 // Décor en plusieurs plans à vitesses différentes. Les éléments restent à leur place dans le monde.
 const par=c.mode==='mountain'?.27:.43,unit=c.mode==='mountain'?245:225,min=Math.floor((camX*par-120)/unit),max=Math.ceil((camX*par+W+120)/unit);
 for(let i=min;i<=max;i++){const wx=i*unit+hash(i,91)*60,x=wx-camX*par,h=64+hash(i,21)*105,zone=worldPalette(wx/par,c),nm=zone.name;
  if(c.mode==='mds'){
   ctx.fillStyle=alphaColor(zone.accent,.18);ctx.beginPath();ctx.moveTo(x-h*.65,H*.71);ctx.quadraticCurveTo(x-h*.12,H*.71-h*.30,x+h*.62,H*.71);ctx.closePath();ctx.fill();continue;
  }
  if(c.mode==='millau'&&millauBridge(c))continue;
  if(c.mode==='mountain'||nm.includes('PIERRIER')||nm.includes('CRÊTE')){const y=H*.72;ctx.fillStyle=alphaColor(zone.trees[0],.38);ctx.beginPath();ctx.moveTo(x-h*.6,y);ctx.lineTo(x-h*.2,y-h*.65);ctx.lineTo(x+h*.12,y-h*.83);ctx.lineTo(x+h*.58,y);ctx.closePath();ctx.fill()}
  else if(nm.includes('CLAIRIÈRE')){ctx.fillStyle=alphaColor(zone.trees[0],.33);ctx.fillRect(x-4,H*.70-h*.32,8,h*.32);ctx.fillStyle=alphaColor(zone.accent,.26);ctx.beginPath();ctx.arc(x,H*.70-h*.35,18+hash(i,81)*12,0,7);ctx.fill()}
  else {ctx.save();ctx.globalAlpha=.30;drawOrganicTree(x,H*.72,h*.82,'fir',zone,i+491);ctx.restore()}
 }
 drawCourseLandmarks(c,prog,st);
 drawSkyParticles();
}
function drawGround(){const c=run?.course||COURSES[selected],st=biomeColors();if(c.mode==='millau'&&drawMillauPhotoGround(c))return;ctx.beginPath();ctx.moveTo(0,H);for(let sx=0;sx<=W+4;sx+=4){const wx=camX+sx;ctx.lineTo(sx,groundY(wx))}ctx.lineTo(W,H);ctx.closePath();ctx.save();ctx.clip();for(let sx=0;sx<W+12;sx+=12){const segment=sectionFor(c,camX+sx),surf=segment?.surface;
 if(surf==='bridge'){
  const gy=groundY(camX+sx);
  ctx.fillStyle='#768693';ctx.fillRect(sx,0,12,gy+16);
  ctx.fillStyle='#4c626d';ctx.fillRect(sx,gy+14,12,9);
  ctx.fillStyle='rgba(217,225,229,.35)';ctx.fillRect(sx,gy+23,12,2);
 }else{
  ctx.fillStyle=surf==='road'?'#6e7979':surf==='sand'?'#b99153':surf==='scree'?'#786f68':surf==='gravel'?'#8f806f':surf==='river'?'#687f7c':worldPalette(camX+sx,c).soil;ctx.fillRect(sx,0,12,H)
 }}ctx.restore();ctx.strokeStyle=st.edge;ctx.lineWidth=3;ctx.stroke();
 const prog=clamp((run?.x||0)/c.length,0,1);
 if(c.mode==='mds'){ctx.strokeStyle='rgba(244,223,171,.35)';ctx.lineWidth=1.2;for(let sx=0;sx<W+30;sx+=28){const gy=groundY(camX+sx);ctx.beginPath();ctx.moveTo(sx-6,gy+3);ctx.quadraticCurveTo(sx+8,gy,sx+18,gy+3);ctx.stroke()}}
 if(c.mode==='utmb'||c.mode==='diagonale'){ctx.fillStyle='rgba(255,255,255,.08)';for(let sx=10;sx<W+20;sx+=34){const gy=groundY(camX+sx);ctx.beginPath();ctx.arc(sx,gy-3,2.2,0,7);ctx.fill()}}
 // Bande de marquage horizontale et bord routier lorsque le joueur traverse une section asphaltée.
 if(sectionFor(c,run?.x||0)?.surface==='road'||sectionFor(c,run?.x||0)?.surface==='bridge'){
   ctx.strokeStyle='rgba(250,248,218,.58)';ctx.lineWidth=2.2;ctx.beginPath();for(let sx=0;sx<=W+8;sx+=8)ctx.lineTo(sx,groundY(camX+sx)-4);ctx.stroke();
   ctx.strokeStyle='rgba(246,250,247,.42)';ctx.lineWidth=2;for(let x=(((Math.floor(camX/60)*60)-camX)%60)-60;x<W+40;x+=60){ctx.beginPath();ctx.moveTo(x,groundY(camX+x)+11);ctx.lineTo(x+24,groundY(camX+x+24)+11);ctx.stroke()}
 }
 // texture du sentier
 for(let i=Math.floor(camX/24)-1;i<Math.ceil((camX+W)/24)+1;i++){
   const wx=i*24,x=wx-camX,y=groundY(wx);if(x<-25||x>W+25)continue;
   const angle=slope(wx,c);ctx.strokeStyle=i%4===0?'#00000020':'#ffffff14';ctx.lineWidth=1.15;ctx.beginPath();ctx.moveTo(x-6,y-2-angle*4);ctx.lineTo(x+6,y+1+angle*4);ctx.stroke();
   if(i%3===0){ctx.fillStyle=alphaColor(st.accent,.14);ctx.beginPath();ctx.ellipse(x+4,y+6,7,1.4,angle*.15,0,7);ctx.fill();}
 }
 // herbes, fleurs, cailloux et flaques qui changent selon la zone
 for(let i=Math.floor(camX/38)-1;i<Math.ceil((camX+W)/38)+1;i++){
   const wx=i*38,x=wx-camX,y=groundY(wx),here=worldPalette(wx,c);if(x<-20||x>W+20)continue;
   if(here.name.includes('PIERRIER')||here.name.includes('CRÊTE')){ctx.fillStyle=i%3===0?'#8f8778':'#766e61';ctx.beginPath();ctx.moveTo(x-6,y+1);ctx.lineTo(x-1,y-5);ctx.lineTo(x+7,y-2);ctx.lineTo(x+5,y+3);ctx.closePath();ctx.fill(); if(i%5===0){ctx.fillStyle='#c8c0af66';ctx.beginPath();ctx.arc(x-1,y-3,2.2,0,7);ctx.fill();}}
   else {ctx.strokeStyle=i%5===0?here.accent:here.trees[1];ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y-8);ctx.moveTo(x,y);ctx.lineTo(x+4,y-10);ctx.stroke(); if(i%7===0){ctx.fillStyle=here.flower;ctx.beginPath();ctx.arc(x+2,y-9,2.5,0,7);ctx.fill();}}
   if(here.name.includes('RUISSEAU')&&i%11===0){ctx.fillStyle='#7dc6d844';ctx.beginPath();ctx.ellipse(x+8,y+2,13,3,0,0,7);ctx.fill();}
 }
 // segments visuels qui marquent la progression du parcours
 for(let i=Math.floor(camX/620)-1;i<=Math.ceil((camX+W)/620)+1;i++){
   const wx=i*620+180,x=wx-camX,here=worldPalette(wx,c);if(x<-160||x>W+160)continue;
   if(here.name.includes('CLAIRIÈRE')){ctx.fillStyle=alphaColor(here.accent,.15);ctx.beginPath();ctx.roundRect(x-55,groundY(wx)-10,110,12,5);ctx.fill();}
   else if(here.name.includes('RUISSEAU')){ctx.strokeStyle='#855c3f';ctx.lineWidth=6;ctx.beginPath();for(let p=0;p<=100;p+=10){ctx.lineTo(x+p,groundY(wx+p)+1)}ctx.stroke();ctx.strokeStyle='#d8bd91';ctx.lineWidth=2;for(let p=0;p<=100;p+=17){ctx.beginPath();ctx.moveTo(x+p,groundY(wx+p)-1);ctx.lineTo(x+p+9,groundY(wx+p+9)-1);ctx.stroke();}}
   else if(here.name.includes('PIERRIER')){ctx.fillStyle='#7e786d';for(let p=0;p<110;p+=18){ctx.beginPath();ctx.ellipse(x+p,groundY(wx+p)-3,6,2.4,0,0,7);ctx.fill();}}
 }
}
// V7.3 : silhouettes végétales détaillées, sans images externes ni hasard à chaque frame.
function drawLeafMass(px,py,r,palette,seed){
 ctx.save();
 for(let j=0;j<7;j++){
  const a=j*2.399+hash(seed,j)*.7,rr=r*(.18+.52*hash(j,seed+3));
  ctx.fillStyle=j%3===0?palette.trees[1]:palette.trees[0];
  ctx.beginPath();ctx.ellipse(px+Math.cos(a)*rr,py+Math.sin(a)*rr*.70,r*(.40+.11*hash(j,seed)),r*(.32+.10*hash(j+4,seed)),a*.12,0,7);ctx.fill();
 }
 ctx.fillStyle='rgba(211,240,167,.16)';ctx.beginPath();ctx.ellipse(px-r*.22,py-r*.3,r*.40,r*.16,-.35,0,7);ctx.fill();
 ctx.restore();
}
function drawOrganicTree(px,py,h,kind,st,seed){
 const lean=(hash(seed,11)-.5)*h*.18;
 ctx.save();ctx.translate(px,py);
 if(kind==='fir'){
  const trunkTop=-h*.80;
  ctx.strokeStyle='#594e3f';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,1);ctx.quadraticCurveTo(lean*.62,-h*.52,lean,trunkTop);ctx.stroke();
  for(let tier=0;tier<6;tier++){
   const k=tier/6,ty=-h*.16-k*h*.58,w=h*(.39-k*.25);
   ctx.fillStyle=tier%2===0?st.trees[0]:st.trees[1];
   ctx.beginPath();ctx.moveTo(lean*(.16+k),ty-h*.18);ctx.quadraticCurveTo(-w*.48,ty-h*.06,-w,ty+h*.08);ctx.quadraticCurveTo(lean*(.08+k),ty+h*.03,0,ty+h*.10);ctx.quadraticCurveTo(w*.50,ty+h*.03,w,ty+h*.08);ctx.quadraticCurveTo(w*.63,ty-h*.10,lean*(.16+k),ty-h*.18);ctx.fill();
   ctx.strokeStyle='rgba(191,231,187,.21)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(lean*.18,ty-h*.07);ctx.lineTo(-w*.71,ty+h*.04);ctx.stroke();
  }
  ctx.fillStyle=st.trees[1];ctx.beginPath();ctx.moveTo(lean,trunkTop-h*.13);ctx.quadraticCurveTo(lean-h*.08,trunkTop-h*.01,lean,trunkTop+h*.03);ctx.quadraticCurveTo(lean+h*.08,trunkTop-h*.01,lean,trunkTop-h*.13);ctx.fill();
 }else if(kind==='tropical'){
  ctx.strokeStyle='#725b44';ctx.lineCap='round';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,3);ctx.bezierCurveTo(lean*.1,-h*.28,lean*1.1,-h*.75,lean,-h*.95);ctx.stroke();
  ctx.strokeStyle='#a48b60';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-2,-h*.2);ctx.lineTo(lean*.6-3,-h*.72);ctx.stroke();
  for(let n=-3;n<=3;n++){
   const a=n*.42,tipX=lean+n*h*.24,tipY=-h*.90+Math.abs(n)*h*.11;
   ctx.strokeStyle=st.trees[n%2===0?0:1];ctx.lineWidth=6.2;ctx.beginPath();ctx.moveTo(lean,-h*.94);ctx.quadraticCurveTo(lean+n*h*.16,-h*(1.11-Math.abs(n)*.02),tipX,tipY);ctx.stroke();
   ctx.strokeStyle='rgba(195,240,169,.18)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(lean,-h*.94);ctx.lineTo(tipX,tipY);ctx.stroke();
  }
 }else{
  // Tronc irrégulier et fourches : pas de rectangle droit ni de sapin triangulaire.
  ctx.fillStyle='#765c45';ctx.beginPath();ctx.moveTo(-6,2);ctx.bezierCurveTo(-10,-h*.3,lean-6,-h*.54,lean-4,-h*.70);ctx.lineTo(lean+5,-h*.72);ctx.bezierCurveTo(lean+6,-h*.52,4,-h*.18,6,2);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#b4956d';ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(-2,-h*.08);ctx.quadraticCurveTo(lean-2,-h*.49,lean,-h*.71);ctx.stroke();
  ctx.strokeStyle='#735742';ctx.lineCap='round';ctx.lineWidth=5;
  for(let k=-1;k<=1;k+=2){ctx.beginPath();ctx.moveTo(lean*.7,-h*.49);ctx.quadraticCurveTo(lean+k*h*.11,-h*.72,lean+k*h*.28,-h*.80);ctx.stroke()}
  drawLeafMass(lean,-h*.78,h*.25,st,seed+3);
  drawLeafMass(lean-h*.22,-h*.74,h*.21,st,seed+8);
  drawLeafMass(lean+h*.21,-h*.69,h*.23,st,seed+12);
 }
 ctx.restore();
}
function drawFinishArch(){
 const c=run?.course||COURSES[selected];
 if(!c||c.mode==='backyard')return;
 const wx=c.length-5,x=wx-camX;
 if(x<-120||x>W+120)return;
 const y=groundY(wx),surface=sectionFor(c,wx)?.surface;
 // Arche urbaine visible, en avant des façades, sans superposition artificielle.
 if(c.mode==='millau'){
  ctx.save();
  const ay=y-139;
  ctx.fillStyle='rgba(11,28,36,.18)';ctx.beginPath();ctx.ellipse(x,y+5,95,8,0,0,7);ctx.fill();
  ctx.fillStyle='#24444b';ctx.fillRect(x-73,ay+31,13,108);ctx.fillRect(x+60,ay+31,13,108);
  ctx.fillStyle='#cbd8d3';ctx.fillRect(x-70,ay+33,3,100);ctx.fillRect(x+62,ay+33,3,100);
  ctx.fillStyle='#20595a';ctx.beginPath();ctx.roundRect(x-87,ay,174,41,8);ctx.fill();
  ctx.strokeStyle='#e5d9aa';ctx.lineWidth=2.4;ctx.strokeRect(x-87,ay,174,41);
  ctx.fillStyle='#f6e9c9';ctx.font='900 12px system-ui';ctx.textAlign='center';
  ctx.fillText('MILLAU',x,ay+16);
  ctx.fillStyle='#f0ce69';ctx.font='900 17px system-ui';ctx.fillText('ARRIVÉE',x,ay+34);
  for(const side of [-1,1]){
   ctx.fillStyle='#d2ad55';ctx.fillRect(x+side*73-4,ay+3,8,34);
  }
  // Ligne à damiers alignée avec la route.
  for(let k=-6;k<=6;k++){
   const world=wx+k*13,xx=world-camX;
   ctx.fillStyle=k%2?'#f1f1e9':'#203d44';
   ctx.fillRect(xx-7,groundY(world)+1,13,8);
  }
  ctx.restore();return;
 }
 const pole='#e7efe9',accent=surface==='road'||surface==='bridge'?'#2d3c45':'#21433a';
 ctx.save();
 ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.ellipse(x,y+4,96,10,0,0,7);ctx.fill();
 ctx.strokeStyle=pole;ctx.lineWidth=8;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x-58,y+2);ctx.lineTo(x-58,y-108);ctx.moveTo(x+58,y+2);ctx.lineTo(x+58,y-108);ctx.stroke();
 ctx.fillStyle=accent;ctx.beginPath();ctx.roundRect(x-78,y-124,156,28,10);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle='#f4f8ea';ctx.font='900 16px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ARRIVÉE',x,y-110);
 ctx.strokeStyle='rgba(247,250,248,.78)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-84,groundY(wx-84)+1);ctx.lineTo(x+84,groundY(wx+84)+1);ctx.stroke();
 for(let off=-74;off<74;off+=18){ctx.fillStyle=((Math.floor((off+74)/18)%2)===0)?'#fbfbf0':'#1f332f';ctx.beginPath();ctx.rect(x+off,groundY(wx+off)-1,18,6);ctx.fill();}
 ctx.restore();
}
function drawForeground(){
 const c=run?.course||COURSES[selected];if(c.mode==='millau'&&millauSceneReady()){if(millauBridge(c))drawMillauBridgeRail();drawMillauCityCrowd(c);return}
 if(millauBridge(c)){drawMillauBridgeRail();return}
 for(let i=Math.floor(camX/157)-2;i<Math.ceil((camX+W)/157)+2;i++){
  const wx=i*157+hash(i,7)*52,x=wx-camX;if(x<-115||x>W+115)continue;
  const sec=sectionFor(c,wx),surf=sec?.surface,here=worldPalette(wx,c),y=groundY(wx),name=stage(c,wx).name;
  const excluded=['road','bridge','sand','scree','gravel'].includes(surf)||c.mode==='mds';
  if(c.mode==='millau'&&surf==='road'){
   if(i%3===0){ctx.fillStyle='#747b72';ctx.fillRect(x-2,y-18,4,18);ctx.fillStyle='#d7cec2';ctx.beginPath();ctx.ellipse(x,y-18,8,5,0,0,7);ctx.fill()}continue;
  }
  if(excluded||name.includes('PIERRIER')||name.includes('HAUTE MONTAGNE')||name.includes('CANYONS')){
   ctx.fillStyle='#878b85';ctx.beginPath();ctx.moveTo(x-17,y+2);ctx.lineTo(x-12,y-12);ctx.lineTo(x+4,y-16);ctx.lineTo(x+18,y-4);ctx.lineTo(x+14,y+3);ctx.closePath();ctx.fill();
   ctx.fillStyle='#aab1a7';ctx.beginPath();ctx.moveTo(x-12,y-12);ctx.lineTo(x+3,y-16);ctx.lineTo(x+2,y-8);ctx.closePath();ctx.fill();continue;
  }
  if(hash(i,9)<.20){ctx.fillStyle=here.accent;ctx.beginPath();ctx.ellipse(x,y-2,11,2.8,0,0,7);ctx.fill();continue}
  const size=72+hash(i,19)*36;
  const kind=c.mode==='diagonale'&&name.includes('TROPICALE')?'tropical':(['mountain','utmb','backyard'].includes(c.mode)||hash(i,23)>.58)?'fir':'broad';
  drawOrganicTree(x,y,size,kind,here,i);
 }
}
function drawObstacle(o){const st=worldPalette(o.x),x=o.x-camX,y=groundY(o.x),wind=Math.sin(sceneTime*2+o.x*.013);if(x<-100||x>W+100)return;ctx.fillStyle='#0004';ctx.beginPath();ctx.ellipse(x,y+2,30,6,0,0,7);ctx.fill();
 if(o.type==='coin'){const yy=y-o.alt+Math.sin(sceneTime*5+o.x)*3;ctx.save();ctx.translate(x,yy);ctx.scale(.78+.22*Math.abs(Math.cos(sceneTime*3+o.x)),1);ctx.fillStyle='#ffd258';ctx.strokeStyle='#fff5b5';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#a97327';ctx.font='900 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',0,0);ctx.restore();return}
 if(o.type==='drink'){ctx.fillStyle='#7fe2d5';ctx.beginPath();ctx.roundRect(x-9,y-49,18,32,5);ctx.fill();ctx.fillStyle='#dffbf3';ctx.fillRect(x-5,y-54,10,6);ctx.fillStyle='#ffffffbb';ctx.fillRect(x-3,y-43,6,14);return}
 if(o.type==='rock'){
  ctx.save();ctx.fillStyle='rgba(18,33,31,.26)';ctx.beginPath();ctx.ellipse(x+2,y,33,6,0,0,7);ctx.fill();
  const pts=[[-32,0],[-27,-13],[-16,-29],[-3,-36],[16,-29],[27,-12],[31,0]];
  ctx.fillStyle='#687776';ctx.beginPath();pts.forEach(([dx,dy],i)=>i?ctx.lineTo(x+dx,y+dy):ctx.moveTo(x+dx,y+dy));ctx.closePath();ctx.fill();
  ctx.fillStyle='#9ea9a6';ctx.beginPath();ctx.moveTo(x-27,y-13);ctx.lineTo(x-16,y-29);ctx.lineTo(x-3,y-36);ctx.lineTo(x+2,y-16);ctx.lineTo(x-13,y-8);ctx.closePath();ctx.fill();
  ctx.fillStyle='#556b67';ctx.beginPath();ctx.moveTo(x+2,y-16);ctx.lineTo(x+16,y-29);ctx.lineTo(x+27,y-12);ctx.lineTo(x+31,y);ctx.lineTo(x+5,y);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#425b56';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-5,y-32);ctx.lineTo(x+2,y-16);ctx.lineTo(x-4,y-8);ctx.stroke();
  ctx.fillStyle='#9faf82';for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(x-22+j*12,y-7-(j%2)*8,3.4,1.5,-.25,0,7);ctx.fill()}ctx.restore()
 }
 else if(o.type==='gravel'){ctx.fillStyle='#756b60';for(let i=0;i<8;i++){const dx=(i%4)*13-20,dy=(i%2)*3;ctx.beginPath();ctx.moveTo(x+dx-6,y+dy);ctx.lineTo(x+dx,y-8-(i%3)*3);ctx.lineTo(x+dx+7,y+dy);ctx.closePath();ctx.fill()}ctx.strokeStyle='rgba(225,214,200,.5)';ctx.beginPath();ctx.moveTo(x-18,y-5);ctx.lineTo(x+16,y-4);ctx.stroke()}
 else if(o.type==='heat'){ctx.fillStyle='rgba(246,203,112,.36)';ctx.beginPath();ctx.ellipse(x,y-2,38,10,0,0,7);ctx.fill();for(let i=0;i<4;i++){const px=x-18+i*12;ctx.strokeStyle='rgba(255,227,161,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,y-7);ctx.quadraticCurveTo(px+5,y-16+Math.sin(sceneTime*3+i)*3,px,y-27);ctx.stroke()}}
 else if(o.type==='barrier'){ctx.fillStyle='#c95d38';ctx.fillRect(x-26,y-23,52,10);ctx.fillStyle='#f5f2dc';for(let p=-22;p<=14;p+=18){ctx.beginPath();ctx.moveTo(x+p,y-23);ctx.lineTo(x+p+8,y-13);ctx.lineTo(x+p+16,y-23);ctx.closePath();ctx.fill()}ctx.fillStyle='#6f5b4a';ctx.fillRect(x-18,y-13,5,13);ctx.fillRect(x+13,y-13,5,13)}
 else if(o.type==='dune'){ctx.fillStyle='#d3a766';ctx.beginPath();ctx.moveTo(x-38,y);ctx.quadraticCurveTo(x-15,y-28,x+2,y-22);ctx.quadraticCurveTo(x+24,y-15,x+38,y);ctx.closePath();ctx.fill();ctx.fillStyle='#edc985';ctx.beginPath();ctx.moveTo(x-26,y-2);ctx.quadraticCurveTo(x-4,y-20,x+20,y-9);ctx.lineTo(x+28,y);ctx.lineTo(x-28,y);ctx.closePath();ctx.fill()}
 else if(o.type==='stump'){
  ctx.save();ctx.fillStyle='#644730';ctx.beginPath();ctx.moveTo(x-20,y+1);ctx.lineTo(x-21,y-25);ctx.quadraticCurveTo(x-16,y-33,x-5,y-30);ctx.lineTo(x+17,y-25);ctx.lineTo(x+22,y+2);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ad8053';ctx.beginPath();ctx.ellipse(x-1,y-28,20,8,-.12,0,7);ctx.fill();ctx.strokeStyle='#735037';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x-1,y-28,14,5,-.1,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(x-1,y-28,7,2.4,-.1,0,7);ctx.stroke();
  ctx.strokeStyle='#b18a66';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-12,y-16);ctx.lineTo(x-9,y-4);ctx.moveTo(x+6,y-18);ctx.lineTo(x+8,y-1);ctx.stroke();
  ctx.fillStyle='#6e9460';ctx.beginPath();ctx.ellipse(x+14,y-28,8,3,-.2,0,7);ctx.fill();ctx.restore();
 }
 else if(o.type==='log'){
  ctx.save();ctx.fillStyle='rgba(24,19,12,.25)';ctx.beginPath();ctx.ellipse(x,y+1,36,5,0,0,7);ctx.fill();
  ctx.fillStyle='#795338';ctx.beginPath();ctx.moveTo(x-34,y-8);ctx.quadraticCurveTo(x-34,y-25,x-12,y-24);ctx.lineTo(x+26,y-18);ctx.quadraticCurveTo(x+34,y-16,x+34,y-9);ctx.lineTo(x+27,y-1);ctx.lineTo(x-30,y-2);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#a67d54';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-28,y-18);ctx.quadraticCurveTo(x-6,y-19,x+22,y-14);ctx.moveTo(x-25,y-11);ctx.lineTo(x+15,y-8);ctx.stroke();
  ctx.fillStyle='#cfa579';ctx.beginPath();ctx.ellipse(x+27,y-10,6.4,9,-.10,0,7);ctx.fill();ctx.strokeStyle='#805535';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(x+27,y-10,3.7,5.2,-.1,0,7);ctx.stroke();
  ctx.fillStyle='#6e9b63';for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(x-19+j*11,y-22+(j%2)*2,5.5,2.3,.15,0,7);ctx.fill()}ctx.restore();
 }
 else if(o.type==='root'){
  // Racines épaisses provenant d'un vrai tronc à droite du sentier.
  ctx.save();ctx.strokeStyle='#5e4232';ctx.lineCap='round';ctx.lineJoin='round';
  ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x+42,y+3);ctx.quadraticCurveTo(x+39,y-48,x+48,y-90);ctx.stroke();
  ctx.strokeStyle='#927050';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+43,y-1);ctx.lineTo(x+45,y-79);ctx.stroke();
  drawLeafMass(x+51,y-90,22,st,o.x*.11);
  ctx.strokeStyle='#5e4232';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+39,y-4);ctx.bezierCurveTo(x+17,y-11,x+2,y-3,x-13,y-6);ctx.bezierCurveTo(x-22,y-13,x-30,y-11,x-35,y-4);ctx.stroke();
  ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+28,y-4);ctx.quadraticCurveTo(x+11,y-15,x-6,y-9);ctx.moveTo(x+19,y-4);ctx.quadraticCurveTo(x+3,y-10,x-19,y-2);ctx.stroke();
  ctx.strokeStyle='#ad8260';ctx.lineWidth=1.35;ctx.beginPath();ctx.moveTo(x+38,y-34);ctx.lineTo(x+37,y-10);ctx.quadraticCurveTo(x+9,y-11,x-24,y-8);ctx.stroke();
  ctx.fillStyle='#73a269';for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(x-22+j*15,y-6-(j%2)*3,3.8,2,-.2,0,7);ctx.fill()}ctx.restore();
 }
 else if(o.type==='branch'){
  // Branche basse bien reliée au tronc, avec ramure et feuillage mobiles.
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const shift=wind*1.4;
  ctx.strokeStyle='#5b4131';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x+42,y+6);ctx.bezierCurveTo(x+40,y-40,x+51,y-87,x+48,y-125);ctx.stroke();
  ctx.strokeStyle='#a47d5a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+43,y-2);ctx.bezierCurveTo(x+43,y-45,x+51,y-86,x+48,y-116);ctx.stroke();
  ctx.strokeStyle='#674a34';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x+46,y-86);ctx.bezierCurveTo(x+28,y-81,x+20,y-64,x+2,y-65);ctx.quadraticCurveTo(x-20,y-65,x-37,y-61);ctx.stroke();
  ctx.strokeStyle='#9d7550';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+37,y-79);ctx.quadraticCurveTo(x+4,y-67,x-28,y-62);ctx.stroke();
  ctx.strokeStyle='#75583a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+11,y-67);ctx.quadraticCurveTo(x+2,y-84,x-9,y-86);ctx.moveTo(x-14,y-64);ctx.quadraticCurveTo(x-22,y-77,x-33,y-79);ctx.stroke();
  drawLeafMass(x+44,y-124,24,st,o.x*.05);
  drawLeafMass(x+1+shift,y-83,13,st,o.x*.03+2);
  drawLeafMass(x-28+shift,y-78,10,st,o.x*.07+4);
  ctx.fillStyle='#b4dc8a';for(let i=0;i<5;i++){const xx=x-31+i*12+shift;ctx.beginPath();ctx.ellipse(xx,y-61-(i%2)*4,7,3.4,i*.22,0,7);ctx.fill()}
  // Ruban de balisage discret, accroché à la branche, pas un pictogramme flottant.
  ctx.fillStyle='#faad58';ctx.beginPath();ctx.moveTo(x-25,y-65);ctx.lineTo(x-18,y-65);ctx.lineTo(x-18,y-54+Math.sin(sceneTime*2+o.x)*1.7);ctx.lineTo(x-24,y-59);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#745238';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+39,y-2);ctx.lineTo(x+56,y+2);ctx.stroke();ctx.restore();
 }
 else if(o.type==='mud'){
  ctx.save();ctx.fillStyle='#4c3629';ctx.beginPath();ctx.moveTo(x-39,y-1);ctx.quadraticCurveTo(x-34,y-12,x-15,y-9);ctx.quadraticCurveTo(x+4,y-14,x+22,y-8);ctx.quadraticCurveTo(x+40,y-5,x+38,y+2);ctx.quadraticCurveTo(x+4,y+8,x-39,y-1);ctx.fill();
  ctx.fillStyle='#927350';ctx.beginPath();ctx.ellipse(x-12+wind*1.2,y-3,15,3.1,0,0,7);ctx.ellipse(x+15,y,8,2,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(204,173,132,.52)';ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(x+2,y-3,11+Math.sin(sceneTime*3)*1.4,2.4,0,0,Math.PI);ctx.stroke();ctx.restore();
 }
 else if(o.type==='creek'){ctx.fillStyle='#3d8ea7';ctx.beginPath();ctx.ellipse(x,y,40,10,0,0,7);ctx.fill();ctx.fillStyle='#8ad9ea';ctx.globalAlpha=.45;ctx.beginPath();ctx.ellipse(x-6+Math.sin(sceneTime*4)*3,y-1,18,4,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#dffcff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-30,y-2);ctx.quadraticCurveTo(x,y-13+Math.sin(sceneTime*3)*2,x+30,y-2);ctx.stroke();for(let p=-20;p<=18;p+=10){ctx.strokeStyle='#936a46';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+p,y+5);ctx.lineTo(x+p+8,y+5);ctx.stroke();}}
}
// Traileur de profil, genoux articulés. Le bassin suit le relief et le saut est physique.
function runnerStroke(points,width,color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.stroke()}
function runnerRound(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function runnerShoe(x,y,angle,palette,back=false){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 // Chaussure profilée de trail : pointe effilée, talon discret et semelle fine.
 const upper=back?'#cfdee4':(wearing('raceShoes')?'#ffb56b':palette.sole);
 ctx.fillStyle=upper;ctx.beginPath();ctx.moveTo(-3.8,-3.2);ctx.quadraticCurveTo(-1.1,-5.0,2.1,-3.1);ctx.lineTo(5.5,-2.7);ctx.quadraticCurveTo(8.8,-2.4,9.2,-.65);ctx.lineTo(8.0,1.05);ctx.lineTo(-4.1,1.05);ctx.closePath();ctx.fill();
 ctx.fillStyle=back?'#5d7984':(wearing('raceShoes')?'#ff5c62':palette.stripe);ctx.beginPath();ctx.moveTo(-1.7,-2.7);ctx.lineTo(4,-2.25);ctx.lineTo(6,-.85);ctx.lineTo(.7,-.65);ctx.closePath();ctx.fill();
 ctx.strokeStyle=back?'#b7c5ce':palette.shadow;ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(1,-3.1);ctx.lineTo(2.8,-1.45);ctx.moveTo(3,-2.9);ctx.lineTo(4.7,-1.4);ctx.stroke();
 // Semelle extérieure très fine, crampons optionnels.
 ctx.fillStyle='#24404a';ctx.beginPath();ctx.moveTo(-4,1);ctx.lineTo(8.15,1);ctx.lineTo(7.5,2.2);ctx.lineTo(-3.7,2.2);ctx.closePath();ctx.fill();
 if(profile.levels.shoes>0){ctx.fillStyle='#c6a851';for(let i=0;i<3;i++)ctx.fillRect(-2.4+i*3.4,2.3,1.2,1.1)}
 ctx.restore()
}
function runnerLeg(hip,cycle,back,air,palette){
 const forward=Math.sin(cycle), lift=Math.max(0,Math.cos(cycle)), recovery=Math.max(0,-Math.sin(cycle));
 const kneeX=hip+forward*7.6+(back?-2.3:2.3), kneeY=-17-lift*4.5+recovery*1.2;
 const footX=hip+forward*17.2+(back?-3.2:3.5),footY=air?-16-lift*6.8:-1.2-lift*8.2+recovery*1.8;
 runnerStroke([hip,-30,kneeX,kneeY,footX-0.8,footY-1.2],back?6.8:7.8,back?'#284856':palette.short);
 ctx.fillStyle=back?'#23404a':'#314952';ctx.beginPath();ctx.arc(kneeX,kneeY,back?2.7:3.1,0,Math.PI*2);ctx.fill();
 runnerStroke([footX-1.6,footY-9.2,footX-1.2,footY-3.5],2.6,back?'#9bb1bf':palette.stripe);
 runnerShoe(footX,footY,-forward*.12+(air?0.08:0),palette,back)
}
function runnerRigidArm(shoulderX,shoulderY,swing,front,color){
 const base=front?-0.36:0.92;
 const amp=.72;
 ctx.save();
 ctx.translate(shoulderX,shoulderY);
 ctx.rotate(base+swing*amp);
 ctx.strokeStyle=color;ctx.lineWidth=front?5.5:5.1;ctx.lineCap='round';ctx.lineJoin='round';
 ctx.beginPath();
 ctx.moveTo(0,0);
 ctx.lineTo(5.5,10.8);
 ctx.lineTo(11.8,6.6);
 ctx.stroke();
 ctx.fillStyle=front?'#e9b58f':'#d6a480';
 ctx.beginPath();ctx.arc(11.8,6.6,2.8,0,Math.PI*2);ctx.fill();
 if(front&&wearing('mathieuWatch')){ctx.fillStyle='#152d35';ctx.fillRect(8.3,6.1,4.5,3.5);ctx.fillStyle='#a4f4d2';ctx.fillRect(9.1,6.7,2.5,1.5)}
 if(front&&wearing('carbonPoles')){ctx.strokeStyle='#a9d8d4';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(11.8,6.6);ctx.lineTo(8.2,44);ctx.stroke();ctx.strokeStyle='#f4c878';ctx.beginPath();ctx.moveTo(6.8,44);ctx.lineTo(9.6,44);ctx.stroke()}
 ctx.restore();
}
// V7.3 — sprite original en pixel-art, basé sur l'analyse image par image de la vidéo fournie.
// Silhouette compacte, aplats, contours sombres et poses discrètes à cadence arcade.
function spriteRect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function spriteBlock(x,y,w,h,color,edge='#182432',border=1){
 spriteRect(x-border,y-border,w+2*border,h+2*border,edge);
 spriteRect(x,y,w,h,color)
}
function spriteSegment(a,b,color,thickness=3,outline='#182432'){
 const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*0.68));
 for(let i=0;i<=n;i++){
  const t=i/n,x=Math.round(a[0]+(b[0]-a[0])*t),y=Math.round(a[1]+(b[1]-a[1])*t);
  spriteRect(x-Math.ceil(thickness/2)-1,y-Math.ceil(thickness/2)-1,thickness+2,thickness+2,outline);
 }
 for(let i=0;i<=n;i++){
  const t=i/n,x=Math.round(a[0]+(b[0]-a[0])*t),y=Math.round(a[1]+(b[1]-a[1])*t);
  spriteRect(x-Math.ceil(thickness/2),y-Math.ceil(thickness/2),thickness,thickness,color);
 }
}
function spriteShoe(x,y,pal,back=false){
 const shade=wearing('raceShoes')?'#ffc46c':back?'#c6ced5':(custom.shoe||pal.sole);
 const detail=wearing('raceShoes')?'#ff5e69':'#f5f8ff';
 spriteBlock(x-4,y-5,10,5,shade,'#152834');
 spriteRect(x-1,y-4,6,2,detail);spriteRect(x-4,y,11,2,'#1b2c35');
 spriteRect(x+3,y-2,2,1,'#fffaf3');
 if(profile.levels.shoes>0){for(let j=0;j<3;j++)spriteRect(x-2+j*3,y+2,2,1,'#f0c36e')}
}
const SPRITE_STRIDES=[
 {bk:[-13,-12],bf:[-15,-2],fk:[9,-12],ff:[17,-3],arm:-.46},
 {bk:[-10,-13],bf:[-10,-1],fk:[12,-15],ff:[14,-6],arm:-.22},
 {bk:[-5,-15],bf:[-1,-3],fk:[10,-17],ff:[7,-9],arm:.03},
 {bk:[8,-12],bf:[15,-3],fk:[-11,-12],ff:[-16,-2],arm:.45},
 {bk:[12,-15],bf:[14,-6],fk:[-10,-13],ff:[-10,-1],arm:.22},
 {bk:[10,-17],bf:[7,-9],fk:[-5,-15],ff:[-1,-3],arm:-.08}
];
function spriteLeg(knee,foot,back,pal){
 const hip=back?[-3,-19]:[3,-19];
 knee=[Math.round(hip[0]+(knee[0]-hip[0])*custom.stride),knee[1]];
 foot=[Math.round(hip[0]+(foot[0]-hip[0])*custom.stride),foot[1]];
 spriteSegment(hip,knee,back?'#263441':pal.short,4);
 spriteRect(knee[0]-2,knee[1]-1,4,3,back?'#bd8e6e':'#eec09b');
 spriteSegment(knee,[foot[0]-1,foot[1]-5],back?'#c28f72':'#f0c19a',3);
 spriteBlock(foot[0]-3,foot[1]-9,4,5,back?'#687f8d':'#f7f4e8','#233441',1);
 spriteShoe(foot[0],foot[1],pal,back)
}
function spriteArm(front,phase,pal,duck=false){
 const shoulder=front?[8,-38]:[-8,-38],swing=(front?1:-1)*phase;
 ctx.save();ctx.translate(shoulder[0],shoulder[1]);ctx.rotate((front?-.25:.25)+swing*.52*custom.arms);
 // Bras + avant-bras rigides : rotation de l'ensemble autour de l'épaule.
 spriteSegment([0,0],[3,9],front?'#eabb91':'#bf8d6f',4);
 spriteSegment([3,9],[10,6],front?'#eec19a':'#cba17d',3);
 spriteRect(9,5,4,4,front?'#f2c5a4':'#c79a7f');
 if(front&&wearing('mathieuWatch')){spriteBlock(7,5,4,3,'#a4efc9','#1a3443',1)}
 if(front&&wearing('carbonPoles')){spriteRect(11,8,1,24,'#b8d4d0');spriteRect(9,30,5,2,'#e8c987')}
 ctx.restore()
}
function spriteTorso(pal){
 const bagW=Math.max(3,Math.round(6*custom.pack)),bagH=Math.max(8,Math.round(16*custom.pack));
 spriteBlock(-3-bagW,-23-bagH,bagW,bagH,pal.vest,'#182e36');
 spriteRect(-5-bagW,-23-Math.round(bagH*.6),3,Math.max(4,Math.round(7*custom.pack)),pal.flask);
 spriteBlock(-8,-40,20,20,pal.top,'#142330',1);
 spriteRect(-8,-40,5,3,'#edf1f8');spriteRect(6,-39,5,3,'#edf1f8');
 spriteRect(-8,-27,18,2,pal.shadow);
 spriteRect(-7,-38,5,16,pal.vest);spriteRect(7,-37,4,15,pal.vest);
 spriteRect(-2,-35,4,2,pal.stripe);spriteRect(7,-33,3,7,pal.flask);
 if(wearing('softFlask'))spriteRect(-12,-28,3,8,'#5de3da');
 if(wearing('clemShirt')){
  spriteRect(-4,-36,10,2,'#fff6ec');spriteRect(-3,-33,8,2,'#fff6ec');
  spriteRect(-3,-34,2,1,'#9e66d3');spriteRect(2,-31,2,1,'#9e66d3');
 }else if(wearing('backyardFinisher')){
  spriteRect(-3,-36,7,8,'#f4fba6');spriteRect(-1,-34,3,3,'#249c88');
 }else{
  spriteRect(-4,-36,7,2,'#173d8f');spriteRect(-3,-32,6,1,'#d1d6de');
 }
 spriteBlock(-8,-21,19,8,pal.short,'#14232f');
 spriteRect(-6,-17,15,1,'#dbe0e8')
}
function spriteHead(pal,x=0,y=0){
 ctx.save();ctx.translate(x,y);
 ctx.translate(2,-40);ctx.scale(custom.head,custom.head);ctx.translate(-2,40);
 // Style sprite homme : casquette bleu foncé, cheveux bruns et barbe légère.
 spriteRect(-6,-57,19,16,'#16212f');
 spriteRect(-5,-58,18,4,custom.hair);spriteRect(-7,-54,5,12,custom.hair);
 spriteRect(-5,-60,11,3,custom.hair);spriteRect(5,-59,8,4,custom.hair);
 spriteRect(-2,-52,15,13,custom.skin);spriteRect(10,-49,5,8,custom.skin);
 spriteRect(13,-47,4,3,custom.skin);spriteRect(-2,-42,5,3,'#d39c7b');
 spriteRect(-5,-55,16,4,pal.cap);spriteRect(10,-53,8,3,'#102e6d');spriteRect(2,-54,5,2,'#f4f7ff');
 if(wearing('trailGlasses')){
  spriteBlock(5,-49,11,5,'#273c55','#222234',1);spriteRect(6,-48,7,1,'#a4c6e6');
 }else {spriteRect(10,-49,3,2,'#293344');spriteRect(11,-48,1,1,'#f9efe8')}
 spriteRect(10,-42,4,1,'#aa665e');
 spriteRect(7,-44,5,2,'#5e3824');spriteRect(9,-42,5,2,'#5e3824');spriteRect(12,-41,2,1,'#5e3824');
 if(wearing('ultraCap')){
  spriteBlock(-5,-59,18,5,'#eee0b6','#24333e',1);
  spriteRect(12,-55,10,3,pal.stripe)
 }
 if(profile.levels.lamp>0||run?.course?.mode==='night')spriteBlock(10,-57,5,3,'#ffe28e','#33434a',1);
 ctx.restore()
}
function spriteCrouch(pal,frame){
 // Référence vidéo : glissade basse, corps quasi horizontal, bras en avant.
 spriteSegment([-4,-11],[-12,-7],pal.short,5);
 spriteSegment([-12,-7],[-23,-2],'#efbd9b',3);
 spriteShoe(-22,-1,pal,true);
 spriteSegment([4,-11],[16,-11],pal.short,5);
 spriteSegment([16,-11],[22,-3],'#f3c49e',3);
 spriteShoe(22,-1,pal,false);
 spriteBlock(-11,-25,22,13,pal.top,'#162a37');
 spriteRect(-13,-23,5,10,pal.vest);spriteRect(7,-21,3,8,pal.flask);
 if(wearing('clemShirt'))spriteRect(-4,-20,9,2,'#fff1ff');
 if(wearing('backyardFinisher'))spriteRect(-3,-20,7,3,'#defba4');
 spriteSegment([8,-22],[20,-14],'#edbe94',4);
 spriteSegment([20,-14],[24,-8],'#f0c7a6',3);
 if(wearing('mathieuWatch'))spriteRect(19,-14,4,3,'#9df7cf');
 ctx.save();ctx.translate(-15,21);spriteHead(pal);ctx.restore()
}

// V7.3 : véritable planche de 18 images recadrées de l'illustration validée :
// 6 images course, 6 saut et 6 accroupissement. Les poses ne sont pas interpolées.
const RUNNER_FRAMES={width:218,height:306,count:6};
const runnerAtlas=new Image();runnerAtlas.decoding='async';
runnerAtlas.src='./sprites/coureur-animations.png?v=56';
let runnerTintAtlas=null,runnerTintKey='';
function alteredBodyProportions(){
 return (custom.pixels?.length||0)>0||Math.abs(custom.head-.96)>.03||Math.abs(custom.stride-1.02)>.03||Math.abs(custom.arms-.92)>.03||Math.abs(custom.pack-.9)>.03||custom.hair!=='#6b4026'||custom.skin!=='#f1bd95';
}
function pixelColor(hex){return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)]}
function runnerPaletteAtlas(pal){
 if(!runnerAtlas.complete||!runnerAtlas.naturalWidth)return null;
 const shirt=pal.top,hat=pal.cap,shoes=pal.sole,bag=pal.vest,shorts=pal.short;
 const target=[shirt,hat,shoes,bag,shorts];
 const key=target.join('|');if(key===runnerTintKey&&runnerTintAtlas)return runnerTintAtlas;
 const orig=['#f4f5f6','#183e8d','#ff7c16','#163978','#2a2f36'];
 if(target.every((v,i)=>v.toLowerCase()===orig[i])){runnerTintAtlas=runnerAtlas;runnerTintKey=key;return runnerAtlas}
 const sheet=document.createElement('canvas');sheet.width=runnerAtlas.naturalWidth;sheet.height=runnerAtlas.naturalHeight;
 const g=sheet.getContext('2d',{willReadFrequently:true});g.drawImage(runnerAtlas,0,0);
 const image=g.getImageData(0,0,sheet.width,sheet.height),data=image.data;
 const colors=target.map(pixelColor);
 for(let yy=0;yy<sheet.height;yy++){
  const localY=yy%RUNNER_FRAMES.height;
  for(let xx=0;xx<sheet.width;xx++){
   const k=(yy*sheet.width+xx)*4;if(data[k+3]<40)continue;
   const r=data[k],gg=data[k+1],b=data[k+2];let slot=-1;
   // Palette modifiée par zones : évite de teinter chaussettes et peau.
   if(localY>110&&localY<231&&r>163&&gg>163&&b>163&&Math.max(r,gg,b)-Math.min(r,gg,b)<50)slot=0;
   else if(localY>28&&localY<137&&r<115&&gg<125&&b>gg*1.17&&b>r*1.4)slot=1;
   else if(localY>177&&r>130&&r>gg*1.24&&b<105)slot=2;
   else if(localY>110&&localY<224&&r<80&&gg<110&&b>gg*1.16&&b>r*1.3)slot=3;
   else if(localY>173&&localY<246&&r<71&&gg<80&&b<90&&Math.max(r,gg,b)>22)slot=4;
   if(slot<0||target[slot].toLowerCase()===orig[slot])continue;
   const light=Math.max(.47,Math.min(1.24,(r+gg+b)/430));
   const col=colors[slot];data[k]=Math.min(255,Math.round(col[0]*light));data[k+1]=Math.min(255,Math.round(col[1]*light));data[k+2]=Math.min(255,Math.round(col[2]*light));
  }
 }
 g.putImageData(image,0,0);runnerTintAtlas=sheet;runnerTintKey=key;return sheet;
}
function runnerFrameState(r){
 const clock=r?.elapsed??sceneTime;
 if(r?.duck>0){
  const t=Math.max(0,Math.min(.999,(.9-r.duck)/.9));
  return{row:2,index:[0,1,2,3,3,4,5,5][Math.floor(t*8)]};
 }
 if(r&&!r.grounded){
  const t=Math.max(0,Math.min(.999,(clock-r.jumpStarted)/.93));
  return{row:1,index:Math.min(5,Math.floor(t*6))};
 }
 if(r&&clock-r.jumpStarted<.10)return{row:1,index:5};
 return{row:0,index:Math.floor(clock*(keys.boost?16:10.8))%6};
}
function runnerAccessories(x,ground,row,index,scale){
 ctx.save();
 if(wearing('trailGlasses')){ctx.fillStyle='#182d44';ctx.fillRect(x+3*scale,ground-77*scale,12*scale,4*scale);ctx.fillStyle='#9ec9e7';ctx.fillRect(x+5*scale,ground-77*scale,7*scale,2*scale)}
 // Même poignet gauche sur toutes les images : placé côté arrière du coureur.
 if(wearing('mathieuWatch')){ctx.fillStyle='#172a42';ctx.fillRect(x-22*scale,ground-(row===2?40:56)*scale,10*scale,7*scale);ctx.fillStyle='#9ce1f3';ctx.fillRect(x-19*scale,ground-(row===2?39:55)*scale,5*scale,3*scale)}
 if(wearing('carbonPoles')){ctx.strokeStyle='#d9e5f2';ctx.lineWidth=Math.max(1,1.7*scale);const wx=x-17*scale,wy=ground-51*scale;ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx+12*scale,ground+3);ctx.stroke()}
 if(wearing('softFlask')){ctx.fillStyle='#aee4f2';ctx.fillRect(x-2*scale,ground-60*scale,5*scale,15*scale)}
 ctx.restore();
}
function renderAtlasRunner(r,pal){
 if(alteredBodyProportions())return false;
 const sheet=runnerPaletteAtlas(pal);if(!sheet)return false;
 const f=runnerFrameState(r),scale=.395*custom.size;
 const xx=(r?.x||0)-camX,ground=groundY(r?.x||0),jump=r?.jumpY||0;
 // Sprite aligné sur le niveau de la chaussure, avec ombre indépendante.
 const ww=RUNNER_FRAMES.width*scale,hh=RUNNER_FRAMES.height*scale;
 const dx=Math.round(xx-ww*.5),dy=Math.round(ground-jump-hh+6*scale);
 ctx.save();ctx.globalAlpha=r?.inv>0&&Math.sin(sceneTime*24)>0?.45:1;
 ctx.fillStyle='rgba(12,22,28,.18)';ctx.beginPath();ctx.ellipse(xx,ground+2,r?.duck>0?25:18,3.2,0,0,Math.PI*2);ctx.fill();
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(sheet,f.index*RUNNER_FRAMES.width,f.row*RUNNER_FRAMES.height,RUNNER_FRAMES.width,RUNNER_FRAMES.height,dx,dy,ww,hh);
 runnerAccessories(xx,ground-jump,f.row,f.index,scale);
 if(keys.boost&&!r?.duck&&r?.grounded){ctx.strokeStyle='#fff9';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(xx-31*scale,ground-18);ctx.lineTo(xx-68*scale,ground-18);ctx.stroke()}
 ctx.restore();return true;
}
function drawRunner(){
 const r=run,base=SKINS.find(s=>s.id===profile.skin)||SKINS[0];
 const pal={...base,top:wearing('clemShirt')?'#7650c5':wearing('backyardFinisher')?'#1aaf9e':(custom.top||base.top),
 short:custom.short||base.short,sole:custom.shoe||base.sole,
 shadow:wearing('clemShirt')?'#46258a':wearing('backyardFinisher')?'#126e65':base.shadow,
 cap:wearing('ultraCap')?'#efe3be':(custom.cap||base.cap)};
 if(renderAtlasRunner(r,pal))return;
 const px=(r?.x||0)-camX,ground=groundY(r?.x||0),air=!!r&&!r.grounded,duck=!!r&&r.duck>0;
 const clock=r?.elapsed||sceneTime,frame=Math.floor(clock*(keys.boost?17:12))%SPRITE_STRIDES.length;
 const pose=SPRITE_STRIDES[frame],bob=(r?.grounded&&!duck)?((frame===1||frame===4)?-1:0):0;
 ctx.save();ctx.globalAlpha=r?.inv>0&&Math.sin(sceneTime*24)>0?.45:1;
 ctx.fillStyle='rgba(12,22,28,.28)';ctx.beginPath();ctx.ellipse(px,ground+2,duck?25:air?14:18,air?3:4,0,0,Math.PI*2);ctx.fill();
 // Canvas ne lisse pas ce sprite : chaque pixel est une cellule de dessin.
 ctx.translate(Math.round(px),Math.round(ground-(r?.jumpY||0)+bob));ctx.scale(1.31*custom.size,1.31*custom.size);
 ctx.imageSmoothingEnabled=false;
 if(duck){spriteCrouch(pal,frame)}else{
  const backK=air?[-10,-16]:pose.bk,backF=air?[-15,-9]:pose.bf;
  const frontK=air?[8,-14]:pose.fk,frontF=air?[16,-7]:pose.ff;
  spriteLeg(backK,backF,true,pal);
  spriteArm(false,pose.arm,pal);
  spriteLeg(frontK,frontF,false,pal);
  spriteTorso(pal);
  spriteArm(true,pose.arm,pal);
  spriteHead(pal);
  for(const p of custom.pixels){spriteRect(p.x,p.y,1,1,p.c)}
 }
 if(keys.boost&&!air){spriteRect(-34,-33,12,1,'rgba(246,254,241,.48)');spriteRect(-31,-25,8,1,'rgba(246,254,241,.34)')}
 ctx.restore()
}
function poly(points,fill,stroke="",lw=1){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
 ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
}
function rays(){
 const g=ctx.createLinearGradient(80,150,240,540);g.addColorStop(0,"#ffebbd4d");g.addColorStop(1,"#ffebbd00");
 poly([[65,75],[144,75],[325,510],[280,545]],g);
 poly([[100,62],[144,62],[354,508],[334,521]],"#fff4ae12");
}
function terrain(camera){
 const sample=4;
 const shadow=ctx.createLinearGradient(0,440,0,H);
 shadow.addColorStop(0,"#a36d3e");shadow.addColorStop(.17,"#744b31");
 shadow.addColorStop(.48,"#423b2d");shadow.addColorStop(1,"#152c2b");
 ctx.beginPath();ctx.moveTo(-9,H);
 for(let px=-9;px<=W+15;px+=sample)ctx.lineTo(px,groundY(camera+px));
 ctx.lineTo(W+15,H);ctx.closePath();ctx.fillStyle=shadow;ctx.fill();
 // The approved grass/soil pixels follow the collision surface at every world X.
 if(dirtTex.complete&&dirtTex.naturalWidth>=185){
   for(let px=-9;px<W+18;px+=4){
     const sx=16+((Math.floor(camera+px)%160)+160)%160;
     ctx.drawImage(dirtTex,sx,49,Math.min(4,185-sx),65,px,groundY(camera+px)+1,4,100);
   }
 }
 // Texture in world coordinates; no horizontal cuts as the scene scrolls.
 for(let i=Math.floor(camera/11)-3;i<(camera+W+30)/11+3;i++){
  const wx=i*11,x=wx-camera,y=groundY(wx),h=hash(i+66);
  const py=y+15+h*130;
  ctx.fillStyle=["#a27347","#5e4836","#b18c58","#4b3f34","#896547","#d2a071"][Math.floor(hash(i+6)*6)];
  ctx.fillRect(x+h*4,py,3+hash(i+19)*7,2+hash(i+73)*4);
  if(i%5===0){
   ctx.fillStyle="#6b7463";ctx.fillRect(x-1,y+30+hash(i+34)*60,11,7);
   ctx.fillStyle="#abb09b";ctx.fillRect(x+1,y+30+hash(i+34)*60,4,2);
  }
  if(i%11===0){
   ctx.strokeStyle="#60412f";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y+15);
   ctx.bezierCurveTo(x+9,y+42,x-9,y+59,x+15,y+81);ctx.stroke();
  }
  if(i%3===0){ctx.strokeStyle="#53673a";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+12);ctx.lineTo(x+3,y+22);ctx.stroke();}
 }
 // A continuous earthy walking track with a living moss rim and sunlit edge.
 ctx.lineJoin="round";ctx.lineCap="round";
 const line=(color,w,offset)=>{
   ctx.beginPath();
   for(let px=-9;px<=W+13;px+=3){
    const gy=groundY(camera+px)+offset;
    if(px===-9)ctx.moveTo(px,gy);else ctx.lineTo(px,gy);
   }
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
 };
 line("#2d2e26",25,12);line("#684632",19,7);line("#376a32",12,0);
 line("#8dae42",8,-4);line("#f1ce80",4,-9);line("#fff0a2",1.2,-11);
 for(let i=Math.floor(camera/13)-2;i<(camera+W+40)/13+2;i++){
   const wx=i*13,x=wx-camera,y=groundY(wx);
   ctx.fillStyle=i%4?"#6ba43e":"#aacc57";
   ctx.fillRect(x-2,y-15,2,4);ctx.fillRect(x+3,y-17,2,6);
   if(i%11===0){ctx.fillStyle="#f4d789";ctx.fillRect(x,y-23,4,4)}
   if(i%17===0){ctx.fillStyle="#eb99c9";ctx.fillRect(x+3,y-24,4,4)}
 }
}

const terrainArt={};
for(const name of ['forest_back','forest_dirt','forest_obstacles','Male','Female','utmb','sancy','diago','lyon','valley','sand']){
 const im=terrainArt[name]=new Image();
 im.src='assets/'+name+(name==='forest_dirt'?'.png':'.webp');
}
const dirtTex=terrainArt.forest_dirt;
function landscape(c){
 const name=races[c.id==="training"?"forest":c.id==="backyard-5"?"backyard":c.id][1],forest=c.mode==='forest'||c.mode==='backyard',im=terrainArt[forest?'forest_back':name];
 if(!im.naturalWidth)return false;
 const st=stage(c,run.x),top=H*.14,h=H*.65;
 const start=forest||name==='valley'||name==='sand'?0:Math.ceil(im.naturalWidth*.27);
 const width=im.naturalWidth-start,tile=Math.round(h*width/im.naturalHeight*.84);
 const drift=camX*(forest?.19:.085),first=Math.floor(drift/tile);
 ctx.fillStyle=st.sky[0];ctx.fillRect(0,0,W,H);
 for(let i=first;i<=(drift+W)/tile;i++){
  ctx.save();ctx.translate(Math.floor(tile*i-drift)+(i%2?tile:0),top);
  if(i%2)ctx.scale(-1,1);
  ctx.drawImage(im,start,0,width,im.naturalHeight,0,0,tile+1,h);
  ctx.restore();
 }
 const g=ctx.createLinearGradient(0,top,0,H*.77);
 g.addColorStop(0,st.sky[0]);g.addColorStop(.21,st.sky[0]+'00');
 g.addColorStop(.62,'#0827330a');g.addColorStop(1,'#092431ac');
 ctx.fillStyle=g;ctx.fillRect(0,top,W,h);
 if(forest&&st.weather==='sun')rays();
 if(st.weather==='night'||st.weather==='rain'||st.weather==='fog'){
  ctx.fillStyle=st.weather==='night'?'#02143488':st.weather==='fog'?'#d1e8eb48':'#08396648';
  ctx.fillRect(0,0,W,H);
 }
 drawSkyParticles();
 return true;
}
function drawHazard(o){
 const d=OBSTACLE_DEFS[o.type],im=terrainArt.forest_obstacles;
 if(!d?.crop||!im.naturalWidth){drawObstacle(o);return}
 ctx.save();ctx.translate(o.x-camX,groundY(o.x));ctx.rotate(-Math.atan(slope(o.x,run.course)));
 const [x,y,w,h]=d.crop;
 ctx.drawImage(im,x+d.slot*360,y,w,h,-d.w/2,-d.h+1,d.w,d.h);
 ctx.restore();
}
function drawAthlete(){
 if(profile.runner==='atelier'){drawRunner();return}
 const r=run,pose=poseFor(r),im=terrainArt[pose.gender==='femme'?'Female':'Male'];
 if(!im.naturalWidth){drawRunner();return}
 const x=r.x-camX,y=groundY(r.x);
 ctx.save();
 ctx.fillStyle='#061d2477';ctx.beginPath();ctx.ellipse(x,y+1,24*(1-r.jumpY/150),4,0,0,7);ctx.fill();
 ctx.translate(x,y-r.jumpY-1);ctx.rotate(r.lean);
 if(r.inv>0&&Math.sin(r.elapsed*35)>0)ctx.globalAlpha=.44;
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(im,pose.frame*96,pose.row*96,96,96,-58,-116*91/96,116,116);
 if(pose.row===0)runnerAccessories(0,0,0,pose.frame,1.08);
 if(currentGear(2).id&&!wearing('carbonPoles')&&pose.row===0){
  ctx.strokeStyle='#e7e2cc';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-14,-53);
  ctx.lineTo(-34+12*Math.sin(r.cycle*.78),1);ctx.stroke();
 }
 ctx.restore();
}
function paintScene(){
 const c=run.course;
 ctx.save();
 if(run.stumble>.31)ctx.translate(Math.sin(run.elapsed*90)*2,0);
 if(c.mode==='millau'||!landscape(c))drawBackground();
 if(c.mode==='forest'){
  ctx.save();terrain(camX);ctx.restore();
 }else{
  drawGround();drawForeground();drawMillauPixelProps();
 }
 const depth=ctx.createLinearGradient(0,H*.64,0,H*.94);
 depth.addColorStop(0,'#02162500');depth.addColorStop(1,'#021925e8');
 ctx.fillStyle=depth;ctx.fillRect(0,H*.64,W,H*.36);
 drawFinishArch();
 for(let i=run.first;i<run.objects.length;i++){
  const o=run.objects[i];
  if(o.x>camX+W+100)break;
  if(!o.done||OBSTACLE_DEFS[o.type])drawHazard(o);
 }
 drawAthlete();drawEffects();
 ctx.restore();
}

function render(){ctx.clearRect(0,0,W,H);paintScene();if(run?.inv>0&&Math.sin(sceneTime*23)>0){ctx.fillStyle='#ff596120';ctx.fillRect(0,0,W,H)}const c=run?.course||COURSES[selected];if((c.mode==='night'&&(run?.x||0)/c.length>.32)||sectionFor(c,run?.x||0)?.weather==='night'){let lvl=profile.levels.lamp+bonus(1)/12,xx=run?run.x-camX:W*.35;const grad=ctx.createRadialGradient(xx,H*.52,H*.13+lvl*15,xx,H*.52,H*.91);grad.addColorStop(0,'#00061600');grad.addColorStop(1,`rgba(1,6,18,${Math.max(.2,.63-lvl*.12)})`);ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)}}
function resize(){const rect=canvas.getBoundingClientRect();const scale=Math.min((rect.width||390)/390,(rect.height||844)/760);W=rect.width/scale;H=rect.height/scale;DPR=scale*Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0)}
function tick(now){if(!last)last=now;const dt=Math.min(.045,(now-last)/1000);last=now;if(!document.hidden&&running()){let t=dt;while(t>0){const step=Math.min(t,1/90);update(step);t-=step}render()}requestAnimationFrame(tick)}

$('#base').onclick=()=>nav('home');$('#store').onclick=()=>shop(true);
$('#drink').onclick=()=>supply(false);$('#gel').onclick=()=>supply(true);
$('#duck').addEventListener('pointerdown',e=>{if(running()){keys.duck=true;e.currentTarget.setPointerCapture(e.pointerId)}});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('#duck').addEventListener(event,()=>keys.duck=false);
window.addEventListener('keyup',e=>{if(e.key==='ArrowDown'||e.key==='s')keys.duck=false});
window.addEventListener('keydown',e=>{if(!running()||e.repeat)return;if(e.key==='ArrowDown'||e.key==='s')keys.duck=true;if(e.key==='g'||e.key==='e')supply(e.key==='g')});
// Gestes tactiles sur toute la surface du jeu : swipe vertical, tap et boutons.
canvas.addEventListener('pointerdown',e=>{if(screen!=='run'||run?.paused)return;swipe.active=true;swipe.id=e.pointerId;swipe.x=e.clientX;swipe.y=e.clientY;try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
canvas.addEventListener('pointerup',e=>{if(!swipe.active||e.pointerId!==swipe.id)return;const dy=e.clientY-swipe.y,dx=e.clientX-swipe.x;swipe.active=false;if(Math.abs(dy)>28&&Math.abs(dy)>Math.abs(dx)*.75){if(dy<0)jump();else duck()}else if(Math.abs(dy)<20&&Math.abs(dx)<30)jump()});
canvas.addEventListener('pointercancel',()=>swipe.active=false);
$('#jump').addEventListener('pointerdown',e=>{e.preventDefault();jump()});$('#duck').addEventListener('pointerdown',e=>{e.preventDefault();duck()});
// V7.3 : les commandes se comportent comme des boutons natifs iOS, sans sélection ni menu contextuel.
const controlZone=$('#controls'),boostButton=$('#boost');
for(const name of ['contextmenu','selectstart','dragstart'])controlZone.addEventListener(name,e=>e.preventDefault());
const preventTouchDefault=e=>{if(e.cancelable)e.preventDefault()};
boostButton.addEventListener('touchstart',preventTouchDefault,{passive:false});
boostButton.addEventListener('touchmove',preventTouchDefault,{passive:false});
let boostPointerId=null;
const stopBoost=e=>{
 if(boostPointerId!==null&&e?.pointerId!==undefined&&e.pointerId!==boostPointerId)return;
 boostPointerId=null;keys.boost=false;boostButton.classList.remove('active');
};
boostButton.addEventListener('pointerdown',e=>{
 if(screen!=='run'||run?.paused||e.button>0||boostPointerId!==null)return;
 e.preventDefault();boostPointerId=e.pointerId;keys.boost=true;boostButton.classList.add('active');
 try{boostButton.setPointerCapture(e.pointerId)}catch(_){}
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])boostButton.addEventListener(name,stopBoost);
window.addEventListener('pointerup',stopBoost);window.addEventListener('pointercancel',stopBoost);
$('#pause').onclick=pause;
window.addEventListener('keydown',e=>{if(screen!=='run')return;if(['ArrowUp','ArrowDown',' ','Shift','p','P','Escape','w','s'].includes(e.key))e.preventDefault();if(e.repeat)return;if(e.key==='ArrowUp'||e.key===' '||e.key==='w')jump();if(e.key==='ArrowDown'||e.key==='s')duck();if(e.key==='Shift')keys.boost=true;if(e.key==='p'||e.key==='P'||e.key==='Escape')pause()});
window.addEventListener('keyup',e=>{if(e.key==='Shift')keys.boost=false});window.addEventListener('blur',()=>{stopBoost();if(run&&screen==='run'&&!run.paused)pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){stopBoost();if(run&&screen==='run'&&!run.paused)pause()}});window.addEventListener('resize',resize);
resize();nav('home');requestAnimationFrame(tick);
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
