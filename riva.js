const rooms=[
 {name:'Waldzimmer',size:28,max:2,rate:195,detail:'Die Morgensonne fällt durch die Fichten direkt auf das Bett. Eichenholz und weiches Leinen geben dem Zimmer seinen ruhigen Charakter.',features:'Doppelbett · Regendusche · Waldblick'},
 {name:'Panorama Suite',size:48,max:3,rate:295,detail:'Vom Bett aus den Sonnenaufgang über den Gipfeln sehen. Vor den bodentiefen Fenstern liegen ein privater Balkon und das ganze Tal.',features:'Kingsize-Bett · Schlafsofa · Balkon'},
 {name:'Dolomiten Loft',size:82,max:4,rate:445,detail:'Das Loft öffnet sich über zwei Ebenen. Ein Kamin, die breite Terrasse und zwei getrennte Schlafbereiche lassen Platz für gemeinsame und stille Stunden.',features:'Zwei Doppelbetten · Kamin · Terrasse'}
];
const places=[['Wasser & Wärme','Das warme Wasser des Innenpools spiegelt die Gipfel. Vom Ruheraum führt ein kurzer Weg zur Sauna und auf die Terrasse.','Täglich von 07:00 bis 21:00 Uhr'],['Über die Alm','Gleich hinter dem Haus beginnt der Weg zum Aussichtspunkt. Am Dienstag und Freitag begleiten wir Sie auf einer gemeinsamen Morgenwanderung.','Treffpunkt um 08:30 Uhr an der Rezeption'],['Frühstück mit Aussicht','Brot aus der Dorfbäckerei, Obst aus dem Tal und Käse von der Alm kommen jeden Morgen an die lange Tafel.','Täglich von 07:00 bis 10:30 Uhr']];
let stay={from:iso(7),to:iso(10),guests:2,id:1,dinner:false};
function dates(){
 return field('Anreise',`<input type="date" id="from" required min="${iso()}" value="${stay.from}">`)+field('Abreise',`<input type="date" id="to" required min="${iso(1,stay.from)}" value="${stay.to}">`)+people(4,stay.guests);
}
function connect(update){
 const change=()=>{
 if(!$('#from').value || $('#from').value<iso())return update(false);
 const from=$('#from').value;
 $('#to').min=iso(1,from);
 if($('#to').value && $('#to').value<=from)$('#to').value=iso(1,from);
 if(!$('#to').value){update(false);return};
 Object.assign(stay,{from,to:$('#to').value,guests:+$('#people').value});
 update(true);
 };
 ['#from','#to','#people'].forEach(s=>$(s).onchange=change);
}
const roomCards=()=>`<div class="cards">${rooms.map((r,i)=>`<a href="#zimmer/${i}"><div class="frame">${img('room'+i,r.name)}</div><h3>${r.name}</h3><div class="row"><span>${r.size} m² · Bis ${r.max} Gäste</span><strong>${euro(r.rate)} / Nacht</strong></div></a>`).join('')}</div>`;
const experiences=()=>places.map(([name,copy,meta],i)=>`<div class="split story reveal">${img('room'+(i+3),name)}<div><p class="eyebrow">Riva erleben</p><h2>${name}</h2><p>${copy}</p><p><strong>${meta}</strong></p></div></div>`).join('');
const includes=()=>`<section class="band info"><h2>Gut zu wissen</h2>${faq('Was ist im Preis enthalten?','Frühstück, Zugang zu Pool und Sauna sowie die geführten Wanderungen sind im Zimmerpreis enthalten. Für das Abendmenü berechnen wir 45 € pro Gast und Nacht.')}${faq('Wann kann ich anreisen?','Ihr Zimmer ist ab 15 Uhr für Sie bereit. Am Abreisetag bitten wir Sie, das Zimmer bis 11 Uhr freizugeben.')}${faq('Wie funktioniert die Buchung?','Wählen Sie Reisedaten, Personenzahl und Zimmer. Die Demo zeigt den Gesamtpreis an, erzeugt aber keine echte Reservierung.')}</section>`;
function rivaHome(){
 app.innerHTML=`<section class="hero">${img('riva','Berghotel mit Pool vor den Dolomiten','backdrop',true)}
 <div class="copy"><p class="eyebrow">Alpine Retreat &nbsp; / &nbsp; Südtirol</p><h1>Über den<br><em>Wolken.</em></h1>${link('suiten','Zimmer entdecken','text')}</div>
 <form class="search">${dates()}<button class="btn">Aufenthalt planen</button></form></section>
 <section class="band reveal"><div class="row"><h2>Zimmer &amp; Suiten</h2>${link('suiten','Alle Zimmer','text')}</div>${roomCards()}</section>
 <section class="band forest reveal"><div class="split">${img('room3','Beleuchteter Innenpool')}<div><p class="eyebrow">Spa & Natur</p><h2>Die Zeit<br><em>vergessen.</em></h2><p>Ein Bad am Morgen, ein Weg durch den Wald, ein langer Abend am Kamin. Entdecken Sie Ihren eigenen Rhythmus in den Dolomiten.</p>${link('erleben','Das Haus erleben')}</div></div></section>${includes()}`;
 connect(()=>{});$('form').onsubmit=e=>{e.preventDefault();location.hash='planen'};
}
function single(id){
 const r=rooms[id];stay.id=id;
 app.innerHTML=`<section class="page split single">${img('room'+id,r.name,'',true)}<div><p class="eyebrow">${r.size} m² · Bis zu ${r.max} Gäste</p><h1>${r.name}</h1><p>${r.detail}</p><p>${r.features}</p><div class="facts">Pro Nacht <b>${euro(r.rate)}</b></div>
 ${stay.guests>r.max?'<p>Für dieses Zimmer bitte die Gästezahl reduzieren oder ein größeres Zimmer wählen.</p>':''}
 <div class="pair">${link('planen','Aufenthalt planen')}${link('suiten','Alle Zimmer','text')}</div></div></section>${includes()}`;
}
function booking(){
 app.innerHTML=`<section class="page"><p class="eyebrow">Riva · Reiseplanung</p><h1>Ihr Aufenthalt</h1>
 <form class="booking"><div><div class="fields">${dates()}</div><h3>Zimmer wählen</h3><div id="rooms"></div>
 <label class="meal"><input type="checkbox" id="meal" ${stay.dinner?'checked':''}>Abendmenü · 45 € pro Gast und Nacht</label></div>
 <aside><div id="summary" aria-live="polite"></div>${note}<button class="btn">Buchung simulieren</button></aside></form></section>`;
 function update(valid=true){
 $('aside button').disabled=!valid;
 if(!valid){$('#summary').textContent='Bitte geben Sie gültige Reisedaten ein.';return}
 if(rooms[stay.id].max<stay.guests)stay.id=rooms.findIndex(r=>r.max>=stay.guests);
 $('#rooms').innerHTML=rooms.map((r,i)=>`<label class="option"><input type="radio" name="room" value="${i}" ${stay.id===i?'checked':''} ${stay.guests>r.max?'disabled':''}>${img('room'+i)}<span>${r.name}<small>Bis ${r.max} Gäste · ${euro(r.rate)} / Nacht</small></span></label>`).join('');
 $$('[name=room]').forEach(x=>x.onchange=()=>{stay.id=+x.value;summary()});summary();
 }
 function summary(){
 const r=rooms[stay.id],n=(Date.parse(stay.to)-Date.parse(stay.from))/86400000,amount=r.rate*n,food=stay.dinner?45*stay.guests*n:0;
 $('#summary').innerHTML=`<h3>${r.name}</h3><p>${fmt(stay.from)} – ${fmt(stay.to)}<br>${stay.guests} ${stay.guests===1?'Gast':'Gäste'} · Frühstück & Spa inklusive</p>
 <div class="facts">${n} ${n===1?'Nacht':'Nächte'} × ${euro(r.rate)}<b>${euro(amount)}</b></div>
 ${food?'<div class="facts">Abendmenü<b>'+euro(food)+'</b></div>':''}<div class="facts">Gesamtpreis<strong>${euro(amount+food)}</strong></div>`;
 }
 connect(update);update();
 $('#meal').onchange=e=>{stay.dinner=e.target.checked;if(!$('aside button').disabled)summary()};
 $('form').onsubmit=e=>{e.preventDefault();app.innerHTML=`<section class="page split">${img('room'+stay.id,rooms[stay.id].name)}<div><p class="eyebrow">Buchung simuliert</p><h1>Ihre Reise</h1>${$('#summary').innerHTML}<p>Dies ist eine Testbuchung. Es wurde kein Zimmer reserviert.</p>${link('start','Zur Startseite')}</div></section>`;scrollTo(0,0)};
}
launch({name:'Riva Alpine Retreat',logo:icon('M1 18L9 5l8 13M12 10l3-5 8 13M6 18l3-5 3 5',37)+'RIVA',links:[['start','Hotel'],['suiten','Zimmer & Suiten'],['erleben','Erlebnisse']],action:link('planen','Buchen'),info:'Alpine Retreat · Südtirol',render:(page,id)=>{
 if(page==='planen')booking();
 else if(page==='zimmer')single(rooms[id]?id:0);
 else if(page==='suiten')app.innerHTML=`<section class="page"><p class="eyebrow">Mit Frühstück & Spa</p><h1>Zimmer & Suiten</h1>${roomCards()}</section>${includes()}`;
 else if(page==='erleben')app.innerHTML=`<section class="page"><h1>Ein Tag im Riva</h1>${experiences()}${link('planen','Aufenthalt planen')}</section>`;
 else rivaHome();
}});
