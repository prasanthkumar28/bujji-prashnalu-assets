(function(){
'use strict';
const mount=document.getElementById('bp-app');
if(!mount)return;
mount.innerHTML="<div class=\"shell\">\n<aside class=\"sidebar\">\n  <a href=\"#\" class=\"brand\" id=\"homeBrand\"><span class=\"brand-icon\">✦</span><span>Bujji <span class=\"brand-accent\">Prashnalu</span><small style=\"letter-spacing:0;font-size:12px\">బుజ్జి ప్రశ్నలు</small></span></a>\n  <nav aria-label=\"Main navigation\" id=\"nav\">\n    <button class=\"nav-item active\" data-filter=\"all\"><span>⌂</span> Discover</button>\n    <button class=\"nav-item\" data-filter=\"myth\"><span>🏹</span> Mythology</button>\n    <button class=\"nav-item\" data-filter=\"lang\"><span>💬</span> Languages</button>\n    <button class=\"nav-item\" data-filter=\"science\"><span>🪐</span> Science &amp; GK</button>\n    <button class=\"nav-item\" data-filter=\"brain\"><span>🧩</span> Brain games</button>\n    <button class=\"nav-item\" data-filter=\"progress\"><span>🏆</span> My progress</button>\n  </nav>\n  <div class=\"sidebar-bottom\"><div class=\"little-star\">★</div><strong>Every day is a chance to learn.</strong><p>Collect stars as you play and track your progress.</p><button class=\"sidebar-cta\" data-filter=\"progress\">View my progress</button></div>\n  <small class=\"sidebar-foot\">A little wonder every day.</small>\n</aside>\n<main>\n  <header class=\"topbar\"><div class=\"breadcrumbs\">Explore <span>/</span> <strong id=\"crumb\">Discover</strong></div><div class=\"top-controls\"><label class=\"search\"><span aria-hidden=\"true\">⌕</span><input id=\"search\" placeholder=\"Find a game...\" aria-label=\"Search games\"/></label><button class=\"star-pill\" data-filter=\"progress\" title=\"View progress\">⭐ <span id=\"starValue\">0</span><span class=\"star-label\"> stars</span></button></div></header>\n  <section id=\"homeIntro\">\n    <div class=\"welcome\"><div><div class=\"eyebrow\">YOUR PLAYGROUND FOR LEARNING</div><h1>Ready for a little<br class=\"desktop-break\"/> <span>brain adventure?</span></h1><p>Explore ancient stories, new words, amazing facts and puzzles that make you think.</p></div><div class=\"date-note\"><span>☀️</span><div><strong id=\"todayDate\"></strong><small>A new challenge awaits</small></div></div></div>\n    <div class=\"hero\">\n      <div class=\"hero-content\"><span class=\"hero-badge\">⚡ DAILY CHALLENGE</span><h2>A little challenge.<br/>A big brain boost.</h2><p>Five new questions each day. Test your thinking, beat your best and earn stars.</p><div class=\"hero-actions\"><button class=\"primary\" data-play=\"daily\">Play today's challenge <span>▶</span></button><span class=\"hero-time\">5 min · All ages</span></div></div>\n      <div class=\"hero-art\" aria-hidden=\"true\"><div class=\"hero-orbit one\"></div><div class=\"hero-orbit two\"></div><div class=\"floating block block-a\">?</div><div class=\"floating block block-b\">24</div><div class=\"floating block block-c\">✦</div><div class=\"floating block block-d\">✚</div><div class=\"hero-center\"><span class=\"brain-emoji\">🧠</span></div><div class=\"floating block block-e\">8</div></div>\n    </div>\n    <div class=\"section-heading\"><div><h2>Explore your worlds</h2><p>Choose something you're curious about.</p></div></div>\n    <div id=\"categoryGrid\" class=\"category-grid\"></div>\n  </section>\n  <section id=\"gamesSection\"><div class=\"section-heading\"><div><h2 id=\"gamesTitle\">Pick a game</h2><p id=\"gamesDesc\">Start anywhere. Learn something new with every round.</p></div><span id=\"gameCount\" class=\"count\"></span></div><div id=\"gameGrid\" class=\"game-grid\"></div></section>\n  <section id=\"progressSection\" hidden=\"hidden\"></section>\n  <footer><span class=\"footer-brand\">✦ Bujji Prashnalu</span><span>Made for curious minds. Progress stays on your device.</span></footer>\n</main>\n</div>\n<dialog id=\"gameDialog\" aria-labelledby=\"dialogTitle\"><div class=\"game-dialog-head\"><div><span id=\"dialogCategory\" class=\"eyebrow\"></span><h2 id=\"dialogTitle\"></h2></div><button id=\"closeGame\" class=\"close\" aria-label=\"Close game\">✕</button></div><div id=\"gameBody\"></div></dialog>";

const categories = [
 {id:'myth',name:'Mythology puzzles',short:'Mythology',icon:'🏹',color:'#af622b',bg:'#ffecd8',desc:'Discover legends, epics and divine symbols.',art:'https://raw.githubusercontent.com/prasanthkumar28/bujji-prashnalu-assets/main/images/mythology.webp'},
 {id:'lang',name:'Multilingual learning',short:'Languages',icon:'💬',color:'#168d83',bg:'#d8f5ef',desc:'Explore words in different languages.',art:'https://raw.githubusercontent.com/prasanthkumar28/bujji-prashnalu-assets/main/images/languages.webp'},
 {id:'science',name:'Science & GK',short:'Science & GK',icon:'🪐',color:'#4268c9',bg:'#e2ebff',desc:'Explore space, nature and our world.',art:'https://raw.githubusercontent.com/prasanthkumar28/bujji-prashnalu-assets/main/images/science-gk.webp'},
 {id:'brain',name:'Daily brain challenges',short:'Brain games',icon:'🧩',color:'#7650cc',bg:'#ede3ff',desc:'Practice logic, patterns and problem-solving.',art:'https://raw.githubusercontent.com/prasanthkumar28/bujji-prashnalu-assets/main/images/brain-games.webp'}
];
const games = [
 {id:'epics',category:'myth',title:'Epic Explorer',icon:'📜',desc:'Ramayana & Mahabharata',type:'quiz',time:'4 min'},
 {id:'divine',category:'myth',title:'Divine Pairs',icon:'🪷',desc:'Match traditional divine symbols',type:'memory',time:'3 min'},
 {id:'vocab',category:'lang',title:'Word Voyage',icon:'💬',desc:'English to Telugu, Hindi or Tamil',type:'language',time:'4 min'},
 {id:'animals',category:'lang',title:'Animal Words',icon:'🐘',desc:'Learn animal names across languages',type:'language',time:'3 min'},
 {id:'scienceQuiz',category:'science',title:'Wonder Lab',icon:'🔬',desc:'Discover how nature works',type:'quiz',time:'4 min'},
 {id:'planets',category:'science',title:'Planet Parade',icon:'🪐',desc:'Arrange our solar system',type:'order',time:'2 min'},
 {id:'gk',category:'science',title:'World Explorer',icon:'🌎',desc:'Geography and general knowledge',type:'quiz',time:'4 min'},
 {id:'daily',category:'brain',title:'Daily Brain Boost',icon:'⚡',desc:'A new five-question set each day',type:'daily',time:'5 min'},
 {id:'patterns',category:'brain',title:'Number Trail',icon:'🔢',desc:'Find the missing pattern',type:'pattern',time:'3 min'},
 {id:'memory',category:'brain',title:'Memory Garden',icon:'🌻',desc:'Find the matching garden tiles',type:'memory',time:'3 min'}
];
const q=(prompt,answer,others,why)=>({prompt,answer,others,why});
const banks={
epics:[
q('In the Ramayana, who accompanies Rama to the forest?','Sita and Lakshmana',['Arjuna and Bhima','Krishna and Balarama','Dasharatha and Bharata'],'Sita and Lakshmana accompany Rama during his exile.'),
q('Which devoted vanara helps Rama find Sita?','Hanuman',['Sugriva','Jambavan','Angada'],'Hanuman finds Sita in Lanka in the Ramayana.'),
q('In the Mahabharata, who is Arjuna’s charioteer at Kurukshetra?','Krishna',['Karna','Bhima','Yudhishthira'],'Krishna guides Arjuna and teaches the Bhagavad Gita.'),
q('Which Pandava is known for his extraordinary strength?','Bhima',['Nakula','Sahadeva','Yudhishthira'],'Bhima is described in the epic as exceptionally strong.'),
q('What is the name of Rama’s kingdom?','Ayodhya',['Dwaraka','Indraprastha','Hastinapura'],'Ayodhya is traditionally described as Rama’s birthplace and kingdom.'),
q('Who is traditionally credited with composing the Ramayana?','Valmiki',['Vyasa','Kalidasa','Tulsidas'],'Valmiki is traditionally credited with the Sanskrit Ramayana.'),
q('What instrument is commonly associated with Krishna?','Flute',['Drum','Veena','Conch alone'],'Krishna is often depicted playing a flute.'),
q('Who is traditionally associated with wisdom and learning?','Saraswati',['Varuna','Agni','Vayu'],'Saraswati is associated with knowledge, music and learning.'),
q('Which avatar of Vishnu is represented as a fish?','Matsya',['Kurma','Varaha','Vamana'],'Matsya is the fish avatar in the Dashavatara tradition.'),
q('Which kingdom is ruled by Ravana in the Ramayana?','Lanka',['Ayodhya','Mithila','Kishkindha'],'Lanka is Ravana’s kingdom in the epic.')
],
scienceQuiz:[
q('What process do plants use to make food from sunlight?','Photosynthesis',['Evaporation','Condensation','Digestion'],'Plants use light, water and carbon dioxide to make sugars.'),
q('Which planet is known as the Red Planet?','Mars',['Venus','Saturn','Neptune'],'Iron-rich dust on Mars gives it a reddish appearance.'),
q('Which organ pumps blood through your body?','Heart',['Lungs','Stomach','Brain'],'The heart circulates blood throughout the body.'),
q('What changes liquid water into water vapor?','Evaporation',['Freezing','Melting','Condensation'],'Evaporation changes liquid to vapor.'),
q('Which gas do humans breathe in for respiration?','Oxygen',['Helium','Carbon dioxide','Neon'],'Our cells use oxygen to release energy from food.'),
q('What force keeps us on the ground?','Gravity',['Magnetism','Friction','Electricity'],'Gravity attracts objects toward the Earth.'),
q('Which living things are known for making honey?','Honeybees',['Butterflies','Dragonflies','Ants'],'Honeybees collect nectar and make honey.'),
q('What does a thermometer measure?','Temperature',['Distance','Weight','Time'],'Thermometers measure temperature.'),
q('Which is the largest planet in our solar system?','Jupiter',['Earth','Saturn','Neptune'],'Jupiter is the largest planet in the solar system.'),
q('How many legs does a spider have?','Eight',['Six','Four','Ten'],'Spiders are arachnids, which have eight legs.')
],
gk:[
q('Which country is home to the Taj Mahal?','India',['Egypt','Italy','Thailand'],'The Taj Mahal is located in Agra, India.'),
q('Which ocean is the largest?','Pacific Ocean',['Atlantic Ocean','Indian Ocean','Arctic Ocean'],'The Pacific Ocean covers more area than any other ocean.'),
q('Which continent is the Sahara Desert in?','Africa',['Europe','Asia','Australia'],'The Sahara spans much of northern Africa.'),
q('How many days are in a leap year?','366',['365','364','360'],'A leap year includes February 29.'),
q('Which country has the city of Tokyo?','Japan',['China','Thailand','Vietnam'],'Tokyo is the capital of Japan.'),
q('What is the national bird of India?','Indian peafowl',['Sparrow','Parrot','Flamingo'],'The Indian peafowl is India’s national bird.'),
q('Which continent contains Brazil?','South America',['North America','Africa','Europe'],'Brazil is located in South America.'),
q('Which sport uses a shuttlecock?','Badminton',['Football','Cricket','Basketball'],'In badminton, players hit a shuttlecock over a net.'),
q('Which instrument tells direction using Earth’s magnetic field?','Compass',['Clock','Ruler','Microscope'],'A magnetic compass helps indicate direction.'),
q('How many sides does a hexagon have?','Six',['Five','Seven','Eight'],'A hexagon is a six-sided polygon.')
]};
const languages={te:{name:'Telugu',script:'తెలుగు'},hi:{name:'Hindi',script:'हिन्दी'},ta:{name:'Tamil',script:'தமிழ்'}};
const words={
vocab:[
['Water','నీరు','पानी','தண்ணீர்'],
['Sun','సూర్యుడు','सूरज','சூரியன்'],
['Flower','పువ్వు','फूल','பூ'],
['House','ఇల్లు','घर','வீடு'],
['Book','పుస్తకం','किताब','புத்தகம்'],
['Milk','పాలు','दूध','பால்'],
['Moon','చంద్రుడు','चाँद','நிலா'],
['Fruit','పండు','फल','பழம்'],
['Tree','చెట్టు','पेड़','மரம்'],
['Friend','స్నేహితుడు','दोस्त','நண்பர்']
],
animals:[
['Dog','కుక్క','कुत्ता','நாய்'],
['Cat','పిల్లి','बिल्ली','பூனை'],
['Elephant','ఏనుగు','हाथी','யானை'],
['Lion','సింహం','शेर','சிங்கம்'],
['Monkey','కోతి','बंदर','குரங்கு'],
['Cow','ఆవు','गाय','பசு'],
['Horse','గుర్రం','घोड़ा','குதிரை'],
['Rabbit','కుందేలు','खरगोश','முயல்'],
['Tiger','పులి','बाघ','புலி'],
['Fish','చేప','मछली','மீன்']
]};
const pairs={
 divine:[['🏹','Rama'],['🪈','Krishna'],['🔱','Shiva'],['🪷','Lakshmi'],['🐘','Ganesha'],['🦚','Kartikeya']],
 memory:[['🌻','🌻'],['🍓','🍓'],['🐝','🐝'],['🌷','🌷'],['🦋','🦋'],['🍄','🍄']]
};
const planetOrder=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'];
const planetIcons={'Mercury':'⚪','Venus':'🟡','Earth':'🌍','Mars':'🔴','Jupiter':'🟠','Saturn':'🪐','Uranus':'🔵','Neptune':'🔵'};
function shuffle(a,rng=Math.random){let b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function seeded(n){return ()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296}}
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function patternQuestions(rng=Math.random,n=5){
 let out=[];
 for(let i=0;i<n;i++){
  let a=1+Math.floor(rng()*7),d=2+Math.floor(rng()*7),seq=[],why;
  if(i%3===0){seq=[a,a+d,a+2*d,a+3*d,a+4*d];why='Add '+d+' each time.'}
  else if(i%3===1){let m=2+Math.floor(rng()*2);seq=[a,a*m,a*m*m,a*m*m*m,a*m*m*m*m];why='Multiply by '+m+' each time.'}
  else{seq=[a,a+d,a+d+2*d,a+d+2*d+3*d,a+d+2*d+3*d+4*d];why='The differences increase by '+d+' each time.'}
  let correct=seq[4],fake=[correct+d,correct-d,correct+2*d].map(String);
  out.push(q('What comes next?  '+seq.slice(0,4).join('  ·  ')+'  ·  ?',String(correct),fake,why))
 }
 return out;
}
function questionsFor(game,lang){
 if(game.type==='pattern') return patternQuestions();
 if(game.type==='daily'){let r=seeded(Number(dateKey().replaceAll('-','')));return shuffle([...patternQuestions(r,3),...shuffle(banks.scienceQuiz,r).slice(0,1),...shuffle(banks.gk,r).slice(0,1)],r).map(question=>({...question,options:shuffle([question.answer,...question.others],r)}))}
 if(game.type==='language'){let idx={te:1,hi:2,ta:3}[lang],list=words[game.id];return shuffle(list).slice(0,6).map(w=>q('Choose the '+languages[lang].name+' word for “'+w[0]+'”.',w[idx],shuffle(list.filter(other=>other!==w)).slice(0,3).map(other=>other[idx]),w[0]+' = '+w[idx]))}
 return shuffle(banks[game.id]).slice(0,6)
}

const el=id=>document.getElementById(id);
const category=id=>categories.find(c=>c.id===id);
const gameById=id=>games.find(g=>g.id===id);
let currentFilter='all', query='', activeGame=null, currentLang=null, session=0;
let state={};try{state=JSON.parse(localStorage.getItem('cq-progress-v1')||'{}')||{}}catch{}
if(!state||typeof state!=='object'||Array.isArray(state))state={};
const safeRecord=(key)=>state[key]&&typeof state[key]==='object'?state[key]:{stars:0};
function totalStars(){return Object.values(state).reduce((s,v)=>s+(Number(v?.stars)||0),0)}
function updateStars(){el('starValue').textContent=totalStars()}
const labelFor=(id)=>id==='all'?'Discover':id==='progress'?'My progress':category(id).short;
function styleFor(c){return '--tile-bg:'+c.bg+';--tile-color:'+c.color}
function renderCategories(){el('categoryGrid').innerHTML=categories.map(c=>'<button class="category-card" data-filter="'+c.id+'" style="'+styleFor(c)+'"><div class="category-art" data-art="'+c.art+'"><span class="fallback-icon" aria-hidden="true">'+c.icon+'</span></div><div class="category-details"><h3 class="category-title">'+c.name+' <span>›</span></h3><p>'+c.desc+'</p><small>'+games.filter(g=>g.category===c.id).length+' games</small></div></button>').join('');document.querySelectorAll('[data-art]').forEach(node=>{const img=new Image();img.onload=()=>{node.style.backgroundImage='url('+node.dataset.art+')';node.classList.add('art-loaded')};img.src=node.dataset.art})}
function gameCard(g){let c=category(g.category);let record=safeRecord(g.type==='daily'?'daily:'+dateKey():g.id);return '<button class="game-card" data-play="'+g.id+'" style="'+styleFor(c)+'"><span class="game-icon" aria-hidden="true">'+g.icon+'</span><div class="game-info"><strong>'+g.title+'</strong><small>'+g.desc+'</small><div class="game-meta">'+g.time+(record.stars?' · ★ '+record.stars+'/3':'')+'</div></div><span class="play-circle" aria-hidden="true">▶</span></button>'}
function render(){
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.filter===currentFilter));
 el('crumb').textContent=labelFor(currentFilter);
 el('homeIntro').hidden=currentFilter!=='all'||!!query;
 el('gamesSection').hidden=currentFilter==='progress';
 el('progressSection').hidden=currentFilter!=='progress';
 if(currentFilter==='progress'){renderProgress();return}
 let list=games.filter(g=> (currentFilter==='all'||g.category===currentFilter)&&(!query||[g.title,g.desc,category(g.category).name].join(' ').toLowerCase().includes(query.toLowerCase())));
 el('gamesTitle').textContent=query?'Search results':currentFilter==='all'?'Pick a game':category(currentFilter).name;
 el('gamesDesc').textContent=query?'Games matching your search.':currentFilter==='all'?'Start anywhere. Learn something new with every round.':category(currentFilter).desc;
 el('gameCount').textContent=list.length+' '+(list.length===1?'game':'games');
 el('gameGrid').innerHTML=list.length?list.map(gameCard).join(''):'<div class="empty">No games found. Try a different search.</div>';
}
function filter(id){currentFilter=id;query='';el('search').value='';render();window.scrollTo({top:0,behavior:'smooth'})}
function renderProgress(){let completed=Object.keys(state).filter(k=>safeRecord(k).stars>0);let days=completed.filter(k=>k.startsWith('daily:'));let unique=completed.filter(k=>!k.startsWith('daily:')).length+(days.length?1:0);
el('progressSection').innerHTML='<div class="section-heading"><div><h2>My progress</h2><p>See how much you have discovered.</p></div></div><div class="progress-metrics"><div class="metric"><span>⭐</span><strong>'+totalStars()+'</strong><small>Total stars earned</small></div><div class="metric"><span>🎮</span><strong>'+unique+' / '+games.length+'</strong><small>Games discovered</small></div><div class="metric"><span>📅</span><strong>'+days.length+'</strong><small>Daily challenges completed</small></div></div><div class="section-heading"><div><h2>Game achievements</h2><p>Your best results so far.</p></div></div><div class="progress-list">'+(completed.length?completed.slice().reverse().map(key=>{let rec=safeRecord(key),g=gameById(key.split(':')[0]);return g?'<div class="progress-row"><div><strong>'+g.icon+' '+g.title+'</strong><br><small>'+(key.includes(':')?key.split(':')[1]+' · ':'')+'Best result</small></div><strong style="color:#ae760c">'+ '★'.repeat(Math.min(3,rec.stars))+'<span style="color:#c8cbd5">'+'☆'.repeat(Math.max(0,3-rec.stars))+'</span></strong></div>':''}).join(''):'<div class="empty">Play any game to start collecting stars.</div>')+'</div>'}
function put(html){el('gameBody').innerHTML='<div class="game-body">'+html+'</div>'}
function openGame(id){activeGame=gameById(id);if(!activeGame)return;session++;currentLang=null;el('dialogCategory').textContent=category(activeGame.category).name;el('dialogTitle').textContent=activeGame.title;el('gameDialog').showModal();document.body.style.overflow='hidden';startGame()}
function startGame(){session++;if(activeGame.type==='memory')return startMemory();if(activeGame.type==='order')return startOrder();if(activeGame.type==='language'&&!currentLang)return pickLanguage();startQuiz()}
function pickLanguage(){put('<h3>Choose your language</h3><p>Practice everyday English words in a language you want to learn.</p><div class="lang-select">'+Object.entries(languages).map(([id,l])=>'<button data-lang="'+id+'"><span>'+l.script+'</span> '+l.name+'</button>').join('')+'</div>');document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{currentLang=b.dataset.lang;startQuiz()})}
function finish(score,max,starsOverride,custom){let g=activeGame,stars=starsOverride??(score===max?3:score>=max*.6?2:score>0?1:0),key=g.type==='daily'?'daily:'+dateKey():g.id,old=safeRecord(key).stars||0,earned=Math.max(0,stars-old);
 if(stars>old){state[key]={stars,score,max};try{localStorage.setItem('cq-progress-v1',JSON.stringify(state))}catch{}}
 updateStars();render();
 put('<div class="result"><div class="result-emoji">'+(stars===3?'🏆':stars>0?'🌟':'💪')+'</div><h3>'+(stars===3?'Amazing work!':stars>0?'Well done!':'Keep exploring!')+'</h3><p>'+(custom||('You answered '+score+' of '+max+' correctly.'))+'</p><div class="result-stat">'+('★'.repeat(stars)+'☆'.repeat(3-stars))+'</div><p>'+(earned?'You earned '+earned+' new star'+(earned===1?'':'s')+'!':stars?'Your best stars have already been saved.':'Try again to collect your first star.')+'</p><div class="game-actions"><button class="subtle" id="backGames">Back to games</button><button class="action" id="replay">Play again</button></div></div>');el('backGames').onclick=()=>el('gameDialog').close();el('replay').onclick=()=>{currentLang=null;startGame()}}
function startQuiz(){
 let questions=questionsFor(activeGame,currentLang),i=0,score=0;
 function next(){if(i===questions.length){finish(score,questions.length);return}
 let question=questions[i],options=question.options||shuffle([question.answer,...question.others]);
 put('<div class="quiz-top"><span>Question '+(i+1)+' of '+questions.length+'</span><span>✓ '+score+' correct</span></div><div class="progress-bar"><div style="width:'+((i+1)/questions.length*100)+'%"></div></div><h3>'+question.prompt+'</h3><div class="option-grid">'+options.map((o,n)=>'<button class="option" data-answer="'+n+'">'+o+'</button>').join('')+'</div><div id="feedback" aria-live="polite"></div><div class="game-actions"><button class="action" id="nextQuestion" disabled>'+(i===questions.length-1?'See results':'Next question')+'</button></div>');
 let selected=false;
 document.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{if(selected)return;selected=true;let answer=options[+btn.dataset.answer],correct=answer===question.answer;if(correct)score++;
 document.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;if(options[+b.dataset.answer]===question.answer)b.classList.add('correct');else if(b===btn)b.classList.add('wrong')});
 el('feedback').className='feedback';el('feedback').innerHTML='<strong>'+(correct?'Correct!':'Not quite — the answer is '+question.answer+'.')+'</strong>'+question.why;el('nextQuestion').disabled=false});
 el('nextQuestion').onclick=()=>{i++;next()}
 }next()
}
function startMemory(){
 const thisSession=session;const deck=shuffle(pairs[activeGame.id].flatMap((pair,id)=>pair.map(value=>({id,value})))), matched=new Set();let flipped=[],moves=0,locked=false;
 function draw(){put('<div class="quiz-top"><span>Pairs: '+matched.size/2+' / '+deck.length/2+'</span><span>Moves: '+moves+'</span></div><p>'+(activeGame.id==='divine'?'Find each traditional symbol and its associated deity. Turn over two cards at a time.':'Turn over two cards to find matching garden symbols.')+'</p><div class="memory-grid">'+deck.map((card,i)=>{let show=matched.has(i)||flipped.includes(i);return '<button class="memory-card '+(matched.has(i)?'matched':show?'flipped':'')+'" data-card="'+i+'" '+(show||locked?'disabled':'')+' aria-label="'+(show?card.value:'Hidden card '+(i+1))+'">'+(show?(card.value.length>4?'<small>'+card.value+'</small>':card.value):'?')+'</button>'}).join('')+'</div><div id="memoryFeedback" aria-live="polite" class="feedback">'+(locked?'Look carefully…':matched.size?'Keep finding pairs!':'Match all six pairs.')+'</div>');
 document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{if(locked)return;let ix=+b.dataset.card;flipped.push(ix);if(flipped.length===1){draw();return}moves++;locked=true;draw();
 setTimeout(()=>{if(thisSession!==session||!el('gameDialog').open)return;let [a,b]=flipped;if(deck[a].id===deck[b].id){matched.add(a);matched.add(b)}flipped=[];locked=false;if(matched.size===deck.length){let stars=moves<=9?3:moves<=13?2:1;finish(deck.length/2,deck.length/2,stars,'You found all six pairs in '+moves+' moves!')}else draw()},850)});
 }draw()
}
function startOrder(){let pool=shuffle(planetOrder),chosen=[],errors=0;
 function draw(note=''){put('<h3>From closest to farthest from the Sun</h3><p>Tap each planet in order. Tap a selected planet to return it to the choices.</p><div class="order-list">'+(chosen.length?chosen.map(p=>'<button class="order-token selected" data-remove="'+p+'">'+planetIcons[p]+' '+p+'</button>').join(''):'<span style="color:#87839a;font-size:14px">☀️ Start with the planet closest to the Sun.</span>')+'</div><div class="order-pool">'+pool.map(p=>'<button class="order-token" data-planet="'+p+'" '+(chosen.includes(p)?'disabled':'')+'>'+planetIcons[p]+' '+p+'</button>').join('')+'</div>'+(note?'<div class="feedback" aria-live="polite">'+note+'</div>':'')+'<div class="game-actions"><button id="resetOrder" class="subtle">Reset</button><button id="submitOrder" class="action" '+(chosen.length!==8?'disabled':'')+'>Check order</button></div>');
 document.querySelectorAll('[data-planet]').forEach(b=>b.onclick=()=>{chosen.push(b.dataset.planet);draw()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{chosen=chosen.filter(p=>p!==b.dataset.remove);draw()});el('resetOrder').onclick=()=>{chosen=[];draw()};el('submitOrder').onclick=()=>{let count=chosen.filter((p,i)=>p===planetOrder[i]).length;if(count===8){finish(8,8,errors===0?3:errors<=2?2:1,'You placed every planet in the right order!')}else{errors++;draw(count+' of 8 positions are correct. Hint: Mercury is closest, followed by Venus and Earth. Try rearranging the planets.')}}}draw()
}
el('gameDialog').addEventListener('close',()=>{session++;document.body.style.overflow='';activeGame=null});
el('closeGame').onclick=()=>el('gameDialog').close();
document.addEventListener('click',e=>{const play=e.target.closest('[data-play]'),f=e.target.closest('[data-filter]');if(play){openGame(play.dataset.play);return}if(f)filter(f.dataset.filter)});
el('homeBrand').onclick=e=>{e.preventDefault();filter('all')};
el('search').addEventListener('input',e=>{if(currentFilter==='progress')currentFilter='all';query=e.target.value.trim();render()});
el('todayDate').textContent=new Intl.DateTimeFormat('en',{weekday:'long',month:'short',day:'numeric'}).format(new Date());
renderCategories();updateStars();render();


})();
