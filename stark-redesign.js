/* STARK V2 — consistent lightweight inline SVG icon set.
   No external library/network dependency. Presentation only. */
(()=>{
  const icons={
    home:'<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h18M16 14h2"/>',
    assets:'<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/>',
    settings:'<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/>',
    search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    income:'<path d="M12 19V5M6 11l6-6 6 6"/>',
    expense:'<path d="M12 5v14M6 13l6 6 6-6"/>',
    payment:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    invest:'<path d="M4 17 9 12l3 3 8-9"/><path d="M14 6h6v6"/>'
  };
  const svg=(name)=>`<svg class="stark-svg" viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.list}</svg>`;
  const replace=(el,name)=>{if(el&&!el.querySelector('.stark-svg'))el.innerHTML=svg(name)};
  function apply(){
    document.querySelectorAll('.bottomnav [data-page]').forEach(el=>{
      const key=el.dataset.page;
      const b=el.querySelector('b');
      replace(b,key==='home'?'home':key==='activity'?'list':key==='plan'?'wallet':key==='assets'?'assets':'settings');
    });
    const plus=document.querySelector('.bottomnav .plus');
    if(plus)replace(plus,'plus');
    document.querySelectorAll('.quick').forEach(el=>{
      const target=el.querySelector('.quickicon');
      const name=el.classList.contains('income')?'income':el.classList.contains('payment')?'payment':el.classList.contains('invest')?'invest':'expense';
      replace(target,name);
    });
    document.querySelectorAll('.txicon').forEach(el=>{
      const name=el.classList.contains('inc')?'income':el.classList.contains('pay')?'payment':el.classList.contains('inv')?'invest':'expense';
      replace(el,name);
    });
    const search=document.querySelector('.searchbox>span'); replace(search,'search');
    const settings=document.querySelector('.headbtn'); if(settings&&!settings.querySelector('.stark-svg'))settings.insertAdjacentHTML('afterbegin',svg('settings'));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);
  else apply();
  const mo=new MutationObserver(()=>apply());
  mo.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('pageshow',apply);
})();
