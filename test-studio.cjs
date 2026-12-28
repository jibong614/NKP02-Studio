const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
let code=fs.readFileSync('ui/studio.js','utf8')
const start=code.indexOf('function idleActive()'),end=code.indexOf('function gallery()')
const context={window:{},tr:value=>value,assert,document:{querySelectorAll:()=>['VRAM %','RAM GB','GPU CLK','GPU W','CPU W','CPU CLK','UP','DOWN','VRAM','GPU FAN2','DISK %','BOARD','CPU FAN','GPU FAN1','SYS 1'].map(textContent=>({childNodes:[null,{textContent}]}))},read:(_,v)=>v,console}
vm.runInNewContext(fs.readFileSync('ui/layouts.js','utf8')+'\n'+fs.readFileSync('ui/scenery.js','utf8')+fs.readFileSync('ui/themes.js','utf8')+
`
const prefs={idle:5,game:'game.exe, Test',gameIndex:1,on:true,idx:0,rotate:false,seconds:5}
let temporarySettings=null,fg='',idleSec=0,temporary=false,active=-1,view='home',startAt=0,portrait=false,measure='',lastLayer='',lastSongPoll=0
const lights=()=>{},connection=()=>{},persist=()=>{},sends=[],post=v=>sends.push(v),$=()=>({}),idxOK=n=>Number.isInteger(n)&&n>=0&&n<themes.length
const layer={toDataURL:()=> 'data:,test'}
paint=()=>[]
`+code.slice(start,end)+`
assert.equal(themes.length,196)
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
delete themes[0].panel
assert.deepEqual(themes.slice(6,10).map(t=>t.scene).join(','),'ridge,metro,stars,sea')
for(const t of themes){const round=cleanTheme(JSON.parse(JSON.stringify(t)));assert.equal(round.name,t.name);assert.equal(round.scene,t.scene||"");assert.equal(round.wide.length,t.wide.length);assert.ok(round.wide.length&&round.tall.length)}
const counts={ridge:4,metro:4,stars:4,sea:4,cats:11,dogs:11,wildlife:14,mood:8,spring:3,summer:3,autumn:3,winter:3,christmas:3,halloween:3,newyear:3,valentine:3,chuseok:3,cute:7,pixel:6,fantasy:6,cozy:6,cyber:6,orient:6,reef:6,orbit:6,motor:6,sweet:6,garden:6,fluid:6,vintage:6,voyage:6,tiny:6,engine:6,climate:6,other:6}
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
prefs.rotate=false;prefs.idx=5;tick(true);assert.equal(sends.at(-1),'layer|test|0|0')
prefs.on=false;tick(true);assert.equal(sends.at(-1),'layer|')
assert.equal(cleanTheme({...themes[0],image:'file:///a'}).image,'')
console.log('196 themes, import, game, idle, restore, rotation skips, transparency and disable OK')
`,context)
