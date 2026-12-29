import {lettering} from './letters.js';
import {profile,drinks,ingredients,places} from './data.js';
import {building,mapArt,passportIcon,barista,cafeBackdrop,cup,folderIcon,recordArt,cameraArt} from './art.js';
const $=s=>document.querySelector(s);
const app=$('#app');
const read=(k,fallback)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??fallback}catch{return fallback}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let stamps=read('sara-world-stamps',[]).filter(x=>places.some(p=>p.id===x));
let sound=read('sara-world-sound',false);
let started=read('sara-world-started',false);
let page='home', station=0, order=0, selected=false,layers=[],toppings=[],lastFact='',folder='Projects',windowOpen=true,travelCity='',recapIndex=0;
let toastTimer, audioCtx;
function beep(freq=520){if(!sound)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.setValueAtTime(freq,audioCtx.currentTime);osc.frequency.exponentialRampToValueAtTime(freq*.75,audioCtx.currentTime+.095);gain.gain.setValueAtTime(.035,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.12);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.13)}catch{}}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2750)}
function checkStamp(id){if(!stamps.includes(id)){stamps.push(id);write('sara-world-stamps',stamps);updateHeader();toast('Passport stamp collected: '+places.find(p=>p.id===id).name+'!');beep(740)}}
function updateHeader(){ $('#count').textContent=stamps.length+'/'+places.length;$('#sound').setAttribute('aria-pressed',String(sound));$('#sound').setAttribute('aria-label',sound?'Turn effects off':'Turn effects on');$('#sound').innerHTML='♪ <span>Effects '+(sound?'on':'off')+'</span>';document.querySelectorAll('.top nav [data-go]').forEach(b=>b.classList.toggle('active',b.dataset.go===page))}
function nav(next){if(!['home','cafe','lab','records','photos','airport','passport','resume','recap'].includes(next))next='home';if(next!=='home'&&next!=='resume'){started=true;write('sara-world-started',true)}page=next;history.replaceState(null,'','#'+next);render();app.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});beep(440)}
const head=(title,subtitle,extra='')=>'<button class="back" data-go="home">‹ Back to town</button><div class="pagehead"><div><div class="eyebrow">'+subtitle+'</div><h2>'+lettering(title)+'</h2></div>'+extra+'</div>';
const btn=(label,action,classes='')=>'<button class="btn '+classes+'" data-action="'+action+'">'+label+'</button>';
const goBtn=(label,to,classes='')=>'<button class="btn '+classes+'" data-go="'+to+'">'+label+'</button>';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+escape(url)+'">'+label+' <span aria-hidden="true">↗</span></a>';
const socials=()=>'<div class="profiles">'+external(profile.githubUrl,'GitHub')+external(profile.linkedInUrl,'LinkedIn')+'</div>';
function home(){return '<section class="hero-layout"><div class="hero"><div class="eyebrow">Sara Shareef ✷ software engineer</div><h1 aria-label="Sara’s world.">'+lettering('Sara’s')+'<span>'+lettering('world.')+'</span></h1><p>hii i’m sara! i’m a software engineer who loves mixing creativity with code. i’d love to connect with more people, so if you wanna get to know me better, take a look around town ♡</p>'+btn(started?'Keep exploring':'Start game','start')+'<button class="textbtn" data-go="resume">View my resume ↗</button>'+socials()+'<div class="little-print">'+snap(7,"hi, it’s me ♡")+'</div><div class="stamp-mini"><div class="svg-icon">'+passportIcon()+'</div><div><b>Your visitor passport</b><br><span>'+stamps.length+' of '+places.length+' stamps collected. Discover the whole town!</span></div></div></div><section class="map-frame '+(started?'started':'')+'" id="town-map" aria-label="Explore Sara’s town">'+mapArt()+'<div class="map-top"><span class="map-title">Pick a spot ♡</span><span class="map-key">'+stamps.length+'/'+places.length+' stamps</span></div><div class="town">'+places.map(p=>'<button class="location" data-go="'+p.id+'" aria-label="Visit '+p.name+'">'+building(p.id)+(stamps.includes(p.id)?'<span class="pin" title="Stamp collected">✓</span>':'')+'<div class="location-name"><strong>'+p.name+'</strong><span>'+p.sub+'</span></div></button>').join('')+'</div><div class="map-bottom">Choose a place to explore</div></section></section>'}
function cafe(){const drink=drinks[order];const required=drink.ingredients;const ready=required.every(i=>layers.includes(i));let side='',stage='';
 if(station===0){
 side='<h3>Pick your order</h3><p class="muted">Every drink has a little story behind it.</p>'+drinks.map((d,i)=>'<button class="menu-button '+(selected&&order===i?'selected':'')+'" data-action="order" data-i="'+i+'" aria-pressed="'+(selected&&order===i)+'"><span class="swatch" style="background:'+d.color+'">☕</span><span><b>'+d.name+'</b><small>'+d.desc+'</small></span></button>').join('')+(selected?'<div class="ticket"><b>ORDER TICKET</b>'+drink.name+'<br><small>'+required.join(' + ')+'</small></div>':'')+'<div class="station-nav"><button class="btn" data-action="next" '+(!selected?'disabled':'')+'>Make my drink</button></div>';
 stage='<div class="employee">'+snap(2,"Employee of the month")+'</div><div class="cafe-welcome">'+barista()+'<div class="speech">Hiii! Welcome to my little cafe. What can I make for you today? ♡</div></div>';
 }else if(station===1){
 side='<div class="ticket"><b>'+drink.name.toUpperCase()+'</b><small>Recipe</small><ul>'+required.map(i=>'<li>'+ (layers.includes(i)?'✓ ':'○ ')+i+'</li>').join('')+'</ul></div><h3>Add your ingredients</h3><p class="muted">Tap or drag ingredients into the cup.</p>'+Object.entries(ingredients).map(([name,value])=>'<button class="ingredient '+(layers.includes(name)?'used':'')+'" data-action="ingredient" data-value="'+name+'" draggable="true" '+(layers.includes(name)?'disabled':'')+'><span class="swatch" style="background:'+value.color+'"></span>'+name+(layers.includes(name)?' ✓':'')+'</button>').join('')+(lastFact?'<div class="fact">'+lastFact+'</div>':'')+'<div class="station-nav">'+btn('Back','prev','secondary small')+'<button class="btn" data-action="next" '+(!ready?'disabled':'')+'>Add toppings</button></div>';
 stage='<div class="cup-wrap" id="dropzone" aria-label="Your drink, drop ingredients here">'+cup(layers.map(l=>ingredients[l].color),toppings)+'</div><div class="stage-caption">'+(ready?'Recipe complete! Time to decorate.':'Build the recipe on your order ticket.')+'</div>';
 }else if(station===2){
 side='<div class="ticket"><b>'+drink.name.toUpperCase()+'</b><small>Recipe complete ✓</small></div><h3>Make it yours</h3><p class="muted">Choose the finishing touches. No wrong answers here!</p><div class="toppings">'+['Cream','Cherry','Sprinkles','Star'].map((t,i)=>'<button class="'+(toppings.includes(t)?'on':'')+'" data-action="topping" data-value="'+t+'" aria-pressed="'+toppings.includes(t)+'">'+['Whipped cream','Cherry','Sprinkles','Little star'][i]+'</button>').join('')+'</div><div class="station-nav">'+btn('Back','prev','secondary small')+btn('Serve drink','serve')+'</div>';
 stage='<div class="cup-wrap">'+cup(layers.map(l=>ingredients[l].color),toppings)+'</div><div class="stage-caption">A little extra sweetness never hurts.</div>';
 }else{
 side='<div class="ticket"><b>SARA’S CAFE</b><small>YOUR ORDER · '+drink.name+'</small><hr><ul>'+drink.facts.map(f=>'<li>'+f+'</li>').join('')+'</ul><hr><b>THANK YOU FOR VISITING!</b><small>Paid in curiosity ♡</small></div><div class="fact">✓ You earned the Career Cafe passport stamp.</div>'+goBtn('Read my full resume','resume','secondary small')+goBtn('Visit my Code Lab','lab','green small')+btn('Make another drink','reset-cafe')+goBtn('Back to town','home','secondary small');
 stage='<div class="cup-wrap">'+cup(layers.map(l=>ingredients[l].color),toppings)+'</div><div class="stage-caption">Order complete! Certified Sara barista.</div>';
 }
 return head("Sara’s Career Cafe","My career and growth in tech",goBtn('Skip to resume','resume','secondary small'))+'<section class="game-shell"><div class="station-tabs">'+['Order','Build','Toppings','Serve'].map((s,i)=>'<div class="'+(station===i?'active':station>i?'done':'')+'" '+(station===i?'aria-current="step"':'')+'>'+(station>i?'✓ ':i+1+'. ')+s+'</div>').join('')+'</div><div class="cafe-grid"><div class="cafe-stage">'+cafeBackdrop()+stage+'<button class="bell" data-action="bell">Ring bell ♡</button></div><aside class="order-pane">'+side+'</aside></div></section>';
}
function passport(){return head("Your visitor passport","A tiny collection of memories")+'<section class="passport-book"><h3>'+stamps.length+' / '+places.length+' destinations discovered</h3><div class="progress" aria-label="'+stamps.length+' of '+places.length+' stamps"><span style="width:'+stamps.length/places.length*100+'%"></span></div><p class="muted">Explore the town to fill your passport. Your stamps stay here for your next visit.</p><div class="passport-stamps">'+places.map(p=>'<button class="passport-stamp '+(stamps.includes(p.id)?'collected':'')+'" data-go="'+p.id+'">'+building(p.id)+'<span class="stamp-name">'+p.name+'</span><small>'+(stamps.includes(p.id)?'STAMP COLLECTED':'Yet to collect')+'</small></button>').join('')+'</div><div class="passport-actions">'+goBtn('Explore the town','home')+goBtn('See my visit recap','recap','secondary')+'</div></section>'}
const projectHTML=()=>profile.projects.map(p=>'<article><h3>'+p.name+'</h3><small>'+p.stack+'</small><p>'+p.desc+'</p>'+(p.repo?'<div class="source-link">'+external(profile.githubUrl+'/'+p.repo,'View code')+'</div>':'')+'</article>').join('');
function labWindow(){switch(folder){case'Experience':return profile.experience.map(e=>'<article><h3>'+e.company+'</h3><small>'+e.role+' · '+e.date+'</small><p>'+e.points[0]+'</p></article>').join('')+goBtn('Full resume','resume','secondary small');case'Projects':return '<div class="source-link">'+external(profile.githubUrl+'?tab=repositories','All projects on GitHub')+'</div>'+projectHTML();case'Skills':return '<div class="tags">'+profile.skills.map(s=>'<span>'+s+'</span>').join('')+'</div>';case'Education':return '<h3>'+profile.school+'</h3><p>'+profile.degree+'</p><p>Computer Algorithms, Software Methodology, Data Structures, Computer Architecture, Data Science and Systems Programming.</p>';case'Creative stuff':return profile.activities.map(a=>'<article><h3>'+a.name+'</h3><small>'+a.role+'</small><p>'+a.desc+'</p></article>').join('');case'Unfinished ideas':return '<div class="secret">A little space for side quests and ideas that are still cooking. More to come!</div>';case'Bug hunt':return '<h3>Find the bug!</h3><p>This function should add two numbers. Which missing operator fixes it?</p><pre>function add(a, b) {\n  return a ? b;\n}</pre><div class="tags"><button class="btn secondary small" data-action="bug" data-value="-">−</button><button class="btn secondary small" data-action="bug" data-value="+">+</button><button class="btn secondary small" data-action="bug" data-value="*">×</button></div>';default:return ''}
}
function lab(){const files=['Projects','Experience','Skills','Education','Creative stuff','Unfinished ideas','Bug hunt'];return head("The Code Lab","A desktop full of things I’ve built",goBtn('Resume','resume','secondary small'))+'<div class="desktop"><div class="desktop-title"><span>✳ Sara’s desktop</span><span class="muted">Files</span></div><div class="desktop-files">'+files.map((f,i)=>'<button class="folder" data-action="folder" data-value="'+f+'">'+folderIcon(['#f7d48b','#eeb0c3','#a2c3e0','#e0dda1','#cbb6e3'][i%5])+escape(f)+'</button>').join('')+'</div>'+(windowOpen?'<div class="desktop-window" id="desktop-window"><div class="window-bar" id="window-bar"><button data-action="close-window" aria-label="Close window">×</button><button data-action="close-window" aria-label="Minimize window">−</button> '+escape(folder)+'</div><div class="window-content">'+labWindow()+'</div></div>':'')+'<div class="dock">'+['Projects','Experience','Skills','Education','Bug hunt'].map((f,i)=>'<button data-action="folder" data-value="'+f+'">'+folderIcon(['#f7d48b','#eeb0c3','#a2c3e0','#d3dfae','#cbb6e3'][i])+f+'</button>').join('')+'</div></div>'}
const gigs=[
 ['2614','Blackout Days (Stay Away)','Ian Asher','#ffb4cb'],
 ['0972','All I Do Is Win','DJ Khaled','#ffc758'],
 ['5520','Baby Girl','Disco Lines','#aae1ca'],
 ['5534','Where You Are','Zedd & John Summit','#ff8877'],
 ['5541','Stay the Night','Zedd','#cab1ff'],
 ['1341','Innerbloom','RÜFÜS DU SOL','#a4dafa']
];
let current=0;
function records(){
 const [id,title]=gigs[current];
 return head("On repeat","The record shop")+ `
 <section class="listening">
 <div class="shelf"><h2>Meet me on the dance floor.</h2>
 <p>i love going to concerts and listening to house music! enjoy a few clips from shows i’ve been to ♡</p>
 <p><b>In my rotation</b> ♡ Ian Asher, RÜFÜS DU SOL, Zedd &amp; BUNT.</p>
 <div class="eyebrow">Pick a record to play with sound ↓</div>
 <div class="crate">${gigs.map(([file,name,where,color],i)=>`<button data-action="record" data-i="${i}" aria-pressed="${i===current}" style="--label:${color}"><i aria-hidden="true" style="--pic:url('live/IMG_${file}.jpg')"></i><b>${name}</b><small>${where}</small></button>`).join('')}</div></div>
 <div class="gigTV"><div class="gigBar"><span>● LIVE</span><span>SS–06</span></div>
 <video aria-label="${title}" controls playsinline preload="none" poster="live/IMG_${id}.jpg" src="live/IMG_${id}.mp4"></video>
 <div class="gigBar"><span aria-live="polite" id="track">0${current+1} / ${title}</span><span>◉ ◉</span></div></div></section>`
}
document.addEventListener('playing',e=>{
 if(e.target.matches('.gigTV video')){checkStamp('records');$('.crate').classList.add('spinning')}
},true);
for(const ev of ['pause','ended'])document.addEventListener(ev,e=>{
 if(e.target.matches('.gigTV video'))$('.crate')?.classList.remove('spinning')
},true);
function spin(b){
 const v=$('.gigTV video'),i=Number(b.dataset.i);
 if(i===current&&!v.paused){v.pause();return}
 const [id,name]=gigs[i];
 if(i!==current){
 v.pause();current=i;
 v.poster='live/IMG_'+id+'.jpg';v.src='live/IMG_'+id+'.mp4';v.setAttribute('aria-label',name);
 $('#track').textContent='0'+(i+1)+' / '+name;
 document.querySelectorAll('.crate button').forEach(el=>el.setAttribute('aria-pressed',el===b));
 }
 v.play().catch(err=>{if(err.name!=='AbortError')toast('Tap play on the TV to start the clip.')});
 if(innerWidth<761)v.scrollIntoView({block:'center'});
}


const roll=[
 ['IMG_0033','Streetlights','Sara waving under streetlamps',39],
 ['DSC05641','Pink streets · Salzburg','Sara crossing a street lined with pink buildings in Salzburg, Austria',69],
 ['DSC05594','One more sip','Sara holding a red mug at a Christmas market',63],
 ['IMG_5112','New York nights','Sara beneath the Empire State Building',83],
 ['IMG_0543','Taking the leap · Croatia','Sara jumping into the sea in Croatia',63],
 ['IMG_0331','Golden hour','Sara in white at a wooden doorway',60],
 ['DSC05784','Snow day','Sara in sunglasses on a snowy path',50],
 ['IMG_1241','Best company','Sara with a fluffy dog on the couch',52],
 ['IMG_9894','Temple Bar · Dublin','Sara and a friend sharing an umbrella outside The Temple Bar in Dublin',65],
 ['IMG_2527','Palace of Justice · Vienna','Grand staircase beneath the glass ceiling of Vienna’s Palace of Justice',78],
 ['DSC06026','Parliament · Budapest','The Hungarian Parliament Building lit up at night in Budapest',52]
];
const strips=[[0,1,2,3],[4,5,6,7],[4,8,9,10]];
function snap(i,label=''){
 const [f,c,a,y]=roll[i];
 return '<button class="snap" data-action="zoom" data-i="'+i+'"><img src="roll/'+f+'.webp" style="object-position:50% '+y+'%" alt="'+a+'"><i>'+(label||c)+'</i></button>'
}
function zoom(i){
 const dialog=document.createElement('dialog');dialog.className='viewer';dialog.setAttribute('aria-label','Camera roll');
 document.body.append(dialog);
 const draw=()=>{const [f,c,a]=roll[i];dialog.innerHTML='<img alt="'+a+'" src="roll/'+f+'.webp"><div><button>Previous</button><i>'+c+'</i><button>Next</button></div><button class="dismiss" aria-label="Close photo">×</button>';
 const [prev,next,close]=dialog.querySelectorAll('button');prev.onclick=()=>step(-1);next.onclick=()=>step(1);close.onclick=()=>dialog.close();close.focus()};
 const step=n=>{i=(i+n+roll.length)%roll.length;draw()};
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
 dialog.onclose=()=>dialog.remove();dialog.showModal();draw()
}
function photos(){
 return `<button class="back" data-go="home">‹ Back to town</button>
 <section class="kiosk">
 <div class="stage">
 <h2><span>✦</span>${lettering('Photo Booth')}<span>✦</span></h2>
 <div class="cinema"><video controls autoplay playsinline loop preload="auto" aria-label="Travel clip through a stone window" poster="roll/poster.jpg" src="roll/window.mp4"></video></div>
 <div class="console"><i></i><button class="shutter" data-action="photo" aria-controls="chute">Print</button><i></i></div>
 </div>
 <div class="printer">
 <div class="readout" role="status">Ready to print</div>
 <div class="slot"></div>
 <div id="chute"><div class="guide" aria-hidden="true">↓<br>♡</div></div>
 </div></section>`
}
function startMovie(){
 const video=$('.cinema video');
 video.play().catch(e=>{
  if(e.name==='NotAllowedError'&&video.isConnected){video.muted=true;video.play().catch(()=>{})}
 });
 for(const [i] of roll){const img=new Image();img.src='roll/'+i+'.webp'}
}
async function printStrip(b){
 if(b.disabled)return;
 const out=$('#chute'),status=$('.readout'),old=out.querySelector('.filmstrip');
 b.disabled=true;
 status.textContent='Printing…';
 const index=Number(out.dataset.next||0);
 const paper=document.createElement('div');
 paper.className='filmstrip';
 paper.innerHTML=strips[index].map(i=>{
  const [file,c,a,y]=roll[i];
  return `<button data-action="zoom" data-i="${i}" aria-label="Enlarge ${c}"><img src="roll/${file}.webp" alt="${a}" style="object-position:50% ${y}%"></button>`
 }).join('')+`<i>Sara’s world ♡</i>`;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 await Promise.all([...paper.querySelectorAll('img')].map(img=>img.decode().catch(()=>{})));
 if(!out.isConnected)return;
 if(old&&!still)await old.animate([{opacity:1},{transform:'translateY(35%) rotate(9deg)',opacity:0}],{duration:260,fill:'forwards'}).finished;
 out.replaceChildren(paper);
 if(innerWidth<=740)out.parentElement.scrollIntoView({block:"nearest",behavior:still?"instant":"smooth"});
 if(!still)await paper.animate([-101,-76,-74,-49,-47,-22,-20,1,0].map(y=>({transform:'translateY('+y+'%)'})),{duration:1600,easing:'ease-in-out'}).finished;
 if(!out.isConnected)return;
 out.dataset.next=(index+1)%strips.length;
 status.textContent='Strip '+(index+1)+' of '+strips.length+' · Tap to enlarge';
 b.disabled=false;
 checkStamp('photos');
}
function airport(){
 const trips={'Vienna':[9,2],'Salzburg':[1],'New York':[3],'Croatia':[4],'Dublin':[8],'Budapest':[10]};
 const city=travelCity||'Vienna';
 return head('The Airport','Out of office')+'<section class="media-room" style="background:#d9e7bc"><div class="postcards">'+trips[city].map(i=>snap(i)).join('')+'</div><div><h2>Postcards from '+city+'</h2><div class="actions">'+Object.keys(trips).map(t=>'<button class="btn '+(city===t?'green':'secondary')+'" data-action="travel" data-value="'+t+'">'+t+'</button>').join('')+'</div><div class="ticket"><b>BOARDING PASS</b>'+city+' · '+(travelCity?'Stamped ♡':'Choose a stop to stamp your passport')+'</div></div></section>'
}
function resume(){return head("The serious stuff","Sara Shareef · professional portfolio",'<button class="btn secondary small" data-action="print">Print / save resume</button>')+'<article class="resume-page"><div><h2>'+profile.name+'</h2><p>'+profile.title+' · Computer Science graduate</p>'+socials()+'</div><section><h3>Experience</h3>'+profile.experience.map(e=>'<article><h4>'+e.company+' — '+e.role+'</h4><span class="date">'+e.date+'</span><ul>'+e.points.map(p=>'<li>'+p+'</li>').join('')+'</ul></article>').join('')+'</section><section><h3>Education</h3><h4>'+profile.school+'</h4><p>'+profile.degree+'</p></section><section><h3>Projects & certifications</h3>'+projectHTML()+'</section><section><h3>Technical skills</h3><div class="tags">'+profile.skills.map(s=>'<span>'+s+'</span>').join('')+'</div></section><section><h3>Activities</h3>'+profile.activities.map(a=>'<article><h4>'+a.name+' · '+a.role+'</h4><p>'+a.desc+'</p></article>').join('')+'</section></article>'}
function recap(){const slides=[{title:'Your little adventure.',big:stamps.length+'/'+places.length,desc:'You visited '+stamps.length+' places in Sara’s world.'},{title:'Look at you, explorer.',big:stamps.length?places.filter(p=>stamps.includes(p.id))[0].name:'A fresh start',desc:stamps.length?'Your passport is filling up, one memory at a time.':'There’s still a whole little town waiting for you.'},{title:'Thanks for stopping by.',big:'♡',desc:'Come back any time. There’s always another little adventure.'}];const s=slides[recapIndex];return head("Your visit, wrapped","A little recap")+'<section class="recap" style="background:'+['#a63343','#765b94','#60805a'][recapIndex]+'"><span>'+ (recapIndex+1)+' of 3</span><h2>'+s.title+'</h2><div class="huge" style="font-size:'+ (s.big.length>8?'clamp(2.8rem,6vw,6rem)':'')+'">'+s.big+'</div><p>'+s.desc+'</p><div class="passport-actions">'+(recapIndex<2?btn('Next','recap-next'):goBtn('Back to town','home'))+(recapIndex>0?btn('Previous','recap-prev','secondary'):'')+'</div></section>'}
function render(){app.innerHTML=({home,cafe,passport,lab,records,photos,airport,resume,recap}[page]||home)();updateHeader();if(page==='photos')startMovie();if(page==='cafe'&&station===1){const drop=$('#dropzone');drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('drop-active')});drop.addEventListener('dragleave',()=>drop.classList.remove('drop-active'));drop.addEventListener('drop',e=>{e.preventDefault();const name=e.dataTransfer.getData('text/plain');addIngredient(name)});document.querySelectorAll('[draggable=true]').forEach(b=>b.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',b.dataset.value)))} if(page==='lab'&&windowOpen){const bar=$('#window-bar'),win=$('#desktop-window');bar.addEventListener('pointerdown',e=>{if(e.target.closest('button')||innerWidth<=800)return;const parent=win.parentElement.getBoundingClientRect(),orig=win.getBoundingClientRect(),dx=e.clientX-orig.left,dy=e.clientY-orig.top;bar.setPointerCapture(e.pointerId);const move=ev=>{win.style.left=Math.max(0,Math.min(parent.width-win.offsetWidth,ev.clientX-parent.left-dx))+'px';win.style.top=Math.max(37,Math.min(parent.height-80,ev.clientY-parent.top-dy))+'px'};bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',()=>bar.removeEventListener('pointermove',move),{once:true})})}}
function addIngredient(name){if(!ingredients[name]||layers.includes(name))return;layers.push(name);lastFact=ingredients[name].note;beep(610);render();document.querySelector('[data-action="ingredient"]:not(:disabled)')?.focus({preventScroll:true})}
function action(a,b){beep();switch(a){
case'start':started=true;write('sara-world-started',true);render();document.querySelector('.location')?.focus({preventScroll:true});$('#town-map').scrollIntoView({behavior:'smooth',block:'center'});break;
case'order':order=Number(b.dataset.i);selected=true;layers=[];toppings=[];lastFact='';render();break;
case'next':if(station===0&&selected)station=1;else if(station===1&&drinks[order].ingredients.every(i=>layers.includes(i)))station=2;render();break;
case'prev':station=Math.max(0,station-1);render();break;
case'ingredient':addIngredient(b.dataset.value);break;
case'topping':{const t=b.dataset.value;toppings=toppings.includes(t)?toppings.filter(x=>x!==t):[...toppings,t];render();break}
case'serve':station=3;checkStamp('cafe');render();break;
case'reset-cafe':station=0;selected=false;layers=[];toppings=[];lastFact='';render();break;
case'bell':beep(820);toast('Ding! Sara says: thanks for visiting ♡');break;
case'folder':folder=b.dataset.value;windowOpen=true;checkStamp('lab');render();break;
case'close-window':windowOpen=false;render();break;
case'bug':toast(b.dataset.value==='+'?'Correct! Bug squashed.':'Not quite — try again!');break;
case'record':spin(b);break;
case'photo':printStrip(b);break;
case'zoom':if(page==='photos')checkStamp('photos');zoom(Number(b.dataset.i));break;
case'travel':travelCity=b.dataset.value;checkStamp('airport');render();break;
case'print':window.print();break;
case'recap-next':recapIndex=Math.min(2,recapIndex+1);render();break;
case'recap-prev':recapIndex=Math.max(0,recapIndex-1);render();break;
}}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.id==='sound'){sound=!sound;write('sara-world-sound',sound);updateHeader();beep(640);return}if(b.dataset.go){nav(b.dataset.go);return}if(b.dataset.action)action(b.dataset.action,b)});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1);if(next!==page)nav(next)});
nav(location.hash.slice(1)||'home');
