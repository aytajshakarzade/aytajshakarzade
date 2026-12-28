'use strict';
const $=s=>document.querySelector(s), screenEl=$('#screen'), windows=$('#windows');
const github='https://github.com/aytajshakarzade', linkedin='https://www.linkedin.com/in/aytaj-shakarzade-a29b98353/';
const apps=[['computer','This PC','pc'],['projects','My Projects','folder'],['about','About Me','doc'],['skills','Tech Stack','code'],['journey','My Journey','folder-work'],['linkedin','LinkedIn','linkedin',linkedin],['github','GitHub','github',github],['ai','AI Lab','folder-ai'],['contact','Contact','mail'],['terminal','Terminal','terminal'],['settings','Settings','settings'],['bin','Recycle Bin','bin'],['web','Browser','web'],['notes','Notepad','doc'],['closet','Kitten','kitten'],['games','Games','pad'],['paint','Paint','paint'],['focus','Focus','focus']];
const projects=window.AYTAJ_PROJECTS;const archive=['Pronia-Task','Bilet-1','Exam_2','Pustok','WebApplication12','CSS-Card-Task','Task_6','LiquorShop','Exam1Pronia','Details-Page-Task','WebApplication11','Home-Simulation-4','Task_9','Task_12','SoilMate-Rover','Home-Simulation-3','WebApplication14','Task_3','Admin-Task','EF-Core','Final-Exam','Good-Gardener-Great-Gardener','Home-Simulation-1','Empty-MVC-App','Todolist-app','WebApplication8','Personal-Portfolio-MVC-App','Home-Sumilation-2','Sim4','Code-Task3-Main-','Medicine','SilentIntervieww','Zenith-offical-site','Inventory-Task','Game-Character-System','Banking-Task','reytupp','DentoSite','Code-Task3-Practice-','ABB','Manager-Console-App','Code-Task2-Main-','REM-Recreation','Mini-Library-System','Code-Task1-Practice-','CodeAlpha_Tasks','DARX','polo360','Property','Code-Task1-Main-','Silent_Interview','holbertonschool-ai4devs','obalifehub','Property-with-search','Fitness','Makeup-brand'];
const specialIcons={...{"focus":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"8\" y=\"9\" width=\"48\" height=\"48\" rx=\"15\" fill=\"#6bc3b0\"/><circle cx=\"32\" cy=\"33\" r=\"18\" fill=\"#edfffa\"/><path d=\"M32 20v14l9 5\" stroke=\"#3a6273\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/></svg>","paint":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><path fill=\"#ffcd84\" stroke=\"#d28b59\" stroke-width=\"2\" d=\"M37 6C2 0-7 54 27 58Q40 59 37 49Q32 37 49 38C67 40 62 9 37 6Z\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"#f3869a\"/><circle cx=\"34\" cy=\"16\" r=\"6\" fill=\"#fff5db\"/><circle cx=\"48\" cy=\"26\" r=\"6\" fill=\"#887ade\"/><circle cx=\"18\" cy=\"41\" r=\"6\" fill=\"#5bbfa7\"/></svg>"},pad:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M11 18Q16 11 29 16H35Q48 11 53 18L61 43Q63 59 49 51L41 43H23L15 51Q1 59 3 43Z" fill="#9984e3" stroke="#554692" stroke-width="2"/><path stroke="white" stroke-width="5" stroke-linecap="round" d="M14 29h12m-6-6v12"/><circle cx="41" cy="32" r="4" fill="#ffe191"/><circle cx="49" cy="25" r="4" fill="#ffb2c1"/></svg>',web:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="#528ee0"/><path fill="none" stroke="#ecffff" stroke-width="3" d="M6 32h52M12 16q20 9 40 0M12 48q20-9 40 0M32 6C12 7 12 57 32 58C52 57 52 7 32 6Z"/></svg>',kitten:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -14 152 152"><g stroke="#493c58" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><g class="tail"><path d="M88 99Q142 113 130 71" stroke-width="17" fill="none"/><path d="M88 99Q142 113 130 71" stroke="#ffcca0" stroke-width="10" fill="none"/></g><path d="M32 69Q10 115 45 111H90Q115 110 91 65" fill="#fff5e7"/><g class="head"><path d="M16 45Q10 -8 24 6L47 21Q62 17 77 21L100 6Q114 -5 108 44Q120 90 63 88Q5 90 16 45Z" fill="#fff8ec"/><path d="M18 41Q15 -5 25 9L46 23Q41 41 18 41" fill="#ffc395" stroke="none"/><path d="M22 28L22 14L34 23M91 23L102 14L101 30" fill="#ffadb5" stroke="none"/><path d="M27 64h9m51 0h9" stroke="#ffb2ad" stroke-width="8"/><g class="eyes" fill="#493c58"><ellipse cx="42" cy="52" rx="4" ry="6"/><ellipse cx="82" cy="52" rx="4" ry="6"/></g><path d="M53 61q4 7 9 0q5 7 9 0" fill="none"/><path d="M60 57h4l-2 2Z" fill="#493c58"/><path d="M11 56L2 53m10 11L3 67m109-11 9-3m-9 11 9 3"/></g><path d="M32 110q0-21 17-13q5 3 4 13Zm37 0q0-21 17-13q5 3 4 13Z" fill="#fff8ec"/></g></svg>'};
const img=(i)=>specialIcons[i]?'<img alt="" draggable="false" src="data:image/svg+xml,'+encodeURIComponent(specialIcons[i])+'">':`<img src="assets/${i}.svg" alt="" draggable="false">`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const desktopIcon=([id,label,icon,url])=>url?`<a class="desktop-icon" href="${url}" target="_blank" rel="noopener noreferrer">${img(icon)}<span>${label}</span></a>`:`<button class="desktop-icon" data-launch="${id}" title="Open ${label}">${img(icon)}<span>${label}</span></button>`;
$('#desktop').innerHTML=apps.map(desktopIcon).join('');$('#start-apps').innerHTML=[...apps.slice(12),...apps.slice(0,11)].map(desktopIcon).join('');
$('#pinned').innerHTML=['web','games','projects','notes','closet','terminal','computer','github','linkedin'].map(id=>{const a=apps.find(x=>x[0]===id);return a[3]?`<a class="task-btn" href="${a[3]}" target="_blank" rel="noopener noreferrer" title="${a[1]}">${img(a[2])}</a>`:`<button class="task-btn" data-launch="${id}" data-task="${id}" title="${a[1]}" aria-label="${a[1]}">${img(a[2])}</button>`}).join('');
$('#keyrows').innerHTML=[['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','PrtSc','Del'],['~','1','2','3','4','5','6','7','8','9','0','-','=','Backspace'],['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']'],['Ctrl','A','S','D','F','G','H','J','K','L','Enter']].map(row=>`<div class="keyrow">${row.map(k=>`<i class="key">${k}</i>`).join('')}</div>`).join('');
let z=20;const state=new Map();
function file(label,icon,route,sub=''){return `<button class="file" data-route="${esc(route)}">${img(icon)}<span>${esc(label)}</span>${sub?`<small>${esc(sub)}</small>`:''}</button>`}
function ext(label,icon,url){return `<a class="file" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${img(icon)}<span>${esc(label)}</span></a>`}
function doc(title,html){return `<article class="doc"><h2>${title}</h2>${html}</article>`}
function folders(items){return `<div class="folder-view">${items.join('')}</div>`}
const categories=['AI & Automation','Climate & AgriTech','Data & Software','Games'];const folderIcon=c=>c==='Games'?'folder':c===categories[0]?'folder-ai':c===categories[1]?'folder-climate':'folder-work';const featured=()=>projects.map((p,i)=>file(p.name,folderIcon(p.category),`project:${i}`));
function view(route,q=''){
 const query=q.toLowerCase().trim();let items, path, html;
 if(['web','notes','closet','games','paint','focus'].includes(route)){path=apps.find(a=>a[0]===route)[1];html=pcView(route)}
 else if(route==='computer'){path='This PC';items=apps.filter(a=>a[0]!=='computer').map(a=>a[3]?ext(a[1],a[2],a[3]):file(a[1],a[2],a[0]));}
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
function render(id,route,q=''){const {w}=state.get(id), v=view(route,q);w.querySelector('.address').textContent=v.path;w.querySelector('.content').innerHTML=v.html;w.querySelector('.content').scrollTop=0;if(route==='web')showPage(w.querySelector('.miniweb'),'home');if(route==='paint')initPaint(w);if(route==='focus')initFocus(w);w.querySelector('.statusbar').textContent=v.count;w.querySelector('.search-box').hidden=!(['projects','archive'].includes(route)||route.startsWith('category:'));w.querySelectorAll('.side button').forEach(b=>b.classList.toggle('active',b.dataset.route===route));}
function navigate(id,route,record=true){const s=state.get(id);if(record&&route!==s.route)s.history.push(s.route);s.route=route;s.w.querySelector('.search-box').value='';render(id,route);}
document.addEventListener('click',e=>{const target=e.target.closest('button');if(!target)return;const launch=target.dataset.launch;if(target.matches('.task-search')){openFinder();return}if(launch){if(target.dataset.task&&state.get(launch)&&!state.get(launch).w.hidden){const w=state.get(launch).w;if(w.style.zIndex==z){w.hidden=true;return}front(w);return}const w=show(launch);return}const w=target.closest('.window');if(w){const id=w.dataset.app,s=state.get(id);if(target.dataset.route)navigate(id,target.dataset.route);else if(target.dataset.action==='close'){w.remove();state.delete(id);updateTask(id,false)}else if(target.dataset.action==='min')w.hidden=true;else if(target.dataset.action==='max')w.classList.toggle('max');else if(target.dataset.action==='back'){if(s.history.length)navigate(id,s.history.pop(),false)}else if(target.dataset.action==='home')navigate(id,'computer');else if(target.dataset.wall){setWallpaper(target.dataset.wall)}}});
$('#start-btn').onclick=()=>{$('#start').hidden=!$('#start').hidden};$('#sleep').onclick=()=>$('#start').hidden=true;$('#show-desktop').onclick=()=>{state.forEach(({w})=>w.hidden=true);$('#start').hidden=true};
document.addEventListener('submit',e=>{if(!e.target.matches('.term-input'))return;e.preventDefault();const input=e.target.querySelector('input'),cmd=input.value.trim().toLowerCase();input.value='';const history=e.target.previousElementSibling;if(cmd==='clear'){history.textContent='';return}const responses={surprise:'Opening Purr & Pair…',search:'Opening search…',help:'whoami · ls · projects · surprise · search · github · linkedin · clear',whoami:'Aytaj Shakarzade — Software Engineering / AI / Product Development',ls:'My Projects   About Me   Tech Stack   My Journey   AI Lab   Contact',projects:'Opening Projects Explorer…',github:'Opening GitHub…',linkedin:'Opening LinkedIn…'};const line=document.createElement('p');line.textContent=`$ ${cmd}\n${responses[cmd]||'Unknown command. Try help.'}`;line.style.whiteSpace='pre-wrap';history.append(line);if(cmd==='projects')launchRoute('projects');if(cmd==='surprise')surprise();if(cmd==='search')openFinder();if(cmd==='github')window.open(github,'_blank','noopener');if(cmd==='linkedin')window.open(linkedin,'_blank','noopener');});
function clock(){const now=new Date();$('#time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit',hour12:false}).format(now);$('#date').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}).format(now)}clock();setInterval(clock,1000);
function setWallpaper(key){const walls={aurora:'',lake:'url(assets/wallpaper.jpg) center/cover no-repeat',blue:'linear-gradient(145deg,#c6d9eb,#8ba8d0)',peach:'radial-gradient(ellipse at 76% 22%,#fff2e8a6,transparent 48%),linear-gradient(143deg,#fff0d6 4%,#f8cdd2 56%,#c9c3ef)'};if(!(key in walls))key='aurora';$('.wallpaper').style.background=walls[key];screenEl.classList.toggle('dark-wall',key==='lake');try{localStorage.setItem('desktop-wallpaper',key)}catch(e){}}try{setWallpaper(localStorage.getItem('desktop-wallpaper')||'peach')}catch(e){}


document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!finder.open&&!$('#pair-game')&&!document.fullscreenElement){if(!$('#start').hidden){$('#start').hidden=true;return}const visible=[...state.values()].map(s=>s.w).filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex));if(visible[0])visible[0].hidden=true;}});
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
  if (document.querySelector('#pair-game')) return;
  $('#start').hidden=true;
  const game=document.createElement('dialog');
  game.id='pair-game';
  game.setAttribute('aria-label','Purr & Pair');
  game.innerHTML=`
    <style>
      #pair-game{width:min(94vw,455px);padding:clamp(12px,4vw,24px);max-height:94dvh;overflow:auto;background:linear-gradient(155deg,#fff9ef,#f5efff 55%,#e7f3ff);color:#39324e;border:2px solid white;box-shadow:0 24px 90px #24234455;border-radius:26px;text-align:center;font:14px/1.4 system-ui,sans-serif}
      #pair-game::backdrop{background:#2a254755;backdrop-filter:blur(5px)}
      #pair-game header,#pair-game footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
      #pair-game h2{font-size:22px;margin:0;letter-spacing:-.6px}
      #pair-game svg{width:68px;overflow:visible}
      #pair-game button{border:0;border-radius:13px;min-height:38px;padding:7px 11px;background:#ffffffba;font-weight:600;color:#544976}
      #pair-game button:hover{background:#fff}
      #pair-game [aria-label="Close game"]{font-size:20px}
      #pair-game .tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin:14px 1px}
      #pair-game .tiles button{aspect-ratio: .86;padding:0;font-size:26px;background:linear-gradient(135deg,#a197e8,#736cc6);color:#fff;border:2px solid #fff9;box-shadow:0 4px 0 #6159a7;position:relative}
      #pair-game .tiles button:hover{filter:brightness(1.09)}
      #pair-game .tiles button.up{background:white;box-shadow:0 4px 0 #dbd3e8}
      #pair-game .tiles button.hit{background:#d6f6e8;box-shadow:0 4px 0 #8ccbbb;opacity:1}
      #pair-game .hit:after{content:"✓";position:absolute;right:5px;top:1px;font-size:14px;color:#207857}
      #pair-game .tiles img{display:block;width:68%;margin:auto}
      #pair-game .stats{font-size:12px;font-weight:600}
      #pair-game .prize{margin:15px 0;padding:20px 8px;background:#ffffffc9;border-radius:18px}
      #pair-game .prize img{width:68px}
      #pair-game .prize button{background:#524892;color:white;padding:12px 18px}
      #pair-game .prize h3{margin:5px 0 15px;font-size:20px}
      #pair-game .tail{transform-origin:88px 98px}
      @media(max-height:490px){#pair-game .tiles{max-width:250px;margin:10px auto}#pair-game svg{width:42px}#pair-game p{margin:5px 0}}
      @media(prefers-reduced-motion:no-preference){
        #pair-game .tail{animation:pawWave 1.3s ease-in-out infinite alternate}
        #pair-game .up,#pair-game .prize{animation:flipPair .22s ease-out}
        #pair-game .hit{animation:popPair .35s ease-out}
        @keyframes pawWave{to{transform:rotate(-24deg)}}
        @keyframes flipPair{from{transform:rotateY(85deg)}}
        @keyframes popPair{50%{transform:translateY(-6px) rotate(4deg)}}
      }
    </style>
    <header><svg viewBox="0 0 145 116" aria-hidden="true"><g stroke="#493c58" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
<g class="tail"><path d="M88 99Q142 113 130 71" stroke-width="17" fill="none"/><path d="M88 99Q142 113 130 71" stroke="#ffcca0" stroke-width="10" fill="none"/></g>
<path d="M32 69Q10 115 45 111H90Q115 110 91 65" fill="#fff5e7"/>
<g class="head"><path d="M16 45Q10 -8 24 6L47 21Q62 17 77 21L100 6Q114 -5 108 44Q120 90 63 88Q5 90 16 45Z" fill="#fff8ec"/>
<path d="M18 41Q15 -5 25 9L46 23Q41 41 18 41" fill="#ffc395" stroke="none"/>
<path d="M22 28L22 14L34 23M91 23L102 14L101 30" fill="#ffadb5" stroke="none"/>
<path d="M27 64h9m51 0h9" stroke="#ffb2ad" stroke-width="8"/>
<g class="eyes" fill="#493c58"><ellipse cx="42" cy="52" rx="4" ry="6"/><ellipse cx="82" cy="52" rx="4" ry="6"/></g>
<path d="M53 61q4 7 9 0q5 7 9 0" fill="none"/><path d="M60 57h4l-2 2Z" fill="#493c58"/>
<path d="M11 56L2 53m10 11L3 67m109-11 9-3m-9 11 9 3"/></g>
<path d="M32 110q0-21 17-13q5 3 4 13Zm37 0q0-21 17-13q5 3 4 13Z" fill="#fff8ec"/></g></svg><h2>Purr &amp; Pair</h2><button aria-label="Close game">×</button></header>
    <p aria-live="polite" class="hint"></p>
    <div class="tiles"></div>
    <div class="prize" hidden></div>
    <footer><span class="stats"></span><button class="again">Shuffle</button></footer>`;
  document.body.append(game);
  const find=s=>game.querySelector(s);
  const board=find('.tiles'), hint=find('.hint'), prize=find('.prize');
  const faces=[['folder','Folder'],['terminal','Terminal'],['mail','Mail'],['pc','Computer'],['settings','Gear'],['folder-climate','Green folder']];
  let goal=[4,6,8].includes(Number(readLocal('pair-level')))?Number(readLocal('pair-level')):4;
  faces.push(['kitten','Kitten'],['paint','Palette']);
  const modes=document.createElement('div');modes.className='pair-modes';
  modes.innerHTML='<button>4 pairs</button><button>6 pairs</button><button>8 pairs</button>';
  hint.before(modes);
  [...modes.children].forEach((b,i)=>b.onclick=()=>{goal=[4,6,8][i];writeLocal('pair-level',goal);startRound()});
  let first, locked, pairs, turns, timer;
  const update=()=>find('.stats').textContent=pairs+' / '+goal+' pairs · '+turns+' moves';
  const finish=()=>{
    let best=turns;
    try {
      best=Math.min(turns,Number(localStorage.getItem('pair-best-'+goal))||turns);
      localStorage.setItem('pair-best-'+goal,String(best));
    } catch {}
    hint.textContent='Purrfect! '+turns+' moves · Best on this device: '+best;
    modes.hidden=true;board.hidden=true;
    board.style.display='none';
    prize.hidden=false;
    award(prize);

    prize.querySelector('button').focus();
    find('.again').textContent='Play again';

  };
  function cover(card,i){
    card.className='';
    card.textContent='✧';
    card.setAttribute('aria-label','Card '+(i+1));
  }
  function startRound(){
    clearTimeout(timer);
    first=null;locked=false;pairs=turns=0;


    modes.hidden=false;[...modes.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(goal===[4,6,8][i])));
    hint.textContent='Match '+goal+' pairs · '+looks[1+wins%5][0]+' sticker'+(readLocal('pair-best-'+goal)?' · Best: '+readLocal('pair-best-'+goal):'');
    board.hidden=false;board.style.display='grid';board.replaceChildren();
    prize.hidden=true;find('.again').textContent='Shuffle';
    update();
    const cards=Array.from({length:goal*2},(_,i)=>i%goal);
    for(let i=cards.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [cards[i],cards[j]]=[cards[j],cards[i]];
    }
    cards.forEach((face,i)=>{
      const card=document.createElement('button');
      cover(card,i);
      board.append(card);
      card.onclick=()=>{
        if(locked||card.disabled||card===first?.card)return;
        card.className='up';card.innerHTML=img(faces[face][0]);
        card.setAttribute('aria-label',faces[face][1]+' · '+(i+1));
        if(!first){first={card,face,i};return}
        const other=first;first=null;turns++;
        if(face===other.face){
          pairs++;
          for(const tile of [card,other.card]){tile.className='hit';tile.disabled=true}
          hint.textContent=goal===pairs?'Prize unlocked!':(goal-pairs)+' more to go!';
          if(pairs===goal){locked=true;timer=setTimeout(finish,540)}
        }else{
          locked=true;hint.textContent='Remember those two. Try another pair!';
          timer=setTimeout(()=>{cover(card,i);cover(other.card,other.i);locked=false},850);
        }
        update();
      };
    });
  }
  find('header button').onclick=()=>game.close();
  find('.again').onclick=startRound;

  game.onclose=()=>{clearTimeout(timer);game.remove()};
  startRound();game.showModal();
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
  if(!$('#pair-game')&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openFinder()}
});
const quick=document.createElement('div');
quick.className='mobile-find';
quick.innerHTML='<button>Search</button><button>Games</button>';
quick.firstElementChild.onclick=openFinder;
quick.lastElementChild.onclick=()=>launchRoute("games");
$('#start').prepend(quick);
function openBookmark(){
  const key=location.hash.slice(1).toLowerCase();
  if(key==='youtube'){launchRoute('web');showPage(state.get('web').w.querySelector('.miniweb'),'videos:');return}
  if(key==='surprise')return launchRoute('games');
  if(key==='search')return openFinder();
  const item=entries.find(x=>x.route===key||(x.slug&&'project/'+x.slug===key));
  if(item)launchRoute(item.route);
}
window.addEventListener('hashchange',openBookmark);
'use strict';
// Pet state stays on this device. Each win unlocks a wearable PNG sticker.
const catBody=`<g stroke="#493c58" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
<g class="tail"><path d="M88 99Q142 113 130 71" stroke-width="17" fill="none"/><path d="M88 99Q142 113 130 71" stroke="#ffcca0" stroke-width="10" fill="none"/></g>
<path d="M32 69Q10 115 45 111H90Q115 110 91 65" fill="#fff5e7"/>
<g class="head"><path d="M16 45Q10 -8 24 6L47 21Q62 17 77 21L100 6Q114 -5 108 44Q120 90 63 88Q5 90 16 45Z" fill="#fff8ec"/>
<path d="M18 41Q15 -5 25 9L46 23Q41 41 18 41" fill="#ffc395" stroke="none"/>
<path d="M22 28L22 14L34 23M91 23L102 14L101 30" fill="#ffadb5" stroke="none"/>
<path d="M27 64h9m51 0h9" stroke="#ffb2ad" stroke-width="8"/>
<g class="eyes" fill="#493c58"><ellipse cx="42" cy="52" rx="4" ry="6"/><ellipse cx="82" cy="52" rx="4" ry="6"/></g>
<path d="M53 61q4 7 9 0q5 7 9 0" fill="none"/><path d="M60 57h4l-2 2Z" fill="#493c58"/>
<path d="M11 56L2 53m10 11L3 67m109-11 9-3m-9 11 9 3"/></g>
<path d="M32 110q0-21 17-13q5 3 4 13Zm37 0q0-21 17-13q5 3 4 13Z" fill="#fff8ec"/></g>`;
const looks=[
 ['Classic',''],
 ['Cherry bow','<path d="M37 19Q10 -7 15 23T37 27Q65 46 59 18T37 19" fill="#ff8fa8"/><circle cx="37" cy="23" r="7" fill="#ffdbca"/>'],
 ['Honey crown','<path d="M42 20L35 -6L51 4L62 -15L74 4L91 -6L82 20Z" fill="#ffcf54"/><circle cx="62" cy="10" r="4" fill="#ff779d"/>'],
 ['Mint headphones','<path d="M9 52Q2 -41 93 2Q115 9 115 52" fill="none" stroke-width="8"/><rect x="1" y="36" width="19" height="35" rx="9" fill="#8ce0cd"/><rect x="104" y="36" width="19" height="35" rx="9" fill="#8ce0cd"/>'],
 ['Berry beret','<path d="M37 17Q-3 8 35 -8Q67 -18 89 9L87 18Z" fill="#ce81e7"/><path d="M51 -9L48 -16"/>'],
 ['Star shades','<path d="M17 42H107M21 42Q23 80 59 56V42ZM65 42V56Q101 78 103 42Z" fill="#595084"/><path d="M32 51h9m-4-4v9m41-5h9m-4-4v9" stroke="#ffe6a2"/>']
];
function readLocal(k){try{return localStorage.getItem(k)||''}catch{return ''}}
function writeLocal(k,v){try{localStorage.setItem(k,String(v));return true}catch{return false}}
let wins=Math.max(0,parseInt(readLocal('purr-wins'))||0), outfit=Math.min(wins,looks.length-1,Math.max(0,parseInt(readLocal('purr-look'))||0));
function kitten(i=outfit){
  return '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="-11 -30 165 165" aria-hidden="true">'+catBody.replace('</g>\n<path d="M32 110',looks[i][1]+'</g>\n<path d="M32 110')+'</svg>';
}
function saveKitten(i,btn){
  const image=new Image();
  image.onload=()=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
    canvas.getContext('2d').drawImage(image,0,0);
    const a=document.createElement('a');a.href=canvas.toDataURL('image/png');
    a.download='Purr-'+looks[i][0].replaceAll(' ','-')+'.png';a.click();
    btn.textContent='Download again';
  };
  image.onerror=()=>btn.textContent='Try again';
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(kitten(i));
}
let pet,petTimer,reactTimer,mood=-1;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function dress(i){
  if(!looks[i]||i>wins)return;
  outfit=i;writeLocal('purr-look',i);
  pet.querySelector('span').innerHTML=kitten();
  for(const [id,s] of state)if(['closet','games'].includes(s.route))render(id,s.route);
}
function walk(){
  clearTimeout(petTimer);
  if(!pet||pet.hidden||quiet.matches||document.hidden)return;
  const room=Math.max(0,screenEl.clientWidth-pet.offsetWidth-10);
  const start=Math.min(room*.55,screenEl.clientWidth>720?214:12);
  const x=start+Math.random()*(room-start);
  const duration=Math.max(1.4,Math.abs(x-pet.offsetLeft)/85);
  pet.style.transitionDuration=duration+'s';
  pet.style.left=x+'px';
  pet.classList.add('moving');
  petTimer=setTimeout(()=>{pet.classList.remove('moving');petTimer=setTimeout(walk,2800)},duration*1000);
}
function react(){
  clearTimeout(reactTimer);clearTimeout(petTimer);
  pet.style.left=pet.offsetLeft+'px';pet.style.transitionDuration='0s';
  mood=(mood+1)%5;
  const moods=['♡  ♡  ♡','Mrrrp!','Z z z','✦  ✧  ✦','Meow!'];
  pet.className='mood'+mood;
  pet.querySelector('b').textContent=moods[mood];
  reactTimer=setTimeout(()=>{pet.className='';pet.querySelector('b').textContent='';walk()},1800);
}
function setupPet(){
  pet=document.createElement('button');pet.id='purr';
  pet.setAttribute('aria-label','Pet the kitten');pet.title='Pet me! Double-click for my wardrobe';
  pet.innerHTML='<span>'+kitten()+'</span><b></b>';
  screenEl.append(pet);pet.onclick=react;pet.ondblclick=()=>launchRoute('closet');
  pet.hidden=readLocal('purr-hidden')==='yes';
  petTimer=setTimeout(walk,1800);
  document.addEventListener('visibilitychange',walk);
  window.addEventListener('resize',()=>{pet.style.transitionDuration='0s';pet.style.left='56%';walk()});
  quiet.addEventListener('change',()=>{pet.style.transitionDuration='0s';pet.classList.remove('moving');walk()});
}
function wardrobe(){
  return doc('Kitten wardrobe',`<p>Win a round of Purr &amp; Pair to collect a new look. Wear it here or save your kitten as a transparent PNG.</p>
    <div class="tools"><button data-playcat>Play Purr &amp; Pair</button><button data-hidecat>${pet.hidden?'Show kitten':'Hide kitten'}</button></div>
    <div class="looks">${looks.map(([label],i)=>`<div>${kitten(i)}<strong>${label}</strong>${i<=wins?`<button data-dress="${i}">${i===outfit?'Wearing ✓':'Wear'}</button><button data-savecat="${i}">Save PNG</button>`:`<small>Unlock at win ${i}</small>`}</div>`).join('')}</div>`);
}
function award(prize){
  wins++;writeLocal('purr-wins',wins);
  const i=1+(wins-1)%(looks.length-1);
  dress(i);
  prize.innerHTML=kitten(i)+'<h3>'+(wins<looks.length?'Unlocked! ':'Equipped! ')+looks[i][0]+'</h3><p>Now on your desktop kitten · '+Math.min(wins,looks.length-1)+' / 5 looks</p><div class="tools"><button data-savecat="'+i+'">Save sticker PNG</button><button class="wear">See kitten</button></div>';
  prize.querySelector('.wear').onclick=()=>{prize.closest('dialog').close();pet.hidden=false;writeLocal('purr-hidden','no');$('#show-desktop').click();react()};
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-savecat'))saveKitten(Number(b.dataset.savecat),b);
  if(b.hasAttribute('data-dress')){dress(Number(b.dataset.dress));react()}
  if(b.hasAttribute('data-playcat'))surprise();
  if(b.hasAttribute('data-hidecat')){pet.hidden=!pet.hidden;writeLocal('purr-hidden',pet.hidden?'yes':'no');dress(outfit);walk()}
});


let scratch=readLocal('purr-note');
function gardenGame(){
  if($('#pair-game'))return;
  const d=document.createElement('dialog');d.id='pair-game';d.className='trail moon-play';
  d.setAttribute('aria-label','Moon Garden');
  d.innerHTML='<header><strong>☾ Moon Garden</strong><button aria-label="Close game">×</button></header><p>Grow nine flowers. Each tap flips its tile and the neighbours above, below, left and right.</p><div class="round-info" aria-live="polite"></div><div class="garden"></div><div class="prize" hidden></div><footer><button>Undo</button><button>Hint</button><button>Restart</button></footer>';
  document.body.append(d);
  const board=d.querySelector('.garden'),prize=d.querySelector('.prize'),info=d.querySelector('.round-info');
  const [undo,hint,reset]=d.querySelectorAll('footer button');
  const masks=Array.from({length:9},(_,i)=>[i,i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].reduce((m,k)=>k<0||k>8?m:m|1<<k,0));
  const levels=[17,69,266,281,325,186,371,438,493];
  let stage=Math.max(0,Number(readLocal('moon-stage'))||0),solution,lights,moves=[],won;
  const cells=masks.map((_,i)=>{
    const b=document.createElement('button');b.onclick=()=>tap(i);
    b.onpointerenter=b.onfocus=()=>cells.forEach((t,k)=>t.classList.toggle('preview',!!(masks[i]&(1<<k))));
    b.onpointerleave=b.onblur=()=>cells.forEach(t=>t.classList.remove('preview'));board.append(b);return b;
  });
  function draw(){
    cells.forEach((b,i)=>{
      const on=!!(lights&(1<<i));
      b.classList.remove('clue');b.classList.toggle('lit',on);b.textContent=on?'✿':'☾';
      b.setAttribute('aria-label',(on?'Flower':'Moon')+' '+(i+1));
    });
    info.textContent='Garden '+(stage%levels.length+1)+' / 9   ·   '+moves.length+' moves   ·   '+lights.toString(2).replaceAll('0','').length+' / 9 in bloom';
    undo.disabled=!moves.length;
  }
  function flip(i){lights^=masks[i];solution^=1<<i;draw()}
  function tap(i){
    if(won)return;moves.push(i);flip(i);
    if(lights!==511)return;
    won=true;stage++;writeLocal('moon-stage',stage);board.hidden=true;undo.hidden=hint.hidden=true;
    prize.hidden=false;info.textContent='All nine flowers bloomed in '+moves.length+' moves!';
    award(prize);reset.textContent='Next garden';reset.focus();
  }
  function start(){
    won=false;lights=511;moves=[];solution=levels[stage%levels.length];
    masks.forEach((m,i)=>{if(solution&(1<<i))lights^=m});
    prize.hidden=true;board.hidden=undo.hidden=hint.hidden=false;reset.textContent='Restart';draw();
  }
  undo.onclick=()=>{if(moves.length&&!won)flip(moves.pop())};
  hint.onclick=()=>{if(!won){const n=masks.findIndex((_,i)=>solution&(1<<i));cells[n].classList.add('clue');info.textContent='Try tile '+(n+1)+' · Look for the gold ring.'}};
  reset.onclick=start;d.querySelector('header button').onclick=()=>d.close();
  d.onclose=()=>d.remove();start();d.showModal();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-garden]'))gardenGame()});
function gamesView(){
  return `<div class="arcade"><header><h2>Games</h2><button data-route="closet">Wardrobe · ${Math.min(5,wins)} / 5 →</button></header>
    <div class="game-grid">
    <button data-playcat><span class="pair-art">${kitten()}</span><strong>Purr &amp; Pair</strong><span>Remember the cards and find every pair. Pick your own difficulty.</span><b>Play memory</b></button>
    <button data-garden><span class="moon-art">☾<i>✦</i><em>✿</em></span><strong>Moon Garden</strong><span>Bring nine little gardens to life. Preview every move and ask for hints.</span><b>Garden ${1+(Number(readLocal('moon-stage'))||0)%9} of 9</b></button></div>
    <p>Win either game to dress your kitten and collect a sticker.</p></div>`;
}
const paintUI=`<div class="studio"><div class="tools"><input aria-label="Brush colour" type="color" value="#6755aa"><input aria-label="Brush size" type="range" min="2" max="48" value="9"><button>Undo</button><button>Eraser</button><button>Clear</button><button>Save PNG</button></div><canvas aria-label="Sketch pad" width="960" height="600"></canvas><small>Draw with a mouse or finger. Save before closing.</small></div>`;
function initPaint(w){
  const c=w.querySelector('.studio canvas'),ctx=c.getContext('2d'),history=[];
  const [colour,size]=w.querySelectorAll('.studio input'),[undo,eraser,clear,save]=w.querySelectorAll('.studio button');
  function blank(){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height)}
  function remember(){history.push(ctx.getImageData(0,0,c.width,c.height));if(history.length>10)history.shift()}
  let wiping=false,pointer=null,prev;
  blank();
  undo.onclick=()=>{if(history.length)ctx.putImageData(history.pop(),0,0)};
  eraser.onclick=()=>{wiping=!wiping;eraser.textContent=wiping?'Brush':'Eraser'};
  clear.onclick=()=>{remember();blank()};
  save.onclick=()=>{const a=document.createElement('a');a.download='Sketch.png';a.href=c.toDataURL();a.click()};
  function draw(e){
    if(pointer!==e.pointerId)return;
    const r=c.getBoundingClientRect(),p=[(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*600/r.height];
    ctx.lineCap='round';ctx.lineWidth=Number(size.value);ctx.strokeStyle=wiping?'white':colour.value;
    ctx.beginPath();ctx.moveTo(...(prev||[p[0]-.01,p[1]]));ctx.lineTo(...p);ctx.stroke();prev=p;
  }
  c.onpointerdown=e=>{if(pointer!==null)return;remember();c.setPointerCapture(e.pointerId);pointer=e.pointerId;prev=null;draw(e)};
  c.onpointermove=draw;c.onlostpointercapture=()=>pointer=null;
}
const focusUI=`<div class="plan"><h2>Focus</h2><div class="timer"><output>25:00</output><div class="tools"><button>Start</button><button>Reset</button><button>5 min break</button></div></div>
  <form class="task-add"><input placeholder="What’s next?" required maxlength="150" aria-label="New task"><button>Add</button></form><div class="todo-list"></div><small>Tasks stay in this browser.</small></div>`;
function initFocus(w){
  const plan=w.querySelector('.plan'),out=plan.querySelector('output'),list=plan.querySelector('.todo-list');
  let tasks=[];try{tasks=JSON.parse(readLocal('desk-tasks')||'[]')}catch{}
  function sync(){
    writeLocal('desk-tasks',JSON.stringify(tasks));list.replaceChildren();
    tasks.forEach((task,i)=>{
      const row=document.createElement('div'),label=document.createElement('label'),box=document.createElement('input'),remove=document.createElement('button');
      box.type='checkbox';box.checked=task.done;box.onchange=()=>{task.done=box.checked;sync()};
      label.append(box,document.createTextNode(task.name));remove.textContent='×';remove.setAttribute('aria-label','Remove '+task.name);
      remove.onclick=()=>{tasks.splice(i,1);sync()};row.append(label,remove);list.append(row);
    });
  }
  sync();
  const form=plan.querySelector('form');
  form.onsubmit=e=>{e.preventDefault();const name=form.querySelector('input').value.trim();if(name){tasks.push({name,done:false});sync();form.reset()}};
  const [start,reset,rest]=plan.querySelectorAll('.timer button');
  let duration=1500,left=duration,end=0;
  function tick(){
    if(!plan.isConnected){clearInterval(interval);return}
    if(end)left=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(!left){end=0;start.textContent='Restart';out.textContent='Done!';return}
    out.textContent=[Math.floor(left/60),left%60].map(x=>String(x).padStart(2,'0')).join(':');
  }
  const interval=setInterval(tick,500);
  start.onclick=()=>{tick();if(!left)left=duration;end=end?0:Date.now()+left*1000;start.textContent=end?'Pause':'Start';tick()};
  reset.onclick=()=>{end=0;left=duration;start.textContent='Start';tick()};
  rest.onclick=()=>{duration=duration===1500?300:1500;rest.textContent=duration===300?'25 min focus':'5 min break';reset.click()};
}

function pcView(route){
  if(route==='focus')return focusUI;
  if(route==='paint')return paintUI;
  if(route==='games')return gamesView();
  if(route==='closet')return wardrobe();
  if(route==='notes')return doc('Notepad','<textarea class="scratch" aria-label="Notepad" placeholder="Write a note…" maxlength="100000">'+esc(scratch)+'</textarea><div class="tools"><small>Local to this browser</small><button data-export>Save .txt</button></div>');
  return `<section class="miniweb">
    <form class="webbar">
      <button type="button" data-nav="back" aria-label="Previous page" disabled>←</button>
      <button type="button" data-nav="next" aria-label="Next page" disabled>→</button>
      <button type="button" data-nav="home" aria-label="Browser home">⌂</button>
      <input type="search" placeholder="Search Google or enter a URL" aria-label="Search or enter URL" autocomplete="off" required>
      <button>Go</button>
    </form>
    <div class="webpage"></div>
  </section>`;
}
let googleReady, searchSerial=0;
function loadSearch(){
  if(window.google?.search?.cse?.element)return Promise.resolve(window.google.search.cse.element);
  if(!googleReady)googleReady=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const timer=setTimeout(()=>{googleReady=null;reject(new Error('Search timeout'))},15000);
    window.__gcse={parsetags:'explicit',callback:()=>{clearTimeout(timer);resolve(window.google.search.cse.element)}};
    script.async=true;script.src='https://cse.google.com/cse.js?cx=87c5ff77e4a17451d';
    script.onerror=()=>{clearTimeout(timer);googleReady=null;reject(new Error('Search unavailable'))};
    document.head.append(script);
  });
  return googleReady;
}
// Only individual videos and playlists use the official YouTube player.
function youtubeRoute(raw){
  const q=String(raw||"").trim();
  if(/^youtube(?:\s|$)/i.test(q))return 'videos:'+q.slice(7).trim();
  let u;
  try{u=new URL(/^https?:/i.test(q)?q:'https://'+q)}catch{return ''}
  if(!/(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be)$/i.test(u.hostname))return '';
  const parts=u.pathname.split('/').filter(Boolean);
  const id=u.hostname.endsWith('youtu.be')?parts[0]:['embed','shorts','live','v'].includes(parts[0])?parts[1]:u.searchParams.get('v');
  if(/^[\w-]{11}$/.test(id||''))return 'watch:'+id;
  const list=u.searchParams.get('list');
  if(/^[\w-]{10,90}$/.test(list||''))return 'list:'+list;
  return 'videos:'+(u.searchParams.get('search_query')||parts.find(x=>x.startsWith('@'))||'');
}
let ytReady;
function loadYouTube(){
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(!ytReady)ytReady=new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    const fail=()=>{ytReady=null;tag.remove();reject(new Error('Player API unavailable'))};
    const timeout=setTimeout(fail,12000);
    window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);resolve(window.YT)};
    tag.onerror=()=>{clearTimeout(timeout);fail()};
    tag.src='https://www.youtube.com/iframe_api';document.head.append(tag);
  });
  return ytReady;
}
function embedVideo(body,route,term){
  const single=route.startsWith('watch:');
  if(!/^[\w-]{10,90}$/.test(term))return;
  const bar=document.createElement('div');bar.className='video-status';
  bar.innerHTML='<span role="status">Loading player…</span><button type="button" class="retry-video">Reload</button><button data-page="videos:">Browse</button>';
  const status=bar.firstElementChild,retry=bar.querySelector('.retry-video');
  body.append(bar);
  let frame,player,timer,epoch=0,last=0,active=false,started=false;
  function clear(){
    epoch++;clearTimeout(timer);try{player?.destroy()}catch{}
    frame?.remove();player=null;
  }
  const observer=new MutationObserver(()=>{if(!body.isConnected){clear();observer.disconnect()}});
  observer.observe(document.body,{childList:true,subtree:true});
  function stalled(){
    if(!body.isConnected||!active)return;
    const pos=Number(player?.getCurrentTime?.())||0;
    if(pos>last+.1){started=true;last=pos;status.textContent='Playing';timer=setTimeout(stalled,6000);return}
    status.textContent=started?'Playback stalled. Retry at the last position.':'No video data yet. Retry or choose another video.';
    retry.textContent='Retry';timer=setTimeout(stalled,3500);
  }
  function mount(resume){
    clear();const id=epoch;
    active=false;started=false;retry.textContent='Reload';status.textContent='Loading player…';
    frame=document.createElement('iframe');frame.title='YouTube video player';frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen; accelerometer; gyroscope';
    const params=new URLSearchParams({playsinline:'1',enablejsapi:'1',origin:location.origin,rel:'0'});
    if(!single)params.set('list',term);
    if(resume&&single&&last>=1)params.set('start',Math.floor(last));
    frame.src='https://www.youtube-nocookie.com/embed/'+(single?term:'videoseries')+'?'+params;
    body.prepend(frame);
    timer=setTimeout(()=>{status.textContent='Press play in the video, or reload if the player is blank.'},11000);
    loadYouTube().then(YT=>{
      if(!body.isConnected||epoch!==id)return;
      player=new YT.Player(frame,{events:{
        onReady:e=>{if(id!==epoch)return;clearTimeout(timer);status.textContent='Ready · Press play';if(resume)e.target.playVideo()},
        onAutoplayBlocked:()=>{if(id===epoch)status.textContent='Press play inside the video.'},
        onStateChange:e=>{
          if(epoch!==id)return;
          clearTimeout(timer);active=e.data===1||e.data===3;
          if(active){
            last=Number(e.target.getCurrentTime())||0;
            status.textContent=e.data===3?'Buffering…':'Starting…';
            timer=setTimeout(stalled,e.data===3?8500:1600);
          }else status.textContent=({0:'Finished',2:'Paused',5:'Ready · Press play'})[e.data]||'Ready · Press play';
        },
        onError:e=>{
          if(epoch!==id)return;
          active=false;clearTimeout(timer);
          status.textContent=({2:'Invalid video link.',5:'This browser could not decode the video.',100:'Video is private or unavailable.',101:'The owner disabled embedded playback.',150:'The owner disabled embedded playback.',153:'YouTube could not verify this site.'})[e.data]||'YouTube could not play this video.';
        }
      }});
    }).catch(()=>{if(id===epoch){clearTimeout(timer);status.textContent='Use the video controls. Playback monitoring is unavailable.'}});
  }
  retry.onclick=()=>mount(true);mount(false);
}
function videoPage(pane,route){
  const term=route.slice(route.indexOf(':')+1);
  pane.innerHTML='<form class="map-query video-search"><input aria-label="Find a YouTube video" placeholder="Search YouTube or paste a video link" required><button>Search</button></form><div class="video-body"></div>';
  const body=pane.lastElementChild;
  if(route.startsWith('videos:')){
    pane.querySelector('input').value=term;
    if(term)desktopGoogle(body,'site:youtube.com/watch '+term);
    else body.innerHTML='<div class="webhome cinema"><span class="screen-play">▶</span><h2>YouTube</h2><p>Search with Google or paste a video link.</p><div class="tools"><button data-page="videos:Baku city tour">Baku city tour</button><button data-page="videos:NASA space station">Space station</button><button data-page="videos:kitten adventures">Kittens</button></div><small>Only videos that allow embedding can play here.</small></div>';
    return;
  }
  embedVideo(body,route,term);
}
function resultRoute(link){
  try{
    let u=new URL(link);
    if(/(^|\.)google\.com$/.test(u.hostname)&&u.pathname==='/url'){
      const direct=u.searchParams.get('url')||u.searchParams.get('q');
      if(direct&&/^https?:\/\//i.test(direct))u=new URL(direct);
    }
    return youtubeRoute(u.href);
  }catch{return ''}
}
function desktopGoogle(pane,q){
  pane.innerHTML='<div class="webhome"><h2>Google Search</h2><p>Search across 26 selected sites</p><form class="desk-search same-google"><input type="search" aria-label="Google query" placeholder="Search with Google" required><button>Search</button></form></div>';
  if(!q){pane.querySelector('input').focus();return}
  const host=document.createElement('div');
  const name='desktopSearch'+(++searchSerial);
  host.id=name;host.className='google-host';host.style.cssText='overflow:auto;flex:1;padding:10px;min-height:100px;background:white';
  const status=document.createElement('div');status.style.padding='10px';status.textContent='Searching 26 sites with Google…';
  const frame=document.createElement('iframe');frame.name=name+'View';frame.title='Selected result';
  frame.setAttribute('sandbox','allow-scripts allow-forms');frame.hidden=true;
  const back=document.createElement('button');back.textContent='← Return to Google results';back.hidden=true;
  back.onclick=()=>{back.hidden=frame.hidden=true;host.hidden=false;frame.src='about:blank'};
  pane.replaceChildren(status,host,back,frame);
  host.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a||!a.closest('.gsc-webResult,.gsc-imageResult')||!/^https?:/.test(a.href))return;
    const yt=resultRoute(a.href)||resultRoute(a.getAttribute('data-ctorig'));
    if(yt){e.preventDefault();e.stopPropagation();showPage(host.closest('.miniweb'),yt);return}
    a.target=frame.name;host.hidden=true;back.hidden=frame.hidden=false;
  },true);
  loadSearch().then(api=>{
    if(!host.isConnected)return;
    api.render({div:name,tag:'searchresults-only',gname:name,attributes:{linkTarget:frame.name,enableHistory:false,autoSearchOnLoad:false}});
    api.getElement(name).execute(q);status.remove();
  }).catch(()=>{
    if(!host.isConnected)return;
    status.textContent='Google Search could not load. Check your connection or try Wikipedia.';
    const alt=document.createElement('button');alt.textContent='Try Wikipedia';alt.dataset.page='wiki:'+q;host.append(alt);
  });
}
const webHistory=new WeakMap();
const startWeb=`<div class="webhome"><h2>Browser</h2><p>Search 26 sites with Google or enter a web address.</p>
<div class="tools"><button class="yt-btn" data-page="videos:">▶ YouTube</button><button data-page="maps:Baku">Google Maps</button><button data-page="wiki:Baku">Wikipedia</button><button data-page="https://signalstudio.social/">Signal Studio</button><button data-page="google:">Google Search</button></div>
<small>Pages open inside this window when the site allows it.</small></div>`;
function showPage(web,route,step=0){
  let h=webHistory.get(web);
  if(!h){h={pages:['home'],at:0};webHistory.set(web,h)}
  if(step)h.at=Math.max(0,Math.min(h.pages.length-1,h.at+step));
  else if(h.pages[h.at]!==route){h.pages.splice(h.at+1,Infinity,route);h.at++}
  route=h.pages[h.at];
  const pane=web.querySelector('.webpage'),field=web.querySelector('.webbar input');
  web.querySelector('[data-nav=back]').disabled=!h.at;
  web.querySelector('[data-nav=next]').disabled=h.at===h.pages.length-1;
  field.value=route==='home'?'':route.replace(/^(wiki|maps|google):/,'');
  pane.replaceChildren();
  if(route==='home'){pane.innerHTML=startWeb;return}
  if(/^(videos|watch|list):/.test(route)){
    field.value=route.startsWith('watch:')?'https://www.youtube.com/watch?v='+route.slice(6):route.startsWith('list:')?'https://www.youtube.com/playlist?list='+route.slice(5):('youtube '+route.slice(7)).trim();
    videoPage(pane,route);return
  }
  if(route.startsWith('google:')){desktopGoogle(pane,route.slice(7));return}
  if(route.startsWith('wiki:')){
    const q=route.slice(5),results=document.createElement('div');
    results.className='webresults';pane.append(results);
    results.textContent='Searching Wikipedia…';
    const lang=/[əıİğşçöü]/i.test(q)?'az':'en';
    const api='https://'+lang+'.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srlimit=8&srsearch='+encodeURIComponent(q);
    const fallback=()=>{results.innerHTML='<p>Try the Wikipedia search page for this query.</p>';const b=document.createElement('button');b.dataset.page='https://'+lang+'.wikipedia.org/wiki/Special:Search?search='+encodeURIComponent(q);b.textContent='Search Wikipedia for “'+q+'”';results.append(b)};
    fetch(api,{credentials:'omit',signal:AbortSignal.timeout(8500)}).then(r=>r.json()).then(data=>{
      if(!data.query?.search?.length)return fallback();
      results.innerHTML='<small>Wikipedia · '+lang.toUpperCase()+'</small>';
      for(const item of data.query.search){
        const b=document.createElement('button');b.dataset.page='https://'+lang+'.wikipedia.org/wiki/'+encodeURIComponent(item.title.replaceAll(' ','_'));
        b.textContent=item.title;const summary=document.createElement('small');summary.textContent=item.snippet.replace(/<[^>]*>/g,'');b.append(summary);results.append(b);
      }
    }).catch(fallback);return;
  }
  const maps=route.startsWith('maps:');
  const url=maps?'https://www.google.com/maps?q='+encodeURIComponent(route.slice(5))+'&output=embed':route;
  if(maps){
    pane.innerHTML='<form class="map-query"><input required aria-label="Find a place" placeholder="Find a place"><button>Find on map</button></form>';
    pane.querySelector('input').value=route.slice(5);
  }else{
    pane.innerHTML='<small class="webnotice">If this site blocks embedded pages, return with ← or ⌂.</small>';
  }
  const frame=document.createElement('iframe');
  frame.title=maps?'Google Maps':new URL(url).hostname;
  frame.setAttribute('sandbox','allow-scripts allow-forms'+(maps?' allow-same-origin':''));
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src=url;pane.append(frame);
}
function browseValue(value){
  const q=value.trim();
  const yt=youtubeRoute(q);if(yt)return yt;
  if(!/^(https?:\/\/|(?:[\w-]+\.)+[a-z]{2,}(?:[/?#:]|$))/i.test(q))return 'google:'+q;
  try{
    const u=new URL(/^https?:/i.test(q)?q:'https://'+q);
    if(u.username||u.password||u.origin===location.origin)return 'home';
    if(/^(www\.)?google\.(com|az|co\.uk)$/.test(u.hostname)||u.hostname==='maps.google.com'){
      if(u.pathname.startsWith('/maps')||u.hostname==='maps.google.com')return 'maps:'+(u.searchParams.get('q')||'Baku');
      return 'google:'+(u.searchParams.get('q')||'');
    }
    u.protocol='https:';return u.href;
  }catch{return 'home'}
}
document.addEventListener('submit',e=>{
  const form=e.target;
  if(!form.matches('.webbar,.map-query,.desk-search'))return;
  e.preventDefault();
  const value=form.querySelector('input').value.trim();
  if(value)showPage(form.closest('.miniweb'),form.matches('.video-search')?(youtubeRoute(value)||'videos:'+value):form.matches('.map-query')?'maps:'+value:form.matches('.desk-search')?(youtubeRoute(value)||'google:'+value):browseValue(value));
});
document.addEventListener('click',e=>{
  const b=e.target.closest('.miniweb [data-nav],.miniweb [data-page]');
  if(!b)return;
  showPage(b.closest('.miniweb'),b.dataset.page||'home',({back:-1,next:1})[b.dataset.nav]||0);
});
document.addEventListener('input',e=>{
  if(!e.target.matches('.scratch'))return;
  scratch=e.target.value;
  e.target.nextElementSibling.querySelector('small').textContent=writeLocal('purr-note',scratch)?'Saved in this browser':'In memory only';
  document.querySelectorAll('.scratch').forEach(t=>{if(t!==e.target)t.value=scratch});
});
document.addEventListener('click',e=>{
  if(!e.target.closest('[data-export]'))return;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([scratch],{type:'text/plain;charset=utf-8'}));a.download='Notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
});
if(document.fullscreenEnabled){
  const full=document.createElement('button');full.textContent='⛶';full.title='Toggle fullscreen';full.setAttribute('aria-label',full.title);
  full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.title='Fullscreen unavailable'}};
  $('.tray').prepend(full);
}

setupPet();
openBookmark();
