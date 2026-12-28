const focusDefaults={work:25,rest:5,cycles:1}
let focusOptions={...focusDefaults,...read('focusOptions',{})}
let focusRun=null
let interruptedVideo=null
function focusPage(){
 page.innerHTML=`<div class="shelf">
  <div class="card focusSettings">
   <h3>집중 타이머</h3>
   <div class="line"><label for="focusWork">집중 시간</label><label><input type="number" id="focusWork" min="1" max="180" value="${focusOptions.work}">분</label></div>
   <div class="line"><label for="focusRest">휴식 시간</label><label><input type="number" id="focusRest" min="0" max="60" value="${focusOptions.rest}">분</label></div>
   <div class="line"><label for="focusCycles">반복 횟수</label><label><input type="number" id="focusCycles" min="1" max="12" value="${focusOptions.cycles}">회</label></div>
   <p>휴식 시간을 0분으로 설정하면 휴식 없이 진행합니다. 종료하면 이전 화면으로 돌아갑니다.</p>
  </div>
  <div class="card focusStatus">
   <h3 id="focusPhase"></h3>
   <b id="focusClock"></b>
   <div class="flow">
    <button class="prime" id="focusStart">시작</button>
    <button id="focusPause">일시정지</button>
    <button id="focusSkip">다음 단계</button>
    <button id="focusStop">종료</button>
   </div>
  </div>
 </div>`
 $('focusStart').onclick=startFocus
 $('focusPause').onclick=toggleFocus
 $('focusStop').onclick=()=>finishFocus(false)
 $('focusSkip').onclick=()=>{if(focusRun){advanceFocus(Date.now());tick(true)}}
 for(const key of ['focusWork','focusRest','focusCycles'])$(key).oninput=reflectFocus
 reflectFocus()
}
function focusTime(milliseconds){
 const s=Math.max(0,Math.ceil(milliseconds/1000))
 return [Math.floor(s/60),s%60].map(v=>String(v).padStart(2,'0')).join(':')
}
function reflectFocus(){
 if(!$('focusPhase'))return
 const running=!!focusRun
 for(const id of ['focusWork','focusRest','focusCycles'])$(id).disabled=running
 $('focusStart').hidden=running
 for(const id of ['focusPause','focusSkip','focusStop'])$(id).hidden=!running
 $('focusPause').textContent=focusRun?.paused?'계속':'일시정지'
 $('focusPhase').textContent=running?(focusRun.rest?'휴식':'집중')+' · '+focusRun.round+' / '+focusOptions.cycles:'시작 준비'
 const time=running?(focusRun.paused?focusRun.remaining:focusRun.end-Date.now()):+$('focusWork').value*60000
 $('focusClock').textContent=focusTime(time)
}
function startFocus(){
 if(focusRun)return
 focusOptions={
  work:Math.round(clamp($('focusWork').value,1,180)),
  rest:Math.round(clamp($('focusRest').value,0,60)),
  cycles:Math.round(clamp($('focusCycles').value,1,12))
 }
 save('focusOptions',focusOptions)
 for(const [id,key] of [['focusWork','work'],['focusRest','rest'],['focusCycles','cycles']])$(id).value=focusOptions[key]
 focusRun={round:1,rest:false,paused:false,end:Date.now()+focusOptions.work*60000}
 if(playing&&!read('progress',[0,0,0])[2]){
  interruptedVideo=playing
  post('control|pause')
 }
 tick(true)
}
function toggleFocus(){
 if(!focusRun)return
 if(focusRun.paused)focusRun.end=Date.now()+focusRun.remaining
 else focusRun.remaining=Math.max(0,focusRun.end-Date.now())
 focusRun.paused=!focusRun.paused
 tick(true)
}
function finishFocus(completed){
 if(!focusRun)return
 focusRun=null
 if(interruptedVideo&&playing===interruptedVideo)post('control|pause')
 interruptedVideo=null
 reflectFocus()
 if(completed)note('집중 타이머가 끝났습니다.')
 tick(true)
}
function advanceFocus(time){
 if(!focusRun)return
 if(!focusRun.rest&&focusOptions.rest>0)focusRun.rest=true
 else if(focusRun.round<focusOptions.cycles){focusRun.round++;focusRun.rest=false}
 else{finishFocus(true);return}
 focusRun.remaining=(focusRun.rest?focusOptions.rest:focusOptions.work)*60000
 focusRun.end=time+focusRun.remaining
}
function focusTheme(){
 if(!focusRun)return null
 const now=Date.now()
 while(focusRun&&!focusRun.paused&&focusRun.end<=now)advanceFocus(focusRun.end)
 if(!focusRun)return null
 reflectFocus()
 const r=focusRun
 const color=r.rest?'#98d6ff':mint
 const label=r.paused?'일시정지':r.rest?'휴식':'집중'
 const time=focusTime(r.paused?r.remaining:r.end-now)
 const subtitle=tr(label)+'     '+r.round+' / '+focusOptions.cycles
 return preset('집중 타이머',r.rest?'#0b1c35':'#071722',r.rest?'#27476b':'#115148',
  [W('TEXT',7,24,60,color,subtitle,38),W('TEXT',45,12,230,ink,time,49)],
  [W('TEXT',8,31,46,color,subtitle,84),W('TEXT',6,43,125,ink,time,88)])
}
window.focusTheme=focusTheme
window.isFocusing=()=>!!focusRun
window.stopFocus=()=>{if(focusRun)finishFocus(false)}
