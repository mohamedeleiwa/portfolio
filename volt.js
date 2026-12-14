const products=[
 ['Vector 01','Silber / Volt','Straße',169,'Eine federnde Sohle und leichtes Mesh für schnelle Runden auf Asphalt. Reflektierende Einsätze setzen im Abendlicht Akzente.',238,8],
 ['Drift Core','Graphit / Kreide','Straße',139,'Ein ruhiger Abrollpunkt und eine weiche Fersenkappe begleiten dich auf langen, gleichmäßigen Läufen.',265,10],
 ['Ridge X','Lava / Schwarz','Trail',189,'Tiefes Profil für lose Böden. Die verstärkte Zehenpartie schützt das Mesh auf felsigen Passagen.',295,6],
 ['Flux Pro','Kobaltblau','Wettkampf',209,'Ein reduziertes Obermaterial und die gewölbte Sohlenform sind auf schnelle Tempowechsel ausgelegt.',198,6],
 ['Halo Air','Elfenbein','Straße',129,'Viel Platz im Vorfuß und eine weiche Dämpfung für entspannte Kilometer und den Weg durch die Stadt.',245,8],
 ['Ridge Moss','Moos / Sand','Trail',179,'Die griffige Gummisohle wechselt mühelos vom Waldweg auf Schotter. Mit gepolsterter Zunge und festem Fersensitz.',284,6]
].map(([name,color,type,price,copy,grams,drop],id)=>({name,color,type,price,copy,grams,drop,id}));
const bagIcon=icon('M4 7h16l1 14H3L4 7zm4 2V6a4 4 0 0 1 8 0v3');
let bag=get('volt-cart',[]),category='Alle',order=0;
function count(){
 $('#qty').textContent=bag.reduce((n,x)=>n+x.n,0);set('volt-cart',bag);
}
const item=p=>`<a href="#modell/${p.id}"><div class="frame">${img('shoe'+p.id,p.name+' in '+p.color)}</div><div class="row"><h3>${p.name}</h3><b>${euro(p.price)}</b></div><p>${p.type} · ${p.color}</p></a>`;
function shop(){
 app.innerHTML=`<section class="page"><p class="eyebrow">VOLT / Performance</p><h1>Kollektion</h1><div class="row filters"><div class="tabs">${['Alle','Straße','Trail','Wettkampf'].map(c=>`<button aria-pressed="${c===category}">${c}</button>`).join('')}</div>
 <select aria-label="Sortierung" id="sort">${options(['Empfohlen','Preis aufsteigend','Preis absteigend'],order)}</select></div><div class="cards" id="list"></div></section>`;
 function filter(){
 let result=products.filter(p=>category==='Alle'||p.type===category);
 if(order)result.sort((a,b)=>(a.price-b.price)*(order===1?1:-1));
 $('#list').innerHTML=result.map(item).join('');
 $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',category===b.textContent));
 }
 $$('.tabs button').forEach(b=>b.onclick=()=>{category=b.textContent;filter()});
 $('#sort').onchange=e=>{order=+e.target.value;filter()};filter();
}
function detail(p){
 app.innerHTML=`<section class="page product"><div class="split"><div>${link('shop','Alle Modelle','text')}${img('shoe'+p.id,p.name,'focus',true)}</div><div><p class="eyebrow">${p.type} / Unisex</p><h1>${p.name}</h1>
 <div class="row"><span>${p.color}</span><b>${euro(p.price)}</b></div><p>${p.copy}</p>
 <form><fieldset><legend>Größe wählen · EU</legend><div class="sizes">${Array.from({length:11},(_,i)=>`<label><input type="radio" name="size" value="${36+i}" required><span>${36+i}</span></label>`).join('')}</div></fieldset>
 <button class="btn">${bagIcon} In den Warenkorb</button></form>
 ${faq('Laufprofil',p.grams+' g pro Schuh in Größe 42 · '+p.drop+' mm Sprengung · Einsatzbereich '+p.type+'.')}
 ${faq('Größenhilfe','Miss deinen Fuß von der Ferse bis zum längsten Zeh. Als Orientierung für diese Kollektion entspricht EU 38 etwa 24 cm, EU 41 etwa 26 cm und EU 44 etwa 28 cm.')}
 ${faq('Versand und Rückgabe','Kostenloser Standardversand innerhalb Deutschlands. In dieser Demo werden keine Artikel verschickt.')}
 </div></div></section><section class="band light reveal"><h2>Auch im Rennen</h2><div class="cards">${products.filter(x=>x.id!==p.id).slice(0,3).map(item).join('')}</div></section>`;
 $('form').onsubmit=e=>{e.preventDefault();const size=+new FormData(e.target).get('size');let x=bag.find(x=>x.id===p.id&&x.size===size);if(x)x.n++;else bag.push({id:p.id,n:1,size});count();location.hash='tasche'};
}
function basket(checkout=false){
 if(!bag.length){app.innerHTML=`<section class="page"><h1>Dein Warenkorb<br>ist leer.</h1><div class="pair">${link('shop','Schuhe entdecken')}</div></section>`;return}
 const total=bag.reduce((n,x)=>n+x.n*products[x.id].price,0);
 app.innerHTML=`<section class="page"><h1>${checkout?'Kasse':'Warenkorb'}</h1><div class="cart"><div>${bag.map(({id,n,size},i)=>{
 const p=products[id];return `<div class="line">${img('shoe'+id,p.name)}<div><a href="#modell/${id}"><h3>${p.name}</h3></a>EU ${size} · ${euro(p.price)}${checkout?' × '+n:`<div class="step"><button aria-label="Weniger ${p.name}" data-i="${i}" data-d="-1" ${n===1?'disabled':''}>−</button>${n}<button aria-label="Mehr ${p.name}" data-i="${i}" data-d="1">+</button></div><button class="del" data-i="${i}" data-d="0">Entfernen</button>`}</div><b>${euro(p.price*n)}</b></div>`}).join('')}
 ${checkout?link('tasche','Warenkorb ändern','text'):link('shop','Weiter einkaufen','text')}</div>
 <aside><h3>Zusammenfassung</h3><div class="facts">Artikel<b>${euro(total)}</b></div>
 ${checkout?field('Lieferung',`<select id="delivery"><option value="0">Standard · kostenlos</option><option value="9">Express · 9 €</option></select>`):'<div class="facts">Standardversand<b>Kostenlos</b></div>'}
 <div class="facts">Gesamt<b id="cost">${euro(total)}</b></div>${note}
 ${checkout?'<button id="finish" class="btn">Testbestellung abschließen</button>':link('kasse','Zur Kasse')}</aside></div></section>`;
 $$('.line button').forEach(b=>b.onclick=()=>{const {i,d}=b.dataset;if(+d)bag[i].n+=+d;else bag.splice(+i,1);count();basket()});
 if(checkout){
 $('#delivery').onchange=e=>$('#cost').textContent=euro(total+(+e.target.value));
 $('#finish').onclick=()=>{const amount=$('#cost').textContent;bag=[];count();app.innerHTML=`<section class="page"><p class="eyebrow">VOLT / Demo</p><h1>Ziellinie erreicht.</h1><p>Deine Testbestellung über ${amount} ist abgeschlossen. Es erfolgt keine Zahlung oder Lieferung.</p>${link('shop','Zur Kollektion')}</section>`;scrollTo(0,0)};
 }
}
function voltHome(){
 app.innerHTML=`<section class="hero">${img('volt','Silberner Performance-Laufschuh','backdrop',true)}
 <div class="copy"><p class="eyebrow">VOLT Performance Running</p><h1>Run<br><em>loud.</em></h1>${link('modell/0','Vector 01 entdecken')}</div>
 <div class="caption"><b>Vector 01</b>Silber / Volt &nbsp; · &nbsp; 169 €</div></section>
 <div class="ticker" aria-hidden="true">${'<span>VOLT RUNNING &nbsp; ✦ &nbsp; ROAD &nbsp; ✦ &nbsp; TRAIL &nbsp; ✦ &nbsp; RACE &nbsp; ✦ &nbsp; </span>'.repeat(6)}</div>
 <section class="band reveal"><div class="row"><h2>Im Fokus</h2>${link('shop','Alle Modelle','text')}</div><div class="cards">${products.slice(0,3).map(item).join('')}</div></section>
 <section class="band finder reveal"><p class="eyebrow">Schuhfinder</p><h2>Wo läufst du?</h2><div class="pair">${['Straße','Trail','Wettkampf'].map(c=>`<button class="btn" data-cat="${c}">${c}</button>`).join('')}</div></section>`;
 $$('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;location.hash='shop'});
}
launch({name:'VOLT',logo:'<i></i>VOLT',links:[['start','Start'],['shop','Kollektion'],['modell/0','Vector 01']],action:link('tasche',bagIcon+'<span>Warenkorb</span> (<b id="qty">0</b>)','bag'),info:'Performance Running',render:(page,id)=>{
 count();
 if(page==='shop')shop();else if(page==='modell')detail(products[id]||products[0]);else if(page==='tasche'||page==='kasse')basket(page==='kasse');else voltHome();
}});
