(()=>{
const defaults=()=>({pin:'',style:0,more:["GPU FAN1","GPU FAN2","CPU FAN","SYS 1","GPU W","VRAM"],enabled:true,cpu:true,gpu:true,cTemp:true,gTemp:true,ram:true,fps:true,title:true,pos:1,x:5000,y:5000,scale:1,alpha:76})
const opt=Object.assign(defaults(),read('nkHud',{}))


const handle=$('hudHandle')
let bounds=null
let dragState=null
let queuedMove=0

// Map the actual frame into the centered, letterboxed preview.
function previewGeometry(frame){
 const box=$('screen').getBoundingClientRect()
 const scale=Math.min(box.width/frame.frameWidth,box.height/frame.frameHeight)
 return {
  scale,
  left:(box.width-frame.frameWidth*scale)/2,
  top:(box.height-frame.frameHeight*scale)/2
 }
}
function placeHandle(){
 const visible=opt.enabled&&bounds!==null
 handle.hidden=!visible
 if(!visible)return
 const rect=dragState?.rect||bounds
 const {scale,left,top}=previewGeometry(rect)
 if(!scale)return
 Object.assign(handle.style,{
  left:left+rect.x*scale+'px',
  top:top+rect.y*scale+'px',
  width:rect.width*scale+'px',
  height:rect.height*scale+'px'
 })
}
function receiveBounds(data){
 if(!data[1]){
  bounds=null
  finishDrag()
  placeHandle()
  return
 }
 const [x,y,width,height,frameWidth,frameHeight,flip,spaceWidth=frameWidth,spaceHeight=frameHeight]=data.slice(1).map(Number)
 bounds={x,y,width,height,frameWidth,frameHeight,flip,spaceWidth,spaceHeight}
 if(dragState&&(dragState.rect.frameWidth!==frameWidth||dragState.rect.flip!==flip||dragState.rect.spaceWidth!==spaceWidth||dragState.rect.spaceHeight!==spaceHeight))finishDrag()
 placeHandle()
}
function sendMove(){
 queuedMove=0
 post(['hudMove',opt.x,opt.y].join('|'))
}
function moveHandle(x,y){
 const rect=dragState?.rect||bounds
 const travelX=rect.spaceWidth-rect.width,travelY=rect.spaceHeight-rect.height
 const left=rect.flip?rect.frameWidth-rect.spaceWidth:0
 const top=rect.flip?rect.frameHeight-rect.spaceHeight:0
 rect.x=Math.max(left,Math.min(left+travelX,x))
 rect.y=Math.max(top,Math.min(top+travelY,y))
 const offset=(n,travel)=>travel?Math.round(10000*(rect.flip?travel-n:n)/travel):5000
 opt.x=offset(rect.x-left,travelX)
 opt.y=offset(rect.y-top,travelY)
 opt.pos=4
 $('hpos').value='4'
 placeHandle()
 if(!queuedMove)queuedMove=requestAnimationFrame(sendMove)
}
function finishDrag(){
 if(!dragState)return
 const moved=dragState.moved
 if(moved&&bounds)bounds=dragState.rect
 dragState=null
 handle.classList.remove('dragging')
 if(!moved)return
 if(queuedMove){cancelAnimationFrame(queuedMove);sendMove()}
 save('nkHud',opt)
}
handle.onpointerdown=e=>{
 if(e.button!==0||!bounds||dragState)return
 e.preventDefault()
 const {scale}=previewGeometry(bounds)
 if(!scale)return
 dragState={id:e.pointerId,startX:e.clientX,startY:e.clientY,scale,
  x:bounds.x,y:bounds.y,rect:{...bounds},moved:false}
 handle.setPointerCapture(e.pointerId)
 handle.classList.add('dragging')
}
handle.onpointermove=e=>{
 const d=dragState
 if(!d||d.id!==e.pointerId)return
 const dx=e.clientX-d.startX,dy=e.clientY-d.startY
 if(!d.moved&&Math.hypot(dx,dy)<3)return
 d.moved=true
 moveHandle(d.x+dx/d.scale,d.y+dy/d.scale)
}
handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=e=>{
 if(dragState?.id===e.pointerId)finishDrag()
}
handle.onkeydown=e=>{
 const step=e.shiftKey?20:2
 const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key]
 if(!delta||!bounds)return
 e.preventDefault()
 moveHandle(bounds.x+delta[0],bounds.y+delta[1])
 save('nkHud',opt)
}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(placeHandle).observe($('screen'))

const fields=new Map()
const groups={
'냉각 · 분당 회전수 및 제어율':'CPU FAN|GPU FAN1|GPU FAN2|GPU FAN3|GPU FAN4|GPU FAN|SYS 1|SYS 2|SYS 3|SYS 4|SYS 5|PUMP',
'온도 · CPU / 그래픽 / 메인보드':'CCD|SOCKET|HOTSPOT|VRAM T|BOARD|VRM|PCH|DISK T',
'전력 · 전압 · 클럭':'CPU W|GPU W|CPU CLK|CPU EFF|GPU CLK|MEM CLK|VCORE|CPU VID|GPU V|+12V|+5V|CMOS',
'메모리 · 인코딩 · SSD 수명 · 네트워크':'DISK %|RAM GB|VRAM|VRAM %|ENC|DEC|LIFE|DOWN|UP'}
function addField(section,k){
 let l=document.createElement('label'),c=document.createElement('input'),v=document.createElement('b')
 c.type='checkbox';v.textContent='—';fields.set(k,{c,v})
 c.onchange=()=>{opt.more=[...fields].filter(x=>x[1].c.checked).map(x=>x[0]).slice(0,24);sendHud()}
 l.append(c,k,v);section.append(l)
}
let section
for(let [title,keys] of Object.entries(groups)){
 const group=document.createElement('div');group.className='hudGroup'
 const h=document.createElement('h4');h.textContent=title;section=document.createElement('section');group.append(h,section);$('hMore').append(group)
 keys.split('|').forEach(k=>addField(section,k))
}
function checks(){
 $('hCount').textContent=opt.more.length+' / 24'
 for(let [k,{c}] of fields){c.checked=opt.more.includes(k);c.disabled=!c.checked&&opt.more.length>=24}
}
$('hFan').onclick=()=>{opt.more=['CPU FAN','SYS 1','GPU FAN1','GPU FAN2','VRM','HOTSPOT'];sendHud()}
$('hPower').onclick=()=>{opt.more=['CPU W','GPU W','CPU CLK','GPU CLK','VCORE','GPU V'];sendHud()}
$('hNone').onclick=()=>{opt.more=[];sendHud()}
function readings(cpu='—',ram='—',fps='—',gpu='—',cTemp='—',gTemp='—'){
 for(const [key,text] of Object.entries({cpu,ram,fps,gpu,cTemp,gTemp}))$('val'+key).textContent=text||'—'
}
function showIdle(){
 $('hName').textContent=opt.enabled?'측정 준비 중':'오버레이 꺼짐 · 테마와 하드웨어 화면은 필요한 값을 따로 측정합니다'
 readings()

 for(let {v} of fields.values())v.textContent='—'
 if(!opt.enabled||!opt.fps)$('hState').textContent='측정 꺼짐'
}
$('hReset').onclick=()=>{
 Object.assign(opt,defaults())
 if(window.refreshHudScope){prefs.showOverTheme=false;persist();tick(true)}
 $('hTarget').value='0'
 fill()
 sendHud()
}
let wasEnabled=false
function sendHud(){
 checks()
 if(!opt.enabled||!wasEnabled)showIdle()
 wasEnabled=opt.enabled
 save('nkHud',opt)
 const args=['hud',+opt.enabled,+opt.cpu,+opt.ram,+opt.fps,+opt.title,opt.pos,opt.scale,opt.alpha,
  $('hTarget').value||0,+opt.gpu,+opt.cTemp,+opt.gTemp,opt.pin||'',opt.more.join(',')]
 if(opt.pos===4||opt.style)args.push(opt.x,opt.y)
 if(opt.style)args.push(opt.style)
 post(args.join('|'))
 if(!opt.enabled)finishDrag()
 placeHandle()
 $('hudBox').classList.toggle('enabled',opt.enabled)
 window.refreshHudScope?.()
 $('hOpacity').textContent=opt.alpha+'%'
}
function styleButtons(){
 for(let n=0;n<3;n++){
  const b=$('hStyle'+n)
  b.setAttribute('aria-pressed',String(n===opt.style))
  b.onclick=()=>{opt.style=n;styleButtons();sendHud()}
 }
}
function fill(){
 styleButtons()
 for(let k of ['cpu','ram','fps','title','gpu','cTemp','gTemp']){$('h'+k).checked=opt[k];$('h'+k).onchange=e=>{opt[k]=e.target.checked;sendHud()}}
 for(let k of ['pos','scale','alpha']){$('h'+k).value=opt[k];$('h'+k).oninput=e=>{opt[k]=Number(e.target.value);sendHud()}}
}
window.hudSnapshot=()=>structuredClone(opt)
window.restoreHud=state=>{

 finishDrag()
 Object.assign(opt,defaults(),structuredClone(state))
 const target=$('hTarget')
 target.value='0'
 if(opt.pin){
  target.add(new Option(opt.pin+' · 자동 연결','-1'))
  target.value='-1'
 }
 fill()
 sendHud()
}
// Both pages control the same two persisted settings, including old presets.
let lastScope='',lastStatus=''
window.setHudScope=mode=>{
 opt.enabled=mode!=='off'
 prefs.showOverTheme=mode==='all'
 persist()
 sendHud()
 tick(true)
}
window.syncHudScope=reason=>{
 const mode=!opt.enabled?'off':prefs.showOverTheme?'all':'source'
 const empty=!opt.more.length&&!['cpu','ram','fps','title','gpu','cTemp','gTemp'].some(k=>opt[k])
 const state=!opt.enabled?'off':empty?'empty':reason||'visible'
 const scope=$('hudScope')
 if(lastScope===mode&&lastStatus===state)return
 lastScope=mode
 lastStatus=state
 $('navoverlay').classList.toggle('hudOn',state==='visible')
 scope.dataset.state=state
 for(const b of scope.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
 const info={
  off:'오버레이가 꺼져 있습니다. 테마 자체의 시계와 센서는 유지됩니다.',
  empty:'표시할 항목을 하나 이상 선택하세요.',
  black:'화면이 꺼져 있어 오버레이가 보이지 않습니다.',
  focus:'집중 타이머가 끝나면 이전 표시 설정으로 돌아갑니다.',
  idle:'휴식 화면에서는 오버레이가 잠시 숨겨집니다.',
  theme:'현재 테마에서 숨김 · 테마 위에도 보려면 ‘테마 포함’을 선택하세요.',
  visible:mode==='all'?'표시 중 · 테마와 원본 화면에 모두 표시합니다.':'표시 중 · 테마를 적용하면 자동으로 숨깁니다.'
 }
 $('hudStatus').textContent=info[state]
}
window.openOverlay=()=>post('apps')
if(opt.pin){$('hTarget').add(new Option(opt.pin+' · 자동 연결','-1'));$('hTarget').value='-1'}
$('hTarget').onchange=()=>{const sel=$('hTarget');opt.pin=sel.value==='0'?'':sel.selectedOptions[0].text.split(' · ')[0].trim();sendHud()}
$('hList').onclick=()=>post('apps')
chrome.webview.addEventListener('message',e=>{
 const [cmd,a,b,c,d,pid,gpu,ct,gt]=e.data.split('|')
 if(cmd==='hudBounds'){receiveBounds(e.data.split('|'));return}
 if(!opt.enabled&&cmd!='apps')return
 if(cmd=='metrics'){readings(a,b,c,gpu,ct,gt);$('hName').textContent=d+(+pid?'  ·  PID '+pid:'')}
  if(cmd=='extra'){
 const values=new Map(a.split(';').map(p=>p.split('=')))
 for(let k of values.keys())if(k&&!fields.has(k)&&!['GPU','CPU TEMP','GPU TEMP'].includes(k)){addField(section,k);checks()}
 for(let [k,{v}] of fields)v.textContent=values.get(k)||'—'
 }
 if(cmd=='meter')$('hState').textContent=b

 if(cmd=='apps'){
 let select=$('hTarget'),old=select.value,prev=select.selectedOptions[0]?.text
 select.replaceChildren(new Option('자동 · 현재 사용 중인 프로그램','0'))
 for(let item of a.split(';')){let [name,id]=item.split(':');if(id)select.add(new Option(name+'  ·  '+id,id))}
 if(old&&!Array.from(select.options).some(o=>o.value==old))select.add(new Option(prev,old))
 select.value=old||'0'
 }
})
window.addSensor=k=>{
 let id=({CPU:'cpu',GPU:'gpu',RAM:'ram',FPS:'fps','CPU TEMP':'cTemp','GPU TEMP':'gTemp'})[k]
 if(id)opt[id]=true
 else if(!opt.more.includes(k)){if(opt.more.length>=24)return note('추가 센서는 24개까지 선택할 수 있습니다.');opt.more.push(k)}
 opt.enabled=true;fill();sendHud();note(lastStatus==='theme'?'현재 테마에서 숨김 · 테마 위에도 보려면 ‘테마 포함’을 선택하세요.':k+' 오버레이 표시를 켰습니다.')
}
fill();sendHud()
})()




