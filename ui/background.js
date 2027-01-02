// Keep the poster in the portable theme JSON. Decode only the selected clip
// and the editor preview, never a video per gallery tile.
const backgroundMedia=(()=>{
 const clips=new Map()
 let pending=null,adjust=false
 function release(id){
  const item=clips.get(id)
  if(!item)return
  clips.delete(id)
  item.controller.abort()
  item.video.pause()
  item.video.removeAttribute('src')
  item.video.load()
  if(item.url)URL.revokeObjectURL(item.url)
 }
 function retain(){
  const activeClip=motionEnabled&&!black&&themes[active]?.opacity>0&&themes[active]?.clip
  const editing=motionEnabled&&view==='editor'&&current()?.clip
  for(const id of clips.keys())if(id!==activeClip&&id!==editing&&id!==pending?.id)release(id)
 }
 function discard(id){
  if(!id||themes.some(t=>t.clip===id)||undo.some(t=>t.clip===id))return
  release(id)
  post('discardClip|'+id)
 }
 function open(id){
  if(clips.has(id))return clips.get(id)
  const video=document.createElement('video'),controller=new AbortController()
  video.muted=true;video.loop=true;video.playsInline=true
  const item={video,controller}
  clips.set(id,item)
  item.ready=(async()=>{
   const res=await fetch('https://clips.studio.local/theme-clips/'+id,{signal:controller.signal})
   if(!res.ok)throw Error()
   const blob=await res.blob()
   if(controller.signal.aborted)throw Error()
   item.url=URL.createObjectURL(blob)
   await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error()),18000)
    video.onloadeddata=()=>{clearTimeout(timer);resolve()}
    video.onerror=()=>{clearTimeout(timer);reject(Error())}
    controller.signal.onabort=()=>{clearTimeout(timer);reject(Error())}
    video.src=item.url
   })
   return video
  })()
  item.ready.catch(()=>{if(!controller.signal.aborted&&id!==pending?.id)note(tr('영상을 열 수 없어 첫 장면을 표시합니다.'))})
  return item
 }
 function source(theme,live){
  if(live&&theme.clip){
   const item=open(theme.clip)
   if(item.video.readyState>=2){
    if(item.video.paused&&!item.started){
     item.started=true
     item.video.play().catch(()=>{if(!item.controller.signal.aborted)note(tr('영상을 열 수 없어 첫 장면을 표시합니다.'))})
    }
    return item.video
   }
  }
  return picture(theme.image)
 }
 function getCrop(theme,v){
  return theme.crop?.[v?'tall':'wide']||{x:.5,y:.5,z:1}
 }
 function size(img,w,h,z){
  const iw=img.videoWidth||img.width,ih=img.videoHeight||img.height
  const s=Math.max(Math.min(w/iw,h/ih),Math.max(w/iw,h/ih)*z)
  return [iw*s,ih*s]
 }
 function draw(g,img,theme,v,w,h){
  const {x,y,z}=getCrop(theme,v),[a,b]=size(img,w,h,z)
  g.drawImage(img,(w-a)*x,(h-b)*y,a,b)
 }
 function poster(img,video){
  const w=img.videoWidth||img.width,h=img.videoHeight||img.height
  const c=document.createElement('canvas')
  const max=video?480000:1050000
  let scale=Math.min(1,1920/Math.max(w,h))
  for(let i=0;i<5;i++,scale*=.78){
   c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale))
   const g=c.getContext('2d')
   g.imageSmoothingQuality='high'
   g.drawImage(img,0,0,c.width,c.height)
   for(const quality of [.89,.78,.66]){
    const url=c.toDataURL('image/jpeg',quality)
    if(url.startsWith('data:image/jpeg;base64,')&&url.length<=max)return url
   }
  }
  throw Error()
 }
 function commit(t,rebuild=false){
  if(!saveThemes()){
   const saved=undo.pop()
   if(saved)themes[editorIndex]=saved
   editor();tick(true)
   return false
  }
  panelColors=new WeakMap()
  if(rebuild)editor()
  redraw();tick(true)
  return true
 }
 function applyFile(t,image,clip=''){
  if(view!=='editor'||t!==current())return false
  checkpoint()
  Object.assign(t,{image,clip,crop:{},scene:''})
  adjust=true
  return commit(t,true)
 }
 function status(){
  if(!$('chooseClip'))return
  $('chooseClip').disabled=!!pending
  $('choose').disabled=!!pending
  $('cancelClip').hidden=!pending
  $('clipStatus').textContent=pending?tr('배경 최적화 중…'):''
 }
 async function result(state,id,bytes){
  if(state==='busy')return
  const job=pending
  let used=false
  try{
   if(state==='cancel'||!job)return
   if(state==='limit')return note(tr('압축 후 96MB를 넘습니다. 짧은 영상을 선택하세요.'))
   if(state!=='ready')throw Error()
   job.id=id
   const video=await open(id).ready
   if(job.cancelled)return
   const image=poster(video,true)
   used=applyFile(job.theme,image,id)
   if(used)note(tr('첫 장면 저장 완료')+' · '+(Number(bytes)/1048576).toFixed(2)+' MB')
  }catch{if(!job?.cancelled)note(tr('변환 실패 · GIF 또는 동영상 형식과 FFmpeg 설치를 확인하세요.'))}
  finally{
   pending=null
   if(!used&&state==='ready')discard(id)
   status()
  }
 }
 function bind(t,c){
  $('choose').onclick=()=>$('photo').click()
  $('photo').onchange=async e=>{
   const file=e.target.files[0]
   if(!file)return
   e.target.value=''
   let bitmap
   try{
    bitmap=await createImageBitmap(file)
    const data=poster(bitmap,false)
    if(applyFile(t,data))note(tr('사진 최적화 완료')+' · '+Math.ceil(data.length*.75/1024)+' KB')
   }catch{note(tr('사진을 읽지 못했습니다. 작은 JPG나 PNG를 선택하세요.'))}
   finally{bitmap?.close()}
  }
  status()
  $('chooseClip').onclick=()=>{pending={theme:t};status();post('chooseClip')}
  $('cancelClip').onclick=()=>{if(pending){pending.cancelled=true;if(pending.id)release(pending.id);else post('cancelClip')}}
  $('noPhoto').onclick=()=>{
   checkpoint()
   Object.assign(t,{image:'',clip:'',scene:'',crop:{}})
   adjust=false;commit(t,true)
  }
  if(!t.image){adjust=false;return}
  const tall=portrait,key=tall?'tall':'wide',slider=$('bgZoom')
  let drag=null,lastWheel=0
  function geometrySource(){
   const video=clips.get(t.clip)?.video
   return video?.readyState>=2?video:picture(t.image)
  }
  function setRange(){
   const img=geometrySource()
   if(!img)return
   const a=c.width/(img.videoWidth||img.width),b=c.height/(img.videoHeight||img.height)
   slider.min=Math.max(1,Math.floor(100*Math.min(a,b)/Math.max(a,b)))
   slider.value=Math.round(getCrop(t,tall).z*100)
  }
  function refresh(){
   setRange()
   const crop=getCrop(t,tall)
   slider.value=Math.round(crop.z*100)
   $('zoomValue').textContent=slider.value+'%'
   $('adjustBg').setAttribute('aria-pressed',adjust)
   c.classList.toggle('adjusting',adjust)
   $('adjustHelp').hidden=!adjust
  }
  function set(crop){
   t.crop??={}
   t.crop[key]=crop
   refresh();redraw()
  }
  function coord(e){
   const r=c.getBoundingClientRect()
   return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]
  }
  function zoom(z,px=c.width/2,py=c.height/2){
   const img=geometrySource()
   if(!img)return
   const old=getCrop(t,tall)
   const [w,h]=size(img,c.width,c.height,old.z)
   z=clamp(z,slider.min/100,5)
   const f=size(img,c.width,c.height,z)[0]/w
   function offset(p,d,n,s){
    return d*f-n<.01?.5:clamp(((p+(d-n)*s)*f-p)/(d*f-n),0,1)
   }
   set({x:offset(px,w,c.width,old.x),y:offset(py,h,c.height,old.y),z})
  }
  $('adjustBg').onclick=()=>{adjust=!adjust;refresh();redraw()}
  $('bgReset').onclick=()=>{checkpoint();set({x:.5,y:.5,z:1});commit(t)}
  $('bgFit').onclick=()=>{checkpoint();set({x:.5,y:.5,z:slider.min/100});commit(t)}
  $('bgCenter').onclick=()=>{checkpoint();set({...getCrop(t,tall),x:.5,y:.5});commit(t)}
  let slide=false
  slider.oninput=()=>{if(!slide)checkpoint();slide=true;zoom(+slider.value/100)}
  slider.onchange=()=>{slide=false;commit(t)}
  c.onwheel=e=>{
   if(!adjust)return
   e.preventDefault()
   if(!lastWheel||performance.now()-lastWheel>400)checkpoint()
   lastWheel=performance.now()
   zoom(getCrop(t,tall).z*Math.exp(-clamp(e.deltaY,-180,180)*.0013),...coord(e))
   commit(t)
  }
  const down=c.onpointerdown,move=c.onpointermove,end=c.onlostpointercapture
  c.onpointerdown=e=>{
   if(!adjust)return down(e)
   const img=geometrySource()
   if(!img||drag)return
   const crop=getCrop(t,tall),[w,h]=size(img,c.width,c.height,crop.z)
   const [x,y]=coord(e)
   checkpoint();drag={crop,x,y,w,h}
   c.setPointerCapture(e.pointerId)
  }
  c.onpointermove=e=>{
   if(!drag)return move(e)
   if(!c.hasPointerCapture(e.pointerId))return
   const [x,y]=coord(e),d=drag
   set({z:d.crop.z,x:d.w-c.width<.01?.5:clamp(d.crop.x-(x-d.x)/(d.w-c.width),0,1),
    y:d.h-c.height<.01?.5:clamp(d.crop.y-(y-d.y)/(d.h-c.height),0,1)})
  }
  c.onlostpointercapture=()=>{if(!drag)return end();drag=null;commit(t)}
  refresh()
  if(!picture(t.image)){
   const waitForImage=new Image()
   waitForImage.onload=()=>{if(c.isConnected)refresh()}
   waitForImage.src=t.image
  }
 }
 function preview(c,t){
  function frame(){
   if(!c.isConnected||current()!==t||view!=='editor')return
   if(motionEnabled)redraw()
   setTimeout(frame,125)
  }
  frame()
 }
 return {bind,result,source,draw,retain,discard,preview,get adjusting(){return adjust},reset(){adjust=false}}
})()
