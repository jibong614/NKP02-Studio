// Photo crops, contrast and instruments are drawn at the panel's native resolution.
const sceneNames={ridge:'설산의 아침',metro:'도시의 밤',stars:'은하수',sea:'파도의 결'}
const sceneColors={ridge:'#ffdaaa',metro:'#55f6ff',stars:'#d4c6ff',sea:'#72f4e1'}
function sceneTheme(scene){
 const accent=sceneColors[scene]
 function layout(vertical){
  const w=vertical?462:1920,h=vertical?1920:462
  const list=[]
  function add(key,x,y,size,width,color=ink,text='',style=''){
   list.push({...W(key,x*100/w,y*100/h,size,color,text,width*100/w),style})
  }
  function label(text,x,y,width=250){
   add('TEXT',x,y,22,width,accent,text,'label')
  }
  function time(x,y,size,width){
   add('CLOCK',x,y,size,width,ink,'','light')
   add('DATE',x+4,y+size*1.26,vertical?26:30,width-4,accent,'','light')
  }
  function stat(key,title,x,y,width=215,size=50){
   label(title,x,y,width)
   add(key,x,y+32,size,width,ink,'','number')
  }
  function gauge(key,title,x,y,width,size=56){
   stat(key,title,x,y,width,size)
   add('BAR '+key,x,y+size*1.26+42,8,width,accent,'','segments')
  }
  if(scene==='ridge'){
   if(vertical){
    time(32,84,90,398)
    for(const [i,key] of ['CPU','GPU','RAM'].entries())gauge(key,key,36,956+i*180,390,64)
    stat('CPU TEMP','CPU TEMP',36,1530,185)
    stat('GPU TEMP','GPU TEMP',246,1530,185)
    stat('RAM GB','MEMORY',36,1690,185)
    stat('VRAM %','VRAM',246,1690,185)
   }else{
    time(65,100,148,685)
    gauge('CPU','CPU',1120,55,315)
    gauge('GPU','GPU',1500,55,315)
    gauge('RAM','RAM',1120,231,315)
    stat('CPU TEMP','CPU TEMP',1500,231,164,43)
    stat('GPU TEMP','GPU TEMP',1680,231,164,43)
   }
  }else if(scene==='metro'){
   if(vertical){
    time(32,80,90,398)
    stat('FPS','FRAME RATE',34,757,395,158)
    for(const [i,key] of ['GPU','CPU'].entries()){
     const y=1070+i*314
     gauge(key,key,36,y,390,68)
     stat(key+' TEMP','TEMPERATURE',36,y+158,196,42)
     stat(key+' W','POWER',245,y+158,185,42)
    }
    gauge('RAM','RAM',36,1720,390,48)
   }else{
    stat('FPS','FRAME RATE',65,100,400,158)
    add('APP',68,339,27,387,accent)
    for(const [i,key] of ['GPU','CPU'].entries()){
     const x=528+428*i
     gauge(key,key,x,66,358,71)
     stat(key+' TEMP','TEMP',x,253,164,43)
     stat(key+' W','POWER',x+185,253,173,43)
    }
    time(1430,257,91,440)
   }
  }else if(scene==='stars'){
   if(vertical){
    time(32,110,90,398)
    for(const [i,key] of ['CPU','GPU','RAM'].entries())gauge(key,key,36,884+167*i,390,55)
    stat('GPU CLK','GPU CLOCK',36,1450,390,54)
    stat('VRAM %','VRAM',36,1615,180)
    stat('GPU TEMP','GPU TEMP',234,1615,195)
    stat('RAM GB','MEMORY',36,1760,390)
   }else{
    time(660,92,148,660)
    stat('CPU','CPU',65,48,385,52)
    add('GRAPH CPU',65,153,62,385,accent)
    stat('GPU','GPU',65,244,385,52)
    add('GRAPH GPU',65,349,62,385,accent)
    stat('GPU CLK','GPU CLOCK',1435,53,415,54)
    stat('GPU TEMP','GPU TEMP',1435,200,210,46)
    stat('VRAM %','VRAM',1665,200,200,46)
    stat('RAM GB','MEMORY',1435,330,410,42)
   }
  }else{
   const names=['CPU FAN','SYSTEM FAN','GPU FAN 1','GPU FAN 2']
   if(vertical){
    time(32,78,90,398)
    fanKeys.forEach((key,i)=>gauge(key,names[i],34,742+i*168,394,50))
    for(const [i,key] of ['CPU','GPU','RAM','DISK %'].entries()){
     gauge(key,key==='DISK %'?'DISK':key,34+i%2*210,1452+Math.floor(i/2)*185,184,48)
    }
   }else{
    fanKeys.forEach((key,i)=>gauge(key,names[i],60+i%2*328,49+Math.floor(i/2)*187,280,46))
    time(1372,37,102,494)
    for(const [i,key] of ['CPU','GPU','RAM','DISK %'].entries()){
     gauge(key,key==='DISK %'?'DISK':key,1376+i%2*256,216+Math.floor(i/2)*108,214,36)
    }
   }
  }
  return list
 }
 return {...preset(sceneNames[scene],'#071326','#101f30',layout(false),layout(true)),scene}
}
// Centre the focal point in the clear band between the clock and readings.
// Coordinates in the original photograph are normalised for each scene.
const landscapeViews={
 ridge:[0.5,0.38,680,0.38],
 metro:[0.61,0.45,650,0.425],
 stars:[0.52,0.49,720,0.51],
 sea:[0.45,0.54,700,0.531],
 rock:[0.72,0.44,760,0.322],
 glacier:[0.55,0.5,350,0.49],
 desert:[0.56,0.22,680,0.345],
 neon:[0.52,0.56,705,0.51],
 citylights:[0.31,0.5,720,0.39],
 junction:[0.48,0.48,700,0.424],
 dusk:[0.64,0.53,680,0.51],
 orbit:[0.55,0.52,700,0.5],
 aurora:[0.52,0.49,720,0.54],
 sunset:[0.62,0.4,700,0.424],
 surf:[0.48,0.41,680,0.431],
 beach:[0.24,0.61,720,0.633]
}
const landscapeFrames=new Map()
function landscape(g,scene,vertical){
 const original=picture('scenery/'+scene+'.jpg')
 if(!original)return
 const [fx,fy,span,wideY]=landscapeViews[scene]
 if(!vertical){
  const height=original.width*462/1920
  const top=clamp(original.height*wideY-height/2,0,original.height-height)
  g.drawImage(original,0,top,original.width,height,0,0,1920,462)
  return
 }
 let frame=landscapeFrames.get(scene)
 if(!frame){
  const sky=picture('scenery/'+scene+'-sky.jpg')
  if(!sky)return
  const w=462,h=1920
  const scale=span/original.height
  const width=original.width*scale
  const x=clamp(w/2-fx*width,w-width,0)
  const y=Math.round(532-fy*span)
  frame=document.createElement('canvas')
  frame.width=w;frame.height=h
  const ctx=frame.getContext('2d')
  // The foreground fades into a dark, low-contrast area behind the instruments.
  ctx.fillStyle='#07111c'
  ctx.fillRect(0,0,w,h)
  const horizon=y+span
  const margin=Math.min(180,span*.27)
  const foreground=ctx.createLinearGradient(0,horizon-margin,0,horizon)
  foreground.addColorStop(0,'#07111c00')
  foreground.addColorStop(.5,'#07111c66')
  foreground.addColorStop(1,'#07111c')
  ctx.drawImage(original,x,y,width,span)
  ctx.fillStyle=foreground
  ctx.fillRect(0,horizon-margin,w,h-horizon+margin)
  const tint=ctx.createLinearGradient(0,horizon,0,h)
  tint.addColorStop(0,'#07111c00')
  tint.addColorStop(1,(sceneColors[scene]||photos[scene].accent)+'1f')
  ctx.fillStyle=tint
  ctx.fillRect(0,horizon,w,h-horizon)
  const overlap=Math.min(120,span*.16)
  const end=y+overlap
  const skyScale=Math.max(w/sky.width,end/sky.height)
  const skyWidth=w/skyScale,skyHeight=end/skyScale
  const skyX=clamp(sky.width*fx-skyWidth/2,0,sky.width-skyWidth)
  const extension=document.createElement('canvas')
  extension.width=w;extension.height=end
  const fill=extension.getContext('2d')
  fill.drawImage(sky,skyX,sky.height-skyHeight,skyWidth,skyHeight,0,0,w,end)
  softenEdge(fill,original,true,false,x,y,scale,overlap)
  fadeExtension(fill,true,false,overlap)
  ctx.drawImage(extension,0,0)
  if(landscapeFrames.size>=5)landscapeFrames.delete(landscapeFrames.keys().next().value)
  landscapeFrames.set(scene,frame)
 }
 g.drawImage(frame,0,0)
}
function fadeExtension(fill,tall,left,length){
 const end=tall?fill.canvas.height:fill.canvas.width
 const gradient=tall?fill.createLinearGradient(0,end-length,0,end):
  left?fill.createLinearGradient(0,0,length,0):fill.createLinearGradient(end-length,0,end,0)
 for(const [point,value] of [[0,0],[.25,.14],[.5,.5],[.75,.86],[1,1]]){
  const alpha=tall||!left?1-value:value
  gradient.addColorStop(point,'rgba(0,0,0,'+alpha+')')
 }
 fill.globalCompositeOperation='destination-in'
 fill.fillStyle=gradient
 fill.fillRect(0,0,fill.canvas.width,fill.canvas.height)
}

function sceneBackground(g,scene,vertical,plain=false){
 if(moodScenes.has(scene))return moodBackground(g,photos[scene],vertical,plain)
 if(photos[scene]?.metrics)return animalBackground(g,photos[scene],vertical,plain)
 if(plain&&photos[scene])return landscape(g,scene,vertical)
 if(photos[scene])return photoBackground(g,photos[scene],vertical)
 const w=vertical?462:1920,h=vertical?1920:462
 landscape(g,scene,vertical)
 if(plain)return
 const shade=g.createLinearGradient(0,0,vertical?0:w,vertical?h:0)
 const stops=vertical?[[0,.68],[.12,.55],[.23,.02],[.36,.04],[.44,.57],[.58,.78],[1,.88]]:
  scene==='metro'?[[0,.96],[.58,.85],[.77,.1],[1,.55]]:
  scene==='stars'?[[0,.88],[.32,.26],[.5,.45],[.7,.38],[1,.92]]:
  [[0,.92],[.26,.68],[.46,.03],[.58,.27],[.73,.83],[1,.95]]
 for(const [pos,alpha] of stops)shade.addColorStop(pos,'rgba(3,12,25,'+alpha+')')
 g.fillStyle=shade
 g.fillRect(0,0,w,h)
 const accent=sceneColors[scene]
 g.strokeStyle=accent+'55'
 g.lineWidth=2
 function line(x,y,x2,y2){
  g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
 }
 if(vertical){
  const y={ridge:910,metro:710,sea:696,stars:830}[scene]
  line(34,y,428,y)
 }else if(scene==='metro'){
  line(480,58,480,392);line(916,58,916,392)
  g.fillStyle=accent;g.fillRect(65,76,88,5)
 }else if(scene==='stars'){
  line(516,90,516,372);line(1390,90,1390,372)
  line(642,78,1278,78)
 }else if(scene==='sea'){
  line(1330,50,1330,410)
  line(60,210,667,210)
 }else{
  line(1120,206,1840,206)
  g.fillStyle=accent;g.fillRect(70,80,100,5)
 }
}


// Each family offers a clock, a set of live gauges and a detailed dashboard.
const photoSeries=[
 {group:'ridge',scene:'rock',name:'달빛 능선',accent:'#ffd3cc',layout:'clock'},
 {group:'ridge',scene:'glacier',name:'분홍빛 봉우리',accent:'#ffb09f',layout:'dials'},
 {group:'ridge',scene:'desert',name:'산정 호수',accent:'#7af6e4',layout:'detail'},
 {group:'metro',scene:'neon',name:'네온 거리',accent:'#ff95cc',layout:'clock'},
 {group:'metro',scene:'citylights',name:'보랏빛 스카이라인',accent:'#d9b1ff',layout:'dials'},
 {group:'metro',scene:'junction',name:'야간 질주',accent:'#ffb160',layout:'detail'},
 {group:'stars',scene:'dusk',name:'별이 뜨는 저녁',accent:'#9fe1ff',layout:'clock'},
 {group:'stars',scene:'orbit',name:'은하의 궤도',accent:'#d1b5ff',layout:'dials'},
 {group:'stars',scene:'aurora',name:'극지의 빛',accent:'#75f4bb',layout:'detail'},
 {group:'sea',scene:'sunset',name:'해질녘 바다',accent:'#ffcb8c',layout:'clock'},
 {group:'sea',scene:'surf',name:'푸른 수평선',accent:'#87e5ff',layout:'dials'},
 {group:'sea',scene:'beach',name:'해변의 하루',accent:'#ffdda0',layout:'detail'}
]

// Each subject stays in its original photograph. Only the empty edge is extended.
const animalSeries=[
 {scene:'kitty',group:'cats',name:'창가의 고양이',accent:'#925019',base:'#e7d9c7',side:'left',wide:[525,2050,31],tall:[0,1771,208],metrics:['CPU TEMP','GPU TEMP']},
 {scene:'dog',group:'dogs',name:'꽃밭의 친구들',accent:'#ffdfab',base:'#354b2a',side:'right',wide:[133,1220,162],tall:[.5,1370,132],metrics:['CPU','GPU','RAM']},
 {scene:'fox',group:'wildlife',name:'숲속의 여우',accent:'#ffc68e',base:'#261f1a',side:'left',wide:[0,1270,198],tall:[.45,1050,23],metrics:['CPU','GPU']},
 {scene:'tiger',group:'wildlife',name:'검은 밤의 호랑이',accent:'#ffc472',base:'#000000',side:'right',wide:[0,1488,95],tall:[.64,1460,18],metrics:['FPS','GPU TEMP','GPU W']},
 {scene:'panda',group:'wildlife',name:'대나무 숲의 판다',accent:'#cff8da',base:'#252e29',side:'left',wide:[540,2010,62],tall:[0,1920,150],metrics:['RAM','DISK %']},
 {scene:'parrot',group:'wildlife',name:'열매와 앵무새',accent:'#91fff0',base:'#092024',side:'right',wide:[0,1438,167],tall:[.52,1510,91],metrics:['DOWN','UP']}
]

const animalCollections={cats:'고양이',dogs:'개',wildlife:'야생동물'}
// Each entry specifies the side, focal point, and visible fraction of the original in each orientation.
const animalPhotos=[
 ['cat1','풀밭의 샴 고양이','right',0.36,0.49,1,0.61,[0.38,0.96],[0.26,0.71]],
 ['cat2','저녁빛의 회색 고양이','left',0.46,0.55,0.88,0.91,[0.04,0.71],[0,0.08]],
 ['cat3','돌담 아래 고양이','right',0.42,0.64,0.78,0.82,[0.29,0.98],[0.02,0.46]],
 ['cat4','초록 그늘의 흰 고양이','left',0.48,0.61,0.78,0.83,[0.39,0.95],[0.06,0.54]],
 ['cat5','창가의 작은 줄무늬 고양이','right',0.43,0.6,0.68,0.86,[0.12,0.875],[0.02,0.55]],
 ['cat6','호박과 검은 고양이','right',0.58,0.5,1,0.65,[0.09,0.87],[0.01,0.43]],
 ['cat7','노을 바다의 고양이','left',0.5,0.56,0.61,0.96,[0.12,0.98],[0.01,0.15]],
 ['cat8','풀숲의 검은 고양이','left',0.52,0.49,0.76,0.93,[0.15,0.9],[0.02,0.7]],
 ['cat9','하품하는 고양이','right',0.42,0.43,0.79,0.9,[0.05,0.89],[0.1,0.71]],
 ['cat10','햇살 아래 누운 고양이','left',0.57,0.5,1,1,[0.17,1],[0.03,0.43]],
 ['canine1','잔디밭의 강아지','right',0.64,0.6,1,0.69,[0.08,0.93],[0.13,0.51]],
 ['canine2','숲의 갈색 개','left',0.37,0.5,1,0.72,[0.1,0.94],[0.04,0.85]],
 ['canine3','눈길을 달리는 개','right',0.63,0.54,0.96,0.67,[0.22,0.94],[0.01,0.6]],
 ['canine4','들판의 리트리버','left',0.46,0.54,0.94,0.9,[0.18,0.81],[0.04,0.33]],
 ['canine5','밤색 포메라니안','right',0.48,0.48,0.88,0.88,[0.12,0.92],[0.05,0.56]],
 ['canine6','꽃밭의 포메라니안','left',0.52,0.54,0.73,0.88,[0.01,0.9],[0.01,0.19]],
 ['canine7','보랏빛 들판의 웰시코기','right',0.51,0.5,1,0.77,[0.01,0.91],[0.01,0.23]],
 ['canine8','설원의 허스키','left',0.65,0.5,1,0.79,[0.01,0.952],[0.005,0.34]],
 ['canine9','눈밭의 검은 허스키','right',0.65,0.54,0.87,0.95,[0.08,0.92],[0.08,0.42]],
 ['canine10','가을 산책의 시바견','right',0.55,0.6,0.75,0.96,[0.07,0.93],[0.005,0.18]],
 ['wild1','초원의 기린','right',0.54,0.56,0.87,0.87,[0.15,0.86],[0.02,0.25]],
 ['wild2','황혼의 사자','left',0.47,0.58,0.79,0.91,[0.2,0.95],[0.06,0.56]],
 ['wild3','나뭇가지 위 올빼미','right',0.51,0.51,0.95,0.94,[0.07,0.69],[0.04,0.51]],
 ['wild4','나무 위 레서판다','right',0.61,0.5,1,0.76,[0.34,0.92],[0.07,0.52]],
 ['wild5','안개 숲의 사슴','right',0.55,0.5,1,0.84,[0.12,0.73],[0.1,0.66]],
 ['wild6','가을빛 다람쥐','left',0.49,0.5,1,0.81,[0.05,0.63],[0.04,0.49]],
 ['wild7','얼음 위 펭귄','right',0.55,0.5,1,0.64,[0.07,0.93],[0.01,0.29]],
 ['wild8','풀숲의 치타','right',0.54,0.5,1,1,[0.16,0.89],[0.04,0.65]],
 ['wild9','물가의 물총새','left',0.58,0.5,1,0.61,[0.09,0.91],[0.05,0.49]],
 ['wild10','먼지 속 코끼리','right',0.52,0.5,1,0.95,[0.13,0.95],[0.02,0.52]]
].map(([scene,name,side,x,y,height,width,land,sky],i)=>({
 scene,name,side,group:Object.keys(animalCollections)[Math.floor(i/10)],
 land,sky,focus:{x,y,height,width},accent:['#ffdaa8','#a9e7ff','#ccf4cd','#ffcedf','#f5e7bb'][i%5],
 base:'#101820',metrics:[['CPU TEMP','GPU TEMP'],['CPU','GPU'],['RAM','DISK %'],['FPS','GPU W'],['DOWN','UP']][i%5]
}))

function animalTheme(photo){
 const {scene,name,accent,base,metrics}=photo
 const labels={'RAM GB':'MEMORY','CPU TEMP':'CPU TEMP','GPU TEMP':'GPU TEMP','GPU W':'GPU POWER',FPS:'FRAME RATE','DISK %':'DISK',DOWN:'DOWNLOAD',UP:'UPLOAD'}
 function layout(tall){
  const w=tall?462:1920,h=tall?1920:462
  const widgets=[]
  function add(key,x,y,size,width,color=ink,text='',style='number'){
   if(scene==='kitty'&&color===ink)color='#372c24'
   widgets.push({...W(key,x*100/w,y*100/h,size,color,text,width*100/w),style})
  }
  function clock(x,y,size,width){
   add('CLOCK',x,y,size,width,ink,'','light')
   add('DATE',x+3,y+size*1.26+6,tall?26:30,width-3,accent,'','light')
  }
  function stat(key,x,y,width,size){
   add('TEXT',x,y,22,width,accent,labels[key]||key,'label')
   add(key,x,y+34,size,width)
  }
  function graph(key,x,y,width){
   add('TEXT',x,y,22,width,accent,key,'label')
   add('GRAPH '+key,x,y+36,86,width,accent)
  }
  function dial(key,x,y,size){
   add(key,x,y,size,size,accent,labels[key]||key,'dial')
  }
  if(photo.focus){
   if(tall){
    clock(31,72,91,400)
    metrics.forEach((key,i)=>stat(key,32,310+i*155,397,58))
   }else{
    const start=photo.side==='left'?860:60
    clock(start,94,130,570)
    metrics.forEach((key,i)=>stat(key,start+624,66+i*176,325,57))
   }
  }else if(tall){
   const top=72
   clock(31,top,scene==='kitty'?72:91,scene==='kitty'?276:400)
   const y=top+252
   if(scene==='dog'){
    metrics.forEach((key,i)=>dial(key,30+i%2*206,y+Math.floor(i/2)*216,192))
    stat('RAM GB',239,y+245,190,42)
   }else if(scene==='fox'){
    metrics.forEach((key,i)=>graph(key,32,y+175*i,398))
   }else if(scene==='panda'){
    metrics.forEach((key,i)=>dial(key,30+i*207,y,194))
    stat('RAM GB',32,y+240,400,56)
   }else if(scene==='tiger'){
    stat('FPS',32,y,400,124)
    add('APP',32,y+200,28,400,accent)
    stat('GPU TEMP',32,y+300,188,44)
    stat('GPU W',235,y+300,193,44)
   }else{
    metrics.forEach((key,i)=>stat(key,32,y+168*i,398,60))
   }
  }else if(scene==='tiger'){
   clock(56,65,126,580)
   stat('FPS',60,290,230,66)
   stat('GPU TEMP',358,290,215,54)
   stat('GPU W',632,290,260,54)
  }else if(scene==='dog'){
   clock(62,96,135,646)
   metrics.forEach((key,i)=>stat(key,760,34+i*136,255,53))
  }else if(scene==='parrot'){
   clock(63,90,138,641)
   metrics.forEach((key,i)=>stat(key,724,71+i*175,350,55))
  }else if(scene==='fox'){
   clock(785,95,124,565)
   metrics.forEach((key,i)=>graph(key,1400,73+i*170,450))
  }else if(scene==='panda'){
   clock(786,110,123,560)
   metrics.forEach((key,i)=>dial(key,1358+i*252,111,226))
  }else{
   clock(808,80,147,673)
   metrics.forEach((key,i)=>stat(key,1555,74+i*172,300,64))
  }
  return widgets
 }
 return {...preset(name,base,'#09111b',layout(false),layout(true)),scene,id:'',skip:false,duration:0}
}
// Use the matching portion of the landscape. The vertical extension ends
// above the horizon, while the horizontal view includes the ground or sill.
function extendAnimal(fill,extension,photo,tall){
 const {width,height}=fill.canvas
 const left=photo.side==='left'
 const [top,bottom]=tall?photo.sky:photo.land
 const sh=extension.height*(bottom-top)
 const sw=tall?sh*width/height:extension.width
 const sx=tall?(extension.width-sw)*photo.focus.x:0
 fill.drawImage(extension,sx,extension.height*top,sw,sh,0,0,width,height)
 const shade=fill.createLinearGradient(0,0,tall?0:width,tall?height:0)
 for(const [p,a] of [[0,0],[.14,.22],[.38,.56],[1,.72]]){
  shade.addColorStop(tall||!left?1-p:p,'rgba(6,14,23,'+a+')')
 }
 fill.fillStyle=shade
 fill.fillRect(0,0,width,height)
}

// Soften the edge of the new landscape with the local colour of the photo.
// Keep the effect on the extension side and never paint over the subject.
function softenEdge(fill,original,tall,left,x,y,scale,overlap){
 const {width,height}=fill.canvas
 const length=tall?height:width
 const size=Math.min(220,length*.25)
 const patch=document.createElement('canvas')
 patch.width=tall?width:Math.ceil(size)
 patch.height=tall?Math.ceil(size):height
 const ctx=patch.getContext('2d')
 const strip=tall?original.height*.04:original.width*.04
 const sx=tall?-x/scale:left?original.width-strip:0
 const sy=tall?0:-y/scale
 const sw=tall?width/scale:strip
 const sh=tall?strip:height/scale
 ctx.filter='blur(19px)'
 ctx.drawImage(original,sx,sy,sw,sh,-64,-64,patch.width+128,patch.height+128)
 ctx.filter='none'
 const mask=ctx.createLinearGradient(0,0,tall?0:patch.width,tall?patch.height:0)
 for(const [pos,alpha] of [[0,.72],[.32,.54],[.72,.16],[1,0]]){
  mask.addColorStop(tall||!left?1-pos:pos,'rgba(0,0,0,'+alpha+')')
 }
 ctx.globalCompositeOperation='destination-in'
 ctx.fillStyle=mask
 ctx.fillRect(0,0,patch.width,patch.height)
 fill.drawImage(patch,left&&!tall?overlap*.25:width-patch.width-(tall?0:overlap*.25),tall?height-patch.height:0)
}

// Blend the entire original frame into the extension only along its outer margin.
const animalFrames=new Map(),animalPreviews=new Map()
function animalBackground(g,photo,tall,plain){
 const {scene,side,base,accent}=photo
 const key=scene+(tall?'-tall':'-wide')
 const preview=g.canvas.width<1920&&!tall
 const frameKey=plain?key+'-plain':key
 if(preview&&animalPreviews.has(frameKey)){
  g.drawImage(animalPreviews.get(frameKey),0,0,1920,462)
  return
 }
 let frame=animalFrames.get(frameKey)
 if(!frame){
  const original=picture('scenery/'+scene+'.jpg')
  const extension=scene==='tiger'?null:picture('scenery/'+(photo.focus?scene+'-sky':key)+'.jpg')
  if(!original||(!extension&&scene!=='tiger'))return
  const w=tall?462:1920,h=tall?1920:462
  frame=document.createElement('canvas')
  frame.width=w;frame.height=h
  const ctx=frame.getContext('2d')
  const left=side==='left'
  const {focus}=photo
  const span=focus?original.width*focus.width:photo.tall[1]
  const height=focus?original.height*focus.height:photo.wide[1]
  const scale=tall?w/span:h/height
  const pw=original.width*scale,ph=original.height*scale
  const position=focus?clamp(focus.x*pw-w/2,0,pw-w):-(w-pw)*photo.tall[0]
  const top=focus?clamp(focus.y*ph-h/2,0,ph-h):photo.wide[0]*scale
  const x=tall?-position:left?0:w-pw
  const y=tall?h-ph:-top
  const fade=focus?Math.min(ph*.17,170):photo.tall[2]
  const overlap=focus?Math.min(pw*.16,135):photo.wide[2]
  const edge=tall?y+fade:left?pw-overlap:x+overlap
  ctx.fillStyle=base
  ctx.fillRect(0,0,w,h)
  ctx.drawImage(original,x,y,pw,ph)
  // Keep the natural black of the tiger photograph through the same fade.
  {
   const area=document.createElement('canvas')
   area.width=tall?w:Math.ceil(left?w-edge:edge)
   area.height=tall?Math.ceil(edge):h
   const fill=area.getContext('2d')
   if(focus){
    extendAnimal(fill,extension,photo,tall)
    softenEdge(fill,original,tall,left,x,y,scale,overlap)
   }else if(!extension){
    fill.fillStyle=base
    fill.fillRect(0,0,area.width,area.height)
   }else if(scene==='kitty'&&!tall){
    // Match the sill at the edge of the original frame.
    fill.drawImage(extension,0,0,extension.width,596,0,0,area.width,area.height)
   }else if(scene==='dog'&&tall){
    fill.drawImage(extension,0,0,extension.width,extension.height*.67,0,0,area.width,area.height)
   }else fill.drawImage(extension,0,0,area.width,area.height)
   fadeExtension(fill,tall,left,tall?fade:overlap)
   ctx.drawImage(area,left&&!tall?w-area.width:0,0)
  }
  if(!plain&&!focus&&scene!=='kitty'&&scene!=='tiger'){
   const shade=ctx.createLinearGradient(0,0,tall?0:w,tall?h:0)
   const opacity={dog:.55,fox:.57,panda:.63,parrot:.24}[scene]
   const stops=scene==='dog'&&tall?[[0,0],[.26,0],[.34,.47],[.5,.65],[.76,1],[1,1]]:[[0,0],[.33,0],[.5,.65],[.76,1],[1,1]]
   for(const [p,a] of stops){
    const pos=tall||!left?1-p:p
    shade.addColorStop(pos,'rgba(6,16,22,'+a*opacity+')')
   }
   ctx.fillStyle=shade
   ctx.fillRect(0,0,w,h)
  }
  ctx.fillStyle=accent
  if(!plain)ctx.fillRect(tall?34:left?(focus?866:795):65,tall?43:44,86,4)
  if(animalFrames.size>=12)animalFrames.delete(animalFrames.keys().next().value)
  animalFrames.set(frameKey,frame)
 }
 if(preview){
  const thumb=document.createElement('canvas')
  thumb.width=g.canvas.width;thumb.height=g.canvas.height
  thumb.getContext('2d').drawImage(frame,0,0,thumb.width,thumb.height)
  animalPreviews.set(frameKey,thumb)
 }
 g.drawImage(frame,0,0)
}
// Full-frame photographs are composed separately for the two panel orientations.
const moodSeries=[
 {scene:'rain',name:'비 오는 창가',side:'right',accent:'#90d9ff',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'cafe',name:'커피 한 잔의 오후',side:'left',accent:'#ffdfa4',metrics:['RAM','CPU']},
 {scene:'film',name:'필름 속 여름',side:'right',accent:'#ffe7af',metrics:['FPS','GPU']},
 {scene:'flower',name:'흰 꽃과 아침 햇살',side:'left',accent:'#f7d6bb',metrics:['CPU','RAM']},
 {scene:'vinyl',name:'새벽의 LP',side:'right',accent:'#f5b5b3',music:true},
 {scene:'lantern',name:'불빛이 남은 밤',side:'left',accent:'#ffd394',metrics:['CPU TEMP','RAM GB']},
 {scene:'evening',name:'노을빛 전차',side:'right',accent:'#ffb99b',metrics:['FPS','GPU TEMP']},
 {scene:'pages',name:'책장을 넘기는 밤',side:'left',accent:'#e9d0ff',metrics:['RAM GB','GPU']}
].map(photo=>({...photo,group:'mood'}))

const seasonNames={spring:'봄',summer:'여름',autumn:'가을',winter:'겨울'}
const seasonSeries=[
 {scene:'sakura',name:'벚꽃이 내리는 길',group:'spring',side:'right',accent:'#ffcfdf',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'bicycle',name:'봄날의 자전거',group:'spring',side:'left',accent:'#ffe4af',metrics:['CPU','RAM']},
 {scene:'magnolia',name:'목련이 피는 밤',group:'spring',side:'right',accent:'#fbe2db',metrics:['GPU TEMP','RAM GB']},
 {scene:'chime',name:'바람이 머무는 여름',group:'summer',side:'left',accent:'#a9ecf5',metrics:['GPU','CPU']},
 {scene:'fireworks',name:'한여름 밤의 불꽃',group:'summer',side:'right',accent:'#ffd4b0',metrics:['FPS','GPU TEMP']},
 {scene:'lemon',name:'한낮의 레모네이드',group:'summer',side:'left',accent:'#ffeb96',metrics:['CPU TEMP','RAM']},
 {scene:'maple',name:'단풍잎 한 장',group:'autumn',side:'right',accent:'#ffba89',metrics:['CPU','GPU']},
 {scene:'ginkgo',name:'은행나무 아래',group:'autumn',side:'left',accent:'#ffdf92',metrics:['RAM GB','GPU TEMP']},
 {scene:'persimmon',name:'감나무의 저녁',group:'autumn',side:'right',accent:'#ffbd80',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'snowlane',name:'첫눈이 내리는 골목',group:'winter',side:'left',accent:'#bde4ff',metrics:['CPU TEMP','RAM GB']},
 {scene:'frost',name:'서리 낀 창문',group:'winter',side:'right',accent:'#cbefff',metrics:['GPU TEMP','CPU']},
 {scene:'winterlight',name:'겨울의 작은 불빛',group:'winter',side:'left',accent:'#ffcfaa',metrics:['FPS','RAM']}
]

const occasionNames={christmas:'크리스마스',halloween:'할로윈',newyear:'새해',valentine:'밸런타인데이',chuseok:'추석'}
const occasionSeries=[
 {scene:'evergreen',name:'트리 아래의 불빛',group:'christmas',side:'right',accent:'#ffdda7',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'ribbon',name:'선물에 묶은 리본',group:'christmas',side:'left',accent:'#ffc4bf',metrics:['RAM','CPU']},
 {scene:'snowmarket',name:'크리스마스 이브의 거리',group:'christmas',side:'right',accent:'#bfe6ff',metrics:['FPS','GPU']},
 {scene:'pumpkin',name:'호박등이 켜지는 밤',group:'halloween',side:'left',accent:'#ffbd78',metrics:['CPU TEMP','RAM GB']},
 {scene:'manor',name:'보름달 아래 저택',group:'halloween',side:'right',accent:'#d5baff',metrics:['GPU TEMP','CPU']},
 {scene:'spellbook',name:'마녀의 책상',group:'halloween',side:'left',accent:'#e4c4ff',metrics:['GPU','RAM']},
 {scene:'dawnlight',name:'새해 첫 해돋이',group:'newyear',side:'right',accent:'#ffcc99',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'newyear',name:'새해의 복주머니',group:'newyear',side:'left',accent:'#ffe1aa',metrics:['RAM GB','GPU']},
 {scene:'midnight',name:'자정의 시계',group:'newyear',side:'right',accent:'#ffdda5',metrics:['FPS','CPU']},
 {scene:'roses',name:'장미 한 송이',group:'valentine',side:'left',accent:'#ffcad6',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'chocolate',name:'달콤한 초콜릿',group:'valentine',side:'right',accent:'#ffd1b7',metrics:['GPU','RAM']},
 {scene:'letter',name:'봉인한 편지',group:'valentine',side:'left',accent:'#fecbd5',metrics:['RAM GB','CPU TEMP']},
 {scene:'harvestmoon',name:'한가위 보름달',group:'chuseok',side:'right',accent:'#ffe4b2',metrics:['GPU TEMP','CPU TEMP']},
 {scene:'songpyeon',name:'달빛 아래 송편',group:'chuseok',side:'left',accent:'#ffe1bc',metrics:['CPU','RAM']},
 {scene:'reeds',name:'갈대밭의 달맞이',group:'chuseok',side:'right',accent:'#ffcfa4',metrics:['GPU TEMP','RAM GB']}
]

function moodTextX(scene,side){
 if(scene==='pages')return 1010
 if(scene==='ginkgo'||scene==='spellbook')return 950
 return side==='left'?850:72
}
function moodTheme({scene,name,side,accent,metrics,music}){
 function arrange(tall){
  const w=tall?462:1920,h=tall?1920:462
  const x=tall?32:moodTextX(scene,side)
  const widgets=[]
  function add(key,x,y,size,width,color=ink,text='',style='light'){
   widgets.push({...W(key,x*100/w,y*100/h,size,color,text,width*100/w),style,bold:false})
  }
  const top=tall?96:70
  const size=tall?90:148
  add('CLOCK',x,top,size,tall?400:720)
  add('DATE',x+3,top+size*1.26+8,tall?27:33,tall?397:690,accent)
  if(music){
   add('TRACK',x,tall?374:326,tall?43:48,tall?400:900)
   add('ARTIST',x,tall?451:391,tall?26:27,tall?400:900,accent)
   add('AUDIO',x,tall?535:445,tall?72:9,tall?395:900,accent)
  }else{
   const labels={'RAM GB':'MEMORY','GPU TEMP':'GPU TEMP','CPU TEMP':'CPU TEMP',FPS:'FRAME RATE'}
   metrics.forEach((key,i)=>{
    const left=x+i*(tall?209:340)
    const y=tall?374:338
    const width=tall?186:286
    add('TEXT',left,y,21,width,accent,labels[key]||key,'label')
    add(key,left,y+31,tall?43:54,width,ink,'','number')
   })
  }
  return widgets
 }
 return {...preset(name,'#101820','#070b10',arrange(false),arrange(true)),scene}
}

// Fit the complete subject and blend the quiet ends of the photograph into the extra space.
function fittedMood(photoInfo,image,tall,w,h){
 const {scene,side}=photoInfo
 const key=scene+(tall?'-tall':'-wide')
 if(landscapeFrames.has(key))return landscapeFrames.get(key)
 const frame=document.createElement('canvas')
 frame.width=w;frame.height=h
 const ctx=frame.getContext('2d')
 const scale=Math.min(w/image.width,h/image.height)
 const width=image.width*scale,height=image.height*scale
 const x=tall?0:side==='left'?72:w-width-72,y=tall?Math.round((h-height)*.48):0
 const margin=90
 if(tall){
  ctx.drawImage(image,0,0,image.width,image.height*.18,0,0,w,y+margin)
  const bottom=scene==='pumpkin'?.94:.86
  ctx.drawImage(image,0,image.height*bottom,image.width,image.height*(1-bottom),0,y+height-margin,w,h-y-height+margin)
 }else{
  ctx.drawImage(image,0,0,image.width*(side==='left'?.08:.25),image.height,0,0,x+margin,h)
  const right=side==='left'?.75:.96
  ctx.drawImage(image,image.width*right,0,image.width*(1-right),image.height,x+width-margin,0,w-x-width+margin,h)
 }
 const photo=document.createElement('canvas')
 photo.width=width;photo.height=height
 const layer=photo.getContext('2d')
 layer.drawImage(image,0,0,width,height)
 const fade=layer.createLinearGradient(0,0,tall?0:width,tall?height:0)
 const edge=margin/(tall?height:width)
 fade.addColorStop(0,'#0000')
 fade.addColorStop(edge,'#000')
 fade.addColorStop(1-edge,'#000')
 fade.addColorStop(1,'#0000')
 layer.globalCompositeOperation='destination-in'
 layer.fillStyle=fade
 layer.fillRect(0,0,width,height)
 ctx.drawImage(photo,x,y)
 if(landscapeFrames.size>=5)landscapeFrames.delete(landscapeFrames.keys().next().value)
 landscapeFrames.set(key,frame)
 return frame
}

const cuteSeries=[
 {scene:'buttertoast',name:'버터 토스트',accent:'#ffe5ac',base:'#dc975e',metrics:['CPU','RAM']},
 {scene:'berrycake',name:'딸기 생크림',accent:'#ffd9e4',base:'#e89aa6',metrics:['GPU TEMP','RAM GB']},
 {scene:'woolmoon',name:'잘 자요 달님',accent:'#ffe197',base:'#8d8cc1',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'feltcottage',name:'숲속 버섯집',accent:'#c2fff2',base:'#94cbc3',metrics:['GPU','RAM']}
].map((item,tile)=>({...item,tile,group:'cute',side:'right'}))

// Feather the empty margins of each felt vignette into its matching backdrop.
const cuteTiles=new Map()
function cuteBackground(g,photo,tall,plain){
 const w=tall?462:1920,h=tall?1920:462
 const shade=g.createLinearGradient(0,0,tall?0:w,tall?h:0)
 shade.addColorStop(0,plain?'#31254080':'#1c1732bd')
 shade.addColorStop(.55,plain?'#30163238':'#25163599')
 shade.addColorStop(.77,'#30163200')
 g.fillStyle=photo.base;g.fillRect(0,0,w,h)
 g.fillStyle=shade;g.fillRect(0,0,w,h)
 const key=photo.tile*2+Number(tall)
 if(!cuteTiles.has(key)){
  const image=picture('cute.png')
  if(!image)return
  const tile=document.createElement('canvas')
  tile.width=tile.height=462
  const ctx=tile.getContext('2d'),s=image.naturalWidth/2
  ctx.drawImage(image,(photo.tile%2)*s+3,Math.floor(photo.tile/2)*s+3,s-6,s-6,0,0,462,462)
  const mask=ctx.createLinearGradient(0,0,tall?0:462,tall?462:0)
  for(const p of [0,.1,.9,1])mask.addColorStop(p,p===0||p===1?'transparent':'black')
  ctx.globalCompositeOperation='destination-in'
  ctx.fillStyle=mask;ctx.fillRect(0,0,462,462)
  cuteTiles.set(key,tile)
 }
 g.drawImage(cuteTiles.get(key),tall?0:1360,tall?1390:0)
 g.save()
 g.fillStyle='#fff6dcaa'
 for(const [a,b,r] of [[1270,86,14],[1330,330,7],[1840,76,8],[1860,357,13],[1305,151,4],[1810,390,4]]){
  g.beginPath()
  const x=tall?b:a,y=tall?a:b
  g.moveTo(x,y-r)
  for(const [u,v] of [[r,0],[0,r],[-r,0],[0,-r]])g.quadraticCurveTo(x,y,x+u,y+v)
  g.fill()
 }
 g.restore()
}
function moodBackground(g,photo,tall,plain){
 if(photo.group==='cute')return cuteBackground(g,photo,tall,plain)
 const w=tall?462:1920,h=tall?1920:462
 const image=picture('scenery/'+photo.scene+(tall?'-tall':'-wide')+'.jpg')
 if(!image)return
 const scale=Math.max(w/image.width,h/image.height)
 const width=image.width*scale,height=image.height*scale
 const crop={
  flower:.18,film:.32,lantern:.57,pages:.64,vinyl:.6,
  bicycle:.56,magnolia:.29,lemon:.59,maple:.55,persimmon:.58,ginkgo:.64,snowlane:.42,winterlight:.54,frost:.35,
  evergreen:.82,ribbon:.42,snowmarket:.51,pumpkin:.54,manor:.22,spellbook:.56,dawnlight:.59,roses:.48,chocolate:.51,
  harvestmoon:.68,songpyeon:.56,reeds:.29
 }
 const fit=tall?['bicycle','magnolia','maple','persimmon','ribbon','pumpkin','spellbook','newyear','midnight','letter','songpyeon'].includes(photo.scene):['chime','newyear','midnight','letter'].includes(photo.scene)
 if(fit)g.drawImage(fittedMood(photo,image,tall,w,h),0,0)
 else g.drawImage(image,(w-width)*.5,(h-height)*(tall?.5:crop[photo.scene]??.5),width,height)
 if(plain)return
 const shade=g.createLinearGradient(0,0,tall?0:w,tall?h:0)
 const stops=tall?[[0,.52],[.34,.46],[.52,.06],[.8,0],[1,.14]]:
  [[0,.65],[.35,.52],[.52,.28],[.66,0],[1,0]]
 for(const [p,a] of stops){
  shade.addColorStop(!tall&&photo.side==='left'?1-p:p,'rgba(6,12,22,'+a+')')
 }
 g.fillStyle=shade
 g.fillRect(0,0,w,h)
 g.fillStyle=photo.accent
 g.fillRect(tall?35:moodTextX(photo.scene,photo.side)+4,tall?67:46,72,3)
}

const moodPhotos=[...moodSeries,...seasonSeries,...occasionSeries,...cuteSeries]
const moodScenes=new Set(moodPhotos.map(item=>item.scene))
const photos=Object.fromEntries([...photoSeries,...animalSeries,...animalPhotos,...moodPhotos].map(item=>[item.scene,item]))
const themeFamilies={
 ridge:'설산·산악',metro:'도시',stars:'별·오로라',sea:'바다',
 ...animalCollections,mood:'감성',...seasonNames,...occasionNames,cute:'귀여움',other:'기본·내 테마'
}
const themeGroup=t=>photos[t.scene]?.group||t.scene||'other'
function photoTheme({scene,name,accent,layout,group}){
 function arrange(tall){
  const w=tall?462:1920,h=tall?1920:462
  const widgets=[]
  function add(key,x,y,size,width,color=ink,text='',style='number'){
   widgets.push({...W(key,x*100/w,y*100/h,size,color,text,width*100/w),style})
  }
  function clock(x,y,size,width){
   add('CLOCK',x,y,size,width,ink,'','light')
   add('DATE',x+3,y+size*1.26+5,tall?26:30,width-3,accent,'','light')
  }
  function number(key,label,x,y,width,size){
   add('TEXT',x,y,22,width,accent,label,'label')
   add(key,x,y+35,size,width)
  }
  if(layout==='clock'){
   const [key,label]=({ridge:['CPU TEMP','CPU TEMP'],metro:['FPS','FRAME RATE'],stars:['GPU TEMP','GPU TEMP'],sea:['RAM GB','MEMORY']})[group]
   if(tall){
    clock(30,100,92,405)
    number(key,label,34,1580,395,72)
   }else{
    clock(68,78,175,830)
    number(key,label,1540,151,318,72)
   }
  }else if(layout==='dials'){
   const meters=({
    ridge:[['CPU','CPU'],['GPU','GPU'],['RAM','RAM']],
    metro:[['GPU','GPU'],['VRAM %','VRAM'],['DISK %','DISK']],
    stars:[['CPU FAN','CPU FAN'],['GPU FAN1','GPU FAN 1'],['GPU FAN2','GPU FAN 2']],
    sea:[['RAM','RAM'],['DISK %','DISK'],['CPU','CPU']]
   })[group]
   if(tall)clock(30,65,92,405)
   else clock(58,118,132,621)
   meters.forEach(([key,title],i)=>{
    const size=tall?300:292
    const x=tall?81:800+i*365,y=tall?785+i*365:85
    add(key,x,y,size,size,accent,title,'dial')
   })
  }else{
   const readings=({
    ridge:[['CPU TEMP','CPU TEMP'],['GPU TEMP','GPU TEMP'],['CPU CLK','CPU CLOCK'],['GPU CLK','GPU CLOCK'],['RAM GB','MEMORY'],['VRAM %','VRAM']],
    metro:[['FPS','FRAME RATE'],['GPU TEMP','GPU TEMP'],['GPU CLK','GPU CLOCK'],['CPU W','CPU POWER'],['GPU W','GPU POWER'],['VRAM','VRAM']],
    stars:[['CPU TEMP','CPU TEMP'],['GPU TEMP','GPU TEMP'],['CPU W','CPU POWER'],['GPU W','GPU POWER'],['CPU FAN','CPU FAN'],['SYS 1','SYSTEM FAN']],
    sea:[['DOWN','DOWNLOAD'],['UP','UPLOAD'],['RAM GB','MEMORY'],['DISK %','DISK'],['GPU TEMP','GPU TEMP'],['CPU TEMP','CPU TEMP']]
   })[group]
   if(tall){
    clock(30,65,92,405)
    readings.forEach(([key,title],i)=>number(key,title,30+i%2*210,1130+Math.floor(i/2)*172,195,43))
    add('GRAPH CPU',30,847,93,400,accent)
    add('GRAPH GPU',30,978,93,400,accent)
    add('TEXT',30,810,22,205,accent,'CPU','label')
    add('TEXT',30,941,22,205,accent,'GPU','label')
   }else{
    clock(60,53,118,555)
    readings.forEach(([key,title],i)=>number(key,title,1020+i%3*295,63+Math.floor(i/3)*183,265,52))
    add('GRAPH CPU',60,314,82,260,accent)
    add('GRAPH GPU',355,314,82,260,accent)
    add('TEXT',60,275,22,205,accent,'CPU','label')
    add('TEXT',355,275,22,205,accent,'GPU','label')
   }
  }
  return widgets
 }
 return {...preset(name,'#071326','#101f30',arrange(false),arrange(true)),scene}
}
function drawDial(g,v,x,y,size){
 const radius=size*.42,cx=x+size/2,cy=y+size/2
 const start=Math.PI*.75,sweep=Math.PI*1.5
 const maximum=fanKeys.includes(v.key)?3000:100
 const ratio=clamp(parseFloat(values[v.key]),0,maximum)/maximum
 g.save()
 g.lineWidth=size*.035
 g.lineCap='round'
 for(const [color,end] of [['#ffffff32',1],[v.color,ratio]]){
  if(end===0)continue
  g.beginPath();g.strokeStyle=color;g.arc(cx,cy,radius,start,start+sweep*end);g.stroke()
 }
 g.textAlign='center'
 g.font='600 '+size*.08+'px Segoe UI'
 g.fillStyle=v.color
 g.fillText(v.text,cx,cy-size*.13,size*.7)
 g.fillStyle=ink
 g.font='600 '+size*.175+'px Segoe UI'
 g.fillText(valueFor(v.key),cx,cy+size*.08,size*.7)
 g.restore()
}
function photoBackground(g,photo,vertical){
 const w=vertical?462:1920,h=vertical?1920:462
 landscape(g,photo.scene,vertical)
 const shade=g.createLinearGradient(0,0,vertical?0:w,vertical?h:0)
 const stops=vertical?[[0,.68],[.13,.54],[.23,.03],[.35,.08],[.44,.60],[.58,.81],[1,.88]]:
  photo.layout==='clock'?[[0,.78],[.28,.58],[.52,.02],[.7,.18],[.85,.76],[1,.85]]:
  photo.layout==='dials'?[[0,.86],[.28,.52],[.45,.54],[1,.83]]:
  [[0,.89],[.26,.74],[.43,.04],[.55,.68],[1,.92]]
 for(const [pos,alpha] of stops)shade.addColorStop(pos,'rgba(3,12,25,'+alpha+')')
 g.fillStyle=shade
 g.fillRect(0,0,w,h)
 if(photo.scene==='neon'&&!vertical){
  const contrast=g.createLinearGradient(0,0,w,0)
  contrast.addColorStop(0,'#06101c77')
  contrast.addColorStop(.4,'#06101c88')
  contrast.addColorStop(.58,'#06101c00')
  contrast.addColorStop(.76,'#06101c66')
  contrast.addColorStop(.84,'#06101cdd')
  contrast.addColorStop(1,'#06101c88')
  g.fillStyle=contrast
  g.fillRect(0,0,w,h)
 }
 g.fillStyle=photo.accent
 if(photo.layout==='clock'){
  g.fillRect(vertical?34:72,vertical?78:57,88,4)
 }else if(photo.layout==='detail'){
  g.fillStyle=photo.accent+'50'
  if(vertical)g.fillRect(30,760,400,2)
  else g.fillRect(978,52,2,358)
 }
}
