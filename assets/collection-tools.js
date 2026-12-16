(()=>{
 const search=document.getElementById('find'), group=document.getElementById('group')
 if(search){
  const items=[...document.querySelectorAll(group?'.items a':'a[data-key]')]
  const clean=str=>str.toLowerCase().normalize('NFKC').replace(/grey/g,'gray')
  const cards=items.map(card=>[card,clean([card.textContent,card.dataset.spec,card.dataset.key].join(' '))])
  function matches(card,text,term){
   if(/^\d{3,4}(?:mm)?$/.test(term)) return parseInt(term,10)===Number(card.dataset.mm)
   if(/^\d{2}(?:in)?$/.test(term)) return parseInt(term,10)===Number(card.dataset.size)
   return text.includes(term)
  }
  function filter(){
   const terms=clean(search.value).replace(/(\d+)\s*(?:mm\b|毫米)/g,'$1mm ').replace(/(\d+)[\s-]*(?:inch(?:es)?\b|in\b|"|英寸|′′)/g,'$1in ').split(/\s+/).filter(Boolean)
   let count=0
   for(const [card,text] of cards){
    card.hidden=!((!group?.value||card.dataset.kind===group.value)&&terms.every(term=>matches(card,text,term)))
    if(!card.hidden) count++
   }
   if(group)document.querySelector('.empty').hidden=count!==0
   document.getElementById(group?'total':'count').textContent=count+(count===1?' design':' designs')
  }
  search.oninput=filter
  if(group){
   group.onchange=filter
   document.querySelector('.empty button').onclick=()=>{search.value='';group.value='';filter();search.focus()}
  }
  filter()
 }
 const fields=document.querySelector('.fields')
 if(!fields)return
 const msg=document.getElementById('message'),status=document.getElementById('status')
 if(document.referrer){
  const source=new URL(document.referrer)
  if(source.origin===location.origin&&source.pathname.startsWith('/products/')&&source.pathname.endsWith('.html')){
   document.getElementById('reference').value=source.origin+source.pathname
  }
 }
 function compose(){
  const lines=['Hello LW Home Furniture,','','Please quote the following bathroom vanity project.','']
  for(const el of fields.querySelectorAll('input,select,textarea')){
   if(el.value.trim())lines.push(el.name+' — '+el.value.trim())
  }
  lines.push('','Please confirm the proposed materials, included fittings, packing, minimum quantity and lead time.','Thank you.')
  msg.value=lines.join('\n');status.textContent='';refresh()
 }
 function refresh(){
  document.getElementById('write').href='mailto:arvin_gui@hotmail.com?subject=Custom%20vanity%20quote&body='+encodeURIComponent(msg.value)
 }
 fields.oninput=compose
 document.getElementById('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(msg.value);status.textContent='Brief copied.'}
  catch{msg.focus();msg.select();status.textContent='Text selected. Use Copy on your device.'}
 }
 compose()
})()
