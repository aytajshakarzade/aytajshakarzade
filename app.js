'use strict';
const $=s=>document.querySelector(s), screenEl=$('#screen'), windows=$('#windows');
const github='https://github.com/aytajshakarzade', linkedin='https://www.linkedin.com/in/aytaj-shakarzade-a29b98353/';
const apps=[['computer','This PC','pc'],['projects','My Projects','folder'],['about','About Me','doc'],['skills','Tech Stack','code'],['journey','My Journey','folder-work'],['linkedin','LinkedIn','linkedin',linkedin],['github','GitHub','github',github],['ai','AI Lab','folder-ai'],['contact','Contact','mail'],['terminal','Terminal','terminal'],['settings','Settings','settings'],['bin','Recycle Bin','bin']];
const projects=window.AYTAJ_PROJECTS;const archive=['Pronia-Task','Bilet-1','Exam_2','Pustok','WebApplication12','CSS-Card-Task','Task_6','LiquorShop','Exam1Pronia','Details-Page-Task','WebApplication11','Home-Simulation-4','Task_9','Task_12','SoilMate-Rover','Home-Simulation-3','WebApplication14','Task_3','Admin-Task','EF-Core','Final-Exam','Good-Gardener-Great-Gardener','Home-Simulation-1','Empty-MVC-App','Todolist-app','WebApplication8','Personal-Portfolio-MVC-App','Home-Sumilation-2','Sim4','Code-Task3-Main-','Medicine','SilentIntervieww','Zenith-offical-site','Inventory-Task','Game-Character-System','Banking-Task','reytupp','DentoSite','Code-Task3-Practice-','ABB','Manager-Console-App','Code-Task2-Main-','REM-Recreation','Mini-Library-System','Code-Task1-Practice-','CodeAlpha_Tasks','DARX','polo360','Property','Code-Task1-Main-','Silent_Interview','holbertonschool-ai4devs','obalifehub','Property-with-search','Fitness','Makeup-brand'];
const img=(i)=>`<img src="assets/${i}.svg" alt="" draggable="false">`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const desktopIcon=([id,label,icon,url])=>url?`<a class="desktop-icon" href="${url}" target="_blank" rel="noopener noreferrer">${img(icon)}<span>${label}</span></a>`:`<button class="desktop-icon" data-launch="${id}" title="Open ${label}">${img(icon)}<span>${label}</span></button>`;
$('#desktop').innerHTML=apps.map(desktopIcon).join('');$('#start-apps').innerHTML=apps.slice(0,11).map(desktopIcon).join('');
$('#pinned').innerHTML=['projects','computer','terminal','github','linkedin'].map(id=>{const a=apps.find(x=>x[0]===id);return a[3]?`<a class="task-btn" href="${a[3]}" target="_blank" rel="noopener noreferrer" title="${a[1]}">${img(a[2])}</a>`:`<button class="task-btn" data-launch="${id}" data-task="${id}" title="${a[1]}" aria-label="${a[1]}">${img(a[2])}</button>`}).join('');
$('#keyrows').innerHTML=[['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','PrtSc','Del'],['~','1','2','3','4','5','6','7','8','9','0','-','=','Backspace'],['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']'],['Ctrl','A','S','D','F','G','H','J','K','L','Enter']].map(row=>`<div class="keyrow">${row.map(k=>`<i class="key">${k}</i>`).join('')}</div>`).join('');
let z=20;const state=new Map();
function file(label,icon,route,sub=''){return `<button class="file" data-route="${esc(route)}">${img(icon)}<span>${esc(label)}</span>${sub?`<small>${esc(sub)}</small>`:''}</button>`}
function ext(label,icon,url){return `<a class="file" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${img(icon)}<span>${esc(label)}</span></a>`}
function doc(title,html){return `<article class="doc"><h2>${title}</h2>${html}</article>`}
function folders(items){return `<div class="folder-view">${items.join('')}</div>`}
const categories=['AI & Automation','Climate & AgriTech','Data & Software','Games'];const folderIcon=c=>c==='Games'?'folder':c===categories[0]?'folder-ai':c===categories[1]?'folder-climate':'folder-work';const featured=()=>projects.map((p,i)=>file(p.name,folderIcon(p.category),`project:${i}`));
function view(route,q=''){
 const query=q.toLowerCase().trim();let items, path, html;
 if(route==='computer'){path='This PC';items=apps.filter(a=>a[0]!=='computer').map(a=>a[3]?ext(a[1],a[2],a[3]):file(a[1],a[2],a[0]));}
 else if(route==='projects'){path='This PC  ›  My Projects';items=[...categories.map((c,i)=>file(c,folderIcon(c),`category:${i}`,`${projects.filter(p=>p.category===c).length} projects`)),file('All repositories','folder','archive',`${archive.length+projects.length} repositories`),...featured()];if(query)items=projects.map((p,i)=>({p,i})).filter(({p})=>Object.values(p).join(' ').toLowerCase().includes(query)).map(({p,i})=>file(p.name,'folder',`project:${i}`)).concat(archive.filter(n=>n.toLowerCase().includes(query)).map(n=>ext(n,'code',`${github}/${encodeURIComponent(n)}`)));}
 else if(route.startsWith('category:')){const c=categories[Number(route.split(':')[1])];path='This PC  ›  My Projects  ›  '+c;items=projects.map((p,i)=>({p,i})).filter(({p})=>p.category===c&&Object.values(p).join(' ').toLowerCase().includes(query)).map(({p,i})=>file(p.name,folderIcon(c),`project:${i}`));}
 else if(route==='archive'){path='This PC  ›  My Projects  ›  All repositories';items=[...projects.map(p=>({name:p.name,url:p.repo})),...archive.map(n=>({name:n,url:`${github}/${encodeURIComponent(n)}`}))].filter(n=>n.name.toLowerCase().includes(query)).sort((a,b)=>a.name.localeCompare(b.name)).map(n=>ext(n.name,'code',n.url));}
 else if(route.startsWith('project:')){const p=projects[Number(route.split(':')[1])];if(!p)return view('projects');path=`This PC  ›  My Projects  ›  ${p.name}`;html=`<article class="doc project-doc"><div class="project-head">${img(folderIcon(p.category))}<div><div class="eyebrow">PROJECT FILE · ${esc(p.category)}</div><h2>${esc(p.name)}</h2><small>${esc(p.type)}</small></div><div class="project-top-links"><a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Source code ↗</a>${p.demo?`<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`:''}</div></div><div class="document-divider"></div><h3>Problem</h3><p>${esc(p.problem)}</p><h3>Solution</h3><p>${esc(p.desc)}</p><h3>Core capabilities</h3><ul class="capabilities">${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><h3>Technical stack</h3><div class="stack-tags">${p.stack.split(' · ').map(t=>`<span>${esc(t)}</span>`).join('')}</div><h3>Project links</h3><div class="folder-view project-links">${ext('Source code','github',p.repo)}${p.demo?ext('Live demo','pc',p.demo):''}${file('My Projects','folder','projects')}</div></article>`;}
 else if(route==='about'){path='This PC  ›  About Me.txt';html=doc('Aytaj Shakarzade',`<div class="eyebrow">BAKU, AZERBAIJAN · PERSONAL PROFILE</div><p class="lead">Software engineering, artificial intelligence & product development.</p><p>I work at the intersection of technology and entrepreneurship, building practical digital products from real problems. My projects range from AI-enabled SaaS and automation to climate intelligence and full-stack applications.</p><h3>What I focus on</h3><ul class="capabilities"><li>AI-powered products and LLM integrations</li><li>Full-stack development and API-driven systems</li><li>Product research, prototyping and user experience</li></ul><h3>Current journey</h3><p>Artificial Intelligence at Code Academy · Entrepreneurship at SABAH Academy · Website Development Team Lead at Agrarian Development Volunteers.</p><div class="document-divider"></div><div class="folder-view project-links">${ext('LinkedIn','linkedin',linkedin)}${ext('GitHub','github',github)}${file('Selected work','folder','projects')}</div>`);}
 else if(route==='skills'){path='This PC  ›  Tech Stack';html=doc('Technology toolbox',`<h3>Languages & web</h3><p>C# · Python · JavaScript · HTML · CSS</p><h3>Frameworks & backend</h3><p>ASP.NET Core · Entity Framework Core · FastAPI · React · Node.js · Express</p><h3>Data & infrastructure</h3><p>PostgreSQL · SQLite · REST APIs · Git · Docker · Render</p><h3>AI & product</h3><p>LLM integrations · Groq · AI-assisted workflows · product prototyping · SaaS architecture</p>`);}
 else if(route==='journey'){path='This PC  ›  My Journey';items=[file('Education.txt','doc','education'),file('Experience.txt','doc','experience'),file('Hackathons.txt','award','hackathons')];}
 else if(route==='education'){path='This PC  ›  My Journey  ›  Education.txt';html=doc('Education & learning',`<h3>Code Academy</h3><p>Artificial Intelligence program — hands-on learning and project-based practice.</p><h3>SABAH Academy</h3><p>Introduction to Entrepreneurship — business models, product thinking and pitch development.</p>`);}
 else if(route==='experience'){path='This PC  ›  My Journey  ›  Experience.txt';html=doc('Experience',`<h3>Agrarian Development Volunteers</h3><p>Website Development Team Lead — contributing to web development and digital coordination.</p><h3>Software & AI projects</h3><p>Developing applications, experimenting with AI-powered workflows and collaborating on practical technology projects.</p>`);}
 else if(route==='hackathons'){path='This PC  ›  My Journey  ›  Hackathons.txt';html=doc('Hackathons & innovation',`<h3>DIGIAGE Baku 2026</h3><p>Built Split Reality with Team Quadra, a four-person team.</p><h3>Industry 4.0 Hackathon 2026</h3><p>Selected among 30 participants from 300 applicants; worked on Faktura Verify, an invoice automation project.</p><h3>NASA Space Apps</h3><p>Caspia / Urbanova — urban heat and climate trend analysis project.</p><h3>Recruitment technology</h3><p>SilentInterview — AI-supported recruitment and interview workflows.</p>`);}
 else if(route==='ai'){path='This PC  ›  AI Lab';items=[file('AI & Automation.txt','doc','ai-note'),...projects.map((p,i)=>({p,i})).filter(({p})=>['Signal Studio','Faktura Verify','SilentInterview','TomorrowProof'].includes(p.name)).map(({p,i})=>file(p.name,'folder',`project:${i}`))];}
 else if(route==='ai-note'){path='This PC  ›  AI Lab  ›  Notes.txt';html=doc('AI Lab',`<p>Experiments in LLM-powered products, intelligent automation, data-assisted decisions and practical AI integrations.</p><p>Explore the project folders to see how these ideas are applied in software.</p>`);}
 else if(route==='contact'){path='This PC  ›  Contact';items=[ext('LinkedIn','linkedin',linkedin),ext('GitHub','github',github)];}
 else if(route==='settings'){path='Settings  ›  Personalization';html=doc('Personalization',`<p>Choose a desktop background. Your choice is saved on this device.</p><div class="settings-palette"><button class="swatch" data-wall="aurora" style="background:linear-gradient(145deg,#9eb6ce,#e9e4ed,#efd7cc)">Silk & sky</button><button class="swatch" data-wall="lake" style="background:linear-gradient(150deg,#7696b4,#f1d0ad,#507b87);color:#172e41">Mountain lake</button><button class="swatch" data-wall="blue" style="background:linear-gradient(140deg,#e4f3ff,#98b6e8)">Blue sky</button><button class="swatch" data-wall="peach" style="background:linear-gradient(140deg,#fff0d9,#f3b6b5)">Peach</button></div>`);}
 else if(route==='bin'){path='Recycle Bin';html='<p class="empty">This folder is empty.</p>';}
 else if(route==='terminal'){path='Terminal';html='<div class="terminal"><p>Portfolio shell · type help to begin</p><p>Type <strong>help</strong> to see available commands.</p><div class="term-history"></div><form class="term-input"><span>visitor@desktop:~$</span><input aria-label="Terminal command" autocomplete="off" spellcheck="false"></form></div>';}
 else return view('computer');
 return {path,html:html??(items.length?folders(items):'<p class="empty">No matching files.</p>'),count:items?`${items.length} items`:'Ready'};
}
function front(w){w.style.zIndex=++z;}
function updateTask(id,active){let t=document.querySelector(`[data-task="${id}"]`);if(!t&&active){const a=apps.find(x=>x[0]===id);if(!a)return;t=document.createElement('button');t.className='task-btn temporary';t.dataset.launch=id;t.dataset.task=id;t.title=a[1];t.setAttribute('aria-label',a[1]);t.innerHTML=img(a[2]);$('#pinned').append(t)}if(t){if(!active&&t.classList.contains('temporary'))t.remove();else t.classList.toggle('running',active)}}
function show(id,route=id){$('#start').hidden=true;let w=state.get(id)?.w;if(!w){const a=apps.find(x=>x[0]===id)||['computer','File Explorer','folder'];w=document.createElement('section');w.className='window';w.dataset.app=id;w.setAttribute('aria-label',a[1]);w.innerHTML=`<div class="win-title">${img(a[2])}<span>${a[1]}</span><div class="win-controls"><button data-action="min" aria-label="Minimize">−</button><button data-action="max" aria-label="Maximize">□</button><button data-action="close" aria-label="Close">×</button></div></div><div class="toolbar"><button data-action="back" aria-label="Back">←</button><button data-action="home" aria-label="Home">⌂</button><div class="address"></div><input class="search-box" placeholder="Search" aria-label="Search files"></div><div class="win-main"><aside class="side">${['computer','projects','about','skills','journey','ai','contact'].map(s=>{const a=apps.find(x=>x[0]===s);return `<button data-route="${s}">${img(a[2])}${a[1]}</button>`}).join('')}</aside><div class="content" tabindex="-1"></div></div><div class="statusbar"></div>`;windows.append(w);state.set(id,{w,route,history:[]});w.addEventListener('pointerdown',()=>front(w));const bar=w.querySelector('.win-title');bar.addEventListener('pointerdown',e=>{if(e.target.closest('button')||w.classList.contains('max')||innerWidth<=720)return;e.preventDefault();bar.setPointerCapture(e.pointerId);let sx=e.clientX,sy=e.clientY,l=w.offsetLeft,t=w.offsetTop;bar.onpointermove=ev=>{w.style.left=Math.max(0,Math.min(screenEl.clientWidth-w.offsetWidth,l+ev.clientX-sx))+'px';w.style.top=Math.max(0,Math.min(screenEl.clientHeight-w.offsetHeight-46,t+ev.clientY-sy))+'px'};bar.onpointerup=bar.onpointercancel=()=>{bar.onpointermove=null;bar.onpointerup=null;bar.onpointercancel=null}});bar.addEventListener('dblclick',e=>{if(!e.target.closest('button'))w.classList.toggle('max')});w.querySelector('.search-box').addEventListener('input',e=>render(id,state.get(id).route,e.target.value));}
 const wasHidden=w.hidden;w.hidden=false;front(w);updateTask(id,true);if(!w.querySelector('.content').innerHTML)navigate(id,state.get(id).route||route,false);return w;
}
function render(id,route,q=''){const {w}=state.get(id), v=view(route,q);w.querySelector('.address').textContent=v.path;w.querySelector('.content').innerHTML=v.html;w.querySelector('.content').scrollTop=0;w.querySelector('.statusbar').textContent=v.count;w.querySelector('.search-box').hidden=!(['projects','archive'].includes(route)||route.startsWith('category:'));w.querySelectorAll('.side button').forEach(b=>b.classList.toggle('active',b.dataset.route===route));}
function navigate(id,route,record=true){const s=state.get(id);if(record&&route!==s.route)s.history.push(s.route);s.route=route;s.w.querySelector('.search-box').value='';render(id,route);}
document.addEventListener('click',e=>{const target=e.target.closest('button');if(!target)return;const launch=target.dataset.launch;if(target.matches('.task-search')){openFinder();return}if(launch){if(target.dataset.task&&state.get(launch)&&!state.get(launch).w.hidden){const w=state.get(launch).w;if(w.style.zIndex==z){w.hidden=true;return}front(w);return}const w=show(launch);return}const w=target.closest('.window');if(w){const id=w.dataset.app,s=state.get(id);if(target.dataset.route)navigate(id,target.dataset.route);else if(target.dataset.action==='close'){w.remove();state.delete(id);updateTask(id,false)}else if(target.dataset.action==='min')w.hidden=true;else if(target.dataset.action==='max')w.classList.toggle('max');else if(target.dataset.action==='back'){if(s.history.length)navigate(id,s.history.pop(),false)}else if(target.dataset.action==='home')navigate(id,'computer');else if(target.dataset.wall){setWallpaper(target.dataset.wall)}}});
$('#start-btn').onclick=()=>{$('#start').hidden=!$('#start').hidden};$('#sleep').onclick=()=>$('#start').hidden=true;$('#show-desktop').onclick=()=>{state.forEach(({w})=>w.hidden=true);$('#start').hidden=true};
document.addEventListener('submit',e=>{if(!e.target.matches('.term-input'))return;e.preventDefault();const input=e.target.querySelector('input'),cmd=input.value.trim().toLowerCase();input.value='';const history=e.target.previousElementSibling;if(cmd==='clear'){history.textContent='';return}const responses={surprise:'Opening a random project…',search:'Opening search…',help:'whoami · ls · projects · surprise · search · github · linkedin · clear',whoami:'Aytaj Shakarzade — Software Engineering / AI / Product Development',ls:'My Projects   About Me   Tech Stack   My Journey   AI Lab   Contact',projects:'Opening Projects Explorer…',github:'Opening GitHub…',linkedin:'Opening LinkedIn…'};const line=document.createElement('p');line.textContent=`$ ${cmd}\n${responses[cmd]||'Unknown command. Try help.'}`;line.style.whiteSpace='pre-wrap';history.append(line);if(cmd==='projects')launchRoute('projects');if(cmd==='surprise')surprise();if(cmd==='search')openFinder();if(cmd==='github')window.open(github,'_blank','noopener');if(cmd==='linkedin')window.open(linkedin,'_blank','noopener');});
function clock(){const now=new Date();$('#time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit',hour12:false}).format(now);$('#date').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}).format(now)}clock();setInterval(clock,1000);
function setWallpaper(key){const walls={aurora:'',lake:'url(assets/wallpaper.jpg) center/cover no-repeat',blue:'linear-gradient(145deg,#c6d9eb,#8ba8d0)',peach:'linear-gradient(145deg,#fff2dc,#e5b5bf)'};if(!(key in walls))key='aurora';$('.wallpaper').style.background=walls[key];screenEl.classList.toggle('dark-wall',key==='lake');try{localStorage.setItem('desktop-wallpaper',key)}catch(e){}}try{setWallpaper(localStorage.getItem('desktop-wallpaper')||'aurora')}catch(e){}


document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!finder.open){if(!$('#start').hidden){$('#start').hidden=true;return}const visible=[...state.values()].map(s=>s.w).filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex));if(visible[0])visible[0].hidden=true;}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#start, #start-btn'))$('#start').hidden=true;});

/* Desktop shortcuts share the same routes as the project explorer. */
const shortcuts = projects.map((p,i)=>({
  title:p.name, detail:p.type, icon:folderIcon(p.category),
  route:'project:'+i, slug:p.repo.split('/').pop().toLowerCase(),
  words:[p.name,p.type,p.stack,p.category,p.desc].join(' ')
}));
const entries = [...shortcuts,...apps.filter(a=>!a[3]).map(([route,title,icon])=>
  ({title,icon,route,detail:'Desktop app',words:title}))];
function launchRoute(route) {
  const id=route.startsWith('project:')?'projects':route;
  const w=show(id,route);
  if(state.get(id).route!==route || w.querySelector('.search-box').value) navigate(id,route);
  (w.querySelector('.term-input input')||w.querySelector('.content')).focus({preventScroll:true});
}
function surprise() {
  const choices=shortcuts.filter(p=>p.route!==state.get('projects')?.route);
  launchRoute(choices[Math.floor(Math.random()*choices.length)].route);
}
const finder=document.createElement('dialog');
finder.className='finder';
finder.setAttribute('aria-label','Search desktop');
finder.innerHTML=`<header><input type="search" placeholder="Find a project, technology or app…" aria-label="Search desktop" autocomplete="off"><button aria-label="Close search">×</button></header><div class="matches"></div>`;
screenEl.append(finder);
const field=finder.querySelector('input'), matches=finder.querySelector('.matches');
function filterEntries(){
  const terms=field.value.toLowerCase().trim().split(/\s+/);
  matches.innerHTML=entries.filter(x=>terms.every(t=>x.words.toLowerCase().includes(t)))
    .map(x=>`<button data-open="${x.route}">${img(x.icon)}<span>${esc(x.title)}<small>${esc(x.detail)}</small></span>↗</button>`).join('')||'<p>No matches. Try Python or AI.</p>';
  matches.scrollTop=0;
}
function openFinder(){
  $('#start').hidden=true;
  field.value=''; filterEntries();
  if(!finder.open)finder.showModal();
  field.focus();
}
field.oninput=filterEntries;
finder.onclick=e=>{
  const b=e.target.closest('button');
  if(b){finder.close();if(b.dataset.open)launchRoute(b.dataset.open)}
};
finder.onkeydown=e=>{
  if(e.key==='Enter'&&e.target===field){e.preventDefault();matches.querySelector('button')?.click()}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const list=[field,...matches.querySelectorAll('button')];
  list[(list.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+list.length)%list.length].focus();
};
$('.task-search').textContent='⌕  Search   ·   Ctrl K';
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openFinder()}
});
const deck=document.createElement('aside');
deck.className='project-deck';
deck.setAttribute('aria-label','Project shortcuts');
deck.innerHTML=`<header><strong>Project spotlight</strong><button aria-label="Search desktop" title="Search desktop">⌕</button></header>
<button class="pick" aria-live="polite"></button>
<footer><button aria-label="Previous project">←</button><small></small><button aria-label="Next project">→</button><button class="random">✧ Surprise me</button></footer>`;
screenEl.append(deck);
const picks=['signal','split-reality-online','tomorrowproof','verifyy','reytup','caspia','soilmate-project','silentinterview-project','smart-queue-api'];
const ordered=[...shortcuts].sort((a,b)=>picks.indexOf(a.slug)-picks.indexOf(b.slug));
let pos=0;
function turn(step){
  pos=(pos+step+ordered.length)%ordered.length;
  const p=ordered[pos];
  deck.querySelector('.pick').innerHTML=`${img(p.icon)}<span>${esc(p.title)}<small>${esc(p.detail)}</small></span>↗`;
  deck.querySelector('footer small').textContent=(pos+1)+' / '+ordered.length;
}
turn(0);
deck.querySelector('header button').onclick=openFinder;
deck.querySelector('.pick').onclick=()=>launchRoute(ordered[pos].route);
const [prev,next,random]=deck.querySelectorAll('footer button');
prev.onclick=()=>turn(-1);
next.onclick=()=>turn(1);
random.onclick=surprise;
const quick=document.createElement('div');
quick.className='mobile-find';
quick.innerHTML='<button>Search</button><button>✧ Surprise me</button>';
quick.firstElementChild.onclick=openFinder;
quick.lastElementChild.onclick=surprise;
$('#start').prepend(quick);
function openBookmark(){
  const key=location.hash.slice(1).toLowerCase();
  if(key==='surprise')return surprise();
  if(key==='search')return openFinder();
  const item=entries.find(x=>x.route===key||(x.slug&&'project/'+x.slug===key));
  if(item)launchRoute(item.route);
}
window.addEventListener('hashchange',openBookmark);
openBookmark();
