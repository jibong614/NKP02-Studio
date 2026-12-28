// Temperature warnings and sensor history share Studio's existing live samples.
const graphKeys=['CPU','GPU','RAM','CPU TEMP','GPU TEMP','GPU W']
const alertConfig={enabled:false,cpu:85,gpu:82,...read('temperatureAlerts',{})}
let warningText=''
function temperatureWarning(){
 const messages=[]
 if(alertConfig.enabled){
  for(const [key,limit] of [['CPU TEMP',alertConfig.cpu],['GPU TEMP',alertConfig.gpu]]){
   const v=parseFloat(values[key])
   if(Number.isFinite(v)&&v>=limit)messages.push(key.split(' ')[0]+' '+v+'°C')
  }
 }
 const next=messages.join('   ·   ')
 if(warningText!==next){
  warningText=next
  post('temperatureWarning|'+next)
  if(next)note('온도 경고 · '+next)
 }
 if($('warningText'))$('warningText').textContent=warningText||(alertConfig.enabled?'감시 중':'꺼짐')
}
function warningCard(){
 const card=document.createElement('div')
 card.className='card warningCard'
 card.innerHTML=`<div class="flow">
  <label><input type="checkbox" id="warnEnabled">온도 경고</label>
  <label>CPU <input type="number" id="warnCpu" min="30" max="120" value="${alertConfig.cpu}">°C</label>
  <label>GPU <input type="number" id="warnGpu" min="30" max="120" value="${alertConfig.gpu}">°C</label>
  <div class="grow"></div><b id="warningText"></b><button class="mini" id="saveWarnings">적용</button>
 </div>
 <p>설정 온도 이상이면 패널에 경고를 표시합니다. 테마 편집기에서 60초 그래프를 추가할 수 있습니다.</p>`
 $('graphs').before(card)
 $('warnEnabled').checked=alertConfig.enabled
 $('saveWarnings').onclick=()=>{
  alertConfig.enabled=$('warnEnabled').checked
  for(const key of ['cpu','gpu']){
   const box=$(key==='cpu'?'warnCpu':'warnGpu')
   alertConfig[key]=box.value=Math.round(clamp(box.value,30,120))
  }
  save('temperatureAlerts',alertConfig)
  temperatureWarning()
  tick(true)
  note('온도 경고 설정을 저장했습니다.')
 }
 temperatureWarning()
}
function drawSensorGraph(g,key,x,y,width,height,color){
 const now=Date.now()
 const points=(hist[key]||[]).filter(t=>t.t>=now-60000)
 const limit=Math.max(key==='GPU W'?200:100,...points.map(t=>t.v))
 const bottom=y+height-3
 const path=points.map(s=>[Math.max(x+2,x+width-2-(now-s.t)*(width-4)/60000),bottom-Math.max(0,s.v)*(height-6)/limit])
 g.save()
 g.fillStyle='#07101ccc'
 g.fillRect(x,y,width,height)
 g.strokeStyle='#90b0c42b';g.lineWidth=1
 for(const n of [1,2,3]){
  g.beginPath();g.moveTo(x,y+n*height/4);g.lineTo(x+width,y+n*height/4);g.stroke()
 }
 if(path.length){
  g.beginPath();path.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b))
  g.strokeStyle=color;g.lineWidth=2;g.lineJoin='round';g.stroke()
  const [endX,endY]=path.at(-1)
  g.lineTo(endX,bottom);g.lineTo(path[0][0],bottom);g.closePath()
  const fill=g.createLinearGradient(0,y,0,bottom)
  fill.addColorStop(0,color+'40');fill.addColorStop(1,color+'00')
  g.fillStyle=fill;g.fill()
  g.beginPath();g.arc(endX,endY,3,0,Math.PI*2);g.fillStyle=color;g.fill()
 }
 g.restore()
}
window.monitorDemand=()=>alertConfig.enabled
window.updateWarning=temperatureWarning
