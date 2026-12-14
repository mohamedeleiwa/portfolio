const app = document.querySelector('#app');
const caseId = new URLSearchParams(location.search).get('project');
const euro = new Intl.NumberFormat('de-DE', {style:'currency',currency:'EUR',maximumFractionDigits:0});
function layout(title, type, description, left, right) {
  document.title = title + ' | Mohamed Eleiwa';
  app.innerHTML = '<div class="intro"><small>Frontend-Studie · '+type+'</small><h1>'+title+'</h1><p>'+description+'</p></div><div class="layout"><section class="panel">'+left+'</section><section class="panel">'+right+'</section></div>';
}
if (caseId === 'puls') {
  document.documentElement.style.cssText='--accent:#e0c3ff;--bg:#171122;--panel:#2b2040;--line:#625474';
  const workouts = ['Mobilität · 15 Min.', 'Kraft · 35 Min.', 'Ausdauer · 25 Min.', 'Regeneration · 10 Min.'];
  layout('Puls','Training','Eine Wochenübersicht, in der du Einheiten abhaken und deinen Fortschritt verfolgen kannst. Der Stand bleibt in diesem Browser gespeichert.',
    '<h2>Deine Einheiten</h2><div class="rows" id="workouts"></div>',
    '<h2>Wochenfortschritt</h2><output id="count" class="total" aria-live="polite"></output><progress id="progress" max="4" value="0" aria-label="Abgeschlossene Einheiten"></progress><p><button id="reset">Woche zurücksetzen</button></p>');
  const completed = new Set();
  try { for (const index of JSON.parse(localStorage.getItem('eleiwa-puls') || '[]')) if (workouts[index]) completed.add(index); } catch {}
  const rows = document.querySelector('#workouts');
  workouts.forEach((name,index) => {
    const row = document.createElement('label');
    row.className='row';
    const checkbox = document.createElement('input');
    checkbox.type='checkbox';
    checkbox.checked=completed.has(index);
    row.append(name,checkbox);
    rows.append(row);
    checkbox.addEventListener('change',()=>{
      if (checkbox.checked) completed.add(index); else completed.delete(index);
      update();
    });
  });
  function update() {
    document.querySelector('#count').textContent=completed.size+' / '+workouts.length;
    document.querySelector('#progress').value=completed.size;
    try {localStorage.setItem('eleiwa-puls',JSON.stringify([...completed]));} catch {}
  }
  document.querySelector('#reset').onclick=()=>{
    completed.clear();
    rows.querySelectorAll('input').forEach(input=>input.checked=false);
    update();
  };
  update();
} else if (caseId === 'termin') {
  document.documentElement.style.cssText='--accent:#96f0e2;--bg:#0e2021;--panel:#163237;--line:#47666b';
  layout('Terminfenster','Buchungsoberfläche','Ein kurzer Buchungsablauf mit frei wählbarem Zeitfenster. Die Demo löst keine echte Buchung aus.',
    '<h2>Zeitfenster wählen</h2><label>Tag <select id="day"><option>Montag</option><option>Mittwoch</option><option>Freitag</option></select></label><div class="slots" id="slots"></div>',
    '<h2>Zusammenfassung</h2><p id="choice" aria-live="polite">Wähle eine Uhrzeit.</p><button id="confirm" hidden>Auswahl bestätigen</button>');
  const day=document.querySelector('#day'), slots=document.querySelector('#slots'), choice=document.querySelector('#choice'), confirm=document.querySelector('#confirm');
  let selected='';
  function render() {
    slots.replaceChildren();
    selected='';
    choice.textContent='Wähle eine Uhrzeit.';
    confirm.hidden=true;
    const times=[['09:30','11:00','14:15'],['10:00','12:30','16:00'],['08:30','10:15','13:30']][day.selectedIndex];
    times.forEach(time=>{
      const button=document.createElement('button');
      button.textContent=time;
      button.setAttribute('aria-pressed','false');
      slots.append(button);
      button.onclick=()=>{
        selected=time;
        slots.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
        choice.textContent=day.value+', '+time+' Uhr';
        confirm.hidden=false;
      };
    });
  }
  day.onchange=render;
  confirm.onclick=()=>{
    choice.textContent='Demo-Auswahl bestätigt · '+day.value+', '+selected+' Uhr';
    confirm.hidden=true;
  };
  render();
} else {
  document.documentElement.style.cssText='--accent:#ffd2a4;--bg:#241612;--panel:#39251e;--line:#73574a';
  layout('Raumplan','Renovierungsrechner','Fläche und Leistungen auswählen und sofort eine Beispielkalkulation sehen. Die Werte dienen zur Demonstration der Oberfläche.',
    '<h2>Projekt konfigurieren</h2><label for="area">Fläche · <output id="meters">40</output> m²</label><input id="area" type="range" min="10" max="180" value="40"><div class="rows"><label><input type="checkbox" value="15" checked> Wände streichen</label><label><input type="checkbox" value="22"> Boden erneuern</label><label><input type="checkbox" value="8"> Abschlussreinigung</label></div>',
    '<h2>Beispielkosten</h2><output id="total" class="total" aria-live="polite"></output><div class="rows" id="breakdown"></div>');
  const area=document.querySelector('#area');
  const tasks=[...app.querySelectorAll('input[type=checkbox]')];
  function calculate() {
    const meters=Number(area.value);
    document.querySelector('#meters').textContent=meters;
    const items=document.querySelector('#breakdown');
    items.replaceChildren();
    let sum=0;
    for(const input of tasks.filter(task=>task.checked)){
      const price=meters*Number(input.value);
      sum+=price;
      const row=document.createElement('p');
      row.className='row';
      row.textContent=input.parentElement.textContent.trim()+' · '+euro.format(price);
      items.append(row);
    }
    document.querySelector('#total').textContent=euro.format(sum);
  }
  app.addEventListener('input',calculate);
  calculate();
}
