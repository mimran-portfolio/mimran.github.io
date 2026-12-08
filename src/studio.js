// Finite, progressive motion. The content and real links work before this loads.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const deck = document.querySelector('[data-creative-deck]');
const panels = [...document.querySelectorAll('[data-hero-panel]')];
const selectors = [...document.querySelectorAll('[data-hero-select]')];
let current = 0;
function choose(index) {
  current = (index + panels.length) % panels.length;
  panels.forEach((panel, i) => { panel.hidden = i !== current; });
  selectors.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
  const position = document.querySelector('.board-position');
  if (position) position.textContent = `${String(current + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
  if (!reduced.matches) {
    panels[current].getAnimations().forEach(a => a.cancel());
    panels[current].animate([
      {opacity: .5, transform: 'translate3d(28px, 12px, 0) rotate(2deg) scale(.97)'},
      {opacity: 1, transform: 'translate3d(0,0,0) rotate(0) scale(1)'}
    ], {duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)'});
  }
}
selectors.forEach((button, i) => {
  button.addEventListener('click', () => choose(i));
  button.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? panels.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1);
    choose(next); selectors[current].focus();
  });
});
if (deck) {
  let start, swiped = false, frame;
  deck.addEventListener('pointerdown', e => { if (e.button !== 0) return; start = {x:e.clientX,y:e.clientY}; swiped = false; });
  deck.addEventListener('pointermove', e => {
    if (start && Math.abs(e.clientX-start.x)>45 && Math.abs(e.clientX-start.x)>Math.abs(e.clientY-start.y)*1.5) swiped=true;
    if (start || !fine.matches || reduced.matches || frame) return;
    frame=requestAnimationFrame(() => {
      const rect=deck.getBoundingClientRect();
      deck.style.setProperty('--deck-x',`${(e.clientX-rect.left-rect.width/2)/rect.width*3}deg`);
      deck.style.setProperty('--deck-y',`${-(e.clientY-rect.top-rect.height/2)/rect.height*3}deg`);
      frame=null;
    });
  });
  deck.addEventListener('pointerup', e => { if(start && swiped) choose(current+(e.clientX<start.x?1:-1)); start=null; });
  deck.addEventListener('pointercancel',()=>{start=null;swiped=false;});
  deck.addEventListener('pointerleave',()=>{start=null;deck.style.removeProperty('--deck-x');deck.style.removeProperty('--deck-y');});
  deck.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopPropagation();swiped=false;}},true);
  if (!reduced.matches) deck.animate([{opacity:.5,translate:'0 24px',rotate:'2deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:900,easing:'cubic-bezier(.2,.7,.2,1)'});
}

document.querySelectorAll('[data-guide]').forEach(guide => {
  const pages=[...guide.querySelectorAll('[data-guide-page]')];
  const select=guide.querySelector('[data-guide-select]');
  const prev=guide.querySelector('[data-guide-prev]'),next=guide.querySelector('[data-guide-next]');
  let active=0;
  function show(index) {
    active=Math.max(0,Math.min(pages.length-1,index));
    pages.forEach((page,i)=>{page.hidden=i!==active;});
    select.value=String(active);prev.disabled=active===0;next.disabled=active===pages.length-1;
    guide.querySelector('.guide-status').textContent=`Page ${active+1} of ${pages.length}. Open the image for zoom and full-screen navigation.`;
    if(!reduced.matches)pages[active].animate([{opacity:.65,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
  }
  guide.querySelector('.guide-toolbar').hidden=false;
  guide.classList.add('is-enhanced');
  select.addEventListener('change',()=>show(Number(select.value)));
  prev.addEventListener('click',()=>show(active-1));next.addEventListener('click',()=>show(active+1));
  show(0);
});

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    if(!reduced.matches)entry.target.animate([{opacity:.75,transform:'translate3d(0,22px,0)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});
    observer.unobserve(entry.target);
  });},{threshold:.12});
  document.querySelectorAll('.featured-grid .project-card,.process-grid article,.guide-section').forEach(el=>observer.observe(el));
}
reduced.addEventListener('change',()=>{
  if(reduced.matches){document.getAnimations().forEach(a=>a.cancel());deck?.style.removeProperty('--deck-x');deck?.style.removeProperty('--deck-y');}
});
