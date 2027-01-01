// Motion is drawn in panel coordinates, before the clock, sensors and overlay.
const movingScenes=new Set(['rain','pixel3','lantern',...Object.keys(sceneEffects),...liveSeries.map(item=>item.scene),...atlasSeries.map(item=>item.scene),...pixelSeries.map(item=>item.scene)])
function hasMotion(theme){
 return !!theme&&!theme.image&&(theme.scene?movingScenes.has(theme.scene):!!presetEffect(theme))
}

// These factory backgrounds have no photo. Use their original palettes as
// the identifier so saved and renamed presets keep the same animation.
function presetEffect(theme){
 if(theme.bg==='#091934'&&theme.end==='#174f58')return auroraCurtain

}

// Composite the complete light field once. Fractional strip edges otherwise
// leave repeated seams in portrait mode and downscaled previews.
let curtainCanvas
function auroraCurtain(target,tall,t){
 const width=tall?154:640,height=tall?640:154
 if(!curtainCanvas)curtainCanvas=document.createElement('canvas')
 if(curtainCanvas.width!==width){curtainCanvas.width=width;curtainCanvas.height=height}
 const g=curtainCanvas.getContext('2d')
 g.clearRect(0,0,width,height)
 g.globalCompositeOperation='screen'
 for(let i=0;i<3;i++){
  const phase=t*.45+i*2.17
  const base=height*(tall?.34+i*.17:.46+i*.15)
  const length=tall?158:84
  for(let x=0;x<width;x++){
   const u=x/width
   const fold=6*u+phase
   const y=base+height*(.095*Math.sin(fold)+.046*Math.sin(fold*2.7-t*.61)+.015*Math.sin(fold*5))
   const depth=length*(.83+.18*Math.cos(fold*2.4)+.24*Math.sin(phase-u*8))
   const brightness=.29+.62*Math.sin(fold*.74+i)**2

   const light=g.createLinearGradient(0,y-depth,0,y+depth*.25)
   light.addColorStop(0,'#3654db00')
   light.addColorStop(.53,i===1?'#64baff26':'#21d49e28')
   light.addColorStop(.78,i===1?'#57a4df79':'#2be2ab91')
   light.addColorStop(.81,'#98ffe9a4')
   light.addColorStop(1,'#1ac29400')
   g.globalAlpha=brightness*(tall?.53:.64)
   g.fillStyle=light
   g.fillRect(x,0,1,height)
  }
 }
 target.globalCompositeOperation='screen'
 target.imageSmoothingEnabled=true
 target.drawImage(curtainCanvas,0,0,tall?462:1920,tall?1920:462)
}

// Only the window glass gets drops. The lower edge follows the table in each crop.
function rainMotion(g,tall,seconds){
 const pane=motionCrop(g,tall?'rain-portrait':'rain-landscape',0,0,g.canvas.width,g.canvas.height)
 const glass=tall?[[0,580],[462,580],[462,1350],[353,1345],[332,1250],[0,1250]]:
  [[0,0],[1610,0],[1610,290],[1460,280],[1270,315],[1260,375],[1120,410],[1090,462],[0,462]]
 g.beginPath()
 for(const [x,y] of glass)g.lineTo(x,y)
 g.closePath()
 g.clip()
 // The light behind the glass comes and goes as drops run down the pane.
 g.save()
 g.scale(3,3)
 const lights=tall?[[108,283],[61,332],[103,352]]:[[483,17],[405,45],[305,63]]
 for(const [i,[x,y]] of lights.entries()){
  const power=.5+.5*Math.sin(seconds*1.08+i)
  glow(g,x,y,43,'#ffb569',.12+.37*power)
  floorLight(g,seconds,x,y+47,10,38,'#ffab61',power)
 }
 g.restore()
 const width=tall?462:1610,height=tall?810:520
 const start=tall?550:-40
 const count=tall?94:151
 for(let i=0;i<count;i++){
  const x=(i*367.17+Math.sin(i*17)*43+width)%width
  const length=12+(i*19)%54
  const speed=34+(i*23)%69
  const y=start+((seconds*speed+i*113.3)%height)
  const alpha=(.12+(i%5)*.035)*Math.min(1,(y-start)/65,(start+height-y)/70)
  const streak=g.createLinearGradient(x,y-length,x,y)
  streak.addColorStop(0,'#d7eeff00')
  streak.addColorStop(1,'rgba(215,238,255,'+alpha+')')
  g.strokeStyle=streak
  g.lineWidth=1.35+(i%4)*.5
  g.beginPath()
  g.moveTo(x+Math.sin(i)*1.5,y-length)
  g.lineTo(x,y)
  g.stroke()
  g.fillStyle='rgba(232,247,255,'+alpha+')'
  g.fillRect(x-1,y,2,2.5)
  if(i%6===0){
   const px=x+Math.sin(y*.016+i)*3
   const radius=3.3+i%5*.64
   g.save()
   g.beginPath()
   g.ellipse(px,y,radius,radius*1.42,0,0,Math.PI*2)
   g.clip()
   g.globalAlpha=Math.min(1,alpha*2.4)
   g.drawImage(pane,px-16,y-21,32,42,px-radius,y-radius*1.42,2*radius,radius*2.84)
   g.fillStyle='rgba(177,224,255,'+alpha*.78+')'
   g.fillRect(px-radius,y-radius*1.42,2*radius,radius*2.84)
   g.restore()
   g.fillStyle='rgba(255,255,255,'+alpha*2.6+')'
   g.fillRect(px-1,y+radius*.83,2,2)
  }
 }
}

function lanternMotion(g,tall,seconds){
 const x=tall?225:438,y=tall?1300:300
 const flicker=.5+.25*Math.sin(seconds*3.8)+.16*Math.sin(seconds*8.2)+.09*Math.sin(seconds*13.1)
 g.save()
 g.scale(3,3)
 const [fx,fy]=tall?[74,471]:[142,142]
 floorLight(g,seconds,fx,fy,47,13,'#ffab4d',flicker)
 const [cx,cy]=tall?[84,289]:[394,54]
 mistBank(g,cx,cy,tall?58:121,38,seconds*.86,false)
 g.restore()
 g.translate(x,y)
 g.scale(1,.88)
 const glow=g.createRadialGradient(0,0,4,0,0,tall?183:208)
 glow.addColorStop(0,'rgba(255,223,143,'+(.14+.32*flicker)+')')
 glow.addColorStop(.27,'rgba(255,154,47,'+(.08+.21*flicker)+')')
 glow.addColorStop(1,'rgba(255,135,20,0)')
 g.globalCompositeOperation='screen'
 g.fillStyle=glow
 g.fillRect(-210,-210,420,420)
 g.translate(0,-10)
 g.scale(1,.9+flicker*.22)
 const flame=g.createRadialGradient(0,0,2,0,0,29)
 flame.addColorStop(0,'rgba(255,248,199,'+(.4+.42*flicker)+')')
 flame.addColorStop(1,'#ffb02400')
 g.fillStyle=flame
 g.fillRect(-30,-30,60,60)
 const tip=14*Math.sin(seconds*3.4)+7*Math.cos(seconds*4.7)
 const heat=g.createLinearGradient(0,20,0,-62)
 heat.addColorStop(0,'#fff5b9')
 heat.addColorStop(.45,'#ffbc4a')
 heat.addColorStop(1,'#ff730000')
 g.fillStyle=heat
 g.beginPath()
 g.moveTo(-13,16)
 g.quadraticCurveTo(-27,-11,tip,-46-22*flicker)
 g.quadraticCurveTo(27,-9,13,16)
 g.fill()
}

// Use the original sails as a sprite. The two photos have different hubs and angles.
const windmillParts=new Map()
function windmillMotion(g,tall,seconds){
 g.save()
 g.scale(3,3)
 const [cx,cy]=tall?[53,134]:[306,31]
 mistBank(g,cx,cy,tall?56:120,19,seconds*1.08,false)
 const [sx,sy]=tall?[55,354]:[452,118]
 glow(g,sx,sy,53,'#ffe292',.11+.34*Math.sin(seconds*.86)**2)
 if(tall)fallingWater(g,seconds,[[95,327,18,25]])
 else sunbeams(g,seconds,272,0,1.16,140,41)
 g.restore()
 const x=tall?351:1260,y=tall?675:78
 const sheet=picture(sheetImage(photos.pixel3,tall))
 if(!sheet)return
 let parts=windmillParts.get(tall)
 if(!parts||parts.sheet!==sheet){
  parts=windmillSprite(g,tall,x,y)
  parts.sheet=sheet
  windmillParts.set(tall,parts)
 }
 g.translate(x,y)
 g.drawImage(parts.backdrop,-104,-104)
 g.rotate(seconds*Math.PI/10)
 g.drawImage(parts.sails,-104,-104)
}

function windmillSprite(g,tall,x,y){
 const make=()=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=208
  const context=canvas.getContext('2d')
  context.translate(104,104)
  return context
 }
 const sails=make(),back=make()
 const source=make()
 source.drawImage(g.canvas,-x,-y)
 const blades=tall?[
  [[-87,-34],[-72,-62],[-10,-20],[-22,4]],
  [[5,-26],[44,-96],[69,-79],[25,-9]],
  [[26,-3],[90,32],[77,61],[10,23]],
  [[-8,29],[-45,99],[-71,85],[-26,11]]
 ]:[
  [[-73,-39],[-55,-66],[-7,-19],[-25,5]],
  [[-2,-17],[51,-77],[75,-59],[21,2]],
  [[19,6],[68,51],[47,78],[1,30]],
  [[-29,11],[-2,29],[-53,84],[-75,65]]
 ]
 const outline=new Path2D()
 for(const points of blades){
  points.forEach(([a,b],i)=>i?outline.lineTo(a,b):outline.moveTo(a,b))
  outline.closePath()
 }
 const spoke=new Path2D()
 const angle=tall ? .53 : .79
 for(let i=0;i<4;i++){
  const a=angle+i*Math.PI/2
  const dx=Math.cos(a),dy=Math.sin(a)
  spoke.moveTo(-dy*5,dx*5)
  spoke.lineTo(dx*34-dy*5,dy*34+dx*5)
  spoke.lineTo(dx*34+dy*5,dy*34-dx*5)
  spoke.lineTo(dy*5,-dx*5)
  spoke.closePath()
 }
 sails.save()
 sails.clip(outline)
 sails.drawImage(source.canvas,-104,-104)
 sails.restore()
 sails.save()
 sails.clip(spoke)
 sails.drawImage(source.canvas,-104,-104)
 sails.restore()
 sails.beginPath()
 sails.arc(0,0,8,0,Math.PI*2)
 sails.fillStyle='#392325'
 sails.fill()
 sails.fillStyle='#d99c64'
 sails.fillRect(-3,-3,6,6)
 // Restore the background under the original sails once, using the colors around
 // each silhouette. The roof edge and wall keep the sky from bleeding into them.
 back.lineWidth=6
 for(const path of [outline,spoke]){
  back.stroke(path)
  back.fill(path)
 }
 const size=208
 const background=source.getImageData(0,0,size,size)
 const mask=back.getImageData(0,0,size,size)
 const regions=new Uint8Array(size*size)
 const missing=[]
 for(let i=0;i<regions.length;i++){
  const a=i%size-104,b=Math.floor(i/size)-104
  const wallTop=tall?30:17
  const left=tall?-13:-12
  const right=tall?55:78
  const roofTop=tall?-19+Math.abs(a-18)*.94:-23+Math.abs(a-30)*.85
  if(b>=wallTop&&a>=left&&a<=right)regions[i]=a<(tall?32:36)?1:2
  else if(b>=roofTop&&b<wallTop&&a>=left-4&&a<=right+4)regions[i]=3
  else if(b>(tall?45:55)&&a<left)regions[i]=4
  if(mask.data[i*4+3]||!background.data[i*4+3])missing.push(i)
 }
 const data=background.data
 const near=[-1,1,-size,size]
 // Propagate nearby pixels into the masked area, then relax the seams.
 const known=new Uint8Array(regions.length).fill(1)
 for(const i of missing)known[i]=0
 let remaining=missing
 for(let pass=0;pass<64&&remaining.length;pass++){
  const pending=[]
  for(const i of remaining){
   let r=0,green=0,b=0,count=0
   for(const offset of near){
    const next=i+offset
    if(!known[next]||regions[next]!==regions[i])continue
    r+=data[next*4];green+=data[next*4+1];b+=data[next*4+2];count++
   }
   if(!count){pending.push(i);continue}
   data[i*4]=r/count;data[i*4+1]=green/count;data[i*4+2]=b/count
   known[i]=1
  }
  if(pending.length===remaining.length)break
  remaining=pending
 }
 for(let pass=0;pass<5;pass++){
  for(const i of missing){
   for(let channel=0;channel<3;channel++){
    let sum=data[i*4+channel],count=1
    for(const offset of near){
     if(!known[i+offset]||regions[i+offset]!==regions[i])continue
     sum+=data[(i+offset)*4+channel]
     count++
    }
    data[i*4+channel]=sum/count
   }
  }
 }
 for(let i=0;i<regions.length;i++)data[i*4+3]=mask.data[i*4+3]
 back.putImageData(background,0,0)
 return {sails:sails.canvas,backdrop:back.canvas}
}

function drawMotion(g,theme,tall,seconds){
 g.save()
 const scene=theme.scene
 if(!scene){

  presetEffect(theme)(g,tall,seconds)
 }else if(scene==='rain')rainMotion(g,tall,seconds)
 else if(scene==='lantern')lanternMotion(g,tall,seconds)
 else if(scene==='pixel3')windmillMotion(g,tall,seconds)
 else localEffect(g,scene,tall,seconds)
 g.restore()
}
