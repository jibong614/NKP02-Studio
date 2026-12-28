// The mixer follows the current Windows output device and its live app sessions.
let mixerRefresh=null
function musicPage(){
 page.innerHTML=`<div class="shelf">
 <div class="card nowPlaying">
  <div class="cardHead"><h3>현재 재생 중</h3><button class="mini" id="musicModeBtn">음악 테마 적용</button></div>
  <div class="musicInfo"><img id="musicCover" alt="" hidden><div class="grow"><b id="musicTitle"></b><p id="musicArtist"></p></div></div>
  <div class="flow musicButtons">
   <button data-command="prev">이전 곡</button>
   <button data-command="toggle" class="prime">재생 / 일시정지</button>
   <button data-command="next">다음 곡</button>
  </div>
  <p>Windows에서 현재 선택된 미디어 세션을 제어합니다.</p>
 </div>
 <div class="card"><div class="cardHead"><h3>앱별 음량</h3><button id="refreshMixer" class="mini">새로고침</button></div>
  <div id="mixerList"></div>
  <p id="mixerMessage">기본 출력 장치의 앱 목록을 읽는 중입니다.</p>
 </div>
 </div>`
 $('musicModeBtn').onclick=()=>musicMode()
 $('refreshMixer').onclick=()=>post('mixer')
 for(const b of page.querySelectorAll('[data-command]'))b.onclick=()=>post('musicAction|'+b.dataset.command)
 refreshMusic()
 post('song')
 post('mixer')
 clearInterval(mixerRefresh)
 mixerRefresh=setInterval(()=>{
  if(view!=='music'){clearInterval(mixerRefresh);mixerRefresh=null;return}
  if(!document.querySelector('#mixerList input:active'))post('mixer')
 },2200)
}
function refreshMusic(){
 if(!$('musicTitle'))return
 $('musicTitle').translate=!track
 $('musicTitle').textContent=track||'재생 중인 곡이 없습니다'
 $('musicArtist').textContent=artist||''
 const image=$('musicCover')
 image.hidden=!album
 if(album&&image.src!==album)image.src=album
}
function updateMixer(items){
 const list=$('mixerList')
 if(!list||list.querySelector('input:active'))return
 const seen=new Set()
 for(const item of items){
  const [id,label,level,muted]=item.split(',')
  if(!/^\d+$/.test(id))continue
  seen.add(id)
  let row=$('session'+id)
  if(!row){
   row=document.createElement('div')
   row.className='audioRow'
   row.id='session'+id
   row.innerHTML='<b></b><input type="range" min="0" max="100" step="1"><output></output><button class="mini"></button>'
   const slider=row.querySelector('input'),muteButton=row.querySelector('button')
   slider.oninput=()=>{
    row.querySelector('output').textContent=slider.value+'%'
    post('volume|'+id+'|'+slider.value+'|-1')
   }
   muteButton.onclick=()=>post('volume|'+id+'|-1|'+(muteButton.dataset.muted==='1'?0:1))
   list.append(row)
  }
  const name=decodeURIComponent(label)
  row.querySelector('b').textContent=name
  row.querySelector('input').setAttribute('aria-label',name+' 음량')
  row.querySelector('input').value=level
  row.querySelector('output').textContent=level+'%'
  const button=row.querySelector('button')
  button.dataset.muted=muted
  button.classList.toggle('active',muted==='1')
  button.textContent=muted==='1'?'소리 켜기':'음소거'
 }
 for(const row of [...list.children])if(!seen.has(row.id.slice(7)))row.remove()
 $('mixerMessage').textContent=seen.size?'기본 출력 장치의 앱별 음량입니다.':'오디오 세션이 없습니다. 앱에서 소리를 재생해 보세요.'
}
chrome.webview.addEventListener('message',e=>{
 if(e.data.startsWith('mixer|'))updateMixer(e.data.split('|').slice(1))
 if(e.data.startsWith('mixerError|')&&$('mixerMessage'))$('mixerMessage').textContent='오디오 장치를 확인하세요.'
 if(e.data.startsWith('music|'))refreshMusic()
})
