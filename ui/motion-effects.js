// Coordinates are measured on 640 × 154 and 120 × 499 previews of the two crops.
const sceneEffects={
 sakura:petals,cozy1:fireplace,fantasy4:waterfalls,pixel0:pixelRain,
 aurora:auroraLight,snowlane:streetSnow,cloudvillage:stars,tiny3:lighthouse,
 evergreen:treeLights,reef1:underwater,engine2:circuits,ginkgo:leaves,
 orient3:festival,cafe:steam,orient0:hanokSnow,orbit2:blackHole,
 cat7:seaReflection,pumpkin:pumpkinLight,vinyl:recordPlayer,tiny1:wheel,
 fireworks:firework,reef0:jellyfish,
 fantasy5:nightCabin,fantasy1:mushroomForest,cozy4:greenhouse,tiny4:snowVillage,
 orient2:bambooLanterns,voyage3:lakesideCamp,pixel1:convenienceStore,cyber0:neonMarket,
 mushroomtrail:mushroomTrail,snowmarket:christmasStreet,winterlight:winterLantern,
 harvestmoon:moonlitRoof,
 pixel2:stationLights,pixel5:atticArcade,fantasy2:libraryMagic,fantasy3:crystalLight,
 cozy2:gamingLights,cozy5:bakeryLights,cyber2:hologram,cyber3:metroLights,
 voyage0:trainSteam,voyage1:balloonBurner,orient4:lotusPetals,orient5:palaceLeaves,
 evening:tramLights,pages:bookDust,manor:mansionWindows,spellbook:candleFlame,
 woolmoon:moonMobile,feltcottage:cottageLight,tiny5:bookStreet,pixel4:coastalTrain,
 cozy0:atticSkylight,cozy3:sunlitStudy,cyber1:skyRail,cyber4:spaceport,
 cyber5:neonGarage,fantasy0:cloudCastle,orbit5:nebulaSky,vintage4:jukebox,
 garden1:gardenFalls,garden2:leafDrops,garden3:lavenderField,garden4:rosePath,
 frost:frostLight,chime:chimeMotion,
 climate0:rainField,climate1:lightning,climate2:forestMist,climate4:blizzard,
 climate5:lakeLight,garden0:palmHouse,tiny0:toyStation,tiny2:paperValley,
 sweet0:macarons,sweet2:croissantStreet,sweet5:cookieVillage,
 vintage1:greenTerminal,vintage2:arcadeGame,vintage3:videoStore,
 orbit0:rover,orbit1:orbitalStation,orbit3:lunarLander,orbit4:iceVents,
 engine4:steamRoom,vintage0:cassette,vintage5:filmCamera,
 voyage2:flight,voyage4:sailboat,voyage5:lisbon,climate3:rainbow,
 sweet1:chocolateFalls,sweet3:iceCream,sweet4:pancakes,garden5:succulents,
 orient1:inkMountains,reef2:turtle,reef3:coral,reef4:clownfish,reef5:reefCliff,
 motor0:tunnelCar,motor1:coastCar,motor3:driftCar,motor4:desertCar,
 ridge:mountainMorning,metro:nightMetro,stars:milkyWay,rock:moonRidge,
 glacier:pinkPeaks,desert:mountainLake,neon:neonStreet,citylights:violetTowers,
 junction:highway,dusk:blueDusk,orbit:purpleOrbit,film:summerFilm,flower:whiteFlowers,
 bicycle:springBike,magnolia:magnoliaMoon,lemon:lemonade,maple:mapleLeaf,
 persimmon:persimmonTree,ribbon:giftRibbon,dawnlight:sunrise,midnight:midnightClock,
 reeds:moonReeds,roses:redRose,caketown:cakeTown,
 kitty:windowCat,dog:flowerDogs,fox:fieldFox,tiger:nightTiger,panda:bambooPanda,parrot:fruitParrot,
 cat1:siamese,cat2:grayCat,cat3:wallCat,cat4:whiteCat,cat5:tabbyWindow,cat6:pumpkinCat,
 cat8:grassCat,cat9:yawningCat,cat10:sleepingCat,
 canine1:grassDog,canine2:forestDog,canine3:snowDog,canine4:retriever,canine5:pomeranian,
 canine6:flowerPom,canine7:corgi,canine8:snowHusky,canine9:blackHusky,canine10:autumnShiba,
 wild1:giraffe,wild2:lion,wild3:owl,wild4:redPanda,wild5:deer,
 wild6:squirrel,wild7:penguin,wild8:cheetah,wild9:kingfisher,wild10:elephant,
 newyear:luckyBag,chocolate:chocolateHeart,letter:sealedLetter,songpyeon:riceCakes,
 buttertoast:butterToast,berrycake:berryCake,motor2:raceTrack,motor5:showroom,
 sunset:sunsetSea,surf:blueHorizon,beach:beachDay,
 fluid0:glassRings,fluid1:silk,fluid2:goldMarble,fluid3:inkCloud,fluid4:prism,fluid5:lightRibbon,
 engine0:watchwork,engine5:turbineMotion,
 arcadenight:arcadeNightMotion,neogeosunset:neoGeoSunsetMotion,snescyber:snesCyberMotion,snescastle:snesCastleMotion,
 neogeodojo:neoGeoDojoMotion,snesairship:snesAirshipMotion,neogeohangar:neoGeoHangarMotion,sneslibrary:snesLibraryMotion,
 snesabyss:snesAbyssMotion,neogeostation:neoGeoStationMotion,snessnowtrain:snesSnowTrainMotion,neogeotemple:neoGeoTempleMotion
}

function localEffect(g,scene,tall,seconds){
 const photo=photos[scene]
 const source=photo?.tile!=null?'cute.png':photo?.strip!=null?sheetImage(photo,tall):'scenery/'+scene+
  (moodScenes.has(scene)&&photo.group!=='reef'?(tall?'-tall':'-wide'):'')+'.jpg'
 if(!picture(source))return
 const scale=tall?462/120:1920/640
 g.scale(scale,scale)
 sceneEffects[scene](g,tall,seconds)
}

function glow(g,x,y,r,color,alpha){
 g.save()
 g.globalCompositeOperation='screen'
 g.globalAlpha*=alpha
 const light=g.createRadialGradient(x,y,0,x,y,r)
 light.addColorStop(0,color)
 light.addColorStop(1,color+'00')
 g.fillStyle=light
 g.fillRect(x-r,y-r,r*2,r*2)
 g.restore()
}

function clipArea(g,x,y,w,h){
 g.beginPath()
 g.rect(x,y,w,h)
 g.clip()
}

function spark(g,x,y,r,alpha){
 g.save()
 g.translate(x,y)
 g.globalAlpha*=alpha
 g.fillStyle='#ffefc5'
 g.beginPath()
 for(let i=0;i<8;i++){
  const radius=i%2?r*.22:r
  g.lineTo(Math.cos(i*Math.PI/4)*radius,Math.sin(i*Math.PI/4)*radius)
 }
 g.fill()
 g.restore()
}

// The starting points and phases are fixed, keeping the motion continuous across frames.
function falling(g,time,area,count,kind){
 const [x,y,w,h]=area
 const snow=kind==='snow'
 const maple=kind==='maple'
 const leaf=kind==='leaf'||maple
 g.save()
 clipArea(g,x,y,w,h)
 for(let i=0;i<count;i++){
  const speed=snow?6+i%9:leaf?10+i%8:8+i%7
  const phase=(time*speed+i*37.73)%(h+20)
  const px=x+(i*71.23)%w+Math.sin(time*(.8+i%4*.3)+i)* (snow?4:10)+phase*(snow?.02:leaf?.11:-.23)
  const py=y+phase-10
  const size=1.13+i%5*.25
  g.save()
  g.translate(px,py)
  g.globalAlpha*=Math.min(1,phase/15,(h+20-phase)/18)*(snow ? .52+.09*(i%5) : .92)
  if(snow){
   g.fillStyle='#f3f6ff'
   g.beginPath()
   g.arc(0,0,size*.71,0,Math.PI*2)
   g.fill()
  }else{
   g.rotate(time*(.9+i%4*.45)+i)
   g.scale(size,size*(.66+.34*Math.cos(time*2+i)))
   if(maple){
    g.fillStyle=['#bb341f','#ff9a2e','#dc5126'][i%3]
    g.beginPath()
    g.moveTo(0,1)
    for(const [u,v] of [[-1,-1],[-3,-.8],[-2.6,-2],[-4,-4],[-1.6,-3.5],[-2,-5.3],[-.7,-4.6],[0,-7],[.9,-4.5],[2,-5.3],[1.6,-3.5],[4,-4],[2.6,-2],[3,-.8],[1,-1]]){
     g.lineTo(u,v)
    }
    g.fill()
    g.restore()
    continue
   }
   g.fillStyle=leaf?['#fdb72f','#ffdb68','#e69724'][i%3]:['#ffe1ea','#f8a3b6','#fbd2e2'][i%3]
   g.beginPath()
   g.moveTo(0,0)
   g.quadraticCurveTo(-3,-2,-2,-4)
   g.lineTo(0,-3)
   g.quadraticCurveTo(3,-6,2,-2)
   g.fill()
  }
  g.restore()
 }
 g.restore()
}

// The patches end at fixed stems. Neighbouring tips respond to the same gust with a short delay.
function breezeTips(g,key,tall,t,areas,strength,hanging=false){
 areas.forEach((area,i)=>bendPatch(g,key+tall+i,area,t-i*.55,strength*(1-i*.09),hanging))
}
function windFall(g,t,[x,y,w,h],count,kind){
 const petal=kind==='petal',fan=kind==='fan'
 g.save()
 for(let i=0;i<count;i++){
  const seed=i*2.39996, depth=.5+.5*Math.sin(seed*7.3)
  const f=(i*.618034+t*(.115+.082*depth))%1
  const roll=seed+f*12
  const px=x+w*((i*.75488+.38)%1)+Math.sin(roll*.63)*(5+depth*8)-f*15
  const py=y+h*f+Math.cos(roll)*2.3
  const size=(petal?2.7:3.5)*(.56+depth*.69)
  g.save()
  g.translate(px,py)
  g.rotate(Math.sin(roll*.6)*1.05+seed+f*3)
  g.scale(size,size*(.13+.87*Math.abs(Math.cos(roll))))
  g.globalAlpha=Math.min(1,f*10,(1-f)*8)*(.49+.44*depth)
  const color=g.createLinearGradient(-1,0,1,0)
  color.addColorStop(0,petal?'#cf758e':fan?'#a66516':'#842909')
  color.addColorStop(1,petal?'#fff5f3':fan?'#ffdf62':'#ff9637')
  g.fillStyle=color
  g.beginPath()
  g.moveTo(0,1)
  if(fan){
   g.quadraticCurveTo(-.58,.44,-1,-.48)
   g.quadraticCurveTo(-.35,-1.2,0,-.66)
   g.quadraticCurveTo(.45,-1.24,1,-.51)
   g.quadraticCurveTo(.65,.24,0,1)
  }else{
   g.bezierCurveTo(-.92,.27,-.6,-.77,0,-1)
   g.bezierCurveTo(.77,-.39,.61,.44,0,1)
  }
  g.fill()
  g.restore()
 }
 g.restore()
}
function petals(g,tall,t){
 breezeTips(g,'sakura-bough',tall,t,tall?[[1,237,62,77],[66,211,54,65]]:[[342,3,112,64],[462,2,62,46]],2.7,true)
 const water=tall?[0,346,56,13]:[2,92,322,55]
 flowingTexture(g,'sakura-pond'+tall,water,t*.62,1.1)
 sweepLight(g,'sakura-water'+tall,water,t*.72,'glass',.25,23,true)
 const [x,y]=tall?[101,304]:[544,41]
 glow(g,x,y,24,'#ffb76a',.21+.06*Math.cos(t*2.3))
 windFall(g,t,tall?[9,230,112,143]:[189,0,366,137],tall?19:33,'petal')
}
function leaves(g,tall,t){
 breezeTips(g,'ginkgo',tall,t,tall?[[0,213,57,91],[44,195,57,68]]:[[105,1,99,55],[241,1,123,43]],3.1,true)
 if(tall)canopyShadow(g,68,380,55,27,t)
 else canopyShadow(g,158,114,92,49,t)
 windFall(g,t,tall?[11,236,108,159]:[105,4,297,142],tall?17:29,'fan')
}
function streetSnow(g,tall,t){
 const lamp=tall?[41,263]:[165,22]
 const [x,y]=lamp
 glow(g,x,y,38,'#ffc673',.21)
 const [cx,cy]=tall?[53,387]:[221,129]
 mistBank(g,cx,cy,59,17,t*.68,false,[218,209,199])
 winterFlurries(g,t*.89,tall,lamp,211,tall?[0,0,120,415]:[0,0,640,148])
}
function hanokSnow(g,tall,t){
 const windows=tall?[0,300,119,59]:[447,52,193,72]
 sweepLight(g,'hanok-paper'+tall,windows,t,'gold',.14,19,true)
 const lights=tall?[[31,326,17],[61,328,13],[100,334,12]]:[[471,92,15],[542,82,18],[606,75,23]]
 softLights(g,lights,'#ffc67d',t)
 const [cx,cy]=tall?[52,175]:[216,44]
 mistBank(g,cx,cy,tall?58:143,32,t*1.12,false)
 const branches=tall?[[0,73,56,69],[56,123,63,43]]:[[88,0,145,49],[263,57,82,36]]
 for(const [i,area] of branches.entries())bendPatch(g,'snow-bough'+tall+i,area,t+i,1.7)
 falling(g,t,tall?[0,0,120,435]:[0,0,640,149],tall?97:145,'snow')
 falling(g,t*1.86,tall?[0,0,120,499]:[0,0,640,154],tall?24:32,'snow')
}

function fireplace(g,tall,time){
 const [cx,cy]=tall?[42,412]:[401,144]
 const light=.5+.5*Math.sin(time*2.3)
 floorLight(g,time,cx,cy,tall?24:34,10,'#ff9d36',light)
 const candles=tall?[[44,274],[104,380]]:[[209,129],[284,69],[394,25],[534,94]]
 for(const [i,[x,y]] of candles.entries()){
  const flicker=.5+.5*Math.cos(time*3.8+i*2)
  glow(g,x,y,12,'#ffce76',.28+.45*flicker)
  glow(g,x+Math.sin(time*4.3+i)*.85,y-2,4,'#fff2ab',.57+.33*flicker)
 }
 const [wx,wy]=tall?[86,246]:[563,49]
 falling(g,time,tall?[55,201,64,101]:[506,0,124,72],23,'snow')
 glow(g,wx,wy,44,'#a7caff',.12+.32*Math.sin(time*.81)**2)
 const [fx,fy]=tall?[51,408]:[390,132]
 glow(g,fx,fy,53,'#ff9e4d',.18+.38*Math.sin(time*2.2)**2)
 const [lx,ly]=tall?[94,381]:[529,101]
 glow(g,lx,ly,28,'#ffcb71',.22+.35*Math.sin(time*3.3)**2)
 const x=tall?38:403,y=tall?369:119
 const warmth=.46+.21*Math.sin(time*2.7)+.16*Math.cos(time*4.6)
 glow(g,x,y-10,tall?37:54,'#ff831a',warmth)
 glow(g,x,y+5,tall?23:32,'#ffb330',warmth*.7)
 g.translate(x,y)
 g.scale(tall?.77:1,tall?1.12:1)
 clipArea(g,-33,-48,66,52)
 glow(g,0,-11,32,'#ff9c33',.38+.13*Math.sin(time*5))
 g.globalCompositeOperation='screen'
 for(let i=0;i<9;i++){
  const dx=(i-4)*5
  const height=(22+12*Math.sin(time*4.6+i*2)+7*Math.sin(time*8+i))* (1-Math.abs(dx)/36)
  const top=-Math.max(4,height)-5
  const grad=g.createLinearGradient(0,top,0,0)
  grad.addColorStop(0,'#ff812900')
  grad.addColorStop(.6,'#ffb229aa')
  grad.addColorStop(1,'#fff1b7')
  g.fillStyle=grad
  g.beginPath()
  g.moveTo(dx-3,0)
  g.bezierCurveTo(dx-6,-10,dx+5,top+6,dx+3*Math.sin(time*6+i),top)
  g.quadraticCurveTo(dx+6,top+8,dx+3,0)
  g.fill()
 }
 for(let i=0;i<9;i++){
  const age=(time*.69+i*.31)%1
  const dx=Math.sin(i*9)*13+Math.sin(age*5+i)*3
  const dy=-9-age*37
  glow(g,dx,dy,2.6,'#fff697',Math.sin(age*Math.PI)*.84)
 }
}

function waterfalls(g,tall,time){
 const regions=tall?[[31,209,67,46],[22,283,73,67]]:
  [[143,66,24,45],[332,72,28,43],[432,84,53,52]]
 for(const [i,area] of regions.entries())flowingTexture(g,'sky-falls'+i,area,time*.67,1.25,true)
 const [ax,ay]=tall?[39,379]:[388,128]
 mistBank(g,ax,ay,tall?56:91,21,time*1.65,false)
 const clouds=tall?[[42,235,54,26],[67,389,61,43]]:[[167,105,88,33],[391,136,124,25],[561,130,69,23]]
 for(const [i,[x,y,w,h]] of clouds.entries()){
  mistBank(g,x+Math.sin(time*.58+i)*14,y,w,h,time*1.53+i,false)
 }
 const [sx,sy]=tall?[97,220]:[503,30]
 glow(g,sx,sy,55,'#ffde9d',.14+.38*Math.sin(time*.81)**2)
 falling(g,time*.92,tall?[45,242,74,116]:[372,5,222,98],14,'petal')
 const streams=tall?[[82,207,22,45],[38,291,20,54],[76,294,27,81]]:
  [[152,69,13,54],[261,38,12,24],[344,75,27,52],[462,82,33,60],[508,84,12,43]]
 fallingWater(g,time,streams)
}

function fallingWater(g,time,streams){
 for(const [x,y,w,h] of streams){
  g.save()
  clipArea(g,x-w/2,y,w,h)
  g.globalCompositeOperation='screen'
  for(let i=0;i<22;i++){
   const dx=x-w/2+(i*7.31)%w
   const dy=y+(time*(26+i%8*5)+i*17)%h
   const length=7+i%6*2
   const grad=g.createLinearGradient(0,dy-length,0,dy)
   grad.addColorStop(0,'#deefff00')
   grad.addColorStop(.6,'#deefff68')
   grad.addColorStop(1,'#deefff00')
   g.fillStyle=grad
   g.fillRect(dx,dy-length,1+i%3*.4,length)
  }
  g.restore()
  glow(g,x,y+h-3,w*.85,'#edf6ff',.09+.04*Math.sin(time*2+x))
 }
}

function pixelRain(g,tall,t){
 const road=tall?[0,391,120,108]:[236,121,200,33]
 flowingTexture(g,'rain-street'+tall,road,t*.87,1.3)
 sweepLight(g,'rain-lamps'+tall,road,t,'glass',.3,19)
 const lights=tall?[[18,285,22],[64,304,12],[78,311,8]]:[[583,48,30],[465,68,17],[384,91,9]]
 for(const [i,[x,y,r]] of lights.entries()){
  glow(g,x,y,r,'#ff6945',.25+.35*Math.sin(t*1.32+i)**2)
 }
 const w=tall?120:640,h=tall?499:154
 for(let i=0;i<(tall?71:109);i++){
  const length=4+i%10
  const speed=62+i%13*7
  const y=Math.floor((i*53+t*speed)%(h+length))-length
  const x=Math.floor((i*87.32-y*.06+w)%w)
  g.fillStyle='rgba(177,216,255,'+(.12+.055*(i%5))+')'
  g.fillRect(x,y,1,length)
 }
 const [x,y,rw,rh]=road
 for(let i=0;i<14;i++){
  const age=(t*1.7+i*.37)%1
  const px=x+(i*.618%1)*rw,py=y+(i*.314%1)*rh
  g.fillStyle='rgba(204,231,255,'+Math.sin(Math.PI*age)*.52+')'
  g.fillRect(px-3*age,py,1+age*6,1)
  g.fillRect(px,py-7*age*(1-age),1,1)
 }
}

// Extract the green light from the actual sky once. Bright white stars and the
// neutral mountain ridge have no green excess, so they stay fixed.
const auroraFields=new Map()
function auroraField(g,tall){
 const width=tall?120:640,height=tall?162:112
 const canvas=document.createElement('canvas')
 canvas.width=width
 canvas.height=height
 const ctx=canvas.getContext('2d')
 const scale=g.getTransform().a
 ctx.drawImage(g.canvas,0,0,width*scale,height*scale,0,0,width,height)
 const source=ctx.getImageData(0,0,width,height).data
 const glowMask=new Float32Array(width*height)
 for(let i=0;i<glowMask.length;i++){
  const red=source[4*i],green=source[4*i+1],blue=source[4*i+2]
  const intensity=Math.max(0,green-Math.max(red,blue*.82)-7)
  const fade=Math.min(1,(height-Math.floor(i/width))/22)
  glowMask[i]=Math.min(1,intensity/74)*fade
 }
 const pixels=ctx.createImageData(width,height)
 return {canvas,ctx,pixels,glowMask,width,height}
}
function auroraLight(g,tall,t){
 starField(g,t,tall?[2,0,114,115]:[8,2,391,78])
 const [x,y]=tall?[59,124]:[349,62]
 glow(g,x,y,tall?59:95,'#38ffc2',.12+.34*Math.sin(t*.83)**2)
 const [fx,fy]=tall?[58,186]:[324,147]
 floorLight(g,t,fx,fy,tall?38:69,tall?17:6,'#51f7d0',.5+.5*Math.sin(t*.83))
 if(tall&&!landscapeFrames.has('aurora'))return
 if(!auroraFields.has(tall))auroraFields.set(tall,auroraField(g,tall))
 const {canvas,ctx,pixels,glowMask,width,height}=auroraFields.get(tall)
 const data=pixels.data
 const span=tall ? .038 : .015
 for(let row=0;row<height;row++){
  const y=row*width
  const bend=Math.sin(t*.43+row*.043)*.8+Math.cos(t*.67-row*.024)*.2
  for(let x=0;x<width;x++){
   const i=y+x
   const mask=glowMask[i]
   if(mask===0){data[4*i+3]=0;continue}
   // Vary the brightness of the existing curtains, leaving their edges soft.
   const phase=x*span+row*.028+bend
   const pulse=.46+.32*Math.sin(phase-t*.84)+.22*Math.sin(phase*1.91+t*.52)
   const light=pulse-.46
   const intensity=Math.min(1,mask*1.65)
   const alpha=light>0?light*1.05:-light*.74
   data[4*i]=light>0?121:0
   data[4*i+1]=light>0?255:22
   data[4*i+2]=light>0?193:33
   data[4*i+3]=Math.round(255*intensity*alpha)
  }
 }
 ctx.putImageData(pixels,0,0)
 g.drawImage(canvas,0,0,width,height)
}

function stars(g,tall,t){
 const mobiles=tall?[[1,30,34,56],[31,65,18,28],[89,112,29,40]]:
  [[42,9,19,49],[81,0,27,49],[129,0,21,39],[179,0,21,31]]
 for(const [i,area] of mobiles.entries())bendPatch(g,'cloud-stars'+i,area,t+i*.74,2.9,true)
 const [wx,wy]=tall?[32,169]:[268,40]
 glow(g,wx,wy,28,'#ffcc68',.14+.33*Math.sin(t*.97)**2)
 const clouds=tall?[3,316,115,82]:[96,73,144,55]
 bendPatch(g,'cloud-village',clouds,t*.48,4)
 const [x,y]=tall?[66,389]:[515,49]
 glow(g,x,y,58,'#ffcf84',.21+.46*Math.sin(t*.8)**2)
 shootingStar(g,tall?96:416,tall?85:12,t,5.7,tall?66:139)
 const [cx,cy]=tall?[41,226]:[170,105]
 mistBank(g,cx,cy,tall?61:130,31,t*1.21,false)
 const points=tall?[[18,66],[40,90],[61,46],[82,61],[105,138],[42,189],[73,244],[42,323]]:
  [[51,58],[96,40],[189,22],[246,76],[300,66],[342,30],[405,5],[447,24],[490,37],[578,11]]
 for(const [x,y] of points){
  const pulse=.5+.5*Math.sin(t*2.3+x)
  glow(g,x,y,10,'#ffde7b',pulse*.55)
  spark(g,x,y,1+pulse*3,pulse*.85)
 }
}

// Project a small ripple onto the original reflection. The near bank, boats,
// and rock silhouettes are excluded by a separate shoreline for each crop.
function shoreRipples(g,key,outline,t,amount){
 const xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1])
 const x=Math.min(...xs),y=Math.min(...ys)
 const w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const src=motionCrop(g,key,x,y,w,h)
 const rows=src.height,step=h/rows
 g.save()
 g.beginPath()
 for(const [px,py] of outline)g.lineTo(px,py)
 g.closePath()
 g.clip()
 for(let i=0;i<rows;i++){
  const f=i/rows
  const depth=Math.log1p(3*f)
  const phase=depth*17-t*1.8
  const edge=Math.min(1,8*f,9*(1-f))
  const a=amount*edge*(.32+.68*f)
  const shift=a*(Math.sin(phase)+.48*Math.sin(phase*2.36+t*.94))
  const row=i+Math.sin(phase*1.45+.6)*a*.34/step
  const mid=w*.5+shift
  g.drawImage(src,0,row,src.width*.5,1,x,y+i*step,mid,step+.025)
  g.drawImage(src,src.width*.5,row,src.width*.5,1,x+mid,y+i*step,w-mid,step+.025)
 }
 g.restore()
}
function lighthouse(g,tall,t){
 const shore=tall?[[39,329],[117,334],[117,366],[97,364],[80,371],[63,354],[43,345]]:
  [[192,107],[254,106],[254,99],[373,96],[368,109],[325,118],[455,128],[459,154],[251,154],[197,134]]
 shoreRipples(g,'harbor-tide'+tall,shore,t,1.68)
 if(tall)shoreRipples(g,'harbor-front',[[71,446],[119,444],[119,499],[65,499],[47,465]],t+.6,1.8)
 const [x,y]=tall?[89,211]:[445,21]
 // Foreshorten the beam when the lens turns towards the viewer.
 const turn=t*.69
 const reach=(tall?96:255)*Math.max(0,Math.cos(turn))
 const strength=.5+.5*Math.cos(turn)
 if(reach>1){
  g.save()
  g.translate(x,y)
  g.rotate(-.06+.085*Math.sin(turn))
  const width=(tall?12:21)*strength
  const cone=g.createLinearGradient(0,0,-reach,0)
  cone.addColorStop(0,'#fff3be99')
  cone.addColorStop(.38,'#ffe9ac42')
  cone.addColorStop(1,'#ffe7ac00')
  g.fillStyle=cone
  g.globalAlpha=.13*Math.min(1,reach/36)
  for(let j=0;j<10;j++){
   const spread=width*(.32+.095*j)
   g.beginPath()
   g.moveTo(0,-2)
   g.lineTo(-reach,-spread)
   g.lineTo(-reach,spread)
   g.lineTo(0,2)
   g.fill()
  }
  g.restore()
 }
 glow(g,x,y,21,'#ffde89',.22+.53*Math.max(0,Math.sin(turn))**6)
 breezeTips(g,'harbor-cloud',tall,t*.49,tall?[[0,112,71,57],[43,166,76,28]]:[[115,17,111,31],[249,13,98,34]],3.45)
}

function treeLights(g,tall,t){
 const area=tall?[0,222,120,186]:[376,0,198,117]
 const [x,y,w,h]=area
 // Modulate only the lit needles and bulbs, keeping the garland fixed.
 const mask=highlightMask(g,'fir-bulbs'+tall,area,'gold')
 g.save()
 g.globalCompositeOperation='screen'
 const layer=lightLayer(w,h)
 layer.clearRect(0,0,w,h)
 layer.drawImage(mask,0,0,w,h)
 const fade=layer.createLinearGradient(0,0,w*.21,h)
 for(let i=0;i<=16;i++){
  const pulse=.5+.5*Math.sin(t*1.64-i*.52)
  fade.addColorStop(i/16,'rgba(255,255,255,'+(.1+.84*pulse*pulse)+')')
 }
 layer.globalCompositeOperation='destination-in'
 layer.fillStyle=fade
 layer.fillRect(0,0,w,h)
 layer.globalCompositeOperation='source-over'
 g.drawImage(layer.canvas,x,y,w,h)
 g.restore()
 const [wx,wy]=tall?[37,326]:[339,65]
 canopyShadow(g,wx,wy,tall?48:84,79,t*.68)
 if(!tall){
  glow(g,590,44,15,'#ffad42',.26+.11*Math.cos(t*4.1))
  glow(g,619,32,13,'#ffb350',.28+.13*Math.cos(t*3.3))
 }
}

function waterRings(g,x,y,t,radius){
 g.save()
 for(let i=0;i<3;i++){
  const f=(t*.42+i/3)%1
  g.strokeStyle='rgba(232,249,255,'+(.65*Math.sin(Math.PI*f))+')'
  g.lineWidth=.72
  g.beginPath()
  g.ellipse(x,y,radius*f,radius*f*.19,0,0,Math.PI*2)
  g.stroke()
 }
 g.restore()
}

function bubbles(g,t,area,count){
 const [x,y,w,h]=area
 g.save()
 for(let i=0;i<count;i++){
  const phase=(t*(.13+i%7*.014)+i*.61)%1
  const px=x+(i*43.7)%w+Math.sin(t*1.2+i)*4
  const py=y+h*(1-phase)
  const r=.6+i%5*.41
  g.globalAlpha=Math.sin(phase*Math.PI)*.82
  g.strokeStyle='#c8f9ff'
  g.lineWidth=.53
  g.beginPath()
  g.arc(px,py,r,0,Math.PI*2)
  g.stroke()
  g.fillStyle='#e6ffff'
  g.fillRect(px-r*.5,py-r*.6,.7,.7)
 }
 g.restore()
}

function underwater(g,tall,t){
 const surface=tall?[0,144,120,347]:[0,0,474,154]
 flowingTexture(g,'underwater-surface'+tall,surface,t*.62,2.2)
 sweepLight(g,'underwater-light'+tall,surface,t,'water',.47,37,true)
 const [x,y]=tall?[47,270]:[207,108]
 glow(g,x,y,tall?95:157,'#4eeaff',.12+.28*Math.sin(t*.82)**2)
 bubbles(g,t,tall?[3,161,113,310]:[55,10,374,143],42)
}

function circuits(g,tall,t){
 // Arc length keeps packet speed constant through the bends of each PCB trace.
 const paths=tall?[
  [[41,389],[26,399],[26,411],[9,422]],
  [[67,415],[72,421],[72,437],[79,445],[79,455]],
  [[87,412],[98,422],[98,440],[109,451],[109,484]],
  [[55,354],[55,310],[69,298]],
  [[46,354],[46,318],[29,307]]
 ]:[
  [[429,90],[401,102],[373,102],[290,140]],
  [[446,99],[409,116],[378,116],[308,151]],
  [[526,123],[544,132],[544,154]],
  [[565,107],[578,114],[578,136],[609,154]],
  [[603,57],[620,64],[640,64]],
  [[598,44],[609,39],[627,39],[640,32]]
 ]
 g.save()
 g.globalCompositeOperation='screen'
 g.lineJoin='round'
 g.lineCap='round'
 paths.forEach((path,i)=>{
  let length=0
  g.beginPath()
  path.forEach(([x,y],j)=>{
   if(!j)return g.moveTo(x,y)
   const [a,b]=path[j-1]
   length+=Math.hypot(x-a,y-b)
   g.lineTo(x,y)
  })
  const head=((t*(36+i*2)+i*47)%(length+68))-6
  for(let k=0;k<6;k++){
   g.setLineDash([4,length+80])
   g.lineDashOffset=4-head+k*4
   g.strokeStyle=k?'#adff55':'#fcffbd'
   g.globalAlpha=.93-k*.15
   g.lineWidth=1.4-k*.13
   g.stroke()
   g.globalAlpha*=.22
   g.lineWidth=4
   g.stroke()
  }
 })
 g.restore()
}

function reflectedLight(g,t,area,color){
 const [x,y,w,h]=area
 g.save()
 clipArea(g,x,y,w,h)
 g.globalCompositeOperation='screen'
 // Light travels along small ripples. The shoreline and the water texture stay fixed.
 for(let i=0;i<62;i++){
  const dx=x+(i*53.91)%w,dy=y+(i*33.73)%h
  const pulse=.5+.5*Math.sin(i*1.85+t*1.75)
  const length=4+Math.min(w*.14,21)*pulse
  const left=dx+Math.sin(i+t)*5
  const glint=g.createLinearGradient(left,dy,left+length,dy)
  glint.addColorStop(0,color.slice(0,7)+'00')
  glint.addColorStop(.5,color)
  glint.addColorStop(1,color.slice(0,7)+'00')
  g.fillStyle=glint
  g.fillRect(left,dy,length,1.15)
 }
 g.restore()
}
// Move the lantern and its surrounding halo together. Feather the displacement
// into the clear sky so that roof lines and distant lanterns stay fixed.
function driftingLantern(g,key,x,y,rx,ry,t){
 const crop=motionCrop(g,key,x-rx,y-ry,rx*2,ry*2)
 const lift=ry*.2*Math.sin(t*.9)
 const drift=rx*.12*Math.sin(t*.63)
 const half=crop.width/2
 for(let row=0;row<crop.height;row++){
  const f=row/crop.height
  const edge=Math.min(1,5*f,5*(1-f))
  const top=y-ry+2*ry*f+lift*edge
  const step=2*ry/crop.height*(1+(f<.2?5:f>.8?-5:0)*lift/(2*ry))+.04
  const center=rx+drift*edge
  g.drawImage(crop,0,row,half,1,x-rx,top,center,step)
  g.drawImage(crop,half,row,half,1,x-rx+center,top,2*rx-center,step)
 }
 glow(g,x+drift,y+lift+ry*.36,rx,'#ffac41',.3+.36*Math.sin(t*2.3)**2)
}

function festival(g,tall,t){
 const lanterns=tall?[[38,43,17,23],[84,128,22,29],[40,172,12,15]]:
  [[421,26,32,26],[253,27,14,19],[294,41,13,16],[468,34,12,15]]
 for(const [i,lantern] of lanterns.entries()){
  driftingLantern(g,'sky-lantern'+tall+i,...lantern,t+i*1.8)
 }
 const water=tall?[31,337,89,120]:[8,124,462,30]
 flowingTexture(g,'festival-water'+tall,water,t*.76,1.7)
 sweepLight(g,'festival-reflection'+tall,water,t,'gold',.2,26,true)
 sweepLight(g,'festival-houses'+tall,tall?[0,265,88,68]:[272,64,301,57],t+3,'gold',.34,25)
 const branches=tall?[0,386,51,59]:[576,0,64,114]
 bendPatch(g,'festival-branches'+tall,branches,t,2.8,true)
}

// Move the photographed water along the shoreline, excluding the cat and rocks.
function seaReflection(g,tall,t){
 const top=tall?371:14
 const width=tall?120:640
 const height=tall?64:107
 const water=motionCrop(g,'cat-sea',0,top,width,height)
 const coast=tall?[[0,373],[120,371],[120,425],[84,422],[82,404],[44,400],[42,417],[33,420],[31,433],[0,436]]:
  [[0,16],[640,13],[640,118],[541,115],[474,106],[419,102],[376,96],[319,89],[268,86],[207,92],[159,88],[121,89],[115,65],[108,60],[89,58],[60,56],[60,81],[47,85],[42,105],[0,110]]
 g.save()
 g.beginPath()
 for(const [x,y] of coast)g.lineTo(x,y)
 g.closePath()
 g.clip()
 const scale=water.width/width
 // The wave crests travel at different speeds in the foreground and distance.
 for(let row=0;row<water.height;row++){
  const f=row/water.height
  const wave=Math.sin(f*27-t*1.85)+.6*Math.sin(f*56-t*2.36)
  const shift=wave*(.4+2.1*f)*Math.sin(Math.PI*f)
  const mid=width*.5+shift
  const y=top+row/scale
  const sourceY=Math.max(0,Math.min(water.height-1,row+Math.sin(f*16-t*1.47)*2.2*Math.sin(Math.PI*f)))
  g.drawImage(water,0,sourceY,water.width*.5,1,0,y,mid,1/scale+.04)
  g.drawImage(water,water.width*.5,sourceY,water.width*.5,1,mid,y,width-mid,1/scale+.04)
 }
 g.globalCompositeOperation='screen'
 for(let i=0;i<(tall?63:185);i++){
  const phase=(t*(.18+i%4*.025)+i*.618)%1
  const x=(i*45.71+Math.sin(t*.85+i)*6+width)%width
  const y=top+height*(.04+(i*.373)%1*.89)+Math.sin(t*1.2+i)*1.4
  const size=(tall?4:8)+(tall?6:13)*Math.sin(phase*Math.PI)
  const light=g.createLinearGradient(x,y,x+size,y)
  light.addColorStop(0,'#ffdfaf00')
  light.addColorStop(.5,'#ffdfaf')
  light.addColorStop(1,'#ffdfaf00')
  g.fillStyle=light
  g.globalAlpha=.42*Math.sin(phase*Math.PI)**3
  g.fillRect(x,y,size,.85)
 }
 g.restore()
}

// A small, repeating noise field keeps the vapor continuous between frames.
let steamField
function createSteamField(){
 const canvas=document.createElement('canvas')
 canvas.width=144
 canvas.height=128
 const ctx=canvas.getContext('2d')
 const pixels=ctx.createImageData(canvas.width,canvas.height)
 const noise=new Float32Array(64*64)
 let seed=119
 for(let i=0;i<noise.length;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  noise[i]=seed/4294967296
 }
 function sample(x,y){
  const a=Math.floor(x),b=Math.floor(y)
  let u=x-a,v=y-b
  u=u*u*(3-2*u)
  v=v*v*(3-2*v)
  const top=(b&63)*64,bottom=((b+1)&63)*64
  const left=a&63,right=(a+1)&63
  return (noise[top+left]*(1-u)+noise[top+right]*u)*(1-v)+
   (noise[bottom+left]*(1-u)+noise[bottom+right]*u)*v
 }
 const bending=document.createElement('canvas')
 return {canvas,ctx,pixels,sample,bending}
}

function steam(g,tall,time){
 const [lx,ly]=tall?[42,408]:[110,134]
 canopyShadow(g,lx,ly,tall?74:127,40,time*.77)
 const [cx,cy]=tall?[14,252]:[26,21]
 glow(g,cx,cy,43,'#ffcc86',.09+.25*Math.sin(time*.67)**2)
 const [sx,sy]=tall?[38,375]:[97,119]
 glow(g,sx,sy,54,'#ffb777',.1+.25*Math.sin(time*.9)**2)
 if(tall)sunbeams(g,time,0,263,.75,98,16)
 else sunbeams(g,time,1,30,.51,130,19)
 if(!steamField)steamField=createSteamField()
 const {canvas,ctx,pixels,sample,bending}=steamField
 const data=pixels.data
 const rise=time*16
 const xCenter=tall?61:148
 const base=tall?293:49
 const heightLimit=tall?73:49
 const width=52
 const source=motionCrop(g,'steam',xCenter-width/2,base-heightLimit,width,heightLimit)
 // Bend the vapor already in the photograph. The cup and the outer edges stay still.
 if(bending.width!==source.width||bending.height!==source.height){
  bending.width=source.width
  bending.height=source.height
 }
 const warp=bending.getContext('2d')
 warp.clearRect(0,0,bending.width,bending.height)
 for(let row=0;row<source.height;row++){
  const fraction=1-row/source.height
  const height=fraction*heightLimit
  const wave=sample(9,height*.066-time*.9)-.5
  const displacement=wave*11*Math.min(1,height*.11)*(tall?Math.min(1,(1-fraction)*5):1)
  const shift=displacement*source.width/width
  warp.drawImage(source,0,row,source.width,1,shift,row,source.width,1)
 }
 warp.globalCompositeOperation='destination-in'
 const mask=warp.createLinearGradient(0,0,bending.width,0)
 mask.addColorStop(0,'#ffffff00')
 mask.addColorStop(.27,'#ffffff20')
 mask.addColorStop(.44,'#ffffffd9')
 mask.addColorStop(.56,'#ffffffd9')
 mask.addColorStop(.73,'#ffffff20')
 mask.addColorStop(1,'#ffffff00')
 warp.fillStyle=mask
 warp.fillRect(0,0,bending.width,bending.height)
 warp.globalCompositeOperation='source-over'
 g.drawImage(bending,xCenter-width/2,base-heightLimit,width,heightLimit)
 for(let row=0;row<canvas.height;row++){
  const height=1-row/canvas.height
  const y=height*78-rise
  const spread=9+height*23
  const fade=Math.min(1,height*12,(1-height)*4)
  const drift=(sample(5,y*.048)-.5)*19*height
  for(let col=0;col<canvas.width;col++){
   const x=(col/canvas.width-.5)*88-drift
   const index=(row*canvas.width+col)*4
   if(Math.abs(x)>spread*1.65){data[index+3]=0;continue}
   const u=x+(sample(x*.055+17,y*.055)-.5)*14
   const v=y+(sample(x*.07,y*.07+22)-.5)*12
   const billow=sample(u*.085,v*.085)
   const detail=sample(u*.19+8,v*.19)*.24+sample(x*.4,y*.4)*.08
   const density=Math.max(0,billow*.68+detail-.31)
   const falloff=Math.exp(-1.7*x*x/(spread*spread))
   data[index]=244
   data[index+1]=226
   data[index+2]=208
   data[index+3]=Math.min(86,185*density*falloff*fade)
  }
 }
 ctx.putImageData(pixels,0,0)
 const x=xCenter,y=base
 g.globalCompositeOperation='screen'
 g.drawImage(canvas,x-44,y-78,88,78)
}

function blackHole(g,tall,t){
 const [cx,cy]=tall?[78,290]:[492,81]
 starField(g,t,tall?[0,0,117,172]:[0,0,247,92])
 glow(g,cx,cy,tall?74:125,'#ff981e',.06+.16*Math.sin(t*.8)**2)
 g.save()
 g.translate(cx,cy)
 g.rotate(tall?-.6:-.23)
 const rx=tall?62:138,ry=tall?13:15
 g.translate(0,tall?4:9)
 for(let i=0;i<42;i++){
  const a=t*.88+i*2.4
  const r=.72+.38*Math.sin(i*1.81)**2
  const strength=Math.sin(a*1.5+i)**2
  const x=rx*r*Math.cos(a),y=ry*r*Math.sin(a)
  if(y<0&&Math.abs(x)<(tall?34:65))continue
  glow(g,x,y,6+strength*9,'#ffb048',strength*.53)
  g.fillStyle='rgba(255,221,135,'+strength*.72+')'
  g.fillRect(x,y,4+strength*8,.75)
 }
 g.restore()
 g.translate(cx,cy)
 g.rotate(tall?-.6:-.23)
 g.scale(tall?40:64,tall?34:60)
 const shade=g.createRadialGradient(0,0,0,0,0,1)
 shade.addColorStop(0,'#080500b3')
 shade.addColorStop(.62,'#08050094')
 shade.addColorStop(1,'#08050000')
 g.fillStyle=shade
 g.fillRect(-1,-1,2,1.1)
 for(let i=0;i<4;i++){
  const a=t*.65+i*Math.PI/2
  glow(g,Math.cos(a),Math.sin(a),.34,'#ffae49',.48)
 }
}
function pumpkinLight(g,tall,t){
 const [cx,cy]=tall?[64,249]:[314,96]
 mistBank(g,cx,cy,tall?68:155,36,t*1.17,false,[184,163,204])
 const flicker=.49+.15*Math.sin(t*3.2)+.14*Math.sin(t*6.6)+.06*Math.cos(t*9.7)
 const holes=tall?[[49,288,11],[81,286,11],[65,301,9],[65,315,23]]:[[137,75,12],[176,75,12],[158,85,8],[154,100,24]]
 holes.forEach(([x,y,r])=>glow(g,x,y,r,'#ffbc32',flicker))
 const [x,y]=tall?[64,341]:[151,132]
 g.save()
 g.translate(x,y)
 g.scale(1,.22)
 glow(g,0,0,42,'#ff9b27',flicker*.75)
 g.restore()
 windFall(g,t*.8,tall?[18,160,96,104]:[28,0,104,121],5,'rust')
}

// Cache the original crop once per orientation. Only the selected area is redrawn.
const originalCrops=new Map()
function motionCrop(g,key,x,y,w,h){
 const scale=g.getTransform().a
 const id=key+':'+scale
 if(!originalCrops.has(id)){
  const c=document.createElement('canvas')
  c.width=Math.ceil(w*scale)
  c.height=Math.ceil(h*scale)
  c.getContext('2d').drawImage(g.canvas,x*scale,y*scale,w*scale,h*scale,0,0,c.width,c.height)
  originalCrops.set(id,c)
 }
 return originalCrops.get(id)
}
function ellipseClip(g,x,y,rx,ry,angle=0){
 g.beginPath()
 g.ellipse(x,y,rx,ry,angle,0,Math.PI*2)
 g.clip()
}
function recordPlayer(g,tall,t){
 const x=tall?10:441,y=tall?327:65
 const rx=tall?35:38,ry=tall?12:9
 // Rotate a dark printed band without moving the spindle or the light reflected on the grooves.
 g.save()
 g.translate(x,y)
 g.scale(1,ry/rx)
 g.rotate(t*2.95)
 g.fillStyle='#190905a8'
 g.beginPath()
 g.arc(0,0,rx*.92,-.74,.74)
 g.arc(0,0,rx*.55,.74,-.74,true)
 g.fill()
 g.restore()
}

// Keep the two supports and axle in front of the wheel. The cars hang from
// separate pivots, so the passengers keep facing up throughout the rotation.
const parkWheels=new Map()
function parkWheel(g,tall,x,y,r){
 const crop=motionCrop(g,'park-wheel'+tall,x-r-22,y-r-22,2*r+44,2*r+44)
 const size=2*r+44,center=size/2
 const layer=document.createElement('canvas')
 layer.width=layer.height=size*2
 const ctx=layer.getContext('2d')
 ctx.scale(2,2)
 ctx.drawImage(crop,0,0,size,size)
 const image=ctx.getImageData(0,0,layer.width,layer.height)
 const data=image.data
 const mask=new Uint8Array(layer.width*layer.height)
 const support=new Path2D()
 const poles=tall?[[-7,1,-35,68],[7,1,39,76]]:[[-5,1,-29,57],[6,1,32,58]]
 for(const [ax,ay,bx,by] of poles){
  support.moveTo(center+ax-6,center+ay)
  support.lineTo(center+ax+6,center+ay)
  support.lineTo(center+bx+6,center+by)
  support.lineTo(center+bx-6,center+by)
  support.closePath()
 }
 support.moveTo(center+10,center)
 support.arc(center,center,10,0,Math.PI*2)
 const cabins=tall?[[66,216],[94,226],[109,253],[108,284],[91,305],[65,314],[42,303],[27,284],[24,254],[40,225]]:
  [[496,16],[532,23],[554,48],[553,79],[529,103],[504,111],[478,102],[453,81],[448,50],[458,25]]
 const supportImage=ctx.createImageData(layer.width,layer.height)
 const cabinMask=new Path2D()
 for(const [px,py] of cabins)cabinMask.rect(center+px-x-15,center+py-y-14,30,27)
 for(let i=0;i<mask.length;i++){
  const u=i%layer.width/2,v=Math.floor(i/layer.width)/2
  const dx=u-center,dy=v-center
  const distance=Math.hypot(dx,dy)
  const a=i*4
  const onSupport=ctx.isPointInPath(support,u*2,v*2)
  const pole=tall?data[a+2]>data[a]*1.35:data[a]>data[a+2]*1.35
  if(onSupport&&(distance<10||dy>4&&pole)){
   supportImage.data.set(data.subarray(a,a+4),a)
  }
  if(dy>r+16||dy>r-3&&Math.abs(dx)>27)continue
  if(!tall&&dy<24&&dx<-34){
   const row=Math.floor(i/layer.width)
   const before=(row*layer.width+2)*4
   const sky=(Math.max(45,row-39)*layer.width+12)*4
   const fade=Math.min(1,Math.max(0,(dx+72)/9),Math.max(0,(24-dy)/7))
   const nearSky=Math.min(1,Math.max(0,(dy+17)/18))
   for(let c=0;c<3;c++){
    const color=data[before+c]*(1-nearSky)+data[sky+c]*nearSky
    data[a+c]=data[a+c]*(1-fade)+color*fade
   }
   if(dx<-47)continue
  }
  if(distance<r+21&&dy<-r*.28&&(!tall||data[a]>111||data[a+1]>123||data[a+2]>183)){
   if(!tall){
    const sky=(Math.floor(i/layer.width)*layer.width+3)*4
    const f=Math.min(1,Math.max(0,(distance-r-16)/5))
    for(let j=0;j<3;j++)data[a+j]=data[sky+j]*(1-f)+data[a+j]*f
    if(distance>r+5)continue
   }
   mask[i]=1
  }
  if(distance>r+9&&!ctx.isPointInPath(cabinMask,u*2,v*2))continue
  // Retain the scenery between the spokes, including the distant track.
  const red=data[a],green=data[a+1],blue=data[a+2]
  if(distance<r+9&&distance>r-7||distance<13||ctx.isPointInPath(cabinMask,u*2,v*2)||
     red>131&&green>85&&blue<red*.97||red>155&&green>136||onSupport)mask[i]=1
 }
 const sizePx=layer.width
 for(let pass=0;pass<70;pass++){
  const next=[]
  for(let i=sizePx;i<mask.length-sizePx;i++){
   if(!mask[i])continue
   const a=i*4
   let count=0,red=0,green=0,blue=0
   for(const n of [i-1,i+1,i-sizePx,i+sizePx]){
    if(mask[n]||!data[n*4+3])continue
    red+=data[n*4]
    green+=data[n*4+1]
    blue+=data[n*4+2]
    count++
   }
   if(!count)continue
   data[a]=red/count
   data[a+1]=green/count
   data[a+2]=blue/count
   data[a+3]=255
   next.push(i)
  }
  if(!next.length)break
  for(const i of next)mask[i]=0
 }
 // Soften the filled gaps to match the focus of the scenery behind the wheel.
 ctx.putImageData(image,0,0)
 ctx.save()
 ctx.filter='blur(3px)'
 ctx.beginPath()
 ctx.arc(center,center,r+12,0,Math.PI*2)
 ctx.clip()
 ctx.drawImage(layer,0,0,size,size)
 ctx.restore()
 const frame=document.createElement('canvas')
 frame.width=frame.height=layer.width
 frame.getContext('2d').putImageData(supportImage,0,0)
 return {layer,frame,size}
}

function parkCabin(g,x,y,color){
 g.save()
 g.translate(x,y)
 g.fillStyle='#efe6cc'
 g.fillRect(-.9,-1,1.8,4)
 g.fillStyle='#1b1621'
 g.fillRect(-9,3,18,8)
 g.fillStyle='#fff4c528'
 g.fillRect(-7,4,14,5)
 g.fillStyle=color
 g.fillRect(-11,1,22,3)
 g.fillRect(-9,4,2,6)
 g.fillRect(7,4,2,6)
 g.fillRect(-10,9,20,5)
 g.fillStyle='#ffffff67'
 g.fillRect(-11,1,22,1)
 g.fillRect(-10,9,20,1)
 for(let j=-8;j<=8;j+=4){
  g.fillStyle='#00000037'
  g.fillRect(j,10,1,4)
 }
 g.fillStyle='#21102e6a'
 g.fillRect(-9,13,18,1.5)
 g.fillRect(-10,10,4,4)
 g.fillStyle='#ffffff4d'
 g.fillRect(7,4,1,5)
 g.restore()
}

function wheel(g,tall,t){
 const x=tall?70:506,y=tall?258:51,r=tall?45:50
 if(!parkWheels.has(tall))parkWheels.set(tall,parkWheel(g,tall,x,y,r))
 const {layer,frame,size}=parkWheels.get(tall)
 const colors=['#e6422e','#205eb2','#ffbb20','#be2727','#205693','#f5a921','#43a538','#da3125','#1c8a66','#facc36']
 g.save()
 g.translate(x,y)
 g.drawImage(layer,-size/2,-size/2,size,size)
 const angle=t*.14
 g.rotate(angle)
 g.lineCap='round'
 for(let i=0;i<10;i++){
  g.rotate(Math.PI/5)
  g.strokeStyle='#734c32'
  g.lineWidth=5
  g.beginPath()
  g.moveTo(0,0)
  g.lineTo(r,0)
  g.stroke()
  g.strokeStyle='#f3ddbd'
  g.lineWidth=3
  g.stroke()
  for(let j=12;j<r-2;j+=7){
   g.fillStyle=j%2?'#d6843a':'#fbf5df'
   g.fillRect(j,-1.6,2.8,3.2)
  }
 }
 g.strokeStyle='#704a37'
 g.lineWidth=5
 g.beginPath()
 g.arc(0,0,r,0,Math.PI*2)
 g.stroke()
 g.lineWidth=3.6
 g.strokeStyle='#f2dcbf'
 g.stroke()
 g.setLineDash([3,4])
 g.lineWidth=2
 g.strokeStyle='#fff7e2'
 g.stroke()
 g.setLineDash([])
 g.rotate(-angle)
 for(let i=0;i<10;i++){
  const a=angle+Math.PI*i/5-Math.PI/2
  parkCabin(g,Math.cos(a)*(r-4),Math.sin(a)*(r-4),colors[i])
 }
 g.drawImage(frame,-size/2,-size/2,size,size)
 g.restore()
 const water=tall?[69,434,51,65]:[169,130,162,24]
 sweepLight(g,'park-reflection'+tall,water,t,'glass',.12,17,true)
 const lights=tall?[[25,344,12],[74,360,9],[88,394,9]]:[[409,99,12],[601,102,16],[267,94,9]]
 softLights(g,lights,'#ffe483',t)
}

function snowLamp(g,x,y,t){
 const pulse=.5+.5*Math.sin(t*1.16)
 glow(g,x,y,39,'#ffad58',.2+.43*pulse)
 glow(g,x,y,12,'#fff6cb',.22+.56*pulse)
 for(let i=0;i<32;i++){
  const phase=(t*.39+i*.618)%1
  const dx=x+Math.sin(i*3.7+t*.96)*26
  const dy=y+phase*76-12
  const a=Math.sin(phase*Math.PI)**2
  glow(g,dx,dy,3.6,'#ffe9c4',a*.64)
  g.fillStyle='rgba(255,240,216,'+a+')'
  g.fillRect(dx,dy,1.3,1.3)
 }
}

const clearSkies=new Map()
function fireworkSky(g,tall){
 if(clearSkies.has(tall))return clearSkies.get(tall)
 const sky=motionCrop(g,'fireworkSky',tall?0:361,tall?155:0,tall?120:16,tall?66:108)
 const canvas=document.createElement('canvas')
 canvas.width=tall?120:180
 canvas.height=tall?139:110
 const ctx=canvas.getContext('2d')
 ctx.drawImage(sky,0,0,canvas.width,canvas.height)
 const image=ctx.getImageData(0,0,canvas.width,canvas.height)
 for(let y=0;y<canvas.height;y++){
  for(let x=0;x<canvas.width;x++){
   const fade=Math.min(1,tall?y/15:1,(canvas.height-y)/16,tall?1:x/37,tall?1:(canvas.width-x)/37)
   image.data[(y*canvas.width+x)*4+3]=255*fade*fade*(3-2*fade)
  }
 }
 ctx.putImageData(image,0,0)
 clearSkies.set(tall,canvas)
 return canvas
}

function firework(g,tall,t){
 const x=tall?59:470,y=tall?280:62
 const r=tall?55:54
 const phase=t%5.6/5.6
 const age=Math.max(0,(phase-.18)/.82)
 const radius=r*(1-Math.exp(-age*6))
 const visibility=Math.min(1,age*13)*(1-age)**1.6
 const [fx,fy]=tall?[58,398]:[468,147]
 floorLight(g,t,fx,fy,tall?24:42,tall?42:6,'#ffaf67',visibility)
 const [sx,sy]=tall?[48,318]:[319,63]
 glow(g,sx,sy,68,'#ff9d6e',visibility*.17)
 const sky=fireworkSky(g,tall)
 g.drawImage(sky,tall?0:x-90,tall?209:0,tall?120:180,tall?139:110)
 if(phase<.18){
  const py=y+(1-phase/.18)*(tall?75:55)
  const trail=g.createLinearGradient(0,py,0,py+25)
  trail.addColorStop(0,'#ffeba1')
  trail.addColorStop(1,'#ffb43b00')
  g.fillStyle=trail
  g.fillRect(x-1,py,2,25)
  glow(g,x,py,7,'#ffcc72',.9)
 }
 glow(g,x,y,39,'#ffad6f',visibility*.27)
 glow(g,x,y,16,'#fff1c1',visibility*Math.exp(-age*11))
 const bursts=tall?[[25,223],[96,194]]:[[303,43],[396,62]]
 for(const [k,[bx,by]] of bursts.entries()){
  const time=(phase+k*.37+.65)%1
  const radius=26*(1-Math.exp(-time*7))
  const opacity=Math.sin(time*Math.PI)**2
  glow(g,bx,by,32,k?'#ffd396':'#ec90c5',opacity*.48)
  for(let i=0;i<56;i++){
   const a=i*2.4
   const d=radius*(.38+.62*Math.sin(i*13.718+Math.sin(i*4.56))**2)
   const dx=Math.sin(a)*d,dy=Math.cos(a)*d+time*time*19
   g.strokeStyle=k?'#fff2ac':'#ffbdd6'
   g.globalAlpha=opacity*(.5+.5*Math.sin(t*5+i)**2)
   g.lineWidth=.86
   g.beginPath()
   g.moveTo(bx+dx*.73,by+dy*.73)
   g.lineTo(bx+dx,by+dy)
   g.stroke()
   glow(g,bx+dx,by+dy,3.1,k?'#ffce77':'#ffa5c6',.78)
  }
 }
 g.globalAlpha=1
 for(let i=0;i<87;i++){
  const a=i*2.39996
  const d=radius*(.25+.75*Math.sin(i*13.71+Math.sin(i*7.73))**2)
  const dx=Math.cos(a)*d,dy=Math.sin(a)*d+phase*phase*18
  g.strokeStyle=i%3?'#ffd189':'#ff8b81'
  g.globalAlpha=visibility*(.65+.35*Math.sin(i+t*6)**2)
  g.lineWidth=1.12
  g.beginPath()
  g.moveTo(x+dx*.64,y+dy*.64)
  g.quadraticCurveTo(x+dx*.95,y+dy*.83,x+dx,y+dy)
  g.stroke()
  glow(g,x+dx,y+dy,2.7,'#ffcf9a',.53)
 }
}

function jellyfish(g,tall,t){
 const jelly=tall?[[75,213,39,50],[65,110,32,29],[37,321,34,32]]:
  [[321,71,67,67],[186,47,47,42],[440,116,39,37]]
 for(const [i,[x,y,rx,ry]] of jelly.entries()){
  const crop=motionCrop(g,'jelly'+tall+i,x-rx,y-ry,2*rx,2*ry)
  const sway=Math.sin(t*1.48+i*1.74)
  const layer=lightLayer(rx*2,ry*2)
  layer.clearRect(0,0,rx*2,ry*2)
  layer.save()
  layer.translate(rx,ry)
  layer.scale(1+.079*sway,1-.056*sway)
  layer.drawImage(crop,-rx,-ry,2*rx,2*ry)
  layer.restore()
  layer.save()
  layer.scale(rx,ry)
  const fade=layer.createRadialGradient(1,1,.58,1,1,1)
  fade.addColorStop(0,'#fff')
  fade.addColorStop(1,'#fff0')
  layer.globalCompositeOperation='destination-in'
  layer.fillStyle=fade
  layer.fillRect(0,0,2,2)
  layer.restore()
  g.drawImage(layer.canvas,x-rx,y-ry,2*rx,2*ry)
  glow(g,x,y,rx*.95,'#6ceeff',.2+.17*sway)
 }
 const area=tall?[0,40,120,383]:[59,0,499,154]
 bubbles(g,t,area,29)
}

// Local highlights only. The photograph stays fixed underneath each effect.
function softLights(g,points,color,time){
 for(const [x,y,r] of points){
  const pulse=.5+.5*Math.sin(time*1.23+x*.07+y*.15)
  glow(g,x,y,r*1.3,color,.09+.39*pulse)
 }
}

function fireflies(g,area,time,count){
 const [x,y,w,h]=area
 for(let i=0;i<count;i++){
  const phase=(time*.11+i*.37)%1
  const px=x+((i*47.73)%w)+Math.sin(time*.56+i)*5
  const py=y+((i*25.39)%h)+Math.cos(time*.49+i*2)*4
  const light=Math.sin(phase*Math.PI)**2
  glow(g,px,py,6,'#ffe689',light*.45)
  g.fillStyle='rgba(255,244,192,'+light*.84+')'
  g.beginPath()
  g.arc(px,py,.8,0,Math.PI*2)
  g.fill()
 }
}

function nightCabin(g,tall,t){
 const [lx,ly]=tall?[43,348]:[553,43]
 const [fx,fy]=tall?[57,386]:[494,113]
 for(let i=0;i<3;i++){
  const phase=(t*.29+i/3)%1
  const dx=lx-phase*21+Math.sin(t+i)*4
  const dy=ly-15-phase*34
  g.save()
  g.globalAlpha=Math.sin(phase*Math.PI)
  mistBank(g,dx,dy,11+phase*11,19,t*1.3+i,true)
  g.restore()
 }
 glow(g,fx,fy,37,'#ffc65d',.13+.38*Math.sin(t*1.2)**2)
 const leaves=tall?[0,247,57,57]:[384,0,132,52]
 bendPatch(g,'cabin-tree',leaves,t,2.4,true)
 const [cx,cy]=tall?[57,351]:[514,85]
 glow(g,cx,cy,42,'#ffb854',.12+.44*Math.sin(t*.82)**2)
 const [x,y]=tall?[31,331]:[556,49]
 mistBank(g,x-9,y-15,22,22,t*1.7,true)
 const [sx,sy]=tall?[86,124]:[355,38]
 shootingStar(g,sx,sy,t,7.4,tall?60:170)
 const windows=tall?[[62,355,11],[76,353,9],[53,341,7]]:
  [[501,88,13],[514,88,8],[550,88,10],[497,63,8]]
 softLights(g,windows,'#ffd47a',t)
 const stars=tall?[[20,80],[78,122],[49,175],[90,202],[22,236]]:
  [[85,32],[165,37],[213,50],[302,23],[363,58],[408,76]]
 for(const [x,y] of stars){
  const pulse=Math.max(0,Math.sin(t*1.1+x*.34))**2
  glow(g,x,y,8,'#baddff',pulse*.64)
  spark(g,x,y,2.7,pulse*.85)
 }
}

function mushroomForest(g,tall,t){
 const area=tall?[1,372,111,39]:[215,121,229,27]
 flowingTexture(g,'mushroom-water',area,t*.56,1.8)
 const [ax,ay]=tall?[57,205]:[544,32]
 const [bx,by]=tall?[78,347]:[429,129]
 const power=.5+.5*Math.sin(t*1.04)
 glow(g,ax,ay,38,'#ffa3ff',.13+.36*power)
 floorLight(g,t,bx,by,19,tall?17:10,'#83eaff',power)
 const [x,y]=tall?[40,215]:[537,43]
 glow(g,x,y,63,'#ff9cf6',.14+.46*Math.sin(t*.96)**2)
 const [cx,cy]=tall?[85,311]:[349,112]
 fallingWater(g,t,tall?[[78,316,21,28],[61,352,17,26]]:[[334,111,29,16],[432,112,32,22]])
 reflectedLight(g,t,tall?[15,373,86,53]:[280,135,212,19],'#91daffb0')
 mistBank(g,cx,cy,40,23,t*1.8,false)
 const lights=tall?[[45,197,23],[68,250,12],[49,444,15],[21,387,11]]:
  [[548,49,30],[467,66,19],[160,79,8],[425,91,10]]
 softLights(g,lights,'#ffbaff',t)
 fireflies(g,tall?[17,142,82,160]:[320,30,238,84],t,12)
}

function glassDrops(g,t,panes,count){
 for(const [i,[x,y,w,h]] of panes.entries()){
  g.save()
  clipArea(g,x,y,w,h)
  for(let j=0;j<count;j++){
   const phase=(t*(.09+j%5*.025)+j*.618+i*.36)%1
   const px=x+((j*37.7+i*17)%w)+Math.sin(j+phase*5)*.8
   const py=y+phase*h
   const alpha=Math.sin(phase*Math.PI)**.7
   const length=7+j%4*4
   const line=g.createLinearGradient(0,py-length,0,py)
   line.addColorStop(0,'#eaf8ff00')
   line.addColorStop(1,'#eaf8ff84')
   g.globalAlpha=alpha
   g.fillStyle=line
   g.fillRect(px,py-length,.85,length)
   g.fillStyle='#c3e3e77a'
   g.beginPath()
   g.ellipse(px,py,1.1,1.8,0,0,Math.PI*2)
   g.fill()
   g.fillStyle='#faffffce'
   g.fillRect(px-.4,py+.65,.9,.9)
  }
  g.restore()
 }
}

// Drops cling, then slide. Refract the underlying pane without crossing the mullions.
function paneRain(g,key,t,panes,count){
 panes.forEach(([x,y,w,h],i)=>{
  const src=motionCrop(g,key+i,x,y,w,h)
  g.save()
  clipArea(g,x,y,w,h)
  for(let j=0;j<count;j++){
   const seed=j+i*13
   const f=(t*(.092+.034*(seed%5))+seed*.618)%1
   const px=2+(w-4)*(seed*.75488%1)+Math.sin(7*f+seed)*.64
   const py=(f-.071*Math.sin(4*Math.PI*f))*h
   const r=.58+.24*(seed%4)
   g.globalAlpha=Math.min(.94,10*f,9*(1-f))
   const trail=g.createLinearGradient(0,y+py-15*r,0,y+py)
   trail.addColorStop(0,'#c9eaff00')
   trail.addColorStop(1,'#b5d7e899')
   g.fillStyle=trail
   g.fillRect(x+px-.31,y+py-15*r,.62,15*r)
   g.save()
   g.beginPath()
   g.ellipse(x+px,y+py,r,r*1.47,0,0,Math.PI*2)
   g.clip()
   g.drawImage(src,(px-r*.68)*src.width/w,(py-r)*src.height/h,1.36*r*src.width/w,2*r*src.height/h,
    x+px-r,y+py-r*1.5,2*r,3*r)
   g.fillStyle='#0e233d62'
   g.fillRect(x+px-r,y+py-r*1.5,r*2,r*1.6)
   g.fillStyle='#e3f5ffde'
   g.fillRect(x+px-r*.74,y+py+.36*r,r*1.33,r*.61)
   g.restore()
  }
  g.restore()
 })
}
function greenhouse(g,tall,t){
 const ferns=tall?[[39,172,38,63],[78,182,35,58],[1,298,50,42]]:
  [[204,0,41,48],[278,0,43,48],[363,58,41,54],[557,47,42,66]]
 breezeTips(g,'rain-fern',tall,t*.84,ferns,2.1,true)
 const panes=tall?[[54,75,34,27],[35,120,26,24],[89,104,28,39],[74,247,39,24],[36,248,24,19]]:
  [[254,22,24,100],[290,54,54,67],[354,25,30,31],[478,19,30,42],[526,18,29,31]]
 paneRain(g,'conservatory'+tall,t,panes,12)
 const [x,y]=tall?[102,280]:[438,105]
 glow(g,x,y,17,'#ffb155',.29+.11*Math.sin(t*3.51)+.09*Math.sin(t*5.22))
}

function snowVillage(g,tall,t){
 const cabins=tall?[[32,230],[66,206],[80,194]]:[[413,73],[461,47],[487,28]]
 for(const [i,[x,y]] of cabins.entries()){
  const size=tall?15:19
  const area=[x-size*.5,y-size*.52,size,size]
  bendPatch(g,'gondola'+i,area,t*.67+i*.42,2.8,true)
  glow(g,x,y,6,'#ffd679',.24+.45*Math.sin(t*1.11+i)**2)
 }

 const [cx0,cy0]=tall?[65,299]:[327,88]
 mistBank(g,cx0,cy0,tall?52:112,25,t*1.17,false,[208,228,255])
 const [sx,sy]=tall?[57,363]:[528,99]
 glow(g,sx,sy,54,'#ffb761',.18+.41*Math.sin(t*1.14)**2)
 const [cx,cy]=tall?[56,323]:[537,33]
 mistBank(g,cx-8,cy-14,28,23,t*1.65,true)
 const [fx,fy]=tall?[78,417]:[524,139]
 glow(g,fx,fy,37,'#ffd282',.15+.32*Math.sin(t*.94)**2)
 falling(g,t*1.3,tall?[0,252,120,180]:[238,10,356,133],22,'snow')
 falling(g,t,tall?[0,90,120,257]:[132,0,490,115],tall?33:48,'snow')
 softLights(g,tall?[[76,320,12],[43,333,12],[60,354,12]]:
  [[522,73,10],[559,70,10],[540,106,12],[313,97,8]],'#ffd071',t)
}

// Passing clouds modulate the light between the objects in the scene.
function sunbeams(g,t,x,y,angle,length,width){
 g.save()
 g.translate(x,y)
 g.rotate(angle)
 // Feather the sides as well as the ends of each shaft of light.
 for(let i=0;i<4;i++){
  const offset=(i-1.5)*width*.48+Math.sin(t*.76+i)*width*.15
  const brightness=.17+.13*Math.sin(t*1.09+i*1.2)
  g.save()
  g.translate(length*.47,offset*.55)
  g.rotate(Math.atan2(offset*.76,length))
  g.scale(length*.53,width*.38)
  glow(g,0,0,1,'#ffde9c',brightness)
  g.restore()
 }
 g.restore()
}

function bambooLanterns(g,tall,t){
 const leaves=tall?[[16,8,98,87],[20,141,74,77]]:[[70,0,102,69],[181,0,93,56],[314,3,69,66]]
 for(const [i,area] of leaves.entries())bendPatch(g,'bamboo-leaf'+tall+i,area,t+i*1.25,3.7,true)
 if(tall)sunbeams(g,t,82,188,1.85,139,29)
 else sunbeams(g,t,457,2,2.14,180,37)
 falling(g,t*.86,tall?[4,124,94,220]:[117,0,330,148],tall?11:16,'leaf')
 const lamps=tall?[[31,322,14],[88,296,8]]:[[576,64,15],[498,72,9],[397,91,7]]
 for(const [i,[x,y,r]] of lamps.entries()){
  const flicker=.5+.26*Math.sin(t*2.2+i)+.17*Math.sin(t*5.9-i)
  glow(g,x,y,r*1.86,'#ffb550',.21+.42*flicker)
  glow(g,x,y,r,'#fff2bc',.32+.49*flicker)
 }
}

function lakesideCamp(g,tall,t){
 const shore=tall?[[0,277],[119,277],[119,358],[105,359],[96,326],[81,323],[76,310],[0,328]]:
  [[0,93],[404,93],[407,121],[312,123],[268,135],[196,152],[0,154]]
 shoreRipples(g,'camp-cove'+tall,shore,t*.74,1.64)
 const [x,y]=tall?[96,406]:[470,102]
 const power=.52+.14*Math.sin(t*3.3)+.09*Math.sin(t*5.93)+.05*Math.sin(t*9.5)
 glow(g,x,y,18,'#ffb44a',power)
 g.save()
 g.translate(x,y+11)
 g.scale(1,.28)
 glow(g,0,0,29,'#ffb343',power*.61)
 g.restore()
 const [cx,cy]=tall?[65,148]:[391,23]
 mistBank(g,cx,cy,tall?72:114,21,t*.72,false,[247,183,151])
 skyFlock(g,t,tall?[6,101,105,63]:[287,8,166,24],4,'#423945',15)
}

function convenienceStore(g,tall,t){
 const road=tall?[[4,436],[117,402],[120,499],[0,499]]:[[140,140],[351,128],[570,135],[640,144],[640,154],[140,154]]
 shoreRipples(g,'store-puddle'+tall,road,t*.83,.58)
 const [lx,ly]=tall?[36,235]:[376,24]
 g.save()
 for(let i=0;i<124;i++){
  const near=i%3===0
  const depth=.5+.5*Math.sin(i*13.17)
  const f=(t*(near?.97:.62)*(.72+depth*.61)+i*.618)%1
  const px=(i*.75488%1)*(tall?146:681)-f*24
  const py=f*(tall?(near?499:275):(near?154:127))
  if(!near&&!tall&&px>408)continue
  const intensity=Math.exp(-Math.hypot(px-lx,py-ly)/38)
  g.globalAlpha=Math.min(f*9,(1-f)*10,1)*(.13+intensity*.61+(near?.16:0))
  g.fillStyle='#b5eaff'
  const len=near?7:4
  for(let k=0;k<len;k++)g.fillRect(Math.floor(px-k*.23),Math.floor(py+k),1,1)
 }
 g.restore()
 const pools=tall?[[54,430],[76,452],[24,472],[88,485],[91,418]]:[[289,143],[378,139],[463,148],[570,143],[606,149]]
 pools.forEach(([x,y],i)=>{
  const f=(t*(.68+i*.061)+.618*i)%1
  const r=1+f*(6+i)
  g.strokeStyle='rgba(147,238,255,'+(.59*(1-f))+')'
  g.lineWidth=.67
  g.beginPath()
  g.ellipse(x,y,r,r*.23,0,0,Math.PI*2)
  g.stroke()
 })
}

function neonMarket(g,tall,t){
 const canopy=tall?[11,250,96,43]:[437,3,103,53]
 bendPatch(g,'market-fabric'+tall,canopy,t,2.9,true)
 sweepLight(g,'market-path'+tall,tall?[0,367,120,132]:[201,118,410,36],t,'glass',.25,21)
 const lights=tall?[[10,299,22],[44,325,14],[74,333,11],[96,336,10]]:
  [[567,43,26],[542,64,14],[520,70,14],[458,80,14],[436,77,13]]
 for(const [i,[x,y,r]] of lights.entries()){
  const pulse=.35+.32*Math.sin(t*1.6+i*.93)
  glow(g,x,y,r,'#ff56d1',pulse)
  glow(g,x,y,r*.55,'#ffabf2',pulse*.64)
 }
 falling(g,t,tall?[7,226,110,124]:[345,0,263,108],tall?14:23,'petal')
}

function mushroomTrail(g,tall,t){
 const leaves=tall?[0,76,117,98]:[149,1,163,38]
 bendPatch(g,'mushroom-trees',leaves,t*.72,3.4,true)
 const [ax,ay]=tall?[44,251]:[356,67]
 const [lx,ly]=tall?[80,343]:[475,83]
 glow(g,ax,ay,41,'#ffb85e',.11+.26*Math.sin(t*.92)**2)
 glow(g,lx,ly,25,'#ffdd7a',.21+.44*Math.sin(t*1.39)**2)
 const [px,py]=tall?[19,264]:[566,23]
 mistBank(g,px,py-13,19,21,t*1.66,true)
 const [x,y]=tall?[53,343]:[506,81]
 glow(g,x,y,51,'#ffb65d',.15+.4*Math.sin(t*1.2)**2)
 const [cx,cy]=tall?[36,279]:[426,26]
 mistBank(g,cx,cy-14,22,20,t*1.8,true)
 if(!tall)fallingWater(g,t,[[240,119,19,18]])
 const [fx,fy]=tall?[61,403]:[239,143]
 glow(g,fx,fy,23,'#ffe0a2',.16+.43*Math.sin(t*1.3)**2)
 fireflies(g,tall?[13,79,91,214]:[15,37,337,72],t,15)
 softLights(g,tall?[[38,347,13],[63,358,14],[80,356,10]]:
  [[508,78,13],[551,76,9],[473,75,9]],'#ffe084',t)
}

// Flakes cross the whole field of view. Far snow stays behind the brightest shop fronts.
function winterFlurries(g,t,tall,lamp,count,farArea){
 g.save()
 for(let i=0;i<count;i++){
  const near=i%4===0
  const [x,y,w,h]=near?(tall?[-12,0,144,503]:[-15,-3,670,162]):farArea
  const z=(near?.71:.15)+(.5+.5*Math.sin(i*78.13))*.28
  const f=(i*.618034+t*(13+z*35)/h)%1
  const py=y+f*h
  const px=x+(i*.56984%1)*w+Math.sin(i+t*.93)*z*6+12*Math.sin(t*.37+py*.013)*z
  const light=Math.exp(-Math.hypot(px-lamp[0],py-lamp[1])/36)
  const r=.32+z*z*1.34
  g.globalAlpha=Math.min(1,f*15,(1-f)*8)*Math.min(.97,.23+z*.36+light*.98)
  g.fillStyle=light>.34?'#ffedce':'#e2f2ff'
  g.beginPath()
  g.ellipse(px,py,r,r*1.24,.24,0,Math.PI*2)
  g.fill()
 }
 g.restore()
}
function christmasStreet(g,tall,t){
 const lamp=tall?[5,243]:[78,10]
 const stars=tall?[[61,260],[109,256]]:[[437,36],[502,35],[572,7]]
 stars.forEach(([x,y],i)=>glow(g,x,y,14,'#ff9834',.29+.17*Math.cos(t*1.7+i)))
 sweepLight(g,'shop-road'+tall,tall?[0,378,88,65]:[91,111,222,43],t*.67,'gold',.23,22,true)
 winterFlurries(g,t,tall,lamp,151,tall?[0,0,120,248]:[0,0,331,136])
}

function winterLantern(g,tall,t){
 const [x,y]=tall?[80,366]:[153,102]
 const power=candleDraft(g,'lantern-flame'+tall,x,y,tall?10:13,t)
 glow(g,x,y+5,30,'#ffb960',.18+.38*power)
 breezeTips(g,'lantern-fir',tall,t,tall?[[77,173,43,56]]:[[217,0,68,69]],1.9,true)
 winterFlurries(g,t,tall,[x,y],105,tall?[0,0,120,219]:[248,0,392,154])
}

function moonlitRoof(g,tall,t){
 breezeTips(g,'roof-maple',tall,t,tall?[[0,222,39,48],[0,290,21,40]]:[[535,0,105,36],[581,34,59,33]],2.3,true)
 const [cx,cy]=tall?[60,272]:[418,43]
 mistBank(g,cx+Math.sin(t*.31)*20,cy,tall?64:134,18,t*.76,false)
 const [wx,wy]=tall?[108,372]:[551,139]
 glow(g,wx,wy,17,'#ffb450',.24+.06*Math.sin(t*2.46))
 windFall(g,t*.84,tall?[9,242,46,126]:[540,19,95,108],6,'rust')
}

// Individual light sources and particles, anchored to each crop.
function stationLights(g,tall,t){
 // The distant valley has no second track. Follow the actual cloud shapes instead.
 const clouds=tall?[[4,53,104,72],[16,154,103,41]]:[[140,3,210,43],[310,49,106,15]]
 clouds.forEach((area,i)=>bendPatch(g,'station-sky'+tall+i,area,t*.49+i,3.4,true))
 if(!tall)breezeTips(g,'station-tree',false,t,[[71,0,106,41],[7,52,70,42]],2.4,true)
 skyFlock(g,t,tall?[18,149,96,39]:[135,21,221,42],6,'#392437',14)
 const [x,y]=tall?[38,257]:[473,18]
 glow(g,x,y,14,'#ffdc9a',.23)
 const water=tall?[78,349,28,7]:[221,107,92,4]
 flowingTexture(g,'station-water'+tall,water,t*.75,.77)
}
function atticArcade(g,tall,t){
 const [sx,sy]=tall?[63,348]:[506,66]
 const power=.5+.5*Math.sin(t*1.32)
 glow(g,sx,sy,41,'#e491ff',.16+.42*power)
 const [fx,fy]=tall?[52,412]:[435,130]
 floorLight(g,t,fx,fy,37,15,'#e076fa',power)
 const [x0,y0]=tall?[30,351]:[600,64]
 for(let i=0;i<5;i++){
  const phase=(t*.31+i*.2)%1
  const dx=x0+Math.sin(t+i)*3,dy=y0-phase*24
  glow(g,dx,dy,6,'#ff74cc',.74*Math.sin(phase*Math.PI))
 }
 const [cx,cy]=tall?[82,177]:[213,31]
 glow(g,cx,cy,48,'#c17df9',.12+.32*Math.sin(t*.8)**2)
 glow(g,x0,y0,12,'#ed62fa',.25+.12*Math.sin(t*1.4))
 softLights(g,tall?[[52,259,5],[67,260,4],[85,257,4]]:[[399,84,10],[411,82,8]],'#ffad8a',t)
 const windowStars=tall?[[78,151],[93,149],[111,143],[88,165],[107,178],[93,190]]:
  [[199,11],[221,14],[251,11],[280,18],[187,32],[217,33],[242,29],[266,33]]
 for(const [i,[px,py]] of windowStars.entries()){
  const pulse=.5+.5*Math.sin(t*1.35+i*2.1)
  glow(g,px,py,5,'#d8d4ff',pulse*.48)
  spark(g,px,py,1.4+pulse*1.5,pulse*.7)
 }
 const sky=tall?[[70,145],[119,137],[119,191],[96,198]]:
  [[191,3],[307,7],[283,50],[161,49]]
 g.save()
 g.beginPath()
 for(const [px,py] of sky)g.lineTo(px,py)
 g.closePath()
 g.clip()
 const drift=Math.sin(t*.45)
 glow(g,tall?100+drift*8:224+drift*27,tall?165:24,36,'#a88aff',.16+.1*drift)
 g.restore()

 // The CRT shows a tiny moving light over its pixel-art skyline.
 const [left,top,w,h]=tall?[51,307,40,41]:[482,47,53,42]
 g.save()
 clipArea(g,left,top,w,h)
 const phase=(t*.32)%1
 const px=left+phase*w
 const py=top+10+Math.sin(t*1.9)*3
 glow(g,px,py,7,'#ffdfff',.69*Math.sin(phase*Math.PI))
 g.fillStyle='#fff2d0'
 g.fillRect(Math.round(px),Math.round(py),2.5,2)
 for(let i=1;i<=5;i++){
  g.fillStyle='rgba(255,195,247,'+(1-i/6)*.84+')'
  g.fillRect(Math.round(px)-i*2,Math.round(py)+i*.45,2,1.2)
 }
 const scan=top+((t*9)%h)
 g.fillStyle='#f7dbff1e'
 g.fillRect(left,scan,w,1.5)
 g.restore()
}

// Translate each rigid cover as a whole. Only the surrounding air stretches.
function suspendBook(g,key,[x,y,w,h],t,travel){
 const src=motionCrop(g,key,x,y,w,h)
 const dx=.75*Math.sin(t*.83)
 const dy=travel*(.84*Math.sin(t)+.16*Math.sin(t*1.85))
 const edge=Math.min(5,h*.2,w*.17)
 const sx=[0,edge,w-edge,w],sy=[0,edge,h-edge,h]
 const px=[0,edge+dx,w-edge+dx,w],py=[0,edge+dy,h-edge+dy,h]
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  g.drawImage(src,sx[i]*src.width/w,sy[j]*src.height/h,
   (sx[i+1]-sx[i])*src.width/w,(sy[j+1]-sy[j])*src.height/h,
   x+px[i],y+py[j],px[i+1]-px[i]+.02,py[j+1]-py[j]+.02)
 }
}
function libraryMagic(g,tall,t){
 const books=tall?[[59,185,42,26],[28,219,37,26],[57,261,49,32],[42,292,34,21]]:
  [[333,27,43,32],[390,5,57,37],[335,74,51,32],[398,56,45,30],[593,56,45,34]]
 books.forEach((area,i)=>suspendBook(g,'levitate'+tall+i,area,t*(.86+i*.045)+i*1.45,tall?1.85:2.55))
 const candles=tall?[[7,345,6],[17,350,5],[70,473,8],[81,480,6]]:[[429,107,8],[450,105,9],[565,94,8],[579,93,8],[590,133,9],[573,142,9]]
 candles.forEach(([x,y,h],i)=>candleDraft(g,'library-wick'+tall+i,x,y,h,t+i*1.94))
 sweepLight(g,'library-brass'+tall,tall?[28,39,90,80]:[479,44,84,73],t*.84,'gold',.32,11,true)
}
function crystalLight(g,tall,t){
 const facets=tall?[0,256,120,98]:[331,14,305,104]
 sweepLight(g,tall?'cave-tall':'cave-wide',facets,t,'glass',-.72,38)
 const pool=tall?[1,358,118,33]:[239,128,308,25]
 flowingTexture(g,'crystal-pool',pool,t*.5,1.9)
 const [fx,fy]=tall?[47,362]:[447,139]
 reflectedLight(g,t,tall?[3,354,111,45]:[249,128,333,26],'#daabff9b')
 floorLight(g,t,fx,fy,30,tall?28:12,'#b373ff',.5+.5*Math.sin(t*1.36))
 const [mx,my]=tall?[66,300]:[297,112]
 mistBank(g,mx,my,tall?62:91,21,t*1.12,false)
 const crystals=tall?[[21,310,19,44],[43,335,15,23],[102,284,15,26],[76,442,21,32]]:
  [[405,100,13,19],[463,87,15,27],[510,55,28,53],[552,77,18,39]]
 for(const [i,[x,y,rx,ry]] of crystals.entries()){
  const pulse=.5+.5*Math.sin(t*1.36-i*1.17)
  g.save()
  g.translate(x,y)
  g.scale(rx,ry)
  glow(g,0,.25,1.45,'#ae55fe',.18+.55*pulse)
  glow(g,0,.48,1.1,'#eea8ff',.13+.4*pulse)
  const shade=g.createRadialGradient(0,.14,0,0,.14,1.1)
  shade.addColorStop(0,'rgba(55,14,124,'+(.29*(1-pulse))+')')
  shade.addColorStop(1,'#370e7c00')
  g.fillStyle=shade
  g.fillRect(-1.2,-1.2,2.4,2.4)
  g.restore()
  const phase=(t*.39+i*.21)%1
  const height=y+ry*(.85-phase*1.65)
  const strength=Math.sin(phase*Math.PI)
  glow(g,x,height,rx*.92,'#f1c2ff',.8*strength)
  spark(g,x,height,3+4*strength,.8*strength)
 }
 const [cx,cy]=tall?[57,350]:[509,126]
 glow(g,cx,cy,28,'#f681ff',.26+.19*Math.sin(t*1.36))
}

function gamingLights(g,tall,t){
 const vines=tall?[[18,234,42,71],[94,250,26,55]]:[[100,1,48,98],[171,1,46,128],[309,0,33,66]]
 breezeTips(g,'gaming-leaf',tall,t,vines,2.6,true)
 const monitor=tall?[5,311,55,37]:[452,32,102,46]
 g.save()
 const poly=tall?[[5,311],[60,311],[60,347],[5,352]]:[[452,33],[554,23],[554,82],[452,79]]
 g.beginPath()
 for(const [x,y] of poly)g.lineTo(x,y)
 g.closePath()
 g.clip()
 windFall(g,t*1.46,monitor,19,'petal')
 g.restore()
 // Keep the motor cap and the RGB rim still. Only move the curved blade shadows.
 const fans=tall?[[93,326,4.9,5.6],[93,342,4.9,5.6]]:[[619,52,6.3,9.2],[619,77,6.3,9.2],[578,54,5.8,7.5]]
 fans.forEach(([x,y,rx,ry],i)=>{
  g.save()
  g.translate(x,y)
  g.scale(rx,ry)
  g.rotate(t*1.93+i*1.53)
  for(let blade=0;blade<7;blade++){
   g.rotate(Math.PI*2/7)
   g.beginPath()
   g.moveTo(.29,0)
   g.quadraticCurveTo(.73,-.08,.86,.42)
   g.lineTo(.61,.71)
   g.quadraticCurveTo(.62,.31,.26,.15)
   g.closePath()
   g.fillStyle='#54296857'
   g.fill()
  }
  g.restore()
 })
}
function bakeryLights(g,tall,t){
 const panes=tall?[[67,94,13,40],[86,70,23,89],[48,184,31,23],[86,192,26,29],[49,221,26,17]]:
  [[176,3,18,64],[201,2,18,66],[234,2,15,83],[254,2,24,86],[285,2,20,83],[321,2,15,79]]
 paneRain(g,'pastry-window'+tall,t*1.16,panes,9)
 const [x,y]=tall?[107,414]:[227,96]
 glow(g,x,y,14,'#ffb355',.38+.12*Math.sin(t*3.7)+.09*Math.cos(t*6.1))
 const lamps=tall?[[23,166,24],[86,188,21]]:[[396,29,21],[526,21,27]]
 for(const [lx,ly,r] of lamps){
  for(let i=0;i<18;i++){
   const f=(t*(.071+.016*(i%5))+i*.618)%1
   const px=lx+Math.sin(i*17.1)*r*.74+Math.cos(t*.8+i)*4
   const py=ly+f*r*1.6
   g.fillStyle='rgba(255,233,195,'+(.64*Math.sin(Math.PI*f))+')'
   g.fillRect(px,py,.65+i%3*.32,.85)
  }
 }
}

function hologram(g,tall,t){
 const [x,y,r]=tall?[61,317,29]:[499,54,44]
 g.save()
 g.translate(x,y)
 g.beginPath()
 g.arc(0,0,r,0,Math.PI*2)
 g.clip()
 g.globalCompositeOperation='screen'
 // Orthographic projection. Meridians narrow towards the limb.
 for(let i=0;i<12;i++){
  const angle=t*.41+i*Math.PI/6
  if(Math.cos(angle)<=0)continue
  g.strokeStyle='rgba(136,245,255,'+(.49*Math.cos(angle))+')'
  g.lineWidth=.65
  g.beginPath()
  for(let j=0;j<=36;j++){
   const phi=Math.PI*(j/36-.5)
   g.lineTo(r*Math.sin(angle)*Math.cos(phi),r*Math.sin(phi))
  }
  g.stroke()
 }
 const dy=r*Math.sin(t*.91)
 const scan=g.createLinearGradient(0,dy-6,0,dy+6)
 scan.addColorStop(0,'#72f9ff00')
 scan.addColorStop(.48,'#72f9ff62')
 scan.addColorStop(.52,'#d2ffffaa')
 scan.addColorStop(1,'#72f9ff00')
 g.fillStyle=scan
 g.fillRect(-r,dy-6,2*r,12)
 g.restore()
 const panels=tall?[[14,319],[111,319]]:[[377,72],[410,62],[574,66],[609,56]]
 panels.forEach(([px,py],i)=>{
  g.fillStyle='#97fbffbc'
  for(let j=0;j<6;j++){
   const h=1+5*Math.sin(t*2+i+j*.86)**2
   g.fillRect(px+j*1.9-5,py-h,1.1,h)
  }
 })
 sweepLight(g,'holo-deck'+tall,tall?[13,357,98,24]:[392,98,212,17],t*.81,'water',.12,16,true)
}
function metroLights(g,tall,t){
 sweepLight(g,'train-track'+tall,tall?[0,365,120,134]:[91,112,546,42],t,'glass',.15,24)
 sweepLight(g,'train-window'+tall,tall?[25,323,47,30]:[347,62,151,42],t+2,'glass',-.13,12)
 const [x,y]=tall?[36,348]:[326,93]
 mistBank(g,x,y,36,22,t*.75,false)
 glow(g,x,y,35,'#ff6f88',.16+.16*Math.sin(t*1.45))
 const points=tall?[[77,355,12],[101,354,12],[87,329,10]]:[[547,99,17],[617,97,15],[570,41,12]]
 for(const [x,y,r] of points){
  glow(g,x,y,r,'#ff253f',.45+.3*Math.sin(t*1.45))
 }
 const lamps=tall?[[34,311],[46,292],[60,279],[88,238]]:[[292,70],[322,22],[335,3],[410,34],[452,10]]
 for(const [i,[x,y]] of lamps.entries()){
  const pulse=.35+.3*Math.sin(t*1.6-i*.85)
  glow(g,x,y,14,'#ff3245',pulse)
 }
}

function trainSteam(g,tall,t){
 const [hx,hy]=tall?[94,323]:[580,46]
 glow(g,hx,hy,23,'#ffdd98',.26+.58*Math.sin(t*1.12)**2)
 glow(g,hx,hy,5,'#fffbdb',.42+.51*Math.sin(t*1.12)**2)
 const [sx,sy]=tall?[61,291]:[501,19]
 mistBank(g,sx,sy,tall?30:55,24,t*1.5,false)
 const [mx,my]=tall?[62,207]:[156,77]
 mistBank(g,mx+Math.sin(t*.48)*18,my,tall?72:134,29,t*1.16,false)
 const [bx,by]=tall?[56,255]:[246,54]
 mistBank(g,bx,by,tall?61:107,23,t*.92,false)
 const x=tall?78:566,y=tall?309:23
 // Overlapping puffs rise from the chimney and disperse behind the train.
 for(let i=0;i<22;i++){
  const phase=(t*.24+i*.37)%1
  const spread=7+phase*25
  const dx=x-phase*(tall?54:130)+Math.sin(i)*spread*.5
  const dy=y-phase*(tall?46:15)+Math.cos(i)*spread*.42
  const strength=Math.sin(phase*Math.PI)
  g.save()
  g.translate(dx,dy)
  g.scale(1.35,.87)
  const puff=g.createRadialGradient(0,0,0,0,0,spread)
  puff.addColorStop(0,'rgba(231,224,217,'+(.43*strength)+')')
  puff.addColorStop(1,'#e0d6ca00')
  g.fillStyle=puff
  g.fillRect(-spread,-spread,spread*2,spread*2)
  g.restore()
 }
 glow(g,tall?96:581,tall?322:46,18,'#ffdb83',.46+.29*Math.sin(t*1.4))
}
// Small balloons drift independently over clear sky. Rebuild the sky under each
// one from pixels immediately beside it, then draw the original balloon.
const balloonSprites=new Map()
function driftingBalloon(g,key,x,y,r,t){
 const width=r*2,height=r*2.75
 const left=x-r,top=y-r
 if(!balloonSprites.has(key)){
  const source=motionCrop(g,key,left,top,width,height)
  const ctx=source.getContext('2d')
  const image=ctx.getImageData(0,0,source.width,source.height)
  const data=image.data
  const sky=document.createElement('canvas')
  sky.width=source.width
  sky.height=source.height
  const clean=sky.getContext('2d')
  const background=clean.createImageData(sky.width,sky.height)
  const stride=source.width*4
  for(let row=0;row<source.height;row++){
   const start=row*stride
   for(let col=0;col<source.width;col++){
    const i=start+col*4
    const f=col/source.width
    const edge=Math.min(1,f*6,(1-f)*6,row/source.height*7,(1-row/source.height)*7)
    for(let c=0;c<3;c++)background.data[i+c]=data[start+c]*(1-f)+data[start+stride-4+c]*f
    background.data[i+3]=255*edge
    const contrast=background.data[i+1]-data[i+1]
    data[i+3]=255*Math.max(0,Math.min(1,(contrast-7)/25))*edge
   }
  }
  clean.putImageData(background,0,0)
  ctx.putImageData(image,0,0)
  balloonSprites.set(key,{sky,source})
 }
 const {sky,source}=balloonSprites.get(key)
 g.drawImage(sky,left,top,width,height)
 const dx=3.2*Math.sin(t*.46+x),dy=3.8*Math.cos(t*.57+y)
 g.drawImage(source,left+dx,top+dy,width,height)
}

function balloonBurner(g,tall,t){
 const balloons=tall?[[46,105,11],[11,166,9],[101,171,15],[70,185,8],[16,266,8],[66,276,8]]:
  [[163,32,11],[205,60,9],[284,51,13],[357,17,17],[400,58,11],[262,40,6]]
 for(const [i,[x,y,r]] of balloons.entries())driftingBalloon(g,(tall?'balloon-tall':'balloon-wide')+i,x,y,r,t)
 // The balloon is anchored to its basket. The envelope shifts more at the top.
 const envelope=tall?[9,188,74,79]:[427,0,115,92]
 bendPatch(g,'balloon-envelope'+tall,envelope,t*.79,4.1)
 const [sx,sy]=tall?[71,287]:[412,94]
 glow(g,sx,sy,52,'#ffce83',.13+.28*Math.cos(t*.76)**2)
 const x=tall?46:489,y=tall?257:85
 const pulse=.52+.26*Math.sin(t*2.7)+.14*Math.sin(t*4.8)
 glow(g,x,y,32,'#ffb423',pulse)
 glow(g,x,y-10,21,'#ff9322',pulse*.82)
 glow(g,x,y-2,5,'#ffeb8a',pulse)
 glow(g,x,y-28,39,'#ff9433',pulse*.46)
 const flame=g.createLinearGradient(0,y+3,0,y-15)
 flame.addColorStop(0,'#fffdd1')
 flame.addColorStop(.42,'#ffdb69')
 flame.addColorStop(1,'#ff8c1000')
 g.fillStyle=flame
 g.beginPath()
 g.moveTo(x-2,y+3)
 g.quadraticCurveTo(x-4,y-3,x+Math.sin(t*4)*2,y-6-12*pulse)
 g.quadraticCurveTo(x+4,y-3,x+2,y+3)
 g.fill()
}
function lotusPetals(g,tall,t){
 const water=tall?[0,312,120,40]:[238,101,259,49]
 flowingTexture(g,'lotus-pond'+tall,water,t*.68,1.6)
 sweepLight(g,'lotus-reflection'+tall,water,t,'glass',.5,18)
 const twigs=tall?[[12,180,79,57],[69,110,50,56]]:[[87,0,102,86],[326,0,92,54]]
 for(const [i,area] of twigs.entries())bendPatch(g,'lotus-tree'+tall+i,area,t+i,3.2,true)
 const flowers=tall?[[31,354,43,51],[55,388,50,46]]:[[187,102,59,44],[523,100,84,51]]
 for(const [i,area] of flowers.entries())bendPatch(g,'lotus-flower'+tall+i,area,t+i*.8,2.7)
 waterRings(g,tall?33:384,tall?331:111,t,20)
 falling(g,t,tall?[14,146,105,186]:[317,0,296,114],tall?17:24,'petal')
}

function palaceLeaves(g,tall,t){
 const branches=tall?[[0,101,74,83],[36,8,81,57]]:[[183,0,129,55],[319,0,78,33]]
 for(const [i,area] of branches.entries())bendPatch(g,'palace-maple'+tall+i,area,t+i,3.7,true)
 const [sx,sy]=tall?[35,222]:[264,42]
 glow(g,sx,sy,67,'#ffc568',.1+.28*Math.sin(t*.76)**2)
 falling(g,t*1.42,tall?[1,201,119,239]:[229,3,254,147],16,'maple')
 falling(g,t,tall?[0,96,120,235]:[60,5,341,143],tall?20:26,'maple')
}

function tramLights(g,tall,t){
 const tree=tall?[[0,206,44,44],[1,269,23,32]]:[[529,0,41,37],[582,1,57,28]]
 breezeTips(g,'tram-tree',tall,t,tree,2.3,true)
 if(!tall)flowingTexture(g,'tram-lake',[0,126,158,28],t*.54,1.15)
 const [cx,cy]=tall?[63,231]:[299,48]
 mistBank(g,cx,cy,tall?72:156,19,t*.64,false,[253,184,164])
 windFall(g,t*.89,tall?[11,248,47,132]:[553,8,86,109],tall?9:12,'petal')
 const [x,y]=tall?[53,351]:[452,111]
 glow(g,x,y,13,'#ffbf67',.35)
}
// Lift a loose page along its curved top edge, keeping the spine anchored.
// Remap the paper and a narrow strip of background to avoid a second edge.
function paperLift(g,key,[x,y,w,h],t,amount,hinge){
 const src=motionCrop(g,key,x,y,w,h)
 const gust=(.5+.5*Math.sin(t*1.17))**3*(.79+.21*Math.sin(t*3.2))
 const step=w/src.width
 for(let col=0;col<src.width;col++){
  const f=col/src.width
  const weight=Math.sin(f*Math.PI)**2*(hinge?1-f:f)
  const rise=amount*gust*weight
  const mid=h*.5-rise
  const px=x+col*step
  g.drawImage(src,col,0,1,src.height/2,px,y,step+.025,mid)
  g.drawImage(src,col,src.height/2,1,src.height/2,px,y+mid,step+.025,h-mid)
 }
}
function bookDust(g,tall,t){
 paperLift(g,'pages-left'+tall,tall?[0,301,63,49]:[35,52,118,47],t,6,true)
 paperLift(g,'pages-right'+tall,tall?[63,292,57,48]:[153,47,131,54],t+2.3,7,false)
 const [x,y,w,h]=tall?[15,187,97,124]:[42,0,135,69]
 g.save()
 for(let i=0;i<51;i++){
  const f=(t*(.048+.007*(i%6))+i*.618)%1
  const px=x+w*(i*.427%1)+Math.sin(t*.66+i)*6
  const py=y+h*(1-f)
  g.globalAlpha=Math.sin(f*Math.PI)*(.32+.24*Math.sin(i+t*.65))
  g.fillStyle='#ffe0ab'
  g.beginPath()
  g.arc(px,py,.25+(i%6)*.13,0,Math.PI*2)
  g.fill()
 }
 g.restore()
}
function mansionWindows(g,tall,t){
 const [mx,my]=tall?[80,297]:[481,38]
 mistBank(g,mx-29,my,tall?58:108,22,t*.94,false,[193,172,218])
 const [fx,fy]=tall?[48,392]:[449,130]
 mistBank(g,fx,fy,tall?76:124,24,t*1.14,false)
 // A staggered flight crosses the moon above the roof line.
 for(let i=0;i<5;i++){
  const f=((t+i*.29)%9)/4.3
  if(f>=1)continue
  const x=mx+(f-.5)*(tall?79:224)
  const y=my-12-i*2.4+Math.sin(f*7+i)*4
  const wing=Math.sin(t*(15+i*.71)+i)*3.1
  g.save()
  g.globalAlpha=.93*Math.min(1,f*7,(1-f)*7)
  g.translate(x,y)
  g.scale(.7+i*.11,.7+i*.11)
  g.fillStyle='#1a1329'
  g.beginPath()
  g.moveTo(-5,wing)
  g.quadraticCurveTo(-3,wing-1,0,0)
  g.quadraticCurveTo(3,wing-1,5,wing)
  g.quadraticCurveTo(2,wing*.74+1,0,2)
  g.quadraticCurveTo(-2,wing*.74+1,-5,wing)
  g.fill()
  g.restore()
 }
 const [x,y]=tall?[48,372]:[466,112]
 glow(g,x,y,16,'#ffb46e',.26+.14*Math.sin(t*2.1))
}
function candleFlame(g,tall,t){
 const [x,y]=tall?[31,276]:[47,89]
 const power=candleDraft(g,'book-flame'+tall,x,y,tall?12:26,t)
 const [px,py]=tall?[83,289]:[108,82]
 mistBank(g,px,py,tall?18:37,tall?13:19,t*1.27,true,[178,98,255])
 glow(g,px,py,tall?21:39,'#9240fe',.24+.11*Math.sin(t*1.8))
 const [bx,by]=tall?[38,321]:[132,115]
 glow(g,bx,by,45,'#ff933c',power*.37)
}
// Animate local light sources and small objects while keeping the rest of the photo fixed.
function moonMobile(g,tall,t){
 const mobile=tall?[62,389,38,44]:[536,37,45,42]
 bendPatch(g,'moon-mobile',mobile,t*.81,3.9,true)
 const [sx,sy]=tall?[63,431]:[525,90]
 const [cx,cy]=tall?[51,454]:[529,118]
 glow(g,sx,sy,45,'#fff1b7',.08+.21*Math.sin(t*.81)**2)
 glow(g,cx,cy,41,'#ffcf6e',.08+.24*Math.sin(t*.84)**2)
 const [x,y]=tall?[54,421]:[526,84]
 glow(g,x,y,46,'#ffcb6b',.2+.48*Math.sin(t*.94)**2)
 starField(g,t,tall?[5,298,107,71]:[368,4,258,20])
 shootingStar(g,tall?97:446,tall?322:39,t,6.3,tall?67:75)
 const stars=tall?[[73,406],[82,417],[92,406]]:[[546,56],[558,70],[572,56]]
 for(const [i,[x,y]] of stars.entries()){
  const pulse=.5+.5*Math.sin(t*1.85-i*1.9)
  glow(g,x,y,17,'#ffce51',.2+.58*pulse)
  spark(g,x+3,y-4,2.2+3.5*pulse,pulse)
 }
}

function cottageLight(g,tall,t){
 const flowers=tall?[[14,426,24,32],[77,422,29,38]]:
  [[473,82,28,38],[555,77,34,38]]
 for(const [i,area] of flowers.entries())bendPatch(g,'cottage-flowers'+i,area,t+i,2.4)
 const [sx,sy]=tall?[88,388]:[559,27]
 for(let i=0;i<3;i++){
  const phase=(t*.28+i*.33)%1
  g.save()
  g.globalAlpha=Math.sin(phase*Math.PI)
  mistBank(g,sx+Math.sin(t+i)*5,sy-phase*32,8+phase*9,13,t*1.42+i,true)
  g.restore()
 }
 const [x,y]=tall?[93,396]:[560,32]
 mistBank(g,x+7,y-12,22,19,t*1.4,true)
 const [fx,fy]=tall?[60,442]:[527,108]
 glow(g,fx,fy,38,'#ffdb77',.13+.5*Math.sin(t*1.55)**2)
 falling(g,t*.74,tall?[2,350,110,85]:[438,3,191,87],7,'petal')
 const windows=tall?[[40,426,16],[78,426,16]]:[[504,86,18],[554,86,18]]
 softLights(g,windows,'#ffbb5e',t)
 fireflies(g,tall?[14,389,92,64]:[473,48,112,73],t,12)
}

function bookStreet(g,tall,t){
 const ivy=tall?[[28,0,64,148],[20,153,36,65]]:[[114,1,81,152],[327,35,28,117],[390,0,24,81]]
 breezeTips(g,'book-ivy',tall,t,ivy,3.4,true)
 const awning=tall?[14,282,49,35]:[500,31,65,42]
 breezeTips(g,'book-awning',tall,t*1.12,[awning],1.75,true)
 const flowers=tall?[2,372,40,47]:[352,79,58,40]
 breezeTips(g,'book-flowers',tall,t-.9,[flowers],1.7)
 const [x,y]=tall?[51,421]:[466,144]
 canopyShadow(g,x,y,tall?47:61,tall?49:18,t*.71)
 windFall(g,t*.78,tall?[50,152,53,250]:[398,6,68,129],6,'rust')
}

// Wings alternate between short strokes and gliding. Paths stay above the skyline.
function skyFlock(g,t,[x,y,w,h],count,color,period){
 g.save()
 g.fillStyle=color
 for(let i=0;i<count;i++){
  const f=(t/period+i*.048)%1
  const a=t*(5.7+i*.19)+i*2.1
  const flap=Math.sin(a)*Math.max(0,Math.cos(t*1.31+i*.77))
  const span=3.55+1.15*Math.sin(i*4.21)
  const wing=-.42+.76*flap
  g.save()
  g.globalAlpha=.86*Math.min(1,f*8,(1-f)*8)
  g.translate(x+w*f,y+h*(.46+.21*Math.sin(f*5)+.22*Math.sin(i*2.5))+.7*Math.cos(a))
  g.scale(span,span)
  g.beginPath()
  g.moveTo(-1,wing)
  g.quadraticCurveTo(-.49,wing-.24,0,-.1)
  g.quadraticCurveTo(.48,wing-.24,1,wing)
  g.quadraticCurveTo(.42,wing+.02,0,.21)
  g.quadraticCurveTo(-.42,wing+.02,-1,wing)
  g.fill()
  g.restore()
 }
 g.restore()
}
function coastalTrain(g,tall,t){
 const sea=tall?[[43,287,76,17],[96,326,23,13]]:[[42,91,203,22],[207,112,92,14],[90,114,35,14]]
 sea.forEach((area,i)=>{
  flowingTexture(g,'coast-swell'+tall+i,area,t*.89,1.4)
  sweepLight(g,'coast-foam'+tall+i,area,t*.85+i,'water',1.47,5,true)
 })
 const plants=tall?[[0,381,30,44],[15,431,43,44]]:[[418,123,78,30],[32,0,115,57]]
 breezeTips(g,'coast-green',tall,t,plants,2.3)
 skyFlock(g,t,tall?[6,165,105,44]:[118,12,243,39],5,'#fafaff',13)
}

function atticSkylight(g,tall,t){
 const [sx,sy]=tall?[70,209]:[503,22]
 glow(g,sx,sy,58,'#ffe7a4',.1+.25*Math.sin(t*.85)**2)
 if(tall)sunbeams(g,t,71,194,1.63,183,36)
 else sunbeams(g,t,516,18,1.89,142,39)
 const [fx,fy]=tall?[33,426]:[313,139]
 glow(g,fx,fy,42,'#ffb049',.12+.44*Math.sin(t*1.78)**2)
 const [x,y]=tall?[13,390]:[316,121]
 const pulse=.5+.22*Math.sin(t*2.1)+.13*Math.sin(t*4.3)
 glow(g,x,y,24,'#ffae48',pulse)
 glow(g,x,y,9,'#fff0b0',pulse*.7)
 const plants=tall?[[49,242,31,76],[73,228,23,82]]:
  [[296,7,26,83],[326,13,36,70]]
 for(const [i,area] of plants.entries())bendPatch(g,'attic-vines'+i,area,t+i,2.7,true)
 if(tall){
  g.save()
  g.beginPath()
  for(const [a,b] of [[2,187],[55,93],[97,76],[118,90],[43,210]])g.lineTo(a,b)
  g.closePath()
  g.clip()
  glassDrops(g,t,[[1,80,117,126]],38)
  g.restore()
 }else{
  bendPatch(g,'attic-canopy',[451,0,139,36],t*.72,2.7,true)
  canopyShadow(g,507,77,92,51,t*.74)
 }
}

function sunlitStudy(g,tall,t){
 const vines=tall?[[13,119,33,92],[40,139,23,76]]:
  [[198,0,41,87],[272,7,28,74],[285,16,29,68]]
 for(const [i,area] of vines.entries())bendPatch(g,'study-vines'+i,area,t*.65+i,2.1,true)
 const [fx,fy]=tall?[63,459]:[291,138]
 canopyShadow(g,fx,fy,tall?72:111,35,t*.86)
 const [cx,cy]=tall?[47,405]:[412,85]
 glow(g,cx,cy,38,'#ffd794',.11+.26*Math.sin(t*.82)**2)
 if(tall)sunbeams(g,t,111,182,2.01,158,43)
 else sunbeams(g,t,265,15,.72,165,36)
 const [sx,sy]=tall?[105,241]:[280,61]
 glow(g,sx,sy,47,'#ffe6ab',.12+.32*Math.sin(t*.81)**2)
 const [x,y,w,h]=tall?[61,157,54,148]:[216,5,117,118]
 for(let i=0;i<48;i++){
  const phase=(t*.11+i*.32)%1
  const dx=x+((i*31.7)%w)+Math.sin(i+t*.8)*4
  const dy=y+h*phase
  const light=Math.sin(Math.PI*phase)**2*(.6+.35*Math.sin(i+t))
  glow(g,dx,dy,3,'#fff6c2',light*.6)
  g.fillStyle='rgba(255,240,193,'+light*.83+')'
  g.fillRect(dx,dy,1.2,1.2)
 }
}

// Reflected light follows the actual floor perspective and fades at both ends.
function floorLight(g,t,x,y,width,depth,color,pulse){
 g.save()
 g.translate(x,y)
 g.scale(width,depth)
 glow(g,0,0,1,color,.2+.68*pulse)
 g.restore()
 g.save()
 g.globalCompositeOperation='screen'
 for(let i=0;i<16;i++){
  const phase=(t*.32+i*.618)%1
  const size=width*(.2+.5*Math.sin(i+t)**2)
  const px=x+width*.54*Math.sin(i*2.34+t*.5)
  const py=y+(phase-.5)*depth*1.6
  g.globalAlpha=Math.sin(phase*Math.PI)*pulse*.76
  g.fillStyle=color
  g.fillRect(px-size*.5,py,size,.86)
 }
 g.restore()
}

function skyRail(g,tall,t){
 const banks=tall?[[28,220,45,35],[81,366,46,19]]:[[318,137,74,22],[591,137,61,23]]
 for(const [x,y,w,h] of banks)mistBank(g,x+Math.sin(t*.7)*9,y,w,h,t*1.45+x,false)
 const [x0,y0,x1,y1]=tall?[8,284,118,238]:[180,45,478,101]
 const slope=Math.atan2(y1-y0,x1-x0)
 for(let i=0;i<2;i++){
  const f=(t*.19+i*.5)%1
  g.save()
  g.translate(x0+(x1-x0)*f,y0+(y1-y0)*f)
  g.rotate(slope)
  g.globalAlpha=Math.sin(f*Math.PI)
  for(let j=0;j<9;j++){
   glow(g,-j*4,0,5,'#42ccff',.67)
   g.fillStyle='#adfaff'
   g.fillRect(-j*4,0,2.7,1.5)
  }
  g.restore()
 }
 sweepLight(g,'rail-tower'+tall,tall?[62,110,41,169]:[463,0,76,147],t,'water',1.57,24)
 sweepLight(g,'rail-floor'+tall,tall?[0,402,120,97]:[323,121,266,32],t+2,'water',.1,28)
}

function spaceport(g,tall,t){
 const shuttle=tall?[69,222,49,32]:[325,19,57,23]
 bendPatch(g,'shuttle'+tall,shuttle,t*.88,4.4)
 const [sx,sy]=tall?[78,241]:[339,34]
 glow(g,sx+Math.sin(t*.7)*2,sy,5,'#ffc985',.25+.54*Math.sin(t*2.1)**2)
 sweepLight(g,'port-floor'+tall,tall?[0,373,120,117]:[182,118,458,36],t,'gold',.3,25)
 const engines=tall?[[38,344,14],[72,351,18],[95,346,12]]:
  [[435,95,14],[538,76,19],[582,65,12]]
 const lights=tall?[[20,194],[48,176],[65,231],[27,242]]:
  [[267,19],[205,8],[331,55],[387,59],[189,51]]
 const stars=tall?[[15,74],[43,98],[91,47],[83,131],[35,149],[64,83],[22,124]]:
  [[298,14],[317,37],[342,13],[377,24],[384,44],[326,9],[366,48]]
 for(const [i,[x,y]] of stars.entries()){
  const pulse=Math.max(0,Math.sin(t*1.5+i*2.13))**3
  glow(g,x,y,3,'#c7e5ff',pulse*.5)
  spark(g,x,y,1.1+1.6*pulse,pulse)
 }
 for(const [i,[x,y]] of lights.entries()){
  const pulse=.5+.5*Math.sin(t*2.4-i*1.3)
  glow(g,x,y,7,'#ffb453',pulse*.64)
 }
 const power=.48+.33*Math.sin(t*1.32)+.14*Math.cos(t*2.53)
 for(const [i,[x,y,r]] of engines.entries()){
  const pulse=power*(.87+.13*Math.sin(t*2+i))
  glow(g,x,y,r*1.9,'#ff942b',.22+.56*pulse)
  glow(g,x,y,r,'#ffeda0',.22+.67*pulse)
  const floor=tall?373:118
  const depth=tall?95:33
  const rx=tall?9:19
  g.save()
  clipArea(g,0,floor,tall?120:640,depth)
  g.translate(x,floor+depth*.37)
  g.scale(rx,depth*.72)
  glow(g,0,0,1,'#ffba50',.18+.6*pulse)
  g.restore()
  for(let j=0;j<12;j++){
   const phase=(t*.31+j*.37)%1
   const px=x+Math.sin(j*12.7)*rx*.9
   const py=floor+phase*depth
   const opacity=Math.sin(phase*Math.PI)*pulse
   g.fillStyle='rgba(255,214,130,'+opacity*.68+')'
   g.fillRect(px,py,rx*(.22+.38*Math.sin(t+j)**2),1.1)
  }
 }
 const plumes=tall?[[27,359,34,19],[94,358,32,20]]:[[399,109,64,22],[572,102,64,26]]
 for(const [i,[x,y,rx,ry]] of plumes.entries()){
  g.save()
  g.globalAlpha*=.8+.2*power
  mistBank(g,x+(i?1:-1)*Math.sin(t*.83)*7,y,rx,ry,t*1.7+i*4,false)
  const direction=i?1:-1
  for(let j=0;j<4;j++){
   const age=(t*.48+j*.25+i*.15)%1
   const px=x+direction*age*rx*.82
   const py=y-age*ry*.77
   const size=rx*(.26+age*.53)
   const opacity=Math.sin(age*Math.PI)
   glow(g,px,py,size,'#ffcb91',opacity*power*.36)
   g.globalAlpha=opacity*.9
   mistBank(g,px,py,size,ry*(.6+age*.5),t*1.5+j*4,true)
  }
  g.restore()
 }
}

function neonGarage(g,tall,t){
 sweepLight(g,'garage-floor'+tall,tall?[0,398,120,100]:[115,112,525,42],t,'glass',.2,29)
 sweepLight(g,'garage-roof'+tall,tall?[7,247,113,72]:[238,0,399,44],t+2,'glass',.45,20)
 const rims=tall?[[35,382,9,15],[100,376,10,14]]:[[458,97,15,19],[584,96,19,22]]
 for(const [x,y,rx,ry] of rims){
  g.save()
  g.translate(x,y)
  g.rotate(-.3)
  g.scale(rx,ry)
  g.globalCompositeOperation='screen'
  const ring=g.createConicGradient(t*1.38,0,0)
  for(const [stop,color] of [[0,'#db85ff00'],[.18,'#de8fff33'],[.32,'#ffeaffdd'],[.37,'#ffd6ff00'],[.7,'#b558ff00'],[.87,'#ffb9ffaa'],[1,'#ba74ff00']])ring.addColorStop(stop,color)
  g.strokeStyle=ring
  g.lineWidth=.13
  g.beginPath()
  g.arc(0,0,1,0,Math.PI*2)
  g.stroke()
  g.restore()
  glow(g,x,y,ry*1.6,'#ad42fa',.12+.24*Math.sin(t*1.6)**2)
 }
}

function cloudCastle(g,tall,t){
 const clouds=tall?[[3,369,114,99],[2,167,82,75]]:
  [[53,83,164,68],[253,105,110,48],[512,116,121,36]]
 for(const [i,area] of clouds.entries())bendPatch(g,'castle-cloud'+i,area,t*.55+i,5.3)
 const [lx,ly]=tall?[68,273]:[522,71]
 const [fx,fy]=tall?[61,334]:[487,129]
 glow(g,lx,ly,43,'#ffedc1',.11+.3*Math.sin(t*.73)**2)
 mistBank(g,fx,fy,46,22,t*1.2,false)
 const [x,y]=tall?[72,278]:[511,69]
 glow(g,x,y,54,'#ffe0a8',.12+.36*Math.sin(t*.81)**2)
 const [cx,cy]=tall?[43,361]:[342,122]
 mistBank(g,cx+Math.sin(t*.62)*13,cy,tall?76:162,33,t*1.6,false)
 const tower=tall?[[76,280,12],[57,278,8],[85,293,10]]:
  [[516,87,15],[466,90,10],[552,83,14]]
 softLights(g,tower,'#ffb761',t)
 fallingWater(g,t,tall?[[58,312,17,45],[94,335,13,44]]:
  [[465,104,20,29],[499,106,25,32],[555,104,24,28]])
}

function shootingStar(g,x,y,t,period,distance){
 const phase=t%period/1.9
 if(phase>=1)return
 const px=x-distance*phase,py=y+phase*distance*.27
 const strength=Math.sin(Math.PI*phase)
 const tail=g.createLinearGradient(px,py,px+28,py-8)
 tail.addColorStop(0,'rgba(246,248,255,'+strength+')')
 tail.addColorStop(1,'#cae9ff00')
 g.strokeStyle=tail
 g.lineWidth=1.1
 g.beginPath()
 g.moveTo(px,py)
 g.lineTo(px+28,py-8)
 g.stroke()
 glow(g,px,py,5,'#cfe7ff',strength*.78)
}

function starField(g,t,area){
 const [x,y,w,h]=area
 for(let i=0;i<32;i++){
  const px=x+(i*71.67)%w,py=y+(i*23.45)%h
  const pulse=Math.max(0,Math.sin(t*1.38+i*2.41))**4
  glow(g,px,py,3.4,'#bce0ff',pulse*.65)
  spark(g,px,py,1.4+1.4*pulse,pulse)
 }
}

function nebulaSky(g,tall,t){
 const sky=tall?[2,18,116,228]:[0,6,224,97]
 skyMotion(g,'nebula-stars'+tall,sky,t)
 const cloud=tall?[7,109,104,136]:[316,17,248,79]
 sweepLight(g,'nebula-edge'+tall,cloud,t,'glass',.64,40,true)
 const screens=tall?[[13,353,29,13],[48,351,31,12],[85,352,24,13]]:
  [[288,127,32,14],[374,114,37,16],[431,109,46,14],[492,108,23,13],[607,113,25,15]]
 for(const [i,[x,y,w,h]] of screens.entries()){
  const f=(t*.35+i*.17)%1
  const opacity=Math.sin(Math.PI*f)
  const cx=x+w*f
  glow(g,cx,y+h*.5,7,'#44cbff',opacity*.74)
  g.fillStyle='rgba(117,242,255,'+opacity*.68+')'
  g.fillRect(cx,y,1,h)
 }
 shootingStar(g,tall?93:220,tall?54:18,t,7,tall?64:160)
}

function jukebox(g,tall,t){
 const area=tall?[13,226,70,155]:[446,5,101,144]
 sweepLight(g,'jukebox-tube'+tall,area,t,'gold',1.33,22,true)
 const [x,y]=tall?[51,272]:[495,54]
 const rx=tall?28:43,ry=tall?42:46
 for(let i=0;i<28;i++){
  const angle=Math.PI*i/27
  const phase=.5+.5*Math.cos(angle*3-t*2.3)
  glow(g,x+rx*Math.cos(angle),y-ry*Math.sin(angle),7,'#ffe197',phase*.6)
 }
 const selector=tall?[44,279,30,14]:[461,63,57,20]
 const [sx,sy,w,h]=selector
 const song=Math.floor(t*1.4)%12
 const col=song%4,row=Math.floor(song/4)
 const px=sx+w*(col+.5)/4,py=sy+h*(row+.5)/3
 glow(g,px,py,7,'#fff6c7',.94)
 g.fillStyle='#fff4cf9c'
 g.fillRect(px-w/9,py-h/9,w/5,h/5)
 const glass=tall?[54,387,66,84]:[155,92,156,61]
 sweepLight(g,'jukebox-floor'+tall,glass,t+2,'glass',.12,19,true)
}

function gardenFalls(g,tall,t){
 const streams=tall?[[42,305,41,23],[31,345,41,49]]:
  [[416,35,33,48],[407,82,39,41]]
 for(const [i,area] of streams.entries())flowingTexture(g,'garden-stream'+i,area,t*.74,1.6,true)
 const pool=tall?[3,429,113,43]:[343,130,117,23]
 flowingTexture(g,'garden-pool',pool,t*.61,2)
 const [ax,ay]=tall?[35,401]:[448,128]
 glow(g,ax,ay,28,'#d9faff',.17+.32*Math.sin(t*1.1)**2)
 const [cx,cy]=tall?[51,406]:[420,128]
 mistBank(g,cx,cy,58,27,t*1.6,false)
 waterRings(g,cx,cy+5,t,29)
 const [sx,sy]=tall?[76,178]:[499,17]
 glow(g,sx,sy,66,'#ffed8a',.12+.37*Math.sin(t*.8)**2)
 if(tall)sunbeams(g,t,75,153,1.8,140,29)
 else sunbeams(g,t,507,7,1.84,130,32)
 fallingWater(g,t,tall?[[65,309,18,27],[49,344,44,60]]:
  [[447,31,33,49],[428,81,32,39],[401,90,20,33]])
}

function leafDrops(g,tall,t){
 const leaves=tall?[[1,233,57,67],[52,355,65,56]]:
  [[210,33,73,92],[295,80,77,57],[548,18,42,59]]
 for(const [i,area] of leaves.entries())bendPatch(g,'monstera-leaf'+i,area,t*.68+i,2.3)
 const highlights=tall?[2,233,113,218]:[311,2,294,142]
 sweepLight(g,tall?'monstera-tall':'monstera-wide',highlights,t,'water',.47,28)
 const [sx,sy]=tall?[65,116]:[325,23]
 glow(g,sx,sy,65,'#d9ffb0',.12+.39*Math.sin(t*.7)**2)
 if(tall)sunbeams(g,t,62,93,1.4,188,29)
 else sunbeams(g,t,307,6,1.36,132,39)
 const [cx,cy]=tall?[46,232]:[282,44]
 mistBank(g,cx,cy,tall?53:111,28,t*1.25,false)
 const points=tall?[[33,325],[84,347],[68,443],[99,421],[50,303],[95,320]]:
  [[435,139],[476,139],[517,116],[563,96],[392,108],[319,126]]
 for(const [i,[x,y]] of points.entries()){
  const phase=(t*.28+i*.29)%1
  const fall=Math.max(0,(phase-.73)/.27)
  const top=y+fall*fall*22
  const r=.86+Math.min(1,phase*1.8)*1.04
  const alpha=Math.min(1,phase*6,(1-phase)*8)
  g.save()
  g.globalAlpha*=alpha
  glow(g,x,top,5,'#d1fff8',.29)
  g.fillStyle='#a4e1dc77'
  g.beginPath()
  g.ellipse(x,top,r,r*1.4,0,0,Math.PI*2)
  g.fill()
  g.fillStyle='#f7ffff'
  g.fillRect(x-r*.7,top-r*.65,.95,.95)
  g.restore()
 }
}

// Each foreground stalk bends around its own base. The distant rows stay fixed.
function lavenderField(g,tall,t){
 const flowers=tall?[[0,311,39,75],[39,304,42,126],[81,309,39,140],[1,381,56,101]]:
  [[156,96,102,58],[267,89,98,65],[373,87,82,67],[458,67,59,87],[517,49,62,105],[579,39,61,115]]
 for(const [i,area] of flowers.entries()){
  bendPatch(g,'lavender-row'+tall+i,area,t*1.22-i*.67,4.7)
 }
 const [x,y]=tall?[92,192]:[507,29]
 glow(g,x,y,43,'#ffc178',.14+.28*Math.sin(t*.89)**2)
 const field=tall?[0,268,120,204]:[201,84,439,70]
 sweepLight(g,'lavender-light'+tall,field,t+1,'gold',.23,39,true)
 const [left,top,width,height]=field
 for(let i=0;i<21;i++){
  const f=(t*.16+i*.618)%1
  const px=left+f*width,py=top+height*(.15+.68*(i*.23%1))-Math.sin(f*Math.PI)*14
  g.fillStyle='rgba(255,225,169,'+Math.sin(f*Math.PI)*.61+')'
  g.fillRect(px,py,1.3,1.3)
 }
}

function rosePath(g,tall,t){
 const flowers=tall?[[1,112,39,58],[77,111,40,49],[7,201,36,79]]:
  [[250,11,88,62],[498,0,72,65],[573,58,54,80]]
 for(const [i,area] of flowers.entries())bendPatch(g,'rose-bush'+i,area,t*.67+i*.83,2.8,true)
 const [sx,sy]=tall?[56,369]:[431,126]
 canopyShadow(g,sx,sy,tall?70:118,53,t*.91)
 const [cx,cy]=tall?[82,276]:[439,77]
 glow(g,cx,cy,57,'#ffdd86',.16+.4*Math.sin(t*.81)**2)
 if(tall)sunbeams(g,t,93,229,1.81,160,26)
 else sunbeams(g,t,449,4,1.69,143,37)
 const [fx,fy]=tall?[63,392]:[425,133]
 glow(g,fx,fy,47,'#ffce70',.17+.34*Math.cos(t*.78)**2)
 falling(g,t,tall?[23,149,88,180]:[317,7,282,140],tall?16:24,'petal')
 softLights(g,tall?[[49,207,13],[79,232,9]]:[[390,29,15],[469,40,15]],'#ffd3a3',t)
}

function frostLight(g,tall,t){
 const area=tall?[0,187,120,255]:[279,0,361,154]
 // A cold front travels along the ice. Reveal the fine original crystals through condensation.
 const [x,y,w,h]=area
 const src=motionCrop(g,'frost-pane'+tall,x,y,w,h)
 const layer=lightLayer(w,h)
 layer.clearRect(0,0,w,h)
 layer.filter='blur(3px)'
 layer.drawImage(src,0,0,w,h)
 layer.filter='none'
 const f=.5+.39*Math.sin(t*.54)
 const band=layer.createLinearGradient(0,h,w,0)
 band.addColorStop(0,'#fff0')
 band.addColorStop(f*.76,'#ffffff10')
 band.addColorStop(f,'#ffffffbf')
 band.addColorStop(f+(1-f)*.4,'#ffffff22')
 band.addColorStop(1,'#fff0')
 layer.globalCompositeOperation='destination-in'
 layer.fillStyle=band
 layer.fillRect(0,0,w,h)
 const edge=tall?layer.createLinearGradient(0,0,0,h):layer.createLinearGradient(0,0,w,0)
 edge.addColorStop(0,'#fff0')
 edge.addColorStop(.14,'#fff')
 edge.addColorStop(.86,'#fff')
 edge.addColorStop(1,'#fff0')
 layer.fillStyle=edge
 layer.fillRect(0,0,w,h)
 layer.globalCompositeOperation='source-over'
 g.drawImage(layer.canvas,x,y,w,h)
 sweepLight(g,'frost-crystals'+tall,area,t*.67,'glass',-.72,21,true)
}

// Move the paper and its soft edge as one piece, with a stationary string.
function chimeMotion(g,tall,t){
 breezeTips(g,'chime-leaves',tall,t,tall?[[79,222,41,58]]:[[61,72,61,52],[161,0,55,45]],2.6,true)
 const x=tall?64:135,y=tall?362:94
 const h=tall?78:49
 const source=motionCrop(g,'chime-strip'+tall,x-32,y,64,h)
 const gust=.74+.26*Math.cos(t*.79)
 const rows=source.height
 const scale=source.width/64
 for(let row=0;row<rows;row++){
  const f=row/rows
  const offset=(tall?-14:15)*f*f
  const shift=gust*f*(6*Math.sin(t*1.98-f*.84)+1.7*f*Math.sin(t*3.44-f*2.1))
  const py=y+f*h
  const rowHeight=h/rows+.06
  // The entire strip moves at the same speed. Ease back to the original image
  // in the out-of-focus background on both sides of the strip.
  const center=32+offset
  const left=center-(tall?11:8),right=center+(tall?11:8)
  const start=Math.max(0,left-10),end=Math.min(64,right+10)
  g.drawImage(source,start*scale,row,(left-start)*scale,1,x-32+start,py,left-start+shift,rowHeight)
  g.drawImage(source,left*scale,row,(right-left)*scale,1,x-32+left+shift,py,right-left,rowHeight)
  g.drawImage(source,right*scale,row,(end-right)*scale,1,x-32+right+shift,py,end-right-shift,rowHeight)
 }
 sweepLight(g,'chime-glass'+tall,tall?[25,265,72,62]:[109,34,48,41],t*1.14,'glass',.18,8,true)
}

// Keep the underlying scene fixed. Each crop has its own anchors for the moving detail.
function stormParticles(g,tall,t,snow){
 const w=tall?120:640,h=tall?(snow?376:344):154
 const count=snow?(tall?110:190):(tall?88:165)
 const slant=snow?(tall?-.59:.66):.15
 const gust=snow?Math.sin(t*1.4)*.23:0
 g.save()
 clipArea(g,0,0,w,h)
 for(let i=0;i<count;i++){
  const speed=snow?18+i%21:42+i%34
  const y=(i*53.7+Math.sin(i*3.51)*45+t*speed)%(h+26)-13
  const x=((i*73.71+Math.sin(i*2.31)*34+y*slant+gust*33)%w+w)%w
  const length=snow?3+i%8:9+i%13
  const alpha=(snow?.5:.4)*Math.min(1,(y+13)/14,(h+13-y)/22)
  g.strokeStyle='rgba(226,240,255,'+alpha+')'
  g.lineWidth=snow?.8+i%3*.26:.55+i%3*.17
  g.beginPath()
  g.moveTo(x,y)
  g.lineTo(x-(slant+gust)*length,y-length)
  g.stroke()
 }
 g.restore()
}
function rainField(g,tall,t){
 const grass=tall?[[1,393,41,99],[49,374,61,117]]:
  [[108,124,110,29],[236,121,140,32],[421,118,102,35]]
 for(const [i,area] of grass.entries())bendPatch(g,'rain-grass'+i,area,t*1.32+i,2.4)
 const [lx,ly]=tall?[61,326]:[371,112]
 mistBank(g,lx+Math.sin(t*.85)*22,ly,tall?64:129,18,t*1.94,false)
 const [sx,sy]=tall?[61,210]:[401,57]
 glow(g,sx,sy,tall?68:120,'#b5d8ff',.12+.32*Math.sin(t*.87)**2)
 const [cx,cy]=tall?[62,330]:[298,106]
 mistBank(g,cx,cy,tall?78:157,24,t*1.55,false)
 const [fx,fy]=tall?[62,365]:[472,122]
 glow(g,fx,fy,tall?55:88,'#ddffca',.15+.32*Math.sin(t*.82)**2)
 for(let i=0;i<34;i++){
  const phase=(t*1.21+i*.618)%1
  const x=(i*41.83)%(tall?120:640),y=(tall?349:117)+i*19.37%(tall?92:27)
  const k=Math.sin(phase*Math.PI)
  g.fillStyle='rgba(225,247,255,'+k*.63+')'
  g.fillRect(x-2*phase,y-5*k,1.1,1.1)
  g.fillRect(x+2*phase,y-3*k,1,1)
 }
 stormParticles(g,tall,t,false)
 const [x,y,w]=tall?[0,346,120]:[205,122,340]
 for(let i=0;i<22;i++){
  const phase=(t*.85+i*.43)%1
  const px=x+i*43.3%w,py=y+i*7.23%15
  glow(g,px,py,3,'#e1fbff',Math.sin(Math.PI*phase)*.62)
 }
}
// Suppress the bolt baked into the photograph while retaining the cloud texture.
// The replacement lightning is drawn in stages and disappears between strikes.
const stormSkies=new Map()
function stormSky(g,tall){
 if(stormSkies.has(tall))return stormSkies.get(tall)
 const x=tall?0:330,y=tall?194:0,w=tall?120:310,h=tall?138:108
 const src=motionCrop(g,'storm',x,y,w,h)
 const canvas=document.createElement('canvas')
 canvas.width=src.width
 canvas.height=src.height
 const ctx=canvas.getContext('2d')
 ctx.drawImage(src,0,0)
 const image=ctx.getImageData(0,0,canvas.width,canvas.height)
 const data=image.data
 const cx=tall?60:515,cy=tall?250:25
 for(let row=0;row<canvas.height;row++){
  const py=y+row*h/canvas.height
  const distance=Math.max(0,(py-cy)/(y+h-cy))
  const center=cx+(tall?18:-5)*distance
  for(let col=0;col<canvas.width;col++){
   const px=x+col*w/canvas.width
   const i=(row*canvas.width+col)*4
   const region=Math.min(1,Math.max(0,1-Math.abs(px-center)/(tall?90:200)))
   const fade=Math.min(1,Math.max(0,(py-cy+16)/17))*
    Math.min(1,Math.max(0,(y+h-py)/2))
   const amount=region*fade
   // Match each cloud row to its darker neighbors instead of painting a black line.
   const base=29+distance*21
   const haze=Math.min(1,Math.max(0,(data[i+1]-47)/68))
   const remove=Math.min(1,amount*(1.45+2.1*haze))
   const tint=base+Math.sin(px*.06+py*.1)*3
   data[i]=data[i]*(1-remove)+(tint+20)*remove
   data[i+1]=data[i+1]*(1-remove)+tint*remove
   data[i+2]=data[i+2]*(1-remove)+(tint+38)*remove
  }
 }
 ctx.putImageData(image,0,0)
 // Keep real cloud detail across the area previously occupied by the bolt.
 const cloud=motionCrop(g,'storm-cloud',tall?0:145,tall?128:0,tall?120:180,tall?80:75)
 const cover=document.createElement('canvas')
 cover.width=canvas.width
 cover.height=canvas.height
 const mask=cover.getContext('2d')
 mask.drawImage(cloud,0,0,cover.width,cover.height)
 const layer=mask.getImageData(0,0,cover.width,cover.height)
 for(let row=0;row<cover.height;row++){
  const v=row/cover.height
  for(let col=0;col<cover.width;col++){
   const u=col/cover.width
   const a=Math.min(1,v*4,(1-v)*7,tall?1:u*4)
   layer.data[(row*cover.width+col)*4+3]=255*a*a*(3-2*a)
  }
 }
 mask.putImageData(layer,0,0)
 const sky={canvas,x,y,w,h,cloud:cover}
 stormSkies.set(tall,sky)
 return sky
}

function lightning(g,tall,t){
 const sky=stormSky(g,tall)
 g.drawImage(sky.canvas,sky.x,sky.y,sky.w,sky.h)
 const x=tall?57:527,y=tall?246:23
 const bottom=tall?328:107
 const {cloud}=sky
 const drift=Math.sin(t*.43)
 g.save()
 clipArea(g,sky.x,sky.y,sky.w,sky.h)
 g.globalCompositeOperation='soft-light'
 g.globalAlpha=.84
 g.drawImage(cloud,sky.x-10+drift*9,sky.y,sky.w+20,sky.h)
 g.restore()
 // Slow cloud banks move at different speeds independently of the strike.
 const clouds=tall?[[43,189,54,28],[80,234,48,20],[32,270,44,14]]:
  [[292,25,104,22],[430,18,112,24],[536,36,101,24]]
 for(const [i,[cx,cy,rx,ry]] of clouds.entries()){
  g.save()
  g.globalAlpha=.6
  mistBank(g,cx+Math.sin(t*.28+i)*rx*.14,cy,rx,ry,t*.85+i*3,false)
  g.restore()
 }
 const wind=t*.9
 const [wx,wy,ww,wh]=tall?[0,245,120,83]:[0,38,640,69]
 g.save()
 clipArea(g,wx,wy,ww,wh)
 for(let i=0;i<(tall?62:170);i++){
  const phase=(wind*(.31+i%5*.04)+Math.sin(i*143.12)*17+18)%1
  const px=wx+(i*37.9+Math.sin(i*1.8)*46+64)%ww+phase*24
  const py=wy+phase*wh
  g.strokeStyle='rgba(215,217,255,'+(.29*Math.sin(phase*Math.PI))+')'
  g.lineWidth=.46
  g.beginPath()
  g.moveTo(px,py)
  g.lineTo(px+2,py+7)
  g.stroke()
 }
 g.restore()
 const cycle=Math.floor(t/5.8)
 const age=t%5.8
 const start=x+Math.sin(cycle*1.83)* (tall?12:38)
 const build=Math.max(0,Math.min(1,(age-.62)/.44))
 const power=age<.62?0:age<1.06?build:Math.exp(-(age-1.06)*1.55)
 const ambient=.12+.09*Math.sin(t*.79)
 glow(g,start,y,tall?65:127,'#d680ff',ambient+.55*power)
 glow(g,start,y+22,tall?54:92,'#b277ff',.12+.4*power)
 if(power<.012)return
 const points=[]
 const end=start+(tall?17:-14)+Math.cos(cycle*.71)*12
 // A new, irregular path per strike. Keep its endpoints anchored in the cloud and ground.
 const steps=36
 const jitter=(i,seed)=>{
  const n=Math.sin(i*16.137+cycle*43.71+seed)*43758.54
  return n-Math.floor(n)-.5
 }
 for(let i=0;i<=steps;i++){
  const f=i/steps
  const sway=Math.sin(f*Math.PI)*(Math.sin(f*8+cycle)*8+jitter(i,2)*6)
  const px=start+(end-start)*f+sway
  points.push([px,y+(bottom-y)*f+jitter(i,5)*1.35])
 }
 g.save()
 g.lineJoin='round'
 g.lineCap='round'
 g.globalCompositeOperation='screen'
 function branch(line,width,alpha){
  g.beginPath()
  for(const [px,py] of line)g.lineTo(px,py)
  g.globalAlpha=alpha*power*.48
  g.strokeStyle='#c99bff'
  g.lineWidth=width*4
  g.stroke()
  g.globalAlpha=alpha*power
  g.strokeStyle='#fff7ff'
  g.lineWidth=width
  g.stroke()
 }
 const count=Math.ceil(build*steps)
 for(const i of [3,8,13,17,24,28]){
  if(i>=count)break
  const [px,py]=points[i]
  const sign=i%2?-1:1
  const side=[[px,py]]
  const length=Math.min(steps-i,Math.ceil(8+8*jitter(i,3)))
  const spread=(tall?3:5.3)+jitter(i,6)*4
  for(let j=1;j<=length;j++){
   const sx=px+sign*j*spread+jitter(j,i)*5
   const sy=py+j*2.6+jitter(j,i+9)*4
   side.push([sx,sy])
  }
  branch(side,.32,.68)
  const [bx,by]=side[3]
  branch([[bx,by],[bx+sign*4,by+5],[bx+sign*9,by+6],[bx+sign*10,by+12]],.21,.52)
 }
 branch(points.slice(0,count+1),.92,1)
 g.restore()
 glow(g,end,bottom,26,'#edb3ff',power*.45*build)
 glow(g,end,bottom+16,55,'#dfa4ff',power*.32*build)
}

// Advect a soft noise field inside each bank of fog. The trees and mountains stay still.
function mistBank(g,x,y,rx,ry,t,vertical,tint=[224,237,246]){
 if(!steamField)steamField=createSteamField()
 const {canvas,ctx,pixels,sample}=steamField
 const data=pixels.data
 const speed=vertical?1.65:.67
 for(let row=0;row<canvas.height;row++){
  const v=row/canvas.height*2-1
  for(let col=0;col<canvas.width;col++){
   const u=col/canvas.width*2-1
   const i=(row*canvas.width+col)*4
   const edge=Math.max(0,1-u*u-v*v)
   const a=u*3.3-(vertical?0:t*speed)
   const b=v*2.2+(vertical?t*speed:0)
   const density=sample(a,b)*.66+sample(a*2.5+9,b*2.5)*.34
   data[i]=tint[0]
   data[i+1]=tint[1]
   data[i+2]=tint[2]
   data[i+3]=Math.round(175*edge*edge*Math.max(0,density-.18))
  }
 }
 ctx.putImageData(pixels,0,0)
 g.drawImage(canvas,x-rx,y-ry,rx*2,ry*2)
}
function forestMist(g,tall,t){
 const areas=tall?[[0,228,115,48],[4,291,109,41]]:
  [[168,81,165,31],[365,49,126,28]]
 for(const [i,area] of areas.entries())bendPatch(g,'mist-valley'+i,area,t*.4+i,4.5)
 const [px,py]=tall?[69,301]:[329,58]
 glow(g,px,py,66,'#d2e4ed',.07+.24*Math.sin(t*.69)**2)
 const [cx,cy]=tall?[50,192]:[347,41]
 glow(g,cx,cy,tall?77:132,'#d2ebff',.13+.4*Math.sin(t*.72)**2)
 const [mx,my]=tall?[55,349]:[425,80]
 mistBank(g,mx+Math.sin(t*.66)*24,my,tall?78:143,33,t*1.64,false)
 const [fx,fy]=tall?[81,286]:[534,52]
 glow(g,fx,fy,57,'#fff4e1',.11+.31*Math.sin(t*.96)**2)
 const wisps=tall?[[42,247,58,27],[89,287,50,21],[40,330,48,27]]:
  [[305,79,126,32],[387,96,95,27],[233,103,112,25]]
 for(const [i,[x,y,rx,ry]] of wisps.entries()){
  mistBank(g,x+Math.sin(t*.4+i)*rx*.19,y,rx,ry,t+i*3,false)
 }
}

function blizzard(g,tall,t){
 const [mx,my]=tall?[53,390]:[402,132]
 const gust=Math.sin(t*.75)
 mistBank(g,mx+gust*33,my,tall?59:137,22,t*2.2,false)
 driftingSnow(g,t,tall?[5,349,113,68]:[132,113,373,39],47,1.42)
 const [sx,sy]=tall?[70,203]:[398,62]
 glow(g,sx,sy,tall?78:121,'#c2e4ff',.12+.31*Math.sin(t*.71)**2)
 const wind=tall?-1:1
 const banks=tall?[[67,262,69,49],[49,368,62,23]]:[[238,96,149,36],[505,97,124,33]]
 for(const [i,[x,y,w,h]] of banks.entries()){
  mistBank(g,x+Math.sin(t*.77+i)*25,y,w,h,wind*t*2.2+i*3,false)
 }
 stormParticles(g,tall,t,true)
}
function lakeLight(g,tall,t){
 const shore=tall?[[0,353],[120,353],[120,499],[0,499]]:[[0,121],[640,121],[640,154],[0,154]]
 shoreRipples(g,'sun-lake'+tall,shore,t*.8,1.54)
 const clouds=tall?[[1,92,118,92],[7,190,109,83]]:[[226,0,159,62],[394,0,132,39]]
 breezeTips(g,'lake-cloud',tall,t*.55,clouds,3.8,true)
 const [x,y]=tall?[58,213]:[501,32]
 if(tall)sunbeams(g,t*.64,x,y,1.57,130,31)
 else sunbeams(g,t*.64,x,y,2.09,96,39)
 const area=tall?[23,356,78,141]:[420,123,144,31]
 sweepLight(g,'lake-glints'+tall,area,t*.57,'gold',1.51,tall?30:8,true)
 skyFlock(g,t,tall?[9,265,100,39]:[235,46,161,28],5,'#292630',16)
}
function palmHouse(g,tall,t){
 const palms=tall?[[0,4,52,133],[6,146,71,58]]:
  [[97,52,132,88],[229,2,92,73],[46,2,63,81]]
 for(const [i,area] of palms.entries())bendPatch(g,'palm-frond'+i,area,t*.64+i,3.3,true)
 const [px,py]=tall?[71,388]:[467,137]
 canopyShadow(g,px,py,tall?66:126,44,t*.8)
 if(tall)sunbeams(g,t,83,221,1.77,212,42)
 else sunbeams(g,t,520,37,1.89,133,48)
 const [sx,sy]=tall?[74,277]:[521,69]
 glow(g,sx,sy,71,'#ffedac',.12+.34*Math.sin(t*.97)**2)
 const [fx,fy]=tall?[60,421]:[492,134]
 glow(g,fx,fy,58,'#ffcf7c',.15+.38*Math.sin(t*.87)**2)
 const [x,y,w,h]=tall?[46,134,63,185]:[360,24,198,104]
 for(let i=0;i<41;i++){
  const phase=(t*.12+i*.53)%1
  const px=x+i*48.31%w+Math.sin(t*.76+i)*4
  const py=y+h*phase
  const alpha=Math.sin(phase*Math.PI)**2
  glow(g,px,py,3.3,'#fff5bc',alpha*.64)
  g.fillStyle='rgba(255,244,191,'+alpha*.8+')'
  g.fillRect(px,py,1.4,1.4)
 }
 glow(g,tall?71:521,tall?270:73,40,'#ffe5ae',.14+.12*Math.sin(t*.83))
}

function chimneyPuffs(g,x,y,dx,dy,t){
 for(let i=0;i<12;i++){
  const age=(t*.37+i/12)%1
  const radius=3+age*12
  const px=x+age*dx+Math.sin(i+t*.9)*age*5
  const py=y+age*dy
  const alpha=Math.sin(age*Math.PI)*.46
  glow(g,px,py,radius,'#ffe8dc',alpha)
 }
}
function toyStation(g,tall,t){
 const [x,y]=tall?[54,333]:[490,79]
 // Discrete round puffs drift from the toy chimney, like the original felt steam.
 for(let i=0;i<7;i++){
  const f=(t*.39+i/7)%1
  const cx=x+f*(tall?35:-31)+Math.sin(t+i)*2*f
  const cy=y-f*(tall?41:51)
  const radius=3.4+f*5.2
  g.save()
  g.globalAlpha=Math.min(1,4*f,3*(1-f))*.78
  const puff=g.createRadialGradient(cx-2,cy-2,1,cx,cy,radius)
  puff.addColorStop(0,'#fffaf2')
  puff.addColorStop(.63,'#f4e9dc')
  puff.addColorStop(1,'#a79a87')
  g.fillStyle=puff
  g.beginPath()
  g.arc(cx,cy,radius,0,Math.PI*2)
  g.fill()
  g.restore()
 }
 const [lx,ly]=tall?[46,350]:[480,104]
 glow(g,lx,ly,16,'#ffcf67',.36+.42*Math.sin(t*1.2)**2)
 const water=tall?[85,405,35,61]:[160,126,110,28]
 sweepLight(g,'train-pond'+tall,water,t,'glass',.32,14,true)
 const clouds=tall?[[0,54,52,39],[66,9,54,28]]:[[162,2,93,43],[276,3,83,34]]
 for(const [i,area] of clouds.entries())bendPatch(g,'toy-sky'+tall+i,area,t*.54+i,3.6)
}

function paperValley(g,tall,t){
 const clouds=tall?[[0,51,48,56],[57,92,63,45]]:
  [[110,1,127,36],[378,3,94,32]]
 for(const [i,area] of clouds.entries())bendPatch(g,'paper-cloud'+i,area,t*.54+i,4.6)
 const [cx0,cy0]=tall?[69,333]:[491,80]
 const [lx,ly]=tall?[49,423]:[293,129]
 glow(g,cx0,cy0,42,'#ffdd84',.1+.28*Math.cos(t*.94)**2)
 glow(g,lx,ly,46,'#bef9ff',.11+.27*Math.sin(t*.72)**2)
 const [fx,fy]=tall?[56,369]:[296,133]
 reflectedLight(g,t,tall?[24,345,66,80]:[232,117,100,34],'#f8ffff7f')
 glow(g,fx,fy,41,'#aafff8',.1+.31*Math.sin(t*.92)**2)
 const [cx,cy]=tall?[66,185]:[320,42]
 glow(g,cx,cy,64,'#fff3ae',.1+.34*Math.sin(t*.83)**2)
 const [sx,sy]=tall?[42,130]:[170,22]
 for(let i=0;i<3;i++){
  const phase=(t*.13+i*.33)%1
  const x=sx+phase*(tall?57:143),y=sy+Math.sin(i*2+t)*4+i*6
  const wing=3*Math.sin(t*4+i)
  g.strokeStyle='rgba(54,77,93,'+Math.sin(phase*Math.PI)+')'
  g.lineWidth=1.2
  g.beginPath()
  g.moveTo(x-4,y-wing)
  g.lineTo(x,y)
  g.lineTo(x+4,y-wing)
  g.stroke()
 }
 falling(g,t,tall?[0,317,80,152]:[390,0,250,150],tall?17:25,'petal')
}
// Advect density up from a fixed outlet. The plume widens and curls downwind.
function chimneyDraft(g,x,y,height,drift,t){
 if(!steamField)steamField=createSteamField()
 const {canvas,ctx,pixels,sample}=steamField
 const data=pixels.data
 const span=Math.abs(drift)+height*.49
 for(let row=0;row<canvas.height;row++){
  const age=1-row/canvas.height
  const v=age*4-t*1.1
  const center=age*age*drift+age*height*.21*(sample(5,v)-.5)
  const width=3+age*height*.19
  for(let col=0;col<canvas.width;col++){
   const u=((col/canvas.width-.5)*2*span-center)/width
   const i=4*(row*canvas.width+col)
   if(Math.abs(u)>2){data[i+3]=0;continue}
   const curl=u+(sample(u*1.6+10,v*2)-.5)*.86
   const density=sample(curl,v)*.7+sample(curl*2.5+4,v*2.3)*.3
   data[i]=255
   data[i+1]=224
   data[i+2]=223
   data[i+3]=195*Math.max(0,density-.11)*Math.exp(-curl*curl)*Math.min(1,age*14,(1-age)*3)
  }
 }
 ctx.putImageData(pixels,0,0)
 g.drawImage(canvas,x-span,y-height,span*2,height)
}
function macarons(g,tall,t){
 if(tall){
  bendPatch(g,'macaron-vapor',[6,5,63,84],t*.82,5.3)
  chimneyDraft(g,53,91,88,-28,t)
  chimneyDraft(g,36,106,54,-22,t+2)
  mistBank(g,33,246,18,14,t*.93,true,[255,213,228])
 }else{
  breezeTips(g,'factory-bloom',false,t,[[43,0,112,42],[0,56,47,61]],2.6,true)
  windFall(g,t*.95,[39,3,182,117],15,'petal')
  chimneyDraft(g,288,23,34,13,t)
  chimneyDraft(g,305,17,26,14,t+.7)
  mistBank(g,462,83,29,22,t*1.46,true,[255,220,222])
 }
}
function croissantStreet(g,tall,t){
 if(tall){
  bendPatch(g,'bread-smoke',[6,99,38,52],t*.94,3.1)
  chimneyDraft(g,23,153,67,18,t)
  breezeTips(g,'bread-awning',true,t,[[0,252,76,40]],1.85,true)
  canopyShadow(g,93,354,30,46,t*.71)
 }else{
  breezeTips(g,'bread-tree',false,t,[[72,0,118,32],[10,61,82,62],[598,82,42,38]],2.9,true)
  breezeTips(g,'bread-awning',false,t,[[424,40,101,35]],1.6,true)
  canopyShadow(g,260,138,111,33,t*.91)
  windFall(g,t*.84,[38,0,200,138],11,'rust')
 }
}
function cookieVillage(g,tall,t){
 const river=tall?[[42,344],[65,343],[118,371],[109,392],[68,435],[33,465],[17,479],[0,458],[0,437],[33,418],[81,375],[49,362]]:
  [[209,106],[229,106],[249,116],[280,126],[301,154],[196,154],[178,138],[174,125],[205,118]]
 shoreRipples(g,'cookie-river'+tall,river,t,1.7)
 if(tall){
  g.save()
  g.globalCompositeOperation='screen'
  for(let x=0;x<120;x++){
   const phase=x*.055+t*.61
   const y=56+.34*x+9*Math.sin(phase)+4*Math.sin(phase*2.1-t)
   const ribbon=g.createLinearGradient(0,y-54,0,y+6)
   ribbon.addColorStop(0,'#4dddc800')
   ribbon.addColorStop(.81,'#51f5be59')
   ribbon.addColorStop(1,'#51ffbc00')
   g.fillStyle=ribbon
   g.globalAlpha=.55+.32*Math.cos(x*.32-t*.83)
   g.fillRect(x,y-54,1,60)
  }
  g.restore()
 }
 winterFlurries(g,t*.79,tall,tall?[114,308]:[355,64],tall?162:183,tall?[0,0,120,190]:[82,0,350,122])
}

function greenTerminal(g,tall,t){
 const [x,y,w,h]=tall?[58,285,47,40]:[456,24,70,55]
 const lines=['> BOOT OK','MEM  64K','> LOAD A:','READING...','> RUN']
 const step=Math.floor(t*8)%72
 const size=tall?4.7:6.7
 g.save()
 clipArea(g,x,y,w,h)
 const glass=g.createRadialGradient(x+w*.48,y+h*.49,1,x+w*.48,y+h*.49,w*.58)
 glass.addColorStop(0,'#287143ed')
 glass.addColorStop(1,'#0b291ee0')
 g.fillStyle=glass
 g.fillRect(x,y,w,h)
 g.fillStyle='#021a1245'
 for(let row=0;row<h;row+=1.5)g.fillRect(x,y+row,w,.52)
 const scan=y+(t*18)%h
 const light=g.createLinearGradient(0,scan-8,0,scan+8)
 light.addColorStop(0,'#a4ff8800')
 light.addColorStop(.5,'#b6ff842c')
 light.addColorStop(1,'#a4ff8800')
 g.fillStyle=light
 g.fillRect(x,scan-8,w,16)
 g.fillStyle='#cdffab'
 g.font=size+'px monospace'
 for(let i=0;i<lines.length;i++){
  const count=Math.max(0,Math.min(lines[i].length,step-i*11))
  const row=y+size*(i+1.5)
  g.fillText(lines[i].slice(0,count),x+4,row)
  if(step>=i*11&&step<(i+1)*11&&Math.sin(t*6)>0)g.fillRect(x+4+size*.6*count,row-size*.72,3,size*.72)
 }
 if(step>48){
  const progress=Math.min(1,(step-48)/17)
  g.strokeStyle='#aaf693'
  g.strokeRect(x+4,y+h-7,w-8,3)
  g.fillRect(x+5,y+h-6,(w-10)*progress,1.5)
 }
 g.restore()
 const leaves=tall?[30,144,54,112]:[283,4,85,112]
 bendPatch(g,'terminal-plant'+tall,leaves,t*.74,1.9,true)
}

// Draw the game in the screen's own coordinates, including the sloped bezel.
function arcadeGame(g,tall,t){
 const [fx,fy]=tall?[91,410]:[187,134]
 const power=.5+.5*Math.cos(t*1.65)
 floorLight(g,t,fx,fy,26,tall?49:16,'#fe3c8e',power)
 const machines=tall?[[54,278],[83,265],[94,253]]:[[242,64],[297,64],[347,54],[399,57]]
 for(const [i,[mx,my]] of machines.entries()){
  const pulse=.5+.5*Math.sin(t*2.4+i*1.83)
  glow(g,mx,my,18,'#758aff',.12+.39*pulse)
  glow(g,mx,my-23,13,'#ff794d',.12+.36*(1-pulse))
 }
 const [x,y,w,h,skew]=tall?[9,267,26,44,8]:[492,35,70,69,-23]
 g.save()
 g.translate(x,y)
 g.transform(w/64,0,skew/64,h/64,0,0)
 clipArea(g,0,0,64,64)
 g.fillStyle='#111126'
 g.fillRect(0,0,64,64)
 for(let i=0;i<29;i++){
  g.fillStyle=i%2?'#a7edffc4':'#ffe8da93'
  g.fillRect(i*19.6%64,(i*37+t*8)%64,1,1)
 }
 const player=32+18*Math.sin(t*1.7)
 for(let i=0;i<3;i++){
  const age=(t*.9+i/3)%1
  const x=32+18*Math.sin((t-age/.9)*1.7)
  g.fillStyle='#ffe0b3'
  g.fillRect(x,54-age*48,1.6,4)
 }
 const wave=Math.sin(t*1.44)*7
 for(let i=0;i<10;i++){
  const dx=10+(i%5)*10+wave,dy=8+Math.floor(i/5)*10+Math.sin(t*1.2+i)*3
  g.fillStyle=i<5?'#ef8ece':'#9ae6ff'
  g.fillRect(dx-3,dy,6,3)
  g.fillRect(dx-4,dy+2,2,3)
  g.fillRect(dx+2,dy+2,2,3)
  g.fillStyle='#fff3cb'
  g.fillRect(dx-1,dy+1,2,1)
 }
 g.fillStyle='#ffdafa'
 g.fillRect(player-1,49,3,7)
 g.fillRect(player-4,53,9,4)
 g.fillStyle='#ff914b'
 g.fillRect(player-1,57,3,2+Math.sin(t*8)**2*3)
 g.restore()
 glow(g,x+w*.5+skew*.5,y+h*.5,24,'#d4a8ff',.11+.21*power)
}

function videoStore(g,tall,t){
 const [fx,fy]=tall?[46,386]:[223,115]
 const area=tall?[0,237,115,112]:[409,1,230,149]
 sweepLight(g,tall?'tapes-tall':'tapes-wide',area,t,'glass',.34,23)
 const [lx,ly]=tall?[73,159]:[124,45]
 glow(g,lx,ly,38,'#ffce7f',.17+.38*Math.sin(t*1.17)**2)
 glow(g,fx,fy,61,'#91caff',.11+.32*Math.cos(t*.93)**2)
 const [cx,cy]=tall?[62,234]:[247,39]
 glow(g,cx,cy,48,'#9ec0ff',.1+.3*Math.sin(t*.77)**2)
 const [x,y,w,h]=tall?[19,207,21,19]:[61,23,42,44]
 g.save()
 clipArea(g,x,y,w,h)
 const scan=y+(t*12)%h
 const light=g.createLinearGradient(0,scan-5,0,scan+5)
 light.addColorStop(0,'#c2daff00')
 light.addColorStop(.4,'#c2daff99')
 light.addColorStop(1,'#c2daff00')
 g.fillStyle=light
 g.fillRect(x,scan-5,w,10)
 for(let i=0;i<85;i++){
  const px=x+(i*13.41+Math.floor(t*8)*11.8)%w
  const py=y+(i*21.66+t*2)%h
  g.fillStyle='rgba(220,240,255,'+(.25+.38*Math.sin(i+t*5)**2)+')'
  g.fillRect(px,py,1.5,.88)
 }
 g.restore()
 glow(g,x+w/2,y+h/2,24,'#84bcff',.22+.17*Math.sin(t*1.7))
 softLights(g,tall?[[54,159,18],[87,199,13]]:[[125,43,18],[234,11,13]],'#ffdb9b',t)
}
function rover(g,tall,t){
 const horizon=tall?[0,303,120,48]:[130,78,308,35]
 const [x,y,w,h]=horizon
 for(let i=0;i<3;i++){
  const f=(t*.13+i/3)%1
  g.save()
  g.globalAlpha=Math.sin(f*Math.PI)
  mistBank(g,x+f*w,y+h*.54,w*.38,h*.63,t*2+i*5,false,[255,165,100])
  g.restore()
 }
 const [cx,cy]=tall?[53,307]:[489,15]
 const pulse=Math.max(0,Math.sin(t*2.14))**4
 glow(g,cx,cy,12,'#ffaf61',pulse)
 glow(g,cx,cy,4,'#fff3ce',pulse)
 sweepLight(g,'rover-shell'+tall,tall?[8,300,95,58]:[451,9,143,73],t,'glass',.18,13,true)
 const [dx,dy]=tall?[48,386]:[431,112]
 for(let i=0;i<3;i++){
  const f=(t*.41+i/3)%1
  g.save()
  g.globalAlpha=Math.sin(f*Math.PI)
  mistBank(g,dx-f*(tall?57:122),dy-9*f,28+f*31,9+7*f,t*2+i*2,false,[238,138,79])
  g.restore()
 }
}

function orbitalStation(g,tall,t){
 skyMotion(g,'space-station'+tall,tall?[0,0,120,229]:[0,0,186,73],t)
 const solar=tall?[[0,284,43,73],[93,285,27,78]]:[[401,1,85,40],[376,85,85,65]]
 for(const [i,area] of solar.entries()){
  sweepLight(g,'solar'+tall+i,area,t+i*.65,'glass',.33,12,true)
 }
 const hull=tall?[26,296,76,47]:[380,43,258,48]
 sweepLight(g,'orbital-hull'+tall,hull,t,'glass',.12,22,true)
 if(!tall){
  sweepLight(g,'station-ring',[511,1,112,137],t+1.7,'glass',1.56,16,true)
 }
 const lights=tall?[[31,310],[67,299],[91,316]]:[[389,58],[440,52],[534,58],[578,6]]
 for(const [i,[x,y]] of lights.entries()){
  const pulse=Math.max(0,Math.cos(t*2.44-i*1.42))**5
  glow(g,x,y,7,'#93ddff',pulse)
  spark(g,x,y,2.3,pulse)
 }
 const clouds=tall?[0,405,120,94]:[158,96,209,57]
 sweepLight(g,'orbit-sea'+tall,clouds,t,'water',.27,32,true)
}

function lunarLander(g,tall,t){
 skyMotion(g,'lander-stars'+tall,tall?[0,0,120,117]:[0,0,344,70],t)
 const craft=tall?[67,264,53,80]:[513,4,108,104]
 sweepLight(g,'lander-foil'+tall,craft,t,'glass',.23,17,true)
 const terrain=tall?[0,357,120,122]:[19,104,399,50]
 sweepLight(g,'lander-ground'+tall,terrain,t+2,'glass',.15,35,true)
 const [dx,dy]=tall?[89,142]:[373,24]
 const moonlight=tall?[dx-17,dy-17,34,34]:[dx-21,dy-21,42,42]
 sweepLight(g,'lander-earth'+tall,moonlight,t,'water',.53,9,true)
 const visor=tall?[20,293,18,18]:[443,32,19,20]
 sweepLight(g,'lunar-visor'+tall,visor,t+1,'glass',.41,4,true)
 const [x,y]=tall?[32,305]:[451,43]
 const f=(t*.34)%1
 spark(g,x+f*6,y-3*f,3.8,Math.sin(f*Math.PI)**4)
 const [lx,ly]=tall?[111,265]:[525,14]
 const pulse=Math.max(0,Math.cos(t*2.1))**5
 glow(g,lx,ly,12,'#ffe08c',pulse*.82)
 glow(g,lx,ly,3,'#fffdef',pulse)
 const [cx,cy]=tall?[88,133]:[374,22]
 glow(g,cx,cy,26,'#8cbbff',.1+.14*Math.cos(t*.8))
}

function iceVents(g,tall,t){
 skyMotion(g,'ice-stars'+tall,tall?[0,0,120,137]:[0,0,243,47],t)
 const planet=tall?[22,146,98,101]:[396,0,161,96]
 sweepLight(g,'ice-planet'+tall,planet,t,'gold',.6,23,true)
 const vents=tall?[[23,320],[100,331]]:[[312,116],[539,97],[602,82]]
 for(const [i,[x,y]] of vents.entries()){
  const height=(tall?64:41)*(1+.16*Math.sin(t*1.31+i))
  for(let j=0;j<4;j++){
   const age=(t*.51+j*.25+i*.13)%1
   const px=x+age*8+Math.sin(t*1.6+i)*age*7
   const py=y-age*height
   g.save()
   g.globalAlpha=Math.sin(Math.PI*age)
   mistBank(g,px,py,7+age*22,11+age*21,t*1.8+i*2+j,true)
   g.restore()
  }
  for(let j=0;j<18;j++){
   const f=(t*.74+j*.37)%1
   const px=x+f*(6+12*Math.sin(j*17))
   const py=y-height*f*(1.8-f)
   g.fillStyle='rgba(229,244,255,'+Math.sin(f*Math.PI)*.69+')'
   g.fillRect(px,py,1.1,1.3)
  }
 }
 const ice=tall?[0,350,120,100]:[219,112,418,42]
 sweepLight(g,'ice-cracks'+tall,ice,t,'glass',.15,21,true)
}

// Move only the texture inside a patch. At its edges the displacement falls
// to zero, so the original photo stays aligned with the surrounding scene.
function flowingTexture(g,key,area,t,amplitude,vertical=false){
 const [x,y,w,h]=area
 const source=motionCrop(g,key,x,y,w,h)
 const size=vertical?source.width:source.height
 const length=vertical?h:w
 const step=vertical?w/size:h/size
 for(let i=0;i<size;i++){
  const f=i/size
  const wave=Math.sin(f*17-t*2.3)+.5*Math.sin(f*43-t*3.2)
  const shift=amplitude*wave*Math.sin(Math.PI*f)
  const middle=length*.5+shift
  if(vertical){
   g.drawImage(source,i,0,1,source.height*.5,x+i*step,y,step+.03,middle)
   g.drawImage(source,i,source.height*.5,1,source.height*.5,x+i*step,y+middle,step+.03,h-middle)
  }else{
   g.drawImage(source,0,i,source.width*.5,1,x,y+i*step,middle,step+.03)
   g.drawImage(source,source.width*.5,i,source.width*.5,1,x+middle,y+i*step,w-middle,step+.03)
  }
 }
}

function steamRoom(g,tall,t){
 const [x,y]=tall?[73,204]:[61,70]
 for(let i=0;i<3;i++){
  const age=(t*.34+i/3)%1
  const px=x+(tall?1:-1)*age*25+Math.sin(t*1.4+i)*6
  const py=y-age*(tall?105:72)
  g.save()
  g.globalAlpha=Math.sin(Math.PI*age)
  mistBank(g,px,py,25+age*33,35+age*39,t*1.65+i*2,true)
  g.restore()
 }
 const [cx,cy]=tall?[44,416]:[351,109]
 glow(g,cx,cy,49,'#ff9d43',.11+.36*Math.sin(t*.93)**2)
 const [sx,sy]=tall?[86,297]:[424,57]
 const f=(t*.34)%1
 glow(g,sx,sy+(f-.5)*61,19,'#ffd5a2',.8*Math.sin(f*Math.PI))
 const [vx,vy]=tall?[100,363]:[611,110]
 glow(g,vx,vy,38,'#ffb266',.16+.38*Math.sin(t*1.33)**2)
 if(tall)bubbles(g,t,[82,346,37,55],12)
}

function cassette(g,tall,t){
 const reels=tall?[[54,369],[76,365]]:[[509,88],[537,90]]
 for(const [i,[x,y]] of reels.entries()){
  const r=tall?4.9:6.2
  g.save()
  g.translate(x,y)
  g.scale(1,tall?.86:.91)
  g.rotate(t*(i?2.7:3.35))
  g.fillStyle='#302016'
  g.beginPath()
  g.arc(0,0,r,0,Math.PI*2)
  g.fill()
  for(let j=0;j<3;j++){
   g.rotate(Math.PI*2/3)
   g.fillStyle='#cfb993'
   g.fillRect(1,-.72,r-1,1.44)
  }
  g.fillStyle='#c4916c'
  g.beginPath()
  g.arc(0,0,1.25,0,Math.PI*2)
  g.fill()
  g.restore()
 }
 const [lx,ly]=tall?[14,226]:[221,18]
 const length=tall?28:22
 g.save()
 g.beginPath()
 g.moveTo(lx-4,ly-length*.55)
 g.lineTo(lx+4,ly-length*.55)
 g.lineTo(lx+10,ly+length*.46)
 g.lineTo(lx-10,ly+length*.46)
 g.closePath()
 g.clip()
 for(let i=0;i<5;i++){
  const f=(t*.13+i*.23)%1
  const x=lx+Math.sin(t*.8+i*2)*3
  const y=ly+length*(.5-f)
  g.globalAlpha=Math.sin(f*Math.PI)
  g.fillStyle='#ffb52a'
  g.beginPath()
  g.ellipse(x,y,2.2+Math.sin(t*1.3+i),3.8+Math.sin(t*.87+i)*1.4,.3,0,Math.PI*2)
  g.fill()
  glow(g,x,y,6,'#ffb328',.74)
 }
 g.restore()
 const leaves=tall?[8,28,48,151]:[309,0,129,66]
 bendPatch(g,'cassette-vine'+tall,leaves,t*.87,3.6,true)
 const sun=tall?[14,323,80,56]:[466,43,114,91]
 sweepLight(g,'cassette-edge'+tall,sun,t,'gold',.39,17,true)
 const [left,top,width,height]=tall?[51,372,26,4]:[506,91,34,4]
 g.save()
 clipArea(g,left,top,width,height)
 g.fillStyle='#fbc58084'
 for(let i=0;i<8;i++){
  const f=(t*.48+i/8)%1
  g.fillRect(left+f*width,top+1-f*1.6,1,.75)
 }
 g.restore()
}

function filmCamera(g,tall,t){
 const [x,y]=tall?[54,349]:[480,88]
 const [sx,sy]=tall?[101,154]:[378,26]
 glow(g,sx,sy,74,'#ffcf78',.11+.31*Math.sin(t*.84)**2)
 const [fx,fy]=tall?[47,431]:[341,114]
 canopyShadow(g,fx,fy,tall?63:145,59,t)
 const area=tall?[22,302,85,83]:[412,7,166,137]
 sweepLight(g,tall?'camera-tall':'camera-wide',area,t,'glass',.62,23)
 const phase=(t*.27)%1
 const a=phase*Math.PI
 glow(g,x+Math.cos(a)*12,y+Math.sin(a)*9-8,9,'#ffde91',Math.sin(a)*.68)
 if(tall)bendPatch(g,'camera-canopy',[0,0,120,121],t,2.8,true)
 else bendPatch(g,'camera-curtain',[294,0,49,68],t,2.7,true)
}

function flight(g,tall,t){
 const [sunX,sunY]=tall?[87,272]:[398,66]
 const pulse=.5+.5*Math.sin(t*.94)
 glow(g,sunX,sunY,66,'#ffb455',.13+.45*pulse)
 const [wx,wy]=tall?[42,313]:[401,124]
 glow(g,wx,wy,44,'#ffad68',.18+.47*pulse)
 const [cx,cy]=tall?[35,380]:[215,118]
 mistBank(g,cx+Math.sin(t*.4)*17,cy,tall?52:148,30,t*1.23,false,[253,189,135])
 const clouds=tall?[0,134,120,108]:[1,8,361,67]
 bendPatch(g,'flight-clouds',clouds,t*.62,4,true)
 const [sx,sy]=tall?[33,173]:[221,44]
 glow(g,sx,sy,65,'#f89766',.09+.29*Math.sin(t*.81)**2)
 const [tx,ty]=tall?[13,245]:[610,11]
 const beacon=Math.max(0,Math.sin(t*3.6))**10
 glow(g,tx,ty,9,'#fff6df',beacon)
 spark(g,tx,ty,3.6,beacon)
 const [fx,fy]=tall?[76,354]:[465,96]
 glow(g,fx,fy,32,'#ffc379',.13+.33*Math.cos(t*.74)**2)
}

function sailboat(g,tall,t){
 const water=tall?[0,377,120,122]:[0,132,640,22]
 const sea=tall?[0,377,120,122]:[0,106,426,47]
 flowingTexture(g,'sail-water'+tall,water,t*.53,1.2)
 sweepLight(g,'sail-light'+tall,sea,t,'water',.39,31,true)
 const sails=tall?[31,273,53,87]:[455,13,68,93]
 bendPatch(g,'sail-canvas'+tall,sails,t*.79,2.3,true)
 const [x,y]=tall?[85,371]:[537,127]
 for(let i=0;i<21;i++){
  const f=(t*.39+i*.618)%1
  const px=x+f*(tall?32:95),py=y+f*4+Math.sin(i*1.7+t)*1.5
  g.fillStyle='rgba(235,254,255,'+Math.sin(f*Math.PI)*.55+')'
  g.fillRect(px,py,1.7+3*f,.7)
 }
}

function lisbon(g,tall,t){
 const [x,y]=tall?[56,365]:[508,110]
 const pulse=.5+.5*Math.sin(t*1.4)
 glow(g,x,y,19,'#ffd682',.33+.6*pulse)
 floorLight(g,t,x,tall?395:141,21,tall?45:12,'#ffa342',pulse)
 const [lx,ly]=tall?[35,174]:[313,41]
 glow(g,lx,ly,24,'#ffba62',.25+.48*Math.cos(t*1.35)**2)
 const [cx,cy]=tall?[59,224]:[360,62]
 glow(g,cx,cy,47,'#ffb976',.09+.34*Math.sin(t*.82)**2)
 const flowers=tall?[0,226,34,71]:[132,0,85,81]
 bendPatch(g,'lisbon-flowers',flowers,t,2.6,true)
 falling(g,t*.76,tall?[0,228,45,95]:[126,0,111,128],7,'petal')
}

function rainbow(g,tall,t){
 const [x,y]=tall?[54,243]:[422,52]
 const pulse=.5+.5*Math.sin(t*.78)
 glow(g,x,y,tall?68:105,'#fff0b6',.14+.39*pulse)
 if(tall)sunbeams(g,t,43,211,1.41,191,38)
 else sunbeams(g,t,426,31,1.36,118,46)
 const [cx,cy]=tall?[55,161]:[246,33]
 mistBank(g,cx+Math.sin(t*.44)*15,cy,tall?71:135,36,t*1.29,false)
 const [fx,fy]=tall?[68,360]:[485,117]
 glow(g,fx,fy,60,'#f9e994',.16+.37*pulse)
 const area=tall?[6,222,112,96]:[396,0,213,116]
 sweepLight(g,tall?'rainbow-tall':'rainbow-wide',area,t,'glass',.78,41)
 const [lx,ly]=tall?[48,336]:[376,111]
 canopyShadow(g,lx,ly,tall?64:147,42,t*.67)
}

// The bright bands follow the syrup, with ripples where it meets the pool.
function syrup(g,t,streams){
 for(const [i,[x,y,w,h]] of streams.entries()){
  flowingTexture(g,'syrup'+x+':'+y,[x-w/2,y,w,h],t,1.45,true)
  g.save()
  clipArea(g,x-w/2,y,w,h)
  for(let j=0;j<19;j++){
   const phase=(t*(.36+j%4*.08)+j*.618)%1
   const px=x+(j*7.33%w)-w*.5
   const py=y+phase*h
   const shine=g.createLinearGradient(0,py-12,0,py)
   shine.addColorStop(0,'#ffd3a000')
   shine.addColorStop(1,'#ffe3b2c2')
   g.globalAlpha=Math.sin(phase*Math.PI)
   g.fillStyle=shine
   g.fillRect(px,py-12,1.35,12)
  }
  g.restore()
  glow(g,x,y+h,18,'#ffb46d',.16+.41*Math.cos(t*1.35+i)**2)
  waterRings(g,x,y+h+2,t+i,Math.min(25,w*.8))
 }
}

function chocolateFalls(g,tall,t){
 const streams=tall?[[71,127,18,28],[69,160,17,28],[64,194,34,36],[54,301,24,32]]:
  [[224,74,33,20],[432,110,35,27],[462,43,28,44],[495,52,24,42]]
 syrup(g,t,streams)
 const [cx,cy]=tall?[54,303]:[401,134]
 mistBank(g,cx,cy,tall?42:102,23,t*1.45,false)
 const [x,y]=tall?[84,92]:[506,18]
 glow(g,x,y,36,'#ffbc73',.22+.42*Math.sin(t*1.29)**2)
 const [fx,fy]=tall?[56,331]:[410,140]
 reflectedLight(g,t,[fx-39,fy-10,78,20],'#ffc08087')
}

function pancakes(g,tall,t){
 const streams=tall?[[79,248,8,32],[49,352,10,54],[30,224,8,26]]:
  [[149,77,17,34],[365,74,18,34],[432,55,9,50],[464,66,8,28]]
 syrup(g,t,streams)
 const pool=tall?[48,343,68,58]:[175,113,218,41]
 reflectedLight(g,t,pool,'#ffdda393')
 const [x,y]=tall?[49,179]:[239,61]
 glow(g,x,y,57,'#ffc879',.14+.33*Math.sin(t*.91)**2)
 const [cx,cy]=tall?[88,312]:[251,122]
 mistBank(g,cx,cy,42,17,t*1.23,false)
}

function iceCream(g,tall,t){
 falling(g,t*1.4,tall?[0,58,120,282]:[98,0,538,148],tall?54:85,'snow')
 const [sx,sy]=tall?[56,323]:[546,97]
 snowLamp(g,sx,sy,t)
 const [x,y]=tall?[65,98]:[359,53]
 glow(g,x,y,58,'#ffdbba',.12+.31*Math.sin(t*.83)**2)
 const [cx,cy]=tall?[46,186]:[266,34]
 mistBank(g,cx,cy,tall?57:116,25,t*1.2,false)
}

function succulents(g,tall,t){
 const leaves=tall?[[54,148,63,104],[5,55,63,83]]:
  [[289,1,75,66],[479,0,76,61]]
 for(const [i,area] of leaves.entries())bendPatch(g,'succulent-leaves'+i,area,t*.61+i,2.3)
 const [px,py]=tall?[61,367]:[368,129]
 canopyShadow(g,px,py,tall?71:144,51,t*.86)
 const [x,y]=tall?[67,241]:[426,38]
 glow(g,x,y,67,'#ffdf8a',.14+.33*Math.sin(t*.84)**2)
 if(tall)sunbeams(g,t,85,120,1.65,219,42)
 else sunbeams(g,t,379,0,1.46,150,43)
 const [fx,fy]=tall?[57,340]:[305,121]
 glow(g,fx,fy,49,'#ffe494',.13+.36*Math.cos(t*.91)**2)
 const area=tall?[0,257,108,138]:[417,12,205,123]
 sweepLight(g,tall?'succulents-tall':'succulents-wide',area,t,'foliage',-.26,28)
}

function inkMountains(g,tall,t){
 const banks=tall?[[44,133,82,26],[33,211,64,28],[76,291,59,28],[65,374,62,29]]:
  [[182,53,99,24],[302,96,142,34],[484,122,117,25]]
 for(const [i,[x,y,w,h]] of banks.entries()){
  g.save()
  g.globalAlpha=.94
  mistBank(g,x+Math.sin(t*.53+i)*22,y,w,h,t*1.53+i*3,false,[249,229,200])
  const f=(t*.13+i*.31)%1
  g.globalAlpha=Math.sin(Math.PI*f)*.88
  mistBank(g,x+w*(2*f-1),y+Math.sin(t*.73+i)*5,w*.87,h*.73,t*1.18+i*3,false,[255,242,220])
  g.restore()
 }
 const [x,y]=tall?[9,165]:[174,40]
 for(let i=0;i<5;i++){
  const f=(t*.087+i*.103)%1
  const px=x+f*(tall?101:281),py=y+i*4+Math.sin(t+i)*3-12*f
  const wing=2.5*Math.sin(t*4.1+i)
  const size=3+i%3
  g.strokeStyle='rgba(33,26,20,'+Math.sin(f*Math.PI)*.9+')'
  g.lineWidth=1.05
  g.beginPath()
  g.moveTo(px-size,py-wing)
  g.quadraticCurveTo(px-2,py-1,px,py)
  g.quadraticCurveTo(px+2,py-1,px+size,py-wing)
  g.stroke()
 }
}

function turtle(g,tall,t){
 const surface=tall?[0,149,120,76]:[0,0,322,42]
 flowingTexture(g,'turtle-surface'+tall,surface,t*.73,2.4)
 sweepLight(g,'turtle-sun'+tall,surface,t,'glass',.23,19,true)
 const fin=tall?[33,302,19,31]:[98,60,27,32]
 bendPatch(g,'turtle-fin'+tall,fin,t*1.5,2.7,true)
 const [x,y]=tall?[60,311]:[141,61]
 glow(g,x,y,48,'#5fd6f8',.11+.25*Math.sin(t*.87)**2)
 const seabed=tall?[0,365,120,134]:[26,105,352,49]
 sweepLight(g,'turtle-sand'+tall,seabed,t,'water',.43,26,true)
 bubbles(g,t,tall?[10,209,100,176]:[52,24,224,88],17)
}

function coral(g,tall,t){
 const fronds=tall?[[3,90,39,157],[42,86,39,152],[81,99,39,138]]:
  [[73,1,62,116],[135,3,62,119],[197,13,62,106],[259,64,52,89]]
 for(const [i,area] of fronds.entries())bendPatch(g,'coral-tip'+tall+i,area,t*1.22-i*.85,4.4,true)
 const area=tall?[0,97,120,203]:[95,0,224,154]
 sweepLight(g,'coral-edges'+tall,area,t,'glass',.47,24,true)
 bubbles(g,t,tall?[0,46,116,251]:[109,0,268,129],22)
}

function clownfish(g,tall,t){
 const fronds=tall?[[0,204,45,105],[45,180,75,112],[0,418,117,71]]:
  [[0,7,81,141],[87,0,112,22],[211,3,98,54],[241,69,79,80]]
 for(const [i,area] of fronds.entries())bendPatch(g,'anemone'+tall+i,area,t*1.24-i*.79,3.3,true)
 const [x,y]=tall?[66,359]:[164,74]
 glow(g,x,y,44,'#ffd083',.1+.21*Math.sin(t*.96)**2)
 const light=tall?[0,197,120,118]:[0,0,315,65]
 sweepLight(g,'anemone-tips'+tall,light,t,'glass',.12,24,true)
 bubbles(g,t,tall?[7,146,105,173]:[219,0,141,86],14)
}

function reefCliff(g,tall,t){
 const surface=tall?[0,0,120,95]:[238,0,154,82]
 flowingTexture(g,'reef-surface'+tall,surface,t*.64,1.8)
 sweepLight(g,'reef-shallows'+tall,surface,t,'glass',.49,21,true)
 const fin=tall?[58,337,21,31]:[132,77,32,67]
 bendPatch(g,'reef-fin'+tall,fin,t*1.26,3,true)
 const [x,y]=tall?[50,337]:[136,78]
 glow(g,x,y,62,'#65e7ff',.12+.21*Math.sin(t*.78)**2)
 const reef=tall?[0,108,120,179]:[232,7,214,146]
 sweepLight(g,'reef-fish'+tall,reef,t+1.4,'glass',.31,30,true)
 bubbles(g,t,tall?[1,117,118,167]:[179,0,168,97],21)
}

// Keep the reflected light on the photographed surfaces, including the wet road.
function vehicleLight(g,tall,t,id,body,road,lamps,color){
 const key=id+(tall?'-tall':'-wide')
 sweepLight(g,key+'-body',body,t,'glass',.28,tall?16:34)
 sweepLight(g,key+'-road',road,t+1.9,'glass',-.41,tall?13:28)
 const power=.5+.5*Math.sin(t*1.36)
 for(const [x,y,r] of lamps){
  glow(g,x,y,r,color,.23+.46*power)
  glow(g,x,y,r*.48,'#fffedf',.28+.38*power)
 }
}

function tunnelCar(g,tall,t){
 vehicleLight(g,tall,t,'tunnel',tall?[9,329,106,51]:[348,26,260,88],
  tall?[0,383,120,116]:[135,119,505,35],
  tall?[[56,360,12],[108,357,9]]:[[480,83,18],[592,82,15]],'#fff3dc')
 const lamps=tall?[[35,220],[51,249],[62,267],[78,285],[90,297]]:
  [[306,14],[268,29],[238,39],[214,46],[194,51],[180,55]]
 for(const [i,[x,y]] of lamps.entries()){
  const pulse=Math.max(0,Math.cos(t*2-i*.92))**3
  glow(g,x,y,17-i,'#ffc888',.18+.65*pulse)
 }
 const spray=tall?[11,374,13,13]:[322,103,43,13]
 mistBank(g,...spray,t*1.85,false)
}

function coastCar(g,tall,t){
 const water=tall?[0,294,57,38]:[236,36,398,43]
 flowingTexture(g,'coast-waves'+tall,water,t,1.1)
 sweepLight(g,'coast-surf'+tall,water,t,'glass',.12,26)
 vehicleLight(g,tall,t,'coast',tall?[6,337,110,51]:[376,40,238,83],
  tall?[18,396,102,27]:[555,130,85,24],
  tall?[[60,368,9],[112,365,8]]:[[499,82,15],[602,80,14]],'#ffdfae')
 glow(g,tall?13:596,tall?272:15,48,'#ffbb6d',.12+.29*Math.sin(t*.84)**2)
}

function tirePlume(g,tall,t,desert){
 const [x,y]=desert?(tall?[22,379]:[413,108]):(tall?[14,375]:[387,104])
 const width=tall?52:desert?172:236
 const tint=desert?[245,169,87]:[230,222,231]
 const area=desert?(tall?[0,341,40,51]:[218,61,184,57]):(tall?[0,282,91,66]:[122,40,252,65])
 flowingTexture(g,'plume'+desert+tall,area,t*.52,desert?2.6:5.4)
 g.save()
 if(tall)clipArea(g,0,265,120,desert?130:116)
 else clipArea(g,0,25,399,desert?99:91)
 for(let i=0;i<6;i++){
  const age=(t*.36+i/6)%1
  const px=x-width*age,py=y-age*(desert?32:64)+Math.sin(t*1.73+i)*age*9
  g.globalAlpha=Math.sin(age*Math.PI)*.94
  mistBank(g,px,py,17+age*width*.39,11+age*35,t*1.8+i*2.1,true,tint)
 }
 g.restore()
 if(!desert)return
 for(let i=0;i<42;i++){
  const age=(t*(.82+.03*(i%5))+i*.618)%1
  const px=x-age*width*(.3+.55*Math.sin(i*2.13)**2)
  const py=y+age*7-age*(1-age)*(48+13*(i%9))
  g.fillStyle='rgba(255,199,133,'+Math.sin(age*Math.PI)*.82+')'
  g.fillRect(px,py,1.6,1)
 }
}

function driftCar(g,tall,t){
 tirePlume(g,tall,t,false)
 vehicleLight(g,tall,t,'drift',tall?[20,341,95,44]:[403,48,199,71],
  tall?[58,391,62,24]:[491,126,149,28],
  tall?[[69,370,9],[108,373,7]]:[[526,88,12],[589,90,10]],'#ffd4a1')
}

function desertCar(g,tall,t){
 tirePlume(g,tall,t,true)
 sweepLight(g,'dune-metal'+tall,tall?[18,318,99,52]:[404,11,188,75],t,'glass',.46,19)
 const wind=tall?[0,389,116,30]:[174,95,229,38]
 const [left,top,width,height]=wind
 g.save()
 clipArea(g,...wind)
 for(let i=0;i<4;i++){
  const f=(t*.29+i*.25)%1
  g.globalAlpha=Math.sin(f*Math.PI)*.94
  mistBank(g,left+width*(1-f),top+height*(.4+.14*Math.sin(i+t)),width*.36,height*.62,t*1.33+i,false,[255,190,106])
 }
 g.restore()
 const lamps=tall?[[69,348,9],[109,353,8]]:[[508,58,12],[582,59,11]]
 for(const [x,y,r] of lamps)glow(g,x,y,r,'#fff7d7',.26+.49*Math.sin(t*1.13)**2)
}

// Pick stars from the actual sky rather than placing new dots over the photo.
const skyPoints=new Map()
function skyMotion(g,key,area,t){
 const [x,y,w,h]=area
 const id=key+':'+w
 if(!skyPoints.has(id)){
  const src=motionCrop(g,'sky-'+key,x,y,w,h)
  const img=src.getContext('2d').getImageData(0,0,src.width,src.height)
  const points=[]
  const step=Math.ceil(src.width/w*13)
  for(let row=0;row<src.height;row+=step){
   for(let col=0;col<src.width;col+=step){
    let brightest=140,point
    for(let dy=row;dy<Math.min(row+step,src.height);dy++){
     for(let dx=col;dx<Math.min(col+step,src.width);dx++){
      const i=(dy*src.width+dx)*4
      const light=img.data[i]+img.data[i+1]+img.data[i+2]
      if(light>brightest){
       brightest=light
       point=[x+dx*w/src.width,y+dy*h/src.height]
      }
     }
    }
    if(point&&brightest>360)points.push(point)
   }
  }
  skyPoints.set(id,points.filter((p,i)=>i%4===0))
 }
 for(const [i,[px,py]] of skyPoints.get(id).entries()){
  const pulse=Math.max(0,Math.sin(t*1.34+i*2.7))**5
  glow(g,px,py,3.8,'#cdeaff',pulse*.77)
  if(i%8===0)spark(g,px,py,2.4,pulse*.85)
 }
}

function mountainMorning(g,tall,t){
 if(tall&&!landscapeFrames.has('ridge'))return
 const clouds=tall?[[27,166,49,20],[94,161,44,18]]:[[128,123,127,26],[460,125,154,25]]
 for(const [i,[x,y,w,h]] of clouds.entries()){
  mistBank(g,x+Math.sin(t*.49+i)*23,y,w,h,t*1.5+i*2,false)
 }
 const [sx,sy]=tall?[49,127]:[310,44]
 glow(g,sx,sy,59,'#fff5d5',.13+.36*Math.sin(t*.75)**2)
 const [cx,cy]=tall?[61,67]:[156,36]
 mistBank(g,cx+Math.sin(t*.36)*19,cy,tall?52:111,23,t*1.25,false)
}

function nightMetro(g,tall,t){
 if(tall&&!landscapeFrames.has('metro'))return
 const water=tall?[0,154,120,53]:[0,119,640,35]
 flowingTexture(g,'metro-water'+tall,water,t*.72,.86)
 sweepLight(g,'metro-reflection'+tall,water,t,'glass',.08,31)
 sweepLight(g,'metro-lights'+tall,tall?[1,80,119,74]:[47,1,562,116],t+1.4,'glass',.32,26)
 const lights=tall?[[12,99],[44,92],[91,81],[103,88]]:[[95,23],[305,12],[426,14],[493,40]]
 for(const [i,[x,y]] of lights.entries()){
  const power=Math.max(0,Math.cos(t*1.78+i*1.9))**4
  glow(g,x,y,7,'#ff9981',power*.56)
 }
}

function milkyWay(g,tall,t){
 if(tall&&!landscapeFrames.has('stars'))return
 skyMotion(g,'stars',tall?[0,2,120,191]:[0,0,640,154],t)
 const [x,y]=tall?[53,126]:[319,72]
 glow(g,x,y,tall?74:152,'#7abfe7',.07+.2*Math.sin(t*.67)**2)
 shootingStar(g,tall?98:418,tall?48:27,t,7.2,tall?72:193)
 shootingStar(g,tall?76:231,tall?96:64,t+3.8,8.1,tall?61:140)
}

function moonRidge(g,tall,t){
 if(tall&&!landscapeFrames.has('rock'))return
 const [mx,my]=tall?[66,87]:[497,19]
 glow(g,mx,my,46,'#fff3eb',.14+.35*Math.sin(t*.87)**2)
 const [cx,cy]=tall?[55,113]:[285,69]
 mistBank(g,cx+Math.sin(t*.58)*22,cy,tall?65:165,23,t*1.16,false,[255,195,184])
 const [x,y]=tall?[37,170]:[242,132]
 glow(g,x,y,61,'#ffdfdc',.14+.36*Math.cos(t*.95)**2)
 const [lx,ly]=tall?[45,158]:[378,87]
 mistBank(g,lx,ly,tall?63:163,29,t*1.31,false,[255,186,171])
 const [sx,sy]=tall?[36,127]:[219,50]
 glow(g,sx,sy,78,'#ffac96',.1+.32*Math.sin(t*.74)**2)
}

function pinkPeaks(g,tall,t){
 if(tall&&!landscapeFrames.has('glacier'))return
 const peaks=tall?[[45,131],[80,139]]:[[81,48],[284,67],[374,46],[500,46],[556,45]]
 for(const [i,[x,y]] of peaks.entries()){
  glow(g,x,y,36,'#ffa384',.14+.37*Math.sin(t*.84+i*.4)**2)
 }
 const water=tall?[0,171,120,10]:[0,129,640,25]
 reflectedLight(g,t,water,'#ffc3a369')
 const [cx,cy]=tall?[47,101]:[260,36]
 mistBank(g,cx,cy,tall?68:151,20,t*.98,false,[252,194,192])
}

function mountainLake(g,tall,t){
 if(tall&&!landscapeFrames.has('desert'))return
 const water=tall?[1,191,118,58]:[91,139,163,15]
 flowingTexture(g,'mountain-lake',water,t,2)
 reflectedLight(g,t,water,'#83f7ff7c')
 const [sx,sy]=tall?[56,137]:[371,31]
 glow(g,sx,sy,65,'#ff9049',.14+.39*Math.sin(t*.81)**2)
 const [cx,cy]=tall?[56,99]:[272,96]
 mistBank(g,cx,cy,tall?62:97,26,t*1.29,false)
}

function neonStreet(g,tall,t){
 if(tall&&!landscapeFrames.has('neon'))return
 const signs=tall?[[1,39,22,141],[78,47,41,135]]:[[102,4,132,149],[362,0,200,150]]
 for(const [i,area] of signs.entries()){
  sweepLight(g,'neon-sign'+tall+i,area,t+i*2.1,'glass',1.57,17)
 }
 const bulbs=tall?[[77,122],[91,122],[24,165],[32,165]]:[[399,53],[440,51],[236,142],[256,142]]
 for(const [i,[x,y]] of bulbs.entries()){
  const power=.5+.5*Math.sin(t*1.6+i*.4)
  glow(g,x,y,12,'#ffdb9d',.17+.44*power)
 }
}

function violetTowers(g,tall,t){
 if(tall&&!landscapeFrames.has('citylights'))return
 const tower=tall?[0,50,26,161]:[61,0,75,154]
 sweepLight(g,'violet-glass'+tall,tower,t,'glass',1.45,22)
 sweepLight(g,'violet-windows'+tall,tall?[40,64,80,128]:[179,4,69,150],t+2,'glass',1.61,14)
 const [x,y]=tall?[74,102]:[230,27]
 const pulse=.5+.5*Math.sin(t*1.32)
 glow(g,x,y,21,'#dfabff',.19+.35*pulse)
 spark(g,x,y,2.4,pulse)
 const [bx,by]=tall?[53,64]:[580,102]
 glow(g,bx,by,7,'#ff4890',Math.max(0,Math.sin(t*2.4))**4)
}

function highway(g,tall,t){
 if(tall&&!landscapeFrames.has('junction'))return
 const road=tall?[[70,220],[75,184],[67,159],[75,143]]:[[328,153],[327,134],[341,117],[352,105]]
 const windows=tall?[0,134,120,76]:[4,101,630,53]
 sweepLight(g,'junction-city'+tall,windows,t,'glass',.1,31)
 for(let i=0;i<12;i++){
  const f=(t*.31+i*.173)%1
  const position=f*(road.length-1)
  const index=Math.floor(position)
  const [x,y]=road[index],[ex,ey]=road[index+1]
  const px=x+(ex-x)*(position-index)+(i%2?1.8:-1.8)
  const py=y+(ey-y)*(position-index)
  const strength=Math.sin(Math.PI*f)
  const color=i%2?'#ff6132':'#fff2ad'
  glow(g,px,py,4,color,strength*.74)
  g.save()
  g.globalAlpha=strength
  g.fillStyle=color
  g.fillRect(px,py,1.5,3)
  g.restore()
 }
 const [cx,cy]=tall?[24,106]:[225,26]
 glow(g,cx,cy,5,'#fff8e1',Math.max(0,Math.cos(t*2.54))**6)
}

function blueDusk(g,tall,t){
 if(tall&&!landscapeFrames.has('dusk'))return
 skyMotion(g,'dusk',tall?[0,0,120,173]:[0,0,640,134],t)
 const [x,y]=tall?[54,128]:[455,80]
 glow(g,x,y,89,'#53a7ff',.11+.29*Math.sin(t*.85)**2)
 shootingStar(g,tall?88:337,tall?46:27,t,6.3,tall?68:200)
 const [sx,sy]=tall?[40,178]:[122,138]
 mistBank(g,sx,sy,tall?45:91,17,t*.95,false,[219,156,85])
}

function purpleOrbit(g,tall,t){
 if(tall&&!landscapeFrames.has('orbit'))return
 skyMotion(g,'orbit',tall?[0,0,120,197]:[0,0,640,154],t)
 const [cx,cy]=tall?[62,128]:[330,89]
 glow(g,cx,cy,89,'#cb88fa',.1+.29*Math.sin(t*.68)**2)
 const [x,y]=tall?[35,68]:[206,38]
 glow(g,x,y,65,'#6193ff',.09+.25*Math.cos(t*.85)**2)
 shootingStar(g,tall?98:503,tall?55:17,t,6.6,tall?73:202)
}

function summerFilm(g,tall,t){
 const grass=tall?[[0,227,36,68],[36,232,31,56],[93,251,27,45],[2,408,71,91]]:
  [[231,98,59,56],[296,86,56,51],[355,70,74,48],[553,29,56,95],[609,48,31,80]]
 for(const [i,area] of grass.entries())bendPatch(g,'field-camera'+tall+i,area,t*1.22-i*.76,4.2)
 const bench=tall?[0,370,120,37]:[359,129,279,25]
 canopyShadow(g,bench[0]+bench[2]/2,bench[1]+bench[3]/2,bench[2]*.57,bench[3]*.63,t)
 const [x,y,r]=tall?[87,341,14]:[486,110,13]
 g.save()
 ellipseClip(g,x,y,r,r)
 // Aperture blades close briefly inside the front lens.
 const phase=t%6
 const stop=phase<1.35?Math.sin(phase*Math.PI/1.35)**2:0
 g.translate(x,y)
 g.rotate(stop*.41)
 g.fillStyle='#140f0cbb'
 g.beginPath()
 g.arc(0,0,r,0,Math.PI*2)
 const opening=r*(.99-.7*stop)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  if(i===0)g.moveTo(opening,0)
  else g.lineTo(Math.cos(a)*opening,Math.sin(a)*opening)
 }
 g.closePath()
 g.fill('evenodd')
 g.restore()
}

function whiteFlowers(g,tall,t){
 const [x,y]=tall?[64,319]:[146,46]
 const [lx,ly]=tall?[99,267]:[74,37]
 glow(g,lx,ly,61,'#fff3ac',.11+.28*Math.sin(t*.86)**2)
 glow(g,x,y,53,'#ffdb85',.14+.36*Math.sin(t*.85)**2)
 flowingTexture(g,'cosmos',tall?[24,255,72,105]:[104,5,109,107],t*.61,2.1)
 const [cx,cy]=tall?[51,289]:[194,54]
 for(let i=0;i<33;i++){
  const f=(t*.15+i*.618)%1
  const px=cx+Math.sin(i*2.64+t*.9)*(tall?47:95),py=cy+(f-.5)*96
  glow(g,px,py,3.4,'#ffde7e',.81*Math.sin(f*Math.PI)**2)
 }
}

function springBike(g,tall,t){
 breezeTips(g,'basket',tall,t,tall?[[71,263,36,23]]:[[186,4,63,42]],1.9)
 breezeTips(g,'bike-tree',tall,t,tall?[[69,177,48,39]]:[[26,1,91,33]],2.5,true)
 if(tall)canopyShadow(g,57,416,66,69,t)
 else canopyShadow(g,391,123,173,36,t)
 windFall(g,t*.87,tall?[12,180,109,200]:[45,0,223,137],10,'petal')
}

function magnoliaMoon(g,tall,t){
 breezeTips(g,'magnolia',tall,t*.85,tall?[[16,238,53,47],[24,288,57,59]]:[[378,24,116,79],[506,54,57,45]],2.5)
 const [cx,cy]=tall?[63,224]:[493,18]
 mistBank(g,cx,cy,tall?61:121,16,t*.72,false,[234,182,211])
 windFall(g,t*.84,tall?[23,264,96,145]:[354,29,211,123],12,'petal')
}

function lemonade(g,tall,t){
 breezeTips(g,'lemon-sheer',tall,t*.74,tall?[[98,181,22,119]]:[[0,0,84,154]],tall?1.6:4,true)
 breezeTips(g,'lemon-mint',tall,t,tall?[[58,282,33,32]]:[[165,5,38,23]],1.35)
 bubbles(g,t*1.22,tall?[40,326,40,74]:[136,43,39,79],26)
 if(tall)canopyShadow(g,55,438,65,33,t)
 else canopyShadow(g,289,139,105,33,t)
}

function mapleLeaf(g,tall,t){
 const paths=tall?[[50,310,87,317],[49,308,21,292],[51,312,76,342]]:[[489,70,428,121],[454,80,376,106],[501,73,529,113]]
 g.save()
 g.strokeStyle='#d5ecff54'
 g.lineWidth=.52
 for(let i=0;i<96;i++){
  const seed=Math.sin(53.73*i)*3538.16
  const f=(t*(.81+.39*Math.sin(i*18.2))+seed-Math.floor(seed))%1
  const x=(i*77.13)%(tall?125:660)-f*12
  const y=(tall?154:0)+f*(tall?260:154)
  g.globalAlpha=Math.sin(f*Math.PI)*(.44+i%3*.24)
  g.beginPath()
  g.moveTo(x,y)
  g.lineTo(x-.6,y+5+i%6)
  g.stroke()
 }
 paths.forEach(([x,y,u,v],i)=>{
  const f=(t*(.18+.021*i)+i*.37)%1
  const d=f*f
  const px=x+(u-x)*d,py=y+(v-y)*d
  g.globalAlpha=Math.min(f*6,1,(1-f)*8)
  const r=1+1.5*f
  const bead=g.createRadialGradient(px,py-.4,0,px,py,r)
  bead.addColorStop(0,'#44180691')
  bead.addColorStop(.65,'#73341b61')
  bead.addColorStop(.95,'#ffe7bfb8')
  g.fillStyle=bead
  g.beginPath()
  g.arc(px,py,r,0,Math.PI*2)
  g.fill()
  g.fillStyle='#fffdf1'
  g.fillRect(px-r*.53,py-r*.59,r*.56,r*.44)
 })
 g.restore()
}

function persimmonTree(g,tall,t){
 breezeTips(g,'persimmon',tall,t*.91,tall?[[1,291,34,46],[27,322,23,36]]:[[511,79,54,63],[563,21,52,84]],2.2,true)
 const [cx,cy]=tall?[44,226]:[256,38]
 mistBank(g,cx,cy,tall?51:143,24,t*.74,false,[247,160,117])
 windFall(g,t*.84,tall?[9,259,89,135]:[463,9,172,144],7,'rust')
}

// Move the existing flame above the wick. Both edges of the crop stay fixed.
function candleDraft(g,key,x,y,height,t){
 const gust=Math.sin(t*2.83)+.41*Math.sin(t*5.3)+.17*Math.sin(t*7.7)
 const width=height*1.8
 const top=y-height*1.34
 const src=motionCrop(g,key,x-width/2,top,width,y-top)
 const half=src.width/2
 const lift=height*.13*Math.sin(t*3.2+.5*gust)
 const rowY=f=>top+(y-top)*f+lift*Math.sin(Math.PI*f)
 for(let j=0;j<src.height;j++){
  const f=j/src.height
  const offset=height*.19*gust*Math.sin(Math.PI*f)*(1-f)
  const middle=width/2+offset
  const py=rowY(f),dy=rowY((j+1)/src.height)-py+.04
  g.drawImage(src,0,j,half,1,x-width/2,py,middle,dy)
  g.drawImage(src,half,j,half,1,x+offset,py,width-middle,dy)
 }
 const power=.48+.23*Math.sin(t*3.2)+.12*gust
 glow(g,x,y-height*.5,height*2.5,'#ff9c41',power*.67)
 return power
}

// A petal turns in the air, then comes to rest before fading.
function rosePetals(g,t,paths){
 for(const [i,[x,y,dx,dy,size]] of paths.entries()){
  const f=(t*(.086+size*.0037)+i*.37)%1
  const fall=Math.min(1,f/.8)
  const tilt=fall*(8+i*.8)+i*2
  const px=x+dx*fall+Math.sin(tilt)*dy*.09
  const py=y+dy*fall
  g.save()
  g.translate(px,py)
  g.globalAlpha=Math.min(1,f*9,(1-f)*7)
  g.rotate(.75*Math.sin(tilt))
  g.scale(size,size*(.31+.69*Math.abs(Math.cos(tilt)))*(1-.58*fall**8))
  const silk=g.createLinearGradient(-1,-.8,.6,.9)
  silk.addColorStop(0,'#fa6562')
  silk.addColorStop(.29,'#ac162e')
  silk.addColorStop(.72,'#6f0019')
  silk.addColorStop(1,'#350315')
  g.fillStyle=silk
  g.beginPath()
  g.moveTo(-1,-.3)
  g.bezierCurveTo(-.8,-1.1,.55,-.91,1,-.38)
  g.quadraticCurveTo(.78,.54,-.18,.85)
  g.quadraticCurveTo(-.86,.36,-1,-.3)
  g.fill()
  g.restore()
 }
}

function giftRibbon(g,tall,t){
 const tip=tall?[68,313,36,31]:[184,80,51,55]
 bendPatch(g,'gift-tip'+tall,tip,t*1.16,2.5,true)
 const [x,y,h]=tall?[18,272,10]:[51,65,14]
 const power=candleDraft(g,'gift-flame'+tall,x,y,h,t)
 const reflection=tall?[0,292,25,79]:[17,88,67,66]
 const mask=highlightMask(g,'wax-reflection'+tall,reflection,'gold')
 g.save()
 g.globalCompositeOperation='screen'
 g.globalAlpha=power*.88
 g.drawImage(mask,...reflection)
 g.restore()
 const fir=tall?[1,186,31,37]:[0,1,110,22]
 bendPatch(g,'gift-pine'+tall,fir,t*.87,2.6,true)
}

function sunrise(g,tall,t){
 const water=tall?[0,328,120,133]:[0,99,640,55]
 const [x,y]=tall?[60,323]:[468,93]
 glow(g,x,y,46,'#ff9c3c',.16+.23*Math.sin(t*.71)**2)
 const reflections=tall?[34,328,53,120]:[395,99,146,55]
 sweepLight(g,'sunrise-gold'+tall,reflections,t,'gold',.94,18,true)
 sweepLight(g,'sunrise-swell'+tall,water,t+2,'glass',.13,33,true)
 const [cx,cy]=tall?[41,266]:[297,57]
 mistBank(g,cx,cy,tall?52:118,19,t*1.18,false,[240,133,93])
}

function midnightClock(g,tall,t){
 const [x,y]=tall?[61,307]:[501,85]
 const r=tall?31:29
 g.save()
 g.translate(x,y)
 g.rotate(t*Math.PI/30)
 g.strokeStyle='#805734'
 g.lineWidth=1
 g.beginPath()
 g.moveTo(0,4)
 g.lineTo(0,-r)
 g.stroke()
 g.restore()
 // Rising bubbles stay inside the champagne glass.
 const [gx,gy,w,h]=tall?[96,229,19,57]:[597,4,38,46]
 g.save()
 clipArea(g,gx,gy,w,h)
 for(let i=0;i<19;i++){
  const f=(t*(.19+i%4*.043)+i*.618)%1
  const px=gx+w*(.2+.6*(i*.37%1))+.8*Math.sin(t*2+i)
  const py=gy+h*(1-f)
  g.fillStyle='rgba(255,226,138,'+Math.sin(f*Math.PI)*.78+')'
  g.fillRect(px,py,.8+i%3*.2,1.2)
 }
 g.restore()
 const [sx,sy]=tall?[70,244]:[548,12]
 for(let i=0;i<18;i++){
  const f=(t*.41+i*.618)%1
  const px=sx+Math.sin(i*2.37)*r*1.54+Math.cos(t+i)*4
  const py=sy+f*82
  g.save()
  g.translate(px,py)
  g.rotate(t*2+i)
  g.globalAlpha=Math.sin(f*Math.PI)*.82
  g.fillStyle=i%2?'#f0bf63':'#ffdc90'
  g.fillRect(-1,-2,2,4*Math.cos(t+i))
  g.restore()
 }
}

function moonReeds(g,tall,t){
 breezeTips(g,'reed-head',tall,t,tall?[[1,279,57,58],[56,337,63,61]]:[[418,73,70,55],[510,36,89,69],[597,63,43,53]],3.6)
 const [cx,cy]=tall?[55,245]:[402,47]
 mistBank(g,cx,cy,tall?60:122,19,t*.71,false,[242,158,116])
 const water=tall?[58,312,60,24]:[30,131,382,23]
 flowingTexture(g,'reed-pond'+tall,water,t*.64,1.2)
 sweepLight(g,'reed-gold'+tall,tall?water:[310,131,106,23],t*.82,'gold',1.48,8,true)
}

function redRose(g,tall,t){
 const leaf=tall?[85,227,35,66]:[18,44,79,46]
 bendPatch(g,'rose-leaf'+tall,leaf,t*.85,2.2)
 if(!tall)candleDraft(g,'rose-wick',49,22,16,t)
 rosePetals(g,t,tall?[[84,92,-34,163,8],[34,129,59,242,13],[82,205,-56,161,9]]:
  [[201,0,98,94,8],[127,1,-47,131,9],[376,0,-93,128,6]])
}

function cakeTown(g,tall,t){
 const river=tall?[51,140,64,126]:[277,96,113,57]
 const [rx,ry]=tall?[69,218]:[348,116]
 const [cx0,cy0]=tall?[31,194]:[212,99]
 sweepLight(g,tall?'cake-river-tall':'cake-river-wide',river,t,'gold',1.24,18)
 glow(g,rx,ry,32,'#ffd978',.13+.31*Math.sin(t*1.31)**2)
 glow(g,cx0,cy0,36,'#ffc05f',.11+.41*Math.cos(t*.92)**2)
 const [fx,fy]=tall?[69,365]:[482,105]
 glow(g,fx,fy,54,'#ffb94d',.14+.37*Math.sin(t*1.12)**2)
 const [cx,cy]=tall?[51,176]:[316,44]
 glow(g,cx,cy,62,'#ffbad1',.16+.34*Math.sin(t*.84)**2)
 const [x,y]=tall?[56,285]:[345,120]
 floorLight(g,t,x,y,28,18,'#ffcb65',.5+.5*Math.cos(t*1.21))
 const [sx,sy]=tall?[68,125]:[306,23]
 mistBank(g,sx,sy,tall?52:112,19,t*1.3,false,[255,207,221])
 falling(g,t*.86,tall?[2,150,117,202]:[205,0,280,138],21,'petal')
}

// Animal photographs use the original subject throughout. The anchors are in
// the surrounding vegetation, sky or window, outside the animal's silhouette.
// Soft shadows from moving branches break up the light on the background.
function canopyShadow(g,x,y,rx,ry,t){
 g.save()
 g.translate(x,y)
 g.scale(rx,ry)
 for(let i=0;i<5;i++){
  const dx=Math.sin(t*.47+i*1.68)*.55
  const dy=Math.cos(t*.64+i*2.13)*.46
  const shade=g.createRadialGradient(dx,dy,0,dx,dy,.68)
  shade.addColorStop(0,'#1425163a')
  shade.addColorStop(1,'#14251600')
  g.fillStyle=shade
  g.fillRect(dx-.68,dy-.68,1.36,1.36)
 }
 g.restore()
}

function sunFlecks(g,t,area,color='#ffda86'){
 const [x,y,w,h]=area
 g.save()
 clipArea(g,x,y,w,h)
 for(let i=0;i<9;i++){
  const phase=(t*.082+i*.618)%1
  const dx=x+w*phase,dy=y+h*(.5+.36*Math.sin(i*2.81+t*.47))
  const opacity=Math.sin(phase*Math.PI)**2
  const radius=Math.min(42,w*.25,h*.37,dy-y,y+h-dy)
  glow(g,dx,dy,radius,color,.25*opacity)
 }
 g.restore()
}

function pollen(g,t,area){
 const [x,y,w,h]=area
 g.save()
 clipArea(g,x,y,w,h)
 for(let i=0;i<24;i++){
  const phase=(t*.115+i*.618)%1
  const dx=x+w*phase,dy=y+h*(.48+.34*Math.sin(i*3.47+t*.76))
  const alpha=Math.sin(phase*Math.PI)**2
  glow(g,dx,dy,3.6,'#ffe3a7',alpha*.52)
  g.fillStyle='rgba(255,235,196,'+alpha*.85+')'
  g.fillRect(dx,dy,1.1,1.1)
 }
 g.restore()
}



function windowCat(g,tall,t){
 const area=tall?[92,3,28,334]:[148,0,491,154]
 if(tall){
  // A soft shadow passes across the upper glass, away from the cat.
  const x=29+17*Math.sin(t*.56)
  const y=197+24*Math.cos(t*.46)
  const shade=g.createRadialGradient(x,y,0,x,y,69)
  shade.addColorStop(0,'rgba(165,121,73,'+(.16+.125*Math.sin(t*.73))+')')
  shade.addColorStop(1,'#a5794900')
  g.fillStyle=shade
  g.fillRect(0,102,120,199)
 }
 flowingTexture(g,'curtain',area,t*.29,tall?1.8:4.3)
 sunFlecks(g,t,tall?[0,79,85,251]:area,'#ffecc7')
 pollen(g,t,tall?[3,247,99,115]:[141,33,240,106])
 habitatRain(g,tall,t,147,622,true)
}

// Bend small patches of the original photograph around the root of a stem.
function bendPatch(g,key,area,t,amount,fromTop=false){
 const [x,y,w,h]=area
 const source=motionCrop(g,key,x,y,w,h)
 const half=source.width/2
 const sway=amount*(.78*Math.sin(t*.8)+.22*Math.sin(t*1.38))
 for(let row=0;row<source.height;row++){
  const f=row/source.height
  const vertical=fromTop?f:1-f
  const offset=sway*vertical*Math.min(1,5*f,5*(1-f))
  const middle=w/2+offset
  const top=y+f*h,step=h/source.height+.03
  g.drawImage(source,0,row,half,1,x,top,middle,step)
  g.drawImage(source,half,row,half,1,x+middle,top,w-middle,step)
 }
}

function flowerDogs(g,tall,t){
 const flowers=tall?[[3,447,35,40],[82,450,36,39]]:
  [[137,82,65,55],[226,86,57,57],[337,87,65,48]]
 for(const [i,area] of flowers.entries())bendPatch(g,'dog-flower'+i,area,t+i,2.6)
 const [x,y]=tall?[60,346]:[357,77]
 canopyShadow(g,x,y,tall?60:153,65,t)

 seedFlight(g,tall,t,45,411)
}

function fieldFox(g,tall,t){
 const grass=tall?[[8,283,48,66],[61,294,49,57]]:
  [[193,1,91,68],[289,15,87,75],[409,18,89,66]]
 for(const [i,area] of grass.entries())bendPatch(g,'fox-grass'+i,area,t+i*1.2,3.2)
 const [cx,cy]=tall?[72,286]:[448,82]
 canopyShadow(g,cx,cy,tall?57:138,47,t*.8)
 mistBank(g,tall?55:370,tall?331:98,tall?71:147,41,t*1.3,false,[218,175,114])
 windLeaves(g,tall,t,194,623,'gold')
}

// Extract the original highlights once. Light can then travel over the texture
// without drawing a luminous spot over the dark parts of the photo.
const highlightMasks=new Map()
function highlightMask(g,key,area,mode){
 if(highlightMasks.has(key))return highlightMasks.get(key)
 const [x,y,w,h]=area
 const source=motionCrop(g,key,x,y,w,h)
 const ctx=source.getContext('2d')
 const image=ctx.getImageData(0,0,source.width,source.height)
 const data=image.data
 for(let i=0;i<data.length;i+=4){
  const r=data[i],green=data[i+1],b=data[i+2]
  const light=Math.max(r,green,b)
  let intensity=(light-71)/150
  if(mode==='gold')intensity=Math.min((r-74)/105,(r-b-14)/84)
  if(mode==='water')intensity=Math.min((green-73)/110,(b-r+35)/64)
  if(mode==='ribbon')intensity=(light-80)/140
  const px=(i/4)%source.width,py=Math.floor(i/4/source.width)
  const edge=Math.min(1,px/(source.width*.08),py/(source.height*.13),
   (source.width-px)/(source.width*.08),(source.height-py)/(source.height*.13))
  data[i+3]=255*Math.max(0,Math.min(1,intensity))*edge
 }
 ctx.putImageData(image,0,0)
 highlightMasks.set(key,source)
 return source
}

function sweepLight(g,key,area,t,mode,angle,span,oscillate=false){
 const mask=highlightMask(g,key,area,mode)
 const [x,y,w,h]=area
 const length=Math.abs(w*Math.cos(angle))+Math.abs(h*Math.sin(angle))
 const center=oscillate?Math.sin(t*.81)*length*.49:(t*.14%1-.5)*(length+span*2)
 const cx=w/2+Math.cos(angle)*center,cy=h/2+Math.sin(angle)*center
 const dx=span*Math.cos(angle),dy=span*Math.sin(angle)
 g.save()
 g.translate(x,y)
 g.globalCompositeOperation='screen'
 g.globalAlpha=.14+.25*Math.sin(t*.73)**2
 g.drawImage(mask,0,0,w,h)
 const light=g.createLinearGradient(cx-dx,cy-dy,cx+dx,cy+dy)
 light.addColorStop(0,'#ffffff00')
 light.addColorStop(.5,'#ffffff')
 light.addColorStop(1,'#ffffff00')
 // Blend only over the original bright pixels in the moving band.
 g.globalAlpha=oscillate?1:.76

 const layer=lightLayer(w,h)
 layer.clearRect(0,0,w,h)
 layer.drawImage(mask,0,0,w,h)
 layer.globalCompositeOperation='destination-in'
 layer.fillStyle=light
 layer.fillRect(0,0,w,h)
 layer.globalCompositeOperation='source-over'
 g.drawImage(layer.canvas,0,0,w,h)
 g.restore()
}

let lightBuffer
function lightLayer(width,height){
 if(!lightBuffer)lightBuffer=document.createElement('canvas')
 if(lightBuffer.width!==width)lightBuffer.width=width
 if(lightBuffer.height!==height)lightBuffer.height=height
 return lightBuffer.getContext('2d')
}

function nightTiger(g,tall,t){
 const area=tall?[0,370,120,129]:[449,0,191,154]
 sweepLight(g,tall?'tiger-tall':'tiger-wide',area,t,'fur',-.8,29)
 const [x,y]=tall?[48,340]:[441,92]
 g.save()
 g.globalAlpha=.6
 mistBank(g,x+Math.sin(t*.5)*17,y,tall?73:108,29,t*1.2,false,[95,124,151])
 g.restore()

 mistBank(g,tall?52:307,tall?303:121,tall?84:226,47,t*1.25,false,[118,151,173])
}

function bambooPanda(g,tall,t){
 mistBank(g,tall?66:374,tall?233:80,tall?74:158,42,t*.85,false)
 if(tall)flowingTexture(g,'panda-bamboo',[84,1,36,222],t*.31,2)
 else flowingTexture(g,'panda-bamboo',[155,0,147,42],t*.31,2.4)
 windLeaves(g,tall,t*.78,183,612)
}

function fruitParrot(g,tall,t){
 const berries=tall?[[8,364,38,51],[89,350,29,54]]:
  [[477,0,61,53],[588,0,51,56]]
 for(const [i,area] of berries.entries())bendPatch(g,'parrot-berries'+i,area,t+1.2*i,2.4,true)
 const [x,y]=tall?[48,294]:[368,76]
 canopyShadow(g,x,y,tall?59:149,68,t)
 habitatRain(g,tall,t,12,445)
}

function siamese(g,tall,t){
 const grass=tall?[[6,275,49,89],[65,267,49,86]]:
  [[103,25,79,97],[192,27,71,87],[287,21,81,87]]
 for(const [i,area] of grass.entries())bendPatch(g,'siamese-grass'+i,area,t+1.3*i,3.4)
 const [x,y]=tall?[67,330]:[408,62]
 canopyShadow(g,x,y,tall?57:149,64,t*.8)
 if(!tall)meadowWind(g,t,12,405,false)
 seedFlight(g,tall,t,54,441)
}

function grayCat(g,tall,t){
 const foliage=tall?[[68,322,52,49],[0,382,27,68]]:[[88,0,43,62],[136,22,156,68],[329,18,173,70]]
 for(const [i,area] of foliage.entries())bendPatch(g,'gray-branches'+tall+i,area,t*.72+i,2.8)
 const grass=tall?[[1,445,31,53],[96,422,24,68]]:[[3,95,31,58],[107,95,33,58]]
 for(const [i,area] of grass.entries())bendPatch(g,'gray-grass'+tall+i,area,t*1.42+i,3.4)
 canopyShadow(g,tall?88:309,tall?349:83,tall?38:154,51,t)
 const bokeh=tall?[72,342,48,65]:[134,3,394,82]
 sweepLight(g,'cat-tree-filter'+tall,bokeh,t*.71,'gold',.21,28,true)
 seedFlight(g,tall,t,145,620)
}

function wallCat(g,tall,t){
 const leaves=tall?[1,81,90,143]:[2,2,153,67]
 bendPatch(g,'wall-cat-leaves',leaves,t,3.7,true)
 const [x,y]=tall?[49,278]:[294,58]
 canopyShadow(g,x,y,tall?58:125,54,t)
 habitatRain(g,tall,t,8,516)
 if(!tall)for(let i=0;i<5;i++)waterRings(g,90+86*i,122+i%3*11,t+i*.74,14)
}

function whiteCat(g,tall,t){
 const area=tall?[0,106,120,214]:[143,0,497,136]
 sweepLight(g,tall?'white-cat-tall':'white-cat-wide',area,t,'foliage',.46,57)
 const [cx,cy]=tall?[59,233]:[295,57]
 canopyShadow(g,cx,cy,tall?62:155,61,t)
 windLeaves(g,tall,t,150,645)
}

function tabbyWindow(g,tall,t){
 // The petals pass behind the mullions and over the distant blossom trees.
 const panes=tall?[[0,184,120,166]]:[[1,0,77,119],[113,0,281,119]]
 for(const [i,area] of panes.entries())falling(g,t*.93+i,area,tall?22:i?19:6,'petal')
 const [fx,fy]=tall?[34,321]:[267,94]
 canopyShadow(g,fx,fy,tall?62:138,57,t)
 g.save()
 if(!tall)clipArea(g,113,0,281,119)
 windLeaves(g,tall,t*.86,113,393,'pink')
 g.restore()
}

function pumpkinCat(g,tall,t){
 // A curtain shadow passes across the bright window, stopping before the cat.
 const [wx0,wy0,ww,wh]=tall?[0,228,120,141]:[299,0,184,154]
 const shift=Math.sin(t*.62)*ww*.16
 g.save()
 g.translate(wx0+ww*.5+shift,wy0+wh*.5)
 g.scale(ww*.56,wh*.67)
 const gradient=g.createRadialGradient(0,0,0,0,0,1)
 gradient.addColorStop(0,'#80684e00')
 gradient.addColorStop(.45,'#80684e44')
 gradient.addColorStop(1,'#80684e00')
 g.fillStyle=gradient
 g.fillRect(-1,-1,2,2)
 g.restore()
 const [wx,wy]=tall?[56,266]:[307,54]
 canopyShadow(g,wx,wy,tall?64:152,71,t)
 habitatRain(g,tall,t,5,401,true)
}

function grassCat(g,tall,t){
 const grass=tall?[[3,227,48,101],[58,235,55,89]]:
  [[141,18,82,116],[244,14,85,108],[354,33,105,83]]
 for(const [i,area] of grass.entries())bendPatch(g,'black-cat-grass'+i,area,t+i*1.3,3.5)
 const [x,y]=tall?[61,291]:[317,81]
 canopyShadow(g,x,y,tall?64:119,59,t)
 if(!tall)meadowWind(g,t,136,623,false)
 seedFlight(g,tall,t,144,602)
}

function yawningCat(g,tall,t){
 const area=tall?[6,251,108,85]:[185,72,281,82]
 bendPatch(g,'autumn-stems',area,t,3.1)
 const [cx,cy]=tall?[57,312]:[337,89]
 canopyShadow(g,cx,cy,tall?65:137,53,t*.85)

 seedFlight(g,tall,t,35,455)
 windLeaves(g,tall,t,23,491,'gold')
}

function sleepingCat(g,tall,t){
 const area=tall?[1,279,117,117]:[217,0,381,126]
 sweepLight(g,tall?'sleeping-cat-tall':'sleeping-cat-wide',area,t,'foliage',.2,43)
 const [cx,cy]=tall?[53,355]:[334,71]
 canopyShadow(g,cx,cy,tall?57:126,47,t)
 seedFlight(g,tall,t,249,620)
 if(!tall)meadowWind(g,t,271,625,false)
}

function grassDog(g,tall,t){
 const area=tall?[1,246,117,107]:[34,57,432,92]
 flowingTexture(g,'dog-grass-tips',area,t*.34,2.6)
 const [cx,cy]=tall?[65,319]:[312,102]
 canopyShadow(g,cx,cy,tall?67:171,43,t)

 if(!tall)meadowWind(g,t,8,444,true)
 seedFlight(g,tall,t,7,456)
}

function forestDog(g,tall,t){
 const fronds=tall?[[0,262,56,84],[54,266,65,92]]:
  [[224,22,112,71],[342,49,135,64],[490,72,124,81]]
 for(const [i,area] of fronds.entries())bendPatch(g,'fern'+i,area,t+i*.97,3.2,true)
 const [cx,cy]=tall?[41,355]:[426,89]
 mistBank(g,cx,cy,tall?65:136,28,t*.85,false,[113,175,169])
 habitatRain(g,tall,t,185,640)
}

// A short burst of powder disperses from the running dog's paws.
function snowDog(g,tall,t){
 const area=tall?[0,146,120,245]:[41,1,451,120]
 falling(g,t*1.21,area,43,'snow')
 const [x,y]=tall?[47,479]:[534,136]
 for(let i=0;i<23;i++){
  const phase=(t*.68+i*.618)%1
  const dx=x-(tall?33:65)*phase+Math.sin(i*8)*9
  const dy=y-(16+i%7*2)*Math.sin(phase*Math.PI)
  g.fillStyle='rgba(246,250,255,'+Math.sin(phase*Math.PI)*.81+')'
  g.fillRect(dx,dy,1.2,1.5)
 }
 mistBank(g,x-26,y-6,41,18,t*1.66,false)

 snowGust(g,tall,t,4,493)
}

function retriever(g,tall,t){
 const grass=tall?[[0,425,33,59],[65,420,55,73]]:[[91,107,108,47],[199,109,100,45],[299,109,128,45],[427,106,133,48]]
 for(const [i,area] of grass.entries())bendPatch(g,'retriever-grass'+tall+i,area,t*1.28-i*.91,3.6)
 const trees=tall?[0,290,110,63]:[104,0,214,57]
 bendPatch(g,'park-trees'+tall,trees,t*.84,3.4,true)
 canopyShadow(g,tall?94:315,tall?436:119,tall?42:169,41,t*.91)
 seedFlight(g,tall,t,129,617)
}

// Natural motion uses the negative space of each crop. Positions are in the
// same preview units as localEffect, so the foreground never pans with the wind.
function meadowWind(g,t,start,end,straw){
 g.save()
 const colors=straw?['#d3a15f','#f2d994','#baa265']:['#b9c880','#819e50','#f1e7aa']
 const count=63
 const base=155
 for(let i=0;i<count;i++){
  const s=(i*.618034)%1,x=start+(end-start)*s
  const wind=Math.sin(t*1.27-x*.023)+.42*Math.sin(t*2.1-x*.042)
  const h=(14+29*(.5+.5*Math.sin(i*37)))
  const dx=h*(.18+.23*wind+.3*Math.sin(i*9))
  g.globalAlpha=.37*Math.min(1,s*9,(1-s)*9)
  g.lineWidth=.42
  g.strokeStyle=colors[i%3]
  g.beginPath()
  g.moveTo(x,base)
  g.quadraticCurveTo(x+dx*.15,base-h*.62,x+dx,base-h)
  g.stroke()
  if(i%3)continue
  g.save()
  g.translate(x+dx,base-h)
  g.rotate(Math.atan2(dx*1.7,h*.76))
  g.fillStyle=colors[2]
  for(let j=0;j<9;j++){
   g.beginPath()
   g.ellipse(j%2?.65:-.65,-j*.85,.42,1.7,j%2?.44:-.44,0,Math.PI*2)
   g.fill()
  }
  g.restore()
 }
 g.restore()
}

function seedFlight(g,tall,t,start,end){
 const [x,y,w,h]=tall?[0,175,120,174]:[start,15,end-start,116]
 for(let i=0;i<9;i++){
  const f=(t*(.061+.01*(i%4))+i*.618)%1
  const q=t*(1.3+i%3*.23)+i*7
  const size=(.52+i%4*.21)*(tall?.78:1)
  g.save()
  g.translate(x+w*f,y+h*((i*.2731)%1)+9*Math.sin(q)+6*Math.cos(f*10))
  g.rotate(.65*Math.sin(q)-.39)
  g.scale(size,size)
  g.globalAlpha=Math.min(1,f*6,(1-f)*6)*.85
  g.strokeStyle='#fff9df'
  g.lineWidth=.48
  g.beginPath()
  g.moveTo(0,0);g.lineTo(-1,6)
  for(let k=-5;k<=5;k++){
   const a=k*.27
   g.moveTo(0,0);g.quadraticCurveTo(Math.sin(a)*2,-1,Math.sin(a)*4,-1-Math.cos(a)*2.3)
  }
  g.stroke()
  g.fillStyle='#bd8952'
  g.fillRect(-1.5,6,1,2)
  g.restore()
 }
}

// A gust turns the leaves on their long axis. Near and distant leaves travel
// at different speeds and fade before reaching the subject or the crop boundary.
function windLeaves(g,tall,t,start,end,palette='green'){
 const colors={green:['#8fbb61','#c9cf74','#748f38'],gold:['#efac44','#feda78','#c8612e'],pink:['#ebadfb','#fff0e8','#bb92df']}[palette]
 const [x,y,w,h]=tall?[0,-10,120,350]:[start,-10,end-start,177]
 for(let i=0;i<14;i++){
  const f=(t*(.087+i%5*.015)+i*.618)%1
  const q=t*(1.4+i%4*.36)+i*3
  const drift=.12*f+.77*((i*.27183+i*i*.056)%1)+.05*Math.sin(q)
  const s=(.43+i%5*.185)*(tall?.77:1)
  g.save()
  g.translate(x+w*drift,y+h*f+5*Math.cos(q))
  g.rotate(Math.sin(q)*.8+i+t*.51)
  g.scale(s,s*(.13+.87*Math.abs(Math.cos(q*.8))))
  g.globalAlpha=Math.min(1,f*9,(1-f)*7)*(.52+i%5*.1)
  g.fillStyle=colors[i%3]
  g.beginPath()
  g.moveTo(-6,0);g.quadraticCurveTo(-1,-6,6,0);g.quadraticCurveTo(1,5,-6,0)
  g.fill()
  g.strokeStyle='#50382199';g.lineWidth=.52
  g.beginPath();g.moveTo(-7,1);g.quadraticCurveTo(-2,-1,5,0);g.stroke()
  g.restore()
 }
}

function habitatRain(g,tall,t,start,end,glass=false){
 const [x,y,w,h]=tall?[0,0,120,350]:[start,0,end-start,154]
 g.save()
 for(let i=0;i<104;i++){
  const f=(i*.618+t*(.44+i%7*.078))%1
  const u=(i*.31623+i*i*.0289)%1
  const px=x+u*w-9*f,py=y+h*f
  const r=3+i%7
  g.globalAlpha=.43*Math.min(1,5*f,5*(1-f),10*u,10*(1-u))
  g.strokeStyle='#dbf5ff';g.lineWidth=.35+i%4*.15
  g.beginPath();g.moveTo(px,py);g.lineTo(px+r*.19,py-r);g.stroke()
 }
 if(glass)for(let i=0;i<24;i++){
  const f=(t*(.038+i%5*.011)+i*.382)%1
  const px=x+w*((i*.2741+i*i*.037)%1)+Math.sin(f*18+i)*.55
  const py=y+h*(f-.024*Math.sin(8*Math.PI*f))
  g.globalAlpha=Math.min(1,f*6,(1-f)*6)*.66
  g.fillStyle='#20314599'
  g.beginPath();g.ellipse(px,py,1.25,2.1,0,0,Math.PI*2);g.fill()
  g.fillStyle='#f5fcff';g.fillRect(px-.7,py+.48,1.28,.8)
  g.strokeStyle='#f2f7ff50';g.lineWidth=1
  g.beginPath();g.moveTo(px,py);g.lineTo(px,py-13);g.stroke()
 }
 g.restore()
}

function snowGust(g,tall,t,start,end){
 const [x,y,w,h]=tall?[0,0,120,395]:[start,0,end-start,154]
 g.save()
 for(let i=0;i<58;i++){
  const f=(t*(.13+i%6*.035)+i*.382)%1
  const u=((i*.239+i*i*.013)%1)*.85+.1*f
  const px=x+u*w+Math.sin(t*1.8+i)*7,py=y+h*f
  g.globalAlpha=Math.min(1,f*8,(1-f)*7)*.82
  g.fillStyle='#fcfeff'
  g.beginPath();g.arc(px,py,.55+i%5*.34,0,Math.PI*2);g.fill()
 }
 g.restore()
}

function studioSun(g,tall,t){
 // Soft-edged light through blinds, with dust suspended inside the beams.
 const [x,y,w,h]=tall?[0,50,120,290]:[55,0,475,146]
 g.save()
 g.translate(x+w*.53,y+h*.48)
 g.rotate(-.35+.025*Math.sin(t*.69))
 const span=tall?205:505
 for(let i=-2;i<=2;i++){
  const dy=i*29+10*Math.sin(t*.65+i*.06)
  g.save()
  g.translate(0,dy);g.scale(span*.5,21)
  const fade=g.createRadialGradient(0,0,0,0,0,1)
  fade.addColorStop(0,'#ffbb7048');fade.addColorStop(.56,'#f79a4824');fade.addColorStop(1,'#f59c4700')
  g.fillStyle=fade;g.fillRect(-1,-1,2,2)
  g.restore()
 }
 g.restore()
 canopyShadow(g,tall?61:341,tall?212:62,tall?74:196,tall?123:92,t)
 pollen(g,t,[x,y,w,h])
}

function pomeranian(g,tall,t){
 studioSun(g,tall,t)
}

function flowerPom(g,tall,t){
 const flowers=tall?[[5,441,44,50],[79,395,34,65]]:
  [[206,90,69,61],[299,101,85,49],[445,94,80,55]]
 for(const [i,area] of flowers.entries())bendPatch(g,'pom-flower'+i,area,t+i*.94,3.4)
 const [cx,cy]=tall?[64,303]:[363,69]
 canopyShadow(g,cx,cy,tall?65:161,54,t)
 const area=tall?[3,435,113,63]:[164,55,373,98]
 sweepLight(g,tall?'flower-pom-tall':'flower-pom-wide',area,t,'foliage',.23,39)

 seedFlight(g,tall,t,180,607)
}

function corgi(g,tall,t){
 const area=tall?[1,254,118,134]:[41,0,398,68]
 bendPatch(g,'corgi-flowers',area,t,3.6)
 const [cx,cy]=tall?[49,334]:[247,93]
 canopyShadow(g,cx,cy,tall?61:142,57,t)
 const grass=tall?[2,464,51,33]:[146,101,157,52]
 bendPatch(g,'corgi-grass',grass,t+1.5,3.4)
 windLeaves(g,tall,t,9,412,'pink')
}

function driftingSnow(g,t,area,count,wind){
 const [x,y,w,h]=area
 g.save()
 clipArea(g,x,y,w,h)
 for(let i=0;i<count;i++){
  const f=(t*(.23+i%5*.016)+i*.618)%1
  const dx=x+w*f
  const dy=y+h*(.4+.32*Math.sin(i*2.61+t*1.3))
  const length=2+i%5
  const alpha=Math.sin(f*Math.PI)**2
  g.globalAlpha=alpha*.54
  g.strokeStyle='#f4faff'
  g.lineWidth=.55+i%3*.25
  g.beginPath()
  g.moveTo(dx,dy)
  g.lineTo(dx-length*wind,dy+length*.53)
  g.stroke()
 }
 g.restore()
}

function snowHusky(g,tall,t){
 const area=tall?[0,206,120,188]:[172,0,462,115]
 falling(g,t*.68,area,34,'snow')
 const [cx,cy]=tall?[48,385]:[381,58]
 mistBank(g,cx,cy,tall?73:153,37,t*.93,false)
 const [x,y]=tall?[68,445]:[409,124]
 mistBank(g,x+Math.cos(t*.82)*25,y,tall?57:174,19,t*1.8,false)
 driftingSnow(g,t,tall?[0,428,120,37]:[225,88,413,54],51,1)
 snowGust(g,tall,t,205,639)
}

function blackHusky(g,tall,t){
 const area=tall?[0,165,120,201]:[44,0,421,116]
 driftingSnow(g,t,area,78,1.16)
 const [x,y]=tall?[27,462]:[502,114]
 mistBank(g,x,y,58,25,t*1.8,false)
 const [fx,fy]=tall?[61,397]:[294,103]
 mistBank(g,fx,fy,tall?68:172,26,t*1.53,false)
 snowGust(g,tall,t,4,475)
}

function autumnShiba(g,tall,t){
 const [cx,cy]=tall?[49,303]:[258,71]
 canopyShadow(g,cx,cy,tall?60:146,54,t)
 const branch=tall?[0,262,94,66]:[2,0,202,64]
 bendPatch(g,'shiba-branch',branch,t*.7,2.7,true)
 windLeaves(g,tall,t,10,490,'gold')
}

function giraffe(g,tall,t){
 const area=tall?[2,0,112,200]:[2,0,258,64]
 bendPatch(g,'acacia-branch',area,t,3.7,true)
 const [x,y]=tall?[45,261]:[321,71]
 canopyShadow(g,x,y,tall?66:136,60,t)
 windLeaves(g,tall,t,3,461)
}

function lion(g,tall,t){
 const [mx,my]=tall?[60,341]:[324,106]
 mistBank(g,mx,my,tall?71:152,36,t*1.3,false,[223,159,89])
 const area=tall?[0,159,120,192]:[191,2,283,118]
 sweepLight(g,tall?'lion-tall':'lion-wide',area,t,'foliage',.21,47)
 canopyShadow(g,mx,my,tall?63:134,39,t)
 windLeaves(g,tall,t*.74,152,636,'gold')
}

function owl(g,tall,t){
 const area=tall?[0,171,109,132]:[35,2,296,100]
 flowingTexture(g,'owl-branch',area,t*.27,2.7)
 canopyShadow(g,tall?58:254,tall?276:65,tall?61:133,54,t)

 mistBank(g,tall?56:345,tall?289:112,tall?81:161,42,t*1.14,false,[167,203,192])
 windLeaves(g,tall,t*.86,10,499)
}

function redPanda(g,tall,t){
 const area=tall?[0,128,117,201]:[0,0,271,60]
 flowingTexture(g,'redpanda-bamboo',area,t*.28,2.7)
 canopyShadow(g,tall?44:242,tall?271:64,tall?57:153,46,t)

 mistBank(g,tall?68:167,tall?266:119,tall?79:167,45,t*1.12,false,[196,213,156])
 windLeaves(g,tall,t,1,421)
}

function deer(g,tall,t){
 const banks=tall?[[49,278,66,48],[68,351,69,53]]:[[175,67,140,40],[356,103,169,33]]
 for(const [i,[x,y,w,h]] of banks.entries()){
  mistBank(g,x+Math.sin(t*.47+i)*16,y,w,h,t*1.29+i*3,false,[156,208,216])
 }
 habitatRain(g,tall,t,4,456)
}

function squirrel(g,tall,t){
 const leaves=tall?[[1,91,55,131],[58,141,59,175]]:
  [[322,0,131,78],[468,1,122,76]]
 for(const [i,area] of leaves.entries())bendPatch(g,'squirrel-branch'+i,area,t+i,3.5,true)
 const [cx,cy]=tall?[68,257]:[464,69]
 canopyShadow(g,cx,cy,tall?63:146,51,t)
 windLeaves(g,tall,t,258,641,'gold')
}

function penguin(g,tall,t){
 const area=tall?[0,208,120,201]:[12,0,492,128]
 driftingSnow(g,t,area,87,1.28)
 const [x,y]=tall?[50,365]:[279,53]
 mistBank(g,x,y,tall?61:154,27,t*1.67,false)
 const [fx,fy]=tall?[49,401]:[325,100]
 mistBank(g,fx+Math.sin(t*.81)*18,fy,tall?63:138,19,t*1.62,false)
 snowGust(g,tall,t,6,476)
}

function cheetah(g,tall,t){
 const grass=tall?[[3,247,52,143],[58,263,61,132]]:
  [[42,24,100,103],[167,13,108,112],[302,16,109,114]]
 for(const [i,area] of grass.entries())bendPatch(g,'cheetah-grass'+i,area,t+i*.88,3.1)
 const [cx,cy]=tall?[44,334]:[221,69]
 canopyShadow(g,cx,cy,tall?61:134,57,t)
 if(tall)mistBank(g,53,329,88,52,t*1.4,false,[213,178,98])
 else meadowWind(g,t,43,453,true)
 seedFlight(g,tall,t,21,428)
}

function kingfisher(g,tall,t){
 const area=tall?[4,465,112,32]:[234,95,406,58]
 flowingTexture(g,'kingfisher-water',area,t*.61,1.9)
 sweepLight(g,tall?'kingfisher-tall':'kingfisher-wide',area,t,'glass',.1,31)
 const [x,y]=tall?[79,481]:[364,122]
 g.save()
 g.globalAlpha=.66
 waterRings(g,x,y,t,21)
 g.restore()
 const [cx,cy]=tall?[65,326]:[309,55]
 mistBank(g,cx,cy,tall?57:148,27,t*1.15,false)
 if(tall)waterRings(g,86,488,t+1,16)
 else for(let i=0;i<4;i++)waterRings(g,255+i*108,105+i%3*17,t+i*.78,21+i*3)
}

function elephant(g,tall,t){
 const [cx,cy]=tall?[58,386]:[292,116]
 mistBank(g,cx+Math.sin(t*.54)*18,cy,tall?72:173,35,t*1.37,false,[248,171,98])
 const [fx,fy]=tall?[48,301]:[372,40]
 mistBank(g,fx,fy,tall?69:131,26,t*.83,false,[215,142,85])
 for(let i=0;i<3;i++){
  const f=(t*.13+i/3)%1
  g.save()
  g.globalAlpha=Math.sin(f*Math.PI)*.94
  mistBank(g,tall?90-f*71:501-f*361,tall?355-94*f:138-49*f,tall?66:131,26+f*34,-t*1.54+i,false,[255,190,112])
  g.restore()
 }
}

function luckyBag(g,tall,t){
 const [x,y]=tall?[61,326]:[125,64]
 const area=tall?[18,266,93,104]:[72,21,119,111]
 sweepLight(g,tall?'bag-tall':'bag-wide',area,t,'gold',.85,21)
 // Let the loose end of the tassel sway while the knot stays in place.
 const tassel=tall?[56,320,27,46]:[143,92,48,45]
 const [tx,ty,w,h]=tassel
 const crop=motionCrop(g,'tassel',tx,ty,w,h)
 const sway=2.4*Math.sin(t*.96)
 for(let row=0;row<crop.height;row++){
  const f=row/crop.height
  const offset=sway*Math.sin(f*Math.PI)
  const middle=w*.5+offset
  const dy=ty+f*h,dh=h/crop.height+.03
  g.drawImage(crop,0,row,crop.width*.5,1,tx,dy,middle,dh)
  g.drawImage(crop,crop.width*.5,row,crop.width*.5,1,tx+middle,dy,w-middle,dh)
 }
 glow(g,x,y,31,'#ffb647',.13+.26*Math.sin(t*.88)**2)
}

function chocolateHeart(g,tall,t){
 const fabric=tall?[0,399,120,97]:[555,100,85,54]
 bendPatch(g,'velvet-fold'+tall,fabric,t*.74,3.1)
 const area=tall?[13,281,94,95]:[412,15,134,108]
 sweepLight(g,'choco-glaze'+tall,area,t*.65,'glass',.54,16,true)
 rosePetals(g,t,tall?[[19,112,35,155,10],[96,196,-14,92,7],[84,236,-68,142,12]]:
  [[343,0,50,122,12],[590,0,28,87,8],[426,0,-85,86,15]])
}

function sealedLetter(g,tall,t){
 const tail=tall?[63,330,47,42]:[133,105,53,40]
 bendPatch(g,'seal-ribbon'+tall,tail,t*.97,3.1,true)
 const [x,y,h]=tall?[10,258,14]:[101,28,19]
 const power=candleDraft(g,'letter-wick'+tall,x,y,h,t)
 const paper=tall?[9,274,103,75]:[73,49,142,89]
 const mask=highlightMask(g,'letter-paper'+tall,paper,'gold')
 g.save()
 g.globalCompositeOperation='screen'
 g.globalAlpha=.04+power*.31
 g.drawImage(mask,...paper)
 g.restore()
 rosePetals(g,t,tall?[[63,137,31,137,6],[32,185,-13,153,7]]:
  [[236,1,-32,49,6],[70,1,-21,71,7]])
}

function riceCakes(g,tall,t){
 const sources=tall?[[38,297],[71,298],[80,281]]:[[117,69],[172,77],[196,57]]
 for(const [i,[x,y]] of sources.entries()){
  for(let j=0;j<4;j++){
   const age=(t*.31+j*.25+i*.21)%1
   const drift=age*(7*Math.sin(t*1.35-age*5+i)+9*age)
   g.save()
   g.globalAlpha=Math.sin(Math.PI*age)*.69
   mistBank(g,x+drift,y-age*(tall?73:51),7+age*14,12+age*14,t*1.52+j*3+i,true,[255,245,223])
   g.restore()
  }
 }
 const [sx,sy]=tall?[64,358]:[287,104]
 canopyShadow(g,sx,sy,tall?68:171,52,t*.71)
}

function butterToast(g,tall,t){
 const [x,y]=tall?[67,396]:[532,50]
 glow(g,x,y,42,'#ffcc6e',.13+.36*Math.sin(t*.97)**2)
 const [cx,cy]=tall?[61,390]:[531,35]
 for(let i=0;i<3;i++){
  const f=(t*.31+i*.33)%1
  g.save()
  g.globalAlpha=Math.sin(f*Math.PI)
  mistBank(g,cx+Math.sin(i+t)*6,cy-f*34,15,19,t*1.5+i,true)
  mistBank(g,cx+Math.sin(i+t)*8,cy-f*32,12,20,t*1.5+i+3,true)
  g.restore()
 }
 const [fx,fy]=tall?[78,451]:[562,107]
 spark(g,fx,fy,5,Math.sin(t*1.46)**4)
 const [lx,ly]=tall?[64,456]:[509,120]
 glow(g,lx,ly,42,'#ffda94',.1+.34*Math.sin(t*1.15)**2)
}

function berryCake(g,tall,t){
 const crown=tall?[39,381,43,27]:[503,19,48,29]
 bendPatch(g,'strawberry-crown',crown,t*.71,2.4)
 const [lx,ly]=tall?[55,438]:[536,114]
 glow(g,lx,ly,44,'#ffcedf',.12+.3*Math.cos(t*.81)**2)
 const [x,y]=tall?[61,400]:[528,53]
 glow(g,x,y,46,'#ffdfba',.12+.31*Math.sin(t*.94)**2)
 const [cx,cy]=tall?[64,443]:[528,112]
 for(let i=0;i<5;i++){
  const f=(t*.28+i*.2)%1
  const px=cx+Math.sin(f*6.28)*41
  const py=cy+Math.cos(f*6.28)*13
  spark(g,px,py,4.4,Math.sin(Math.PI*f)**4)
 }
 falling(g,t*.66,tall?[3,288,110,102]:[387,0,245,91],10,'petal')
}

function raceTrack(g,tall,t){
 vehicleLight(g,tall,t,'race',tall?[4,338,114,55]:[385,43,222,74],
  tall?[7,394,113,31]:[374,125,254,29],
  tall?[[47,369,10],[108,368,9]]:[[411,89,13],[512,88,15]],'#fff8d4')
 const banks=tall?[[48,267,67,34]]:[[298,27,128,31]]
 for(const bank of banks)mistBank(g,...bank,t*.92,false,[250,221,179])
 const [x,y]=tall?[46,307]:[296,21]
 glow(g,x,y,55,'#ffdfb1',.13+.27*Math.sin(t*.8)**2)
}

function showroom(g,tall,t){
 vehicleLight(g,tall,t,'showroom',tall?[4,325,115,49]:[380,37,232,73],
  tall?[0,375,120,109]:[150,118,490,36],
  tall?[[69,354,10],[113,351,7]]:[[516,80,16],[606,80,9]],'#c5eaff')
 sweepLight(g,'showroom-strip'+tall,tall?[4,118,116,68]:[156,0,309,31],t+3,'gold',.18,28)
 sweepLight(g,'showroom-reflection'+tall,tall?[0,379,120,90]:[150,119,490,35],t,'glass',0,tall?36:147,true)
}

function sunsetSea(g,tall,t){
 if(tall&&!landscapeFrames.has('sunset'))return
 const [x,y]=tall?[63,122]:[403,27]
 glow(g,x,y,51,'#ffb255',.14+.17*Math.sin(t*.65)**2)
 const ripple=tall?[0,168,120,49]:[0,103,640,51]
 sweepLight(g,'sunset-crest'+tall,ripple,t,'gold',.14,29,true)
 const glints=tall?[23,141,77,63]:[309,75,172,54]
 sweepLight(g,'sunset-path'+tall,glints,t+.6,'glass',.88,13,true)
 const [cx,cy]=tall?[56,71]:[242,42]
 mistBank(g,cx,cy,tall?64:141,21,t*.9,false,[255,197,147])
}

function blueHorizon(g,tall,t){
 if(tall&&!landscapeFrames.has('surf'))return
 const area=tall?[0,128,120,89]:[0,42,640,112]
 sweepLight(g,tall?'surf-tall':'surf-wide',area,t,'water',.52,61)
 const [cx,cy]=tall?[48,98]:[204,21]
 mistBank(g,cx,cy,tall?62:139,19,t*.97,false)
 const [lx,ly]=tall?[68,183]:[461,122]
 glow(g,lx,ly,59,'#9ddffa',.12+.26*Math.sin(t*.89)**2)
}

function beachDay(g,tall,t){
 if(tall&&!landscapeFrames.has('beach'))return
 const area=tall?[63,144,57,10]:[312,78,328,55]
 sweepLight(g,tall?'beach-tall':'beach-wide',area,t,'water',.08,35)
 const [x,y]=tall?[72,94]:[316,49]
 mistBank(g,x,y,tall?59:132,27,t*1.12,false)
 const [cx,cy]=tall?[47,146]:[313,88]
 glow(g,cx,cy,49,'#fef5dd',.06+.19*Math.sin(t*.83)**2)
 const [fx,fy]=tall?[25,91]:[102,31]
 glow(g,fx,fy,45,'#ffdf9a',.11+.34*Math.cos(t*.81)**2)
}

// Confine each travelling reflection to the original material. Paths are
// measured separately because the two crops have different silhouettes.
let reflectionBand
function traceSurface(g,key,tall,area,t,mode,paths,radius){
 const [x,y,w,h]=area
 const mask=highlightMask(g,key+tall,area,mode)
 const layer=lightLayer(w,h)
 layer.clearRect(0,0,w,h)
 layer.drawImage(mask,0,0,w,h)
 layer.save()
 layer.globalCompositeOperation='source-atop'
 layer.fillStyle=mode==='gold'?'#ffbd4488':'#c0eeff67'
 layer.fillRect(0,0,w,h)
 layer.restore()
 if(!reflectionBand)reflectionBand=document.createElement('canvas')
 const band=reflectionBand
 if(band.width!==w)band.width=w
 if(band.height!==h)band.height=h
 const ctx=band.getContext('2d')
 ctx.clearRect(0,0,w,h)
 for(const [index,path] of paths.entries()){
  for(let i=0;i<10;i++){
   const f=(t*.14+index*.41+1-i*.018)%1
   const position=f*(path.length-1)
   const segment=Math.floor(position)
   const [ax,ay]=path[segment],[bx,by]=path[segment+1]
   const px=ax+(bx-ax)*(position-segment)-x
   const py=ay+(by-ay)*(position-segment)-y
   const r=radius*(1-i*.067)
   const reflection=ctx.createRadialGradient(px,py,0,px,py,r)
   reflection.addColorStop(0,'#fff')
   reflection.addColorStop(1,'#fff0')
   ctx.globalAlpha=Math.min(1,f*8,(1-f)*8)*(1-i*.09)
   ctx.fillStyle=reflection
   ctx.fillRect(px-r,py-r,2*r,2*r)
  }
 }
 layer.globalCompositeOperation='destination-in'
 layer.drawImage(band,0,0)
 layer.globalCompositeOperation='source-over'
 g.save()
 g.globalCompositeOperation='screen'
 g.drawImage(layer.canvas,x,y,w,h)
 g.restore()
}

function glassRings(g,tall,t){
 const area=tall?[0,250,120,249]:[178,0,462,154]
 const arcs=tall?[
  [[7,274],[54,283],[93,322],[90,392],[61,434],[2,459]],
  [[4,353],[49,305],[101,310],[108,376],[70,444],[41,492]]
 ]:[
  [[364,154],[379,101],[431,42],[502,19],[552,42],[527,94],[444,132]],
  [[362,0],[343,62],[381,108],[453,128],[563,102],[618,47],[632,1]]
 ]
 traceSurface(g,'ring-track',tall,area,t,'glass',arcs,tall?26:45)
}

function silk(g,tall,t){
 const area=tall?[1,259,118,225]:[28,22,603,127]
 flowingTexture(g,'silk',area,t*.31,2.4)
 const [x,y]=tall?[59,412]:[512,109]
 glow(g,x,y,69,'#65fbff',.1+.29*Math.sin(t*.85)**2)
 const [cx,cy]=tall?[57,330]:[354,72]
 glow(g,cx,cy,63,'#a9fcfa',.1+.34*Math.cos(t*.94)**2)
}

function goldMarble(g,tall,t){
 const area=tall?[0,193,120,306]:[0,0,640,154]
 const veins=tall?[
  [[0,331],[34,329],[68,320],[89,316],[119,299]],
  [[106,305],[65,352],[45,379],[10,394],[0,415]],
  [[118,422],[87,399],[42,379],[27,363],[7,362]]
 ]:[
  [[638,3],[574,26],[509,79],[460,91],[392,106],[328,123],[264,149]],
  [[479,153],[503,125],[534,68],[562,0]],
  [[481,92],[466,53],[413,18],[368,2]]
 ]
 traceSurface(g,'marble-vein',tall,area,t,'gold',veins,tall?20:32)
}

function inkCloud(g,tall,t){
 const area=tall?[2,205,116,275]:[68,4,561,143]
 flowingTexture(g,'ink-clouds',area,t*.43,4.5)
 const [x,y]=tall?[49,364]:[398,74]
 glow(g,x,y,77,'#ffbc84',.12+.32*Math.sin(t*.79)**2)
 const [cx,cy]=tall?[82,328]:[523,61]
 mistBank(g,cx,cy,tall?65:117,46,t*1.13,true,[228,145,249])
}

function prism(g,tall,t){
 const facets=tall?[
  [[72,256],[30,302],[36,318],[78,307]],
  [[72,256],[78,307],[64,344],[36,318]],
  [[110,343],[56,367],[46,410],[78,383]],
  [[112,392],[84,400],[71,437]]
 ]:[
  [[469,0],[431,32],[435,94],[515,59]],
  [[435,94],[515,59],[493,125],[439,153]],
  [[308,56],[399,114],[353,135]],
  [[557,70],[613,32],[583,91],[532,109]]
 ]
 for(const [i,points] of facets.entries()){
  g.save()
  g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
  g.closePath()
  g.clip()
  const [x,y]=points[0]
  const f=(t*.19+i*.31)%1
  const offset=(f-.5)*(tall?158:288)
  const band=g.createLinearGradient(x+offset-24,y,x+offset+24,y+29)
  band.addColorStop(0,'#b451ff00')
  band.addColorStop(.38,'#dd6cff')
  band.addColorStop(.5,'#fffffe')
  band.addColorStop(.65,'#66edff')
  band.addColorStop(1,'#65d9ff00')
  g.globalCompositeOperation='screen'
  g.globalAlpha=.78*Math.sin(f*Math.PI)
  g.fillStyle=band
  g.fillRect(0,0,tall?120:640,tall?499:154)
  g.restore()
 }
}

function lightRibbon(g,tall,t){
 const area=tall?[0,192,120,307]:[0,0,640,154]
 const paths=tall?[
  [[0,268],[54,285],[112,323],[71,357],[18,381],[46,418],[105,477]],
  [[0,429],[46,396],[100,362],[92,319],[52,276],[6,238]]
 ]:[
  [[0,91],[150,90],[279,103],[432,99],[545,80],[580,45],[539,10],[474,0]],
  [[225,152],[330,101],[435,33],[507,5],[573,22],[628,104],[585,146]]
 ]
 traceSurface(g,'silk-track',tall,area,t*1.27,'ribbon',paths,tall?28:48)
}

// Balance wheel in native panel pixels. The plate and bridge stay fixed;
// the rotating carriage and flexing spring sit at different depths.
const watchBeds=new Map(),watchLayers=new Map()
function watchBed(tall){
 const c=document.createElement('canvas')
 c.width=500;c.height=500
 const g=c.getContext('2d')
 g.translate(250,250)
 const brass=g.createRadialGradient(-70,-70,10,0,0,239)
 ;['#35200e','#130900','#4c2a0a','#221203','#643d16','#140903'].forEach((color,i)=>brass.addColorStop(i/5,color))
 g.fillStyle=brass;g.fillRect(-250,-250,500,500)
 function ring(r,w,c){
  g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()
 }
 for(let i=0;i<20;i++)ring(72+i*7,1,'#ffcc7116')
 for(const [x,y,r,n] of [[-132,116,77,30],[133,-122,86,35],[-119,-149,67,26],[138,112,56,24]]){
  g.save();g.translate(x,y)
  const metal=g.createLinearGradient(-r,-r,r,r)
  ;['#533010','#bb8640','#57330b','#291303','#986027'].forEach((v,i)=>metal.addColorStop(i/4,v))
  for(let i=0;i<n;i++){
   g.rotate(2*Math.PI/n)
   g.fillStyle=metal;g.fillRect(-4,r-3,8,11)
   if(i%5===0)g.fillRect(-4,0,8,r)
  }
  ring(r,9,metal);ring(r-5,1,'#ffc57099');ring(r+4,2,'#361c08')
  ring(12,15,metal);ring(11,2,'#ffe0a0');ring(6,10,'#1b0c03')
  g.restore()
 }
 // Fixed brushed texture, independent of frame time.
 for(let i=0;i<14000;i++){
  g.fillStyle=i%2?'#ffeac813':'#00000026'
  g.fillRect(Math.sin(19.53*i)*242,Math.sin(i*54.56)*242,1,1)
 }
 watchBeds.set(tall,c)
 return c
}

function watchwork(g,tall,t){
 if(!watchLayers.has(tall)){
  const layers=[0,1].map(()=>{
   const c=document.createElement('canvas');c.width=tall?462:500;c.height=462
   return c
  })
  watchLayers.set(tall,layers)
 }
 const [c,polished]=watchLayers.get(tall)
 const p=c.getContext('2d')
 p.clearRect(0,0,c.width,c.height)
 const [cx,cy,r,aspect]=tall?[171,257,214,.78]:[243,252,207,.872]
 const swing=.37*Math.sin(t*2*Math.PI/3)
 p.save()
 p.translate(cx,cy);p.scale(1,aspect)
 p.beginPath();p.arc(0,0,r,0,Math.PI*2);p.clip()
 p.drawImage(watchBeds.get(tall)||watchBed(tall),-250,-250)
 function circle(x,y,r,fill){
  p.fillStyle=fill;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()
 }
 function bevel(path,fill,edge,width){
  p.fillStyle=fill;p.fill(path);p.lineWidth=width;p.strokeStyle=edge;p.stroke(path)
 }
 const arm=new Path2D('M-26 -42 L-10 -110 L-9 -166 Q-9 -185 -32 -198 L-32 -211 L32 -211 L32 -198 Q9 -185 9 -166 L10 -110 L26 -42 Z')
 const hoop=new Path2D()
 hoop.arc(0,0,r,0,Math.PI*2)
 hoop.arc(0,0,r-13,0,Math.PI*2,true)
 const gold=p.createLinearGradient(-170,-180,152,190)
 ;['#613206','#f9cc6f','#ffedb4','#98520c','#4a2304','#eeb059','#ffecab'].forEach((color,i)=>gold.addColorStop(i/6,color))
 p.save();p.rotate(swing+.13)
 for(let i=0;i<5;i++){
  p.rotate(Math.PI*2/5)
  p.save();p.translate(2,8)
  bevel(arm,'#4e2706','#190b01',4);p.restore()
  const a=swing+.13+(i+1)*Math.PI*2/5
  const shine=.5+.5*Math.cos(2*a+.8)
  const metal=p.createLinearGradient(-15,-138,14,-147)
  const shades=['#3b1904','#96531e','#c28b42','#9e631e','#482506']
  shades.forEach((tone,j)=>metal.addColorStop(j/4,tone))
  bevel(arm,metal,'#774212',2)
  p.fillStyle='rgba(255,235,181,'+(.75*shine)+')'
  p.fill(arm)
  p.strokeStyle='#fff0b99c';p.lineWidth=2;p.stroke(arm)
  circle(0,-181,6,'#f6d387');circle(0,-181,4,'#57300c')
 }
 p.restore()
 bevel(hoop,gold,'#522805',2)
 p.beginPath();p.arc(0,0,r-14,0,Math.PI*2);p.strokeStyle='#ffda83';p.lineWidth=2;p.stroke()
 for(let i=0;i<10;i++){
  const a=swing+.13+Math.PI*i/5,x=Math.sin(a)*(r-7),y=-Math.cos(a)*(r-7)
  circle(x,y,4.6,'#4c2605');circle(x,y,3.1,'#f7da93')
 }
 // The outer stud is anchored. The inner end follows the balance staff.
 p.translate(0,-10)
 const coils=new Path2D()
 for(let i=0;i<=850;i++){
  const f=i/850,a=(tall?-1.04:3.02)-f*18*Math.PI+swing*f
  const rad=129-70*f+3.6*Math.sin(Math.PI*f)*swing-(tall?0:27*Math.max(0,1-f*60))
  coils.lineTo(rad*Math.cos(a),rad*Math.sin(a))
 }
 const steel=p.createLinearGradient(-62,-98,45,115)
 ;['#231609','#fff6df','#998670','#32251c','#0c0806','#957c60'].forEach((color,i)=>steel.addColorStop(i/5,color))
 p.strokeStyle='#090501ad';p.lineWidth=5;p.stroke(coils)
 p.strokeStyle=steel;p.lineWidth=3;p.stroke(coils)
 p.restore()
 // Reveal the original cap jewel, regulator and both edges of the bridge.
 const bridge=new Path2D(tall?
  'M0 69 L37 73 Q55 121 114 165 Q145 142 211 155 L227 131 L253 142 L236 169 Q256 184 256 220 Q252 277 190 291 L123 278 L0 350 Z':
  'M255 164 Q311 114 404 49 L438 73 Q337 121 290 174 L316 202 Q425 222 500 208 L500 313 Q404 267 308 278 Q248 328 180 291 L139 280 L131 251 L158 237 Q166 158 255 164 Z')
 const q=polished.getContext('2d')
 q.clearRect(0,0,c.width,c.height)
 q.save()
 q.filter='blur(.86px)'
 q.drawImage(c,0,0)
 q.filter='none'
 q.globalCompositeOperation='source-atop'
 const shade=q.createRadialGradient(cx,cy-15,55,cx,cy-15,194)
 shade.addColorStop(0,'#10060094');shade.addColorStop(.46,'#19070029');shade.addColorStop(.86,'#23090008');shade.addColorStop(1,'#44180033')
 q.fillStyle=shade;q.fillRect(0,0,c.width,c.height)
 q.shadowColor='#100700';q.shadowBlur=11;q.shadowOffsetY=9
 q.fillStyle='#0d0600';q.fill(bridge)
 q.shadowColor='transparent'
 q.globalCompositeOperation='destination-out'
 q.filter='blur(1.2px)'
 q.fill(bridge)
 q.restore()
 g.drawImage(polished,tall?0:1325/3,tall?1280/3.85:0,c.width/(tall?3.85:3),462/(tall?3.85:3))
}

// Only the annulus between the photographed hub and the casing is animated.
// Coordinates are in the untrimmed 1024 x 256 (or portrait) sheet cell.
const turbineParts=new Map()
function turbineSprite(tall){
 const w=tall?256:1024,h=tall?1024:256
 const [cx,cy,rx,ry,skew]=tall?[240,768,95,96,-.04]:[853,142,113,119,-.21]
 const [ox,oy,outer]=tall?[272,779,325]:[751,253,390]
 const surface=document.createElement('canvas')
 surface.width=w
 surface.height=h
 const ctx=surface.getContext('2d')
 const frame=ctx.createImageData(w,h)
 const phase=new Float32Array(w*h)
 const light=new Float32Array(w*h)
 const glint=new Float32Array(w*h)
 const radius=new Float32Array(w*h)
 const blades=tall?18:20
 const finish=new Float32Array(1024*128)
 for(let j=0;j<finish.length;j++){
  const noise=Math.sin(j*15.371)*43758.5453
  finish[j]=(noise-Math.floor(noise)-.5)*.078
 }
 const twist=tall?-.15:.22
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x
  const casing=outer-Math.hypot(x-ox,y-oy)
  const hub=(Math.hypot((x-cx-skew*(y-cy))/rx,(y-cy)/ry)-1)*rx
  if(casing<=0||hub<=-3)continue
  if(hub<2){
   const lip=Math.max(0,1-Math.abs(hub+1.5))
   frame.data.set([14+49*lip,15+46*lip,18+43*lip,255*Math.min(1,hub+3)],i*4)
   continue
  }
  // Invert the projection once. Rings shift toward the rear as their radius grows.
  let low=0,high=1
  for(let j=0;j<11;j++){
   const f=(low+high)/2
   const dx=x-cx-(ox-cx)*f,dy=y-cy-(oy-cy)*f
   const u=(dx-skew*dy*(1-f))/(rx+(outer-rx)*f)
   const v=dy/(ry+(outer-ry)*f)
   if(u*u+v*v>1)low=f
   else high=f
  }
  const dx=x-cx-(ox-cx)*low,dy=y-cy-(oy-cy)*low
  const angle=Math.atan2(dy,dx-skew*dy*(1-low))
  const bend=twist*(low-.18*Math.sin(Math.PI*low))
  phase[i]=(angle-bend)*blades/(2*Math.PI)
  radius[i]=low
  const key=tall?Math.hypot(x-46,y-745):Math.hypot(x-494,y-146)
  const fill=tall?Math.hypot(x-163,y-931):Math.hypot(x-979,y-93)
  const shadow=Math.min(1,.24+hub/31,.12+casing/44)
  light[i]=shadow*(.22+.73*Math.exp(-key*key/19200)+.38*Math.exp(-fill*fill/10800))
  glint[i]=.13+.12*Math.sin(angle*2+low*4.5)
  frame.data[i*4+3]=255*Math.min(1,hub/1.6,casing/2)
 }
 return {surface,ctx,frame,phase,light,glint,radius,finish,blades}
}

function turbineMotion(g,tall,t){
 if(!turbineParts.has(tall))turbineParts.set(tall,turbineSprite(tall))
 const {surface,ctx,frame,phase,light,glint,radius,finish,blades}=turbineParts.get(tall)
 const turn=t*.215*blades/(2*Math.PI)
 const pixels=frame.data
 for(let i=0;i<phase.length;i++){
  if(!light[i])continue
  const p=phase[i]-turn
  const f=p-Math.floor(p)
  const r=radius[i]
  // The lip catches a narrow reflection. The curved face below it receives
  // a broad highlight and drops into the shadow of the next blade.
  const edge=Math.max(0,1-Math.min(f,1-f)*(22+26*r))
  const d=(f-glint[i])*(6+3*r)
  const specular=1/(1+d*d)
  const face=Math.max(0,1-f*1.17)
  const row=Math.min(1023,Math.floor(r*1024))
  const column=f*126
  const sample=row*128+Math.floor(column)
  const grain=finish[sample]+(finish[sample+1]-finish[sample])*(column%1)
  const shade=light[i]*face*(.22+.26*face+.62*specular+grain)
  const rim=edge*(103+115*light[i])
  const metal=shade*shade*45
  pixels[i*4]=7+shade*(tall?152:211)+rim+metal
  pixels[i*4+1]=9+shade*(tall?173:161)+rim*.96+metal
  pixels[i*4+2]=12+shade*(tall?202:112)+rim*.89+metal
 }
 ctx.putImageData(frame,0,0)
 // Match drawSheet's one-pixel trim so the original metal rim stays visible.
 if(tall)g.drawImage(surface,1,0,254,1024,0,0,120,499)
 else g.drawImage(surface,0,1,1024,254,0,0,640,154)
}

// Original animated panoramas. Draw static artwork once per orientation.
// Keep motion in scene coordinates so thumbnails and the panel share a composition.
const liveArtists={nightExpress:expressArt,windHills:windArt,winterLodge:lodgeArt,saturnRise:planetArt}
const liveBackdrops=new Map()
function paintLive(g,scene,tall,t,shade){
 const key=scene+':'+tall,w=tall?154:640,h=tall?640:154
 const artist=liveArtists[scene]
 if(!liveBackdrops.has(key)){
  const c=document.createElement('canvas')
  c.width=w*3;c.height=h*3
  const ctx=c.getContext('2d')
  ctx.scale(3,3)
  artist(ctx,tall,w,h,null)
  liveBackdrops.set(key,c)
 }
 g.save()
 g.scale(3,3)
 g.drawImage(liveBackdrops.get(key),0,0,w,h)
 artist(g,tall,w,h,t)
 if(shade){
  const veil=g.createLinearGradient(0,0,tall?0:w,tall?h:0)
  for(const [p,a] of (tall?[[0,.79],[.17,.55],[.36,0],[.68,0],[.82,.71],[1,.9]]:[[0,.86],[.26,.66],[.54,0],[1,0]]))
   veil.addColorStop(p,'rgba(5,10,29,'+a+')')
  g.fillStyle=veil;g.fillRect(0,0,w,h)
 }
 g.restore()
}
function artTools(g){
 let seed=783
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function shape(c,...p){
  g.fillStyle=c;g.beginPath()
  for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
  g.closePath();g.fill()
 }
 function grad(y,b,...colors){
  const l=g.createLinearGradient(0,y,0,b)
  colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c))
  return l
 }
 function sky(w,h,y,colors,n){
  rect(0,0,w,h,grad(0,y,...colors))
  for(let j=0;j<n;j++){
   const x=rand()*w,b=rand()*y,r=rand()**5
   disc(x,b,.12+r*.46,'#fff8e9bb')
   if(r>.92)glow(g,x,b,3,'#b9dbff',.38)
  }
 }
 function ridge(w,h,y,a,c,seed,trees=0){
  const pts=[0,h]
  for(let x=0;x<=w;x++){
   const v=y+a*(Math.cos(x*.036+seed)*.33+Math.sin(x*.069+seed)*.13+Math.sin(x*.018+seed)*.5+rand()*.061)
   pts.push(x,v)
   if(trees&&rand()<.42)pine(x,v+2,trees*(.29+rand()),c)
  }
  shape(c,...pts,w,h)
 }
 function pine(x,y,s,c,snow=false){
  rect(x-s*.016,y-s,s*.032,s,c)
  for(let i=1;i<=9;i++){
   const v=y-s+s*i*.103,r=s*(.022+i*.016)*(.75+rand()*.4)
   for(const side of [-1,1]){
    const b=r*side
    shape(c,x,v-s*.21,x+b*.62,v-s*.067,x+b*.51,v-s*.068,x+b,v,x,v-s*.034)
    if(snow)shape('#abd0ebaa',x,v-s*.19,x+b*.66,v-s*.06,x+b*.32,v-s*.082,x,v-s*.12)
   }
  }
 }
 return {rand,rect,disc,shape,grad,sky,ridge,pine}
}
function expressArt(g,tall,w,h,t){
 const {rand,rect,disc,shape,grad,sky,ridge}=artTools(g)
 const y=tall?368:109,x=tall?99:465
 if(t===null){
  sky(w,h,y,['#090e2b','#352965','#ac588e','#ffad7c'],tall?560:360)
  const my=y-(tall?110:68)
  glow(g,x,my,70,'#ffc393',.55);disc(x,my,tall?23:19,'#fff2c7')
  for(let i=0;i<45;i++)rect(rand()*w,y-70+rand()*44,rand()*57,.2+rand()*.7,'#ffcbcb4a')
  ridge(w,h,y-29,15,'#6b4475',1)
  ridge(w,h,y-17,11,'#382e60',5)
  for(let i=0;i<w;i+=4+rand()*6){
   const height=rand()*22+4
   rect(i,y-height,7,height,'#252445')
   for(let j=0;j<height-2;j+=2.5)for(let k=0;k<3;k++)if(rand()<.46)rect(i+1+k*1.7,y-height+1+j,1,.94,rand()<.5?'#ffb174':'#d889ab')
  }
  rect(0,y,w,h-y,grad(y,h,'#b96787','#3a2c58','#0c1128'))
  for(let i=0;i<1600;i++)rect(rand()*w,y+rand()*(h-y),rand()*6,.36,'#ffce992f')
  for(let i=0;i<w;i+=47){
   rect(i,y,5,h-y,'#14122b')
   shape('#14122b',i-15,y,i+20,y,i+3,y+16)
   rect(i+2,y-30,.73,30,'#15132f')
   rect(i-2,y-28,9,.7,'#15132f')
  }
  rect(0,y-27,w,.47,'#15132f');rect(0,y-23,w,.51,'#15132f')
  rect(0,y-2,w,5,'#100f25')
  ridge(w,h,y+(tall?108:49),18,'#090d22',2,tall?55:20)
  return
 }
 const count=tall?4:7
 const head=((t*(tall?25:42)+w*.81)%(w+count*43+43))-16
 for(let i=0;i<count;i++){
  const a=head-i*43
  if(a<-3||a>w+44)continue
  rect(a-43,y-10,43,6,'#100e27')
  g.fillStyle=grad(y-18,y-3,'#f4bd9e','#a45b75','#48244a')
  g.beginPath();g.roundRect(a-42,y-17,42,13,[2,i?2:7,2,2]);g.fill()
  rect(a-42,y-9,42,2,'#f58253')
  for(let j=0;j<7;j++){
   rect(a-39+j*5.1,y-14,3.8,4,j%3?'#ffe2a2':'#ffb55d')
   if((j+i)%3===1)disc(a-37+j*5.1,y-11,.9,'#482042')
  }
  rect(a-41,y-4,39,2,'#161429')
  if(!i){disc(a,y-7,1.1,'#fffbd5');glow(g,a,y-7,13,'#ffcc75',.85)}
  for(let k=0;k<6;k++){
   const px=a-37+k*5+Math.sin(t*3+k)*2
   if(px%47>16&&px%47<36)rect(px,y+6+k%3*2,4,.53,'#ffd7958a')
  }
 }
}

function windArt(g,tall,w,h,t){
 const {rand,rect,disc,shape,grad,sky,ridge}=artTools(g)
 const y=tall?393:124,x=tall?47:396
 const units=tall?[[21,y-22,38],[140,y-11,47],[89,y,95]]:[[282,y-22,39],[353,y-11,57],[572,y-17,49],[477,y,81]]
 if(t===null){
  sky(w,h,y,['#1a2b60','#77619d','#f38c88','#ffda86'],140)
  const sy=y-(tall?76:46)
  glow(g,x,sy,71,'#ffb139',.8)
  disc(x,sy,tall?24:17,'#fff2bc')
  for(let i=0;i<28;i++){
   const ax=rand()*w,ay=y-30-rand()*72
   for(let j=0;j<12;j++)rect(ax+rand()*56,ay+rand()*4,rand()*31,.3+rand()*.7,'#ffe6a854')
  }
  ridge(w,h,y-22,15,'#b55c72',4)
  ridge(w,h,y-13,10,'#693d65',1)
  ridge(w,h,y-3,9,'#37294d',3)
  for(const [a,b,s] of units){
   shape('#322445',a-.7,b-s,a+.7,b-s,a+2.2,y+8,a-2.2,y+8)
   shape('#ffa975',a-.7,b-s,a-.33,b-s,a-1.3,y+6,a-2.2,y+6)
  }
  ridge(w,h,y+1,9,'#1c1935',5)
  ridge(w,h,y+17,12,'#10142d',2,6)
  for(let j=0;j<900;j++){
   const a=rand()*w,b=y+13+rand()*54
   shape('#130f28',a,b,a+rand()*4,b-rand()*14,a+1,b)
   if(j%5===0)disc(a,b,.54,'#ee865e')
  }
  return
 }
 for(const [a,b,s] of units){
  g.save();g.translate(a,b-s)
  g.rotate(a+t*(.51+16/s))
  for(let i=0;i<3;i++){
   const r=s*.49
   shape('#30203e',0,0,-r*.021,-r,1.5,-r*.48,1.1,-r*.17,.6,0)
   shape('#ffa577',-.1,0,-r*.021,-r,.38,-r*.27)
   g.rotate(2*Math.PI/3)
  }
  g.restore()
  disc(a,b-s,s*.026,'#261933')
  disc(a-.52,b-s-.56,.58,'#ffcf9f')
 }
 skyFlock(g,t,tall?[12,200,126,55]:[200,23,194,25],5,'#422546',15)
}
function lodgeArt(g,tall,w,h,t){
 const {rand,rect,disc,shape,grad,sky,ridge,pine}=artTools(g)
 const y=tall?372:119,x=tall?78:462
 if(t===null){
  sky(w,h,y,['#07102b','#184573','#78b0c8'],460)
  const mx=x-(tall?38:85),my=y-(tall?147:86)
  glow(g,mx,my,52,'#99eaff',.62);disc(mx,my,11,'#eeffff')
  ridge(w,h,y-42,29,'#42668d',.3,7)
  ridge(w,h,y-19,9,'#203e60',3,28)
  rect(0,y-4,w,h-y+4,grad(y-4,y+73,'#94bdd8','#44609a','#17264b'))
  for(let j=0;j<80;j++){
   const a=rand()*w
   if(Math.abs(a-x)>63)pine(a,y+rand()*16,26+rand()*68,'#0d2643',true)
  }
  g.save();g.translate(x,y)
  rect(-38,-36,76,36,'#361e30')
  shape('#824235',-38,-34,0,-63,38,-34,38,0,-38,0)
  for(let j=-34;j<0;j+=3)rect(-38,j,76,1,'#251e32a0')
  rect(19,-66,9,26,'#482b3b');rect(17,-68,13,4,'#e1f5ff')
  shape('#132342',-49,-28,0,-72,49,-28,42,-26,0,-61,-42,-26)
  shape('#e8f6ff',-50,-30,0,-76,50,-30,42,-32,0,-68,-42,-32)
  rect(-7,-25,14,25,'#321e2a');rect(-4,-22,8,11,'#ffca66')
  disc(0,-41,6,'#ffdb7d')
  for(const a of [-24,24]){
   rect(a-9,-26,18,17,'#382132')
   rect(a-7,-24,14,13,grad(-24,-11,'#ff9b33','#fff5af'))
   rect(a-.6,-24,1.2,13,'#532738');rect(a-7,-18,14,1,'#532738')
   rect(a-10,-10,20,2,'#d2f3ff')
   glow(g,a,-17,26,'#ff8d21',.64)
   shape('#ffd39178',a-6,0,a+5,0,a+17,18,a-9,15)
  }
  g.restore()
  ridge(w,h,y+42,21,'#0a1d3b',2,16)
  pine(x+55,y+22,98,'#0b213b',true)
  pine(x-57,y+17,61,'#102a4a',true)
  return
 }
 chimneyDraft(g,x+23,y-68,tall?101:62,-33,t*.94)
 g.save()
 if(tall)g.scale(154/120,640/499)
 const scale=tall?120/154:1
 winterFlurries(g,t*.78,tall,[x*scale,(y-17)*scale],tall?183:226,[0,0,w*scale,(y-12)*scale])
 g.restore()
}
function planetArt(g,tall,w,h,t){
 const {rand,rect,disc,sky,ridge}=artTools(g)
 const x=tall?78:454,y=tall?303:74,r=tall?48:52
 if(t===null){
  sky(w,h,h,['#070c22','#15123e','#512764','#d46b83'],1800)
  for(let j=0;j<120;j++){
   const a=rand()*w,b=y+47-(a-x)*.35+rand()*76-38
   glow(g,a,b,9+rand()*36,j%2?'#dc70ac':'#7655fa',rand()*.13)
  }
  glow(g,x,y,r*1.74,'#ef87bb',.46)
  ridge(w,h,y+(tall?148:69),17,'#22143e',5)
  ridge(w,h,y+(tall?169:82),23,'#100f27',1)
  g.save();g.translate(x,y);g.rotate(tall?-.72:-.25)
  for(let side=0;side<2;side++){
   if(side){
    const base=g.createLinearGradient(0,-r,0,r)
    ;['#fff6c3','#eea681','#aa536a','#763c77','#403b7e','#222143'].forEach((c,i)=>base.addColorStop(i/5,c))
    disc(0,0,r,base)
    g.save()
    g.clip()
    for(let i=0;i<260;i++){
     const b=rand()*r*2-r
     g.beginPath();g.moveTo(-r,b)
     g.quadraticCurveTo(0,b+11*(1-b*b/r/r),r,b)
     g.strokeStyle=i%3?'#fdd0ab20':'#52134f48'
     g.lineWidth=.12+rand()**5*2.4;g.stroke()
    }
    const shade=g.createRadialGradient(-r*.76,-r*.63,r*.1,-r*.63,-r*.52,1.68*r)
    shade.addColorStop(0,'#fff2bc8a');shade.addColorStop(.34,'#ffbb6d00')
    shade.addColorStop(.63,'#170e3fb0');shade.addColorStop(1,'#0b1034fa')
    disc(0,0,r,shade)
    g.restore()
   }
   for(let i=0;i<105;i++){
    if(i>60&&i<68)continue
    const a=r*(1.21+i*.01)
    g.beginPath()
    g.ellipse(0,0,a,a*.193,0,side?0:Math.PI,side?Math.PI:Math.PI*2)
    g.strokeStyle=i%6===0?'#ffdfaccc':i<28?'#efa6ae61':i<60?'#ffd3b7aa':'#dab4ff77'
    g.lineWidth=.16+rand()*.48;g.stroke()
   }
  }
  g.restore()
  return
 }
 g.save();g.translate(x,y);g.rotate(tall?-.72:-.25)
 for(let i=0;i<3;i++){
  const a=t*(.28-.05*i)+2.2*i+.75
  const dx=Math.cos(a)*(r*1.31+15*i),dy=Math.sin(a)*(30+7*i)
  g.save()
  if(dy<0){
   g.beginPath()
   g.rect(-160,-100,320,200)
   g.arc(0,0,r,0,Math.PI*2)
   g.clip('evenodd')
  }
  const size=[5,3,1.7][i]
  const light=g.createRadialGradient(dx-size*.6,dy-size*.7,0,dx,dy,size)
  light.addColorStop(0,'#fff7d6');light.addColorStop(.45,'#c28e98');light.addColorStop(1,'#302346')
  disc(dx,dy,size,light)
  g.restore()
 }
 g.restore()
 shootingStar(g,tall?139:370,tall?147:11,t,8.2,tall?112:138)
}

function arcadeNightMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640,h=tall?499:154
 g.save()
 g.strokeStyle='rgba(168,236,255,0.22)';g.lineWidth=.8
 for(let i=0;i<36;i++){
  const x=(i*37+t*36)%w,y=(i*29+t*96)%h
  g.beginPath();g.moveTo(x,y);g.lineTo(x-1.5,y+5);g.stroke()
 }
 const neon=tall?[[28,390,26,'#48f0ff'],[82,405,28,'#ff58a8'],[55,440,24,'#ffd868']]:
  [[296,120,34,'#ff58a8'],[386,112,38,'#48f0ff'],[494,116,34,'#ff9848'],[592,118,32,'#ff48c8']]
 for(const [i,[x,y,r,c]] of neon.entries())glow(g,x,y,r,c,.16+.12*Math.sin(t*2.4+i*1.7))
 if(!tall){
  const tx=355+((t*24)%265)
  glow(g,tx,28,22,'#ffe498',.22)
 }
 g.restore()
}

function neoGeoSunsetMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640
 g.save()
 const lanterns=tall?[[24,335],[52,348],[84,332],[102,356]]:[[492,58],[510,55],[586,62],[604,60],[624,62]]
 for(const [i,[x,y]] of lanterns.entries())glow(g,x,y,tall?14:16,'#ff8c38',.22+.12*Math.sin(t*3.1+i*1.4))
 const sunX=tall?58:390,y0=tall?310:108,rows=tall?24:18
 for(let i=0;i<rows;i++){
  const ry=y0+i*(tall?6:2.4),wave=Math.sin(t*2.5+i*.7)*(2+i*.15)
  g.fillStyle='rgba(255,196,108,'+(0.22-i*.008).toFixed(2)+')'
  g.fillRect(sunX-18+wave,ry,36-i*.4,1.2)
 }
 glow(g,tall?58:390,tall?230:28,tall?42:54,'#ffbe60',.14+.06*Math.sin(t*1.6))
 g.restore()
}

function snesCyberMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640,h=tall?499:154
 g.save()
 g.strokeStyle='rgba(150,230,255,0.24)';g.lineWidth=.8
 for(let i=0;i<40;i++){
  const x=(i*41+t*44)%w,y=(i*23+t*108)%h
  g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+5.5);g.stroke()
 }
 const beacons=tall?[[34,265,'#48f0ff'],[88,248,'#ff48b8'],[62,320,'#48f0ff']]:
  [[322,36,'#ff48b8'],[406,24,'#48f0ff'],[536,30,'#ff48b8'],[584,48,'#48f0ff']]
 for(const [i,[x,y,c]] of beacons.entries())glow(g,x,y,tall?20:26,c,.16+.14*Math.sin(t*2.8+i*1.9))
 if(!tall){
  for(let k=0;k<3;k++){
   const u=((t*.42+k*.33)%1)
   const lx=340+u*280,ly=142-Math.sin(u*Math.PI)*18
   glow(g,lx,ly,12,k%2?'#48f0ff':'#ff4898',.34)
  }
 }
 g.restore()
}

function snesCastleMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640,h=tall?499:154
 g.save()
 glow(g,tall?36:418,tall?248:34,tall?36:44,'#ff9468',.14+.05*Math.sin(t*1.4))
 const win=tall?[[72,278],[84,296]]:[[492,66],[520,68]]
 for(const [i,[x,y]] of win.entries())glow(g,x,y,14,'#ffb85c',.20+.10*Math.sin(t*3.8+i*2.1))
 const ry0=tall?418:130,rows=tall?14:10
 for(let i=0;i<rows;i++){
  const ry=ry0+i*(tall?4.5:2.2),wave=Math.sin(t*2.1+i*.8)*(1.6+i*.15)
  g.fillStyle='rgba(255,190,130,'+(0.24-i*.014).toFixed(2)+')'
  g.fillRect((tall?36:418)-10+wave,ry,20,1)
 }
 for(let i=0;i<14;i++){
  const fx=(tall?12:240)+((i*53+t*7)%((tall?96:380)))
  const fy=(tall?340:108)+Math.sin(t*1.9+i*1.3)*(tall?35:16)+(i%3)*7
  const a=.35+.55*Math.max(0,Math.sin(t*3.2+i*1.7))
  glow(g,fx,fy,5,'#d8ff88',a*.45)
  g.fillStyle='rgba(232,255,160,'+a.toFixed(2)+')'
  g.fillRect(fx,fy,1.5,1.5)
 }
 g.restore()
}

function neoGeoDojoMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640,h=tall?499:154
 g.save()
 const lanterns=tall?[[36,315],[68,325],[96,305]]:[[375,62],[450,56],[620,24]]
 for(const [i,[x,y]] of lanterns.entries())glow(g,x,y,tall?18:22,'#ff7838',.22+.10*Math.sin(t*2.6+i*1.6))
 glow(g,tall?58:342,tall?390:108,16,'#ffaa50',.16+.08*Math.sin(t*3.2))
 for(let i=0;i<10;i++){
  const x=(tall?10:220)+((i*53+t*14)%(tall?100:400))
  const y=(tall?260:0)+((i*31+t*11)%(tall?220:145))
  const rot=t*1.8+i
  g.save();g.translate(x,y);g.rotate(rot)
  g.fillStyle=i%2?'#d85838':'#e88838'
  g.fillRect(-1.8,-.8,3.6,1.6)
  g.restore()
 }
 g.restore()
}

function snesAirshipMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 const props=tall?[[36,368,10],[74,376,10],[96,356,12]]:[[380,124,12],[456,128,12],[502,102,14]]
 for(const [i,[x,y,r]] of props.entries()){
  glow(g,x,y,r,'#e8f8ff',.14+.08*Math.sin(t*14+i))
  g.save();g.translate(x,y);g.rotate(t*12+i)
  g.strokeStyle='rgba(235,248,255,0.28)';g.lineWidth=1
  g.beginPath();g.moveTo(-r*.7,0);g.lineTo(r*.7,0);g.moveTo(0,-r*.7);g.lineTo(0,r*.7);g.stroke()
  g.restore()
 }
 for(let i=0;i<8;i++){
  const u=(t*.35+i*.125)%1
  const sx=(tall?84:474)+u*(tall?28:58),sy=(tall?318:54)-u*(tall?26:22)
  glow(g,sx,sy,4+u*8,'#ffe8d0',(1-u)*.18)
 }
 if(!tall){
  for(let i=0;i<18;i++){
   const x=(i*47+80)%640,y=(i*19+8)%68
   glow(g,x,y,3,'#ffffff',.18+.18*Math.sin(t*2.4+i))
  }
 }
 g.restore()
}

function neoGeoHangarMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 const beacons=tall?[[38,240],[86,255]]:[[278,56],[368,28]]
 for(const [i,[x,y]] of beacons.entries()){
  const pulse=Math.max(0,Math.sin(t*3.6+i*2.2))
  glow(g,x,y,tall?22:28,'#ff7a28',.12+.28*pulse)
 }
 const screens=tall?[[28,415],[76,428]]:[[266,136],[430,138],[590,34]]
 for(const [i,[x,y]] of screens.entries())glow(g,x,y,18,'#48f0ff',.16+.08*Math.sin(t*4.2+i))
 glow(g,tall?92:566,tall?395:118,12,'#48f0ff',.20+.12*Math.sin(t*5))
 g.restore()
}

function snesLibraryMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 const crystals=tall?[[42,272,'#58e8ff'],[78,340,'#e088ff'],[52,390,'#58e8ff']]:
  [[368,12,'#58e8ff'],[414,122,'#58e8ff'],[528,74,'#e088ff']]
 for(const [i,[x,y,c]] of crystals.entries()){
  const dy=Math.sin(t*2.2+i*1.8)*2.5
  glow(g,x,y+dy,18,c,.22+.12*Math.sin(t*3.1+i))
 }
 const lamps=tall?[[30,432],[84,436]]:[[314,128],[464,128],[518,136]]
 for(const [i,[x,y]] of lamps.entries())glow(g,x,y,16,'#ffd278',.18+.08*Math.sin(t*2.8+i))
 for(let i=0;i<16;i++){
  const dx=(tall?10:210)+((i*37+t*6)%(tall?100:410))
  const dy=(tall?260:20)+((i*29-t*7+300)%(tall?220:120))
  const a=.28+.55*Math.max(0,Math.sin(t*2.9+i*1.5))
  g.fillStyle='rgba(255,228,140,'+a.toFixed(2)+')'
  g.fillRect(dx,dy,1.4,1.4)
 }
 g.restore()
}

function snesAbyssMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 for(let i=0;i<18;i++){
  const bx=(tall?18:240)+((i*37+Math.sin(t*1.6+i)*4)%(tall?88:380))
  const by=(tall?485:150)-((i*23+t*18)%(tall?240:145))
  g.strokeStyle='rgba(170,245,255,0.38)';g.lineWidth=.8
  g.beginPath();g.arc(bx,by,1.2+(i%3)*.6,0,Math.PI*2);g.stroke()
 }
 const jellies=tall?[[38,270,'#48f0ff'],[82,310,'#c488ff']]:[[382,42,'#48f0ff'],[532,38,'#c488ff'],[306,84,'#68b8ff']]
 for(const [i,[x,y,c]] of jellies.entries()){
  glow(g,x,y+Math.sin(t*2+i)*2.5,16,c,.18+.10*Math.sin(t*2.8+i))
 }
 glow(g,tall?34:288,tall?338:52,tall?22:28,'#ffe898',.16+.08*Math.sin(t*2.4))
 g.restore()
}

function neoGeoStationMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 const conduits=tall?[[32,265],[78,280]]:[[340,48],[460,44],[580,44]]
 for(const [i,[x,y]] of conduits.entries())glow(g,x,y,18,'#48f0ff',.16+.10*Math.sin(t*3.2+i*1.5))
 const beacons=tall?[[28,410],[86,422]]:[[365,104],[545,108],[435,96]]
 for(const [i,[x,y]] of beacons.entries()){
  glow(g,x,y,12,'#ff9442',.14+.18*Math.max(0,Math.sin(t*3.6+i*2.1)))
 }
 if(!tall){
  const fx=220+((t*18)%180)
  glow(g,fx-12,138,14,'#ff8848',.28)
 }
 g.restore()
}

function snesSnowTrainMotion(g,tall,seconds){
 const t=seconds??0,w=tall?120:640,h=tall?499:154
 g.save()
 for(let i=0;i<26;i++){
  const sx=(i*43+t*14+Math.sin(t*1.4+i)*6)%w
  const sy=(i*29+t*22)%h
  g.fillStyle='rgba(235,248,255,0.45)'
  g.beginPath();g.arc(sx,sy,.9+(i%3)*.4,0,Math.PI*2);g.fill()
 }
 glow(g,tall?28:350,tall?392:128,tall?22:26,'#ffe498',.18+.08*Math.sin(t*2.6))
 for(let i=0;i<7;i++){
  const u=(t*.38+i*.14)%1
  const px=(tall?56:385)+u*(tall?34:72),py=(tall?345:92)-u*(tall?36:34)
  glow(g,px,py,5+u*9,'#d8e8ff',(1-u)*.18)
 }
 g.restore()
}

function neoGeoTempleMotion(g,tall,seconds){
 const t=seconds??0
 g.save()
 glow(g,tall?64:448,tall?385:108,tall?26:32,'#48ffc0',.20+.12*Math.sin(t*2.4))
 const rx=tall?84:558,ry0=tall?310:42
 for(let i=0;i<10;i++){
  const u=(t*.9+i*.1)%1
  const y=ry0+u*(tall?145:92)
  g.fillStyle='rgba(195,248,255,0.30)'
  g.fillRect(rx+(i%3)*5,y,1.4,4.5)
 }
 for(let i=0;i<14;i++){
  const fx=(tall?10:220)+((i*47+t*8)%(tall?100:400))
  const fy=(tall?280:30)+Math.sin(t*2.1+i*1.4)*(tall?30:18)+(i%4)*18
  const a=.30+.55*Math.max(0,Math.sin(t*3.3+i*1.6))
  glow(g,fx,fy,5,'#98ff98',a*.4)
  g.fillStyle='rgba(205,255,155,'+a.toFixed(2)+')'
  g.fillRect(fx,fy,1.5,1.5)
 }
 g.restore()
}

 // Game scenes use either a 3 px or 6 px grid. Upscale once so
 // sprites and lettering stay on the same grid at both panel orientations.
const pixelWorlds=(()=>{
  let g,w,h,v,s,t,buffer
 const I=Math.floor,sin=Math.sin,cos=Math.cos
 function rnd(){return (s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}
 function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(I(x),I(y),I(a),I(b))}
 function dot(x,y,c){box(x,y,1,1,c)}
 function circle(x,y,r,c){for(let j=-r;j<=r;j++){let a=I(Math.sqrt(r*r-j*j));box(x-a,y+j,2*a+1,1,c)}}
 function line(x,y,a,b,c){let n=Math.max(1,Math.ceil(Math.max(Math.abs(a-x),Math.abs(b-y))));for(let j=0;j<=n;j++)dot(x+(a-x)*j/n,y+(b-y)*j/n,c)}
 function grad(y,b,...colors){let l=g.createLinearGradient(0,y,0,b);colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c));box(0,y,w,b-y,l)}
 function halo(x,y,r,c){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,l)}
 function sprite(x,y,rows,pal){rows.forEach((row,j)=>[...row].forEach((k,i)=>{if(pal[k])dot(x+i,y+j,pal[k])}))}
 function stars(n,top){for(let i=0;i<n;i++){let a=rnd()*w,b=rnd()*top;dot(a,b,i%2?'#ffe9bf':'#8ad3ec');if(i%17===0&&sin(t*2+i)>.4){box(a-1,b,3,1,'#fff6d4a0');box(a,b-1,1,3,'#fff6d4a0')}}}
 const chars={'0':'0e11131519110e','1':'040c040404040e','2':'0e11010204081f','3':'1e01010e01011e','4':'02060a121f0202','5':'1f10101e01011e','6':'0608101e11110e','7':'1f010204080808','8':'0e11110e11110e','9':'0e11110f01020c',':':'00040400040400'}
 function digits(x,y,str,k,c){for(const a of str){let l=chars[a];for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(parseInt(l.substr(2*j,2),16)&(16>>i))box(x+i*k,y+j*k,k,k,c);x+=(a===':'?4:6)*k}}
 const abc={'-':'00700',C:'74447',P:'65644',U:'55557',G:'74657',R:'65655',A:'25755',M:'57755','%':'51245','0':'75557','1':'26227','2':'71747','3':'71717','4':'55711','5':'74717','6':'74757','7':'71111','8':'75757','9':'75717'}
 function tiny(x,y,str,c){for(let a of str){for(let j=0;j<5;j++)for(let k=0;k<3;k++)if(abc[a][j]&(4>>k))dot(x+k,y+j,c);x+=4}}

 function hills(base,amp,c,d){
  for(let x=0;x<w;x++){
  let y=I(base+amp*(sin(x*.054+d)*.56+cos(x*.135+d)*.27+sin(x*.31+d)*.14+rnd()*.09))
  box(x,y,1,h-y,c)
  }
 }
 function pines(y,ht,c,snow){
  for(let x=-3;x<w;x+=3+I(rnd()*8)){
   let a=I(ht*(.28+.72*rnd()))
   box(x,y-a,1,a,c)
   for(let j=1;j<a;j++){
    let r=I(j*.19*(.54+(j%6)*.1)+.4)
    box(x-r,y-a+j,r*2+1,1,c)
    if(snow&&j%6===4)box(x-r,y-a+j,r+1,1,snow)
   }
  }
 }
 function castle(){
  const y=v?205:61,x=v?29:206,fort=v?52:262,fy=y-(v?64:23)
  grad(0,y,'#303278','#9f5e98','#ff9270','#ffda8f')
  grad(y,h,'#223047','#111124','#0a0a18')
  stars(v?60:28,y*.49)
  let sun=v?24:227,sy=v?102:24
  halo(sun,sy,39,'#ffb040b0');circle(sun,sy,v?12:10,'#fff3ad')
  for(let i=0;i<27;i++){
  let a=(rnd()*(w+60)+t*(i%3+1)*.76)%(w+60)-40,b=I(rnd()*fy)
  for(let j=0;j<5;j++)box(a+rnd()*22,b+rnd()*4,rnd()*16+3,1,j%2?'#ffc48c85':'#ffddd38a')
  }
  hills(fy+4,8,'#a35980',2)
  for(let j=0;j<6;j++){
  let a=fort+[-17,-12,-6,1,8,14][j],b=fy-[8,15,12,24,17,9][j],d=j===3?5:3
  box(a-d,b,2*d,fy-b+4,'#583966')
  box(a-d,b,d-1,fy-b+2,'#905076')
  for(let k=0;k<=d;k++)box(a-k,b-2*(d-k),2*k+1,2,'#412c58')
  box(a,b-d*2-6,1,7,'#382842')
  for(let k=0;k<6;k++)box(a+k,b-d*2-6+sin(t*4+k*.8),1,3-k*.33,'#eb405e')
  for(let k=2;k<fy-b;k+=5)box(a-1,b+k,1,2,'#ffce74')
  }
  hills(fy+1,4,'#5d3a6a',1)
  if(v){hills(y-43,13,'#945076',4);hills(y-30,16,'#523969',2)}
  hills(y-10,7,'#33305b',4);pines(y+2,15,'#202845')
  for(let i=0;i<5;i++){
  let a=(t*6+i*7+(v?43:150))%(w+50)-25,b=fy-9+sin(i*2.5)*5+sin(t+i)
  line(a,b,a-2,b+I(sin(5*t+i)*1.4),'#4b3151');line(a,b,a+2,b+I(sin(5*t+i)*1.4),'#4b3151')
  }
  for(let i=0;i<w;i++){
  const m=I(rnd()*3)
  box(i,y,1,h-y,'#161529')
  box(i,y,1,3+m,'#386552');box(i,y,1,2,'#93af55')
  if(rnd()<.48)box(i,y-rnd()*4,1,4,'#bcca61')
  if(rnd()<.11)dot(i,y-3,'#ffb74b')
  if(i%4===0)box(i,y+6+rnd()*5,3,2,'#42304c')
  }
  if(v){
   for(let j=0;j<8;j++){
    const a=I(rnd()*w)
    for(let k=0;k<14;k++){
     let r=a+I(sin(k*.5+j)*2)
     box(r,y+4+k,1,2,'#407351');if(k%3===0)box(r-1+k%2,y+4+k,3,2,'#80ae5e')
    }
   }
  }
  for(let i=0;i<20;i++){let a=(rnd()*w+t*5)%w,b=y-22+rnd()*22+sin(t*2+i)*2;dot(a,b,'#ffe983')}
  // Travelling knight and a curious moss slime.
  let b=y-20+I(sin(t*3)*.65+.5)
  for(let i=0;i<16;i++)box(x+3-i,b+9+sin(t*5-i*.5)*1.3,1,3-i*.11,i<8?'#fa3a45':'#cc263c')
  sprite(x-1,b,['....kkk.....','...krrrk....','....krk.....','..kkkkkkkk..','.kwlllllllk.','.kwllgggggk.','.kglkkkkkkk.','.kglkkcycyk.','.kggkkkkkkk.','..krrrrrrk..','.kkrrlllgkk.','kllkgllggklk','klgkgbybgkgk','kggkgggggkk.','.kkkbbbybk..','..kggkkggk..','..kllkkllk..','..kggkkggk..','.kgggkkgggk.','.kkkkkkkkkk.'],{k:'#18172e',l:'#a7c5da',w:'#fff9ce',g:'#526484',b:'#6b3c42',r:'#ff454b',y:'#ffd268',c:'#73eaff'})
  line(x+11,b+15,x+19,b+7,'#eaffff');line(x+11,b+16,x+18,b+9,'#78bdd6');line(x+9,b+13,x+14,b+18,'#ffbc5e')
  let a=x+31+I(2*sin(t*2)),z=y-4-I(5*Math.max(0,sin(t*4)))
  circle(a,z,4,'#12253b');circle(a,z,3,'#64de70');dot(a-2,z,'#162534');dot(a,z,'#162534');box(a-1,z-2,2,1,'#eeff90')
  if(v){pines(324,94,'#090e1c');for(let j=0;j<70;j++)dot(rnd()*w,226+rnd()*92,'#76497b')}
 }

 function drive(){
  const y=v?205:62,x=v?12:196
  grad(0,y,'#090d3e','#432090','#ea4387')
  grad(y,h,'#38284b','#080c25','#070819')
  stars(115,y*.7)
  let a=v?42:261,b=v?99:25
  halo(a,b,42,'#ff24769e')
  for(let k=-17;k<=17;k++){
  let r=I(Math.sqrt(289-k*k))
  if(k<0||k%4<2)box(a-r,b+k,2*r+1,1,k<0?'#ffb75e':'#ff618a')
  }
  for(let l=0;l<3;l++){
   const len=480
   for(let i=0;i<48;i++){
    let p=I((i*10+len-((t*[1.3,4,10][l])%len))%len)-16
    let d=I((rnd()*.7+.36)*(v?92:38)*(1-.22*l))
    let c=['#692770','#282055','#101534'][l]
    box(p,y-d,12,d,c);box(p,y-d,1,d,l===1?'#7c62e9':'#543f8d')
    if(i%4===0){box(p+4,y-d-6,1,6,c);dot(p+4,y-d-6,'#ff4d9a')}
    let color=['#ff70ad','#6af6ff','#6958cf','#ffd897'][I(rnd()*4)]
    for(let j=2;j<d-1;j+=3)for(let n=2;n<9;n+=3)if(rnd()<.45)box(p+n,y-d+j,2,1,color)
    if(l===2&&i%3===0&&d>=15){box(p+1,y-d+1,6,12,'#ea378b');for(let j=0;j<3;j++)box(p+2,y-d+3+j*3,3+j%2,1,'#ffcebb')}
   }
  }
  box(0,y-6,w,6,'#111128');box(0,y-6,w,1,'#e65ab4')
  for(let i=0;i<10;i++){
  let p=I((i*48+480-t*37%480)%480)-20
  box(p,y-30,1,26,'#171133');box(p,y-30,10,1,'#161333');box(p+4,y-29,6,1,'#98ffff')
  halo(p+7,y-29,10,'#38daffb5')
  }
  for(let i=0;i<12;i++)box((i*34+408-t*63%408)%408-17,y+7,15,1,'#f5c5fc')
  for(let i=0;i<110;i++){
  let p=(rnd()*(w+24)+(w+24)-(t*63)%(w+24))%(w+24)-12
  box(p,y+1+rnd()*(h-y),rnd()*10+1,1,i%3?'#44bbe244':'#ff39875f')
  }
  if(v){
   box(0,y+21,w,6,'#12122b')
   box(0,y+21,w,1,'#9669cd')
   for(let j=0;j<6;j++)box((j*20+120-63*t%120)%120-4,y+22,4,2,'#ff678e')
   grad(y+27,h,'#391942','#090d27')
   for(let i=0;i<18;i++){
    const a=(i*9+162-12*t%162)%162-9
    const color=['#fa549d','#5885ff','#66f6ff'][i%3]
    for(let j=0;j<20;j++){
     const f=j/20
     g.globalAlpha=.76*(1-f)
     box(a+sin(t*2+j*13+i)*2,y+28+j*2,1+(j*i%6),1,color)
    }
    g.globalAlpha=1
   }
   box(0,290,w,30,'#060a18');box(0,273,w,2,'#06091a')
   for(let i=0;i<7;i++)box((i*16+112-58*t%112)%112-4,273,3,18,'#06091a')
   grad(y+20,h,'#0a0a2100','#09081d')
  }
  const f=y-12+I(sin(t*9)*.52+.5)
  halo(x+14,y,20,'#ff127399');box(x-1,y,52,2,'#121029')
  for(let j=0;j<4;j++)box(x-4-rnd()*14,f+6+j,10+rnd()*9,1,j%2?'#ff4284':'#ffab7e')
  box(x-1,f+3,10,2,'#e03677')
  box(x+1,f+5,50,6,'#aa2262');box(x+3,f+4,42,2,'#ff4a95')
  for(let j=0;j<6;j++){
  box(x+7+j,f+4-j,31-j*2,1,'#fc6aa3')
  if(j<5)box(x+11+j,f+4-j,25-j*2,1,j===4?'#8ffaff':'#1b2157')
  }
  box(x+19,f,2,5,'#4a194e');box(x+1,f+7,50,2,'#ff3973')
  box(x+48,f+6,5,2,'#fffcbe');box(x,f+6,5,2,'#ffb653')
  for(let n=0;n<20;n++)box(x+52+n,f+6,1,2+n*.26,'rgba(133,242,255,'+(.49-n*.024)+')')
  for(let a of [10,42]){
  circle(x+a,y-2,5,'#101027');circle(x+a,y-2,3,'#6660ad');circle(x+a,y-2,2,'#18162d')
  for(let i=0;i<3;i++)line(x+a,y-2,x+a+2*cos(t*8+i*2.094),y-2+2*sin(t*8+i*2.094),'#ccdcff')
  }
 }
 function camp(){
  let y=v?206:61,x=v?39:218,b=y-(v?83:36)
  grad(0,y,'#07142e','#163b61','#82acc0');grad(y,h,'#bcd4ee','#425584','#132440')
  stars(98,y*.74)
  const mx=v?23:180
  halo(mx,b-9,24,'#acdfff99');circle(mx,b-9,8,'#fff8cb')
  hills(y-24,13,'#486886',3);pines(y-6,v?74:32,'#254160','#7290ad');pines(y,31,'#17273f','#607691')
  box(0,y-2,w,5,'#bdd8ed')
  let a=v?39:270,z=y-(v?27:9)
  for(let i=0;i<12;i++){
  const p=(t*.27+i/12)%1
  circle(a+10-8*p+sin(6*p+t)*3,z-29-I(p*29),I(1+p*4),'rgba(220,221,255,'+(.36*(1-p))+')')
  }
  box(a+8,z-29,5,13,'#352338');box(a+7,z-30,7,2,'#fff2e5')
  box(a-18,z-15,36,16,'#72343a')
  for(let j=0;j<24;j++){
  let d=I((24-j)*.97)
  box(a-d,z-8-j,d*2,1,j%3?'#a05038':'#572938')
  box(a-d-1,z-9-j,4,4,'#192239');box(a+d-3,z-9-j,4,4,'#192239')
  box(a-d-1,z-11-j,4,3,'#f3f1ff');box(a+d-3,z-11-j,4,3,'#f3f1ff')
  }
  for(let i=0;i<5;i++)box(a-18,z-2-i*2,36,1,'#482436')
  box(a-3,z-12,6,13,'#351d2a');dot(a+1,z-6,'#ffe9a2')
  for(let i of [-12,10]){
  box(a+i-2,z-10,7,7,'#ffe987');box(a+i+1,z-10,1,7,'#833829')
  box(a+i-2,z-7,7,1,'#833829');halo(a+i,z-6,11,'#ff962fba')
  }
  if(v)grad(z+1,y,'#89a5c4','#d7edff')
  if(v){
   hills(257,10,'#38547e',1);pines(320,75,'#0c1c34','#426087')
  }else{
   box(a-21,z+1,42,6,'#84a5c6')
   box(a-20,z+1,38,1,'#d3e7f8')
  }
  for(let j=0;j<44;j++)box(rnd()*w,y+3+rnd()*(v?41:13),rnd()*5,1,'#b7e8ff88')
  const cx=x-18,cy=y-14+I(.55*sin(t*3)+.5)
  for(let j=0;j<10;j++)box(cx-j,cy+11-j*j*.08+sin(t*4-j*.4)*1.5,2,3,'#d27236')
  sprite(cx,cy,['kk.......kk','krkk...kkrk','krrokkkorrk','koooooooook','kloororoook','koookoookok','koowwwwwook','.kwwpwwwkk.','..krrrrrk..','..krorrok..','..koowwok..','..koowwok..','..klkwklk..','..kkkkkkk..'],{k:'#251d31',o:'#ffab4e',w:'#fff5cf',r:'#ce5232',l:'#ffd275',p:'#542434'})
  const fx=x+7
  halo(fx,y-4,19+I(sin(t*9)*2),'#ff7627da')
  for(let i=0;i<10;i++){
  const p=(i*.618+t*.63)%1
  dot(fx+sin(i+t*3)*5,y-5-p*16,'#ffdd78')
  }
  for(let j=-5;j<=5;j++){
  let d=I(3+(5-Math.abs(j))*(1.6+.73*sin(t*9+j*.75)))
  box(fx+j,y-d,1,d,'#ff6322');box(fx+j,y-d*.61,1,d*.61,'#ffc02a');box(fx+j,y-d*.33,1,d*.33,'#fff6bf')
  }
  line(fx-6,y-1,fx+6,y+1,'#552635');line(fx-6,y+1,fx+6,y-1,'#8c4028')
  for(let i=0;i<125;i++){
  let k=i%4,p=(rnd()*h+t*(6+k*4))%h
  box((rnd()*w+6*sin(t+i)+w)%w,p,i%17?1:2,1,k?'#ebfcff99':'#fcfffc')
  }
 }

 function airship(){
  grad(0,h,'#23407c','#3898bc','#ffe5af','#f69678')
  const sunX=v?54:276,sunY=v?102:18
  halo(sunX,sunY,35,'#fff2a692')
  circle(sunX,sunY,9,'#fff6c7')
  // The layers scroll at different speeds, wrapping only outside the viewport.
  for(let i=0;i<(v?24:19);i++){
   const x=(rnd()*(w+95)+w+95-t*(1+i%4)*1.1%(w+95))%(w+95)-48
   const y=I(rnd()*h),r=3+i%5
   for(let j=0;j<6;j++){
    const a=x+j*r,b=y-rnd()*r
    circle(a,b,r,'#ffd1bd8a')
    circle(a,b-2,r-1,'#fff8d9b3')
   }
   box(x-7,y+r-1,r*7,1,'#fff8dd')
  }
  const islands=v?[[10,102,11],[61,223,17],[7,277,23]]:[[133,41,16],[284,46,24],[168,67,10]]
  for(const [x,y,r] of islands){
   for(let j=-r;j<r;j++){
    const depth=I((r-Math.abs(j))*.81+rnd()*5)
    box(x+j,y,1,depth,'#51416a')
    box(x+j,y,1,depth*.6,j%3?'#805671':'#ac7472')
    box(x+j,y-2,1,3+rnd()*3,'#32806c')
    box(x+j,y-3,1,2,'#ace47d')
   }
   for(let i=0;i<4;i++){
    const a=x-r+4+i*3
    box(a,y-10,1,7,'#563d51')
    circle(a,y-8-rnd()*2,3,'#1e615b')
    circle(a-1,y-10,2,'#75b965')
   }
   box(x+4,y-11,7,8,'#fff0ac')
   box(x+6,y-8,2,5,'#5e4757')
   for(let j=0;j<5;j++)box(x+2+j,y-11-j,11-j*2,1,'#ba4748')
   const fall=x-3
   for(let j=0;j<43;j++){
    box(fall,y-1+j,4,1,'#70dbebaf')
    if(j%10===I(t*17)%10)box(fall+1,y-1+j,2,1,'#fffde9')
    if(j%7===I(t*13)%7)dot(fall+3,y-1+j,'#f6ffff')
   }
   if(v){
    for(let j=-3;j<4;j++){
     const a=fall+2+j*4,b=y+42+I(1.2*sin(t+j))
     circle(a,b,5,'#ffdbbe')
     circle(a,b-2,4,'#fff3dc')
    }
   }
  }
  const x=v?39:212,y=(v?157:29)+I(2.5*sin(t*1.37))
  const dark='#422642'
  for(const side of [-1,1]){
   line(x+side*19,y+6,x+side*10,y+22,dark)
   line(x+side*6,y+9,x+side*7,y+22,dark)
  }
  for(let j=-12;j<=12;j++){
   const r=I(25*Math.sqrt(1-j*j/152))
   box(x-r-1,y+j,2*r+3,1,dark)
   for(let i=-r;i<=r;i++){
    const stripe=I(4.5+i/(r+7)*5)
    const palette=stripe%2?['#ff9b65','#f05040','#a82944']:['#fffbd9','#ffdd91','#d38057']
    dot(x+i,y+j,palette[j<-5?0:j<5?1:2])
   }
  }
  box(x-8,y-12,17,1,dark)
  box(x-10,y+13,21,2,dark)
  box(x-25,y,51,1,'#ffc567')
  for(let i=-20;i<=20;i+=5)dot(x+i,y,'#692737')
  box(x-12,y+19,25,6,dark)
  box(x-10,y+24,20,3,dark)
  box(x-11,y+21,22,2,'#b05637')
  box(x-12,y+19,25,1,'#ffe080')
  for(let i=-8;i<=8;i+=4)box(x+i,y+21,2,2,'#9afcff')
  box(x-7,y+15,13,4,'#6b383a')
  for(let i=-6;i<=3;i+=4)box(x+i,y+16,3,2,'#ffe88c')
  for(let i=0;i<10;i++)box(x-24-i,y-2+sin(t*5+i*.68),1,4-i*.23,'#fb3d43')
  box(x-17,y+21,6,2,dark)
  const spin=sin(t*9)
  line(x-18,y+22+spin*6,x-16,y+22-spin*6,'#4b3049')
  dot(x-17,y+22,'#ffe26d')
  for(let i=0;i<6;i++){
   const f=(t*.66+i/6)%1
   circle(x-20-f*16,y+22-f*6+sin(t*3+i),1+I(f*2),'#ffefdc88')
  }
 }

 function lagoon(){
  grad(0,h,'#31bdbd','#116090','#112d63','#100f32')
  for(let i=0;i<8;i++){
   const x=(i+.2)*w/7+8*sin(i+t*.42)
   for(let j=0;j<(v?190:56);j++){
    box(x-j*.4,j,4+j*.13,1,'#91ffff0d')
    box(x-j*.4+2,j,1+j*.06,1,'#b9ffff0c')
   }
  }
  for(let i=0;i<74;i++)box(rnd()*w+2*sin(t*1.3+i),rnd()*9,2+rnd()*7,1,'#c3ffff47')
  const floor=v?257:68
  hills(floor-(v?40:14),15,'#123b67',2)
  hills(floor-5,9,'#14234c',4)
  for(let j=0;j<17;j++){
   const a=(j*.618*w+3*t) % (w+14)-7,b=(v?114:13)+8*sin(j*1.75+t*.86)+j%4*3
   box(a,b,5,2,'#195183')
   box(a-1,b-1,1,4,'#195183')
  }
  for(let i=0;i<22;i++){
   const x=rnd()*w,y=floor+I(rnd()*9)
   const c=i%3?'#1d827f':'#ad4178'
   for(let j=0;j<14;j++){
    const a=x+sin(j*.34+i+t*1.75)*j*.21
    box(a,y-j,2,1,c)
    if(j%4===1)box(a-(j%8===1?2:0),y-j,4,1,c)
   }
  }
  for(let x=0;x<w;x++){
   const y=floor+I(2*sin(.16*x)+rnd()*3)
   box(x,y,1,h-y,'#091631')
   box(x,y,1,2+rnd()*3,'#3d4470')
   dot(x,y,'#b285a7')
  }
  if(v){
   hills(283,9,'#142847',1)
   hills(301,16,'#1c3251',2)
   const a=49,b=291
   for(let i=0;i<21;i++)box(a-10+rnd()*22,b+6+rnd()*3,2,1,'#ffce55')
   box(a-8,b-6,17,13,'#090c27')
   box(a-7,b-5,15,11,'#a74331')
   box(a-7,b-4,15,2,'#f59238')
   box(a-7,b,15,1,'#401830')
   for(let k of [-6,5])box(a+k,b-5,2,11,'#ffd061')
   box(a-1,b-1,3,3,'#ffda6a')
   dot(a,b,'#302038')
   for(let i=0;i<4;i++){
    const f=(t*.42+i*.25)%1
    const u=a+sin(t+i*2)*7,z=b-7-f*15
    box(u-1,z,3,1,'#ffff9c');box(u,z-1,1,3,'#fff4b3')
   }
  }
  for(let i=0;i<105;i++)dot(rnd()*w,rnd()*h,'#b4fffd66')
  // Brass diving bell, glass dome and a cone of light below the nose.
  const x=v?32:202,y=(v?164:37)+I(sin(t*1.72)*2.6)
  for(let j=0;j<(v?37:88);j++){
   const spread=I(1+j*.19)
   box(x+16+j,y+3+j*.21-spread,1,spread*2+1,'rgba(255,245,163,'+(.42*(1-j/(v?37:88)))+')')
  }
  const dark='#0d1935'
  box(x-4,y-16,4,10,dark);box(x-4,y-17,10,4,dark)
  box(x-3,y-16,8,2,'#fb992c');box(x+4,y-17,2,4,'#ffdf62')
  box(x-21,y-1,11,3,'#ab5730')
  const a=I(sin(t*10)*5)
  line(x-22,y+a,x-20,y-a,'#ffcf53')
  for(let j=-10;j<=10;j++){
   const r=I(17*Math.sqrt(1-j*j/116))
   box(x-r-1,y+j,2*r+3,1,dark)
   box(x-r,y+j,2*r+1,1,j<-6?'#fff097':j<1?'#ffc138':j<7?'#ec7728':'#9b3842')
  }
  for(let j=-12;j<=0;j+=5)box(x+j,y+4,2,1,'#8e3b32')
  for(const [dx,r] of [[-8,4],[7,8]]){
   circle(x+dx,y-1,r,dark);circle(x+dx,y-1,r-1,'#c36f2c')
   circle(x+dx,y-1,r-2,'#123859');circle(x+dx+1,y-2,r-3,'#27b9cd')
   box(x+dx-1,y-r+2,2,1,'#eeffff')
  }
  box(x+16,y+2,2,4,'#fff8c1');halo(x+17,y+4,9,'#ffefa390')
  for(let i=0;i<10;i++){
   const f=(i*.327+t*.39)%1
   const px=x-22-f*14+sin(i+f*8)*2,py=y-f*(v?74:35)
   circle(px,py,i%2+1,'#8ae1eb')
   circle(px,py,i%2,'#25588a')
   dot(px,py-1,'#ceffff')
  }
  for(let i=0;i<(v?7:12);i++){
   const px=w+8-(t*10+i*11+I(i/4)*(v?0:74))%(w+28)
   const py=(v?208:52)+4*sin(t*2+i)+i%2*3
   const color=i%2?'#ff8365':'#f6cc5a'
   box(px,py,7,3,color);box(px+2,py-1,3,5,color)
   box(px+3,py,1,3,'#fff6c6');dot(px+1,py+1,dark)
   box(px+7,py+(sin(t*7+i)>0?-1:0),2,4,color)
  }
 }
 function potion(){
  const y=v?205:64,x=v?42:230
  grad(0,y,'#181033','#483077','#24747b','#092d41')
  grad(y,h,'#233654','#0d0c23')
  stars(48,y-22)
  const mx=v?51:266,my=v?104:17
  halo(mx,my,27,'#ab87ff91')
  circle(mx,my,10,'#fff0ae');circle(mx+4,my-3,9,'#493473')
  hills(y-24,12,'#26466a',1)
  pines(y,36,'#183650')
  for(let j=0;j<(v?8:27);j++){
   const a=I(rnd()*w)
   if(Math.abs(a-x)<(v?27:46))continue
   const r=2+I(rnd()*4)
   const top=v?y-62:0
   box(a,top,r,y-top,'#191834');box(a,top,1,y-top,'#413257')
   for(let i=0;i<7;i++){
    line(a,y-7-i*11,a+(i%2?-9:11),y-18-i*11,'#191834')
    circle(a-9+rnd()*19,y-51-rnd()*13,6+I(rnd()*6),'#152639')
   }
  }
  const ground='#10132b'
  for(let i=0;i<w;i++){
   const a=y+I(sin(i*.17)+2*rnd())
   box(i,a,1,h-a,ground)
   box(i,a,1,2+rnd()*4,'#225057');dot(i,a,'#54b686')
  }
  function mushroom(a,b,r){
   box(a-1,b-r,3,r+1,'#e6adab')
   for(let j=0;j<r*.8;j++){
    const d=I(Math.sqrt(r*r-j*j*1.44))
    box(a-d,b-r-j,2*d+1,1,j<1?'#ffabb4':'#c23988')
   }
   box(a-2,b-r-2,2,1,'#fff1d8');dot(a+2,b-r-1,'#ffc997')
  }
  for(let i=0;i<12;i++){
   const a=I(rnd()*w)
   if(a<x-36||a>x+16)mushroom(a,y+1,4+I(rnd()*5))
  }
  if(v){
   hills(247,12,'#272047',1)
   pines(302,61,'#10162f')
   hills(280,15,'#112138',3)
   for(let j=0;j<45;j++){
    const d=j*.22,a=36+sin(j*.11)*11
    box(a-d,275+j,d*2+1,1,j%4?'#403263':'#564775')
   }
   for(let j=0;j<9;j++){
    const a=j%2?55+rnd()*21:rnd()*19,b=287+rnd()*31
    box(a-5,b,11,2,'#162e3f')
    mushroom(a,b,5+I(rnd()*8))
   }
  }
  for(let i=0;i<24;i++){
   const a=rnd()*w+sin(t+i)*3,b=rnd()*y+cos(t*.8+i)*3
   if(sin(i*21+t*1.8)>.1){halo(a,b,4,'#a6ff5666');dot(a,b,'#faff85')}
  }
  // Robe, brim and the stirring hand are drawn behind the kettle.
  const dark='#100f26',p=x-20
  const bob=I(.6+.65*sin(t*2.7))
  sprite(p-9,y-24+bob,[
   '.........kkkkk.....','........kpppkk.....','.......kplpk.......','......kplppk.......',
   '.....kplppppk......','....kplppppppk.....','...kggggggggggk....','.kkppppppppppppkk..',
   'kllllllllllllllllkk','.kkkkkkkkkkkkkkkkk.','...kbbffffffffffk..','...kbbffkffffkffk..',
   '...kbbffkffffkffk..','...kbbfrfffffrrfk..','..kbbbkffffffffk...','..kbbppkgggggkk....',
   '..kbppplkffkppk....','...kppplpkkpppk....','...kpplpppppppk....','..kpplpppggppppk...',
   '..kplppppppppppk...','.kplppppppppppppk..','.kkkkkkkkkkkkkkkk..'
  ],{k:dark,l:'#b497ff',p:'#663ba6',g:'#ffc954',b:'#ae504a',f:'#ffce97',r:'#fb7c73'})
  box(p-6,y-2,4,3,dark);box(p+2,y-2,4,3,dark)
  const hand=p+12+I(2*sin(t*3.1)),level=y-16+I(cos(t*3.1))
  line(p+5,y-8,hand,level,'#9c69cc')
  line(hand-3,level-5,x+I(3*sin(t*3.1)),y-11,'#ffbc68')
  box(hand-1,level-1,3,3,'#ffcc90')
  halo(x,y-10,20,'#33ffac72')
  for(let j=-7;j<=7;j++){
   const height=I((1-Math.abs(j)/9)*(6+2*sin(t*12+j)))
   box(x+j,y-height,1,height,'#ff7438')
   box(x+j,y-height*.5,1,height*.5,'#ffe97e')
  }
  for(let j=0;j<9;j++){
   const r=I(9-j*j*.08)
   box(x-r,y-11+j,r*2,1,dark)
   box(x-r+2,y-11+j,2,1,'#495578')
  }
  box(x-10,y-12,20,2,'#3f8392');box(x-8,y-13,16,2,'#4efcb8')
  for(let i=0;i<9;i++){
   const f=(i*.618+t*(.42+i*.02))%1
   const a=x+5*sin(i*13+f*4)+f*3,b=y-13-f*28
   const r=1+I(1.6*sin(f*Math.PI))
   circle(a,b,r,'#38dcad');circle(a,b,r-1,'#23877f');dot(a,b-r,'#e0ffdb')
  }
 }
 function frogPond(){
  const x=v?20:190,y=v?181:46,shore=v?149:32
  grad(0,shore,'#246996','#71d9c8','#ffe198')
  const sun=v?52:265
  halo(sun,shore-24,24,'#ffe8739e')
  circle(sun,shore-(v?35:18),9,'#fff5ad')
  for(let i=0;i<12;i++){
   const a=(i*29+t*.8)%(w+38)-30,b=rnd()*(shore-12)
   box(a,b,19,2,'#fff9c6ac');box(a+4,b-2,8,2,'#fff9c6ac')
  }
  hills(shore-9,9,'#468c8a',1)
  hills(shore-5,5,'#28716a',4)
  pines(shore,10,'#175457')
  grad(shore,h,'#67cbbc','#288e99','#17547b','#12294e')
  for(let i=0;i<145;i++){
   const b=rnd()*(h-shore),a=rnd()*w
   box(a+sin(t*1.5+i)*2,shore+b,1+rnd()*7,1,Math.abs(a-sun)<12?'#ffe898a1':'#aaf6cb65')
  }
  // A short leap, splash and tug on the float share a single cycle.
  const f=(t+.5)%4.6
  const bx=x+36,by=y+10+sin(3*t)*.7+2*Math.max(0,1-Math.abs(f-1.6)*5)
  if(f<1.55){
   const a=bx+18-f*11,b=by-13*sin(f*Math.PI/1.55)
   sprite(a-4,b-2,['..oo....','.ywwyo.o','kyyooyoo','.oooyo.o','..r.....'],{k:'#301730',o:'#ff7c39',y:'#ffc943',w:'#fff2d8',r:'#e14a37'})
  }
  if(f>1.48&&f<2.55){
   const u=f-1.48
   for(const side of [-1,1]){
    box(bx+side*u*12-2,by+1,5,1,'#edffef')
    if(u<.64)for(let j=0;j<4;j++)dot(bx+side*u*(8+j*3),by-(3+j)*sin(u*4.9),'#fffadd')
   }
  }
  for(let i=0;i<(v?19:9);i++){
   const a=I(rnd()*w),b=I(y+17+rnd()*(h-y-17)+sin(t+i))
   box(a-5,b,11,2,'#12545a');box(a-4,b-1,9,2,'#61b856');box(a-2,b-1,5,1,'#bde566')
   if(i%3===0)sprite(a-2,b-4,['p.p.p','ppwpp','.rrr.'],{p:'#ff9eae',r:'#ed5b84',w:'#fff2a6'})
  }
  const start=v?0:x-66
  for(let a=start;a<x+11;a+=16){
   box(a,y+3,4,12,'#392741');box(a+1,y+4,1,7,'#99554e')
   box(a-1,y+11,6,1,'#92ece9')
  }
  box(start,y,x+11-start,5,'#522e3e')
  for(let a=start;a<x+10;a+=6){
   box(a,y,5,3,'#c9794f');box(a,y,5,1,'#ffc677')
  }
  if(!v){
   for(let i=0;i<139;i++){
    const b=y-4+I(2*sin(i*.11)+Math.max(0,i-125)*1.03)
    box(i,b,1,h-b,'#153950')
    box(i,b,1,5+rnd()*4,'#38554c')
    box(i,b,1,2,'#99b951')
    if(rnd()>.65)box(i,b-2,1,3,'#8ebd44')
   }
  }
  // Cherry branches frame the inlet. Petals drift down to the water.
  for(let i=0;i<17;i++){
   const a=v?rnd()*14:94+rnd()*47,b=v?107+rnd()*18:rnd()*9-3
   circle(a,b,5,'#a64a77');circle(a,b-2,4,'#ec7792')
   box(a-3,b-5,4,2,'#ffbbba')
  }
  for(let i=0;i<12;i++){
   const u=(t*.15+i*.618)%1
   const a=(v?1:102)+i*2+u*25+sin(u*10+i)*4
   dot(a,(v?112:2)+u*(v?61:38),'#ffbabe')
  }
  const dark='#142c35'
  sprite(x-8,y-15,[
   '..kkk.....kkk..','.klllk...klllk.','.klwkggggklwk..','.kgwkggggkgwk..',
   'kgggggggggggggk','kgppgggggggppgk','.kgggkkkkggggk.','..kbbbbbbbbbk..',
   '...krrrrrrrk...','..kgkkwwwkkgk..','.kglgkwwwkgggk.','.kggkwwwwwkgsk.',
   '..kskbbbbbksk..','.kgggkkkkkgggk.','.kkkk.....kkkk.'
  ],{k:dark,l:'#d3f174',g:'#7eca51',w:'#fff5d2',p:'#ff9a83',s:'#398453',r:'#f05240',b:'#c3d98b'})
  const tip=y-19+sin(t*1.5)+2*Math.max(0,1-Math.abs(f-1.6)*4)
  for(let j=0;j<30;j++){
   const u=j/29
   box(x+5+j,y-5+(tip-y+5)*u-4*sin(Math.PI*u),1,2,j%7===0?dark:'#98503b')
  }
  line(x+34,tip+1,bx,by,'#e2f9cead')
  box(bx-1,by,3,2,'#fffbc7');box(bx-1,by-2,3,2,'#ef3e37')
  for(let i=0;i<17;i++){
   const a=i%2?rnd()*w*.17:w-rnd()*w*.13
   const length=4+rnd()*13
   line(a,h,a+sin(t+i)*3,h-length,'#174b4b')
   box(a+sin(t+i)*3,h-length-3,2,4,'#854637')
  }
 }
 function mineRide(){
  const y=v?186:59,x=v?34:201
  grad(0,h,'#080d23','#482561','#152144','#080c1c')
  const wrap=(a,speed,period)=>(a+period-t*speed%period)%period
  for(let i=0;i<64;i++){
   const a=wrap(i*7,3,448)-15,b=I(rnd()*(v?106:28))
   box(a,0,8,b,'#181733')
   for(let j=0;j<9;j++)box(a+j,b,1,13-Math.abs(4-j)*3,'#181733')
   box(a,h-b,8,b,'#10132a')
  }
  // Faceted crystals and timber supports scroll behind the cart.
  function crystal(a,b,d,lean,c){
   for(let j=0;j<d;j++){
    const r=I(Math.min(d*.19,(d-j)*.52)),u=a+I(lean*j/d)
    box(u-r,b-j,2*r+1,1,c[0])
    box(u-r,b-j,r,1,c[1])
    if(j>2)dot(u-r,b-j,c[2])
   }
  }
  if(v){
   for(let a=0;a<w;a++){
    const u=I(4*sin((a+t*11)*.13))
    box(a,261+u,1,22,'#19142e')
    box(a,261+u,1,2,'#443262')
    box(a,99+u,1,37-u,'#19142e')
    box(a,135,1,4,'#683952')
   }
  }
  for(let i=0;i<11;i++){
   const a=wrap(i*39,11,429)-33,b=y+I(rnd()*10)-4
   const c=i%2?['#246baf','#20ccd1','#b8fff2']:['#6c42ac','#cb62ec','#ffcaff']
   halo(a,b-13,24,c[1]+'75')
   crystal(a,b,18+I(rnd()*16),-4,c)
   crystal(a+4,b,20,7,c)
   crystal(a-4,b,14,-8,c)
   if(v){
    crystal(a,264,46,8,c);crystal(a-6,262,34,-7,c)
   }
  }
  for(let i=0;i<8;i++){
   const a=wrap(i*53,21,424)-25
   box(a,y-56,5,79,'#26182e');box(a+1,y-56,1,57,'#683747')
   for(let k=0;k<3;k++)line(a+2,y-30+k,a+20,y-50+k,'#352039')
   box(a,y-50,54,5,'#342037');box(a,y-49,54,1,'#925349')
   line(a+26,y-45,a+26,y-39,'#281728')
   box(a+23,y-39,7,9,'#362339');box(a+24,y-38,5,6,'#ff932e')
   box(a+25,y-37,3,4,'#fff9b1');halo(a+26,y-35,14,'#ff9e389f')
  }
  for(let i=0;i<36;i++){
   const a=wrap(i*11,38,396)-16
   box(a,y+2,6,4,'#81433d')
   if(i%3===0){
    box(a,y+4,5,h-y,'#160f22')
    for(let j=0;j<3;j++)line(a+j,y+26,a+23+j,y+5,'#24152c')
   }
  }
  box(0,y,w,3,'#22182b');box(0,y,w,1,'#e5adb3')
  const z=y-5+I(sin(t*9)*.6+.5)
  const dark='#15112a'
  sprite(x-7,z-23,[
   '....kkkkkk....','..kklyyyyokk..','.klyyyyyyoook.','.kyyyyyykkwwk.','klllllllllllkk',
   '.kbbbfffffffk.','.kbbffkfffkfk.','.kbbffkfffkfk.','.kbbpffffffpk.','..kbbbbffbbk..',
   '...kbbbbbbk...','..krrryyrrrk..','.kffkrrrrkffk.','.kkkkkkkkkkkk.'
  ],{k:dark,y:'#ffae32',o:'#f06634',l:'#ffed81',w:'#ffffff',f:'#ffcc9d',b:'#803a3d',p:'#f7886c',r:'#c4404d'})
  for(let j=0;j<35;j++)box(x+6+j,z-20-j*.19,1,1+j*.38,'rgba(255,231,134,'+(.55-j*.015)+')')
  for(let j=0;j<12;j++){
   const r=14-I(j*.34)
   box(x-r,z-11+j,r*2,1,dark)
   box(x-r+2,z-11+j,r*2-4,1,j%4===1?'#997589':'#523b58')
  }
  box(x-15,z-12,30,2,'#d7b5a1')
  for(const sign of [-1,1]){
   const a=x+8*sign
   circle(a,y-4,4,dark);circle(a,y-4,3,'#947d95');circle(a,y-4,2,'#39273b')
   line(a,y-4,a+2*cos(t*9),y-4+2*sin(t*9),'#fff1a1')
  }
  for(let j=0;j<6;j++){
   const f=(t*1.7+j*.17)%1
   dot(x-10-f*13,y-1-sin(f*Math.PI)*(2+j%4),'#ffc655')
  }
  if(v){
   hills(263,9,'#101028',2)
   for(let i=0;i<6;i++)crystal(wrap(i*21,30,126)-23,320,22+i*5,6-i*2,['#332062','#643799','#9475d7'])
  }
 }
 function starPatrol(){
  grad(0,h,'#080d29','#241446','#632361','#170f38')
  const px=v?18:263,py=v?131:24
  halo(px,py,44,'#f4779980')
  for(let j=-22;j<=22;j++){
   const d=I(Math.sqrt(484-j*j))
   box(px-d,py+j,2*d+1,1,j<-12?'#fdb163':j<-6?'#f77674':j<5?'#cf456d':'#853066')
   if(j%6===0)box(px-d,py+j,2*d,1,'#92346470')
  }
  for(let i=0;i<20;i++){
   const a=rnd()*w,b=rnd()*h
   halo(a,b,18,'#a660ef24')
  }
  // In portrait the ship climbs, keeping the enemy formation below the HUD.
  g.save()
  if(v){g.translate(0,h);g.rotate(-Math.PI/2)}
  for(let j=0;j<170;j++){
   const a=(rnd()*320+320-t*(9+j%5*8)%320)%320,b=rnd()*77
   box(a,b,j%5===0?3:1,1,j%3?'#ffe9f4a8':'#71e6ff')
  }
  const x=v?96:157,phase=(t+.65)%3.8
  const u=Math.min(1,phase/2.5),tx=x+127-50*u
  const ty=37+I(14*sin(t*1.62))
  const sy=phase<2.5?ty:37+I(14*sin(t*1.62)*(1-.53*sin((phase-2.5)*Math.PI/1.3)))
  const pal={k:'#100e26',w:'#fff8ec',r:'#fe456a',d:'#7e2d5a',b:'#6a74bd',c:'#71ffff',p:'#d584ff'}
  const drone=['..p.......p..','...p.....p...','..kkkkkkkkk..','.kppprrrpppk.','kpkkkrrrkkkpk','kkbcckkkccbkk','...kpwwwpk...','..pk.....kp..','.pk.......kp.']
  for(let j=0;j<2;j++){
   const a=(j?18:58)+4*sin(t*2.3+j)
   sprite(x+123+16*cos(t*1.7+j),a-4,drone,pal)
  }
  if(phase<2.5){
   sprite(tx-6,ty-4,drone,pal)
   if(phase%.625<.08&&phase>.1)halo(tx,ty,9,'#ffbe6990')
   const f=(phase%.625)/.625
   const a=x+14+f*(tx-x-20)
   box(a,ty-1,6,2,'#38f8ff');box(a+2,ty-1,4,1,'#ffffff')
   halo(a+5,ty,6,'#35caff91')
  }else{
   const burst=phase-2.5
   const hit=37+I(14*sin((t-burst)*1.62))
   if(burst<.72){
    for(let j=0;j<13;j++){
     const a=tx+cos(j*2.4)*burst*(17+j),b=hit+sin(j*2.4)*burst*(17+j)
     circle(a,b,I(3.5-burst*4),j%2?'#ff8b43':'#fff5a6')
    }
    if(burst<.25)circle(tx,hit,I(6-burst*20),'#ffca66')
   }else{
    const spawn=(burst-.72)/.58
    const approach=37+14*sin((t+.58-(burst-.72))*1.62)
    sprite(x+127+(1-spawn)*48-6,approach-4,drone,pal)
   }
  }
  for(let j=-3;j<=3;j++){
   const len=I((5-Math.abs(j))*(2.2+.85*sin(t*18+j)))
   box(x-10-len,sy+j,len,1,'#f7316b')
   box(x-10-len*.62,sy+j,len*.62+1,1,'#ffcc46')
  }
  sprite(x-11,sy-8,[
   '.kk......................','.krkk....................','.kwrrkk..................',
   '..kbwwrkk................','..kbbwwwrkk..............','kkkbbbwwwwwkkkkk.........',
   'krwwwwwwwkkccccckkk......','kbbwwwwwkccccccbbwwkkkk..','krrrwwwwwwwwwwwwwwwwrrrkk',
   'kbbwwwwwkbbbbbbbbwwkkkk..','krwwwwwwwkkkkkkkkkk......','kkkbbbwwwwwkkkkk.........',
   '..kbbwwwrkk..............','..kbwwrkk................','.kwrrkk..................',
   '.krkk....................','.kk......................'
  ],pal)
  g.restore()
 }
 function bambooRun(){
  const y=v?204:63,x=v?34:202,mx=v?51:250,my=v?115:20
  grad(0,y,'#090f31','#245678','#74cdb2')
  stars(v?54:35,my)
  halo(mx,my,32,'#94ffeea6');circle(mx,my,11,'#fff3cb')
  hills(y-17,9,'#21465a',1)
  // Offset the distant stalks more slowly than the planks and hurdles.
  for(let j=0;j<2;j++){
   const speed=j?13:4,period=396
   for(let i=0;i<24;i++){
    const a=I((i*16.5+rnd()*9+period-t*speed%period)%period)-15
    const base=y+1+rnd()*2
    const c=j?'#0a313b':'#205861',d=j?4:2
    for(let k=0;k<16;k++){
     const z=base-k*15
     if(z<0)break
     box(a,z-14,d,15,c);box(a,z-14,1,14,j?'#20605a':'#367d75')
     box(a-1,z-1,d+2,1,c)
     if((k+i)%3===0){
      const side=i%2?1:-1
      line(a,z,a+side*10,z-6,c)
      for(let n=0;n<3;n++)line(a+side*(4+n*2),z-3-n,a+side*(8+n*2),z-n*4,c)
     }
    }
   }
  }
  const speed=38,period=152,phase=t*speed%period
  for(let j=-2;j<3;j++){
   const a=x+107+period*j-phase
   box(a-17,y-37,4,37,'#842846');box(a+14,y-37,4,37,'#842846')
   box(a-23,y-38,47,4,'#d34542');box(a-24,y-40,49,2,'#17162f')
   box(a-19,y-31,39,2,'#f46a4e')
   for(const dx of [-20,20]){
    box(a+dx,y-35,1,6,'#211428')
    circle(a+dx,y-26,3,'#fa482c');box(a+dx-1,y-28,3,5,'#ffb645')
    halo(a+dx,y-26,10,'#ff743489')
   }
  }
  box(0,y,w,h-y,'#0a1325')
  for(let j=0;j<42;j++){
   const a=I((j*8+336-t*speed%336)%336)-8
   box(a,y,7,5,'#552d42');box(a,y,7,1,'#f9985c');box(a,y+2,7,1,'#92504c')
   if(j%3===0){box(a,y+5,4,31,'#39233a');line(a,y+18,a+15,y+5,'#653646')}
  }
  if(v){
   grad(y+23,h,'#101f36','#244e60','#080f23')
   for(let j=-2;j<3;j++)box(x+107+period*j-phase-4,y+5,8,26,'#201634')
   for(let i=0;i<120;i++)box(rnd()*w+sin(t+i)*2,y+30+rnd()*69,2+rnd()*6,1,'#5cb5a345')
   pines(h,40,'#081428')
  }
  const dark='#100f25',beat=t*10
  for(let i=-2;i<3;i++){
   const a=x+55+period*i-phase
   box(a-4,y-7,9,7,dark);box(a-3,y-6,7,5,'#a16439')
   line(a-3,y-6,a+3,y-2,'#ffc269');line(a-3,y-2,a+3,y-6,'#ffc269')
  }
  const lift=Math.max(0,1-((phase-55)/21)**2)
  const b=y-17-I(17*lift)-I(.7*sin(beat*2)+.5)
  for(let i=0;i<18;i++)box(x-4-i,b+7+sin(i*.42-t*7)*1.55+i*lift*.21,1,i<12?3:2,'#fa354d')
  for(const side of [-1,1]){
   const foot=x+side*(lift?5:6*sin(beat)),fy=lift?b+15:y-1-Math.max(0,3*side*cos(beat))
   for(let k=0;k<3;k++)line(x-1+k,b+11,foot+k-1,fy,dark)
   box(foot,fy,4,1,'#8193b5')
  }
  sprite(x-6,b,['...kkkkkkkk..','..kbbbbbkkkk.','.kbbkkkkkkkkk','.krrrrrrrrrrk','.kkkkfffffffk','.kkkkffkffkfk','..kkkkkkkkkk.','..krrrrrrrrk.','..kkbbkkkkk..','.kbkkkbkkkbkk','kffkkkbbkkkff','...kyyyyyk...','...kkkkkkk...'],{k:dark,b:'#464165',f:'#ffd59e',r:'#fa3649',y:'#ff9255'})
  for(let i=0;i<33;i++){
   const a=(rnd()*w+w-t*17%w)%w,z=(rnd()*h+t*7)%h
   box(a,z,2,1,i%2?'#f58b58':'#99e9a4')
  }
 }
 function rabbitBakery(){
  const y=v?205:57,x=v?23:203,oven=x+(v?33:56)
  const dark='#402033'
  grad(0,h,'#411c39','#ad4946','#5a273c')
  for(let j=0;j<h;j+=9)for(let i=-1;i<w/18;i++){
   const a=i*18+(j%2)*9
   box(a,j,17,8,rnd()>.5?'#8f3b424d':'#ff99551c')
   box(a,j,17,1,'#ffd99b1f')
  }
  function loaf(a,b){
   circle(a,b,4,'#9e462b');box(a-6,b-2,13,5,'#d97731')
   box(a-5,b-3,11,4,'#ffb850')
   for(let i=-3;i<=3;i+=3)line(a+i,b-3,a+i-1,b-1,'#fff2ad')
  }
  function shelf(a,b,n){
   box(a-2,b,n*16+4,5,dark);box(a-2,b,n*16+4,2,'#e5924c')
   for(let i=0;i<n;i++)loaf(a+8+i*16,b-3)
  }
  const wx=v?9:145,wy=v?95:7
  box(wx-3,wy-3,36,40,dark)
  gradWindow()
  function gradWindow(){
   for(let i=0;i<34;i++)box(wx,wy+i,30,1,i<23?'#644683':'#392e63')
   circle(wx+22,wy+8,5,'#ffe3a8')
   for(let i=0;i<23;i++){
    const a=wx+1+rnd()*26,b=wy+(rnd()*32+t*8)%32
    dot(a,b,'#ffe8da')
   }
   box(wx+14,wy,2,35,dark);box(wx,wy+15,30,2,dark)
   box(wx-4,wy+34,38,3,'#db835a')
   for(let j=0;j<6;j++)box(wx+5*j,wy,5,j%2?6:7,j%2?'#ffb889':'#e95960')
  }
  if(v){shelf(7,153,4);shelf(9,260,4);shelf(7,295,4)}
  else{shelf(284,32,2);shelf(284,52,2)}
  const lamp=v?57:226,ly=v?119:12
  box(lamp,0,1,ly,dark);circle(lamp,ly,5,'#fffba3')
  for(let j=0;j<7;j++)box(lamp-j,ly-7+j,2*j+1,1,'#e05e38')
  halo(lamp,ly+4,21,'#ffb34caf')
  // Arched oven with a rising fire behind a loaf.
  circle(oven,y-16,17,dark);box(oven-17,y-16,35,17,dark)
  circle(oven,y-16,15,'#d06944');box(oven-15,y-16,31,16,'#ba5034')
  for(let i=0;i<9;i++){
   const a=i*Math.PI/8
   line(oven+cos(a)*12,y-16-sin(a)*12,oven+cos(a)*16,y-16-sin(a)*16,'#81333a')
  }
  circle(oven,y-15,11,'#42172b');box(oven-11,y-15,23,13,'#42172b')
  for(let j=-9;j<=9;j++){
   const d=I(8+sin(j*.6+t*6)*3+cos(j*.93-t*8)*2)
   box(oven+j,y-5-d,1,d,'#ff5e1e');box(oven+j,y-5-d*.63,1,d*.64,'#ffdb44')
  }
  halo(oven,y-13,20,'#ff792a8c')
  loaf(oven,y-7)
  box(oven-14,y-4,29,2,'#ffc282')
  box(0,y,w,6,'#743140');box(0,y,w,2,'#ffd393')
  box(0,y+5,w,6,'#c64d4c')
  for(let i=0;i<w;i+=12)box(i,y+5,6,6,'#ffdc9a')
  const roll=sin(t*4.6),b=y-28+I(roll+.5)
  sprite(x-9,b,[
   '...kkk.....kkk....','..kwwwk...kwwwk...','..kwpwk...kwpwk...','..kwpwk...kwpwk...',
   '..kwpwk...kwpwk...','..kwpwkkkkkwpwk...','..kwwwwwwwwwwwk...','.kwwwwwwwwwwwwwk..',
   'kwwwwwwwwwwwwwwwk.','kwwwkkwwwwwkkwwwk.','kwwwkkwwpwwkkwwwk.','kwppwwwwkwwwwwppk.',
   '.kwwwwwwwwwwwwwk..','..kkwwwwwwwwwkk...','...krrrryrrrrk....','..kwrwwrrrwwrwk...',
   '..kwwrwwwwwrwwk...','..kwwrrrrrrrwwk...','..kwwryrrryrwwk...','..kkkrrrrrrrkkk...',
   '....krrrrrrrk.....','....kkkkkkkkk.....'
  ],{k:dark,w:'#fff4da',p:'#ff9b92',r:'#de4656',y:'#ffcf55'})
  const width=8+I(roll+1)
  box(x-width,y-3,width*2,3,'#ffdda0');box(x-width+2,y-4,width*2-4,1,'#fff4c9')
  const pin=y-6+I(roll*2)
  for(let i of [-1,1])line(x+i*7,b+17,x+i*8,pin,'#fff1de')
  box(x-10,pin,21,2,dark);box(x-6,pin-1,13,4,'#bb633b');box(x-6,pin-1,13,1,'#ffbd70')
  for(let i of [-8,8]){circle(x+i,pin,3,dark);circle(x+i,pin,2,'#fff2dc')}
  if(v){
   box(0,y+11,w,22,'#542137')
   for(let i=0;i<6;i++)box(5+i*12,y+15,8,13,'#923945')
  }else shelf(121,y,3)
  for(let i=0;i<5;i++){
   const f=(i*.2+t*.47)%1
   box(oven+sin(f*7+i)*5,y-34-f*18,2,2,'rgba(255,224,178,'+(.55*(1-f))+')')
  }
 }
 function treasureSea(){
  const sea=v?158:42,x=v?35:204,y=sea+(v?52:18)+I(1.6*sin(t*2.25))
  grad(0,sea,'#2d6cb4','#51c7da','#ffdc9f')
  grad(sea,h,'#43cdb9','#186699','#142c59')
  const sun=v?22:267
  circle(sun,sea-(v?39:26),10,'#fff5c8')
  for(let i=0;i<12;i++){
   const a=(rnd()*(w+42)+w+42-t*1.8%(w+42))%(w+42)-23,b=rnd()*(sea-8)
   box(a,b,21,2,'#fff5de');box(a+4,b-2,10,2,'#fff5de')
  }
  const island=v?55:282
  for(let j=0;j<7;j++)box(island-20+j*2,sea+4-j,40-j*4,1,j<4?'#ffe093':'#d5ac55')
  for(let j of [-1,1]){
   const a=island+j*5
   for(let k=0;k<14;k++)box(a+j*k*k*.026,sea-k,3,1,k%4?'#764334':'#bb7743')
   for(let i=-2;i<=2;i++){
    const u=a+j*5
    for(let k=0;k<6;k++)box(u+i*k,sea-13-k*.95+k*k*.24+sin(t*2+i)*k*.2,3,2,i%2?'#126c54':'#42a65a')
   }
  }
  box(island-4,sea-6,9,7,'#7c392b');box(island-4,sea-4,9,1,'#ffcc4d');box(island,sea-4,2,3,'#ffeb67')
  for(let i=0;i<150;i++){
   const a=(rnd()*w+w-t*(2+i%4)%w)%w,b=sea+6+rnd()*(h-sea-6)
   box(a,b,1+rnd()*7,1,'#79f4ea85')
  }
  for(let i=0;i<4;i++){
   const a=(t*5+i*11+(v?0:130))%(w+22)-8,b=sea-(v?55:25)+5*sin(i*9+t*.54)
   for(let j of [-1,1])line(a,b,a+3*j,b-1+sin(t*4+i)*1.6,'#234067')
  }
  const dark='#372637'
  line(x-19,y-8,x-2,y-37,dark);line(x+19,y-7,x,y-37,dark)
  box(x-2,y-42,2,37,dark)
  for(let i=0;i<13;i++)box(x-2-i,y-42+sin(i*.58+t*5),1,6,'#d53044')
  box(x-8,y-40,3,2,'#ffe892')
  // Wind bends the middle of each sail while the spars remain fixed.
  for(const [a,b,r,d] of [[-1,-33,11,11],[-1,-20,15,12],[18,-21,5,12]]){
   box(x+a-r-1,y+b,r*2+3,2,dark)
   for(let j=0;j<d;j++){
    const billow=sin(j*Math.PI/d)*(2.2+.7*sin(t*2.4))
    const u=x+a-r+billow
    box(u,y+b+j+1,2*r,1,j===d-1?'#e6ac6c':'#fff1c1')
    box(u,y+b+j+1,2,1,'#ffcb89')
    box(u+r-1,y+b+j+1,3,1,'#d84040')
    if(j===I(d/2))box(u+r-4,y+b+j+1,9,2,'#d84040')
   }
  }
  for(let j=0;j<10;j++){
   const r=22-I(j*.81)
   box(x-r,y-8+j,2*r,1,dark)
   box(x-r+2,y-8+j,2*r-4,1,j%3?'#9c4d2e':'#d88842')
  }
  for(let j=-2;j<=2;j++)circle(x+j*6,y-4,1,dark)
  for(let i=0;i<23;i++){
   const f=(t*.69+i/23)%1
   box(x+22-f*54,y+1+sin(f*12)*1.5,3,1,'#c9fffe')
   dot(x+20+f*6,y-sin(f*Math.PI)*5,'#fffaf1')
  }
  if(v){
   for(let i=0;i<6;i++){
    const a=(t*8+i*17)%98-12,b=246+sin(i*4+t)*6+i*4
    box(a,b,6,3,'#10385e');box(a-1,b-1,2,5,'#10385e')
   }
   hills(302,14,'#0d1e40',3)
   for(let i=0;i<17;i++){
    const a=i%2?rnd()*18:w-rnd()*18
    for(let j=0;j<31;j++)box(a+sin(j*.24+t+i)*j*.15,h-j,3,1,i%3?'#157079':'#19608a')
   }
  }
 }
 // Detailed pixel scenes use a 3 px grid. Cache only the static illustration;
 // restore the random sequence so details never jump between frames.
 const fineLayers=new Map()
 function backdrop(id,draw){
  const key=id+v
  if(!fineLayers.has(key)){
   const front=g,c=document.createElement('canvas')
   c.width=w;c.height=h;g=c.getContext('2d')
   try{draw()}finally{g=front}
   fineLayers.set(key,{c,seed:s})
  }
  const layer=fineLayers.get(key)
  g.drawImage(layer.c,0,0);s=layer.seed
 }
 function oval(x,y,rx,ry,c){
  for(let j=-ry;j<=ry;j++){
   const d=I(rx*Math.sqrt(1-(j/ry)**2))
   box(x-d,y+j,d*2+1,1,c)
  }
 }
 function limb(x,y,u,b,r,c){
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,b-y)))
  for(let j=0;j<=n;j++)circle(x+(u-x)*j/n,y+(b-y)*j/n,r,c)
 }
 function blossom(a,b,r){
  const colors=['#472749','#813257','#ba436c','#f4748c','#ffacac','#ffe0bf']
  for(let i=0;i<45;i++){
   const u=sin(i*2.4)*r*rnd(),z=cos(i*2.4)*r*.56*rnd()
   const d=3+I(rnd()*r*.29)
   circle(a+u,b+z,d,colors[z>0?0:1])
   circle(a+u,b+z-d*.55,d-1,colors[z>0?2:3])
  }
  for(let j=0;j<r*6;j++){
   const dx=(rnd()-.5)*2*r
   const dy=(rnd()-.55)*r*Math.sqrt(1-(dx/r)**2)
   box(a+dx,b+dy,1+rnd()*3,1+rnd()*2,colors[dy<0?3+I(rnd()*3):I(rnd()*4)])
  }
 }
 function foxShrine(){
  const y=v?397:118,x=v?72:431,gate=v?93:490,ink='#21172f'
  backdrop('shrine',()=>{
   grad(0,y,'#15183c','#744577','#fe8c82','#ffc38e')
   stars(165,y*.62)
   const mx=v?59:378,my=v?225:32
   halo(mx,my,51,'#ffc98d9c');circle(mx,my,18,'#ffefbf')
   for(let j=0;j<75;j++)box(rnd()*w,y-rnd()*(v?220:95),rnd()*52,1,'#ffe6b944')
   for(let j=0;j<3;j++)hills(y-(v?114:54)+j*(v?39:15),v?38:25,['#a45376','#783d67','#492c57'][j],j*3)
   pines(y,38,'#292041')
   for(const a of (v?[18]:[271,337,580])){
    const top=y-(a===337?73:89)
    box(a,top-15,1,22,ink)
    for(let j=0;j<4;j++){
     const z=top+j*15
     box(a-8-j,z,17+2*j,17,'#37203e')
     for(let i=-2;i<=2;i++)box(a+i*3,z+5,1,4,'#ffa556')
     for(let i=-15-j;i<=15+j;i++)box(a+i,z-6+Math.min(6,Math.abs(i)*.61)-Math.max(0,Math.abs(i)-10)*.32,1,4,ink)
    }
   }
   grad(y,h,'#d37080','#633e68','#141c40')
   for(let i=0;i<640;i++){
    const a=rnd()*w,b=y+rnd()*(h-y)
    box(a,b,2+rnd()*9,1,a%47<8?'#ffbd8854':'#34285173')
   }
   const top=y-(v?125:97)
   for(const d of [-1,1]){
    const a=gate+d*36
    box(a-6,top+5,13,y-top,ink)
    box(a-5,top+5,9,y-top-7,'#b52d46')
    box(a-4,top+5,2,y-top-7,'#fa674e')
    box(a-8,y-11,16,13,ink)
    for(let j=0;j<3;j++)box(a-7,y-11+j*3,14,1,'#5e3852')
   }
   box(gate-47,top+21,95,5,'#7f2441');box(gate-47,top+20,95,2,'#f66948')
   for(let j=-58;j<=58;j++){
    const rise=I((Math.abs(j)/58)**4*7)
    box(gate+j,top-rise,1,9,ink)
    box(gate+j,top+5-rise,1,3,'#e94237')
    dot(gate+j,top-rise,'#eb8c74')
   }
   box(gate-5,top+7,11,14,'#dc904f');box(gate-4,top+8,9,12,ink)
   for(let j=0;j<3;j++)box(gate-2,top+10+j*3,5-j,1,'#ffd780')
   for(let j=-31;j<=31;j++){
    const a=top+30+I(7*cos(j*.05))
    box(gate+j,a,1,2,'#ffbe75')
    if(j%10===0)for(let k=0;k<7;k++)box(gate+j+(k%4<2?0:1),a+2+k,2,1,'#ffe0ad')
   }
   const tree=v?0:291
   limb(tree,y,tree+10,y-59,9,ink)
   limb(tree+10,y-59,tree-12,y-101,6,ink)
   limb(tree+8,y-50,tree+41,y-81,4,ink)
   limb(tree+41,y-81,tree+64,y-88,2,ink)
   for(let i=0;i<10;i++)blossom(tree-50+i*12,y-91+I(10*sin(i*.8)),17)
   limb(w-4,y,w-13,y-62,7,ink)
   limb(w-13,y-62,w-(v?23:58),y-80,4,ink)
   for(let i=0;i<7;i++)blossom(w-(v?21:62)+i*12,y-81+I(10*sin(i)),20)
   if(!v)for(let i=0;i<6;i++)blossom(tree-52+i*15,y-4,14)
   else for(let i=0;i<3;i++)blossom(i*10,327,13)
   if(v){
    for(let i=0;i<8;i++)blossom(i*23,137+I(18*cos(i)),24)
    for(let i=0;i<6;i++)blossom(15+i*27,615+I(12*sin(i)),27)
   }
   const start=x-85,end=x+52
   for(let a=start;a<end;a+=24)box(a,y-4,6,27,ink)
   box(start,y-6,end-start,9,ink)
   for(let a=start;a<end-3;a+=7)box(a,y-6,6,3,'#9c4c54')
   for(const a of [x-59,x+36]){
    box(a-2,y-39,4,33,ink);box(a-8,y-39,16,4,ink)
    box(a-6,y-35,12,14,'#ff803c');box(a-4,y-33,8,10,'#ffec85')
    box(a-7,y-22,14,3,ink);box(a,y-35,1,13,'#af5631')
    for(let j=0;j<7;j++)box(a-j*2,y-46+j,1+j*4,1,ink)
    halo(a,y-29,23,'#ff732c91')
   }
  })
  for(let i=0;i<63;i++){
   const a=(i%2?x-59:x+36)+sin(t*1.7+i)*7
   const b=y+6+rnd()*(v?121:30)
   box(a,b,1+rnd()*8,1,'#ffd58c89')
  }
  if(v)for(let i=0;i<3;i++){
   const u=77+52*sin(t*.32+i*2.1),z=465+i*37+9*sin(t*.45+i)
   for(let k=0;k<23;k++){
    const a=u+k*1.18*cos(t*.32+i*2.1),b=z+k*.9+sin(t*4+k*.4)*k*.16
    oval(a,b,1+I(3*Math.max(0,1-k/13)),2,k<5?'#ff9a73':k<11?'#ffd8ae':'#f6857399')
   }
  }
  const b=y-7
  for(let pass=0;pass<2;pass++)for(let j=0;j<25;j++){
   const u=x+7+j,z=b-6-I(14*(j/24)**2+sin(t*2-j*.1)*j*.19)
   const r=I(2+5*sin(j*.13))
   if(!pass){circle(u,z,r+1,ink);continue}
   circle(u,z,r,j>16?'#fff1d3':'#ed713c')
   if(j%3)dot(u,z-r,'#ffe5b8')
  }
  oval(x,b-10,10,10,ink);oval(x,b-10,9,9,'#d9562e')
  oval(x,b-10,6,9,'#fff0ce')
  const bob=I(sin(t*2)*.75)
  sprite(x-13,b-35+bob,[
   '..kk.................kk..','..krk...............krk..','..koyk.............kyok..','..kopyk...........kypok..',
   '..koppyk..kkkkk..kyppok..','..kopppykkooooookypppok..','..koorooooooooooooorook..','..kroooooooyyyoooooork...',
   '.krooooyoooyyyoooyooork..','.kooooyyyoooooooyyyooook.','kooooooooooyyyooooooooook',
   'kyoookkoyooyyyoooykkoooyk','kyyyokkooooyyyooookkoyyyk','.kyyyyyyywwwwwwwyyyyyyyk.',
   '..kwwwwwwwwkkkwwwwwwwwk..','....kwwwwwwwkwwwwwwwk....','......kkwwwwwwwwwkk......','........krrrrrrrk........',
   '........kkrrgrrkk........','...........kgk...........'
  ],{k:ink,y:'#ffc069',o:'#f47b38',p:'#d04b52',w:'#fff2d9',r:'#be273d',g:'#ffe253'})
  if(t%4.7<.17)for(const j of [-8,7])box(x+j,b-24+bob,2,1,'#f47b38')
  for(let i=0;i<52;i++){
   const f=(i*.618+t*(.08+.013*(i%6)))%1
   const a=(i*.75488%1)*(w+45)-40+44*f+sin(t*1.9+i)*6
   box(a,f*h,1+2*Math.abs(sin(t*3+i)),2,'#ffb2bf')
  }
 }
 function emberSmith(){
  const y=v?413:134,x=v?56:408,fx=x+61,ink='#1b1422'
  backdrop('forge',()=>{
   grad(0,h,'#140e20','#42202d','#1b1424')
   for(let j=0;j<h;j+=10){
    for(let i=-23;i<w;i+=22){
     const a=i+(j%20?11:0)
     box(a,j,21,9,['#362233','#422739','#281c31','#302032'][I(rnd()*4)])
     box(a,j,21,1,'#563040')
     for(let k=0;k<6;k++)dot(a+rnd()*20,j+rnd()*8,'#29192a')
    }
   }
   for(const a of (v?[6,148]:[265,349,512,607])){
    box(a-7,0,14,h,ink);box(a-5,0,9,h,'#573033')
    for(let j=0;j<h;j+=35){box(a-7,j,14,6,'#292238');box(a-5,j+1,10,1,'#96614c');dot(a,j+3,'#f9be6d')}
   }
   function sword(a,b){
    box(a-2,b,5,34,ink);box(a-1,b+1,3,29,'#738397')
    box(a-1,b+1,1,30,'#d2eef0');box(a,b+30,1,2,'#b8d8df')
    box(a-6,b,13,3,'#bf733b');box(a-1,b-10,3,11,'#8f4540')
    for(let i=0;i<4;i++)box(a-1,b-i*2-2,3,1,'#cf8040')
    circle(a,b-12,2,'#ffcb60');dot(a,b+1,'#fff094')
   }
   const rack=v?25:534,z=v?197:42
   for(let j=0;j<2;j++){
    box(rack-10,z+j*20,119,5,ink);box(rack-10,z+j*20,119,2,'#975448')
   }
   for(let j=0;j<7;j++)sword(rack+j*16,z-3+(j%2)*4)
   const arch=y-60
   circle(fx,arch,33,ink);box(fx-33,arch,67,48,ink)
   for(let j=0;j<13;j++){
    const a=j*Math.PI/12
    for(let r=22;r<32;r++)for(let k=-2;k<=2;k++){
     const u=a+k*.049
     box(fx+cos(u)*r,arch-sin(u)*r,2,2,r<24?'#b75c42':'#694043')
    }
   }
   for(let j=0;j<5;j++)for(let d of [-1,1]){
    box(fx+27*d-5,arch+j*9,11,8,'#66393c')
    box(fx+22*d-1,arch+j*9,3,8,'#ae5035')
   }
   circle(fx,arch,21,'#30142a');box(fx-21,arch,43,41,'#411424')
   box(fx-35,y-21,71,8,ink);box(fx-35,y-22,71,3,'#a45939')
   for(let j=0;j<5;j++){
    const a=v?10+j*32:253+j*66
    for(let i=0;i<(v?38:8)+j%4;i++){
     box(a,i*5,4,6,'#181421');box(a+1,i*5+1,2,3,'#64404c')
    }
   }
   box(0,y,w,h-y,'#221724')
   for(let j=y;j<h;j+=11)for(let i=-32;i<w;i+=34){
    const a=i+(j%2?17:0)
    box(a,j,33,10,'#3b2330');box(a+1,j,31,1,'#76403a')
   }
   if(v){
    for(let j=0;j<10;j++)sword(10+j*15,y+121+I(9*cos(j)))
    box(0,y+132,w,46,'#231927')
    for(let j=0;j<w;j+=9)box(j,y+134,8,42,'#4d2e35')
    for(let i=0;i<2;i++){box(0,y+138+i*31,w,5,ink);box(0,y+138+i*31,w,1,'#a57862')}
   }
   for(let i=0;i<110;i++)box(rnd()*w,y+rnd()*30,2+rnd()*6,1,'#bf573332')
  })
  for(const a of (v?[26,126]:[287,570])){
   const z=v?279:85
   box(a-1,v?220:29,2,z-(v?220:29),ink)
   box(a-8,z,16,22,ink);box(a-6,z+2,12,16,'#ff7735')
   box(a-4,z+4,8,11,'#ffdb78');box(a-7,z+10,14,2,'#973a22')
   for(let j=0;j<6;j++)box(a-j*2,z-5+j,j*4+1,1,ink)
   halo(a,z+10,29,'#ff8c346d')
  }
  const beat=(t*.83+.25)%1
  const drop=Math.min(1,Math.max(0,(beat-.51)/.2))
  const swing=beat<.51?Math.sin(beat/.51*Math.PI/2):1-drop*drop
  const impact=beat-.71
  for(let i=-19;i<=19;i++){
   const len=I((20-Math.abs(i))*.93+7+5*sin(i*.44+t*6)+4*sin(i*.72-t*8))
   box(fx+i,y-22-len,1,len,'#d63221');box(fx+i,y-22-len*.77,1,len*.77,'#ff7823')
   box(fx+i,y-22-len*.43,1,len*.43,'#ffe85c')
  }
  halo(fx,y-32,52,'#ff70289a')
  for(let i=0;i<22;i++){
   const f=(i*.617+t*(.31+i%5*.09))%1
   dot(fx+sin(i*9+f*4)*17,y-24-f*52,'#ffb34d')
  }
  const a=x-19,b=y-52-I(5*swing)
  for(const side of [-1,1]){
   box(a+side*8-4,y-21,9,21,ink);box(a+side*8-3,y-18,7,13,'#4c4056')
   box(a+side*8-5,y-6,13,6,'#2b1720')
  }
  oval(a,y-30,17,16,ink);oval(a,y-30,15,14,'#994633')
  box(a-11,y-39,21,19,'#633232')
  for(let i=0;i<4;i++)box(a-10+i*6,y-23,2,2,'#dda44d')
  // Braided beard and riveted helmet.
  oval(a,b,15,14,ink);oval(a,b,13,13,'#d16c3c')
  box(a-5,b-4,18,9,'#ffb661')
  for(let i=-11;i<12;i++){
   const d=I((12-Math.abs(i))*.6)
   box(a+i,b+4,1,10+d,i%4?'#bc4726':'#81312a')
   box(a+i,b+5,1,d,'#e87829')
  }
  for(let i of [-3,8]){box(a+i,b-2,3,3,ink);box(a+i-1,b-4,6,2,'#782430')}
  box(a+1,b,6,5,'#f4864a')
  for(let i=-14;i<=14;i++){
   const l=I(Math.sqrt(210-i*i))
   box(a+i,b-4-l,1,l,'#494363')
   box(a+i,b-4-l,1,2,'#a29bb0')
  }
  box(a-15,b-7,31,4,'#cc833a');box(a-1,b-18,4,14,'#fdc257')
  for(let j=0;j<6;j++)dot(a-12+j*5,b-6,'#fff2b2')
  const ax=x+13,ay=y-27
  box(ax-14,y-14,28,14,ink)
  for(let j=0;j<6;j++)box(ax-12+j*4,y-13,3,12,j%2?'#814537':'#61352c')
  box(ax-14,y-9,28,3,'#2a2331')
  for(let j=-11;j<=11;j+=5)dot(ax+j,y-8,'#cc8155')
  for(let j=0;j<13;j++){
   const r=I(19-10*sin(j*.21))
   box(ax-r,ay+j,2*r,1,j<3?'#e3b998':j<5?'#857487':'#554b64')
  }
  for(let i=0;i<13;i++)box(ax+16+i,ay,1,7-i*.5,'#57526c')
  box(ax-19,ay-3,36,3,'#ff5d24');box(ax-5,ay-3,20,2,'#ffea6a')
  limb(a-11,y-34,ax-19,ay-3,4,'#703337')
  line(ax-20,ay-3,ax-11,ay-2,'#a6a6a7')
  const angle=-1.39*swing
  const hx=x+2+I(6*swing),hy=ay-9-I(19*swing)
  const tx=hx+I(14*cos(angle)),ty=hy+I(14*sin(angle))
  limb(a+12,y-37,hx,hy,5,'#a4472c')
  limb(hx-5*cos(angle),hy-5*sin(angle),tx,ty,2,'#cd8043')
  circle(hx,hy,4,'#542735')
  for(let j=-6;j<=6;j++){
   const c=Math.abs(j)>4?'#d5c8ad':j<0?'#7d7790':'#454057'
   limb(tx-4*cos(angle)-j*sin(angle),ty-4*sin(angle)+j*cos(angle),tx+4*cos(angle)-j*sin(angle),ty+4*sin(angle)+j*cos(angle),1,c)
  }
  if(impact>=0){
   halo(ax,ay-3,22,'#ff9722bb')
   for(let i=0;i<26;i++){
    const u=impact*(55+i*5),z=impact*(62+i*3)-260*impact*impact
    const dx=cos(i*2.4)*u
    line(ax+dx*.88,ay-3-z*.93,ax+dx,ay-3-z,i%2?'#ff9229':'#fff6a4')
   }
  }
 }
 function mailPilot(){
  const x=v?80:418,y=(v?313:76)+I(3*sin(t*1.63)+2*cos(t*.87))
  const sea=v?424:116,ink='#362740'
  backdrop('pilot',()=>{
   grad(0,sea,'#383266','#aa5781','#ff9073','#ffe3a0')
   const a=v?54:532,b=v?213:46
   halo(a,b,73,'#ffb349ab');circle(a,b,25,'#fff5be')
   for(let j=0;j<49;j++){
    const u=rnd()*w,z=rnd()*sea
    box(u,z,rnd()*45,1,'#ffdfbf60')
   }
   hills(sea-14,17,'#925276',2);hills(sea-5,10,'#5f4167',4)
   grad(sea,h,'#ff946c','#7b4474','#312855')
   for(let i=0;i<600;i++){
    const u=rnd()*w
    box(u,sea+rnd()*(h-sea),rnd()*10,1,Math.abs(a-u)<22?'#ffdf937b':'#f7a38152')
   }
  })
  // Every cloud has a stable silhouette at all frame rates.
  for(let j=0;j<(v?17:24);j++){
   const speed=4+(j%4)*3
   const a=(rnd()*(w+116)+w+116-(t*speed)%(w+116))%(w+116)-64
   const z=I(rnd()*(sea-18))
   for(let k=0;k<8;k++){
    const r=3+I(rnd()*8),b=z-I(rnd()*8)
    circle(a+k*5,b,r,'#ffdbad');circle(a+k*5,b+2,r,'#ee8c87')
    box(a+k*5-r,b+4,r*2,3,'#e88889')
   }
   box(a-12,z+5,61,2,'#fac0a0')
  }
  for(let i=0;i<7;i++){
   const u=(i*103+760-(t*25)%760)%760-32
   const z=sea+3+sin(i*3.7)*5
   for(let k=-23;k<=23;k++){
    const r=I(10*cos(k*.064)+3*sin(k*.36+i))
    box(u+k,z-r,1,Math.max(0,r+4),'#483353')
   }
   if(i%2===0){
    for(let j=0;j<24;j++)box(u-4+j*.08,z-9-j,10-j*.16,1,j%12<6?'#c74b46':'#ffcf97')
    box(u-5,z-35,12,4,ink);box(u-4,z-42,10,7,ink);box(u-2,z-41,6,6,'#ffe780');box(u-4,z-43,10,2,ink)
   }
  }
  for(let i=0;i<5;i++){
   const u=(i*13+t*6+20)%(w+35)-15,z=(v?157:24)+7*sin(i*7+t*.45)
   for(let j of [-1,1])line(u,z,u+5*j,z-1+2*sin(t*4+i),'#61344c')
  }
  if(v){
   for(let i=0;i<110;i++){
    const a=(rnd()*w+w-t*12%w)%w
    box(a,sea+15+rnd()*192,2+rnd()*12,1,'#ffd58778')
   }
   hills(573,43,'#483559',5);pines(615,40,'#212442')
   box(0,615,w,25,'#212442')
  }
  // Wheels stay bolted to the fuselage, while the pilot's scarf trails in the wind.
  for(let j=0;j<9;j++){
   const f=(t*.77+j/9)%1
   circle(x-43-f*60,y+sin(f*9+t*2)*3,I(1+f*4),'#fff3c272')
  }
  for(const side of [-1,1]){
   limb(x+side*14,y+4,x+5+side*9,y+23,1,ink)
   circle(x+5+side*9,y+24,5,ink);circle(x+5+side*9,y+24,2,'#ba7b61')
  }
  for(let i=-47;i<=33;i++){
   const d=I(3+8*Math.min(1,(i+47)/54))
   box(x+i,y-d,1,2*d,ink)
   box(x+i,y-d+1,1,d*2-3,'#c52a39')
   box(x+i,y-d+1,1,2,'#ff9161')
   box(x+i,y-1,1,2,'#ffe4b6')
  }
  for(let j=0;j<18;j++)box(x-43-j*.32,y-j,17-j*.55,1,j>14?'#ffcd7e':'#da3c38')
  box(x-51,y-3,23,3,ink);box(x-51,y-4,23,2,'#ff7950')
  box(x+26,y-11,8,22,ink);box(x+27,y-9,5,18,'#79738a')
  for(let i=-7;i<=7;i+=4)box(x+27,y+i,4,2,'#352e43')
  for(let j=0;j<31;j++)box(x-9-j,y-16+sin(j*.41-t*6)*2.2,1,4-j*.085,'#b22f48')
  circle(x-4,y-14,10,ink);circle(x-4,y-15,9,'#824237')
  oval(x-2,y-13,7,6,'#ffbd79')
  box(x-13,y-19,19,3,'#eb9446')
  for(let i of [-4,3]){
   circle(x+i,y-17,4,ink);circle(x+i,y-17,3,'#5ac8d8')
   box(x+i-2,y-19,3,1,'#fff3cd')
  }
  box(x+2,y-12,4,1,'#883737')
  for(let i of [-14,16]){
   limb(x+i,y-27,x+i+6,y+10,1,ink)
   line(x+i+1,y-27,x+i+7,y+9,'#ffb956')
  }
  for(let z of [-29,8]){
   box(x-25,y+z,54,5,ink);box(x-24,y+z,52,3,'#e33c36')
   box(x-22,y+z,47,1,'#ffbd78')
   for(let j of [-18,19])box(x+j,y+z,4,3,'#fff0bf')
  }
  box(x-28,y-4,10,7,'#fff2d0')
  line(x-28,y-4,x-23,y,'#c5343d');line(x-23,y,x-19,y-4,'#c5343d')
  const spin=t*9
  for(const side of [-1,1]){
   const a=side*4*cos(spin),b=side*23*sin(spin)
   limb(x+38,y,x+38+a,y+b,1,ink)
   limb(x+38+a*.83,y+b*.83,x+38+a,y+b,1,'#ffdf8b')
  }
  circle(x+37,y,4,'#932939');circle(x+38,y-1,3,'#fc6d41')
 }
 function hoardDragon(){
  const x=v?58:421,y=v?397:123,dark='#14142b'
  backdrop('hoard',()=>{
   grad(0,h,'#080d20','#342058','#441f39','#150e20')
   // Distant cave walls and veins of amethyst.
   for(let i=0;i<95;i++){
    const a=rnd()*w,b=I(rnd()*(v?228:29)),r=4+I(rnd()*17)
    const c=['#14152a','#211b42','#312150'][i%3]
    for(let j=-r;j<=r;j++)box(a+j,0,1,b+(r-Math.abs(j))*1.6,c)
   }
   function quartz(a,b,d,dx){
    for(let j=0;j<d;j++){
     const r=I(Math.min(d*.183,(d-j)*.57)),u=I(a+dx*j/d)
     box(u-r,b-j,r*2+1,1,'#462578')
     box(u-r,b-j,r+1,1,'#9a51c5')
     box(u-r,b-j,r*.42,1,'#d785ee')
     dot(u-r,b-j,'#ffb5fa')
     if(j>d*.7)box(u,b-j,r,1,'#bd73e8')
    }
   }
   for(const a of (v?[8,142]:[213,292,585,631])){
    halo(a,y-42,58,'#bd45f369')
    quartz(a,y,75,-9);quartz(a-7,y,49,-20);quartz(a+4,y,53,17)
   }
   if(v){

    for(let j=0;j<3;j++){
     let a=30+j*48,b=237+22*sin(j*3.8)
     line(a,0,a,b,'#776081')
     for(let k=-10;k<=10;k++){
      const r=I((10-Math.abs(k))*.6)
      box(a-r,b+k,r+1,1,'#8cf7ed');box(a,b+k,r+1,1,'#408dce')
     }
     halo(a,b,22,'#50e5ff59')
    }
   }
   hills(y+4,10,'#29192d',1)
   for(let j=0;j<w;j++){
    const base=y-14*cos((j-x)*.04)+(v?0:Math.max(0,Math.abs(j-x)-148)*3)
    if(Math.abs(j-x)<(v?110:167))box(j,base,1,v?49:h-base,'#4a2535')
   }
   if(v){
    hills(y+32,16,'#281831',2)
    for(let j=0;j<6;j++)quartz(15+j*24,595,66+(j*23)%70,11*sin(j*2))
    hills(582,19,dark,2)
    for(let j=0;j<12;j++)quartz(3+j*15,644,22+(j*17)%43,5*cos(j*2))
   }
   for(let i=0;i<840;i++){
    const a=x+(rnd()-.5)*(v?190:330)
    const z=y+28*rnd()-17*cos((a-x)*.04)+(v?0:Math.max(0,Math.abs(a-x)-148)*3)
    box(a,z,6,4,'#602338');box(a,z,6,2,'#d67327')
    box(a+1,z,4,1,i%3?'#ffe085':'#ffb337')
   }
   for(let j=0;j<17;j++){
    const a=x-71+rnd()*153,b=y+7+rnd()*15-15*cos((a-x)*.04)
    oval(a,b,4,3,dark);oval(a,b-1,3,2,j%2?'#eb3461':'#12d4b5');dot(a-1,b-2,'#fff9c9')
   }
  })
  const phase=t%5,breath=Math.max(0,sin((phase-1)*Math.PI/1.75))*(phase<2.75?1:0)
  const rise=I(1.8*sin(t*2)-4*breath)
  const green='#29b482',light='#8cd468'
  // Overlapping scales follow the sweep of the tail.
  for(let pass=0;pass<2;pass++)for(let j=0;j<52;j++){
   const a=x-j,b=y-11+I(6*sin(j*.083)-j*j*.007+sin(t*2.1-j*.04)*j*.15)
   const r=I(10-j*.16)
   circle(a,b,r+1-pass,pass?green:dark)
   if(pass&&j%7===0)box(a,b-r-3,3,4,'#ffb34c')
  }
  const wingY=y-65+I(6*sin(t*2.3))
  for(let j=0;j<41;j++){
   const u=j/40,a=x-5-j
   const top=I(y-29+(wingY-y+29)*sin(u*1.7))
   const end=I(y-22-21*u-5*Math.abs(sin(3*Math.PI*u)))
   box(a,top,1,end-top,dark);box(a,top+3,1,end-top-5,'#137772')
   box(a,top,1,2,light)
  }
  for(let j=1;j<=3;j++)limb(x-32,wingY+4,x-4-j*12,y-23-7*j,1,'#29b482')
  limb(x+6,y-27,x+13,y-43+rise,12,dark)
  limb(x+6,y-27,x+13,y-43+rise,10,green)
  limb(x+12,y-27,x+19,y-39+rise,4,'#ffd977')
  oval(x,y-19,23,19,dark);oval(x,y-20,21,17,green)
  oval(x+8,y-18,12,15,'#ffd977')
  for(let j=0;j<4;j++)box(x-2,y-25+6*j,20,1,'#dc9347')
  for(const a of [x-14,x+13]){
   oval(a,y-5,9,6,dark);oval(a,y-6,8,5,'#168568')
   for(let j=0;j<3;j++)box(a+j*3,y-5,2,3,'#fff1b1')
  }
  const a=x+15,b=y-45+rise
  for(let i=0;i<3;i++){
   const u=a-16+i*10
   for(let j=0;j<11;j++)box(u-j*.45,b-10-j,8-j*.7,1,j>6?'#ffdf77':'#ee9340')
  }
  oval(a,b,19,16,dark);oval(a,b,17,14,green)
  oval(a-6,b-6,9,5,light)
  oval(a+12,b+6,14,9,dark);oval(a+12,b+5,13,7,light)
  for(const u of [a-4,a+11]){
   oval(u,b-3,4,5,dark)
   if(phase>4.55&&phase<4.73)box(u-4,b-8,9,5,green)
   else{oval(u,b-3,3,4,'#ffdc54');box(u,b-6,2,7,dark);dot(u,b-5,'#ffffff')}
  }
  box(a+20,b+2,2,2,dark);box(a+15,b+8,12,1+breath*5,dark)
  if(breath>.4)box(a+18,b+8,2,2,'#fff5c7')
  if(breath>0){
   const r=I((v?43:82)*breath)
   halo(a+25+r*.47,b+9,12+r*.48,'#ff7a2799')
   for(let j=0;j<r;j++){
    const u=j/r,d=I(2+breath*(10+3*sin(j*.51-t*19))*sin(u*2.95))
    const z=b+10+I(u*(3*sin(j*.23-t*12)-j*.11))
    for(let k=0;k<3;k++){
     const l=I(d*(1-.35*k))
     box(a+25+j,z-l,1,l*2+1,['#ff492a','#ff9e22','#fff28a'][k])
    }
   }
   for(let i=0;i<22;i++){
    const f=(t*1.8+i*.618)%1
    dot(a+25+f*r,b+8-f*(11+i%14),'#ffde6a')
   }
  }
 }
 function yuzuBath(){
  const y=v?378:112,x=v?77:426,ink='#291c29'
  backdrop('bath',()=>{
   grad(0,y,'#090e29','#303d75','#de98a1')
   stars(185,y*.82)
   const moon=v?49:361,skyY=v?212:25
   halo(moon,skyY,45,'#ffcc987a');circle(moon,skyY,14,'#fff6cd')
   hills(y-(v?100:47),31,'#666791',3)
   hills(y-(v?73:34),23,'#354774',4)
   pines(y-15,v?97:45,'#172943','#a5bfd8')
   const hut=v?102:546,base=y-(v?78:23)
   box(hut-42,base-39,84,40,'#321f34')
   for(let i=0;i<8;i++){
    box(hut-38+i*10,base-28,7,24,'#f49547')
    box(hut-37+i*10,base-23,5,18,'#ffcf70')
   }
   for(let i=0;i<5;i++)box(hut-40,base-29+i*6,80,1,'#7b4340')
   for(let j=-53;j<=53;j++){
    const r=I(20*Math.min(1,Math.abs(j)*.024)-Math.max(0,Math.abs(j)-40)*.38)
    box(hut+j,base-58+r,1,8,'#19192d')
    box(hut+j,base-61+r,1,4+rnd()*3,'#e4eaff')
   }
   box(hut-49,base,98,7,'#28314c');box(hut-54,base+2,108,3,'#e2efff')
   halo(hut,base-19,44,'#ff97365e')
   if(v)box(hut-43,base+5,88,50,'#28314c')
   if(v)pines(y-3,60,'#1e3046','#b3c9df')
   grad(y-15,h,'#70a7a9','#2a596b','#172a47')
   for(let j=0;j<450;j++){
    const a=rnd()*w,b=y+rnd()*(h-y)
    box(a,b,2+rnd()*14,1,'#caeefa33')
   }
   function stone(a,b,r){
    oval(a,b,r,I(r*.63),'#172338')
    oval(a-1,b-3,r-1,I(r*.48),'#4d5670')
    oval(a,b-r*.38,r-2,I(r*.22),'#b5c8e4')
    oval(a-2,b-r*.44,r-4,I(r*.19),'#f7f6ff')
   }
   for(let i=0;i<w;i+=12)stone(i,y-12,11+I(rnd()*10))
   if(v){
    for(let i=0;i<w;i+=18)stone(i,531+13*sin(i*.028),16+I(rnd()*11))
    hills(563,12,'#304262',2);pines(645,90,'#101d34','#6280a3')
   }else for(let i=0;i<w;i+=19)stone(i,h+7,14+I(rnd()*9))
   const lamp=v?18:320
   box(lamp-2,y-67,5,57,ink);box(lamp-6,y-69,32,4,ink)
   box(lamp+14,y-66,1,9,ink)
   oval(lamp+14,y-46,9,12,'#b82c36')
   for(let j=0;j<6;j++)box(lamp+7,y-54+j*3,15,2,'#ff9039')
   box(lamp+8,y-58,13,3,ink);box(lamp+8,y-36,13,3,ink)
   halo(lamp+14,y-47,27,'#ff69259f')
  })
  for(let i=0;i<36;i++){
   const a=(v?32:334)+sin(t+i)*8,b=y+4+rnd()*(v?102:28)
   box(a,b,3+rnd()*6,1,'#ffc47c88')
  }
  const b=y-14+I(1.22*sin(t*1.6)),fur='#b46b3b'
  g.save();clipArea(g,0,0,w,y+4)
  oval(x-13,b+10,42,14,'#774439')
  oval(x-14,b+7,39,12,fur)
  // Waterline occludes the body as the head gently bobs.
  for(const u of [-15,13]){
   circle(x+u,b-23,6,ink);circle(x+u,b-23,4,'#ab6745')
   circle(x+u,b-23,2,'#623130')
  }
  oval(x,b-6,22,22,ink);oval(x,b-6,20,21,fur)
  oval(x+3,b-12,16,13,'#d28a4b')
  oval(x+13,b+1,16,11,ink);oval(x+13,b,15,10,'#e7a969')
  oval(x+22,b-4,6,4,'#503039')
  dot(x+24,b-5,'#e6af78')
  for(let j=0;j<3;j++)dot(x+11+j*3,b+1+(j%2)*2,'#8a4a38')
  if(t%6<1.1){oval(x-4,b-9,2,3,ink);dot(x-4,b-10,'#fffae4')}
  else{line(x-8,b-10,x-5,b-8,ink);line(x-5,b-8,x-1,b-10,ink)}
  box(x-12,b-3,7,2,'#d57450')
  g.restore()
  for(let i=0;i<3;i++){
   const z=y+3+i*4
   box(x-54+sin(i+t)*4,z,78-i*7,1,i?'#c3eeff7a':'#99ccd2')
  }
  function citrus(a,z,r){
   circle(a,z,r,'#d46417');circle(a-1,z-1,r-1,'#ffac25')
   box(a-4,z-4,3,2,'#ffec7e');oval(a+2,z-r,4,1,'#69a244')
  }
  citrus(x,b-33,7)
  for(let i=0;i<(v?6:3);i++){
   const a=(v?23+i%3*48:377+i*76)+sin(t*.7+i)*4,z=y+19+(v?i*17:i%2*3)+sin(t*1.42+i)
   citrus(a,z,6);box(a-9,z+3,18,2,'#93cfcd')
  }
  for(const u of [-54,42]){
   mistBank(g,x+u,y-15,23,41,t*.92+u,true,[225,240,248])
  }
  for(let i=0;i<170;i++){
   const f=(i*.618+t*(12+17*(i%5)/5)/h)%1
   const a=i*.75488%1*w+sin(t*.89+i)*5
   box(a,f*h,i%6?1:2,i%6?1:2,i%3?'#e2ecff99':'#fff9ed')
  }
 }
 function plushArcade(){
  const x=v?77:425,y=v?393:127,top=y-(v?192:113),ink='#100e30'
  const span=v?73:144,from=x+(v?30:57),to=x-(v?45:112)
  function plush(a,b,col,hi,rabbit=false){
   for(const d of [-1,1]){
    const u=a+d*8,z=b-(rabbit?16:10)
    oval(u,z,5,rabbit?10:5,ink);oval(u,z,4,rabbit?9:4,col)
    oval(u,z,2,rabbit?6:2,hi)
    oval(u,b+12,5,6,ink);oval(u,b+12,4,5,col)
   }
   oval(a,b+12,8,9,ink);oval(a,b+11,7,8,col)
   oval(a,b+13,5,5,hi)
   for(let d of [-1,1]){
    oval(a+5*d,b+19,5,4,ink);oval(a+5*d,b+19,4,3,col)
   }
   oval(a,b,13,11,ink);oval(a,b,12,10,col)
   box(a-5,b-9,9,1,hi)
   for(let d of [-1,1]){
    oval(a+d*6,b-1,2,3,ink);dot(a+d*6,b-2,'#ffffff')
    box(a+d*8-1,b+3,3,2,'#ef6997')
   }
   oval(a,b+3,4,3,hi);box(a-1,b+1,3,2,ink);dot(a,b+3,ink)
   line(a,b+9,a-4,b+7,'#ec2e60');line(a,b+9,a+4,b+7,'#ec2e60')
   box(a-1,b+8,3,2,'#ffdf71')
  }
  backdrop('arcade',()=>{
   grad(0,h,'#100e32','#492586','#141031')
   for(let b=0;b<h;b+=11)box(0,b,w,1,'#9471da25')
   for(let a=0;a<w;a+=11)box(a,0,1,h,'#9471da25')
   for(let i=0;i<100;i++){
    const a=rnd()*w,b=rnd()*h
    box(a-2,b,5,1,'#ff94b759');box(a,b-2,1,5,'#56ebfa75')
   }
   box(x-span,top-13,2*span,y-top+42,ink)
   box(x-span+5,top-4,2*span-10,y-top+19,'#412173')
   for(let j=0;j<17;j++){
    const a=x-span+10+rnd()*(2*span-20),b=top+10+rnd()*(y-top-10)
    halo(a,b,18,'#e563f844')
    box(a-2,b,5,1,'#ff9ccc');box(a,b-2,1,5,'#ff9ccc')
   }
   for(const d of [-1,1]){
    const a=x+d*(span-4)
    box(a-2,top-9,4,y-top+17,'#fc41ad')
    box(a-1,top-9,1,y-top+17,'#ffc2f6')
    halo(a,top+33,16,'#fc41ad70')
   }
   box(x-span+4,top-9,span*2-8,7,'#463e9f')
   box(x-span+4,top-9,span*2-8,2,'#72f2ff')
   for(let a=x-span+8;a<x+span-9;a+=9)box(a,top-5,4,2,'#ef66bd')
   const colors=['#8f84ff','#f68bbe','#57cfca','#ff9c7d']
   for(let i=0;i<(v?4:10);i++){
    const a=to+29+i*23
    if(a>x+span-16)break
    plush(a,y-9-(i%2)*7,colors[i%4],'#fff1e0',i%3===0)
   }
   box(to-19,y-6,38,25,ink);box(to-19,y-7,38,2,'#62dce8')
   box(x-span,y+7,2*span,21,'#231848')
   box(x-span,y+8,2*span,3,'#d6479d')
   if(v){
    box(10,y+30,134,97,ink)
    box(14,y+34,126,89,'#ac327d')
    box(22,y+67,110,46,ink)
    box(26,y+71,102,38,'#332056')
    box(25,y+72,104,5,'#110c31')
    box(36,y+42,11,13,ink);box(40,y+44,2,9,'#f8d375')
    for(let j=0;j<3;j++){
     oval(78+j*20,y+48,8,6,ink)
     oval(78+j*20,y+46,7,4,['#71e2ff','#ffde79','#ff72a7'][j])
    }
    box(9,600,136,9,ink);box(9,600,136,3,'#ff78c9')
    for(let j=0;j<3;j++)plush(38+j*38,577,colors[j],'#fdf0fc',j===1)
   }else{
    for(const a of [x-span-36,x+span+31]){
     box(a-25,top+18,50,100,ink);box(a-22,top+21,44,73,'#193f71')
     box(a-23,top+13,46,6,'#54dfde');box(a-23,top+91,46,5,'#f352a4')
     plush(a,y-38,'#a46ed8','#ffe0c9',true)
    }
   }
  })
  const phase=t%8
  function ease(start,duration){
   const f=Math.min(1,Math.max(0,(phase-start)/duration))
   return f*f*(3-2*f)
  }
  const move=ease(3.1,1.8)-ease(5.8,2.1)
  const a=I(from+(to-from)*move),b=I(top+14+(y-50-top-14)*(ease(.34,1.4)-ease(2.1,.95)))
  const grip=ease(1.74,.34)-ease(4.93,.26)
  g.save();clipArea(g,x-span+6,top,2*span-12,y-top+7)
  if(phase<5.08)plush(a,phase<2.1?y-25:b+25,'#ffbf55','#fff2c0')
  else{
   const fall=(phase-5.08)**2*227
   if(fall<y-top+50)plush(to,top+39+fall,'#ffbf55','#fff2c0')
   plush(from,y+29-54*ease(5.95,.84),'#ffbf55','#fff2c0')
  }
  g.restore()
  box(a-2,top,5,b-top,ink);box(a,top,1,b-top,'#95a0ea')
  box(a-13,top-6,27,10,ink);box(a-10,top-5,21,6,'#ba80ff')
  box(a-7,top-4,15,2,'#80fff4')
  for(let d of [-1,1]){
   const u=a+d*(22-grip*6),r=a+d*(18-grip*10)
   for(const [width,c] of [[3,ink],[2,'#b2daff']]){
    limb(a,b,u,b+15,width,c);limb(u,b+15,r,b+31,width,c)
   }
   circle(u,b+15,3,ink);circle(u,b+15,2,'#6b66c3')
  }
  oval(a,b,10,8,ink);oval(a,b,9,7,'#ec509e');box(a-6,b-4,12,2,'#ffbbe0')
  for(let j=0;j<10;j++)box(x-46+j*10,y+16,6,3,j===I(phase*4)%10?'#fff8ca':'#7358a1')
  if(v&&phase>5.5){
   g.save();clipArea(g,26,y+76,102,33)
   plush(75,y+47+39*ease(5.5,.4)+48*ease(7.3,.65),'#ffbf55','#fff2c0')
   g.restore()
  }
 }
 // Illustrated panoramas. Draw the landscape once, then animate local layers.
 const atlas=new Map([...atlasSeries,...cuteSeries.map((item,i)=>({...item,palette:[1,5,3,4][i]}))].map(a=>[a.scene,a]))
 function panorama(scene){
  const {palette:p,group}=atlas.get(scene),id=scene.replace('atlas_','')
  const is=(...names)=>names.includes(id)
  const [sky,mid,light,far,near,ground,shine]=[
   ['#234683','#7fbfdf','#fff1d5','#778eb9','#314b80','#86aac8','#e4fbff'],
   ['#722f69','#fe7b62','#ffde8d','#c65959','#752d51','#422039','#ffba6a'],
   ['#191443','#753c99','#ff9873','#70376d','#371e54','#171533','#ef6392'],
   ['#0a0b2d','#28236e','#4ab2bb','#3c4e82','#1f2150','#11132e','#8dfae4'],
   ['#1261aa','#48cecf','#fff7be','#519cad','#226e78','#124357','#9df0bf'],
   ['#7955ad','#ed85ac','#ffdda4','#c76c98','#772e68','#43204e','#ffc0a8'],
   ['#582342','#d85f3c','#ffdb72','#b35939','#6a3034','#371e30','#f9aa3b']
  ][p]
  const snow=group==='winter'||group==='christmas'||group==='ridge',city=group==='metro'||is('date','fireworks')
  const water=city||group==='sea'||is('petals','palms','gulls','dawn','hanok','reeds','love','wish')
  const night=p===3||p===2,X=v?80:440,Y=v?382:116,white='#fff0bd',ink='#201630',red='#ed394f'
  s=Array.from(id).reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,373)
  const seed=s%79
  function roof(x,y,r,c){
   for(let j=0;j<r;j++)box(x-j,y-r+j,2*j+1,1,j%4?c:ink)
   line(x,y-r,x-r,y,shine)
  }
  function house(x,y,r,c=red){
   box(x-r,y-r*1.35,2*r,r*1.35,near)
   box(x-r+1,y-r*1.2,r*1.45,r*1.2,far)
   box(x+r*.45,y-r*2,3,r,ink)
   roof(x,y-r*1.2,r+3,c)
   for(let i=-1;i<=1;i++){
    box(x+i*r*.6-2,y-r*.86,4,6,ink);box(x+i*r*.6-1,y-r*.86+1,2,4,white)
   }
   if(snow)line(x,y-r*2.2-3,x+r+3,y-r*1.2,'#effaff')
  }
  function tree(x,y,r){
   limb(x,y,x-3,y-r*1.6,3,ink)
   for(let i=-1;i<=1;i++){
    const a=x+i*r*.76,b=y-r*(i?1.56:2.1)
    line(x,y-r,a,b,ink)
    if(p===5){blossom(a,b,r*.81);continue}
    for(let j=0;j<45;j++){
     const u=a+sin(j*2.4)*rnd()*r*.85,z=b+cos(j*2.4)*rnd()*r*.63
     circle(u,z,I(2+rnd()*r*.28),z>b?near:far)
     circle(u-1,z-3,I(1+rnd()*r*.24),z>b?far:shine)
     if(id==='orchard'&&j%3===0){circle(u,z,2,red);dot(u-1,z-1,white)}
    }
   }
  }
  function tower(x,y,r){
   box(x-r,y-4*r,r*2,r*4,ink);box(x-r+1,y-4*r,r-1,r*4,near)
   roof(x,y-4*r,r+4,ground)
   for(let j=1;j<4;j++)for(let i of [-1,1])box(x+i*r*.55-1,y-j*r,2,5,white)
   line(x,y-5*r,x,y-5*r-10,ink);box(x,y-5*r-10,7,3,red)
  }
  function face(x,y){
   for(const i of [-1,1]){
    oval(x+10*i,y,2,3,ink);dot(x+10*i,y-1,'#ffffff')
    oval(x+14*i,y+5,3,2,'#fc8681')
   }
   line(x-3,y+3,x,y+5,ink);line(x,y+5,x+3,y+3,ink)
  }
  const sunX=id==='woolmoon'?(v?76:441):v?35+seed:319+seed*3,sunY=Y-(v?107+seed:id==='woolmoon'?70:Math.min(79,53+seed*.51))
  const cloudDay=is('cable','tram','comet','orbitals','gulls','mill','redRail','orchard','gifts','fireworks','post','berrycake','feltcottage','balloons','fir','swifts')
  backdrop(scene,()=>{
   grad(0,Y,sky,mid,light)
   halo(sunX,sunY,87,light+'d5')
   if(cloudDay&&!night){
    for(let j=0;j<13;j++){
     let x=rnd()*w,y=Y-46-rnd()*(v?214:60)
     for(let k=0;k<9;k++){
      let r=I(4+rnd()*12)
      oval(x+k*7,y-r*.6,r,I(r*.81),white+'99')
     }
    }
   }else if(!cloudDay)circle(sunX,sunY,is('hanok','dawn','summit','bats','sleigh','woolmoon')?32:18,white)
   if(id==='woolmoon'){circle(sunX+19,sunY-15,21,mid);face(sunX-10,sunY+9)}
   if(night||group==='stars')stars(v?330:235,Y-24)
   for(let i=0;i<39;i++){
    const a=rnd()*w,b=rnd()*(Y-27)
    for(let j=0;j<8;j++)box(a+rnd()*47,b+rnd()*6,3+rnd()*35,1+rnd()*2,white+'30')
   }
   if(id==='orbitals'){
    circle(X+17,Y-62,39,'#ad5aba')
    for(let j=-38;j<39;j++){
     let r=Math.sqrt(39**2-j*j)
     box(X+17-r,Y-62+j,2*r,1,['#ef948f','#df7796','#854baf','#663485'][I(1.5+sin(j*.15)+j/80)])
    }
    for(let j=0;j<640;j++){let a=j*.01;if(sin(a)>0||Math.abs(cos(a))>.59)line(X+17+65*cos(a),Y-62+13*sin(a)-19*cos(a),X+17+70*cos(a),Y-62+15*sin(a)-20*cos(a),shine)}
   }
   if(snow||group==='stars'||is('redRail','harvest','kite')){
    for(let j=0;j<2;j++)for(let x=-57;x<w+100;x+=49+I(rnd()*67)){
     const a=I((v?68:33)+rnd()*(v?75:44)-j*21),base=Y-9
     for(let k=0;k<a;k++){
      let r=I(k*.92+rnd()*3),u=x+I(sin(k*.19)*k*.09),y=base-a+k
      box(x-r,y,r*2,1,j?near:far);box(x-r,y,r+u-x,1,j?far:light+'80')
      if(k>a*.29&&k%4<2)box(x-r*.7,y,r*rnd()*.36,1,near+'62')
      if(k<a*.24+rnd()*9&&snow){box(x-r,y,r,1,'#fffbeb');box(x,y,r,1,'#b7d9ee')}
     }
    }
   }
   hills(Y-22,13,far,seed)
   if(city){
    for(let x=0;x<w;){
     const a=I(rnd()*44)+11,r=I(rnd()*13)+7
     box(x,Y-a-9,r,a+9,near);box(x+2,Y-a-12,r*.55,4,ink)
     line(x+3,Y-a-9,x+3,Y-a-19,ink);dot(x+3,Y-a-19,red)
     for(let i=2;i<r-1;i+=3)for(let j=4;j<a;j+=4)if(rnd()>.31)box(x+i,Y-a+j-9,2,2,rnd()>.4?shine:white)
     x+=r+1
    }
   }else if(!water||is('hanok','petals','wish'))pines(Y,35,near,snow?'#e4f4fa':null)
   hills(Y-7,6,near,seed*3)
   if(water){
    grad(Y,h,mid,ground,ink)
    for(let j=0;j<1300;j++){
     const x=rnd()*w,y=Y+rnd()*(h-Y)
     box(x,y,1+rnd()*15,1,(rnd()>.5?light:ink)+'58')
    }
   }else{
    grad(Y-3,h,snow?'#eafcff':shine,snow?far:ground,ink)
    for(let j=0;j<1400;j++){
     const x=rnd()*w,y=Y+rnd()*(h-Y)
     box(x,y,1+rnd()*6,1,(rnd()>.5?light:ink)+'42')
     if(!snow&&j%4===0){line(x,y,x-2,y-rnd()*8,near);dot(x-2,y-6,j%8?white:red)}
    }
   }
   if(is('tram','redRail','gifts')){
    for(let i=-20;i<w;i+=56){
     box(i,Y-17,8,46,ink)
     box(i-2,Y+24,12,6,ink)
     box(i+1,Y-17,2,41,far)
     box(i-3,Y+30,15,1,shine)
     for(let j=0;j<24;j++)box(i+4+j,Y-17,49-j*2,20-Math.sqrt(24**2-(24-j)**2)+7,ink)
    }
    box(0,Y-18,w,5,ink);box(0,Y-18,w,1,white)
   }
   if(is('petals','swifts','post','love','date','orchard','redRail','feltcottage')){
    for(let i=0;i<w;i+=71)if(Math.abs(X-i)>65)tree(i,Y-3,15+I(rnd()*16))
    tree(v?4:X+119,Y-1,v?35:39)
    if(!v)tree(X-156,Y-4,29)
   }
   if(id==='orchard'){
    tree(X,Y,32)
    for(let i=-3;i<=3;i++){circle(X+i*4,Y-4+sin(i)*2,4,red);dot(X+i*4,Y-6,white)}
    for(let i=0;i<3;i++)box(X-17,Y+i*4,35,3,near)
   }
   if(id==='gulls'){
    for(let i=0;i<7;i++){
     let x=X-65+i*24
     oval(x,Y-5,5,3,white);circle(x+3,Y-9,3,white);dot(x+4,Y-10,ink);box(x+6,Y-9,3,1,'#ff9c27')
    }
   }
   if(id==='pumpkins'||id==='reeds')for(let x=0;x<w;x+=48)if(Math.abs(x-X)>74)tree(x,Y-7,14+I(rnd()*19))
   if(is('bats','ghost')){
    for(let i=-2;i<=2;i++)tower(X+i*18,Y,16-Math.abs(i)*4)
    if(id==='ghost'){circle(X,Y-49,12,shine);circle(X,Y-49,10,ink);line(X,Y-49,X+6,Y-48,white);line(X,Y-49,X-1,Y-57,white)}
   }
   if(is('mill','orchard','fir','frosty','gifts','wish','harvest','kite','summit','feltcottage')){
    for(let x=9;x<w;x+=39+I(rnd()*50))if(Math.abs(x-X)>36)house(x,Y-6,7+I(rnd()*7),night?near:red)
   }
   if(is('mill','beacon')){
    for(let i=0;i<62;i++){
     const r=I(9+i*.12)
     box(X-r,Y-62+i,2*r,1,id==='beacon'&&I(i/12)%2?red:white)
     box(X+3,Y-62+i,r-3,1,ink+'56')
    }
    box(X-12,Y-72,24,12,ink);box(X-8,Y-70,16,7,light);roof(X,Y-72,14,red)
    for(const i of [24,40,56])box(X-4,Y-i,6,8,ink)
    oval(X,Y-1,39,5,ground)
    if(id==='mill')for(let j=0;j<170;j++){
     let a=rnd()*w,b=Y+7+rnd()*36
     box(a,b-6,1,7,near);circle(a,b-6,2,[red,white,'#ffd036'][j%3])
    }
   }
   if(is('wheel','date')){
    for(let i of [-1,1])limb(X,Y-48,X+26*i,Y,2,ink)
    circle(X,Y-48,6,white)
   }
   if(id==='comet'){
    box(X-31,Y-30,62,30,ground);circle(X,Y-29,27,'#e7c3e7')
    box(X-31,Y-30,62,9,near);box(X-5,Y-56,10,28,ink)
    limb(X,Y-42,X+33,Y-74,6,ink);limb(X,Y-44,X+33,Y-76,3,shine)
    for(let i=-2;i<=2;i++)box(X+i*11-2,Y-17,5,9,white)
   }
   if(is('hanok','harvest')){
    box(X-40,Y-40,80,38,ink)
    for(let i=-3;i<=3;i++){
     box(X+i*11-5,Y-36,10,28,'#ffae54');box(X+i*11,Y-36,1,28,near)
    }
    for(let x=-55;x<=55;x++){
     let k=I(x*x*.003)
     box(X+x,Y-58+k-2*I(k*k*.14),1,19-k*.7,x%4?ground:near)
     dot(X+x,Y-58+k-2*I(k*k*.14),white)
    }
    box(X-45,Y-6,90,6,near);box(X-51,Y-2,102,3,ink)
   }
   if(is('palms','gulls')){
    for(const x of [X-55,X+57,289,601]){
     if(id==='gulls'){box(x,Y-10,6,19,ink);box(x-1,Y-11,8,2,white);continue}
     for(let i=0;i<71;i++)box(x+sin(i*.03)*12,Y-i,5,1,i%6?ink:near)
     for(let j=0;j<9;j++)for(let k=0;k<35;k++)box(x+12+cos(j*2.4)*k,Y-71+sin(j*2.4)*k*.7+k*k*.018,2,1+5*sin(k*.09),ink)
    }
    if(id==='gulls')box(0,Y-2,w,5,ink)
   }
   if(is('fir','frosty','sleigh')){
    for(let a of [X-61,X+60,X]){
     if(a===X&&id!=='fir')continue
     let top=a===X?89:49
     box(a-4,Y-30,8,33,ink)
     for(let j=0;j<top;j++){
      let r=I(j*.32+j%18*.58)
      box(a-r,Y-top+j,2*r,1,j%18<4?'#cff8ff':j%18<11?'#24777d':'#12405b')
      if(j%4===0)circle(a+(rnd()*2-1)*r,Y-top+j,2,j%8?red:white)
     }
     if(a===X){halo(a,Y-top,20,'#ffe562aa');limb(a-6,Y-top,a+6,Y-top,1,white);limb(a,Y-top-7,a,Y-top+7,1,white)}
    }
    if(id==='frosty'){
     for(let i of [-1,1])limb(X+i*16,Y-20,X+i*39,Y-39,1,ink)
     circle(X,Y-19,22,'#a9ccea');circle(X-3,Y-22,19,'#fffdf0')
     circle(X,Y-52,17,'#fffdf0');face(X,Y-53)
     box(X-19,Y-40,38,7,red);box(X-21,Y-66,42,4,ink);box(X-13,Y-82,26,18,ink)
    }
   }
   if(id==='post'){
    box(X-5,Y-43,10,48,ink);circle(X,Y-53,22,red);box(X-22,Y-53,44,33,red);box(X-24,Y-24,48,5,ink)
    box(X-15,Y-56,30,6,ink);box(X-10,Y-44,20,13,white)
    line(X-10,Y-44,X,Y-36,near);line(X,Y-36,X+10,Y-44,near)
   }
   if(id==='feltcottage'){
    box(X+10,Y-87,10,21,near);box(X+8,Y-89,14,4,ink)
    oval(X,Y-25,34,29,'#ffe3ac');oval(X,Y-49,48,32,red);oval(X,Y-42,51,14,'#ff765e')
    for(let i of [-2,-1,0,1,2])circle(X+i*17,Y-65+i*i*4,6,white)
    oval(X,Y-13,11,15,near);box(X-11,Y-13,23,13,near)
    for(let i of [-1,1]){circle(X+22*i,Y-19,7,ink);circle(X+22*i,Y-19,5,white)}
   }
   if(is('berrycake','buttertoast')){
    for(let x=0;x<w;x+=20){
     const c=(x/20)%2?white:red
     box(x,0,20,v?158:12,c);circle(x+10,v?158:12,10,c)
    }
    for(let i=0;i<w;i+=84){box(i,0,6,Y,ink);box(i+3,0,2,Y,far)}
    box(0,Y-36,w,6,near);box(0,Y-3,w,h-Y+3,far)
    for(let i=0;i<w;i+=14)box(i,Y,7,h-Y,white+'39')
    for(let j=Y;j<h;j+=10)box(0,j,w,5,white+'40')
    for(let a of [X-64,X+62,X-136,X+133]){
     box(a-11,Y-26,22,27,ink);box(a-10,Y-24,20,23,light);box(a-12,Y-28,24,5,red);circle(a,Y-13,6,white)
    }
    oval(X,Y+3,50,9,near);oval(X,Y,50,8,white)
    if(id==='buttertoast'){
     for(let i=0;i<2;i++){
      let c=i?'#ffe09a':'#ac482c'
      box(X-32+i*5,Y-51,65-i*10,51-i*5,c)
      for(let j=-1;j<=1;j++)circle(X+j*19,Y-51,18-i*5,c)
     }
     for(let i=0;i<100;i++)dot(X-24+rnd()*48,Y-58+rnd()*50,'#d28349')
    }else{
     for(let j=0;j<3;j++){box(X-34,Y-14-j*15,69,14,'#ffb88e');box(X-34,Y-16-j*15,69,6,'#fff7d5')}
     for(let i=-3;i<=3;i++){circle(X+i*10,Y-47,7,'#fff7d5');if(i%2===0){circle(X+i*10,Y-57,7,red);box(X+i*10-4,Y-65,9,4,'#339577');dot(X+i*10-3,Y-59,white)}}
    }
    face(X,Y-24)
   }
  })
  const travel=(speed,margin=40,offset=0)=>((X+margin+t*speed+offset)%(w+2*margin))-margin
  function heart(x,y,r){
   for(let i=-1;i<=1;i++)circle(x+i*r,y,r+1,red)
   for(let i=0;i<r*3;i++)box(x-2*r+i*.68,y+i,4*r-i*1.31,1,red)
   box(x-r-2,y-r+2,3,2,white)
  }
  function birds(n){
   for(let i=0;i<n;i++){
    let a=X+(v?39:120)*sin(t*.24)-Math.abs(i-n/2)*(v?6:13),b=Y-76+i*(n>10?3:5)+6*sin(t+i),d=sin(t*5+i)*5
    for(let j of [-1,1]){
     line(a,b,a+j*5,b-d,ink);line(a+j*5,b-d,a+j*9,b-d+1,ink)
     if(id==='bats'){limb(a,b,a+j*5,b-d,1,ink);circle(a,b,2,ink)}
    }
   }
  }
  if(water)for(let i=0;i<97;i++){
   let a=i%2?rnd()*w:sunX+(rnd()-.5)*67,b=rnd()**1.8*(h-Y)
   box(a+sin(i+t*2)*6,Y+b,2+I(7+7*sin(i+t*1.7)),1,white+(i%2?'68':'b6'))
  }
  if(is('orchard','feltcottage','berrycake','buttertoast')){
   for(let i=0;i<3;i++){
    const f=(t*.45+i/3)%1,a=X+(id==='feltcottage'?14:id==='orchard'?0:-64)
    if(id==='orchard'){
     if(f<.8){circle(X+20*sin(i*4),Y-39+60*f*f,4,red);dot(X+20*sin(i*4),Y-40+60*f*f,white)}
    }else{
     g.globalAlpha=.55*(1-f)
     for(let k=0;k<9;k++)circle(a+6*sin(f*7+k*.22),Y-(id==='feltcottage'?81:26)-f*35-k,2+I(f*4),'#fffadc88')
     g.globalAlpha=1
    }
   }
  }
  if(is('wheel','date','mill')){
   const y=Y-(id==='mill'?55:48),r=id==='mill'?40:43
   for(let j=0;j<(id==='mill'?4:14);j++){
    let step=Math.PI*2/14,a=t*(id==='mill'?.47:.21)+j*(id==='mill'?Math.PI/2:step),x=X+r*cos(a),b=y+r*sin(a)
    limb(X,y,x,b,id==='mill'?1:0,ink)
    if(id==='mill'){
     for(let k=1;k<9;k++)line(x-sin(a)*k,b+cos(a)*k,X+11*cos(a)-sin(a)*k,y+11*sin(a)+cos(a)*k,k%3?white:shine)
    }else{
     line(x,b,X+r*cos(a+step),y+r*sin(a+step),white)
     box(x-4,b,9,8,ink);box(x-3,b+1,7,3,white);box(x-4,b+4,9,4,j%2?red:shine)
    }
   }
   circle(X,y,4,ink);circle(X,y,2,white)
   if(id==='date')heart(X,y-3,6)
  }
  if(is('cable','ski')){
   for(let k=0;k<2;k++){
    let slope=k?.094:-.122,y=Y-(k?50:72)
    line(0,y-X*slope,w,y+(w-X)*slope,ink)
    for(let i=0;i<Math.ceil((w+60)/118);i++){
     const a=((k?-1:1)*t*14+i*118+11800+X+30+k*52)%(118*Math.ceil((w+60)/118))-30,b=y+(a-X)*slope
     box(a-3,b-1,7,3,ink);line(a,b,a+1,b+11,ink)
     if(id==='ski'){
      box(a-8,b+13,18,3,red);circle(a+4,b+6,3,white);box(a+1,b+8,6,7,red);box(a+5,b+15,2,6,ink);box(a-1,b+21,16,1,white)
     }else{
      box(a-13,b+9,27,18,ink);box(a-12,b+10,25,16,k?shine:red)
      for(let j=-1;j<=1;j++)box(a+j*8-3,b+12,7,8,'#25304c')
     }
    }
   }
  }
  if(id==='summit'){
   for(let i=0;i<4;i++){
    let x=travel(5,58,-16*i),y=Y+7+sin(4*t+i)
    circle(x,y-13,3,ink);box(x-4,y-17,8,3,red);box(x-3,y-10,6,7,i%2?near:red);box(x-6,y-11,4,8,ink)
    for(let j of [-1,1])line(x,y-3,x+j*3*sin(4*t+i),y+1,ink)
    line(x+4,y-9,x+7,y+1,ink)
    if(!i){box(x-4,y-31,1,25,ink);for(let j=0;j<14;j++)box(x-5-j,y-31+sin(4*t+j*.5)*2,1,8,red)}
   }
  }
  if(is('tram','redRail','gifts')){
   const x=travel(29,146),y=Y-36
   for(let j=0;j<3;j++){
    let a=x-j*46
    box(a,y,45,16,ink);box(a+1,y+1,43,13,id==='tram'?shine:red)
    box(a,y-2,43,3,white);box(a,y+10,44,3,near)
    for(let i=0;i<5;i++){box(a+3+i*8,y+3,6,6,ink);box(a+4+i*8,y+4,4,4,white);circle(a+5+i*8,y+16,2,ink)}
    if(id==='gifts')for(let i=0;i<3;i++){box(a+i*13,y-13,11,11,i%2?red:near);box(a+4+i*13,y-14,2,12,white)}
   }
   halo(x+44,y+10,16,'#ffce63c0')
  }
  if(group==='stars'){
   for(let i=0;i<6;i++){
    let a=(t*.31+i/6)%1,x=w+50-(w+99)*a,y=(v?170:9)+i*9+54*a
    if(id==='comet')line(x,y,x+32,y-32*54/(w+99),white)
    else{box(x-12,y,24,1,white);box(x-2,y-3,5,7,white);for(let j of [-1,1])box(x+8*j-4,y-2,8,5,'#68dbfe')}
    halo(x,y,9,'#fffabcdd');circle(x,y,1,white)
   }
  }
  if(is('beacon','hanok')){
   if(id==='beacon'){
    const a=cos(t*.95)
    for(let i=0;i<155;i++)box(X+i*a,Y-67-i*.1,1,1+i*.22,'rgba(255,242,166,'+(.35*(1-i/155))+')')
   }else for(let i of [-1,1]){
    let x=X+i*48+sin(t*1.8)*3
    line(X+i*48,Y-49,x,Y-29,ink);halo(x,Y-29,24,'#ff9f4199');oval(x,Y-29,6,9,red);oval(x,Y-29,3,8,white);box(x,Y-20,1,6,red)
   }
  }
  if(is('petals','regatta','palms','dawn','hanok','beacon')){
   for(let j=0;j<(id==='regatta'?4:1);j++){
    let a=travel(id==='petals'?8:13,44,(is('hanok','beacon','palms')?56:0)-j*76),b=Y+19+sin(t*2+j)*1.5-j*4
    for(let k=0;k<6;k++)box(a-23+k,b+k,46-k*2,1,k?ink:white)
    if(id==='petals'){
     circle(a,b-14,4,ink);box(a-4,b-11,9,11,red);limb(a-9,b-19,a+14*sin(t*2),b+9,1,near)
    }else{
     box(a,b-43,1,43,ink)
     for(let i=0;i<38;i++){box(a-i*.52,b-41+i,i*.52,1,j%2?red:white);box(a+2,b-36+i*.9,i*.37,1,shine)}
    }
    box(a-32,b+6,41,1,white)
   }
  }
  if(is('swifts','gulls','reeds','bats','harvest','dawn','pumpkins'))birds(id==='bats'?15:7)
  if(is('reeds','harvest')){
   for(let i=0;i<135;i++){
    let a=rnd()*w,b=Y+31+rnd()*12,d=sin(t*1.5+a*.047)*4+5,y=b-12-rnd()*24
    line(a,b,a+d,y,ground);limb(a+d,y,a+d*1.5,y-6,1,i%3?shine:white)
   }
  }
  if(is('balloons','love','wish','kite','post')){
   for(let j=0;j<(id==='wish'?27:id==='post'?1:4);j++){
    let a=(id==='wish'?travel(5,47,j*89):X+(j-1.5)*(v?37:68)+(v?12:61)*sin(t*.19))+6*sin(t*.8+j),b=Y-63+14*sin(t*.6+j*3)
    if(id==='wish'){
     b=Y-(t*10+j*43)%(Y+22);halo(a,b,18,'#ff962a99');box(a-4,b-6,9,12,red);box(a-3,b-5,7,9,white)
    }else if(id==='kite'){
     a=X+38*sin(t*.6+j*2);b-=j*10
     line(X,Y,a,b,ink);for(let i=-9;i<10;i++)box(a-9+Math.abs(i),b+i,19-2*Math.abs(i),1,i>0?red:white)
     for(let i=0;i<23;i++)box(a+sin(t*4-i*.36)*i*.28,b+9+i,2,1,red)
    }else if(id==='post'){
     const f=(t*.27)%1
     a=X+65*(1-f);b=Y-54-(1-f)*49
     box(a-10,b-6,21,12,white);line(a-10,b-6,a,b,red);line(a,b,a+10,b-6,red)
    }else{
     for(let i of [-1,1])line(a+10*i,b+8,a+3*i,b+25,ink)
     if(id==='love')heart(a,b-6,9)
     else for(let i=0;i<4;i++)oval(a,b,18-i*4,20,[red,white,shine,red][i])
     box(a-5,b+24,11,7,ink);box(a-4,b+25,9,3,light)
    }
   }
  }
  if(is('ghost','pumpkins')){
   for(let j=0;j<5;j++){
    let a=X+(j-2)*32,b=Y-9+sin(t*2+j)*4
    if(id==='pumpkins'){
     for(let i of [-1,1,0])oval(a+6*i,b,8,12,i?'#d64e1d':'#ff852d')
     box(a-2,b-15,4,5,ink);for(let i of [-1,1])circle(a+i*5,b,2,white)
     box(a-4,b+5,9,2,ink)
    }else{
     b-=28+17*sin(t+j);a+=13*sin(t+j)
     circle(a,b,9,'#fff4de');for(let i=-9;i<10;i++)box(a+i,b,1,10+2*sin(i+t*4),'#fff4de')
     for(let i of [-1,1])box(a+3*i,b-3,2,5,ink)
    }
   }
  }
  if(id==='sleigh'){
   const a=travel(23,95),b=Y-67+7*sin(t*1.4)
   box(a-14,b,29,9,red);box(a-15,b+10,34,2,white);circle(a,b-5,6,white);roof(a,b-9,7,red)
   for(let i=1;i<=2;i++){
    let x=a+31*i,y=b-6+4*sin(t*4+i)
    line(a+12,b+6,x,y,ink);oval(x,y,10,4,ink);circle(x+8,y-6,4,ink);circle(x+12,y-6,2,red)
    for(let k of [-1,1]){line(x+k*6,y,x+k*8+4*sin(t*5),y+9,ink);line(x+7,y-9,x+7+k*5,y-16,ink)}
   }
  }
  if(id==='fireworks')for(let i=0;i<6;i++){
   let f=(t*.41+i/6)%1,a=(X+i*107)%w,b=Y-(v?153:72)+17*sin(i)
   for(let j=0;j<42;j++){
    let r=(j%2?49:31)*Math.sin(f*1.58),dx=r*sin(j*2.4),dy=r*cos(j*2.4)
    g.globalAlpha=1-f**4;line(a+dx,b+dy+21*f*f,a+.84*dx,b+.84*dy+21*f*f,[white,'#ff7c93',shine][i%3]);circle(a+dx,b+dy+21*f*f,1,white)
   }
   g.globalAlpha=1
  }
  if(is('berrycake','buttertoast','feltcottage','orchard')){
   for(let i=0;i<6;i++){
    let a=X+sin(t*.77+i*2.4)*(v?64:135),b=Y-70+23*cos(t*1.25+i)
    for(let j of [-1,1])oval(a+3*j,b,1+I(3*Math.abs(sin(9*t+i))),3,i%2?white:'#ff94aa')
    box(a,b-2,1,6,ink)
   }
   if(id==='buttertoast'){const b=Y-61+sin(t*1.9)*3;box(X-10,b,21,12,'#f5ac38');box(X-10,b-3,21,11,'#ffff8a')}
  }
  if(id==='woolmoon'){
   for(let i=0;i<10;i++){
    let a=travel(5+i%4,65,91*i),b=Y-5-(i%3)*14+sin(t+i)*3
    for(let j=-2;j<=2;j++)circle(a+15*j,b,21-4*Math.abs(j),['#8d8ecb','#cac6e7','#fff0ea'][i%3])
   }
   for(let i=0;i<4;i++){
    let a=X+48*sin(i*2+1)+sin(t+i)*5,b=Y-56+16*sin(i*5)
    line(a-5,0,a,b,'#ffdf9277');limb(a-5,b,a+5,b,1,white);limb(a,b-7,a,b+7,1,white)
   }
  }
  if(snow||group==='spring'||group==='autumn'||is('love','post','fir','feltcottage','date')){
   for(let i=0;i<(snow?145:52);i++){
    let speed=9+rnd()*21,a=(rnd()*w+sin(t+i)*6+t*speed*.46+w)%w,b=(rnd()*h+t*speed)%h
    box(a,b,i%3?2:1,1,snow?'#fffaff':group==='autumn'?'#ff9139':'#ffe2e9')
    if(!snow)dot(a+sin(t*3+i)*2,b+1,group==='autumn'?red:'#ff9baf')
   }
  }
 }
  const scenes={...Object.fromEntries([...atlas.keys()].map(key=>[key,()=>panorama(key)])),pixelCastle:castle,pixelDrive:drive,pixelCamp:camp,pixelAirship:airship,pixelLagoon:lagoon,pixelPotion:potion,pixelPond:frogPond,pixelMine:mineRide,pixelPatrol:starPatrol,pixelBamboo:bambooRun,pixelBun:rabbitBakery,pixelSail:treasureSea,pixelShrine:foxShrine,pixelForge:emberSmith,pixelPilot:mailPilot,pixelDragon:hoardDragon,pixelBath:yuzuBath,pixelClaw:plushArcade}
  function paint(target,scene,tall,time,shade){
   const density=atlas.has(scene)||finePixels.some(p=>p.scene===scene)?2:1
   v=tall;w=(v?77:320)*density;h=(v?320:77)*density;s=5123;t=time
   if(!buffer)buffer=document.createElement('canvas')
   if(buffer.width!==w){buffer.width=w;buffer.height=h}
   g=buffer.getContext('2d')
   scenes[scene]()
   if(shade){
    const l=g.createLinearGradient(0,0,v?0:135*density,v?100*density:0)
    l.addColorStop(0,'#08091fe6');l.addColorStop(.64,'#0d0c26ce');l.addColorStop(1,'#12142c00')
    box(0,0,v?w:135*density,v?100*density:h,l)
    if(v&&atlas.has(scene)){
     const fade=g.createLinearGradient(0,430,0,567)
     fade.addColorStop(0,'#090b2200');fade.addColorStop(1,'#090b22d9')
     box(0,430,w,h-430,fade)
    }
   }
   target.save()
   target.imageSmoothingEnabled=false
   target.drawImage(buffer,0,0,w*6/density,h*6/density)
   target.restore()
  }
  function widget(target,item,tall,x,y,width){
   const {key,color,size}=item,clock=key==='CLOCK'
   const cols=clock?(tall?57:70):(tall?59:74)
   const rows=clock?24:5
   const unit=Math.min(size/rows,width/cols)
   g=target
   g.save()
   g.translate(Math.round(x),Math.round(y))
   g.scale(unit,unit)
   if(clock){
    const stamp=valueFor('CLOCK')
    digits(1,10,stamp.slice(0,5),2,'#100f27')
    digits(0,8,stamp.slice(0,5),2,'#fff8de')
    if(!tall)digits(58,15,stamp.slice(6,8),1,color)
    for(let j=0;j<3;j++)sprite(7*j,0,['.a.a.','aaaaa','aaaaa','.aaa.','..a..'],{a:j===2?'#ff798a':'#ff5367'})
   }else{
    const value=parseFloat(values[key])
    const n=Number.isFinite(value)?Math.round(Math.min(100,Math.max(0,value))):null
    tiny(0,0,key,'#fffbec')
    tiny(tall?44:59,0,n===null?'--':n+'%','#fffbec')
    const segments=tall?8:13
    for(let i=0;i<segments;i++)box(16+3*i,0,2,5,i<Math.ceil(segments*n/100)?color:'#66638398')
   }
   g.restore()
   return [cols*unit,rows*unit]
  }
  return {paint,widget,scenes}
})()
