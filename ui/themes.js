const ink='#f2f7ff',mint='#6fffe0',violet='#c2abff'
const sensorKeys=['CPU','CPU TEMP','GPU','GPU TEMP','FPS','RAM',...document.querySelectorAll('#hMore label')].map(v=>typeof v=='string'?v:v.childNodes[1].textContent)
const fanKeys=['CPU FAN','SYS 1','GPU FAN1','GPU FAN2']
const graphWidgets=['CPU','GPU','RAM','CPU TEMP','GPU TEMP','GPU W'].map(k=>'GRAPH '+k)
const kinds=[...graphWidgets,'TEXT','CLOCK','DATE','APP','TRACK','ARTIST','COVER','AUDIO','BAR CPU','BAR GPU','BAR RAM','BAR CPU TEMP','BAR DISK %',...fanKeys.map(k=>'BAR '+k),...sensorKeys]
const titles={TEXT:'자유 문구',CLOCK:'시계',DATE:'날짜',APP:'앱 이름',TRACK:'곡 제목',ARTIST:'아티스트',COVER:'앨범 표지',AUDIO:'오디오 레벨'}
for(const key of graphWidgets)titles[key]=key.slice(6)+' · 60초 그래프'
const W=(key,x,y,size,color=ink,text='',width=34)=>({key,x,y,size,color,text,width,bold:true,lock:false})
function preset(name,bg,end,items,vertical){
 return {name,bg,end,opacity:100,image:'',wide:items,tall:vertical||items.map((v,i)=>({...v,x:7,y:4+i*90/items.length,size:Math.min(v.size,85,1100/items.length),width:86}))}
}
const factories=()=>[
preset('오로라','#091934','#174f58',[W('TEXT',5,13,32,mint,'N K P   /   0 2'),W('CLOCK',4,26,158,ink,'',53),W('DATE',5,73,41,mint),W('CPU TEMP',64,19,61,ink,'CPU   '),W('GPU TEMP',64,47,61,mint,'GPU   '),W('BAR CPU',64,80,12,mint,'',28)]),
preset('레이스 데이','#211126','#66172c',[W('TEXT',5,14,40,'#ffbd82','F R A M E S'),W('FPS',5,23,201,ink),W('GPU',40,15,63,'#ffbd82','GPU  ',25),W('BAR GPU',40,38,18,'#ff967c','',23),W('CPU',40,55,63,ink,'CPU  ',25),W('BAR CPU',40,79,18,ink,'',23),W('GPU TEMP',72,19,61,ink,'GPU   ',26),W('CPU TEMP',72,56,61,ink,'CPU   ',26)]),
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
 ...panoramaSeries.map(moodTheme)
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
function cleanTheme(o){
 if(!o||!Array.isArray(o.wide)||!Array.isArray(o.tall))throw Error()
 const list=arr=>arr.slice(0,32).filter(Boolean).map(upgradeFanWidget).filter(v=>v&&kinds.includes(v.key)).map(v=>({...W(v.key,clamp(v.x,0,99),clamp(v.y,0,99),clamp(v.size,v.style==='segments'?5:10,440),cleanColor(v.color,ink),String(v.text||'').slice(0,80),clamp(v.width,3,100)),bold:!!v.bold,lock:!!v.lock,style:['label','number','light','segments','dial'].includes(v.style)?v.style:''}))
 return {...(o.freeLayout?.id==='free'?{freeLayout:cleanPanel(o.freeLayout)}:{}),...(Object.hasOwn(o,'panel')?{panel:cleanPanel(o.panel)}:{}),id:typeof o.id==='string'?o.id:'',...preset(String(o.name||'내 테마').slice(0,26),cleanColor(o.bg,'#102030'),cleanColor(o.end,'#163454'),list(o.wide),list(o.tall)),scene:(Object.hasOwn(sceneNames,o.scene)||Object.hasOwn(photos,o.scene))?o.scene:'',favorite:!!o.favorite,skip:!!o.skip,duration:o.duration?clamp(o.duration,5,86400):0,opacity:clamp(o.opacity,0,100),image:typeof o.image=='string'&&o.image.length<1300000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.image)?o.image:''}
}
const legacyScenes={AutumnLeaves:'ridge',Medical:'metro',Reflection:'stars',Seascape:'sea'}
function upgradeTheme(o){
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
 ['panoramaSeriesV1',panoramaSeries.map(moodTheme)]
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
function paint(canvas,theme,vert,selected=-1,thumb=false){
 const g=canvas.getContext('2d'),w=vert?462:1920,h=vert?1920:462
 const scale=thumb?.24:1
 canvas.width=w*scale;canvas.height=h*scale;g.scale(scale,scale)
 g.globalAlpha=theme.opacity/100
 let lg=g.createLinearGradient(0,0,w,h);lg.addColorStop(0,theme.bg);lg.addColorStop(1,theme.end)
 g.fillStyle=lg;g.fillRect(0,0,w,h)
 let bg=picture(theme.image)
 if(bg){let z=Math.max(w/bg.width,h/bg.height);g.drawImage(bg,(w-bg.width*z)/2,(h-bg.height*z)/2,bg.width*z,bg.height*z)}
 else if(theme.scene)sceneBackground(g,theme.scene,vert,!!theme.panel)
 else{g.strokeStyle='#ffffff13';g.lineWidth=3;for(let i=0;i<8;i++){g.beginPath();g.arc(w*.88,h*1.38,300+47*i,0,7);g.stroke()}}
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
 if(v.style==='dial'){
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
 let str=v.text+value;bw=Math.min(bw,Math.max(16,g.measureText(str).width+2))
 g.shadowColor='#0009';g.shadowBlur=6
 g.fillText(str,x,y+bh*.48,bw);g.shadowBlur=0;g.letterSpacing='0px'}
 boxes.push({x,y,w:bw,h:bh})
 if(selected==i){g.lineWidth=4;g.strokeStyle=v.lock?'#ffb15b':mint;g.setLineDash([12,8]);g.strokeRect(x-5,y-5,bw+10,bh+10);g.setLineDash([])}
 })
 return boxes
}
