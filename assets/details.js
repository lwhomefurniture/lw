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
