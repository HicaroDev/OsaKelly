"use strict";
const menu=document.querySelector('#menu'),links=document.querySelector('#navlinks');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const target=Date.parse('2027-01-10T10:00:00+01:00');function tick(){const t=Math.max(0,Math.floor((target-Date.now())/1000));for(const [id,n] of [['days',Math.floor(t/86400)],['hours',Math.floor(t/3600)%24],['minutes',Math.floor(t/60)%60],['seconds',t%60]])document.getElementById(id).textContent=String(n).padStart(2,'0')}tick();setInterval(tick,1000);
document.querySelector('#reserve').addEventListener('click',()=>document.querySelector('#info').showModal());
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.05});document.querySelectorAll('.section .wrap').forEach(el=>{el.classList.add('reveal');observer.observe(el)});document.documentElement.classList.add('js-motion');}
