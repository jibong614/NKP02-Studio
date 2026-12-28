const splitDefaults={enabled:false,ratio:32,content:'clock'}
let splitSettings={...splitDefaults,...read('splitSettings',{})}
const splitCanvas=document.createElement('canvas')
const divider=$('splitDivider')
let splitPacket='',splitPending=0
function splitDemand(){
 return splitSettings.enabled&&splitSettings.content==='sensors'
}
function splitMusic(){
 return splitSettings.enabled&&splitSettings.content==='music'
}
function splitPage(){
 page.innerHTML=`<div class="card">
  <div class="cardHead"><h3>화면 분할</h3><label><input type="checkbox" id="splitOn">분할 사용</label></div>
  <div class="line"><label for="splitContent">보조 영역</label>
   <select id="splitContent"><option value="clock">시계와 날짜</option><option value="sensors">실시간 센서</option><option value="music">음악 정보</option></select>
  </div>
  <div class="row"><label for="splitRatio">보조 영역 비율</label>
   <input type="range" id="splitRatio" min="20" max="60" step="1">
   <output id="splitValue"></output>
  </div>
  <p>가로 화면은 오른쪽, 세로 화면은 아래쪽에 정보를 표시합니다. 미리보기의 경계선을 드래그해 조절하세요.</p>
 </div>`
 $('splitOn').onchange=e=>{splitSettings.enabled=e.target.checked;changeSplit()}
 $('splitContent').onchange=e=>{splitSettings.content=e.target.value;changeSplit()}
 $('splitRatio').oninput=e=>{splitSettings.ratio=+e.target.value;changeSplit()}
 reflectSplit()
}
function reflectSplit(){
 if(!$('splitOn'))return
 $('splitOn').checked=splitSettings.enabled
 $('splitRatio').value=splitSettings.ratio
 $('splitContent').value=splitSettings.content
 $('splitValue').textContent=splitSettings.ratio+'%'
}
function changeSplit(){
 save('splitSettings',splitSettings)
 reflectSplit()
 if(!splitPending)splitPending=requestAnimationFrame(()=>{splitPending=0;tick(true)})
}
function placeDivider(){
 divider.hidden=!splitSettings.enabled||view!=='split'||window.isFocusing?.()
 if(divider.hidden)return
 const box=$('screen').getBoundingClientRect()
 const scale=Math.min(box.width/(portrait?462:1920),box.height/(portrait?1920:462))
 const w=scale*(portrait?462:1920),h=scale*(portrait?1920:462)
 const fraction=cfg.flip?splitSettings.ratio/100:1-splitSettings.ratio/100
 const offsetX=(box.width-w)/2,offsetY=(box.height-h)/2
 Object.assign(divider.style,{
  left:(offsetX+(portrait?0:w*fraction-6))+'px',
  top:(offsetY+(portrait?h*fraction-6:0))+'px',
  width:(portrait?w:12)+'px',height:(portrait?12:h)+'px'
 })
 divider.classList.toggle('vertical',portrait)
}
divider.onpointerdown=e=>{
 if(e.button!==0)return
 e.preventDefault()
 divider.setPointerCapture(e.pointerId)
}
divider.onpointermove=e=>{
 if(!divider.hasPointerCapture(e.pointerId))return
 const rect=$('screen').getBoundingClientRect()
 const length=portrait?Math.min(rect.height,rect.width*1920/462):Math.min(rect.width,rect.height*1920/462)
 if(!length)return
 const center=portrait?rect.top+rect.height/2:rect.left+rect.width/2
 const point=portrait?e.clientY:e.clientX
 const value=50+(cfg.flip?1:-1)*(point-center)*100/length
 splitSettings.ratio=Math.round(clamp(value,20,60))
 placeDivider()
 changeSplit()
}
divider.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault()
 const step=['ArrowLeft','ArrowUp'].includes(e.key)?1:-1
 splitSettings.ratio=clamp(splitSettings.ratio+(cfg.flip?-step:step),20,60)
 changeSplit()
}
new ResizeObserver(placeDivider).observe($('screen'))
function drawSplit(){
 placeDivider()
 if(!splitSettings.enabled||window.isFocusing?.()){
  if(splitPacket)post('sidePanel|0')
  splitPacket=''
  return
 }
 const ratio=splitSettings.ratio
 const w=portrait?462:Math.round(1920*ratio/100)
 const h=portrait?Math.round(1920*ratio/100):462
 const g=splitCanvas.getContext('2d')
 splitCanvas.width=w
 splitCanvas.height=h
 const bg=g.createLinearGradient(0,0,w,h)
 bg.addColorStop(0,'#101a2a');bg.addColorStop(1,'#172f3e')
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 g.textAlign='center';g.textBaseline='middle'
 function label(value,y,size,color=ink){
  g.fillStyle=color
  g.font='600 '+size+'px "Segoe UI","Malgun Gothic"'
  g.fillText(value,w/2,y,w*.88)
 }
 if(splitSettings.content==='clock'){
  label(valueFor('CLOCK'),h*.42,Math.min(w*.19,h*.28),mint)
  label(valueFor('DATE'),h*.65,Math.min(w*.065,36))
 }else if(splitSettings.content==='sensors'){
  const keys=['CPU','GPU','RAM','CPU TEMP','GPU TEMP','FPS']
  keys.forEach((key,i)=>{
   const y=(i+.5)*h/keys.length
   g.fillStyle=i%2?'#ffffff08':'#0000000c'
   g.fillRect(0,i*h/keys.length,w,h/keys.length)
   g.font='600 '+Math.min(32,h/15)+'px "Segoe UI"'
   g.textAlign='left';g.fillStyle=mint;g.fillText(key,w*.08,y,w*.42)
   g.textAlign='right';g.fillStyle=ink;g.fillText(valueFor(key),w*.92,y,w*.4)
  })
 }else{
  const cover=picture(album)
  if(cover){
   const side=Math.min(w*.55,h*.50)
   g.drawImage(cover,(w-side)/2,h*.08,side,side)
  }
  label(valueFor('TRACK'),h*(cover?.70:.40),Math.min(w*.085,45))
  label(valueFor('ARTIST'),h*(cover?.84:.60),Math.min(w*.06,32),mint)
 }
 const packet='sidePanel|'+ratio+'|'+splitCanvas.toDataURL('image/jpeg',.92).split(',')[1]
 if(packet!==splitPacket){post(packet);splitPacket=packet}
}
window.splitSettingsSnapshot=()=>structuredClone(splitSettings)
window.restoreSplit=value=>{
 splitSettings={...splitDefaults,...value}
 save('splitSettings',splitSettings)
 reflectSplit()
}
