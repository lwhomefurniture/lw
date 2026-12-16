(()=>{
 const img=document.querySelector('#mainPhoto'),btn=document.querySelector('.legacy-zoom'),dlg=document.createElement('dialog')
 dlg.style='background:#181715;color:white;border:none;padding:12px;margin:auto;max-width:96vw;max-height:96dvh'
 dlg.innerHTML='<form method="dialog" style="display:flex;justify-content:space-between;align-items:center"><a target="_blank" rel="noopener" style="color:white">Full resolution ↗</a><button style="padding:12px;cursor:pointer">Close ×</button></form><img style="width:auto;height:auto;max-width:90vw;max-height:80dvh;margin:auto;object-fit:contain" alt="">'
 dlg.setAttribute('aria-label','Product photo')
 document.body.append(dlg)
 img.style.cursor='zoom-in'
 img.onclick=btn.onclick=()=>{dlg.querySelector('img').src=dlg.querySelector('a').href=img.src;dlg.querySelector('img').alt=img.alt;dlg.showModal()}
})()
;(()=>{
 const thumb=document.querySelector('.thumbs'),photo=document.querySelector('#mainPhoto')
 if(thumb.querySelectorAll('img').length>1)return
 const block=document.createElement('div')
 block.innerHTML='<p style="font-size:14px;margin:16px 0 8px"><span data-en>Cabinet details from the main photo</span><span data-zh>主图局部放大</span></p>'
 const strip=document.createElement('div')
 strip.style='display:flex;gap:8px'
 for(const side of [28,72]){
  const button=document.createElement('button')
  button.style='width:49%;aspect-ratio:1.25;position:relative;overflow:hidden;border:0;padding:0;cursor:zoom-in'
  const detail=new Image()
  detail.src=photo.src;detail.alt=photo.alt+(side===28?' — left detail':' — right detail')
  detail.style='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(2);transform-origin:'+side+'% 65%'
  button.append(detail);button.onclick=()=>photo.click();strip.append(button)
 }
 block.append(strip);thumb.after(block)
})()
