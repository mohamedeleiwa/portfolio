const dishes=[
 ['Sake Nigiri','Sushi',14,'Lachs, Ikura, Schnittlauch und handgeformter Reis','2 Stück'],
 ['Maguro Sashimi','Sushi',22,'Thunfisch mit Shiso, Wasabi und gereifter Sojasauce','5 Scheiben'],
 ['Ebi Tempura','Warme Küche',18,'Knusprige Garnelen mit Daikon und warmer Tentsuyu','3 Stück'],
 ['Nasu Dengaku','Warme Küche',13,'Gegrillte Aubergine mit Miso, Sesam und Frühlingszwiebeln','Vegetarisch'],
 ['Matcha Torte','Dessert',11,'Grüner Tee, Vanillecreme und süße Azukibohnen','1 Stück']
].map(([name,type,price,copy,extra],id)=>({name,type,price,copy,extra,id}));
let selection=[],mode='Alle',group=2,place=0,chosen='';
const closed=s=>[0,1].includes(new Date(s+'T12:00:00').getDay());
let day=iso(1);while(closed(day))day=iso(1,day);
const total=()=>selection.reduce((s,i)=>s+dishes[i].price,0);
const address='Stuttgart Mitte · Di–Sa · 18–23 Uhr';
const card=d=>`<a href="#gericht/${d.id}"><div class="frame">${img('dish'+d.id,d.name)}</div><h3>${d.name}</h3><p>${d.extra} &nbsp; / &nbsp; ${euro(d.price)}</p></a>`;
function soraHome(){
 app.innerHTML=`<section class="hero">${img('sora','Lachs-Nigiri zwischen zwei Stäbchen','backdrop',true)}
 <div class="copy"><p class="eyebrow">Japanese Dining &nbsp; · &nbsp; Stuttgart</p>
 <h1>SORA</h1><p>Sushi, Sashimi und die Kunst<br>des Weglassens.</p>
 <div class="pair">${link('karte','Speisekarte')}${link('tisch','Tisch reservieren','btn ghost')}</div></div>
 <div class="hours">Dienstag – Samstag &nbsp; / &nbsp; 18 – 23 Uhr</div></section>
 <section class="band reveal"><div class="row"><h2>Aus der Küche</h2>${link('karte','Zur Speisekarte','text')}</div><div class="cards">${[0,2,4].map(i=>card(dishes[i])).join('')}</div></section>
 <section class="band dark split reveal">${img('dish5','Holztheke und Sitze im Sora')}<div><p class="eyebrow">Am Tresen</p><h2>Ganz nah<br><em>am Handwerk.</em></h2><p>Das Messer gleitet durch den Fisch. Eine Hand formt den Reis, ein Pinsel setzt den letzten Akzent. An unserer Theke erleben Sie die Zubereitung aus nächster Nähe.</p>${link('haus','Das Restaurant')}</div></section>`;
}
const pick=i=>selection.includes(i)?'Aus dem Menü nehmen':'Zum Menü hinzufügen';
function flip(i){selection=selection.includes(i)?selection.filter(k=>k!==i):[...selection,i]}
function selectionBar(){
 return `<div class="tray row"><div><strong>Mein Menü · ${euro(total())}</strong><p>${selection.length?selection.map(i=>dishes[i].name).join(' · '):'Stellen Sie Ihre eigene Auswahl zusammen.'}</p></div>${link('tisch','Tisch reservieren')}</div>`;
}
function menuPage(){
 app.innerHTML=`<section class="page"><p class="eyebrow">Sora · À la carte</p><h1>Speisekarte</h1><div class="tabs">${['Alle','Sushi','Warme Küche','Dessert'].map(m=>`<button aria-pressed="${mode===m}">${m}</button>`).join('')}</div><div id="plates"></div><div id="menuBar">${selectionBar()}</div></section>`;
 function filter(){
 $('#plates').innerHTML=dishes.filter(d=>mode==='Alle'||d.type===mode).map(d=>`<div class="plate"><a href="#gericht/${d.id}">${img('dish'+d.id,d.name)}</a><div><h3>${link('gericht/'+d.id,d.name,'')}</h3><p>${d.copy}</p><small>${d.extra}</small></div><div><strong>${euro(d.price)}</strong><button class="text add" aria-pressed="${selection.includes(d.id)}" data-id="${d.id}">${pick(d.id)}</button></div></div>`).join('');
 $$('.add').forEach(b=>b.onclick=()=>{const i=+b.dataset.id;flip(i);b.textContent=pick(i);b.setAttribute('aria-pressed',selection.includes(i));$('#menuBar').innerHTML=selectionBar()});
 $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===mode));
 }
 $$('.tabs button').forEach(b=>b.onclick=()=>{mode=b.textContent;filter()});filter();
}
function dish(d){
 app.innerHTML=`<section class="page split single">${img('dish'+d.id,d.name,'',true)}<div><p class="eyebrow">${d.type} · ${d.extra}</p><h1>${d.name}</h1><p>${d.copy}</p><div class="facts">Preis <b>${euro(d.price)}</b></div><div class="pair"><button class="btn" id="add">${pick(d.id)}</button>${link('karte','Speisekarte','text')}</div></div></section>
 <div id="menuBar" class="inset">${selectionBar()}</div><section class="band reveal"><h2>Weitere Gerichte</h2><div class="cards">${dishes.filter(x=>x!==d).slice(0,3).map(card).join('')}</div></section>`;
 $('#add').onclick=e=>{flip(d.id);e.target.textContent=pick(d.id);$('#menuBar').innerHTML=selectionBar()};
}
function table(){
 app.innerHTML=`<section class="page book"><p class="eyebrow">Dienstag bis Samstag</p><h1>Tisch reservieren</h1>
 <div class="split"><form><div class="fields">${field('Datum',`<input id="date" type="date" min="${iso(1)}" required value="${day}">`)}${people(6,group)}</div>
 ${field('Sitzbereich','<select id="place">'+options(['Im Restaurant','Am Tresen · bis 2 Gäste'],place)+'</select>')}
 <h3>Uhrzeit</h3><div class="tabs" id="times" aria-live="polite"></div>
 <div id="review" aria-live="polite"></div>${note}
 <button class="btn" disabled>Reservierung simulieren</button></form>
 <aside>${img('dish5','Gastraum mit beleuchteter Theke','',true)}<h3>Mein Menü</h3>${selection.length?selection.map(i=>`<div class="facts">${dishes[i].name}<span>${euro(dishes[i].price)}</span></div>`).join('')+`<div class="facts">Je eine Portion für den Tisch <strong>${euro(total())}</strong></div>`:'<p>Sie können Ihre Gerichte vorab auswählen oder spontan am Tisch entscheiden.</p>'}${link('karte',selection.length?'Auswahl ändern':'Speisekarte ansehen','text')}</aside></div></section>`;
 function refresh(){
 group=+$('#people').value;day=$('#date').value;
 $('#place').options[1].disabled=group>2;if(group>2)$('#place').value='0';place=+$('#place').value;
 const valid=day&&day>=iso(1)&&!closed(day);
 const slots=valid?['18:00','18:30','19:00','19:30','20:00','20:30','21:00'].filter((_,i)=>(i+group+Number(day.slice(-2))+place)%4!==0):[];
 if(!slots.includes(chosen))chosen='';
 $('#times').innerHTML=valid?slots.map(t=>`<button type="button" aria-pressed="${chosen===t}">${t}</button>`).join(''):day&&closed(day)?'Sonntags und montags bleibt das Sora geschlossen. Bitte wählen Sie einen anderen Tag.':'Bitte wählen Sie ein Datum ab morgen.';
 $$('#times button').forEach(b=>b.onclick=()=>{chosen=b.textContent;review()});review();
 }
 function review(){
 $$('#times button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===chosen));
 $('form .btn').disabled=!chosen;
 $('#review').textContent=chosen?fmt(day)+' · '+chosen+' Uhr · '+group+(group===1?' Person':' Personen')+' · '+(place?'Am Tresen':'Im Restaurant'):'';
 }
 refresh();$$('input,select').forEach(el=>el.onchange=()=>{chosen='';refresh()});
 $('form').onsubmit=e=>{e.preventDefault();if(!chosen)return;app.innerHTML=`<section class="page split">${img('dish5','Sora am Abend')}<div><p class="eyebrow">Reservierung simuliert</p><h1>Ihr Abend</h1><p>${$('#review').textContent}</p>${selection.length?'<p>'+selection.map(i=>dishes[i].name).join(' · ')+' / '+euro(total())+'</p>':''}<p>Die Demo ist abgeschlossen. Es wurde kein Tisch reserviert.</p>${link('start','Zur Startseite')}</div></section>`;selection=[];chosen='';scrollTo(0,0)};
}
launch({name:'Sora',logo:'<i></i>SORA',links:[['start','Start'],['karte','Speisekarte'],['haus','Restaurant']],action:link('tisch','Reservieren'),info:address,render:(page,id)=>{
 if(page==='karte')menuPage();
 else if(page==='gericht')dish(dishes[id]||dishes[0]);
 else if(page==='tisch')table();
 else if(page==='haus')app.innerHTML=`<section class="page split">${img('dish5','Die offene Theke im Sora','',true)}<div><p class="eyebrow">Stuttgart Mitte</p><h1>Das Sora</h1><p>Am Tresen beobachten Sie die präzisen Handgriffe des Küchenchefs. An den Tischen teilen Sie kleine Gerichte mit Freunden – vom ersten Nigiri bis zur Matcha-Torte.</p><div class="facts">Dienstag bis Samstag <b>18–23 Uhr</b></div><div class="facts">Sonntag und Montag <b>Ruhetage</b></div>${link('tisch','Tisch reservieren')}</div></section>`;
 else soraHome();
}});
