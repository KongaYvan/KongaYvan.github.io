// nav
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>10),{passive:true});

// apparition au défilement
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// terminal : alertes réelles du lab (identifiants de règles Wazuh)
const lines=window.TERM_LINES||[];
const term=document.getElementById('term');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
lines.forEach(([h])=>{const d=document.createElement('div');d.className='tl';d.innerHTML=h;term.appendChild(d)});
const tls=[...term.children];
if(reduce){tls.forEach(t=>t.classList.add('on'))}
else{tls.forEach((t,i)=>setTimeout(()=>t.classList.add('on'),400+i*520))}

// visionneuse
const lb=document.getElementById('lb'),lbImg=lb.querySelector('img'),lbCap=lb.querySelector('p');
document.querySelectorAll('[data-lb]').forEach(el=>el.addEventListener('click',()=>{
  lbImg.src=el.dataset.lb;lbImg.alt=el.dataset.cap||'';lbCap.textContent=el.dataset.cap||'';
  lbImg.style.background=el.dataset.lb.endsWith('.svg')?'#fff':'transparent';lb.classList.add('open')}));
lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
