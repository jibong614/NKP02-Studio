const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const app=fs.readFileSync('ui/app.js','utf8')
const presets=fs.readFileSync('ui/presets.js','utf8')
const section=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)))
const data=new Map()
const store={getItem:key=>data.get(key)||null,setItem:(key,value)=>data.set(key,value)}
let clock=new Date(2026,11,26,21,59)
class TestDate extends Date{constructor(){super(clock.getTime())}static now(){return clock.getTime()}}
const context={assert,clock,Date:TestDate,localStorage:store,structuredClone,console,window:{},chrome:{webview:{postMessage:()=>{},addEventListener:()=>{}}}}
vm.runInNewContext(section('const $=','const panelStats=')+`
let cfg={mode:1,x:50,y:50,zoom:100},q=[{path:'C:/A.mp4'},{path:'C:/B.mp4'},{id:'',list:'PLabc'}],playing=null,pending=null
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
const sync=()=>save('layout',cfg)
`+section('function mediaKey','function move(v)')+`
playing=q[0];cfg.zoom=175;cfg.y=90;editLayout()
playing=q[1];loadVideoLayout(playing);assert.equal(cfg.zoom,100)
cfg.zoom=210;editLayout();q.reverse()
loadVideoLayout(q[2]);assert.equal(cfg.zoom,175);assert.equal(cfg.y,90)
playing=q[0];selectPlaylistVideo('abcdefghijk');cfg.x=20;editLayout()
selectPlaylistVideo('abcdefghij2');assert.equal(cfg.x,50)
selectPlaylistVideo('abcdefghijk');assert.equal(cfg.x,20)
q=read('queue');loadVideoLayout(q[1]);assert.equal(cfg.zoom,210)
let source='clock',portrait=false,currentArea=null,view='home',active=-1,temporary=false,mediaLoading=false,startAt=0
let prefs={on:false,level:90,night:false,showOverTheme:false,rotate:false},themes=[],hud={pos:2,enabled:true}
const persist=()=>save('prefs2',prefs),tick=()=>{},gameActive=()=>false,note=()=>{}
window.hudSnapshot=()=>structuredClone(hud)
window.restoreHud=value=>{hud=structuredClone(value);save('nkHud',hud)}
const saved=c=>({name:c,apps:[c],screen:{source:'clock',layout:{...cfg},hud:{pos:1,enabled:true},level:40,night:false,facing:[0,0],media:'',theme:''}})
const night=saved('night')
night.screen.level=20
night.schedule={days:[6],start:'22:00',end:'06:00'}
save('screenPresetsV1',{profiles:[saved('game'),saved('work'),night],cycle:[{slot:2,seconds:5},{slot:0,seconds:10}]})
persist()
`+'\n;' +presets.replace('window.presetPage=presetPage','window.cycleTest={startCycle,pauseCycle,stopCycle};window.presetPage=presetPage')+`
window.observePreset('GAME.exe')
assert.equal(prefs.level,40);assert.equal(hud.pos,1)
assert.equal(JSON.parse(localStorage.getItem('prefs2')).level,90)
window.observePreset('Work');window.observePreset('Explorer')
assert.equal(prefs.level,90);assert.equal(hud.pos,2);assert.equal(temporarySettings,null)
window.observePreset('GAME.exe');window.markManual();prefs.level=55
window.observePreset('game');assert.equal(prefs.level,55)
window.observePreset('explorer');window.observePreset('game');assert.equal(prefs.level,40)
window.observePreset('explorer')
assert.equal(prefs.level,55)
const watch=(day,hour,minute,app='explorer')=>{
 clock.setDate(day);clock.setHours(hour,minute)
 window.observePreset(app)
}
watch(26,21,59);assert.equal(prefs.level,55)
watch(26,22,0);assert.equal(prefs.level,20)
watch(27,1,0,'game');assert.equal(prefs.level,40)
watch(27,1,1);assert.equal(prefs.level,20)
watch(27,5,59);assert.equal(prefs.level,20)
watch(27,6,0);assert.equal(prefs.level,55)
watch(27,22,0);assert.equal(prefs.level,55)
watch(26,23,0);assert.equal(prefs.level,20)
window.markManual();prefs.level=65
watch(27,1,0);assert.equal(prefs.level,65)
watch(27,6,0);watch(26,23,0);assert.equal(prefs.level,20)
window.isFocusing=()=>true
watch(27,6,0);assert.equal(prefs.level,20)
window.isFocusing=()=>false
watch(27,6,1);assert.equal(prefs.level,65)
assert.equal(read('screenPresetsV1').profiles[2].schedule.end,'06:00')
const cycle=window.cycleTest
const advance=(seconds,app='explorer')=>{
 clock.setSeconds(clock.getSeconds()+seconds)
 window.observePreset(app)
}
cycle.startCycle()
assert.equal(prefs.level,20)
advance(3,'game');assert.equal(prefs.level,40)
advance(25);assert.equal(prefs.level,20)
advance(2);assert.equal(prefs.level,40)
cycle.pauseCycle()
advance(60);assert.equal(prefs.level,40)
cycle.pauseCycle()
advance(10);assert.equal(prefs.level,20)
cycle.stopCycle()
assert.equal(prefs.level,65)
cycle.startCycle();window.markManual();prefs.level=85
advance(20);assert.equal(prefs.level,85)
console.log('Preset rotation, pause, app priority, stop and manual override OK')
console.log('Weekly schedules, overnight rollover, app priority and manual override OK')
console.log('Per-video and playlist layouts, automatic restore and manual override OK')
`,context)
