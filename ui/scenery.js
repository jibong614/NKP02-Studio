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
 {scene:'tiger',habitat:'wild5-sky',group:'wildlife',name:'검은 밤의 호랑이',accent:'#ffc472',base:'#000000',side:'right',wide:[0,1488,95],tall:[.64,1460,18],metrics:['FPS','GPU TEMP','GPU W']},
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
 ['wild10','먼지 속 코끼리','right',0.52,0.5,1,0.95,[0.46,1],[0.02,0.52]]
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
// Continue the colour of each row (column in portrait) into the landscape.
// Measure only the outer margin. Preserve the detail in the extension and
// gradually relax the correction as we get further away from the photograph.
function matchHabitat(ctx,fill,tall,left,overlap,scene){
 const {width:w,height:h}=fill.canvas
 const length=tall?h:w
 const depth=Math.min(length,tall?445:410)
 const ox=tall||left?0:w-depth,oy=tall?h-depth:0
 const image=fill.getImageData(ox,oy,tall?w:depth,tall?depth:h)
 const dst=image.data
 const n=Math.floor(overlap)
 const src=ctx.getImageData(tall?0:left?ctx.canvas.width-w:w-n,tall?h-n:0,tall?w:n,tall?n:h).data
 const count=tall?w:h
 // Sample the local backdrop along the fade too, so a changing skyline
 // does not carry a single colour offset across the whole transition.
 const blur=document.createElement('canvas')
 blur.width=tall?36:14;blur.height=tall?14:36
 const bg=blur.getContext('2d')
 bg.imageSmoothingQuality='high'
 bg.drawImage(fill.canvas,ox,oy,image.width,image.height,0,0,blur.width,blur.height)
 const surface=document.createElement('canvas')
 surface.width=image.width;surface.height=image.height
 const sample=surface.getContext('2d')
 sample.drawImage(blur,0,0,image.width,image.height)
 const grid=sample.getImageData(0,0,image.width,image.height).data
 const border=new Float32Array(count*3)
 const index=(i,j,d)=>4*(tall?(d-1-j)*w+i:i*d+(left?j:d-1-j))
 const lo=Math.floor(.52*n),hi=Math.floor(.94*n)
 for(let i=0;i<count;i++){
  for(let j=lo;j<hi;j++){
   const a=index(i,j,n)
   for(let c=0;c<3;c++)border[3*i+c]+=src[a+c]/(hi-lo)
  }
 }
 const smooth=v=>v*v*(3-2*v)
 const gain=new Float32Array(depth)
 for(let j=0;j<depth;j++)gain[j]=1-smooth(clamp((j-.62*n)/(depth-.62*n),0,1))
 for(let i=0;i<count;i++){
  const near=[0,0,0],far=[0,0,0]
  for(let k=-70;k<=70;k++){
   const row=clamp(i+k,0,count-1)*3
   for(let c=0;c<3;c++){
    if(Math.abs(k)<13)near[c]+=border[row+c]*(13-Math.abs(k))/169
    far[c]+=border[row+c]*(71-Math.abs(k))/5041
   }
  }
  for(let j=0;j<depth;j++){
   const a=index(i,j,depth)
   const detail=tall||scene==='cat10' ? .4*(1-smooth(clamp((j-.35*n)/n,0,1))):gain[j]**5
   for(let c=0;c<3;c++){
    const local=grid[a+c]
    const correction=far[c]+(near[c]-far[c])*detail-local
    dst[a+c]+=clamp(correction,-118,118)*gain[j]*(scene==='cat6'&&!tall ? .52 : tall ? .77 : .91)
   }
  }
 }
 fill.putImageData(image,ox,oy)
}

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

// Align the distant shoreline and the near rocks separately in the two photographs.
function catCoast(ctx,original,extension,tall){
 const {width:w,height:h}=ctx.canvas
 if(tall){
  const scale=w/(original.width*.96)
  const y=h-original.height*scale
  ctx.drawImage(original,-w*.02/.96,y,w/.96,h-y)
  const fade=ctx.createLinearGradient(0,0,0,y+170)
  fade.addColorStop(0,'#302e32')
  fade.addColorStop(.6,'#a3765b')
  fade.addColorStop(.84,'#edc79d')
  fade.addColorStop(.89,'#f4e5d4')
  fade.addColorStop(1,'#f4e5d400')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,w,y+170)
  return
 }
 const crop=.61*original.height
 const top=.56*original.height-crop*.5
 const pw=original.width*h/crop
 const start=Math.round(pw*.7)
 ctx.drawImage(original,0,top,original.width,crop,0,0,pw,h)
 const canvas=document.createElement('canvas')
 canvas.width=w-start
 canvas.height=h
 const fill=canvas.getContext('2d')
 const sw=extension.width,sh=extension.height
 const shore=Math.round(h*.088),rocks=Math.round(h*.61)
 function band(from,to,dy,dh){
  fill.drawImage(extension,0,from*sh,sw,(to-from)*sh,0,dy,canvas.width,dh)
 }
 band(.13,.24,0,shore)
 band(.24,.58,shore,rocks-shore)
 band(.58,1,rocks,h-rocks)
 // Match the light in each row, keeping the fine texture on both sides of the seam.
 const overlap=Math.floor(pw-start)
 const photo=ctx.getImageData(start,0,overlap,h).data
 const image=fill.getImageData(0,0,canvas.width,h)
 const data=image.data
 const offsets=new Float32Array(h*3)
 for(let y=0;y<h;y++){
  for(let x=0;x<overlap;x+=3){
   const a=(y*overlap+x)*4,b=(y*canvas.width+x)*4
   for(let c=0;c<3;c++)offsets[y*3+c]+=(photo[a+c]-data[b+c])/Math.ceil(overlap/3)
  }
 }
 for(let y=0;y<h;y++){
  const correction=[0,0,0]
  const lo=Math.max(0,y-11),hi=Math.min(h-1,y+11)
  for(let row=lo;row<=hi;row++){
   for(let c=0;c<3;c++)correction[c]+=offsets[row*3+c]/(hi-lo+1)
  }
  for(let x=0;x<canvas.width;x++){
   const i=(y*canvas.width+x)*4
   const mix=Math.min(1,x/overlap)
   const weight=Math.max(0,1-x/(overlap*2.6))*Math.min(1,Math.max(.18,(rocks+12-y)/44))
   for(let c=0;c<3;c++)data[i+c]+=clamp(correction[c],-49,49)*weight
   data[i+3]=255*mix*mix*(3-2*mix)
  }
 }
 fill.putImageData(image,0,0)
 ctx.drawImage(canvas,start,0)
 const shade=ctx.createLinearGradient(0,0,w,0)
 shade.addColorStop(0,'#060e1700')
 shade.addColorStop(.24,'#060e1700')
 shade.addColorStop(.62,'#060e1766')
 shade.addColorStop(1,'#060e17b3')
 ctx.fillStyle=shade
 ctx.fillRect(0,0,w,h)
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
  const extension=picture('scenery/'+(photo.habitat||(photo.focus?scene+'-sky':key))+'.jpg')
  if(!original||!extension)return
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
  const fade=focus?Math.min(ph*.14,140):photo.tall[2]
  const overlap=focus?Math.min(pw*.18,145):photo.wide[2]
  const edge=tall?y+fade:left?pw-overlap:x+overlap
  ctx.fillStyle=base
  ctx.fillRect(0,0,w,h)
  if(scene==='cat7')catCoast(ctx,original,extension,tall)
  else{
   ctx.drawImage(original,x,y,pw,ph)
   // Keep the natural black of the tiger photograph through the same fade.
   const area=document.createElement('canvas')
   area.width=tall?w:Math.ceil(left?w-edge:edge)
   area.height=tall?Math.ceil(edge):h
   const fill=area.getContext('2d')
   if(focus){
    extendAnimal(fill,extension,photo,tall)
    matchHabitat(ctx,fill,tall,left,tall?fade:overlap,scene)
   }else if(scene==='tiger'){
    const aw=area.width,ah=area.height
    const scale=Math.max(aw/extension.width,ah/extension.height)
    const sw=aw/scale,sh=ah/scale
    fill.drawImage(extension,(extension.width-sw)*.28,(extension.height-sh)*.5,sw,sh,0,0,aw,ah)
    const night=fill.createLinearGradient(0,0,tall?0:aw,tall?ah:0)
    night.addColorStop(0,'#0004108c')
    night.addColorStop(.55,'#01050c55')
    night.addColorStop(1,'#000000')
    fill.fillStyle=night
    fill.fillRect(0,0,aw,ah)
   }else if(scene==='kitty'&&!tall){
    // Match the sill at the edge of the original frame.
    fill.drawImage(extension,0,0,extension.width,596,0,0,area.width,area.height)
   }else if(scene==='dog'&&tall){
    fill.drawImage(extension,0,0,extension.width,extension.height*.67,0,0,area.width,area.height)
   }else fill.drawImage(extension,0,0,area.width,area.height)
   if(!focus&&scene!=='tiger')matchHabitat(ctx,fill,tall,left,tall?fade:overlap,scene)
   fadeExtension(fill,tall,left,tall?fade:overlap)
   ctx.drawImage(area,left&&!tall?w-area.width:0,0)
  }
  if(scene==='wild6'&&!tall){
   // The squirrel sits on a sunlit rail. Continue its top and shadow in perspective.
   ctx.save()
   const rail=ctx.createLinearGradient(0,331,0,353)
   for(const [p,color] of [[0,'#fff2c800'],[.18,'#ffffed'],[.35,'#fffce2'],[.46,'#bda97f'],[.78,'#95815d'],[1,'#47392100']])rail.addColorStop(p,color)
   ctx.fillStyle=rail
   for(let i=549;i<w;i+=2){
    ctx.globalAlpha=Math.min(1,(i-549)/90)*Math.exp(-(i-549)/360)
    ctx.fillRect(i,331,2,22)
   }
   ctx.restore()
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
 {scene:'pages',name:'책장을 넘기는 밤',side:'left',accent:'#e9d0ff',metrics:['RAM GB','GPU']},
 {scene:'arcadenight',name:'아케이드 나이트',group:'arcade',side:'right',accent:'#48f0ff',metrics:['CPU TEMP','FPS']},
 {scene:'neogeosunset',name:'네오지오 석양 항구',group:'metro',side:'right',accent:'#ffb85c',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'snescyber',name:'사이버 하이웨이',group:'cyber',side:'right',accent:'#48f0ff',metrics:['FPS','GPU TEMP']},
 {scene:'snescastle',name:'달빛 고성',group:'fantasy',side:'right',accent:'#e0a8ff',metrics:['CPU TEMP','RAM GB']},
 {scene:'neogeodojo',name:'네오지오 도장 야경',group:'orient',side:'right',accent:'#ffd27d',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'snesairship',name:'하늘 비공정',group:'voyage',side:'right',accent:'#9ce8ff',metrics:['FPS','CPU TEMP']},
 {scene:'neogeohangar',name:'비밀 격납고',group:'engine',side:'right',accent:'#ffa45b',metrics:['GPU TEMP','CPU']},
 {scene:'sneslibrary',name:'마법 도서관',group:'quest',side:'right',accent:'#d8b8ff',metrics:['RAM GB','CPU TEMP']},
 {scene:'snesabyss',name:'심해 잠수정 기지',group:'sea',side:'right',accent:'#6bf2ff',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'neogeostation',name:'우주 정거장 도크',group:'orbit',side:'right',accent:'#86d9ff',metrics:['FPS','GPU TEMP']},
 {scene:'snessnowtrain',name:'설원 증기 열차',group:'ridge',side:'right',accent:'#a8e8ff',metrics:['CPU TEMP','RAM GB']},
 {scene:'neogeotemple',name:'고대 정글 유적',group:'garden',side:'right',accent:'#78f4b8',metrics:['GPU TEMP','FPS']}
].map(photo=>({...photo,group:photo.group||'mood'}))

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
const storybookSeries=[
 {scene:'cloudvillage',name:'별빛 구름 마을',accent:'#ffe2a5',metrics:['CPU','GPU']},
 {scene:'mushroomtrail',name:'버섯집 숲길',accent:'#cff4b3',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'caketown',name:'딸기 케이크 마을',accent:'#ffdfec',metrics:['RAM','GPU']}
].map((item,strip)=>({...item,strip,group:'cute',side:'right'}))

// Wide sheets use rows and tall sheets use columns.
function sheetImage(photo,tall){
 return (photo.sheet||'storybook')+'-'+(tall?'tall':'wide')+'.png'
}
function drawSheet(g,photo,tall,w,h){
 const sheet=picture(sheetImage(photo,tall))
 if(!sheet)return
 const stripSize=(tall?sheet.width:sheet.height)/(photo.sheet?6:storybookSeries.length)
 const start=Math.ceil(photo.strip*stripSize)+1
 const end=Math.floor((photo.strip+1)*stripSize)-1
 const sw=tall?end-start:sheet.width
 const sh=tall?sheet.height:end-start
 g.drawImage(sheet,tall?start:0,tall?0:start,sw,sh,0,0,w,h)
}
function moodBackground(g,photo,tall,plain){
 if(photo.tile!=null)return cuteBackground(g,photo,tall,plain)
 const w=tall?462:1920,h=tall?1920:462
 if(photo.strip!=null)drawSheet(g,photo,tall,w,h)
 else if(photo.group==='reef')drawReef(g,photo,tall,w,h)
 else drawMoodPhoto(g,photo,tall,w,h)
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

function drawReef(g,photo,tall,w,h){
 const image=picture('scenery/'+photo.scene+'.jpg')
 if(!image)return
 const scale=Math.max(w/image.width,h/image.height)
 const sw=w/scale,sh=h/scale
 const [x,y]=photo.focus
 const sx=clamp(x*image.width-sw*.5,0,image.width-sw)
 const sy=clamp(y*image.height-sh*.5,0,image.height-sh)
 if(!photo.shift||tall&&photo.scene!=='reef4'){
  g.drawImage(image,sx,sy,sw,sh,0,0,w,h)
  return
 }
 // Keep the animal clear of the readings. Blend the outer edge into nearby water.
 const key=photo.scene+(tall?'-tall':'-wide')
 if(!landscapeFrames.has(key)){
  const frame=document.createElement('canvas')
  frame.width=w
  frame.height=h
  const ctx=frame.getContext('2d')
  const offset=tall?h*.37:w*photo.shift
  if(tall){
   const span=sw*1.38
   ctx.drawImage(image,x*image.width-span/2,0,span,image.height,0,offset,w,h/1.38)
  }else ctx.drawImage(image,sx,sy,sw,sh,-offset,0,w,h)
  const feather=tall?ctx.createLinearGradient(0,offset,0,offset+340):
   ctx.createLinearGradient(w-offset,0,w-offset-380,0)
  feather.addColorStop(0,'transparent')
  feather.addColorStop(1,'black')
  ctx.globalCompositeOperation='destination-in'
  ctx.fillStyle=feather
  ctx.fillRect(0,0,w,h)
  ctx.globalCompositeOperation='destination-over'
  ctx.filter='blur(18px)'
  if(tall)ctx.drawImage(image,sx,0,sw,sh*.34,-60,-60,w+120,h+120)
  else ctx.drawImage(image,image.width*.73,sy,image.width*.27,sh,-60,-60,w+120,h+120)
  if(landscapeFrames.size>=5)landscapeFrames.delete(landscapeFrames.keys().next().value)
  landscapeFrames.set(key,frame)
 }
 g.drawImage(landscapeFrames.get(key),0,0)
}

function drawMoodPhoto(g,photo,tall,w,h){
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
}

const collectionSeries=[
 {scene:'pixel0',group:'pixel',name:'비 내리는 등불 골목',tags:'비 야경 일본',sheet:'pixel',strip:0,side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'pixel1',group:'pixel',name:'한밤의 편의점',tags:'네온 야경',sheet:'pixel',strip:1,side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'pixel2',group:'pixel',name:'노을빛 승강장',tags:'기차 역 노을',sheet:'pixel',strip:2,side:'right',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'pixel3',group:'pixel',name:'풍차 마을의 모험',tags:'게임 RPG 풍차',sheet:'pixel',strip:3,side:'right',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'pixel4',group:'pixel',name:'바닷가 열차',tags:'기차 여행 바다',sheet:'pixel',strip:4,side:'right',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'pixel5',group:'pixel',name:'다락방 오락실',tags:'게임 레트로 CRT',sheet:'pixel',strip:5,side:'right',accent:'#ffcaca',metrics:['RAM','CPU']},
 {scene:'fantasy0',group:'fantasy',name:'구름 위의 왕국',tags:'성 하늘',sheet:'fantasy',strip:0,side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'fantasy1',group:'fantasy',name:'빛나는 버섯 숲',tags:'마법 숲',sheet:'fantasy',strip:1,side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'fantasy2',group:'fantasy',name:'마법사의 도서관',tags:'책 마법',sheet:'fantasy',strip:2,side:'right',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'fantasy3',group:'fantasy',name:'보랏빛 수정 동굴',tags:'보석 동굴',sheet:'fantasy',strip:3,side:'right',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'fantasy4',group:'fantasy',name:'폭포를 품은 공중섬',tags:'하늘 섬 폭포',sheet:'fantasy',strip:4,side:'right',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'fantasy5',group:'fantasy',name:'별을 따라 걷는 밤',tags:'밤 오두막 별',sheet:'fantasy',strip:5,side:'right',accent:'#ffcaca',metrics:['RAM','CPU']},
 {scene:'cozy0',group:'cozy',name:'창이 열린 다락방',tags:'실내 휴식',sheet:'cozy',strip:0,side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'cozy1',group:'cozy',name:'눈 내리는 날의 벽난로',tags:'겨울 실내 눈',sheet:'cozy',strip:1,side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'cozy2',group:'cozy',name:'핑크빛 게임룸',tags:'게임 컴퓨터',sheet:'cozy',strip:2,side:'right',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'cozy3',group:'cozy',name:'햇살 가득한 서재',tags:'책 독서',sheet:'cozy',strip:3,side:'right',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'cozy4',group:'cozy',name:'빗소리 온실',tags:'식물 정원 비',sheet:'cozy',strip:4,side:'right',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'cozy5',group:'cozy',name:'해 질 녘 빵집',tags:'카페 디저트',sheet:'cozy',strip:5,side:'right',accent:'#ffcaca',metrics:['RAM','CPU']},
 {scene:'cyber0',group:'cyber',name:'네온 야시장',tags:'야경 거리',sheet:'cyber',strip:0,side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'cyber1',group:'cyber',name:'푸른 공중도시',tags:'미래 도시',sheet:'cyber',strip:1,side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'cyber2',group:'cyber',name:'홀로그램 관제실',tags:'SF 기술',sheet:'cyber',strip:2,side:'right',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'cyber3',group:'cyber',name:'붉은 지하철',tags:'기차 역',sheet:'cyber',strip:3,side:'right',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'cyber4',group:'cyber',name:'황금빛 우주항',tags:'SF 우주',sheet:'cyber',strip:4,side:'right',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'cyber5',group:'cyber',name:'자정의 차고',tags:'오토바이 바이크',sheet:'cyber',strip:5,side:'right',accent:'#ffcaca',metrics:['RAM','CPU']},
 {scene:'orient0',group:'orient',name:'한옥에 내린 눈',tags:'한국 전통 겨울',sheet:'orient',strip:0,side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'orient1',group:'orient',name:'먹빛 산수',tags:'수묵화 산 안개',sheet:'orient',strip:1,side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'orient2',group:'orient',name:'대숲의 돌등',tags:'대나무 숲',sheet:'orient',strip:2,side:'right',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'orient3',group:'orient',name:'강변의 연등 축제',tags:'전통 야경',sheet:'orient',strip:3,side:'right',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'orient4',group:'orient',name:'연못 위의 정자',tags:'연꽃 정원',sheet:'orient',strip:4,side:'right',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'orient5',group:'orient',name:'단풍 아래 궁궐',tags:'전통 가을',sheet:'orient',strip:5,side:'right',accent:'#ffcaca',metrics:['RAM','CPU']},
 {scene:'reef0',group:'reef',name:'푸른 해파리 떼',tags:'수족관 해파리',focus:[.42,.42],side:'right',accent:'#a9edff',metrics:['CPU','GPU']},
 {scene:'reef1',group:'reef',name:'물빛 동굴',tags:'바다 빛',focus:[.4,.48],side:'right',accent:'#a7ffe2',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'reef2',group:'reef',name:'수면 아래 작은 여행',tags:'바다거북 거북이',shift:.28,focus:[.48,.64],side:'left',accent:'#ffd6a6',metrics:['RAM','CPU']},
 {scene:'reef3',group:'reef',name:'푸른 산호 정원',tags:'산호 수족관',focus:[.24,.35],side:'left',accent:'#efc6ff',metrics:['CPU','GPU']},
 {scene:'reef4',group:'reef',name:'말미잘 속 흰동가리',tags:'열대어 물고기',shift:.34,focus:[.56,.48],side:'left',accent:'#ffdfae',metrics:['CPU TEMP','GPU TEMP']},
 {scene:'reef5',group:'reef',name:'산호 절벽의 바다거북',tags:'산호 거북이',shift:.26,focus:[.46,.69],side:'left',accent:'#ffcaca',metrics:['RAM','CPU']}
]
// Each row of names follows the artwork order on both orientation sheets.
const panoramaGroups={
 orbit:[
  ['화성 탐사차','화성 행성 로버'],
  ['지구 궤도 정거장','지구 우주정거장'],
  ['황금빛 블랙홀','중력 은하'],
  ['달 착륙선','우주인 달'],
  ['얼음 위의 고리 행성','토성 얼음'],
  ['성운을 향한 항해','우주선 조종석 SF']
 ],
 motor:[
  ['붉은 터널 질주','슈퍼카 빨강'],
  ['해안의 클래식카','바다 오픈카'],
  ['서킷의 결승선','레이싱 경주'],
  ['오렌지 드리프트','쿠페 연기'],
  ['모래언덕의 오프로더','사막 오프로드'],
  ['은빛 쇼룸','전기차 실버']
 ],
 sweet:[
  ['파스텔 마카롱 공장','과자 귀여움'],
  ['초콜릿 폭포 왕국','초코 판타지'],
  ['크루아상 골목','빵집 베이커리'],
  ['아이스크림 설원','스키 겨울'],
  ['블루베리 팬케이크 탑','시럽 케이크'],
  ['민트 쿠키 마을','진저브레드 크리스마스']
 ],
 garden:[
  ['유리 정원의 야자수','온실 열대'],
  ['이끼 낀 돌계단','계곡 폭포'],
  ['비에 젖은 몬스테라','열대우림 초록'],
  ['해 질 녘 라벤더','보라 꽃밭'],
  ['장미 터널 산책','꽃 산책로'],
  ['다육식물 뜰','용설란 선인장']
 ],
 fluid:[
  ['유리 고리의 빛','리퀴드 글라스'],
  ['청록빛 비단결','홀로그램 웨이브'],
  ['검은 대리석과 금맥','블랙 골드'],
  ['복숭앗빛 잉크','파스텔 보라'],
  ['프리즘의 조각','크리스털 보석'],
  ['빛의 리본','네온 핑크 파랑']
 ],
 vintage:[
  ['주황빛 카세트','음악 테이프 헤드폰'],
  ['초록빛 브라운관','컴퓨터 모니터'],
  ['추억의 오락실','게임 아케이드'],
  ['골목 비디오 가게','영화 VHS'],
  ['다이너의 주크박스','음악 카페'],
  ['지도 위의 필름 카메라','여행 사진']
 ],
 voyage:[
  ['돌다리를 건너는 증기기관차','기차 열차'],
  ['카파도키아의 아침','열기구 일출'],
  ['구름 위 비행','비행기 노을'],
  ['호숫가 캠핑카','캠핑 호수'],
  ['지중해의 돛단배','바다 요트'],
  ['리스본의 노란 전차','트램 도시']
 ],
 tiny:[
  ['나무 장난감 기차역','장난감 마을'],
  ['블록 놀이공원','관람차 놀이동산'],
  ['종이로 접은 계곡','공예 산'],
  ['점토 등대 마을','항구 바다'],
  ['뜨개질 눈 마을','양모 스키 겨울'],
  ['책 사이 작은 거리','책장 디오라마']
 ],
 engine:[
  ['황금 시계 속으로','태엽 시계'],
  ['맞물린 강철 톱니','기어 톱니바퀴'],
  ['초록빛 회로기판','칩 전자 PCB'],
  ['크롬 피스톤','엔진 자동차'],
  ['구리 배관의 증기실','스팀펑크 보일러'],
  ['제트 터빈','엔진 팬']
 ],
 climate:[
  ['들판 위 소나기','여름 비'],
  ['보랏빛 번개','천둥 폭풍'],
  ['안개 낀 솔숲','숲 산'],
  ['비 갠 뒤 무지개','하늘 언덕'],
  ['눈보라 속 굽잇길','겨울 눈'],
  ['호수를 비추는 빛내림','구름 햇살']
 ]
}
const panoramaSeries=Object.entries(panoramaGroups).flatMap(([group,items])=>
 items.map(([name,tags],strip)=>({
  scene:group+strip,group,name,tags,sheet:group,strip,side:'right',
  accent:['#a9edff','#a7ffe2','#ffd6a6','#efc6ff','#ffdfae','#ffcaca'][strip],
  metrics:[['CPU','GPU'],['CPU TEMP','GPU TEMP'],['RAM','CPU']][strip%3]
 }))
)
const moodPhotos=[...panoramaSeries,...collectionSeries,...moodSeries,...seasonSeries,...occasionSeries,...cuteSeries,...storybookSeries]
const moodScenes=new Set(moodPhotos.map(item=>item.scene))
const liveSeries=[
 {scene:'nightExpress',name:'달빛 횡단열차',group:'voyage',accent:'#ffbf93'},
 {scene:'windHills',name:'노을빛 바람 언덕',group:'climate',accent:'#ffd78b'},
 {scene:'winterLodge',name:'눈꽃 산장',group:'winter',accent:'#98ebff'},
 {scene:'saturnRise',name:'고리 행성의 새벽',group:'orbit',accent:'#eab6ff'}
]
const firstPixelSeries=[
 {scene:'pixelCastle',name:'바람의 성채',group:'pixel',accent:'#ffd88a'},
 {scene:'pixelDrive',name:'미드나이트 드라이브',group:'pixel',accent:'#64eeff'},
 {scene:'pixelCamp',name:'고양이의 겨울 캠프',group:'pixel',accent:'#ffac6b'}
]
const adventurePixels=[
 {scene:'pixelAirship',name:'하늘섬 비행선',group:'pixel',accent:'#ffdc79'},
 {scene:'pixelLagoon',name:'산호초 탐사대',group:'pixel',accent:'#7cffff'},
 {scene:'pixelPotion',name:'달빛 물약 상점',group:'pixel',accent:'#cbafff'}
]
const arcadePixels=[
 {scene:'pixelPond',name:'개구리의 낚시터',group:'pixel',accent:'#bcf572'},
 {scene:'pixelMine',name:'수정 광산 대질주',group:'pixel',accent:'#ffc569'},
 {scene:'pixelPatrol',name:'은하 순찰대',group:'pixel',accent:'#70edff'}
]
const questPixels=[
 {scene:'pixelBamboo',name:'대나무 숲의 닌자',group:'pixel',accent:'#91ffcf'},
 {scene:'pixelBun',name:'토끼의 빵 공방',group:'pixel',accent:'#ffce87'},
 {scene:'pixelSail',name:'보물섬 항해일지',group:'pixel',accent:'#ffe386'}
]
const finePixelsFirst=[
 {scene:'pixelShrine',name:'벚꽃 신사의 여우',group:'pixel',accent:'#ffb1ba'},
 {scene:'pixelForge',name:'불꽃 대장간',group:'pixel',accent:'#ffbc63'},
 {scene:'pixelPilot',name:'노을 우편 비행사',group:'pixel',accent:'#ffdd8a'}
]
const finePixelsSecond=[
 {scene:'pixelDragon',name:'보물 동굴의 아기 용',group:'pixel',accent:'#ffca64'},
 {scene:'pixelBath',name:'카피바라 유자 온천',group:'pixel',accent:'#a7f2fc'},
 {scene:'pixelClaw',name:'네온 인형뽑기',group:'pixel',accent:'#ff99d6'}
]
const finePixels=[...finePixelsFirst,...finePixelsSecond]
const pixelSeries=[...firstPixelSeries,...adventurePixels,...arcadePixels,...questPixels,...finePixels]
const atlasSeries=[
 {scene:'atlas_cable',name:'설봉 케이블카',group:'ridge',palette:0,accent:'#a5efff'},
 {scene:'atlas_summit',name:'일출 등반대',group:'ridge',palette:1,accent:'#ffd990'},
 {scene:'atlas_tram',name:'강변 전차',group:'metro',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_wheel',name:'자정의 대관람차',group:'metro',palette:3,accent:'#a1dfff'},
 {scene:'atlas_comet',name:'유성 관측소',group:'stars',palette:3,accent:'#a1dfff'},
 {scene:'atlas_orbitals',name:'쌍둥이 위성',group:'stars',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_beacon',name:'황혼의 등대섬',group:'sea',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_regatta',name:'산호빛 요트 레이스',group:'sea',palette:4,accent:'#aaffeb'},
 {scene:'atlas_petals',name:'벚꽃 나룻배',group:'spring',palette:5,accent:'#ffcedc'},
 {scene:'atlas_mill',name:'튤립 풍차 마을',group:'spring',palette:4,accent:'#aaffeb'},
 {scene:'atlas_swifts',name:'꽃비 속의 제비',group:'spring',palette:5,accent:'#ffcedc'},
 {scene:'atlas_palms',name:'야자수 선셋',group:'summer',palette:1,accent:'#ffd990'},
 {scene:'atlas_gulls',name:'방파제 갈매기',group:'summer',palette:4,accent:'#aaffeb'},
 {scene:'atlas_balloons',name:'초원의 열기구',group:'summer',palette:4,accent:'#aaffeb'},
 {scene:'atlas_redRail',name:'단풍 계곡 열차',group:'autumn',palette:6,accent:'#ffca83'},
 {scene:'atlas_orchard',name:'사과밭의 오후',group:'autumn',palette:1,accent:'#ffd990'},
 {scene:'atlas_reeds',name:'갈대밭 기러기',group:'autumn',palette:6,accent:'#ffca83'},
 {scene:'atlas_frosty',name:'눈사람의 언덕',group:'winter',palette:0,accent:'#a5efff'},
 {scene:'atlas_ski',name:'야간 리프트',group:'winter',palette:3,accent:'#a1dfff'},
 {scene:'atlas_fir',name:'별 장식 전나무',group:'christmas',palette:3,accent:'#a1dfff'},
 {scene:'atlas_sleigh',name:'산타의 밤하늘',group:'christmas',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_gifts',name:'선물 배송 열차',group:'christmas',palette:0,accent:'#a5efff'},
 {scene:'atlas_ghost',name:'유령의 시계탑',group:'halloween',palette:3,accent:'#a1dfff'},
 {scene:'atlas_pumpkins',name:'호박등 정원',group:'halloween',palette:6,accent:'#ffca83'},
 {scene:'atlas_bats',name:'박쥐의 성',group:'halloween',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_fireworks',name:'새해 불꽃 항구',group:'newyear',palette:3,accent:'#a1dfff'},
 {scene:'atlas_dawn',name:'새해 첫 돛',group:'newyear',palette:1,accent:'#ffd990'},
 {scene:'atlas_wish',name:'소망 풍등',group:'newyear',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_love',name:'하트 기구 여행',group:'valentine',palette:5,accent:'#ffcedc'},
 {scene:'atlas_date',name:'연인의 관람차',group:'valentine',palette:2,accent:'#ffb3d3'},
 {scene:'atlas_post',name:'장미 우체통',group:'valentine',palette:5,accent:'#ffcedc'},
 {scene:'atlas_kite',name:'한가위 연날리기',group:'chuseok',palette:4,accent:'#aaffeb'},
 {scene:'atlas_harvest',name:'황금 들녘',group:'chuseok',palette:6,accent:'#ffca83'},
 {scene:'atlas_hanok',name:'달맞이 한옥',group:'chuseok',palette:3,accent:'#a1dfff'}
]
const photos=Object.fromEntries([...atlasSeries,...pixelSeries,...liveSeries,...photoSeries,...animalSeries,...animalPhotos,...moodPhotos].map(item=>[item.scene,item]))
// A theme belongs to one subject. Pixel art is a separate visual filter.
const gameFamilies={
 arcade:'거리·오락실',quest:'모험·마법',journey:'탈것·탐험',friends:'동물 친구들'
}
const gameSubjects={
 arcade:['pixel0','pixel1','pixel2','pixel5','pixelDrive','pixelClaw'],
 quest:['pixel3','pixelCastle','pixelPotion','pixelBamboo','pixelForge','pixelDragon'],
 journey:['pixel4','pixelAirship','pixelMine','pixelPatrol','pixelSail','pixelPilot'],
 friends:['pixelCamp','pixelPond','pixelBun','pixelShrine','pixelBath','pixelLagoon']
}
const gameGroup=Object.fromEntries(Object.entries(gameSubjects).flatMap(([group,ids])=>ids.map(id=>[id,group])))
const pixelArtScenes=new Set([...Object.keys(gameGroup),...atlasSeries.map(a=>a.scene),...cuteSeries.map(a=>a.scene),'arcadenight','neogeosunset','snescyber','snescastle','neogeodojo','snesairship','neogeohangar','sneslibrary','snesabyss','neogeostation','snessnowtrain','neogeotemple'])
const isPixelArt=t=>!t.image&&pixelArtScenes.has(t.scene)
const themeFamilies={
 ridge:'설산·산악',metro:'도시',stars:'별·오로라',sea:'바다',
 ...animalCollections,mood:'감성',...seasonNames,...occasionNames,cute:'귀여움',
 ...gameFamilies,fantasy:'판타지',cozy:'아늑한 공간',cyber:'사이버펑크',orient:'동양풍',reef:'수중세계',
 orbit:'우주 탐험',motor:'자동차',sweet:'디저트',garden:'식물·정원',fluid:'추상·아트',vintage:'레트로',voyage:'여행·교통',tiny:'미니어처',engine:'기계·공학',climate:'날씨',
 other:'기본·내 테마'
}
const themeCategories={
 '자연':['ridge','sea','reef','garden','stars','climate'],
 '동물':Object.keys(animalCollections),
 '계절':Object.keys(seasonNames),
 '기념일':['newyear','valentine','chuseok','halloween','christmas'],
 '도시·여행':['metro','voyage','orient','motor'],
 '감성·일상':['mood','cozy','vintage'],
 '상상·예술':['cute','sweet','tiny','fantasy','fluid'],
 '픽셀 게임':Object.keys(gameFamilies),
 'SF·기술':['cyber','orbit','engine'],
 '기본·내 테마':['other']
}
const categoryByFamily=Object.fromEntries(Object.entries(themeCategories).flatMap(([category,groups])=>groups.map(group=>[group,category])))
function themeGroup(t){
 if(t.image)return 'other'
 const family=photos[t.scene]?.group||t.scene
 return family==='pixel'?gameGroup[t.scene]||'quest':Object.hasOwn(themeFamilies,family)?family:'other'
}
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
