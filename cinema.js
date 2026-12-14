import * as THREE from './three.module.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && window.gsap && window.ScrollTrigger) {
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero h1, .hero p, .hero .button', {
    y: 30, opacity: 0, stagger: .13, duration: .9, ease: 'power3.out'
  });
  document.querySelectorAll('article').forEach(project => {
    const title = project.querySelectorAll('.device');
    gsap.fromTo(title, {scale: .84, yPercent: 14}, {
      scale: 1, yPercent: 0, ease: 'none',
      scrollTrigger: {trigger: project, start: 'top 95%', end: 'bottom 28%', scrub: .6}
    });
    gsap.from(project.querySelector('h3'), {
      y: 18, opacity: 0, duration: .55,
      scrollTrigger: {trigger: project, start: 'top 72%', once: true}
    });
  });
  if (matchMedia('(pointer: fine)').matches) {
    const cursor = document.querySelector('#cursor');
    const moveX = gsap.quickTo(cursor, 'x', {duration: .2});
    const moveY = gsap.quickTo(cursor, 'y', {duration: .2});
    addEventListener('pointermove', event => {
      cursor.classList.add('active');
      cursor.classList.toggle('over', !!event.target.closest('a, article'));
      moveX(event.clientX - 12);
      moveY(event.clientY - 12);
    });
    document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('active'));
  }
  try {
    const stage = document.querySelector('.orbit');
    const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    stage.append(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42,1,.1,100);
    camera.position.z = 8.5;
    const positions = [];
    for(let i=0;i<3200;i++){
      const angle=i*.078;
      const radius=1.45+Math.random()*.95;
      positions.push(Math.cos(angle)*radius,Math.sin(angle)*radius,(Math.random()-.5)*1.6+Math.sin(angle*3)*.65);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    const cloud = new THREE.Points(geometry,new THREE.PointsMaterial({color:0xdbadff,size:.038,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));
    scene.add(cloud);
    const resize = () => {
      camera.aspect = stage.clientWidth / Math.max(stage.clientHeight,1);
      cloud.position.x = camera.aspect > 1 ? 2 : .65;
      camera.updateProjectionMatrix();
      renderer.setSize(stage.clientWidth,stage.clientHeight,false);
    };
    new ResizeObserver(resize).observe(stage);
    resize();
    let visible = true;
    new IntersectionObserver(([entry]) => {visible=entry.isIntersecting}).observe(stage);
    let pointer = 0;
    stage.parentElement.addEventListener('pointermove',event => {pointer=event.clientX/innerWidth-.5});
    renderer.setAnimationLoop(time => {
      if(!visible || document.hidden || reduced.matches)return;
      cloud.rotation.x = .55 + Math.sin(time*.0003)*.27;
      cloud.rotation.y += (.4+pointer*.65-cloud.rotation.y)*.035;
      cloud.rotation.z = time*.000095 + Math.min(scrollY/1800,1)*.65;
      renderer.render(scene,camera);
    });
  } catch {
    // The CSS backdrop remains visible without WebGL.
  }
}
