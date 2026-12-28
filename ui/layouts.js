// Layouts describe sensor slots independently of a theme's original widgets.
const panelLayouts={
 space:['여백 시계','온도와 날짜','CPU TEMP|GPU TEMP','number'],
 balance:['균형형','시계와 주요 센서','CPU|GPU|RAM|CPU FAN','bar'],
 gaming:['게이밍','FPS와 원형 게이지','CPU|GPU|RAM','dial'],
 monitor:['모니터링','60초 추이와 전력','CPU|GPU|RAM GB|GPU W|CPU FAN|GPU FAN1','number'],
 full:['풀 대시보드','최대 16개 센서','CPU|GPU|RAM|FPS|CPU TEMP|GPU TEMP|BOARD|DISK T|CPU W|GPU W|VRAM|DISK %|CPU FAN|GPU FAN1|DOWN|UP','number'],
 heat:['온도 집중','CPU · GPU · 보드 · SSD','CPU TEMP|GPU TEMP|BOARD|DISK T|HOTSPOT|VRM','dial'],
 fans:['쿨링','팬 속도와 온도','CPU FAN|GPU FAN1|GPU FAN2|SYS 1|SYS 2|PUMP','fan'],
 net:['네트워크','실시간 전송 속도','DOWN|UP','graph'],
 music:['음악 감상','앨범과 오디오 레벨','',null],
 analog:['감성 시계','아날로그 시계와 날짜','',null],
 strip:['미니멀','하단 센서 바','CPU|GPU|RAM|FPS','number'],
 free:['자유 배치','편집기에서 직접 배치','',null],
 flipClock:['플립 시계','플립 시계와 자원 사용률','CPU|GPU|RAM','dial']
}
const panelStyles={number:'숫자',bar:'막대',dial:'게이지',graph:'그래프',fan:'회전 팬'}
function panelConfig(id,source={}){
 const definition=panelLayouts[id]
 const keys=definition[2]?definition[2].split('|'):[]
 const slots=keys.map((key,i)=>{
  const saved=source.slots?.[i]
  const style=id==='monitor'&&i<2?'graph':definition[3]
  return {key:sensorKeys.includes(saved?.key)?saved.key:key,style:Object.hasOwn(panelStyles,saved?.style)?saved.style:style}
 })
 return {id,slots,shade:clamp(source.shade??20,0,90),align:['left','right'].includes(source.align)?source.align:'auto',
  accent:/^#[0-9a-f]{6}$/i.test(source.accent)?source.accent:'',hide:source.hide!==false}
}
function cleanPanel(source){
 if(!source||typeof source.id!=='string'||!Object.hasOwn(panelLayouts,source.id))return null
 const config=panelConfig(source.id,source)
 if(config.id==='free'&&Array.isArray(source.wide)&&Array.isArray(source.tall)){
  const {wide,tall}=cleanTheme({wide:source.wide,tall:source.tall})
  Object.assign(config,{wide,tall})
 }
 return config
}
function panelKeys(theme,vertical){
 const p=theme.panel
 if(!p||p.id==='free')return (vertical?p?.tall||theme.tall:p?.wide||theme.wide).map(v=>v.key)
 const keys=p.slots.map(s=>s.key)
 if(p.id==='gaming')keys.push('FPS')
 if(p.id==='music')keys.push('COVER','TRACK','ARTIST','AUDIO')
 return keys
}
function panelReading(key){
 const raw=values[key]
 const n=parseFloat(raw)
 if(!Number.isFinite(n))return null
 return /MB\/s/i.test(raw)?n*1024:n
}
function samplePanels(){
 for(const key of sensorKeys){
  const value=panelReading(key)
  if(value===null)continue
  const series=hist[key]??=[]
  series.push({t:Date.now(),v:value})
  if(series.length>130)series.shift()
 }
}
let panelColors=new WeakMap()
const panelHitAreas=new WeakMap()
function selectPanelSensor(event){
 if(view!=='themes'||active!==prefs.idx||!themes[active]?.panel)return
 if(window.splitSettingsSnapshot?.().enabled)return
 const rect=event.currentTarget.getBoundingClientRect()
 const scale=Math.min(rect.width/layer.width,rect.height/layer.height)
 const direction=cfg.flip?-1:1
 const x=layer.width/2+direction*(event.clientX-rect.left-rect.width/2)/scale
 const y=layer.height/2+direction*(event.clientY-rect.top-rect.height/2)/scale
 const target=panelHitAreas.get(layer)?.find(b=>x>=b.left&&x<=b.left+b.bw&&y>=b.y&&y<=b.y+b.bh)
 if(!target)return
 if(themeTab!=='layout')setThemeTab('layout')
 const details=$('panelSensors')
 if(!details||details.hidden)return
 details.open=true
 const select=details.querySelector('div').children[target.index]?.querySelector('select')
 select?.focus()
 select?.scrollIntoView({block:'nearest'})
}
// Estimate the quieter half and the dominant saturated hue from the rendered crop.
function panelPalette(g,t,vertical){
 const cache=panelColors.get(t)||{}
 const stamp=[t.scene,t.bg,t.end,t.image?.length].join('/')
 if(cache[vertical]?.stamp===stamp)return cache[vertical]
 const sample=document.createElement('canvas')
 sample.width=48;sample.height=24
 const ctx=sample.getContext('2d')
 ctx.drawImage(g.canvas,0,0,48,24)
 const data=ctx.getImageData(0,0,48,24).data
 const energy=[0,0],buckets=Array(12).fill(0)
 for(let i=0;i<data.length;i+=4){
  const r=data[i],green=data[i+1],b=data[i+2]
  const x=i/4%48
  if(x)energy[+(x>=24)]+=Math.abs(r-data[i-4])+Math.abs(green-data[i-3])+Math.abs(b-data[i-2])
  const hi=Math.max(r,green,b),lo=Math.min(r,green,b),range=hi-lo
  if(range<15||hi<45)continue
  const hue=hi===r?(green-b)/range:hi===green?2+(b-r)/range:4+(r-green)/range
  buckets[(Math.round(hue*2)+12)%12]+=range
 }
 const hue=buckets.indexOf(Math.max(...buckets))*30
 ctx.fillStyle=buckets.some(Boolean)?'hsl('+hue+' 88% 78%)':mint
 const side=!t.image&&photos[t.scene]?.side
 const result={stamp,right:side?side==='left':energy[0]>energy[1],color:ctx.fillStyle}
 cache[vertical]=result
 panelColors.set(t,cache)
 return result
}
function shadePanel(g,p,w,h){
 g.fillStyle='rgba(3,9,18,'+p.shade/100+')'
 g.fillRect(0,0,w,h)
}
function renderPanel(g,t,vertical,thumb){
 const p=t.panel,id=p.id
 const palette=panelPalette(g,t,vertical)
 const hitAreas=[]
 if(!thumb)panelHitAreas.set(g.canvas,hitAreas)
 const right=p.align==='auto'?palette.right:p.align==='right'
 const accent=p.accent||palette.color
 const w=vertical?462:1920,h=vertical?1920:462
 const width=vertical?398:1120
 const x=vertical?32:right?736:64
 const top=vertical?76:50
 const now=new Date()
 const time=now.toTimeString().slice(0,5)
 const date=now.toLocaleDateString(studioLocale.locale,{month:'long',day:'numeric',weekday:'short'})
 const visible=p.slots.filter(slot=>!p.hide||panelReading(slot.key)!==null)
 shadePanel(g,p,w,h)
 const shade=g.createLinearGradient(vertical?0:right?w:0,0,vertical?0:right?0:w,vertical?h:0)
 shade.addColorStop(0,'#0309149c');shade.addColorStop(.53,'#03091460');shade.addColorStop(.79,'#03091400')
 g.fillStyle=shade;g.fillRect(0,0,w,h)
 g.globalAlpha=1
 g.textBaseline='middle'
 function text(str,left,y,size,limit,color=ink,weight=500){
  g.font=weight+' '+size+'px "Segoe UI","Malgun Gothic",sans-serif'
  g.fillStyle=color
  g.fillText(str,left,y,limit)
 }
 function rect(left,y,bw,bh,color,r=10){
  g.fillStyle=color
  g.beginPath();g.roundRect(left,y,bw,bh,r);g.fill()
 }
 function clock(left,y,size,bw){
  text(time,left,y,size,bw*.78,ink,300)
  const span=Math.min(bw*.78,g.measureText(time).width)
  text(now.toTimeString().slice(6,8),left+span+10,y+size*.21,size*.39,bw*.18,accent)
  text(date,left+3,y+size*.72,vertical?27:31,bw,accent)
 }
 function analog(cx,cy,r){
  g.save();g.translate(cx,cy)
  for(let i=0;i<60;i++){
   g.rotate(Math.PI/30)
   rect(-2,-r,4,i%5?7:17,i%5?'#ffffff68':accent,2)
  }
  for(const [pos,length,line,color] of [[now.getHours()/12+now.getMinutes()/720,.53,10,ink],[now.getMinutes()/60,.77,7,ink],[now.getSeconds()/60,.87,3,accent]]){
   g.save();g.rotate(pos*Math.PI*2);rect(-line/2,-r*length,line,r*length+13,color,5);g.restore()
  }
  g.restore()
 }
 function meter(slot,left,y,bw,bh){
  if(!thumb)hitAreas.push({left,y,bw,bh,index:p.slots.indexOf(slot)})
  const {key,style}=slot
  const n=panelReading(key)
  const raw=values[key]||'—'
  const max=/rpm/i.test(raw)?3000:/%|°C/.test(raw)?100:Math.max(1,...(hist[key]||[]).map(v=>v.v),n||0)
  const ratio=clamp(n/max,0,1)
  const label=key==='UP'?'↑ UPLOAD':key==='DOWN'?'↓ DOWNLOAD':key
  const secondary={CPU:'CPU TEMP',GPU:'GPU TEMP',RAM:'RAM GB','CPU FAN':'CPU TEMP','GPU FAN1':'GPU TEMP'}[key]
  const extra=values[secondary]
  const size=Math.min(54,bh*.4,bw*.24)
  if(style==='dial'||style==='fan'){
   const radius=Math.min(bw*.45,bh*.46),cx=left+bw/2,cy=y+bh/2
   g.save();g.translate(cx,cy);g.lineWidth=Math.max(4,radius*.09);g.lineCap='round'
   if(style==='fan'){
    g.save()
    if(n>0&&!thumb)g.rotate(performance.now()*.0015*Math.min(2,n/1200))
    for(let i=0;i<6;i++){
     g.rotate(Math.PI/3);g.fillStyle=accent+'65'
     g.beginPath();g.ellipse(radius*.65,0,radius*.36,radius*.19,.65,0,Math.PI*2);g.fill()
    }
    g.restore()
   }else for(const [amount,color] of [[1,'#ffffff36'],[ratio,accent]]){
    g.strokeStyle=color;g.beginPath();g.arc(0,0,radius,.75*Math.PI,(.75+1.5*amount)*Math.PI);g.stroke()
   }
   g.textAlign='center'
   text(label,0,-radius*.37,Math.min(23,radius*.36),radius*1.5,accent,650)
   text(raw,0,radius*.1,Math.min(48,radius*.46),radius*1.78,ink,600)
   if(extra&&extra!=='—'&&radius>71)text(extra,0,radius*.58,22,radius*1.45)
   g.restore();return
  }
  if(style==='graph'){
   text(label,left,y+bh*.13,Math.min(23,bh*.23),bw*.43,accent,650)
   g.textAlign='right';text(raw,left+bw,y+bh*.13,Math.min(37,bh*.25),bw*.55);g.textAlign='left'
   drawSensorGraph(g,key,left,y+bh*.31,bw,bh*.67,accent)
   return
  }
  text(label,left,y+bh*.16,Math.min(24,bh*.26),bw,accent,650)
  const paired=extra&&extra!=='—'&&id==='balance'&&key!=='CPU FAN'
  text(raw,left,y+bh*.59,size,bw*(paired ? .61 : 1),ink,600)
  if(paired){
   g.textAlign='right';text(extra,left+bw,y+bh*.62,Math.min(27,size*.6),bw*.37);g.textAlign='left'
  }
  if(style==='bar'){
   rect(left,y+bh-7,bw,7,'#ffffff36')
   if(ratio)rect(left,y+bh-7,bw*ratio,7,accent)
  }
 }
 function grid(slots,left,y,bw,bh,columns){
  if(!slots.length)return
  const rows=Math.ceil(slots.length/columns)
  columns=Math.ceil(slots.length/rows)
  const gap=vertical?18:28
  const cellHeight=(bh+gap)/rows
  for(let i=0;i<slots.length;i++){
   const row=Math.floor(i/columns)
   const count=Math.min(columns,slots.length-row*columns)
   const cellWidth=(bw+gap)/count
   meter(slots[i],left+i%columns*cellWidth,y+row*cellHeight,cellWidth-gap,cellHeight-gap)
  }
 }
 if(id==='music'){
  const cover=picture(album),side=vertical?372:344
  const left=vertical?45:x
  rect(left,top,side,side,'#112438b0',22)
  if(cover)g.drawImage(cover,left,top,side,side)
  else text('♫',left+105,top+side/2,154,185,accent)
  const tx=vertical?x:x+400,ty=vertical?534:99,bw=vertical?width:710
  text('NOW PLAYING',tx,ty,24,bw,accent,650)
  text(track||tr('재생 대기 중'),tx,ty+84,vertical?47:64,bw)
  text(artist||tr('Windows 미디어'),tx,ty+155,34,bw,accent)
  peaks.forEach((v,i)=>rect(tx+i*bw/peaks.length,ty+267-80*v,bw/peaks.length*.65,Math.max(5,v*80),accent))
 }else if(id==='flipClock'){
  const face=vertical?width:470
  const gap=32,card=(face-gap)/2,cy=192
  const height=vertical?202:238
  g.save()
  g.textAlign='center'
  time.split(':').forEach((digits,i)=>{
   const left=x+i*(card+gap)
   rect(left,cy-height/2,card,height,'#09101cef',20)
   rect(left,cy-height/2,card,height/2,'#ffffff10',[20,20,0,0])
   text(digits,left+card/2,cy-6,vertical?133:158,card-14,ink,650)
   rect(left,cy-2,card,4,'#040710c9',0)
  })
  for(const dy of [-20,20])rect(x+face/2-5,cy+dy-5,10,10,accent,5)
  text(date,x+face/2,cy+height/2+47,vertical?29:34,face,ink,500)
  g.restore()
  rect(x,cy+height/2+86,face,5,'#ffffff40')
  rect(x,cy+height/2+86,face*(now.getSeconds()+1)/60,5,accent)
  if(vertical)grid(visible,x,434,width,Math.min(visible.length*284,852),1)
  else grid(visible,x+510,92,width-510,278,3)
 }else if(id==='analog'){
  analog(vertical?231:x+188,vertical?279:231,175)
  text(date,vertical?x:x+435,vertical?552:181,vertical?42:51,vertical?width:626,accent,300)
  text(time,vertical?x:x+435,vertical?670:287,96,width,ink,300)
 }else if(id==='gaming'){
  const fps=parseFloat(values.FPS)
  const hasFps=fps>0||!p.hide
  if(hasFps){
   text('FRAME RATE',x,top+36,25,365,accent)
   text(values.FPS||'—',x,top+146,145,335,ink,650)
   text((fps>0?(1000/fps).toFixed(2)+' ms   /   ':'')+time,x,top+267,32,360)
  }else clock(x,vertical?165:190,110,355)
  if(vertical)grid(visible,x,445,width,462,2)
  else grid(visible,x+369,61,751,340,3)
 }else if(id==='strip'){
  const y=vertical?1490:314
  rect(14,y,w-28,h-y-14,'#07121ad6',20)
  if(vertical)grid(visible,35,y+26,392,365,2)
  else grid(visible,60,y+14,1800,107,4)
 }else if(id==='monitor'){
  const charts=visible.filter(s=>s.style==='graph').slice(0,2)
  const details=visible.filter(s=>!charts.includes(s))
  if(vertical){
   clock(x,145,109,width)
   grid(charts,x,310,width,360,1)
   grid(details,x,charts.length?704:310,width,355,2)
  }else{
   clock(x+809,154,95,310)
   grid(charts,x,52,765,197,2)
   grid(details,x,charts.length?292:252,width,130,4)
  }
 }else if(id==='space'||id==='balance'){
  const sparse=id==='space'
  if(sparse)rect(x,top,75,4,accent)
  clock(x,vertical?175:sparse?164:198,vertical?113:145,vertical?width:470)
  if(vertical)grid(visible,x,337,width,sparse?166:618,sparse?2:1)
  else if(sparse)grid(visible,x,312,583,108,2)
  else grid(visible,x+478,62,642,333,2)
 }else{
  const rowsHeight=id==='full'?1320:874
  const columns={full:6,net:2,heat:3,fans:3}
  const portraitColumns=id==='net'?1:2
  grid(visible,x,top,width,vertical?rowsHeight:362,vertical?portraitColumns:columns[id])
 }
 if(!visible.length&&['strip','full','fans','heat','net'].includes(id)){
  text(time,x, id==='strip'?h-87:top+92,75,width)
  text(tr('측정 가능한 센서가 없습니다'),x,id==='strip'?h-38:top+169,23,width,accent)
 }
 g.globalAlpha=1
}

const panelBookmarks=read('panelBookmarks',[])
function choosePanel(theme,config){
 if(config?.id==='free'&&!config.wide){
  config.wide=structuredClone(theme.wide)
  config.tall=structuredClone(theme.tall)
 }
 const previous={...theme}
 if(theme.panel?.id==='free'&&config?.id!=='free')theme.freeLayout=theme.panel
 theme.panel=config
 if(!saveThemes()){
  delete theme.freeLayout
  delete theme.panel
  Object.assign(theme,previous)
  return false
 }
 apply(themes.indexOf(theme))
 return true
}
function inheritPanel(theme){
 if(!Object.hasOwn(theme,'panel')&&prefs.lastPanel){
  theme.panel=cleanPanel(prefs.lastPanel)
  if(!saveThemes())delete theme.panel
 }
}
function refreshPanelChoices(){
 const buttons=$('panelChoices')
 if(!buttons)return
 const theme=themes[prefs.idx]
 const config=theme.panel
 const tone=panelColors.get(theme)?.[portrait]?.color
 if(tone&&!config?.accent&&$('panelColor'))$('panelColor').value=tone
 const sample=document.createElement('canvas')
 // The template previews share one scaled copy of the same photo.
 const original={...theme,panel:panelConfig('free',{shade:0}),wide:[],tall:[]}
 paint(sample,original,false,-1,true)
 for(const canvas of buttons.querySelectorAll('canvas')){
  const id=canvas.dataset.layout
  if(id==='original'){
   paint(canvas,{...theme,panel:null},false,-1,true)
   continue
  }
  const panel=id===config?.id?config:panelConfig(id,{shade:config?.shade,align:config?.align,accent:config?.accent})
  if(id==='free'){
   paint(canvas,{...theme,panel:config?.id==='free'?config:theme.freeLayout||panel},false,-1,true)
   continue
  }
  canvas.width=sample.width;canvas.height=sample.height
  const g=canvas.getContext('2d')
  g.drawImage(sample,0,0)
  g.scale(.24,.24)
  const preview={...theme,panel}
  renderPanel(g,preview,false,true)
 }
}
function panelControls(){
 const theme=themes[prefs.idx],config=theme.panel
 const host=$('panelControls')
 host.innerHTML=`<div class="flow"><h3>레이아웃 템플릿</h3><small class="grow"></small>
 <button id="savePanel" class="mini">☆ 즐겨찾기 저장</button></div>
 <div id="bookmarks" class="flow"></div><div id="panelChoices"></div>
 <div id="panelOptions"></div>`
 host.querySelector('small').textContent=theme.name+'  /  '+(panelLayouts[config?.id]?.[0]||'원본')
 $('savePanel').disabled=!config
 function saveBookmarks(next){
  try{save('panelBookmarks',next)}catch{return note('즐겨찾기 저장 공간이 부족합니다.')}
  panelBookmarks.splice(0,panelBookmarks.length,...next)
  panelControls()
 }
 $('savePanel').onclick=()=>{
  const name=prompt(tr('즐겨찾기 이름'),tr(theme.name)+' · '+tr(panelLayouts[config.id][0]))?.trim()
  if(!name)return
  const item={name:name.slice(0,48),config:structuredClone(config)}
  saveBookmarks([...panelBookmarks,item])
 }
 panelBookmarks.forEach(({name,config},i)=>{
  const button=document.createElement('button'),remove=document.createElement('button')
  button.translate=false;button.textContent='★ '+name;button.className='mini'
  button.onclick=()=>choosePanel(theme,cleanPanel(config))
  remove.textContent='×';remove.title=name+' 삭제';remove.className='bare mini'
  remove.onclick=()=>saveBookmarks(panelBookmarks.filter((_,index)=>i!==index))
  $('bookmarks').append(button,remove)
 })
 const choices={original:['원본','원본 배치'],...panelLayouts}
 for(const [id,[name,desc]] of Object.entries(choices)){
  const button=document.createElement('button')
  const selected=(config?.id??'original')===id
  button.classList.toggle('active',selected)
  button.setAttribute('aria-pressed',String(selected))
  button.title=desc
  button.innerHTML='<canvas data-layout="'+id+'"></canvas><b>'+name+'</b>'
  button.onclick=()=>{
   if(id==='original')return choosePanel(theme,null)
   let next=panelConfig(id,{shade:config?.shade,accent:config?.accent,align:config?.align,hide:config?.hide})
   if(id==='free'&&theme.freeLayout)next=theme.freeLayout
   if(id===config?.id)next=config
   if(choosePanel(theme,next)&&id==='free')editAt(prefs.idx)
  }
  $('panelChoices').append(button)
 }
 refreshPanelChoices()
 if(!config)return
 const options=$('panelOptions')
 options.innerHTML=`<div class="flow">
 <label>가로 위치 <select id="panelAlign"><option value="auto">사진에 맞춤</option><option value="left">왼쪽</option><option value="right">오른쪽</option></select></label>
 <label>어둡기 <input id="panelShade" type="range" min="0" max="90" value="${config.shade}"><output>${config.shade}%</output></label>
 <label>강조색 <input type="color" id="panelColor" value="${config.accent||mint}"></label>
 <label><input type="checkbox" id="panelAuto"> 자동 추출</label>
 <label><input type="checkbox" id="panelHide"> 미측정 숨김</label>
 </div><details id="panelSensors"><summary>센서 교체 및 표시 방식</summary><div></div></details>`
 const free=config.id==='free'
 for(const id of ['panelAlign','panelAuto','panelColor'])$(id).parentElement.hidden=free
 $('panelHide').parentElement.hidden=!config.slots.length
 $('panelSensors').hidden=!config.slots.length
 $('panelAlign').value=config.align
 if(config.id==='strip')$('panelAlign').parentElement.hidden=true
 const tone=panelColors.get(theme)?.[portrait]?.color
 if(!config.accent&&tone)$('panelColor').value=tone
 $('panelAuto').checked=!config.accent
 $('panelHide').checked=config.hide
 function commit(){
  if(!saveThemes())return
  prefs.lastPanel=config
  if(!prefs.on||active!==prefs.idx){apply(prefs.idx);return}
  persist();tick(true)
  refreshPanelChoices()
  const tile=$('tiles')?.children[prefs.idx]?.querySelector('canvas')
  if(tile)paint(tile,theme,false,-1,true)
 }
 $('panelAlign').onchange=e=>{config.align=e.target.value;commit()}
 $('panelHide').onchange=e=>{config.hide=e.target.checked;commit()}
 $('panelShade').oninput=e=>{
  config.shade=+e.target.value
  e.target.nextElementSibling.textContent=config.shade+'%'
  tick(true)
 }
 $('panelShade').onchange=commit
 $('panelAuto').onchange=e=>{config.accent=e.target.checked?'':$('panelColor').value;commit()}
 $('panelColor').oninput=e=>{config.accent=e.target.value;$('panelAuto').checked=false;tick(true)}
 $('panelColor').onchange=commit
 config.slots.forEach((slot,index)=>{
  const group=document.createElement('div')
  for(const [key,choices] of [['key',sensorKeys.map(k=>[k,k])],['style',Object.entries(panelStyles)]]){
   const select=document.createElement('select')
   select.setAttribute('aria-label',(index+1)+(key==='key'?'번 센서':'번 표시 방식'))
   for(const [value,label] of choices)select.add(new Option(label,value))
   select.value=slot[key]
   select.onchange=()=>{slot[key]=select.value;commit()}
   group.append(select)
  }
  $('panelSensors').querySelector('div').append(group)
 })
}
