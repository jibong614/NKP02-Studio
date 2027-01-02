const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
let code=fs.readFileSync('ui/studio.js','utf8')
const start=code.indexOf('function idleActive()'),end=code.indexOf('function gallery()')
const context={window:{},setTimeout:()=>1,clearTimeout:()=>{},performance:{now:()=>1000},tr:value=>value,assert,document:{querySelectorAll:()=>['VRAM %','RAM GB','GPU CLK','GPU W','CPU W','CPU CLK','UP','DOWN','VRAM','GPU FAN2','DISK %','BOARD','CPU FAN','GPU FAN1','SYS 1'].map(textContent=>({childNodes:[null,{textContent}]}))},read:(_,v)=>v,console}
vm.runInNewContext(fs.readFileSync('ui/layouts.js','utf8')+'\n'+fs.readFileSync('ui/scenery.js','utf8')+fs.readFileSync('ui/motion-effects.js','utf8')+'\n'+fs.readFileSync('ui/motion.js','utf8')+'\n'+fs.readFileSync('ui/themes.js','utf8')+
`
const prefs={idle:5,game:'game.exe, Test',gameIndex:1,on:true,idx:0,rotate:false,seconds:5}
let black=false,reason
window.syncHudScope=value=>{reason=value}
let temporarySettings=null,fg='',idleSec=0,temporary=false,active=-1,view='home',startAt=0,portrait=false,measure='',lastLayer='',lastSongPoll=0
const lights=()=>{},connection=()=>{},persist=()=>{},sends=[],post=v=>sends.push(v),$=()=>({}),idxOK=n=>Number.isInteger(n)&&n>=0&&n<themes.length
const layer={toDataURL:()=> 'data:,test'}
paint=()=>[]
`+code.slice(start,end)+`
assert.equal(themes.length,262)
assert.equal(themes.filter(hasMotion).length,258)
for(const {scene} of [...atlasSeries,...cuteSeries]){
 assert.equal(themes.filter(t=>t.scene===scene).length,1)
 assert.equal(typeof pixelWorlds.scenes[scene],'function')
 assert.ok(hasMotion(cleanTheme(themes.find(t=>t.scene===scene))))
}
for(const {scene} of pixelSeries){
 const matches=themes.filter(t=>t.scene===scene)
 assert.equal(matches.length,1)
 const theme=cleanTheme(matches[0])
 assert.ok(hasMotion(theme))
 assert.equal(typeof pixelWorlds.scenes[scene],'function')
 for(const widgets of [theme.wide,theme.tall]){
  assert.equal(widgets.map(item=>item.key).join(','),'CLOCK,CPU,GPU,RAM')
  assert.ok(widgets.every(item=>item.style==='pixel'))
 }
}
for(const {scene} of liveSeries){
 assert.equal(themes.filter(t=>t.scene===scene).length,1)
 assert.ok(hasMotion(cleanTheme(themes.find(t=>t.scene===scene))))
 assert.equal(typeof liveArtists[scene],'function')
}
for(const t of themes.slice(0,5)){
 assert.equal(hasMotion(cleanTheme({...t,name:'저장한 테마'})),true)
 assert.equal(hasMotion({...t,image:'custom'}),false)
}
assert.equal(hasMotion(themes[5]),false)
const clipTest=cleanTheme({...themes[5],image:'data:image/jpeg;base64,AAAA',clip:'a'.repeat(32),crop:{wide:{x:-1,y:2,z:9},tall:{x:.3,y:.7,z:.2}}})
assert.equal(hasMotion(clipTest),true)
assert.equal(clipTest.crop.wide.z,5)
assert.equal(clipTest.crop.wide.x,0)
assert.equal(clipTest.crop.wide.y,1)
assert.equal(clipTest.crop.tall.z,.2)
assert.equal(cleanTheme({...clipTest,clip:'../external.mp4'}).clip,'')
assert.equal(hasMotion({...clipTest,clip:''}),false)
assert.ok(!themes.some(t=>t.name==='레이스 데이'))
const retired={name:'레이스 데이',id:'keep',bg:'#211126',end:'#66172c',favorite:true,skip:true,duration:75,opacity:100,wide:[],tall:[]}
const changed=upgradeTheme(retired)
assert.equal(changed.scene,'baseFrames')
assert.equal(changed.panel,null)
for(const key of ['id','favorite','skip','duration'])assert.equal(changed[key],retired[key])
assert.equal(hasMotion({...retired,name:'복사'}),false)
for(const [id] of essentials){
 const list=themes.filter(t=>t.scene===id)
 assert.equal(list.length,1)
 const item=cleanTheme(list[0])
 assert.equal(hasMotion(item),true)
 assert.equal(hasMotion({...item,image:"custom"}),false)
 assert.equal(item.tall.length,list[0].tall.length)
}
for(const scene of ['sea','engine1','engine3']){
 assert.equal(hasMotion(themes.find(t=>t.scene===scene)),false)
}
assert.equal(hasMotion(themes.find(t=>t.scene==='engine5')),true)
assert.equal(hasMotion({...themes.find(t=>t.scene==='rain'),image:'custom'}),false)
assert.equal(Object.keys(panelLayouts).length,13)
for(const id of Object.keys(panelLayouts)){
 const panel=panelConfig(id)
 assert.deepEqual(cleanTheme({...themes[0],panel}).panel,panel)
}
const sample=panelConfig('balance')
sample.slots[0]={key:'FPS',style:'graph'}
assert.deepEqual(cleanPanel(sample),sample)
assert.equal(cleanPanel({id:'invalid'}),null)
themes[0].panel=sample
tick(true)
assert.ok(sends.includes('demand|1|1'))
assert.ok(animatedTheme)
assert.ok(sends.includes('motionClock|1'))
const motionStart=sends.length
motionFrame()
assert.equal(sends.at(-1),'motionDone')
assert.equal(sends.length,motionStart+1)
motionEnabled=false;tick(true)
assert.equal(animatedTheme,null)
assert.ok(sends.includes('motionClock|0'))
motionEnabled=true;tick(true)
delete themes[0].panel
assert.deepEqual(themes.slice(6,10).map(t=>t.scene).join(','),'ridge,metro,stars,sea')
for(const t of themes){const round=cleanTheme(JSON.parse(JSON.stringify(t)));assert.equal(round.name,t.name);assert.equal(round.scene,t.scene||"");assert.equal(round.wide.length,t.wide.length);assert.ok(round.wide.length&&round.tall.length)}
assert.equal(themes.filter(isPixelArt).length,66)
assert.equal(new Set(Object.values(gameSubjects).flat()).size,24)
for(const t of themes.filter(t=>photos[t.scene]?.group==='pixel'))assert.ok(Object.hasOwn(gameGroup,t.scene))
assert.equal(themeGroup({scene:'pixelCamp',image:'custom'}),'other')
assert.ok(themes.every(t=>categoryByFamily[themeGroup(t)]))
const counts={ridge:6,metro:7,stars:6,sea:6,cats:11,dogs:11,wildlife:14,mood:8,spring:6,summer:6,autumn:6,winter:6,christmas:6,halloween:6,newyear:6,valentine:6,chuseok:6,cute:7,arcade:7,quest:6,journey:6,friends:6,fantasy:7,cozy:6,cyber:7,orient:6,reef:6,orbit:7,motor:6,sweet:6,garden:6,fluid:6,vintage:6,voyage:7,tiny:6,engine:6,climate:7,other:12}
assert.equal(Object.keys(themeFamilies).join(','),Object.keys(counts).join(','))
assert.equal(Object.values(themeCategories).flat().sort().join(','),Object.keys(counts).sort().join(','))
for(const [group,count] of Object.entries(counts)){
 assert.equal(themes.filter(t=>themeGroup(t)===group).length,count)
}
assert.ok(themes.every(t=>Object.hasOwn(themeFamilies,themeGroup(t))))
for(const [scene,group] of Object.entries({kitty:'cats',dog:'dogs',fox:'wildlife',tiger:'wildlife',panda:'wildlife',parrot:'wildlife'})){
 assert.equal(themeGroup({scene}),group)
}
assert.equal(themeGroup(cleanTheme({name:'내 테마',wide:[],tall:[]})),'other')
const migrated=upgradeTheme({id:"user-1",name:"Seascape",official:"Seascape",wide:[],tall:[],opacity:100})
assert.equal(migrated.scene,"sea");assert.equal(migrated.id,"user-1")
const previous=cleanTheme({...themes[9],wide:[W('FAN 1 %',10,10,20),W('BAR FAN 4 %',10,20,30)]})
assert.equal(previous.wide[0].key,'CPU FAN')
assert.equal(previous.wide[1].key,'BAR GPU FAN2')
tick(true);assert.equal(active,0);assert.equal(sends.at(-1),'layer|test|1|1')
fg='GAME';tick(true);assert.equal(active,1)
idleSec=301;tick(true);assert.equal(active,-2)
idleSec=1;fg='editor';tick(true);assert.equal(active,0)
themes[1].skip=true;themes[2].skip=true;prefs.rotate=true;startAt=0;tick(true);assert.equal(active,3)
prefs.rotate=false;prefs.idx=5;tick(true);assert.equal(sends.at(-1),'layer|test|0|1')
assert.equal(reason,'theme')
prefs.showOverTheme=true;tick(true);assert.equal(sends.at(-1),'layer|test|0|0')
prefs.idx=0;tick(true);assert.equal(sends.at(-1),'layer|test|1|0')
assert.equal(reason,'')
black=true;tick(true);assert.equal(reason,'black');black=false
assert.equal(hudBlock(-3,true),'focus')
assert.equal(hudBlock(-2,true),'idle')
prefs.on=false;tick(true);assert.equal(sends.at(-1),'layer|');assert.equal(animatedTheme,null);motionFrame();assert.equal(sends.at(-1),'motionDone')
assert.equal(cleanTheme({...themes[0],image:'file:///a'}).image,'')
console.log('262 themes, import, game, idle, restore, rotation skips, transparency and disable OK')
`,context)
