// Keep the Windows display language separate from the chosen override and regional formats.
const studioLocale=(()=>{
 const locales={ko:'ko-KR',en:'en-US',ja:'ja-JP',zh:'zh-CN'}
 const system=(window.windowsLanguage||navigator.language||'en').split(/[-_]/)[0].toLowerCase()
 const automatic=Object.hasOwn(locales,system)?system:'en'
 const stored=localStorage.getItem('studioLanguage')
 let preference=Object.hasOwn(locales,stored)?stored:'auto'
 let language=preference==='auto'?automatic:preference
 const column={en:0,ja:1,zh:2}
 const patterns=Object.keys(studioMessages).sort((a,b)=>b.length-a.length)
 const phrases=new RegExp('(?<![가-힣])(?:'+patterns.map(s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&')).join('|')+')(?![가-힣])','g')
 function translate(value){
  if(language==='ko'||!value||!/[가-힣]/.test(value))return value
  return value.replace(phrases,(key,at)=>{
   const word=studioMessages[key][column[language]]
   if(language!=='en')return word
   const prefix=at&&/[a-zA-Z0-9]/.test(value[at-1])&&!word.startsWith('s ')?' ':''
   return prefix+word
  })
 }
 // These views rebuild fragments as the device state changes. Retain the original
 // UI string for each node so a language switch never translates a translation.
 const originals=new WeakMap()
 const attributes=['title','placeholder','aria-label','alt']
 function localize(node,attr){
  const value=attr?node.getAttribute(attr):node.data
  if(value==null)return
  const previous=originals.get(node)?.[attr]
  const source=previous?.rendered===value?previous.source:value
  if(!/[가-힣]/.test(source))return
  const rendered=translate(source)
  if(value===rendered)return
  const record=originals.get(node)||{}
  record[attr]={source,rendered}
  originals.set(node,record)
  if(attr)node.setAttribute(attr,rendered)
  else node.data=rendered
 }
 function visit(node){
  if(node.nodeType===Node.TEXT_NODE){
   if(node.parentElement&&!node.parentElement.closest('script,style,[translate=no],.audioRow b,#musicArtist'))localize(node)
   return
  }
  if(node.nodeType!==Node.ELEMENT_NODE||node.matches('script,style,[translate=no]'))return
  for(const attr of attributes)if(node.hasAttribute(attr))localize(node,attr)
  for(const child of node.childNodes)visit(child)
 }
 const observer=new MutationObserver(records=>{
  if(language==='ko')return
  for(const record of records){
   if(!record.target.isConnected)continue
   if(record.type==='attributes'){
    if(!record.target.closest('[translate=no]'))localize(record.target,record.attributeName)
   }else if(record.type==='characterData')visit(record.target)
   else for(const child of record.addedNodes)if(child.isConnected)visit(child)
  }
 })
 function update(){
  document.documentElement.lang=locales[language]
  window.chrome.webview.postMessage('language|'+language)
  visit(document.body)
 }
 function bind(){
  const control=document.getElementById('studioLanguage')
  control.value=preference
  control.onchange=()=>{
   preference=control.value
   localStorage.setItem('studioLanguage',preference)
   language=preference==='auto'?automatic:preference
   update()
   tick(true)
  }
 }
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes})
 update()
 return {bind,translate,get locale(){return locales[language]}}
})()
const tr=studioLocale.translate
