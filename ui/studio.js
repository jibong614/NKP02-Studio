const studioPages={home:'대시보드',display:'디스플레이',video:'영상',presets:'프리셋',split:'화면 분할',focus:'집중 타이머',music:'음악·음량',themes:'테마',editor:'편집기',hardware:'하드웨어',overlay:'오버레이',settings:'설정'}
const head=document.querySelector('header'),preview=document.querySelector('main>section'),grid=document.querySelector('.grid')
$('side').innerHTML='<div class=brand></div>'
document.querySelector('.brand').append(head.querySelector('.mark'),head.querySelector('h1'))
head.insertAdjacentHTML('afterbegin','<h2 id=pageName></h2>')
Object.entries(studioPages).forEach(([k,title],i)=>{
 if([0,7,9].includes(i))$('side').insertAdjacentHTML('beforeend','<small>'+({0:'STUDIO',7:'DESIGN',9:'SYSTEM'})[i]+'</small>')
 const button=document.createElement('button')
 button.innerHTML=studioIcon(k==='display'?'screen':k)+title
 button.id='nav'+k
 button.setAttribute('aria-label',title)
 button.onclick=()=>route(k)
 $('side').append(button)
})

$('side').insertAdjacentHTML('beforeend','<div class=grow></div><small>STUDIO　/　'+window.studioVersion+'</small>')
grid.insertAdjacentHTML('afterend','<div id=page></div>')
preview.insertAdjacentHTML('beforeend','<div id=panelBar><b id=lightMode>영상 밝기</b><input id=brightness type=range min=1 max=100><output id=lum></output><button id=dark>야간</button><button id=blank>검은 화면</button><div class=grow></div><button id=offLayer>테마 끄기</button><button id=wake>밝기 복원</button></div>')
const featuredThemeIndex=()=>themes.findIndex(theme=>theme.scene==='baseMist'&&!theme.image)
const initialTheme=featuredThemeIndex()
let prefs=Object.assign({level:100,night:false,nightLevel:25,start:"22:00",end:"07:00",skin:'#0067c0',idle:0,game:'',gameIndex:1,seconds:30,rotate:false,on:initialTheme>=0,idx:Math.max(0,initialTheme),showOverTheme:false,safe:true,lockOff:true},read('prefs2',{}))
const persist=()=>save('prefs2',prefs),page=$('page'),layer=document.createElement('canvas')
let physical=false,view='',idleSec=0,fg='',black=false,night=false,temporary=false,measure='',lastBright='',lastLayer='',startAt=Date.now(),active=-1,editorIndex=0,selected=0,dragItem=null,boxes=[],undo=[],statsLog=[],spec=[],hist={},boot=false,delay=0,connected=false,wanted=true,lastTx='—',lastSongPoll=0,saveError=false
const esc=v=>String(v).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt()+';')
const idxOK=n=>Number.isInteger(n)&&n>=0&&n<themes.length
if(!idxOK(prefs.idx))prefs.idx=0
editorIndex=prefs.idx
function saveThemes(){try{save('studioThemes',themes);saveError=false;return true}catch{saveError=true;note('저장 공간 부족 · 배경을 줄이거나 테마를 내보내세요.');return false}}
// Solid color, text on dark panels, text on solid buttons, old preset.
const accents=[
 ['#0067c0','#78bdff','#ffffff','#79c5ff'],
 ['#76b900','#99da39','#081407','#a3e67f'],
 ['#5c2d91','#c4a0ff','#ffffff','#c1abff'],
 ['#5865f2','#aab4ff','#ffffff'],
 ['#ff0033','#ff8799','#100309','#fc9ac2'],
 ['#ff7139','#ff996d','#1b0b06','#ffac80'],
 ['#fee500','#fee500','#1d1801','#f8d969'],
 ['#f5f7ff','#f5f7ff','#0b1720']
]
function parseAccent(value,short=true){
 const match=/^#?([a-f0-9]{6}|[a-f0-9]{3})$/i.exec(String(value).trim())
 if(!match)return ''
 const hex=match[1].toLowerCase()
 return hex.length===6?'#'+hex:short?'#'+[...hex].map(c=>c+c).join(''):''
}
function customAccent(fill){
 const rgb=fill.slice(1).match(/../g).map(pair=>parseInt(pair,16))
 function luminance(channels){
  const [r,g,b]=channels.map(n=>n<=10?n/3294.6:((n/255+.055)/1.055)**2.4)
  return .2126*r+.7152*g+.0722*b
 }
 const ink=luminance(rgb)>.179?'#000000':'#ffffff'
 let text=rgb
 for(let step=1;step<=20&&luminance(text)<.34;step++){
  text=rgb.map(n=>Math.round(n+(255-n)*step/20))
 }
 return [fill,'#'+text.map(n=>n.toString(16).padStart(2,'0')).join(''),ink]
}
function palette(value,custom=false){
 const fill=parseAccent(value)
 if(!fill)return
 const [color,text,ink]=custom?customAccent(fill):accents.find(([c,,,old])=>c===fill||old===fill)||accents[0]
 prefs.skin=color
 prefs.customSkinActive=custom
 if(custom)prefs.customSkin=color
 const style=document.body.style
 style.setProperty('--a',text)
 style.setProperty('--accent-fill',color)
 style.setProperty('--accent-ink',ink)
 if($('skins'))syncAccent()
 persist()
}
function syncAccent(){
 for(const button of $('skins').children){
  button.setAttribute('aria-pressed',String(!prefs.customSkinActive&&button.dataset.color===prefs.skin))
 }
 $('customSkin').setAttribute('aria-pressed',String(prefs.customSkinActive))
 const color=parseAccent(prefs.customSkin)||prefs.skin
 $('skinPicker').value=color
 $('skinHex').value=color.toUpperCase()
 $('skinHex').removeAttribute('aria-invalid')
 $('skinError').hidden=true
}
function accentControls(){
 for(const [color] of accents){
  const button=document.createElement('button')
  button.className='swatch'
  button.dataset.color=color
  button.title=color.toUpperCase()
  button.setAttribute('aria-label',button.title)
  const dot=document.createElement('i')
  dot.style.backgroundColor=color
  button.append(dot)
  button.onclick=()=>palette(color)
  $('skins').append(button)
 }
 const picker=$('skinPicker'),hex=$('skinHex')
 $('customSkin').onclick=()=>{
  if(prefs.customSkinActive||!prefs.customSkin)picker.click()
  else palette(picker.value,true)
 }
 picker.oninput=()=>palette(picker.value,true)
 hex.onfocus=()=>hex.select()
 function applyHex(commit){
  const color=parseAccent(hex.value,commit)
  if(color){
   const typed=hex.value
   palette(color,true)
   if(!commit)hex.value=typed
  }else{
   const invalid=commit||!/^#?[\da-f]{0,6}$/i.test(hex.value.trim())
   hex.setAttribute('aria-invalid',String(invalid))
   $('skinError').hidden=!invalid
  }
 }
 hex.oninput=()=>applyHex(false)
 hex.onchange=()=>applyHex(true)
 hex.onkeydown=e=>{
  if(e.key==='Enter'){applyHex(true);hex.select()}
  if(e.key==='Escape'){syncAccent();hex.blur()}
 }
 syncAccent()
}
if(!read('prefs2',null)&&!savedThemes&&initialTheme>=0){
 // Keep the original clock and temperature widgets on the first launch.
 prefs.lastPanel=themes[initialTheme].panel
 saveThemes()
}
palette(prefs.skin,!!prefs.customSkinActive)
function log(s){statsLog.unshift(new Date().toTimeString().slice(0,8)+'   '+s);statsLog.length=Math.min(statsLog.length,35);if($('events'))$('events').textContent=statsLog.join('\n')}
function lights(){
 let t=new Date().toTimeString().slice(0,5),a=prefs.start,b=prefs.end
 night=prefs.night&&(a>b?t>=a||t<b:t>=a&&t<b)
 let v=night?prefs.nightLevel:prefs.level
 let cmd=['light',v,+black,+prefs.safe,+!!prefs.lockOff].join('|')
 if(cmd!=lastBright){post(cmd);lastBright=cmd}
 $('brightness').value=v;$('lum').textContent=v+'%';$('blank').classList.toggle('active',black);$('blank').textContent=black?'화면 켜기':physical?'화면 끄기':'검은 화면'
 $('lightMode').textContent=physical?'백라이트':'영상 밝기'
 $('lightMode').title=physical?'NKP02 하드웨어 밝기 · 미리보기에는 적용되지 않습니다':'NKP02 모델 확인 전에는 영상 밝기만 조절합니다.'
 $('blank').title=physical?'백라이트를 끄고 프레임 전송을 쉽니다. 다시 켜면 기존 밝기로 돌아옵니다.':'검은 프레임을 표시합니다.'
 if(physical&&black){$('stats').textContent='백라이트 꺼짐';$('status').textContent='화면 꺼짐'}
 else if(connected&&$('status').textContent===tr('화면 꺼짐')){$('status').textContent='전송 중';$('stats').textContent='전송 재개 중'}
 $('dark').textContent=night?'야간 적용 중':prefs.night?'야간 예약':'야간 꺼짐';$('dark').classList.toggle('active',prefs.night)
}
$('brightness').oninput=e=>{prefs[night?'nightLevel':'level']=+e.target.value;black=false;persist();lights()}
$('blank').onclick=()=>{black=!black;lights();connection()}
$('dark').onclick=()=>{prefs.night=!prefs.night;persist();lights();if(view=='settings')settingsPage();else note('야간 시간과 밝기는 설정에서 변경할 수 있습니다.')}
$('wake').onclick=()=>{black=false;prefs.level=100;prefs.night=false;persist();lastBright='';lights();if(view=='settings')settingsPage()}
function off(){window.markManual?.();prefs.on=prefs.rotate=false;temporary=gameActive()||idleActive();persist();tick(true);if(view=='themes')gallery()}
$('offLayer').onclick=off
function apply(i){
 window.markManual?.()
 inheritPanel(themes[i])
 prefs.lastPanel=themes[i].panel||null
 if(themes[i]?.opacity===100)post('cancelWait')
 prefs.idx=i;prefs.on=true;temporary=false;startAt=Date.now();persist();tick(true)
 if(view==='themes'&&$('cycle'))$('cycle').checked=prefs.rotate
 if(view=='themes'&&themeTab==='layout')gallery()
}
window.revealSource=()=>{if(themes[active]?.opacity===100)off();if(black&&!physical){black=false;lights()}}
 function route(k){
 if(view==='editor'&&k!=='editor'){
  const old=undo;undo=[]
  if(!saveError)for(const t of old)backgroundMedia.discard(t.clip)
 }
 view=k;document.body.dataset.view=k;window.scrollTo(0,0)
 for(let id in studioPages)$('nav'+id).classList.toggle('active',id==k)
 $('pageName').textContent=studioPages[k];preview.hidden=['editor','hardware','settings'].includes(k)
 $('tabs').hidden=k!='display';$('tvideo').hidden=true;grid.hidden=!['display','video'].includes(k)
 document.querySelector('.foot').hidden=['editor','hardware','settings','overlay'].includes(k)
 if(page.contains($('hudScope')))$('hudBox').prepend($('hudScope'))
 page.hidden=!grid.hidden||k==='overlay';page.innerHTML=''
 $('hudBox').hidden=k!=='overlay'
 if(k==='overlay')$('hudBox').prepend($('hudScope'))
 if(k==='overlay')window.openOverlay()
 if(k=='display')show(source=='waiting'?'screen':['region','screen','clock','window'].includes(source)?source:'clock',false)
 if(k=='video'){post('cancelWait');show('video',false)}
 if(k=='home')homePage()
 if(k==='split')splitPage()
 if(k==='focus')focusPage()
 if(k==='music')musicPage()
 if(k==='presets'){
  if(window.presetPage)window.presetPage()
  else page.innerHTML='<div class="card"><h3>화면 프리셋</h3><p>현재 화면과 테마, 밝기, 오버레이를 함께 저장하고 단축키로 전환할 수 있습니다.</p><p>프리셋 파일을 불러오지 못했습니다. Studio를 다시 시작하세요.</p></div>'
 }
 if(k=='settings')settingsPage()
 if(k=='themes'){themeQuery='';themeFamily='';themeCategory='';themeTab='browse';favoritesOnly=false;motionOnly=false;pixelOnly=false;themeScroll=0;gallery()}
 if(k=='hardware'){hardwarePage();post('specs')}
 if(k=='editor'){backgroundMedia.reset();editorIndex=prefs.idx;selected=0;undo=[];editor()}
 tick(true)
}
function homePage(){
 const sources=['clock','screen','region','window','video']
 page.innerHTML=`
 <div class="dashboard">
  <div class="card sources">
   <div class="cardHead"><h3>화면 전환</h3><button class="bare mini" onclick="route('presets')">화면 프리셋 ›</button></div>
   <div class="sourceGrid">${sources.map((key,i)=>`<button data-source="${key}" onclick="goSource(${i})" data-i="${key}">${tabs[key]}</button>`).join('')}</div>
   <div class="themeLine">
    <div class="grow"><small>테마</small><b id="currentTheme"></b></div>
    <button class="mini" onclick="route('music')">음악·음량</button>
    <button class="mini" onclick="route('themes')">테마 선택</button>
   </div>
  </div>
  <div class="card deviceCard">
   <div class="cardHead"><h3>장치 상태</h3><button class="bare mini" onclick="post('retry')">다시 연결</button></div>
   <div class="deviceStatus"><span id="linkText"></span><b id="devicePort"></b></div>
   <div class="deviceInfo"><span>마지막 전송 <b id="lastTx"></b></span><span>패널 속도 <b id="panelFps"></b></span></div>
  </div>
  <div class="card sensors">
   <div class="cardHead"><h3>실시간 센서 <small>· 클릭하면 오버레이에 추가</small></h3><button class="bare mini" onclick="route('hardware')">하드웨어 보기 ›</button></div>
   <div class="sensorStrip">${['CPU','GPU','RAM','CPU TEMP','GPU TEMP','FPS'].map((key,i)=>`<button data-sensor="${key}" onclick="window.addSensor('${key}')" title="오버레이에 추가"><small>${['CPU','GPU','RAM','CPU 온도','GPU 온도','앱 FPS'][i]}</small><b>—</b><span class="meter"><i></i></span></button>`).join('')}</div>
  </div>
 </div>`
 icons()
 connection()
}
function updateSensors(){
 if(view!=='home')return
 for(const el of page.querySelectorAll('[data-sensor]')){
  const key=el.dataset.sensor
  const value=values[key]||'—'
  const output=el.querySelector('b')
  if(output.textContent!==value)output.textContent=value
  const pct=key==='FPS'?0:clamp(parseFloat(value),0,100)
  el.querySelector('i').style.width=pct+'%'
  el.classList.toggle('hot',key.endsWith('TEMP')&&pct>=85)
 }
}
function goSource(n){
 window.markManual?.()
 if(themes[active]?.opacity===100)off()
 route(n==4?'video':'display')
 if(n<4)show(['clock','screen','region','window'][n])
}
function musicMode(){let i=themes.findIndex(t=>t.wide.some(v=>v.key=='TRACK'));if(i<0){themes.push(factories()[2]);i=themes.length-1;saveThemes()}prefs.rotate=false;apply(i);note('Windows 미디어 세션에서 곡 정보와 표지를 읽습니다.')}
window.currentThemeName=()=>active===-3?'집중 타이머':active===-2?'화면 보호':themes[active]?.name
function connection(){
 if(!$('linkText'))return
 $('linkText').textContent=connected?(black?'화면 꺼짐':physical?'USB 연결 · 백라이트 제어':'USB 연결 · 영상 밝기'):wanted?'장치 연결 대기':'전송 중지'
 $('linkText').classList.toggle('online',connected&&!black)
 $('devicePort').textContent=connected?panelStats.port:''
 $('lastTx').textContent=lastTx
 $('panelFps').textContent=connected&&!black&&panelStats.fps?panelStats.fps+' FPS':'—'
 $('currentTheme').textContent=window.currentThemeName()||'원본 화면'
 const currentSource=source==='waiting'?'screen':['file','youtube'].includes(source)?'video':source
 for(const el of page.querySelectorAll('[data-source]')){
  el.classList.toggle('active',el.dataset.source===currentSource)
 }
 updateSensors()
}
function idleActive(){return !temporary&&prefs.idle>0&&idleSec>=prefs.idle*60}
function gameActive(){return !temporarySettings&&!temporary&&prefs.game.trim()&&prefs.game.toLowerCase().split(',').map(x=>x.trim().replace(/\.exe$/,'')).filter(Boolean).includes(fg.toLowerCase())&&idxOK(prefs.gameIndex)}

function hudBlock(index,overTheme){
 if(index===-3)return 'focus'
 if(index===-2)return 'idle'
 return index>=0&&!overTheme?'theme':''
}
window.refreshHudScope=()=>window.syncHudScope(black?'black':hudBlock(active,prefs.showOverTheme))
function tick(force=false){
 lights()
 const focus=window.focusTheme?.()
 let saver=!focus&&idleActive(),game=!focus&&gameActive()
 if(prefs.rotate&&prefs.on&&!focus&&!saver&&!game&&Date.now()-startAt>=(themes[prefs.idx]?.duration||prefs.seconds)*1000){
 let choices=themes.map((t,i)=>i).filter(i=>!themes[i].skip)
 if(!choices.length){prefs.rotate=false;note('순환에 사용할 테마를 체크해주세요.')}
 else prefs.idx=choices[(choices.indexOf(prefs.idx)+1)%choices.length]
 inheritPanel(themes[prefs.idx])
 startAt=Date.now();persist();
 }
 const previousActive=active
 active=focus?-3:saver?-2:game?prefs.gameIndex:prefs.on?prefs.idx:-1
 if(view==='themes'&&previousActive!==active)syncThemeSelection(previousActive)
 window.refreshHudScope?.()
 let theme=focus||themes[active]
 if(saver){let sec=Math.floor(Date.now()/1000)
 theme=preset('휴식','#030608','#030608',[W('CLOCK',4+sec%51,8+(sec*7)%60,88,'#668188')],[W('CLOCK',3+sec%20,7+(sec*7)%80,56,'#668188','',76)])}
 const keys=theme?panelKeys(theme,portrait):[]
 if(view==='editor')keys.push(...widgets().map(v=>v.key))
 let needs=view=='hardware'||window.splitDemand?.()||window.monitorDemand?.()||keys.some(k=>sensorKeys.includes(k)||k.startsWith('GRAPH ')||k.startsWith('BAR ')||k=='APP')
 let needFps=keys.includes('FPS')||window.splitDemand?.()
 let ask='demand|'+Number(needs)+'|'+Number(needFps)
 if(measure!=ask){post(ask);measure=ask}
 let music=view==='music'||window.splitMusic?.()||keys.some(k=>['TRACK','COVER','ARTIST','AUDIO'].includes(k))
 if(music&&Date.now()-lastSongPoll>1800){lastSongPoll=Date.now();post('song')}
 if(keys.includes('AUDIO')!=audioOn){audioOn=!audioOn;post('audio|'+Number(audioOn))}
 if(view=='editor')redraw()
 const title=$('name')
 if(title){
  const name=theme?tr(theme.name):title.title
  if(name&&title.textContent!==name)title.textContent=name
 }
 $('offLayer').disabled=active==-1&&!prefs.rotate;$('offLayer').textContent=active==-1?'테마 꺼짐':'테마 끄기'
 connection()
 window.drawSplit?.()
 if(typeof backgroundMedia!=='undefined')backgroundMedia.retain()
 const moving=motionEnabled&&hasMotion(theme)&&theme.opacity>0
 const fan=theme?.panel?.slots.some(slot=>slot.style==='fan'&&panelReading(slot.key)>0)
 const next=theme&&(moving||fan)?theme:null
 if(!!next!==!!animatedTheme)post('motionClock|'+Number(!!next))
 animatedTheme=next
 if(!theme){
  if(lastLayer||force)post('layer|')
  lastLayer=''
  return
 }
 sendLayer(theme,moving,force)
}

function motionFrame(){
 try{
  if(animatedTheme&&!black)sendLayer(animatedTheme,motionEnabled&&hasMotion(animatedTheme),false)
 }finally{
  post('motionDone')
 }
}

function sendLayer(theme,moving,force){
 paint(layer,theme,portrait,-1,false,moving?performance.now()/1000:null)
 let data=layer.toDataURL(theme.opacity===100?'image/jpeg':'image/png',.935).split(',')[1]
 let packet='layer|'+data+'|'+Number(theme.opacity===100)+'|'+Number(!!hudBlock(active,prefs.showOverTheme))
 if(lastLayer!==packet||force){post(packet);lastLayer=packet}
}
let audioOn=false,lastPeakPaint=0
let imageRefreshPending=false
const loadedPictures=new Set()
function usesThemeSheet(theme,url){
 const photo=photos[theme.scene]
 if(photo?.habitat&&url==='scenery/'+photo.habitat+'.jpg')return true
 if(photo?.tile!=null)return url==='cute.png'
 return photo?.strip!=null&&(url===sheetImage(photo,false)||url===sheetImage(photo,true))
}
function refreshThemeImages(url){
 loadedPictures.add(url)
 if(imageRefreshPending)return
 imageRefreshPending=true
 requestAnimationFrame(()=>{
  imageRefreshPending=false
 if(view=='themes')themes.forEach((t,i)=>{
  if(![...loadedPictures].some(url=>usesThemeSheet(t,url))&&!loadedPictures.has(t.image)&&!loadedPictures.has('scenery/'+t.scene+'.jpg')&&
     !loadedPictures.has('scenery/'+t.scene+'-wide.jpg')&&!loadedPictures.has('scenery/'+t.scene+'-sky.jpg')&&!loadedPictures.has(album))return
  const canvas=$('tiles')?.children[i]?.querySelector('canvas')
  if(!canvas?.dataset.ready)return
  const bounds=canvas.getBoundingClientRect()
  if(bounds.width&&bounds.bottom>=-350&&bounds.top<=innerHeight+350)paintThemeTile(canvas,t)
 })
 if(view==='themes'){
  const theme=themes[prefs.idx]
  if([...loadedPictures].some(url=>usesThemeSheet(theme,url)||url===theme.image||url.startsWith('scenery/'+theme.scene+'.')||url.startsWith('scenery/'+theme.scene+'-')))refreshPanelChoices()
 }
 loadedPictures.clear()
 if(view=='editor')redraw()
 if(active>=0)tick(true)
 })
}
let themeQuery='',themeFamily='',themeCategory=''
let tileObserver
let motionEnabled=read('themeMotion',true)!==false
let animatedTheme=null
let themeTab='browse',favoritesOnly=false,motionOnly=false,pixelOnly=false,artOnly=false,themeScroll=0
function setThemeTab(tab){
 themeScroll=$('tiles')?.scrollTop??themeScroll
 themeTab=tab
 gallery()
}
function paintThemeTile(canvas,t){
 const art=artOnly&&(t.scene||t.image)
 paint(canvas,art?{...t,panel:{id:'free',shade:0,wide:[],tall:[]}}:t,false,-1,true)
}
function syncThemeSelection(previous){
 if(themeTab==='layout'){
  if($('panelControls')?.dataset.index!==String(prefs.idx))gallery()
  return
 }
 for(const i of [previous,active]){
  const tile=$('tiles')?.children[i]
  if(!tile)continue
  tile.classList.toggle('active',i===active)
  tile.querySelector('.themePreview').setAttribute('aria-pressed',String(i===active))
  if(i===active&&tile.querySelector('canvas').dataset.ready)paintThemeTile(tile.querySelector('canvas'),themes[i])
 }
}
function gallery(){
 if(page.contains($('hudScope')))$('hudBox').prepend($('hudScope'))
 tileObserver??=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting||!entry.target.isConnected)continue
  const canvas=entry.target
  const theme=themes[Number(canvas.dataset.theme)]
  canvas.dataset.ready='1'
  if(theme)paintThemeTile(canvas,theme)
 }
},{rootMargin:'350px'})
 tileObserver.disconnect()
 const layoutScroll=page.querySelector('.layoutScroll')?.scrollTop||0
 const scroll=$('tiles')?.scrollTop??themeScroll
 const layout=themeTab==='layout',rotation=themeTab==='rotate'
 page.innerHTML=`<div class="flow themeNav">
  ${[['browse','테마 목록'],['layout','레이아웃 템플릿'],['rotate','순환 설정']].map(([key,label])=>`<button class="bare" aria-pressed="${themeTab===key}" onclick="setThemeTab('${key}')">${studioIcon(key)}${tr(label)}</button>`).join('')}
  <div class="grow"></div>
  <label class="motionOption"><input type="checkbox" id="themeMotion">움직임 활성화</label>
  <button class="mini" onclick="post('import')">가져오기</button>
  <button class="mini" onclick="exportCurrentTheme()">내보내기</button>
  <button class="mini prime" onclick="newTheme()">＋ 새 테마</button></div>`
 $('themeMotion').checked=motionEnabled
 $('themeMotion').onchange=e=>{
  motionEnabled=e.target.checked
  save('themeMotion',motionEnabled)
  tick(true)
 }
 if(layout){
  page.insertAdjacentHTML('beforeend',`<div class="layoutScroll"><div class="card" id="panelControls" data-index="${prefs.idx}"></div></div>`)
  panelControls()
  page.querySelector('.layoutScroll').scrollTop=layoutScroll
  page.querySelector('.layoutScroll').prepend($('hudScope'))

  return
 }
 page.insertAdjacentHTML('beforeend',`<div class="flow themeSearchBar">
  <div class="searchField">${studioIcon('search')}<input type="search" id="themeSearch" placeholder="이름·태그 검색" aria-label="이름·태그 검색"></div>
  <button class="mini favorite" aria-pressed="${favoritesOnly}" onclick="favoritesOnly=!favoritesOnly;filterThemes()">${studioIcon('star')}즐겨찾기</button>
  <label><input type="checkbox" id="motionOnly">움직이는 테마만</label>
  <label><input type="checkbox" id="pixelOnly">픽셀 아트만</label>
  <label><input type="checkbox" id="artOnly">배경만 보기</label>
  <div class="grow"></div><small id="themeCount" aria-live="polite"></small>
  <button class="bare mini" onclick="locateTheme()">현재 테마 찾기</button>
  <button class="bare mini" id="clearSearch" onclick="clearThemeSearch()">필터 초기화</button></div>
  <div class="flow familyFilter" id="categoryFilter" aria-label="테마 대분류"></div>
  <div class="flow familyFilter" id="familyFilter" aria-label="테마 모음"></div>
  <div class="flow themeOptions" ${rotation?'':'hidden'}><label><input id="cycle" type="checkbox">전체 순환</label><label>기본 간격<input id="duration" type="number" min="5" max="86400" value="${prefs.seconds}">초</label>
  <div class="grow"></div><small>순환 포함</small><b id="cycleCount"></b><button class="mini" onclick="includeResults(true)">결과 전체 포함</button><button class="mini" onclick="includeResults(false)">결과 전체 제외</button></div>
  <div class="tiles" id="tiles"></div><p id="themeEmpty" hidden>검색 결과가 없습니다.</p>`)
 $('motionOnly').checked=motionOnly
 $('motionOnly').onchange=e=>{
  motionOnly=e.target.checked
  filterThemes()
 }
 $('pixelOnly').checked=pixelOnly
 $('pixelOnly').onchange=e=>{pixelOnly=e.target.checked;filterThemes()}
 $('artOnly').checked=artOnly
 $('artOnly').onchange=e=>{
  artOnly=e.target.checked
  for(const canvas of $('tiles').querySelectorAll('[data-ready]')){
   if(canvas.getBoundingClientRect().width)paintThemeTile(canvas,themes[canvas.dataset.theme])
  }
 }
 $('cycleCount').textContent=themes.filter(t=>!t.skip).length
 $('cycle').checked=prefs.rotate
 $('cycle').onchange=e=>{
  prefs.rotate=e.target.checked
  if(!prefs.rotate){persist();return}
  const first=themes.findIndex(t=>!t.skip)
  if(first<0){prefs.rotate=e.target.checked=false;return note('한 개 이상 선택해주세요.')}
  apply(themes[prefs.idx].skip?first:prefs.idx)
 }
 $('duration').onchange=e=>{prefs.seconds=e.target.value=clamp(e.target.value,5,86400);startAt=Date.now();persist()}
 function filterButton(container,key,label,select){
  const button=document.createElement('button')
  button.textContent=tr(label)
  button.append(document.createElement('small'))
  button.dataset.family=key
  button.onclick=select
  container.append(button)
 }
 function selectCategory(category){
  themeCategory=category
  themeFamily=''
  showFamilies()
  filterThemes()
 }
 function showFamilies(){
  const group=$('familyFilter')
  group.replaceChildren()
  const families=themeCategories[themeCategory]||[]
  group.hidden=families.length<2
  if(group.hidden)return
  const select=key=>{themeFamily=key;filterThemes()}
  filterButton(group,'','전체',()=>select(''))
  for(const key of families)filterButton(group,key,themeFamilies[key],()=>select(key))
 }
 filterButton($('categoryFilter'),'','전체',()=>selectCategory(''))
 for(const [category,families] of Object.entries(themeCategories)){
  const label=families.length===1?themeFamilies[families[0]]:category
  filterButton($('categoryFilter'),category,label,()=>selectCategory(category))
 }
 showFamilies()
 const search=$('themeSearch')
 search.value=themeQuery
 search.oninput=()=>{themeQuery=search.value;filterThemes()}
 const featured=featuredThemeIndex()
 themes.forEach((t,i)=>{
  const el=document.createElement('div')
  // Change only grid order. Saved selections and rotation use the original indices.
  if(i===featured)el.style.order='-1'
  el.className='tile'+(active===i?' active':'')
  el.innerHTML=`<button class="themePreview" aria-pressed="${active===i}" aria-label="${esc(tr(t.name))} ${tr('적용')}"><canvas></canvas>${hasMotion(t)?'<span class="motionBadge" title="움직이는 테마">GIF</span>':''}</button>
   <div class="tileActions">
    <button class="bare favorite" aria-pressed="${!!t.favorite}" title="즐겨찾기" aria-label="즐겨찾기">${studioIcon('star')}</button>
    <button class="bare themeName" title="${esc(t.name)}" onclick="apply(${i})"><b>${esc(t.name)}</b></button>
    <small class="selectedTheme">적용 중</small>
    ${rotation?'':`<button class="bare" title="편집" aria-label="편집" onclick="editAt(${i})">${studioIcon('edit')}</button>
    <button class="bare" title="복제" aria-label="복제" onclick="copyTheme(${i})">${studioIcon('copy')}</button>
    <button class="bare deleteTheme" title="삭제" aria-label="삭제" onclick="removeTheme(${i})">${studioIcon('trash')}</button>`}
   </div>`
  el.querySelector('.favorite').onclick=e=>{
   t.favorite=!t.favorite
   if(!saveThemes())t.favorite=!t.favorite
   e.currentTarget.setAttribute('aria-pressed',String(t.favorite))
   if(favoritesOnly)filterThemes(false)
  }
  if(rotation){
   el.insertAdjacentHTML('beforeend',`<div class="line rotation"><label><input type="checkbox" class="include">순환 포함</label>
    <label><input type="number" min="0" max="86400" class="period" title="0초는 기본 간격을 사용합니다" aria-label="개별 표시 시간">초</label></div>`)
   const cb=el.querySelector('.include'),sec=el.querySelector('.period')
   cb.checked=!t.skip
   cb.onchange=()=>{t.skip=!cb.checked;saveRotation()}
   sec.value=t.duration||0
   sec.onchange=()=>{let n=Math.round(+sec.value);sec.value=t.duration=n?clamp(n,5,86400):0;saveThemes()}
  }
  $('tiles').append(el)
  el.querySelector('.themePreview').onclick=()=>apply(i)
  const canvas=el.querySelector('canvas')
  canvas.dataset.theme=String(i)
  tileObserver.observe(canvas)
 })
 filterThemes()
 $('tiles').scrollTop=scroll
}
function saveRotation(){
 saveThemes()
 const count=themes.filter(t=>!t.skip).length
 $('cycleCount').textContent=count
 if(!count){prefs.rotate=false;$('cycle').checked=false;persist()}
}
function includeResults(include){
 for(const [i,tile] of [...$('tiles').children].entries()){
  if(tile.hidden)continue
  themes[i].skip=!include
  tile.querySelector('.include').checked=include
 }
 saveRotation()
}
function locateTheme(){
 clearThemeSearch()
 const tile=$('tiles').children[active>=0?active:prefs.idx]
 tile.scrollIntoView({block:'center'})
 tile.querySelector('.themePreview').focus({preventScroll:true})
}
function clearThemeSearch(){
 themeQuery=themeFamily=themeCategory=''
 favoritesOnly=false
 motionOnly=pixelOnly=false
 $('pixelOnly').checked=false
 $('motionOnly').checked=false
 $('themeSearch').value=''
 $('categoryFilter').firstElementChild.click()
}
function filterThemes(reset=true){
 if(reset)$('tiles').scrollTop=0
 $('clearSearch').disabled=!(themeQuery||themeCategory||favoritesOnly||motionOnly||pixelOnly)
 document.querySelector('.themeSearchBar .favorite').setAttribute('aria-pressed',String(favoritesOnly))
 const terms=themeQuery.toLocaleLowerCase().split(/\s+/).filter(Boolean)
 const counts=new Map()
 let count=0,total=0
 for(const [i,el] of [...$('tiles').children].entries()){
  const t=themes[i],family=themeGroup(t),category=categoryByFamily[family]
  const pixel=isPixelArt(t),moving=hasMotion(t)
  let matches=(!motionOnly||moving)&&(!pixelOnly||pixel)&&(!favoritesOnly||t.favorite)
  if(matches&&terms.length){
   const words=[t.name,category,themeFamilies[family],photos[t.scene]?.tags||'']
   if(pixel)words.push('픽셀 아트','도트','pixel')
   if(moving)words.push('GIF','움직이는 테마')
   const searchable=words.concat(words.map(tr)).join(' ').toLocaleLowerCase()
   matches=terms.every(term=>searchable.includes(term))
  }
  if(matches){
   total++
   counts.set(family,(counts.get(family)||0)+1)
  }
  el.hidden=!matches||!!themeCategory&&themeCategory!==category||!!themeFamily&&family!==themeFamily
  if(!el.hidden)count++
 }
 const categoryCount=category=>category?themeCategories[category].reduce((n,id)=>n+(counts.get(id)||0),0):total
 for(const [id,key] of [['categoryFilter',themeCategory],['familyFilter',themeFamily]]){
  for(const button of $(id).children){
   const value=button.dataset.family,selected=value===key
   const n=id==='categoryFilter'?categoryCount(value):value?(counts.get(value)||0):categoryCount(themeCategory)
   button.querySelector('small').textContent=n
   button.disabled=!!value&&!selected&&!n
   button.classList.toggle('active',selected)
   button.setAttribute('aria-pressed',String(selected))
  }
 }
 $('themeCount').textContent=count+' / '+themes.length
 $('themeEmpty').hidden=count!==0
}
function editAt(i){undo=[];route('editor');editorIndex=i;editor();tick(true)}
function newTheme(){themes.push({...preset('내 테마 '+(themes.length+1),'#0d1425','#20385d',[W('CLOCK',6,23,124)]),panel:null});saveThemes();editAt(themes.length-1)}
function copyTheme(i){let t=structuredClone(themes[i]);t.id='';t.favorite=false;t.name+=' 복사';themes.push(t);if(!saveThemes()){themes.pop();return}gallery()}
function removeTheme(i){
 if(themes.length<=1)return note('마지막 테마는 남겨두세요.')
 if(!confirm(tr(themes[i].name)+' · '+tr('테마를 삭제할까요?')))return
 if(i==prefs.idx)prefs.on=false
 if(i==prefs.gameIndex)prefs.game=''
 const removed=themes.splice(i,1)[0]
 for(let k of ['idx','gameIndex'])prefs[k]=clamp(prefs[k]-(prefs[k]>i?1:0),0,themes.length-1)
 if(saveThemes())backgroundMedia.discard(removed.clip)
 persist();gallery();tick(true)
}
function settingsPage(){
 page.innerHTML=`<div class=shelf>
 <div class="card languageRow"><label for="studioLanguage">언어</label><select id="studioLanguage">
  <option value="auto">Windows와 동일</option><option value="ko" translate="no">한국어</option>
  <option value="en">English</option><option value="ja">日本語</option><option value="zh">简体中文</option>
 </select></div>
 <div class=card><h3>디스플레이 자동화</h3>
 <div class=line><label><input id=nightSwitch type=checkbox>야간 자동 조절</label><label>밝기<input type=number id=nl min=1 max=100 value="${prefs.nightLevel}">%</label></div>
 <div class=line><input type=time id=fromTime value="${prefs.start}">부터<input type=time id=toTime value="${prefs.end}">까지</div>
 <div class=line><label><input id=lockOff type=checkbox>Windows 잠금·절전 시 패널 끄기</label></div>
 <div class=line>화면 보호<label><input type=number min=0 max=240 id=idleMin value="${prefs.idle}" aria-label="화면 보호 대기 시간">분 후</label></div><p>입력이 없으면 움직이는 시계로 바꾸고 입력 시 복원합니다. 0분은 해제입니다.</p>
 <div class=line>게임 모드<select id=gameTheme>${themes.map((v,i)=>'<option value="'+i+'">'+esc(v.name)+'</option>').join('')}</select></div>
 <input id=gameNames style="width:100%" placeholder="예) game.exe, racing.exe" value="${esc(prefs.game)}">
 <p>앱별 프리셋이 우선합니다. 게임 모드는 실행 파일 이름을 비우면 해제됩니다.</p>
 <button class=prime id=saveAuto>자동화 저장</button><button class=bare id=autoBack>자동 전환 재개</button></div>
 <div class=card><h3>앱 설정</h3><div class=line><label><input type=checkbox id=bootToggle>로그인 시 트레이 시작</label><label><input id=delay aria-label="시작 지연 시간" type=number min=0 max=120 value="${delay}">초 후</label></div>
 <div class=line><label><input id=safe type=checkbox>전송 오류 시 30초간 최대 12 FPS</label><button id=saveBoot>적용</button></div>
 <h3 style="margin-top:26px">포인트 색상</h3><div id="skins" role="group" aria-label="포인트 색상"></div>
 <div class="accentEditor">
  <button type="button" id="customSkin">사용자 지정</button>
  <input type="color" id="skinPicker" aria-label="색상 선택">
  <label for="skinHex">HEX</label>
  <input type="text" id="skinHex" aria-label="HEX" aria-describedby="skinError" placeholder="#RRGGBB" autocomplete="off" spellcheck="false">
 </div>
 <small id="skinError" role="alert" hidden>3자리 또는 6자리 HEX 코드를 입력하세요.</small>
 <div id="updateSettings"><b></b><p></p><progress max="100" hidden></progress>
 <button class="updateAction">업데이트 확인</button></div>
 <div class=line><button onclick="post('retry')">USB 재연결</button></div><p>USB 연결이 끊겼을 때 다시 연결하세요.</p></div>
 <div class=card style="grid-column:1/-1"><h3>이번 실행의 연결 기록</h3><div id=events class=log></div></div></div>`
 studioUpdates.bind()
 studioLocale.bind()
 $('events').textContent=statsLog.join('\n')||'연결 기록이 없습니다.'
 $('bootToggle').checked=boot;$('safe').checked=prefs.safe;$('nightSwitch').checked=prefs.night;$('lockOff').checked=!!prefs.lockOff;$('gameTheme').value=prefs.gameIndex
 $('saveAuto').onclick=()=>{Object.assign(prefs,{game:$('gameNames').value.trim(),gameIndex:+$('gameTheme').value,idle:clamp($('idleMin').value,0,240),night:$('nightSwitch').checked,lockOff:$('lockOff').checked,nightLevel:clamp($('nl').value,1,100),start:$('fromTime').value||'22:00',end:$('toTime').value||'07:00'});temporary=false;persist();lights();tick(true);settingsPage();note('자동화를 저장했습니다.')}
 $('autoBack').onclick=()=>{temporary=false;tick(true);note('자동 전환을 재개했습니다.')}
 $('saveBoot').onclick=()=>{post('boot|'+Number($('bootToggle').checked)+'|'+Math.round(clamp($('delay').value,0,120)));prefs.safe=$('safe').checked;persist();lights();note('앱 설정을 적용했습니다.')}
 accentControls()
}

function exportCurrentTheme(){
 const t=themes[prefs.idx]
 post((t.clip?'exportClip|'+t.clip+'|':'export|')+JSON.stringify(t))
}
function current(){return themes[editorIndex]}
function widgets(){
 const theme=current()
 const layout=theme.panel?.wide?theme.panel:theme
 return portrait?layout.tall:layout.wide
}
function checkpoint(){undo.push(structuredClone(current()));if(undo.length>15){const old=undo.shift();if(!saveError)backgroundMedia.discard(old.clip)}}
function redraw(){
 if(!$('stage'))return
 const theme=current()
 const adjusting=theme.image&&backgroundMedia.adjusting
 const preview=adjusting||theme.panel?.id==='free'?theme:{...theme,panel:null}
 boxes=paint($('stage'),preview,portrait,adjusting?-1:selected,false,theme.clip&&motionEnabled?performance.now()/1000:null)
}
function changedTheme(rebuild=true){
 if(current().panel?.id!=='free')current().panel=null
 if(editorIndex===prefs.idx)prefs.lastPanel=current().panel
 saveThemes();if(rebuild)editor();redraw();tick(true)}
function alter(fn){checkpoint();fn();selected=clamp(selected,0,widgets().length-1);changedTheme()}
function editor(){
 let t=current(),items=widgets(),v=items[selected]
 page.innerHTML=`<div class=flow><button onclick="route('themes')">‹ 목록</button><input id=tname maxlength=26 value="${esc(t.name)}" class=grow><button id=undo>↶ 실행 취소</button><button onclick="orientEditor()" title="출력 방향도 함께 바뀝니다">${portrait?'가로':'세로'}로 전환</button><button class=prime onclick="apply(editorIndex);note('패널에 적용했습니다.')">패널 적용</button></div>
 <p>${t.panel&&t.panel.id!=='free'?'원본 위젯을 편집하면 이 배경은 원본 배치로 전환됩니다. ':''}위젯을 드래그해 이동하세요. 변경 사항은 자동 저장됩니다.</p>
 <div class="mediaEdit card">
 <div class=flow><button id=choose>사진 추가</button><input hidden type=file accept="image/png,image/jpeg,image/webp" id=photo>
 <button id=chooseClip>GIF · 동영상 추가</button><span id=clipStatus role=status></span><button id=cancelClip hidden>취소</button>
 <button class=bare id=noPhoto>제거</button>
 ${t.image?`<button id=adjustBg>배경 조정</button><label>확대<input type=range min=100 max=500 step=1 id=bgZoom></label><output id=zoomValue></output>
 <button id=bgCenter>가운데</button><button id=bgFit>전체 보기</button><button id=bgReset>채우기</button>`:''}</div>
 <small id=adjustHelp hidden>드래그로 이동 · 휠로 확대/축소 · 가로와 세로는 따로 저장됩니다. 위젯을 옮기려면 배경 조정을 끄세요.</small>
 </div>
 <div id=designer><div><canvas id=stage></canvas></div>
 <div class=card><div class=flow><label>배경<input type=color id=bg value="${t.bg}"><input type=color id=end value="${t.end}"></label>불투명도<input type=range id=opacity min=0 max=100 value=${t.opacity}><output id=op>${t.opacity}%</output></div>
 <div class="line flow"><select id=widgetType>${kinds.map(k=>'<option value="'+k+'">'+(titles[k]||k)+'</option>').join('')}</select><button id=addW>＋ 위젯</button><select class=grow id=which>${items.map((a,i)=>'<option value="'+i+'">'+(i+1)+' · '+(titles[a.key]||a.key)+'</option>').join('')}</select><button id=duplicate>복제</button><button id=removeW>삭제</button></div>
 ${!v?'':`<div class="line flow"><input class=grow id=caption placeholder="문구 또는 값 앞에 붙일 이름" maxlength=80 value="${esc(v.text)}"><input type=color id=color value="${v.color}"><label><input type=checkbox id=bold>굵게</label><label><input type=checkbox id=lock>이동 잠금</label><button id=front>맨 앞으로</button></div>
 <div class=flow>${['x','y','size','width'].map((k,i)=>'<label>'+['X %','Y %','크기','폭 %'][i]+'<input id="w'+k+'" type=number min=0 value="'+v[k]+'"></label>').join('')}<button id=center>가운데</button></div>`}
 <p>배경 불투명도를 0%로 설정하면 위젯만 표시됩니다.</p></div></div>`
 $('undo').disabled=!undo.length;$('undo').onclick=()=>{themes[editorIndex]=undo.pop();selected=0;if(saveThemes())backgroundMedia.discard(t.clip);editor();tick(true)}
 $('tname').onchange=e=>alter(()=>t.name=e.target.value.trim()||'내 테마')
 for(let k of ['bg','end','opacity']){$(k).onpointerdown=checkpoint;$(k).oninput=e=>{t[k]=k=='opacity'?+e.target.value:e.target.value;$('op').textContent=t.opacity+'%';redraw()};$(k).onchange=()=>changedTheme(false)}
 $('which').value=selected;$('which').onchange=e=>{selected=+e.target.value;editor()}
 $('addW').onclick=()=>{if(items.length>=32)return note('위젯은 최대 32개입니다.');alter(()=>{let k=$('widgetType').value;selected=items.push(W(k,6,40,58,mint,k=='TEXT'?'새 문구':sensorKeys.includes(k)?k+'  ':'',portrait?84:35))-1})}
 $('duplicate').disabled=!v||items.length>=32;$('removeW').disabled=!v
 if(v){
 $('duplicate').onclick=()=>alter(()=>{selected=items.push({...v,x:Math.min(90,v.x+3),y:Math.min(90,v.y+8),lock:false})-1})
 $('removeW').onclick=()=>alter(()=>items.splice(selected,1))
 $('front').onclick=()=>alter(()=>{items.splice(selected,1);selected=items.push(v)-1})
 $('center').onclick=()=>alter(()=>{if(!v.lock){v.x=Math.round(50-50*boxes[selected].w/$('stage').width);v.y=Math.round(50-50*boxes[selected].h/$('stage').height)}})
 for(let k of ['bold','lock']){$(k).checked=v[k];$(k).onchange=e=>alter(()=>v[k]=e.target.checked)}
 for(let k of ['caption','color','wx','wy','wsize','wwidth']){
 let el=$(k);el.onfocus=checkpoint;el.oninput=()=>{if(k=='caption')v.text=el.value;else if(k=='color')v.color=el.value;else if(el.value!=='')v[k.slice(1)]=clamp(el.value,k=='wsize'?10:k=='wwidth'?3:0,k=='wsize'?440:k=='wwidth'?100:99);redraw()};el.onchange=()=>changedTheme(false)
 if(v.lock&&['wx','wy'].includes(k))el.disabled=true
 }}
 redraw();let c=$('stage')
 function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
 c.onpointerdown=e=>{let [x,y]=point(e),i=boxes.findLastIndex(b=>x>=b.x-8&&x<=b.x+b.w+8&&y>=b.y-9&&y<=b.y+b.h+9)
 if(i<0)return;selected=i;redraw();if(items[i].lock){editor();return}
 checkpoint();dragItem={dx:x-boxes[i].x,dy:y-boxes[i].y,w:boxes[i].w,h:boxes[i].h};c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!dragItem||!c.hasPointerCapture(e.pointerId))return;let [x,y]=point(e),d=dragItem
 items[selected].x=+(clamp(x-d.dx,0,c.width-d.w)*100/c.width).toFixed(1);items[selected].y=+(clamp(y-d.dy,0,c.height-d.h)*100/c.height).toFixed(1);redraw()}
 c.onlostpointercapture=()=>{dragItem=null;changedTheme()}
 backgroundMedia.bind(t,c)
 if(t.clip)backgroundMedia.preview(c,t)
}
function orientEditor(){post('turn|'+Number(!portrait)+'|panel')}

function hardwarePage(){
 page.innerHTML='<div class=flow><h3 class=grow>실시간 측정 · 최근 60초</h3><button onclick="hist={};hardwarePage()">기록 초기화</button><button onclick="post(\'specs\')">사양 새로고침</button></div><div class=tiles id=graphs></div><div class=card id=pc></div><p>그래프를 누르면 해당 항목을 오버레이에 추가합니다. 측정되지 않는 값은 — 로 표시됩니다.</p><div class=flow id=moreSensors></div>'
 warningCard()
 for(let k of graphKeys){
 let d=document.createElement('button');d.className='tile';d.title='오버레이에 추가';d.onclick=()=>window.addSensor(k)
 d.innerHTML='<div class=line><b>'+({'CPU TEMP':'CPU 온도','GPU TEMP':'GPU 온도','GPU W':'GPU 전력'}[k]||k)+'</b><span class=big>—</span></div><canvas width=320 height=64></canvas><small></small>';d.dataset.key=k;$('graphs').append(d)}
 displayHardware()
}
function displayHardware(){
 if(!$('graphs'))return
 $('pc').innerHTML=spec.length?spec.map((s,i)=>'<div class=line><small>'+['CPU · 코어 · 스레드','그래픽','메인보드','메모리 · 속도','저장 장치','화면'][i]+'</small><span>'+esc(s)+'</span></div>').join(''):'시스템 사양을 읽고 있습니다…'
 for(let d of $('graphs').children){
 let k=d.dataset.key,pts=(hist[k]||[]).filter(p=>p.t>Date.now()-60000),arr=pts.map(p=>p.v)
 d.querySelector('span').textContent=values[k]||'—'
 let g=d.querySelector('canvas').getContext('2d');g.clearRect(0,0,320,64)
 if(!arr.length){d.querySelector('small').textContent='측정값 없음';continue}
 let min=Math.min(...arr),max=Math.max(...arr),avg=arr.reduce((a,b)=>a+b,0)/arr.length
 d.querySelector('small').textContent='최저 '+min+'　평균 '+avg.toFixed(1)+'　최고 '+max
  drawSensorGraph(g,k,0,0,320,64,prefs.skin)
 }
 let list=Object.keys(values).filter(k=>sensorKeys.includes(k)&&values[k]&&values[k]!='—'&&!graphKeys.includes(k))
 $('moreSensors').replaceChildren()
 for(let k of list){let b=document.createElement('button');b.className='chip';b.textContent=k+'　'+values[k];b.onclick=()=>window.addSensor(k);$('moreSensors').append(b)}
}
let lastOrientation=portrait,lastChoicePaint=0
chrome.webview.addEventListener('message',e=>{
 if(e.data==='motionFrame'){motionFrame();return}
 if(e.data.startsWith('img|'))return
 let [k,a,b,c,d,p,g,ct,gt]=e.data.split('|')
 if(k=='watch'){
  if(temporary&&(fg!==b||+a<2))temporary=false
  idleSec=+a;fg=b;lastTx=c;connected=d=='1';wanted=p=='1'
  window.observePreset?.(b)
  connection()
 }
 if(k=='music'){track=a;artist=b;album=c}
 if(k=='peak'){peaks.shift();peaks.push(clamp(+a,0,1));if(peaks.length&&audioOn&&Date.now()-lastPeakPaint>=245){lastPeakPaint=Date.now();tick()}}
 if(k=='metrics'){
 Object.assign(values,{CPU:a,RAM:b,FPS:c,APP:d,GPU:g,'CPU TEMP':ct,'GPU TEMP':gt})
 samplePanels()
 }
 if(k=='extra'){for(let key of sensorKeys)if(!['CPU','GPU','RAM','CPU TEMP','GPU TEMP','FPS'].includes(key))delete values[key];for(let item of a.split(';')){let [key,v]=item.split('=');if(key)values[key]=v}}
 if(k=='metrics'||k=='extra')updateSensors()
 if(k==='metrics'&&view==='themes'&&Date.now()-lastChoicePaint>4000){
  lastChoicePaint=Date.now()
  refreshPanelChoices()
 }
 if(k==='metrics')window.updateWarning?.()
 if(k=='specs'){spec=e.data.split('|').slice(1);displayHardware()}
 if(k=='boot'){boot=+a==1;delay=+b;if($('bootToggle')){$('bootToggle').checked=boot;$('delay').value=delay}}
 if(k=='source'&&view=='display'&&a=='region')window.revealSource();if(k=='orientation'&&lastOrientation!=portrait){lastOrientation=portrait;if(view=='editor'){selected=0;editor()}tick(true)}
 if(k=='backlight'){physical=a=='1';lights();log(physical?'NKP02 백라이트 연결':'장치 모델 미확인 · 영상 밝기 사용')}
 if(k=='panelToggle'){if(!connected){note('패널 연결 후 사용하세요.');return}$('blank').click()}
 if(k=='wake')$('wake').click()
 if(k=='off'){physical=false;lights()}
 if(k==='clip'){backgroundMedia.result(a,b,c);return}
 if(k=='import'||k==='clipImport'){
 const id=k==='clipImport'?a:''
 try{let t=cleanTheme(JSON.parse(e.data.slice(id?k.length+id.length+2:7)));t.clip=id
 if(id&&!t.image)throw Error()
 t.id='';t.panel??=null;themes.push(t);if(!saveThemes()){themes.pop();backgroundMedia.discard(id);return}route('themes');note('가져온 테마를 목록 끝에 추가했습니다.')}catch{backgroundMedia.discard(id);note('테마 파일을 읽을 수 없습니다.')}}
 if(k=='stats')connection()
 if(k=='on'||k=='off'){connected=k=='on';lights();log(connected?a+' 연결됨':'전송 중지');connection()}
 if(k=='note')log(a)
 if(k=='source'){connection();log('소스 변경 · '+a);if(view=='video'&&tab!='video')show('video',false)}
})
$('screen').addEventListener('click',selectPanelSensor)
post('boot')
route('home')
setInterval(()=>{tick();if(view=='hardware')displayHardware()},1000)
