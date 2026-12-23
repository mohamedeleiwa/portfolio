const roles={
 frontend:{lead:'Ich bin <strong>Mohamed Eleiwa</strong>, Frontend-Entwickler & Webdesigner bei Stuttgart. Ich baue interaktive Shop-, Buchungs- und Service-Erlebnisse — schnell, responsive und bis ins Detail durchdacht.',note:'Für Frontend-Rollen: JavaScript-Logik, Zustandsverwaltung, Formulare, Performance und Animation stehen im Vordergrund.'},
 design:{lead:'Ich bin <strong>Mohamed Eleiwa</strong>, Webdesigner & Frontend-Entwickler bei Stuttgart. Ich gestalte Websites als geführte Erlebnisse — mit klarer Hierarchie, starker Typografie und Abläufen, die Besucher ans Ziel bringen.',note:'Für Webdesign-Rollen: Konzept, visuelle Sprache, UX-Entscheidungen und die Umsetzung bis zur Live-Demo stehen im Vordergrund.'},
 automation:{lead:'Ich bin <strong>Mohamed Eleiwa</strong>, Frontend-Entwickler mit Fokus auf digitale Abläufe. Ich verbinde Websites, Buchungen und Serviceprozesse — und entwickle mich gezielt in Richtung KI-Automation und Systemintegration.',note:'Für KI-Automation: Prozesslogik, Regeln, Zustände und die ehrlich gekennzeichnete Automation-Simulation stehen im Vordergrund.'}
};
const lead=document.querySelector('#roleLead'),note=document.querySelector('#roleNote');
document.querySelectorAll('[data-role]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-role]').forEach(b=>b.setAttribute('aria-selected',String(b===btn)));
 const role=roles[btn.dataset.role];lead.innerHTML=role.lead;note.textContent=role.note;
 document.querySelectorAll('.case').forEach(card=>{card.style.opacity=card.dataset.tags.includes(btn.dataset.role)?'1':'.42'});
}));
const steps=[
 ['Reservierung erfassen','Der Gast wählt Datum, Uhrzeit und Personenzahl. Die Oberfläche verhindert ungültige Kombinationen, bevor sie entstehen.'],
 ['Regeln prüfen','Ruhetage, Kapazität und besondere Plätze werden automatisch geprüft. Bei einem Konflikt bekommt der Gast sofort eine Alternative.'],
 ['Bestätigung senden','Nach erfolgreicher Prüfung gehen Bestätigung und Kalendereintrag an den Gast; das Team sieht die Reservierung im System.'],
 ['Erinnerung auslösen','Vor dem Besuch erinnert das System an den Termin und bietet eine einfache Möglichkeit zur Änderung oder Absage.'],
 ['CRM aktualisieren','Kontakt, Besuch und Feedback werden strukturiert gespeichert — für besseren Service beim nächsten Mal.']
];
const flowButtons=[...document.querySelectorAll('.flow-step')],flowTitle=document.querySelector('#flowTitle'),flowText=document.querySelector('#flowText'),flowStatus=document.querySelector('#flowStatus');
let timer;
function setStep(i,status='Schritt '+(i+1)+' von 5'){
 flowButtons.forEach((b,j)=>{b.classList.toggle('active',j===i);b.classList.toggle('done',j<i)});
 flowTitle.textContent=steps[i][0];flowText.textContent=steps[i][1];flowStatus.textContent=status;
}
flowButtons.forEach((b,i)=>b.addEventListener('click',()=>{clearInterval(timer);setStep(i)}));
document.querySelector('#flowRun').addEventListener('click',()=>{
 clearInterval(timer);let i=0;setStep(0,'Simulation läuft');
 timer=setInterval(()=>{i++;if(i>=steps.length){clearInterval(timer);flowButtons.forEach(b=>{b.classList.remove('active');b.classList.add('done')});flowStatus.textContent='Abgeschlossen';flowTitle.textContent='Ein Ablauf. Keine verlorenen Daten.';flowText.textContent='Genau diese Verbindung aus Oberfläche, Regeln und Folgeprozessen macht aus einer Website ein Arbeitswerkzeug.';return}setStep(i,'Simulation läuft')},1050);
});
const clock=document.querySelector('#clock');
function tick(){clock.textContent=new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Berlin'})+' Uhr'}
tick();setInterval(tick,30000);
document.querySelector('#year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.proof-grid article,.case,.skill-grid article,.quality').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
