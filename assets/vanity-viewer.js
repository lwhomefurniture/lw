(()=>{
 const $=s=>document.querySelector(s), hero=$('#hero'), dialog=$('dialog'), large=$('dialog img'), thumbs=[...document.querySelectorAll('.strip button')], count=$('#count')
 let current=0
 function select(n){
  current=(n+thumbs.length)%thumbs.length
  const btn=thumbs[current], pic=btn.firstElementChild
  for (const b of thumbs)b.setAttribute('aria-pressed',String(b===btn))
  hero.src=pic.src
  hero.alt=pic.alt
  count.textContent=(current+1)+' / '+thumbs.length
  if(dialog.open){large.src=pic.src;large.alt=pic.alt;large.classList.remove('full');$('.zoom').textContent='Zoom in';$('.position').textContent=count.textContent}
 }
 thumbs.forEach((b,i)=>b.onclick=()=>select(i))
 function openPhoto(i){dialog.showModal();select(i);document.body.style.overflow='hidden'}
 $('.stage').onclick=()=>openPhoto(current)
 document.querySelectorAll('.details button').forEach(b=>b.onclick=()=>openPhoto(+b.dataset.index))
 dialog.onclose=()=>document.body.style.overflow=''
 $('.close').onclick=()=>dialog.close()
 $('.zoom').onclick=()=>{$('.zoom').textContent=large.classList.toggle('full')?'Fit image':'Zoom in'}
 document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>select(current+Number(b.dataset.step)))
 document.addEventListener('keydown',e=>{if(dialog.open||e.target.closest('.gallery')){if(e.key==='ArrowLeft')select(current-1);if(e.key==='ArrowRight')select(current+1)}})
 for(const el of [hero,large]){
  let x,y
  el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
  el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(!el.classList.contains('full')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))select(current+(dx<0?1:-1))}
 }
})()
;(()=>{
 const model=document.querySelector('article .label').textContent.trim()
 const option=model.startsWith('LWVNER-')?'Plywood with wood veneer':model.startsWith('LWPT-')?'Painted plywood':''
 if(option){
  const row=document.createElement('div')
  row.innerHTML='<dt>Cabinet option</dt><dd>'+option+' · confirm with your quote</dd>'
  document.querySelector('article dl div:nth-child(3)').after(row)
 }
})()
