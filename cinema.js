const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const slides=[
['Frontend-Entwickler & Webdesigner','Mohamed<br>Eleiwa<span>.</span>','#projekte','Projekte ansehen'],
['E-Commerce · Running','VOLT<br>Running','volt.html','Shop ansehen'],
['Hotellerie · Dolomiten','Riva<br>Retreat','riva.html','Hotel entdecken'],
['Gastronomie · Stuttgart','Sora<br>Dining','sora.html','Restaurant ansehen']];
const buttons=[...document.querySelectorAll('.film button')];
buttons.forEach((b,i)=>b.onclick=()=>{
  const [tag,title,url,label]=slides[i];
  $('.hero').dataset.slide=i;
  $('.tag').textContent=tag;$('h1').innerHTML=title;$('.cta').href=url;$('.cta b').textContent=label;
  buttons.forEach((el,j)=>{el.setAttribute('aria-pressed',j===i);$('.land').children[j].classList.toggle('on',i===j)});
  if(!reduced) $('.lead').animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0'}],{duration:480,easing:'ease-out'});
});
const clock=()=>{$('time').textContent=new Date().toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'})+' Uhr'};
clock();setInterval(clock,10000);
if(!reduced){
 if(window.gsap && window.ScrollTrigger){
   gsap.registerPlugin(ScrollTrigger);
   gsap.from('.lead>*',{y:24,opacity:0,stagger:.09,duration:.85,ease:'power3.out',clearProps:'all'});
   gsap.to('.land',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
   document.querySelectorAll('article').forEach(item=>{
     gsap.from(item.querySelector('.cover'),{clipPath:'inset(5% 7% round 14px)',ease:'none',scrollTrigger:{trigger:item,start:'top bottom',end:'top 42%',scrub:.45}});
   });
 }
 if(location.protocol!=='file:' && document.createElement('canvas').getContext('webgl2')) import('./three.module.js').then(embers).catch(()=>{});
}
function embers(T){
 const stage=$('.orbit'), renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,10);
 camera.position.z=2;stage.append(renderer.domElement);
 new ResizeObserver(()=>renderer.setSize(stage.clientWidth,stage.clientHeight,false)).observe(stage);
 const geo=new T.BufferGeometry(),pts=Array.from({length:220},()=>[Math.random()*2-1,Math.random()*2-1,Math.random()]).flat();
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 const mat=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},x:{value:0}},vertexShader:`
 uniform float t,x;varying float a;void main(){vec3 p=position;p.y=mod(p.y+1.+t*(.03+.04*p.z),2.)-1.;p.x+=.04*sin(t*.4+p.z*25.)+x*p.z*.06;gl_Position=vec4(p.xy,0.,1.);gl_PointSize=1.+p.z*2.;a=(.35+.3*sin(t+p.z*43.))*smoothstep(-.4,.6,p.x);}`,
 fragmentShader:`varying float a;void main(){gl_FragColor=vec4(1.,.53,.22,a*(1.-smoothstep(.15,.5,length(gl_PointCoord-.5))));}`});
 scene.add(new T.Points(geo,mat));let target=0;
 $('.hero').onpointermove=e=>target=e.clientX/innerWidth-.5;
 renderer.setAnimationLoop(time=>{if(scrollY>stage.clientHeight||document.hidden)return;mat.uniforms.t.value=time*.001;mat.uniforms.x.value+=(target-mat.uniforms.x.value)*.04;renderer.render(scene,camera)});
}
if(!reduced && matchMedia('(pointer:fine)').matches && window.gsap){
 document.querySelectorAll('.cover').forEach(el=>{
  const label=document.createElement('span');
  label.className='hover';label.setAttribute('aria-hidden','true');label.textContent='Öffnen';el.append(label);
  const x=gsap.quickTo(label,'x',{duration:.2}),y=gsap.quickTo(label,'y',{duration:.2});
  el.addEventListener('pointermove',ev=>{
   const rect=el.getBoundingClientRect();x(ev.clientX-rect.left-46);y(ev.clientY-rect.top-46);
  });
 });
}
