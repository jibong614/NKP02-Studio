const ink='#f2f7ff',mint='#6fffe0',violet='#c2abff'
const sensorKeys=['CPU','CPU TEMP','GPU','GPU TEMP','FPS','RAM',...document.querySelectorAll('#hMore label')].map(v=>typeof v=='string'?v:v.childNodes[1].textContent)
const fanKeys=['CPU FAN','SYS 1','GPU FAN1','GPU FAN2']
const graphWidgets=['CPU','GPU','RAM','CPU TEMP','GPU TEMP','GPU W'].map(k=>'GRAPH '+k)
const kinds=[...graphWidgets,'TEXT','CLOCK','DATE','APP','TRACK','ARTIST','COVER','AUDIO','BAR CPU','BAR GPU','BAR RAM','BAR VRAM %','BAR CPU TEMP','BAR DISK %',...fanKeys.map(k=>'BAR '+k),...sensorKeys]
const titles={TEXT:'자유 문구',CLOCK:'시계',DATE:'날짜',APP:'앱 이름',TRACK:'곡 제목',ARTIST:'아티스트',COVER:'앨범 표지',AUDIO:'오디오 레벨'}
for(const key of graphWidgets)titles[key]=key.slice(6)+' · 60초 그래프'
const W=(key,x,y,size,color=ink,text='',width=34)=>({key,x,y,size,color,text,width,bold:true,lock:false})
function preset(name,bg,end,items,vertical){
 return {name,bg,end,opacity:100,image:'',wide:items,tall:vertical||items.map((v,i)=>({...v,x:7,y:4+i*90/items.length,size:Math.min(v.size,85,1100/items.length),width:86}))}
}
function liveTheme({scene,name,accent}){
 const items=tall=>{
  const list=[{...W('CLOCK',tall?7:4,tall?6:15,tall?91:116,ink,'',tall?87:35),style:'light'},
   {...W('DATE',tall?8:4.4,tall?13:47,tall?26:29,accent,'',tall?86:34),style:'light'}]
  ;['CPU','GPU','RAM'].forEach((key,i)=>{
   const x=tall?7+i*30:4.5+i*11
   list.push({...W('TEXT',x,tall?82:66,tall?23:22,accent,key,tall?26:10),style:'label'},
    {...W(key,x,tall?84:73,tall?45:49,ink,'',tall?28:10),style:'number'})
  })
  return list
 }
 return {...preset(name,'#091023','#141c30',items(false),items(true)),scene}
}
function pixelTheme({name,scene,accent}){
 function items(tall){
  const w=tall?77:320,h=tall?320:77
  function tile(key,y,rows,cols,color){
   return {...W(key,100*(tall?10:12)/w,100*y/h,rows*6,color,'',100*cols/w),style:'pixel'}
  }
  return [tile('CLOCK',tall?14:4,24,tall?57:70,accent),
   ...['CPU','GPU','RAM'].map((key,i)=>tile(key,(tall?46:35)+10*i,5,tall?59:74,[accent,'#75edca','#fa86a8'][i]))]
 }
 return {...preset(name,'#090b16','#18152a',items(false),items(true)),scene}
}
// Static backgrounds with separately editable widgets in each orientation.
const essentials=[
 ['baseFrames','프레임 포커스','#0e1419','#172625','#c4fa87'],
 ['basePaper','살구빛 시계','#fff4dc','#ffdfc1','#ab3f2b'],
 ['baseOrbit','블루 다이얼','#080e24','#142d56','#93d4ff'],
 ['baseMist','안개 능선','#172b42','#54837e','#c4ffeb'],
 ['baseCopper','앰버 온도계','#1b1414','#382423','#ffb576'],
 ['baseRecord','라일락 레코드','#211837','#44376e','#e4c6ff'],
 ['baseSage','세이지 노트','#102320','#143c32','#a0e5c3']
]
function essentialTheme([scene,name,bg,end,accent]){
 function arrange(v){
  const list=[]
  const put=(key,x,y,size,width,color=ink,text='',style='number')=>list.push({...W(key,x,y,size,color,text,width),style})
  const caption=(str,x,y,width=38,color=accent)=>put('TEXT',x,y,v?22:25,width,color,str,'label')
  const date=(x,y,width,color=accent)=>put('DATE',x,y,v?29:38,width,color,'','light')
  const clock=(x,y,size,width,color=ink)=>put('CLOCK',x,y,size,width,color,'','light')
  const stat=(key,label,x,y,width,color,bar=false)=>{
   caption(label,x,y,width,color)
   put(key,x,y+(v?2.3:8),v?57:68,width)
   if(bar)put('BAR '+key,x,y+(v?7.5:29),v?8:10,width,color)
  }
  switch(scene){
   case 'baseFrames':
    caption('FPS',v?9:5,v?6:11)
    put('FPS',v?7:4,v?7.7:17,v?158:207,v?86:30,accent)
    ;['CPU','GPU','RAM'].forEach((key,i)=>stat(key,key,v?9:38+i*20,v?29+i*14:14,v?82:16,[accent,'#88dbff','#e3ceff'][i],true))
    ;['CPU','GPU'].forEach((key,i)=>stat(key+' TEMP',key+' TEMP',v?9:38+i*30,v?73+i*12:60,v?82:24,'#d0dbd9'))
    break
   case 'basePaper':
    clock(v?7:5,v?19:14,v?93:225,v?87:68,'#282932')
    date(v?8:6,v?27:76,v?84:56,'#823b29')
    break
   case 'baseOrbit':
    clock(v?7:4,v?7:23,v?93:133,v?86:36)
    date(v?8:4.5,v?15:63,v?84:34)
    ;['CPU','GPU','RAM'].forEach((key,i)=>put(key,v?12:41+i*19,v?23+i*25:13,v?350:340,v?76:18,[accent,'#87ffe0','#c6afff'][i],key,'dial'))
    break
   case 'baseMist':
    date(v?8:5,v?9:13,v?84:56)
    clock(v?7:4.5,v?13:21,v?93:140,v?87:49)
    ;['CPU','GPU'].forEach((key,i)=>stat(key+' TEMP',key+' TEMP',v?8:65+i*17,v?71+i*13:23,v?83:15,accent))
    break
   case 'baseCopper':
    ;['CPU','GPU'].forEach((key,i)=>{
     const x=v?9:5+i*49,y=v?9+i*46:11
     caption(key+' TEMP',x,y)
     put(key+' TEMP',x,y+(v?4:8),v?109:142,v?82:38)
     put(key+' FAN'+(i?'1':''),x,y+(v?16:54),v?43:46,v?82:39,accent,'FAN   ','light')
     put('BAR '+key+' FAN'+(i?'1':''),x,y+(v?23:75),13,v?82:38,accent,'','segments')
    })
    break
   case 'baseRecord':
    put('COVER',v?9:4,v?11:10,v?379:370,85,accent)
    caption('ON AIR',v?9:27,v?39:13)
    put('TRACK',v?9:27,v?43:25,v?60:86,v?82:48)
    put('ARTIST',v?9:27,v?49:53,v?38:43,v?82:45,accent,'','light')
    put('AUDIO',v?9:27,v?57:77,v?68:42,v?82:44,accent)
    clock(v?9:78,v?81:41,v?74:61,v?82:19)
    break
   case 'baseSage':
    ;[['CPU','CPU'],['GPU','GPU'],['RAM GB','RAM'],['VRAM','VRAM']].forEach(([key,label],i)=>{
     const x=v?9:5+i*24,y=v?7+i*23:16
     caption(label,x,y,35)
     put(key,x,y+(v?3:12),v?76:77,v?82:19)
     put('BAR '+['CPU','GPU','RAM','VRAM %'][i],x,y+(v?12:47),12,v?82:18,accent)
    })
    break
  }
  return list
 }
 return {...preset(name,bg,end,arrange(false),arrange(true)),scene,panel:null}
}
// Draw moving elements in the same coordinates as their static artwork.
// A null timestamp freezes the composition, including in gallery thumbnails.
function essentialArt(g,id,v,w,h,plain,motionTime=null){
 const t=motionTime??0,tau=2*Math.PI
 const disk=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
 const rule=(x,y,a,b)=>rect(x*w,y*h,a*w,b*h,'#ffffff37')
 function arc(x,y,r,start,span,line,color){
  g.beginPath();g.arc(x,y,r,start,start+span);g.strokeStyle=color;g.lineWidth=line;g.stroke()
 }
 g.save()
 switch(id){
  case 'baseFrames':{
   if(!plain){
    if(v)rule(.09,.23,.82,.001)
    else{rule(.34,.12,.001,.76);rule(.38,.52,.56,.004)}
   }
   // A travelling stack of open frames, clear of the numeric readouts.
   const x=w*(v?.09:.05),y=h*(v?.218:.82),len=w*(v?.82:.23)
   for(let i=0;i<21;i++){
    const u=(i/21+t*.12)%1
    const a=Math.min(1,u*7,(1-u)*7)
    const r=(v?7:10)*(1+.23*Math.sin(6*u-t*2))
    g.strokeStyle='rgba(191,249,135,'+a*(i%7===0?.95:.38)+')';g.lineWidth=3
    g.beginPath();g.moveTo(x+u*len-r,y-r);g.lineTo(x+u*len,y);g.lineTo(x+u*len-r,y+r);g.stroke()
   }
   break
  }
  case 'basePaper':{
   const x=v?236:1590,y=v?1320:256,r=v?290:224
   disk(x,y,r,'#ec794f')
   disk(x+r*.65,y-r*.7,r*.42,'#fff8db')
   // Narrow bands of moving water break up the reflected sun.
   for(let i=0;i<14;i++){
    const phase=t*(.52+i%3*.18)+i*1.8
    const yy=y+i*r*.08
    g.beginPath()
    for(let k=-32;k<=32;k++){
     const dy=3*Math.sin(k*.34+phase)+1.4*Math.sin(k*.65-phase)
     g.lineTo(x+k*r/24,yy+dy)
    }
    g.strokeStyle='#ffdfc1';g.lineWidth=3+i;g.stroke()
    const dx=Math.sin(phase)*r*.33
    rect(x+dx-r*.15,yy-1,r*(.16+.11*Math.cos(phase)),3,'#fff9de')
   }
   const bx=x+Math.sin(t*.23)*r*.42,by=y+22+3*Math.sin(t*1.25)
   g.save();g.translate(bx,by);g.rotate(.042*Math.sin(t*1.15))
   g.fillStyle='#843f35';g.beginPath();g.moveTo(-45,0);g.lineTo(46,0);g.lineTo(30,12);g.lineTo(-32,12);g.fill()
   rect(-3,-85,3,86,'#843f35')
   g.fillStyle='#fff5d6';g.beginPath();g.moveTo(-8,-80);g.quadraticCurveTo(-22,-41,-46,-7);g.lineTo(-8,-7);g.fill()
   g.beginPath();g.moveTo(5,-62);g.lineTo(39,-7);g.lineTo(5,-7);g.fill();g.restore()
   break
  }
  case 'baseOrbit':{
   const x=v?w*.18:w*.16,y=v?0:h*1.72
   for(let i=0;i<5;i++){
    const r=v?320+i*49:378+i*30
    arc(x,y,r,0,tau,2,'#86cdff26')
    const a=(v?1.55:-Math.PI/2)+(v?.82:.38+i*.062)*Math.sin(t*(.31+i*.035)+i*1.35)
    const color=['#89d9ff','#9a94ff','#88f4d9'][i%3]
    // Dim the satellite where its orbit crosses the date.
    const py=y+r*Math.sin(a)
    g.save()
    g.globalAlpha*=.14+.86*Math.min(1,Math.abs(py-(v?306:315))/58)
    arc(x,y,r,a-.12,.24,5,color+'77')
    disk(x+r*Math.cos(a),y+r*Math.sin(a),6+i%3*2,color)
    g.restore()
   }
   break
  }
  case 'baseMist':{
   disk(w*(v?.7:.546),h*(v?.37:.32),v?64:55,'#ffe5b4')
   for(let i=0;i<4;i++){
    // Paint fog between ridge layers so the nearer silhouettes occlude it.
    if(i<3){
     const cy=h*((v?.46:.59)+i*(v?.06:.11))
     for(let j=0;j<3;j++){
      const f=(t*(.021+i*.008)+j/3+i*.21)%1
      const x=w*(f*1.8-.4)
      g.save();g.globalAlpha*=Math.min(1,f*7,(1-f)*7)*.84
      mistBank(g,x,cy-(v?31:11)+Math.sin(t*.35+j*5)*13,w*.51,v?150:107,t*.56+i*4+j,false,[215,250,235])
      g.restore()
     }
    }
    g.beginPath();g.moveTo(0,h)
    for(let x=0;x<=w;x+=2){
     const z=x/w,y=(v?.46:.59)+i*(v?.06:.11)+(v?.45:1)*(.08*Math.cos(z*7+i*2)+.04*Math.sin(z*15+i)+.012*Math.sin(z*37+i))
     g.lineTo(x,h*y)
    }
    g.lineTo(w,h);g.fillStyle=['#88b4a8','#508886','#29555d','#112a39'][i];g.fill()
   }
   // Distant flock gliding over the pass.
   const flight=(t/18+.36)%1
   for(let i=0;i<5;i++){
    const x=w*(v?.2+.55*flight:.37+.22*flight)+(i-2)*(v?27:35)
    const y=h*(v?.28:.14)+12*Math.abs(i-2)+9*Math.sin(t*.6+i)
    const lift=6+6*Math.sin(t*3+i*1.9)
    g.save();g.globalAlpha*=Math.min(1,Math.sin(Math.PI*flight)*4)
    g.strokeStyle='#173440';g.lineWidth=2.6;g.beginPath();g.moveTo(x-13,y-lift);g.quadraticCurveTo(x-5,y-lift,x,y);g.quadraticCurveTo(x+4,y-lift,x+13,y-lift);g.stroke();g.restore()
   }
   break
  }
  case 'baseCopper':
   if(!plain){
    if(v)rule(.09,.47,.82,.001)
    else rule(.5,.11,.001,.78)
    for(let i=0;i<2;i++)for(let j=0;j<23;j++){
     const x=v?400:837+i*940,y=v?167+i*883:63
     rect(x-(j%5?12:30),y+j*14,j%5?12:30,3,'#ffb57690')
    }
   }
   for(let i=0;i<2;i++){
    const x=v?321:676+i*940,y=v?216+i*883:155,r=v?44:79
    arc(x,y,r,0,tau,3,'#ffb57666')
    g.save();g.translate(x,y);g.scale(r/80,r/80)
    g.rotate(t*(i?1.24:1.05))
    for(let k=0;k<7;k++){
     g.rotate(tau/7);g.beginPath();g.moveTo(11,-3);g.bezierCurveTo(32,-7,49,-44,62,-27)
     g.quadraticCurveTo(73,-9,66,4);g.quadraticCurveTo(40,-5,10,9);g.fillStyle='#ffb5768c';g.fill()
    }
    g.restore();disk(x,y,r*.22,'#402724');disk(x,y,r*.135,'#ffb576')
   }
   break
  case 'baseRecord':{
   const r=v?182:194,x=v?232:1680,y=v?1610:230
   disk(x,y,r,'#120e26')
   for(let i=113;i<r;i+=7){
    arc(x,y,i,0,tau,2,'#e4c6ff38')
    const a=t*.74+i*.006
    arc(x,y,i,a,.73,3,'#cfbbff94')
    arc(x,y,i,a+Math.PI,.42,3,'#a290ff75')
   }
   disk(x,y,110,'#44376e')
   disk(x+(r-9)*Math.cos(t*.74),y+(r-9)*Math.sin(t*.74),5,'#f3deff')
   break
  }
  case 'baseSage':
   for(let i=0;i<4;i++){
    const x=v?22:45+i*461,y=v?78+i*442:35
    if(!plain){g.beginPath();g.roundRect(x,y,v?418:440,v?402:392,28);g.fillStyle=i%2?'#a0e5c313':'#051c1a66';g.fill()}
    g.save();g.translate(x+(v?389:404),y+46)
    g.rotate(.36+.15*Math.sin(t*1.26+i*1.32)+.04*Math.cos(t*2+i))
    g.strokeStyle='#a0e5c388';g.lineWidth=2;g.beginPath();g.moveTo(0,-39);g.quadraticCurveTo(-3,10,3,77);g.stroke()
    for(let j=0;j<6;j++){
     const side=j%2?1:-1
     g.save();g.translate(0,j*15-20);g.rotate(side*(.72+.16*Math.sin(t*1.6+i+j*.58)))
     g.fillStyle=j%2?'#80ebbb89':'#b5f5c256'
     g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-19,18,0,40);g.quadraticCurveTo(19,17,0,0);g.fill();g.restore()
    }
    g.restore()
   }
   break
 }
 g.restore()
}
const factories=()=>[
preset('오로라','#091934','#174f58',[W('TEXT',5,13,32,mint,'N K P   /   0 2'),W('CLOCK',4,26,158,ink,'',53),W('DATE',5,73,41,mint),W('CPU TEMP',64,19,61,ink,'CPU   '),W('GPU TEMP',64,47,61,mint,'GPU   '),W('BAR CPU',64,80,12,mint,'',28)]),
essentialTheme(essentials[0]),
preset('나우 플레잉','#161429','#45335d',[W('COVER',3,10,365,violet),W('TEXT',26,14,29,violet,'N O W    P L A Y I N G'),W('TRACK',26,28,82,ink,'',70),W('ARTIST',26,55,45,violet,'',67),W('AUDIO',26,78,46,mint,'',65)],[W('COVER',7,11,394,violet),W('TRACK',7,38,63,ink,'',86),W('ARTIST',7,46,38,violet,'',86),W('AUDIO',7,55,100,mint,'',86),W('CLOCK',7,79,77,ink,'',86)]),
preset('온도 관제','#071a23','#123543',['CPU TEMP','GPU TEMP','BOARD','CPU FAN','GPU FAN1','SYS 1'].map((k,i)=>W(k,4+i%3*32,17+Math.floor(i/3)*43,52,i%2?ink:mint,k+'  ',29))),
preset('모노 시계','#080b10','#121824',[W('CLOCK',7,15,241,ink,'',70),W('DATE',7,76,42,'#acbdd2')]),
Object.assign(preset('영상 위 미니 바','#000000','#000000',[W('CLOCK',3,6,48),W('FPS',83,6,48,mint,'FPS   ',16)]),{opacity:0}),
 ...Object.keys(sceneNames).map(sceneTheme),
 ...photoSeries.map(photoTheme),
 ...animalSeries.map(animalTheme),
 ...animalPhotos.map(animalTheme),
 ...moodSeries.map(moodTheme),
 ...seasonSeries.map(moodTheme),
 ...occasionSeries.map(moodTheme),
 ...cuteSeries.map(moodTheme),
 ...storybookSeries.map(moodTheme),
 ...collectionSeries.map(moodTheme),
 ...panoramaSeries.map(moodTheme),
 ...liveSeries.map(liveTheme),
 ...pixelSeries.map(pixelTheme),
 ...atlasSeries.map(liveTheme),
 ...essentials.slice(1).map(essentialTheme)
]
function upgradeFanWidget(v){
 const match=/^(BAR )?FAN ([1-4]) %$/.exec(v.key)
 if(!match)return v
 const key=fanKeys[Number(match[2])-1]
 const text=v.text===v.key+'  '?key+'  ':v.text
 return {...v,key:(match[1]||'')+key,text}
}
const cleanColor=(s,d)=>/^#[0-9a-f]{6}$/i.test(s)?s:d
const clamp=(n,min,max)=>Math.max(min,Math.min(max,Number(n)||0))
function cleanCrop(c){
 const result={}
 for(const key of ['wide','tall']){
  const p=c?.[key]
  if(p)result[key]={x:clamp(p.x??.5,0,1),y:clamp(p.y??.5,0,1),z:clamp(p.z??1,.01,5)}
 }
 return result
}
function cleanTheme(o){
 if(!o||!Array.isArray(o.wide)||!Array.isArray(o.tall))throw Error()
 const list=arr=>arr.slice(0,32).filter(Boolean).map(upgradeFanWidget).filter(v=>v&&kinds.includes(v.key)).map(v=>({...W(v.key,clamp(v.x,0,99),clamp(v.y,0,99),clamp(v.size,v.style==='segments'?5:10,440),cleanColor(v.color,ink),String(v.text||'').slice(0,80),clamp(v.width,3,100)),bold:!!v.bold,lock:!!v.lock,style:['label','number','light','segments','dial','pixel'].includes(v.style)?v.style:''}))
 return {crop:cleanCrop(o.crop),clip:typeof o.clip==='string'&&/^[a-f0-9]{32}$/.test(o.clip)?o.clip:'',...(o.freeLayout?.id==='free'?{freeLayout:cleanPanel(o.freeLayout)}:{}),...(Object.hasOwn(o,'panel')?{panel:cleanPanel(o.panel)}:{}),id:typeof o.id==='string'?o.id:'',...preset(String(o.name||'내 테마').slice(0,26),cleanColor(o.bg,'#102030'),cleanColor(o.end,'#163454'),list(o.wide),list(o.tall)),scene:(essentials.some(([id])=>id===o.scene)||Object.hasOwn(sceneNames,o.scene)||Object.hasOwn(photos,o.scene))?o.scene:'',favorite:!!o.favorite,skip:!!o.skip,duration:o.duration?clamp(o.duration,5,86400):0,opacity:clamp(o.opacity,0,100),image:typeof o.image=='string'&&o.image.length<1300000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.image)?o.image:''}
}
const legacyScenes={AutumnLeaves:'ridge',Medical:'metro',Reflection:'stars',Seascape:'sea'}
function upgradeTheme(o){
 // Keep preset IDs and rotation positions when replacing the retired flag.
 if(!o.scene&&!o.image&&o.name==='레이스 데이'&&o.bg==='#211126'&&o.end==='#66172c'){
  const old=cleanTheme(o),replacement=essentialTheme(essentials[0])
  const changed={...old,...replacement,id:old.id,opacity:old.opacity,panel:old.panel||null}
  // Retain hand-built layouts if the original sensor selection was edited.
  const keys='TEXT,FPS,GPU,BAR GPU,CPU,BAR CPU,GPU TEMP,CPU TEMP'
  if(old.wide.length&&old.tall.length&&[old.wide,old.tall].some(items=>items.map(item=>item.key).join(',')!==keys)){
   changed.wide=old.wide;changed.tall=old.tall
  }
  return changed
 }
 const scene=legacyScenes[o.official]
 if(!scene)return cleanTheme(o)
 const replacement=sceneTheme(scene)
 const previous=cleanTheme(o)
 if(o.name!==o.official||o.image)return {...previous,scene}
 return {...replacement,id:previous.id,favorite:previous.favorite,skip:previous.skip,duration:previous.duration,opacity:previous.opacity}
}
const savedThemes=read('studioThemes',null)
let themes=savedThemes?.map(upgradeTheme)||factories()
// Replace the six original layouts in place so saved presets and rotation order still work.
if(savedThemes&&(read('animalSeriesV1',false)||read('animalLayoutsV2',false))&&!read('animalLayoutsV3',false)){
 themes=themes.map(t=>{
  const animal=animalSeries.find(a=>a.scene===t.scene&&a.name===t.name)
  if(!animal||t.image)return t
  return {...animalTheme(animal),id:t.id,favorite:t.favorite,skip:t.skip,duration:t.duration,opacity:t.opacity}
 })
}
const collections=[
 ['sceneryV1',Object.keys(sceneNames).map(sceneTheme)],
 ['photoSeriesV1',photoSeries.map(photoTheme)],
 ['animalLayoutsV3',read('animalLayoutsV2',false)?[]:animalSeries.map(animalTheme)],
 ['animalPhotosV1',animalPhotos.map(animalTheme)],
 ['moodSeriesV1',moodSeries.map(moodTheme)],
 ['seasonSeriesV1',seasonSeries.map(moodTheme)],
 ['occasionSeriesV1',occasionSeries.map(moodTheme)],
 ['cuteSeriesV1',cuteSeries.map(moodTheme)],
 ['storybookSeriesV1',storybookSeries.map(moodTheme)],
 ['collectionSeriesV1',collectionSeries.map(moodTheme)],
 ['panoramaSeriesV1',panoramaSeries.map(moodTheme)],
 ['liveSeriesV1',liveSeries.map(liveTheme)],
 ['pixelWorldsV1',firstPixelSeries.map(pixelTheme)],
 ['pixelWorldsV2',adventurePixels.map(pixelTheme)],
 ['pixelWorldsV3',arcadePixels.map(pixelTheme)],
 ['pixelWorldsV4',questPixels.map(pixelTheme)],
 ['pixelWorldsV5',finePixelsFirst.map(pixelTheme)],
 ['pixelWorldsV6',finePixelsSecond.map(pixelTheme)],
 ['atlasV1',atlasSeries.map(liveTheme)],
 ['essentialsV1',essentials.map(essentialTheme)]
]
const pendingCollections=collections.filter(([key])=>!read(key,false))
if(pendingCollections.length){
 for(const [,items] of pendingCollections){
  for(const item of items){
   if(!themes.some(t=>t.scene===item.scene))themes.push(item)
  }
 }
 try{
  if(savedThemes)save('studioThemes',themes)
  for(const [key] of pendingCollections)save(key,true)
 }catch{ /* Retry the migration next time if the profile is full. */ }
}
let values={},picCache=new Map(),album=null,track='',artist='',peaks=Array(56).fill(0)
function picture(url){
 if(!url)return
 if(!picCache.has(url)){if(picCache.size>=64)picCache.delete(picCache.keys().next().value);let im=new Image
 im.onload=()=>{panelColors=new WeakMap();if(typeof refreshThemeImages==='function')refreshThemeImages(url)}
 im.src=url;picCache.set(url,im)}
 let img=picCache.get(url);return img.complete&&img.naturalWidth?img:null
}
function valueFor(k){
 let t=new Date()
 return ({CLOCK:t.toTimeString().slice(0,8),DATE:t.toLocaleDateString(studioLocale.locale,{year:'numeric',month:'long',day:'numeric',weekday:'short'}),TRACK:track||tr('재생 대기 중'),ARTIST:artist||tr('Windows 미디어'),TEXT:''})[k]??values[k]??'—'
}
function paint(canvas,theme,vert,selected=-1,thumb=false,motionTime=null){
 const g=canvas.getContext('2d'),w=vert?462:1920,h=vert?1920:462
 const scale=thumb?.24:1
 canvas.width=w*scale;canvas.height=h*scale;g.scale(scale,scale)
 g.globalAlpha=theme.opacity/100
 let lg=g.createLinearGradient(0,0,w,h);lg.addColorStop(0,theme.bg);lg.addColorStop(1,theme.end)
 g.fillStyle=lg;g.fillRect(0,0,w,h)
 const essential=essentials.some(([id])=>id===theme.scene)
 const pixel=Object.hasOwn(pixelWorlds.scenes,theme.scene)
 const bg=theme.image&&backgroundMedia.source(theme,motionTime!==null&&!thumb)
 if(bg)backgroundMedia.draw(g,bg,theme,vert,w,h)
 else if(essential)essentialArt(g,theme.scene,vert,w,h,!!theme.panel,motionTime)
 else if(pixel)pixelWorlds.paint(g,theme.scene,vert,motionTime??0,!theme.panel)
 else if(Object.hasOwn(liveArtists,theme.scene))paintLive(g,theme.scene,vert,motionTime??0,!theme.panel)
 else if(theme.scene)sceneBackground(g,theme.scene,vert,!!theme.panel)
 else if(!hasMotion(theme)){g.strokeStyle='#ffffff13';g.lineWidth=3;for(let i=0;i<8;i++){g.beginPath();g.arc(w*.88,h*1.38,300+47*i,0,7);g.stroke()}}
 if(!theme.image&&!essential&&!pixel&&!Object.hasOwn(liveArtists,theme.scene)&&hasMotion(theme)&&(motionTime!==null||!theme.scene))drawMotion(g,theme,vert,motionTime)
 if(theme.panel&&theme.panel.id!=='free'){
  renderPanel(g,theme,vert,thumb)
  return []
 }
 if(theme.panel)shadePanel(g,theme.panel,w,h)
 g.globalAlpha=1;g.textBaseline='middle'
 let boxes=[]
 const layout=theme.panel?.wide?theme.panel:theme
 ;(vert?layout.tall:layout.wide).forEach((v,i)=>{
 let x=w*v.x/100,y=h*v.y/100,s=v.size,k=v.key,bw=Math.min(w*v.width/100,w-x),bh=s*1.26
 g.fillStyle=v.color
 if(v.style==='pixel'&&['CLOCK','CPU','GPU','RAM'].includes(k)&&!v.text){
  [bw,bh]=pixelWorlds.widget(g,v,vert,x,y,bw)
 }else if(v.style==='dial'){
  bw=bh=Math.min(bw,s,h-y)
  drawDial(g,v,x,y,bw)
 }else if(k.startsWith('GRAPH ')){
  bh=Math.min(s,h-y)
  if(typeof drawSensorGraph==='function')drawSensorGraph(g,k.slice(6),x,y,bw,bh,v.color)
 }else if(k.startsWith('BAR ')){
  bh=s
  const sensor=k.slice(4),rpm=fanKeys.includes(sensor)
  const maximum=rpm?3000:100
  g.fillStyle='#ffffff29';g.fillRect(x,y,bw,s)
  const ratio=clamp(parseFloat(values[sensor]),0,maximum)/maximum
  g.fillStyle=v.color;g.fillRect(x,y,bw*ratio,s)
  if(v.style==='segments'){
   g.fillStyle='#071426'
   for(let j=1;j<30;j++)g.fillRect(x+bw*j/30,y,2,s)
  }
 }
 else if(k=='COVER'){bw=bh=Math.min(s,w-x,h-y);let im=picture(album);if(im)g.drawImage(im,x,y,bw,bh);else{g.fillStyle='#ffffff14';g.fillRect(x,y,bw,bh);g.fillStyle=v.color;g.font='bold '+s*.56+'px Segoe UI';g.fillText('♫',x+s*.21,y+s*.48)}}
 else if(k=='AUDIO'){bh=s;peaks.forEach((v,i)=>{let n=Math.max(.06,v)*s;g.fillRect(x+i*bw/56,y+s-n,bw/76,n)})}
 else{g.font=(v.bold?'700 ':'400 ')+s+'px "Segoe UI","Malgun Gothic",sans-serif'
 if(v.style==='light')g.font=(v.bold?'500 ':'300 ')+s+'px "Segoe UI","Malgun Gothic",sans-serif'
 if(v.style==='number')g.font=(v.bold?'600 ':'400 ')+s+'px "Segoe UI",sans-serif'
 if(v.style==='label')g.letterSpacing='2px'
 let value=valueFor(k)
 let str=v.text+value;const textWidth=Math.min(bw,Math.max(16,g.measureText(str).width+2))
 if(theme.scene==='baseRecord'&&k==='CLOCK'&&!theme.panel)x+=(bw-textWidth)/2
 bw=textWidth
 g.shadowColor='#0009';g.shadowBlur=theme.scene==='basePaper'?0:6
 g.fillText(str,x,y+bh*.48,bw);g.shadowBlur=0;g.letterSpacing='0px'}
 boxes.push({x,y,w:bw,h:bh})
 if(selected==i){g.lineWidth=4;g.strokeStyle=v.lock?'#ffb15b':mint;g.setLineDash([12,8]);g.strokeRect(x-5,y-5,bw+10,bh+10);g.setLineDash([])}
 })
 return boxes
}
