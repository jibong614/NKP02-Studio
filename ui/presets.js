// Screen presets are local to this WebView profile, like the playlist and themes.
(()=>{
const slots=9
const stored=read('screenPresetsV1',{})
const profiles=Array.from({length:slots},(_,i)=>stored.profiles?.[i]||null)
let autoEnabled=stored.autoEnabled!==false
let scheduleEnabled=stored.scheduleEnabled!==false
let ignoredSchedule=-1,autoReason=''
let shortcuts=stored.shortcuts!==false
let unavailable=[]
let original=null, autoSlot=-1, selectedSlot=-1, ignoredApp=''
let foreground='', appNames=[]
const appKey=name=>name.trim().toLowerCase().replace(/\.exe$/,'')
const names=value=>[...new Set(value.split(',').map(appKey).filter(Boolean))]
const weekdays=['일','월','화','수','목','금','토']
const dayLength=24*60,weekLength=7*dayLength
const minutes=time=>Number(time.slice(0,2))*60+Number(time.slice(3))
// A day refers to the start of a reservation, including overnight ones.
function intervals(rule){
 const start=minutes(rule.start),end=minutes(rule.end)
 const duration=(end-start+dayLength)%dayLength
 return rule.days.map(day=>[day*dayLength+start,day*dayLength+start+duration])
}
function atTime(now){
 if(!scheduleEnabled)return -1
 const point=now.getDay()*dayLength+now.getHours()*60+now.getMinutes()
 return profiles.findIndex(p=>p?.schedule&&intervals(p.schedule).some(([start,end])=>
  (start<=point&&point<end)||(start<=point+weekLength&&point+weekLength<end)))
}
function conflict(slot,rule){
 const ranges=intervals(rule)
 return profiles.find(p=>p&&p!==profiles[slot]&&p.schedule&&intervals(p.schedule).some(([a,b])=>
  ranges.some(([start,end])=>[-weekLength,0,weekLength].some(shift=>start<b+shift&&a+shift<end))))
}
function scheduleSummary(rule){
 if(!rule)return '시간 예약 추가'
 const days=rule.days.length===7?'매일':rule.days.map(day=>weekdays[day]).join('·')
 return days+'  '+rule.start+' ~ '+(rule.start>rule.end?'다음 날 ':'')+rule.end
}
function scheduleEditor(row,slot){
 const profile=profiles[slot]
 const rule=profile.schedule||{days:[1,2,3,4,5],start:'09:00',end:'18:00'}
 const panel=document.createElement('details')
 panel.className='scheduleEditor'
 panel.innerHTML=`<summary></summary>
  <div class="scheduleDays">${weekdays.map((day,i)=>`<label><input type="checkbox" value="${i}"><span>${day}</span></label>`).join('')}</div>
  <div class="flow"><label>시작<input type="time" value="${rule.start}" required></label>
   <label>종료<input type="time" value="${rule.end}" required></label></div>
  <div class="flow"><button data-save>예약 저장</button><button data-clear class="bare">예약 삭제</button></div>`
 const days=[...panel.querySelectorAll('input[type=checkbox]')]
 const [start,end]=panel.querySelectorAll('input[type=time]')
 const clear=panel.querySelector('[data-clear]')
 const summary=panel.querySelector('summary')
 summary.textContent=scheduleSummary(profile.schedule)
 clear.hidden=!profile.schedule
 days.forEach((el,i)=>el.checked=rule.days.includes(i))
 function update(next){
  profile.schedule=next
  saveProfiles()
  summary.textContent=scheduleSummary(next)
  clear.hidden=!next
  panel.open=false
  if(ignoredSchedule===slot)ignoredSchedule=-1
  observeSchedule()
  note(next?'시간 예약을 저장했습니다.':'시간 예약을 삭제했습니다.')
 }
 panel.querySelector('[data-save]').onclick=()=>{
  const next={days:days.filter(el=>el.checked).map(el=>+el.value),start:start.value,end:end.value}
  if(!next.days.length)return note('요일을 하나 이상 선택하세요.')
  if(!start.reportValidity()||!end.reportValidity())return
  if(next.start===next.end)return note('시작과 종료 시간을 다르게 지정하세요.')
  const other=conflict(slot,next)
  if(other)return note(other.name+' 프리셋과 예약 시간이 겹칩니다.')
  update(next)
 }
 clear.onclick=()=>update(null)
 panel.ontoggle=()=>{
  if(panel.open)panel.scrollIntoView({block:'nearest'})
 }
 row.insertBefore(panel,row.querySelector('.flow'))
}
const cycleList=(Array.isArray(stored.cycle)?stored.cycle:[]).filter(item=>
 profiles[item?.slot]&&Number.isInteger(item.seconds)&&item.seconds>=5&&item.seconds<=3600)
let cycleRun=null
const cycleReason='화면 순환'
function startCycle(){
 if(cycleList.length<2)return note('순환할 프리셋을 두 개 이상 추가하세요.')
 cycleRun={index:0,remaining:cycleList[0].seconds*1000,until:0,paused:false,screen:null}
 observeSchedule()
 refreshCycle()
}
function stopCycle(){
 cycleRun=null
 observeSchedule()
 refreshCycle()
}
function pauseCycle(){
 if(!cycleRun)return
 cycleRun.paused=!cycleRun.paused
 observeSchedule()
 refreshCycle()
}
function cycleSlot(now,blocked,focus){
 const run=cycleRun
 if(!run)return -1
 if(blocked||run.paused||focus){
  if(run.until){
   run.remaining=Math.max(0,run.until-now)
   run.until=0
  }
  if(blocked&&!focus&&autoReason===cycleReason&&autoSlot>=0&&!run.screen)run.screen=captureScreen(true)
  if(blocked||focus)return -1
 }else{
  if(!run.until)run.until=now+run.remaining
  if(now>=run.until){
   run.index=(run.index+1)%cycleList.length
   run.until=now+cycleList[run.index].seconds*1000
   run.screen=null
  }
 }
 return cycleList[run.index].slot
}
function refreshCycle(now=Date.now()){
 if(view!=='presets')return
 const status=$('cycleStatus')
 if(!status)return
 const run=cycleRun
 $('cycleEdit').disabled=!!run
 $('cycleStart').hidden=!!run
 $('cycleStart').disabled=cycleList.length<2
 $('cyclePause').hidden=$('cycleStop').hidden=!run
 $('cyclePause').textContent=run?.paused?'계속':'일시정지'
 if(!run){
  status.textContent=cycleList.length<2?'프리셋을 두 개 이상 추가하세요.':cycleList.length+'개 화면 · '+cycleList.reduce((sum,item)=>sum+item.seconds,0)+'초마다 한 바퀴'
  return
 }
 const entry=cycleList[run.index]
 const left=Math.ceil((run.until?Math.max(0,run.until-now):run.remaining)/1000)
 const label=run.paused?'일시정지':run.until?'순환 중':'자동 전환 대기 중'
 status.textContent=label+' · '+profiles[entry.slot].name+' · '+left+'초 남음'
}
function cycleEditor(){
 const panel=$('cycleEdit')
 panel.innerHTML='<div class="flow"><select id="cycleSelect" aria-label="순환할 프리셋"></select><button id="cycleAdd">추가</button></div><div id="cycleList"></div>'
 const select=$('cycleSelect')
 profiles.forEach((p,slot)=>{
  if(p&&!cycleList.some(item=>item.slot===slot))select.add(new Option((slot+1)+'번 · '+p.name,slot))
 })
 $('cycleAdd').disabled=!select.options.length
 $('cycleAdd').onclick=()=>{
  if(!select.value||cycleRun)return
  cycleList.push({slot:+select.value,seconds:30})
  saveProfiles()
  cycleEditor()
 }
 cycleList.forEach((entry,i)=>{
  const row=document.createElement('div')
  row.className='cycleRow'
  row.innerHTML=`<b class="grow"></b><label><input type="number" min="5" max="3600" value="${entry.seconds}" aria-label="표시 시간">초</label>
   <button aria-label="위로">↑</button><button aria-label="아래로">↓</button><button>제외</button>`
  row.querySelector('b').textContent=(entry.slot+1)+'번 · '+profiles[entry.slot].name
  const input=row.querySelector('input')
  input.onchange=()=>{
   entry.seconds=Math.max(5,Math.min(3600,Math.round(+input.value||30)))
   input.value=entry.seconds
   saveProfiles()
   refreshCycle()
  }
  const [up,down,remove]=row.querySelectorAll('button')
  up.disabled=i===0
  down.disabled=i===cycleList.length-1
  function move(target){
   if(cycleRun)return
   cycleList.splice(i,1)
   if(target>=0)cycleList.splice(target,0,entry)
   saveProfiles()
   cycleEditor()
  }
  up.onclick=()=>move(i-1)
  down.onclick=()=>move(i+1)
  remove.onclick=()=>move(-1)
  $('cycleList').append(row)
 })
 refreshCycle()
}
function saveProfiles(){
 save('screenPresetsV1',{profiles,autoEnabled,shortcuts,scheduleEnabled,cycle:cycleList})
 const titles=profiles.map(p=>p?encodeURIComponent(p.name):'')
 post(['presetKeys',+shortcuts,...titles].join('|'))
}
function captureScreen(forReturn=false){
 const kind=source==='waiting'?'screen':source
 const isVideo=kind==='youtube'||kind==='file'
 const theme=forReturn?(prefs.on?themes[prefs.idx]:null):active>=0?themes[active]:null
 if(theme&&!theme.id){
  theme.id=crypto.randomUUID()
  if(!saveThemes()){theme.id='';return null}
 }
 const media=isVideo?playing||read('lastItem',null):null
 if(isVideo&&!media)return null
 if(kind==='region'&&!currentArea)return null
 return {
  source:kind,area:kind==='region'?[...currentArea]:null,window:kind==='window'?currentWindow:null,
  facing:[+portrait,+(read('facing',[0,0])[1]||0)],
  layout:structuredClone(cfg),hud:window.hudSnapshot(),split:structuredClone(window.splitSettingsSnapshot?.()||null),
  theme:theme?.id||'',themeName:theme?.name||'',rotate:!!prefs.rotate,
  showOverTheme:!!prefs.showOverTheme,level:prefs.level,night:!!prefs.night,
  media:media?mediaKey(media):'',mediaTitle:media?.title||'',
  progress:isVideo?read('progress',[0,0,0]):null,playlistVideo:isVideo?playlistVideo:''
 }
}
function validate(screen){
 if(screen.media&&!q.some(item=>mediaKey(item)===screen.media)){
  note('저장한 영상이 목록에 없습니다. 원래 영상을 다시 추가하세요.')
  return false
 }
 if(screen.theme&&!themes.some(t=>t.id===screen.theme)){
  note('저장한 테마가 삭제되었습니다. 프리셋을 다시 저장하세요.')
  return false
 }
 return true
}
function showScreen(screen,returning=false){
 const themeIndex=themes.findIndex(t=>t.id===screen.theme)
 prefs.on=!!screen.theme&&themeIndex>=0
 if(prefs.on)prefs.idx=themeIndex
 prefs.rotate=prefs.on&&screen.rotate
 prefs.showOverTheme=screen.showOverTheme
 prefs.level=screen.level
 prefs.night=screen.night
 startAt=Date.now()
 persist()
 Object.assign(cfg,screen.layout)
 sync(true)
 window.restoreHud(screen.hud)
 window.restoreSplit?.(screen.split)
 if(!screen.media)mediaLoading=false
 const area=screen.area?.join(',')||''
 const permanent=!temporarySettings&&!returning
 post(['presetSource',screen.source,...screen.facing,area,+permanent].join('|'))
 if(screen.window)post('window|'+screen.window.handle+'|'+encodeURIComponent(screen.window.name))
 if(screen.media){
  const item=q.findIndex(v=>mediaKey(v)===screen.media)
  // Restore the interrupted playback position, while an explicit preset starts at the beginning.
  if(item>=0){
   play(item,false,false,returning?screen.progress:[0,screen.progress?.[1]||0,0])
   playlistVideo=screen.playlistVideo||''
  }
  else post('clock')
 }
 if(view==='themes')gallery()
 if(view==='video'||view==='display')show(screen.media?'video':screen.source,false)
 tick(true)
}
window.presetFailed=()=>{
 if(original){
  if(autoReason===cycleReason){cycleRun=null;refreshCycle()}
  else if(autoReason==='시간 예약')ignoredSchedule=autoSlot
  else ignoredApp=foreground
  restorePrevious()
 }else{
  selectedSlot=-1
  refreshStatus()
 }
}
function restorePrevious(){
 if(!original)return
 const prior=original
 original=null
 autoSlot=-1
 temporarySettings=null
 selectedSlot=prior.slot
 if(prior.screen.media&&!q.some(item=>mediaKey(item)===prior.screen.media)){
  prior.screen.media=''
  prior.screen.source='clock'
  note('영상이 삭제되어 시계로 복귀했습니다.')
 }
 showScreen(prior.screen,true)
 refreshStatus()
}
function markManual(){
 cycleRun=null
 refreshCycle()
 window.stopFocus?.()
 ignoredApp=foreground
 ignoredSchedule=atTime(new Date())
 if(!original)return
 // Keep an explicit user choice through the next foreground-app change.
 original=null
 autoSlot=-1
 const facing=read('facing',[+portrait,0])
 const progress=read('progress',[0,0,0])
 temporarySettings=null
 selectedSlot=-1
 save('layout',cfg)
 save('facing',facing)
 save('progress',progress)
 save('lastSource',source==='waiting'?'screen':source)
 if(playing)save('lastItem',playing)
 persist()
 refreshStatus()
}
window.markManual=markManual
function activate(slot,automatic=false){
 const profile=profiles[slot]
 if(!profile||!validate(profile.screen))return false
 if(automatic){
  if(!original){
   const state=captureScreen(true)
   if(!state)return false
   original={screen:state,slot:selectedSlot}
   temporarySettings=new Map()
  }
  autoSlot=slot
 }else{
  markManual()
  temporary=gameActive()
  autoSlot=-1
 }
 selectedSlot=slot
 const resume=automatic&&autoReason===cycleReason&&cycleRun?.screen
 if(resume)cycleRun.screen=null
 showScreen(resume||profile.screen,!!resume)
 refreshStatus()
 if(!automatic)note(profile.name+' 프리셋을 적용했습니다.')
 return true
}
function observeSchedule(now=new Date()){
 const focus=!!window.isFocusing?.()
 const timed=atTime(now)
 if(timed!==ignoredSchedule)ignoredSchedule=-1
 const app=autoEnabled&&foreground!==ignoredApp?profiles.findIndex(p=>p?.apps.includes(foreground)):-1
 const scheduled=app>=0?app:timed===ignoredSchedule?-1:timed
 const rotating=cycleSlot(now.getTime(),scheduled>=0,focus)
 if(cycleRun)refreshCycle(now.getTime())
 if(focus)return
 const slot=scheduled>=0?scheduled:rotating
 const reason=app>=0?'앱별 자동 적용':scheduled>=0?'시간 예약':cycleReason
 if(slot===autoSlot){
  if(slot>=0&&reason!==autoReason){autoReason=reason;refreshStatus()}
  if(rotating>=0)cycleRun.screen=null
  return
 }
 if(slot<0){restorePrevious();return}
 autoReason=reason
 if(!activate(slot,true)){
  if(app>=0)ignoredApp=foreground
  else if(scheduled>=0)ignoredSchedule=timed
  else{cycleRun=null;refreshCycle()}
  observeSchedule(now)
 }
}
window.observePreset=(name,now=new Date())=>{
 const key=appKey(name)
 if(key&&key!=='studio'&&key!=='shellexperiencehost'&&key!=='searchhost'){
  if(key!==foreground)ignoredApp=''
  foreground=key
 }
 observeSchedule(now)
}
function saveSlot(slot){
 const field=$('presetName'+slot)
 const name=field.value.trim()||'프리셋 '+(slot+1)
 const apps=names($('presetApps'+slot).value)
 if(profiles.some((p,i)=>i!==slot&&p?.apps.some(app=>apps.includes(app)))){
  return note('다른 프리셋에 이미 등록된 앱이 있습니다.')
 }
 const screen=captureScreen()
 if(!screen)return note('현재 화면의 연결이 완료된 뒤 다시 저장하세요.')
 profiles[slot]={name,apps,screen,schedule:profiles[slot]?.schedule}
 saveProfiles()
 selectedSlot=slot
 presetPage()
 note(name+' 프리셋을 저장했습니다.')
}
function removeSlot(slot){
 if(!confirm(profiles[slot].name+' · '+tr('프리셋을 삭제할까요?')))return
 const index=cycleList.findIndex(item=>item.slot===slot)
 if(index>=0){
  cycleRun=null
  cycleList.splice(index,1)
 }
 if(autoSlot===slot)restorePrevious()
 if(selectedSlot===slot)selectedSlot=-1
 profiles[slot]=null
 saveProfiles()
 observeSchedule()
 presetPage()
}
function updateApps(slot){
 const apps=names($('presetApps'+slot).value)
 const name=$('presetName'+slot).value.trim()
 if(!name)return note('프리셋 이름을 입력하세요.')
 if(profiles.some((p,i)=>i!==slot&&p?.apps.some(app=>apps.includes(app))))return note('다른 프리셋에 이미 등록된 앱이 있습니다.')
 Object.assign(profiles[slot],{name,apps})
 saveProfiles()
 presetPage()
 note('프리셋 이름과 앱 연결을 저장했습니다.')
}
function description(screen){
 const sourceName=screen.mediaTitle||screen.window?.name||tabs[screen.source]||'화면'
 const theme=themes.find(t=>screen.theme&&t.id===screen.theme)?.name||screen.themeName||'원본 화면'
 return [sourceName,screen.facing[0]?'세로':'가로',theme,!screen.hud.enabled?'오버레이 꺼짐':screen.showOverTheme?'오버레이 · 테마 포함':'오버레이 · 테마 제외'].join(' · ')
}
function refreshStatus(){
 if(view!=='presets')return
 const state=$('presetState')
 if(!state)return
 state.textContent=autoSlot>=0?autoReason+' · '+profiles[autoSlot].name:selectedSlot>=0&&profiles[selectedSlot]?'최근 적용 · '+profiles[selectedSlot].name:'저장할 화면을 먼저 선택하세요.'
 for(let i=0;i<slots;i++){
  $('slot'+i)?.classList.toggle('active',selectedSlot===i)
  const label=$('shortcut'+i)
  if(label)label.textContent=!shortcuts?'단축키 꺼짐':unavailable.includes(i+1)?'단축키 사용 중':'Ctrl + Alt + '+(i+1)
 }
}
function fillAppList(){
 const list=$('presetApps')
 if(!list)return
 list.replaceChildren(...appNames.map(name=>new Option(name+'.exe',name+'.exe')))
}
function presetPage(){
 page.innerHTML=`<div class="card profileToolbar">
  <div class="cardHead">
   <h3 class="grow" id="presetState"></h3>
   <label><input type="checkbox" id="autoPresets">앱별 자동 전환</label>
   <label><input type="checkbox" id="scheduleOn">시간 예약</label>
   <label><input type="checkbox" id="hotkeys">전역 단축키</label>
  </div>
  <p>현재 화면의 소스, 테마, 밝기, 영상 배치와 오버레이를 한 번에 저장합니다.</p>
  <div class="presetGuide">
   <div><b>화면 준비</b><span>예를 들어 게임용 화면에 FPS와 온도 오버레이를 켜세요.</span></div>
   <div><b>이름 입력 후 저장</b><span>빈 칸에 ‘게임’이라고 쓰고 현재 화면 저장을 누르세요.</span></div>
   <div><b>전환하기</b><span>적용 버튼이나 Ctrl + Alt + 숫자 키를 사용하세요.</span></div>
  </div>
  <p>앱 연결은 선택 사항입니다. <b>game.exe</b>를 등록하면 게임이 활성화될 때 적용되고, 다른 앱으로 이동하면 이전 화면으로 돌아갑니다. 여러 앱은 쉼표로 구분하세요.</p>
  <p>저장한 프리셋에서 <b>시간 예약 추가</b>를 눌러 요일과 시간을 정하세요. 앱별 전환이 우선이며, 예약이 끝나면 이전 화면으로 돌아갑니다.</p>
 </div>
 <details class="card cyclePanel" id="cyclePanel">
  <summary>프리셋 순환</summary>
  <p>여러 화면을 순서대로 반복합니다. 앱별 전환과 시간 예약이 끝나면 순환을 이어갑니다.</p>
  <div class="flow"><b class="grow" id="cycleStatus"></b>
   <button id="cycleStart" class="prime">순환 시작</button>
   <button id="cyclePause">일시정지</button><button id="cycleStop">종료</button>
  </div>
  <fieldset id="cycleEdit"></fieldset>
 </details>
 <datalist id="presetApps"></datalist>
 <div id="presetGrid"></div>`
 $('cyclePanel').open=!!cycleRun
 $('cycleStart').onclick=startCycle
 $('cycleStop').onclick=stopCycle
 $('cyclePause').onclick=pauseCycle
 cycleEditor()
 $('autoPresets').checked=autoEnabled
 $('autoPresets').onchange=e=>{
  autoEnabled=e.target.checked
  ignoredApp=''
  saveProfiles()
  observeSchedule()
 }
 $('scheduleOn').checked=scheduleEnabled
 $('scheduleOn').onchange=e=>{
  scheduleEnabled=e.target.checked
  ignoredSchedule=-1
  saveProfiles()
  observeSchedule()
 }
 $('hotkeys').checked=shortcuts
 $('hotkeys').onchange=e=>{shortcuts=e.target.checked;saveProfiles();refreshStatus()}
 for(let i=0;i<slots;i++){
  const p=profiles[i]
  const row=document.createElement('div')
  row.id='slot'+i
  row.className='card profileCard'
  row.innerHTML=`<div class="cardHead"><b>${i+1}번</b><small id="shortcut${i}"></small></div>
   <input id="presetName${i}" maxlength="28" aria-label="${i+1}번 프리셋 이름" placeholder="프리셋 이름">
   <p class="profileSummary"></p>
   <input id="presetApps${i}" list="presetApps" aria-label="${i+1}번 연결 앱" placeholder="앱 연결 · 예: game.exe">
   <div class="flow">
    <button class="prime" data-action="apply">적용</button>
    <button data-action="save">${p?'화면 갱신':'현재 화면 저장'}</button>
    <button data-action="update" class="bare">이름·앱 저장</button>
    <button data-action="remove" class="bare">삭제</button>
   </div>`
  $('presetGrid').append(row)
  $('presetName'+i).value=p?.name||''
  $('presetApps'+i).value=p?.apps.map(app=>app+'.exe').join(', ')||''
  row.querySelector('.profileSummary').textContent=p?description(p.screen):'비어 있음'
  const buttons=Object.fromEntries([...row.querySelectorAll('button')].map(b=>[b.dataset.action,b]))
  buttons.apply.hidden=buttons.update.hidden=buttons.remove.hidden=!p
  if(p)scheduleEditor(row,i)
  buttons.apply.onclick=()=>activate(i)
  buttons.save.onclick=()=>{
   if(!p||confirm(p.name+' · '+tr('프리셋을 현재 화면으로 갱신할까요?')))saveSlot(i)
  }
  buttons.update.onclick=()=>updateApps(i)
  buttons.remove.onclick=()=>removeSlot(i)
 }
 fillAppList()
 refreshStatus()
 post('apps')
}
window.presetPage=presetPage
chrome.webview.addEventListener('message',e=>{
 if(e.data.startsWith('img|')||e.data.startsWith('layer|'))return
 const [kind,data]=e.data.split('|')
 if(kind==='preset')activate(Number(data)-1)
 if(kind==='presetError'){note(data);window.presetFailed()}
 if(kind==='presetKeys'){
  unavailable=data?data.split(',').map(Number):[]
  refreshStatus()
 }
 if(kind==='apps'){
  appNames=[...new Set(data.split(';').map(item=>item.split(':')[0]).filter(Boolean))].sort()
  fillAppList()
 }
})
saveProfiles()
})()
