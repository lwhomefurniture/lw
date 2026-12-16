(()=>{
 const gallery=document.querySelector('.gallery'), old=document.getElementById('mainPhoto');
 if(gallery){
  const hero=gallery.querySelector('#hero'),link=gallery.querySelector('.mainview'),choices=gallery.querySelectorAll('.views button');
  choices.forEach(btn=>btn.addEventListener('click',()=>{
   hero.src=link.href=btn.querySelector('img').src;
   hero.alt=btn.getAttribute('aria-label');
   choices.forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
  }));
 }
 if(old){
  let link=document.querySelector('.photo-link');
  new MutationObserver(()=>{link.href=old.src}).observe(old,{attributes:true,attributeFilter:['src']});
 }
 if(!window.HTMLDialogElement)return;
 const dlg=document.createElement('dialog');
 dlg.className='lw-viewer';
 dlg.innerHTML='<form method="dialog"><a target="_blank" rel="noopener">Full resolution ↗</a><button>Close ×</button></form><img alt="">';
 dlg.setAttribute('aria-label','Product photo');
 document.body.append(dlg);
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 document.querySelectorAll('a[data-photo]').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const img=dlg.querySelector('img');
  img.src=dlg.querySelector('a').href=a.href;
  img.alt=a.querySelector('img')?.alt||old?.alt||'Product detail';
  dlg.showModal();
 }));
})();
;(()=>{
 const gallery=document.querySelector('.gallery')
 if(!gallery)return
 const buttons=[...gallery.querySelectorAll('.views button')]
 if(buttons.length<2)return
 const viewer=document.querySelector('.lw-viewer'),hero=gallery.querySelector('#hero')
 function step(delta){
   const selected=viewer?.open?viewer.querySelector('img').src:hero.src
   const index=buttons.findIndex(b=>b.querySelector('img').src===selected)
   buttons[(index+delta+buttons.length)%buttons.length].click()
   if(viewer?.open){
     viewer.querySelector('img').src=viewer.querySelector('a').href=hero.src
     viewer.querySelector('img').alt=hero.alt
   }
 }
 if(viewer){
   const nav=document.createElement('div')
   nav.style='display:flex;gap:5px'
   for(const [delta,text,label] of [[-1,'←','Previous photo'],[1,'→','Next photo']]){
     const btn=document.createElement('button')
     btn.type='button';btn.textContent=text;btn.setAttribute('aria-label',label)
     btn.onclick=()=>step(delta);nav.append(btn)
   }
   viewer.querySelector('form button').before(nav)
 }
 document.addEventListener('keydown',e=>{
   if(viewer?.open||gallery.contains(e.target)){
     if(e.key==='ArrowLeft')step(-1)
     if(e.key==='ArrowRight')step(1)
   }
 })
 for(const el of [hero,viewer?.querySelector('img')].filter(Boolean)){
   let x,y
   el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
   el.ontouchend=e=>{
     const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
     if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();step(dx<0?1:-1)}
   }
 }
})()
