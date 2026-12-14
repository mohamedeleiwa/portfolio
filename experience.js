const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)], app=$('#app');
const brand=document.body.className;
const euro=v=>v.toLocaleString('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0});
const icon=(path,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const menuIcon=icon('M2 7h20M2 16h20'), closeIcon=icon('M5 5l14 14M19 5L5 19');
const back=`<a class="toME" href="index.html#${brand}">Portfolio</a>`;
const link=(href,label,style='btn')=>`<a class="${style}" href="#${href}">${label}</a>`;
const img=(file,alt='',cls='',priority=false)=>`<img class="${cls}" src="${file}.webp" alt="${alt}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const field=(label,content)=>`<label>${label}${content}</label>`;
const options=(a,current)=>a.map((n,i)=>`<option value="${i}" ${i===current?'selected':''}>${n}</option>`).join('');
const people=(max,n)=>field('Gäste',`<select id="people">${Array.from({length:max},(_,i)=>`<option value="${i+1}" ${i+1===n?'selected':''}>${i+1} ${i?'Personen':'Person'}</option>`).join('')}</select>`);
const iso=(n=0,date=new Date())=>{const d=typeof date==='string'?new Date(date+'T12:00:00'):new Date(date);d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
const note='<p class="notice">Portfolio-Demo mit Beispieldaten. Es werden keine Daten versendet und keine Zahlungen ausgelöst.</p>';
const faq=(t,p)=>`<details><summary>${t}</summary><p>${p}</p></details>`;
const get=(key,defaultValue)=>{try{return JSON.parse(localStorage.getItem('me-'+key))??defaultValue}catch{return defaultValue}};
const set=(key,v)=>{try{localStorage.setItem('me-'+key,JSON.stringify(v))}catch{}};
let redraw,observer;
function launch({name,logo,links,action,render,info}){
 const home=link('start',logo,'logo');
 const nav=links.map(([url,label])=>link(url,label,'navlink')).join('');
 $('header').innerHTML=home+`<nav id="nav" aria-label="Navigation">${nav}${back}</nav><div class="tools">${action}<button id="toggle" aria-expanded="false" aria-label="Menü" aria-controls="nav">${menuIcon}</button></div>`;
 $('footer').innerHTML=`<div>${home}<p>${info}</p></div><div>${nav}</div><div><a href="index.html#${brand}">Zurück zum Portfolio</a><p>Konzeptprojekt von Mohamed Eleiwa<br>Fiktive Marke · Interaktive Demo</p></div>`;
 const menu=open=>{$('header').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open);$('#toggle').innerHTML=open?closeIcon:menuIcon};
 $('#toggle').onclick=()=>menu(!$('header').classList.contains('open'));
 addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
 document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false);
 const a=e.target.closest('a');if(a&&a.pathname===location.pathname&&a.hash&&a.hash===location.hash){e.preventDefault();redraw()}});
 redraw=()=>{
 const [page='start',id]=location.hash.slice(1).split('/');menu(false);
 document.body.classList.toggle('home',!page||page==='start');
 render(page||'start',/^\d+$/.test(id)?Number(id):0);
 document.title=name+' — '+($('h1')?.innerText.replaceAll('\n',' ')||'Start');
 window.scrollTo(0,0);app.focus({preventScroll:true});
 observer?.disconnect();const obs=observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:0.03});
 $$('.reveal').forEach(el=>obs.observe(el));
 };
 window.addEventListener('hashchange',redraw);redraw();
}
