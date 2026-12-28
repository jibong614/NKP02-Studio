const $=id=>document.getElementById(id),post=s=>chrome.webview.postMessage(s)
let temporarySettings=null
const temporaryKeys=new Set(['layout','facing','lastSource','lastItem','progress','nkHud','prefs2','queue','lastWindow','splitSettings'])
function save(key,value){
 if(temporarySettings&&temporaryKeys.has(key))temporarySettings.set(key,structuredClone(value))
 else localStorage.setItem(key,JSON.stringify(value))
}
function read(key,fallback){
 if(temporarySettings?.has(key))return structuredClone(temporarySettings.get(key))
 return JSON.parse(localStorage.getItem(key)||'null')??fallback
}
const panelStats={port:'',fps:'',kb:''}
const paths={pin:'M8 3h8l-1 7 4 5H5l4-5zM12 15v7',hide:'M3 14v6h18v-6M12 3v12m-5-5 5 5 5-5',cam:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',cursor:'M4 3l6 17 3-7 7-3z',screen:'M2 4h20v13H2zM12 17v4m-5 0h10',region:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M8 8h8v8H8z',youtube:'M5 5h14q3 0 3 4v6q0 4-3 4H5q-3 0-3-4V9q0-4 3-4M10 9l5 3-5 3z',file:'M3 5h7l2 3h9v12H3z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2'}
function icons(){document.querySelectorAll('[data-i]').forEach(b=>{b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24"><path d="'+paths[b.dataset.i]+'"/></svg>');b.removeAttribute('data-i')})}
let cfg=read('layout',{mode:1,x:50,y:50,zoom:100,fps:30,mouse:1,flip:0}),tab='screen',source='clock',q=read('queue',[]),index=-1,repeat=read('repeat','all'),shuffle=read('shuffle',false),muted=read('mute',true),to,drag,playing=null,pending=null
if(!read('fps30v1',false)){cfg.fps=30;save('fps30v1',true)}
function ratioLabel(){
 const lock=$('ratio').checked;save('lockRatio',lock);$('dragBtn').textContent=lock?'비율 드래그':'자유 드래그'
}
function note(s){$('note').textContent=$('toast').textContent=s;$('toast').hidden=false;clearTimeout(to);to=setTimeout(()=>$('toast').hidden=true,3800)}
paths.video=paths.youtube
let portrait=false,currentArea=null
function turn(n){window.markManual?.();post('turn|'+n+'|'+(source=='screen'?'screen':'panel'))}
function orientation(vertical){
 portrait=vertical;document.body.classList.toggle('portrait',vertical)
 $('wide').classList.toggle('active',!vertical);$('tall').classList.toggle('active',vertical)
 if(tab=='region'||tab=='screen')show(tab,false)
}
paths.window='M3 4h18v16H3zM3 9h18M7 6.5h.1M10 6.5h.1'
const tabs={screen:'확장 모니터',region:'영역 선택',window:'창 캡처',video:'영상',clock:'시계'}
for(let k in tabs)$('tabs').innerHTML+='<button id="t'+k+'" data-i="'+k+'" onclick="show(\''+k+'\')">'+tabs[k]+'</button>'
;['전체 보기','꽉 채우기','가로 맞춤'].forEach((a,i)=>$('modes').innerHTML+='<button onclick="cfg.mode='+i+';editLayout()">'+a+'</button>')
for(let [k,label] of Object.entries({y:'상하',x:'좌우',zoom:'확대'}))$('sliders').innerHTML+='<div class=row><label>'+label+'</label><input type=range id='+k+' min='+(k=='zoom'?100:0)+' max='+(k=='zoom'?300:100)+' oninput="cfg[this.id]=+this.value;editLayout()"><output id="out'+k+'"></output></div>'
function sync(now=false){save('layout',cfg);for(let k of ['x','y','zoom']){$(k).value=cfg[k];$('out'+k).value=cfg[k]+'%'}
for(let k of ['mouse','flip'])$(k).classList.toggle('active',!!cfg[k]);$('fps').value=cfg.fps
Array.from($('modes').children).forEach((b,i)=>b.classList.toggle('active',i==cfg.mode))
cancelAnimationFrame(sync.pending);const submit=()=>post(['settings',cfg.mode,cfg.x,cfg.y,cfg.zoom,cfg.fps,cfg.flip,cfg.mouse].join('|'));if(now)submit();else sync.pending=requestAnimationFrame(submit)}
function mediaKey(item){
 if(!item)return ''
 if(item.path)return 'file:'+item.path.replaceAll('/','\\').toLowerCase()
 return item.list?'list:'+item.list:'yt:'+item.id
}
function layoutOf(value=cfg){
 return {mode:clamp(value.mode,0,2),x:clamp(value.x,0,100),y:clamp(value.y,0,100),zoom:clamp(value.zoom,100,300)}
}
let playlistVideo=''
function layoutTarget(){return pending||playing||q[0]}
function trackLayout(key){
 if(!key)return null
 return q.find(item=>item.id===key&&item.layout)?.layout||
  q.find(item=>item.trackLayouts?.[key])?.trackLayouts[key]
}
function selectPlaylistVideo(id){
 if(!playing?.list||!/^[-\w]{11}$/.test(id)||playlistVideo===id)return
 playlistVideo=id
 const layout=trackLayout(id)
 if(layout)Object.assign(cfg,layoutOf(layout))
 else if(playing.layout)Object.assign(cfg,layoutOf(playing.layout))
 else Object.assign(cfg,{mode:1,x:50,y:50,zoom:100})
 sync(true)
}
function rememberLayout(){
 if(temporarySettings)return
 const key=mediaKey(layoutTarget())
 if(!key)return
 const layout=layoutOf()
 const target=layoutTarget()
 const videoId=target?.id||playlistVideo
 for(const item of q){
  if(mediaKey(item)===key){
   if(target.list&&videoId){
    item.trackLayouts??={}
    item.trackLayouts[videoId]=layout
   }else item.layout=layout
  }
  if(videoId&&item.id===videoId)item.layout=layout
  if(videoId&&item.trackLayouts?.[videoId])item.trackLayouts[videoId]=layout
 }
 save('queue',q)
}
function loadVideoLayout(item,previous=false){
 if(!item)return
 const layout=trackLayout(item.id)||item.layout||q.find(x=>mediaKey(x)===mediaKey(item)&&x.layout)?.layout
 Object.assign(cfg,layout?layoutOf(layout):previous?layoutOf():{mode:1,x:50,y:50,zoom:100})
 sync(true)
}
function editLayout(){
 window.markManual?.()
 rememberLayout()
 sync()
}
function move(v){cfg.y=v;editLayout()}
function setting(k){window.markManual?.();cfg[k]=1-cfg[k];sync()}
function reset(){Object.assign(cfg,{x:50,y:50,zoom:100,mode:1});editLayout()}
function savePreset(){save('preset',layoutOf());note('공통 배치를 저장했습니다.')}
function loadPreset(){
 const preset=read('preset',null)
 if(!preset)return note('저장한 공통 배치가 없습니다.')
 Object.assign(cfg,layoutOf(preset))
 editLayout()
}
function toggleTop(){let t=$('topBtn').classList.toggle('active');save('alwaysTop',t);post('top|'+Number(t))}
$('screen').onpointerdown=e=>{if(tab!='video'||view!=='video')return;drag=[e.clientX,e.clientY,cfg.x,cfg.y];e.target.setPointerCapture(e.pointerId)}
$('screen').onpointermove=e=>{if(drag){for(let [k,d,i] of [['x',e.clientX,0],['y',e.clientY,1]])cfg[k]=Math.max(0,Math.min(100,Math.round(drag[i+2]-(d-drag[i])/3)));editLayout()}}
$('screen').onlostpointercapture=()=>drag=null
let currentWindow=null
let windowChoices=[]
function listWindows(){
 const target=$('windowList')
 if(!target)return
 const selected=target.value||currentWindow?.handle
 target.replaceChildren(new Option('표시할 창을 선택하세요',''))
 for(const item of windowChoices){
  const option=new Option(item.name,item.handle)
  option.translate=false
  target.add(option)
 }
 if(windowChoices.some(item=>item.handle===selected))target.value=selected
 $('captureWindow').disabled=!target.value
}
function chooseWindow(){
 const selected=$('windowList').value
 if(!selected)return
 window.markManual?.()
 window.revealSource?.()
 mediaLoading=false
 post('window|'+selected)
}
function windowPage(h){
 h.innerHTML=`<div class="bar"><h3 class="grow">창 캡처</h3><button onclick="post('windows')">새로고침</button></div>
 <div class="row"><select class="grow" id="windowList" aria-label="캡처할 창"><option value="">창 목록을 읽는 중…</option></select>
 <button id="captureWindow" class="prime" disabled>창 표시</button></div>
 <p class="hint" id="windowStatus">창이 가려져도 계속 표시합니다. 최소화하면 마지막 화면을 유지합니다.</p>
 <div class="row"><label>화면 맞춤</label><select id="windowFit"><option value="0">전체 보기</option><option value="1">꽉 채우기</option><option value="2">가로 맞춤</option></select></div>`
 $('windowList').onchange=e=>$('captureWindow').disabled=!e.target.value
 $('captureWindow').onclick=chooseWindow
 $('windowFit').value=cfg.mode
 $('windowFit').onchange=e=>{cfg.mode=+e.target.value;sync()}
 listWindows()
 post('windows')
}
function show(t,activate=true){if(activate)window.markManual?.();tab=t;for(let k in tabs)$('t'+k).classList.toggle('active',k==t)
document.querySelector('.grid').classList.toggle('media',t=='video')
document.body.classList.toggle('video',t=='video')
if(activate&&(t=='region'||t=='video'))post('cancelWait');let h=$('tools')
if(t=='screen'||t=='clock'){
 if(activate){mediaLoading=false;window.revealSource?.();post(t)}
 h.innerHTML=t=='screen'?'<div class=bar><h3 class=grow>확장 디스플레이</h3><button class=bare onclick="post(&quot;displaySettings&quot;)">Windows 설정 ↗</button></div>'+(source=='waiting'?'<div class="row waiting"><span class=grow><b>연결 대기 중</b>　자동 연결되지 않으면 Win + P에서 확장을 선택하세요.</span><button onclick="post(&quot;clock&quot;)">대기 취소</button></div>':'')+'<div class=diagram><div>주 모니터</div><div>NKP02　'+(portrait?'462 × 1920':'1920 × 462')+'</div></div><div class=hint>시계 · 영역 · 영상으로 전환하면 주 모니터만 표시됩니다.<br> 창 이동은 <b>Win + Shift + →</b> 로 옮기세요.<br>주 화면으로 돌아오려면 <b>Win + Shift + ←</b> 를 누르세요.</div>':'<h3>실시간 시계</h3><p class=hint>PC 시간과 날짜를 표시합니다. 아래 막대는 1분마다 채워집니다.</p><div class=row><button onclick="post(\'tray\')">트레이로 보내기</button></div>'
}else if(t==='window'){
 windowPage(h)
}else if(t=='region'){
 h.innerHTML='<div class=bar><h3 class=grow>캡처 영역</h3><label style="display:flex;align-items:center;font-size:13px;color:var(--a)"><input style="accent-color:var(--a)" type=checkbox id=ratio onchange="ratioLabel()">'+(portrait?'462 × 1920':'1920 × 462')+' 비율 고정</label><label style="display:flex;align-items:center;font-size:13px"><input type=checkbox id=autoMin onchange="save(&quot;autoMin&quot;,this.checked)"> 선택 후 최소화</label></div><div class=row><button class="prime grow" id=dragBtn onclick="pick(0,0)">자유 드래그</button><button class=grow onclick="post(\'last\')">마지막 영역</button></div><div class=row>'+[[1920,462],[462,1920]].map(([w,h])=>'<button class=grow onclick="pick('+w+','+h+')">'+w+' × '+h+'</button>').join('')+'</div><p class=hint>영역 크기를 바꿔도 위에서 선택한 가로·세로 방향을 유지합니다. Esc로 취소합니다.<br>한 모니터 안에서만 선택할 수 있고, 겹친 창도 함께 보입니다.</p>'

 $('autoMin').checked=read('autoMin',false);$('ratio').checked=read('lockRatio',true);ratioLabel()
}else{
 h.innerHTML='<div class=bar><h3 class=grow>재생목록 <small id=queueCount></small></h3><select id=repeat onchange="loopChange(this.value)"><option value=all>전체 반복</option><option value=one>한 항목 반복</option><option value=off>반복 안 함</option></select><button id=shuffle onclick="shuffle=!shuffle;save(&quot;shuffle&quot;,shuffle);this.classList.toggle(&quot;active&quot;,shuffle)">랜덤</button></div>'+
 '<div class=row><input type=url id=url aria-label="YouTube 링크" class=grow placeholder="YouTube 영상 또는 재생목록 URL"><button class=prime onclick="addURL()">추가</button><button onclick="post(&quot;browse&quot;)">＋ 영상 파일</button></div>'+
 '<div class="row transport"><button title="이전 항목" onclick="step(-1)">◀</button><button class="grow prime" id=playBtn onclick="pause()">재생</button><button title="다음 항목" onclick="step(1)">▶</button><span id=playback></span><button id=mute onclick="mute()">음소거</button><button onclick="browser()">웹 열기</button></div><div id=queue></div>'
 $('repeat').value=repeat;$('shuffle').classList.toggle('active',shuffle);$('mute').classList.toggle('active',muted)
 if($('url'))$('url').onkeydown=e=>{if(e.key=='Enter')addURL()}
 renderQueue()}}

function pick(w,h){mediaLoading=false;window.markManual?.();post('pick|'+w+'|'+h+'|'+Number(!w&&!h&&read('lockRatio',true)))}
function parse(s){let u=new URL(s.trim()),host=u.hostname.replace(/^(www\.|m\.|music\.)/,'')
 if(!['youtu.be','youtube.com'].includes(host))throw Error()
 let list=u.searchParams.get('list')||'',id=u.searchParams.get('v')||u.pathname.split('/')[host=='youtu.be'?1:2]||''
 if(list&&!/^[\w-]{2,160}$/.test(list)||!list&&!/^[\w-]{11}$/.test(id))throw Error()
 return {id:list?'':id,list,title:(list?'목록  ':'영상  ')+(list||id)}}
function addURL(){try{let item=parse($('url').value);$('url').value='';add(item)}catch{note('유효한 YouTube 영상 또는 재생목록 링크를 붙여 넣어 주세요.')}}
function browser(){try{let item=$('url').value?parse($('url').value):pending||q[index]||q.find(i=>!i.path);if(!item||item.path)throw Error();post('browser|https://www.youtube.com/'+(item.list?'playlist?list='+item.list:'watch?v='+item.id))}catch{note('먼저 YouTube 링크를 입력하세요.')}}
function add(item){
 q.push(item)
 save('queue',q)
 if(!playing&&!pending){
  pending=item
  loadVideoLayout(item)
 }
 if(playing)loopChange(repeat)
 renderQueue()
 note(playing?'재생목록에 추가했습니다.':'목록에 추가했습니다. 재생을 누르면 패널로 전송합니다.')
}
function renderQueue(){
 const box=$('queue')
 if(!box)return
 const scroll=box.scrollTop
 box.replaceChildren()
 if(!q.length){
  box.innerHTML='<div class="emptyQueue"><b>재생목록이 비어 있습니다</b><small>YouTube 링크나 영상 파일을 추가하세요.</small></div>'
 }
 q.forEach((item,i)=>{
  const row=document.createElement('div')
  row.className='row'+(item===(pending||playing)?' selected':'')
  const btn=(text,title,action,wide=false)=>{
   const b=document.createElement('button')
   b.className='bare'+(wide?' grow':'')
   b.textContent=text;b.title=title;b.setAttribute('aria-label',title)
   b.onclick=action;row.append(b)
   return b
  }
  const title=btn(item.title,item.title,()=>play(i),true)
  if(item.path)title.translate=false
  const tag=document.createElement('span')
  tag.className='mediaTag';tag.textContent=item.path?tr('파일'):item.list?'목록':'YT'
  title.prepend(tag)
  if(item.list&&item===playing){
   btn('‹','이전 곡',()=>post('control|prev'))
   btn('›','다음 곡',()=>post('control|next'))
  }
  const moveItem=delta=>{q.splice(i+delta,0,q.splice(i,1)[0]);changed()}
  btn('↑','위로 이동',()=>moveItem(-1)).disabled=i===0
  btn('↓','아래로 이동',()=>moveItem(1)).disabled=i===q.length-1
  btn('×','목록에서 삭제',()=>{
   if(pending===item)pending=null
   if(playing===item){post('clock');playing=null}
   q.splice(i,1);changed()
  })
  box.append(row)
 })
 box.scrollTop=scroll
 if($('queueCount'))$('queueCount').textContent=String(q.length)
 playbackLabel()
}
function playbackLabel(){
 if(!$('playback'))return
 const state=read('progress',[0,0,0])
 const sec=Math.floor(state[0]||0)
 const time=[Math.floor(sec/60),sec%60].map(v=>String(v).padStart(2,'0')).join(':')
 $('playback').textContent=playing?time:''
 $('playBtn').textContent=!playing||pending||state[2]?'재생':'일시정지'
 $('playBtn').disabled=!q.length
 $('mute').textContent=muted?'소리 켜기':'음소거'
}
function changed(){index=q.indexOf(playing);if(playing)loopChange(repeat);save('queue',q);renderQueue()}
function looping(){return repeat=='one'||(repeat=='all'&&q.length==1)}
function loopChange(s){repeat=s;save('repeat',s);post('control|loop'+Number(looping()))}
let mediaLoading=false
function play(i,resume=false,manual=true,restoring=null){
 if(!q[i])return note('재생할 항목을 추가하세요.')
 if(manual&&!resume){
  window.markManual?.()
  window.revealSource?.()
 }
 pending=null
 index=i
 playing=q[i]
 playlistVideo=''
 mediaLoading=true
 if(!restoring){
  loadVideoLayout(playing,resume)
  if(!playing.layout&&!temporarySettings)rememberLayout()
 }
 const [sec,n,paused]=restoring||(resume?read('progress',[0,0,0]):[0,0,0])
 save('lastItem',playing)
 save('progress',[sec,n,paused])
 const request=playing.path?['local',playing.path,sec,paused]:['youtube',playing.id,playing.list,+looping(),+muted,sec,n,paused]
 post(request.join('|'))
 renderQueue()
}
function step(d,auto=false){if(!q.length)return note('목록이 비어 있습니다.')
 if(auto&&repeat=='one')return play(index,false,false)
 if(auto&&index==q.length-1&&repeat=='off'){playing=null;index=-1;renderQueue();post('clock');return note('재생목록 종료')}
 let i=index<0?0:(index+d+q.length)%q.length
 if(shuffle&&(!auto||repeat!='off')&&q.length>1&&index>=0)i=(index+1+Math.floor(Math.random()*(q.length-1)))%q.length
 play(i,false,!auto)}
function pause(){if(pending&&q.includes(pending))play(q.indexOf(pending));else if(!playing)play(0);else post('control|pause')}
function mute(){muted=!muted;save('mute',muted);$('mute').classList.toggle('active',muted);post('control|mute');playbackLabel()}
document.onkeydown=e=>{if(e.target.closest('dialog')||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
 if(e.target.tagName==='BUTTON'&&e.code==='Space')return
 if(e.repeat&&['F8','F9','Space'].includes(e.code))return
 if(e.key=='F8')post('send');else if(e.key=='F9')pick(0,0);else if(e.code=='Space'&&(playing||pending))pause();else return;e.preventDefault()}
chrome.webview.addEventListener('message',e=>{let [k,a,b,c,d]=e.data.split('|')
 if(k==='windows'){
  const list=e.data.split('|').slice(1)
  windowChoices=[]
  for(let i=0;i+1<list.length;i+=2)windowChoices.push({handle:list[i],name:decodeURIComponent(list[i+1])})
  listWindows()
 }
 if(k==='windowStatus'&&$('windowStatus'))$('windowStatus').textContent=a
 if(k==='resumeWindow'){
  const target=read('lastWindow',null)
  if(target)post('window|'+target.handle+'|'+encodeURIComponent(target.name))
 }
 if(k=='orientation'){orientation(a=='1');save('facing',[+a,+b])}
 if(k==='track'&&!mediaLoading)selectPlaylistVideo(a)
 if(k=='progress'&&playing&&!mediaLoading){save('progress',[+a,+b,+c]);playbackLabel()}
 if(k=='sending')save('sendEnabled',a=='1')
 if(k=='resume'){
 const item=read('lastItem',null),i=q.findIndex(v=>item&&(item.path?v.path==item.path:!v.path&&v.id==item.id&&v.list==item.list))
 if(i>=0){show('video',false);play(i,true)}else post('clock')
 }if(k=='fallback')show('clock',false);if(k=='img')$('screen').src='data:image/jpeg;base64,'+a
 if(k=='source'){
 if(mediaLoading&&a==='clock')return
 if(a==='file'||a==='youtube')mediaLoading=false
 if(a==='window'){
  currentWindow={handle:c,name:b}
  save('lastWindow',currentWindow)
  if(view==='display'&&tab!=='window')show('window',false)
  if($('windowStatus'))$('windowStatus').textContent='창 캡처 중'
 }else currentWindow=null
 if(a==='region'&&c)currentArea=c.split(',').map(Number)
 $('name').translate=!['file','window'].includes(a);$('name').title=b;$('name').textContent=window.currentThemeName?.()||b;let wasWaiting=source=='waiting';source=a;
 if(b!='영역 확인 중')save('lastSource',a=='waiting'?'screen':a)
 if(a=='waiting'||(wasWaiting&&a=='screen'))show('screen',false)
 if(wasWaiting&&a=='clock'&&tab=='screen')show('clock',false)
 if(a=='region'&&tab!='region')show('region',false);if(a=='region'&&read('autoMin',false)&&!temporarySettings&&d!=='preset')post('minimize');if(a=='screen'&&tab!='screen')show('screen',false);if(!['file','youtube'].includes(a)){playing=null;index=-1;renderQueue()}}
 if(k=='stats'){
 if($('send').className==='prime'){
  $('status').textContent='전송 중';$('status').classList.add('live')
  $('send').className='stop';$('send').textContent='전송 중지'
 }
 Object.assign(panelStats,{port:c,fps:a,kb:b})
 $('stats').textContent=c+' · '+a+' FPS · '+b+' KB'
}
 if(k=='on'||k=='off'){let on=k=='on';Object.assign(panelStats,{port:on?a:'',fps:'',kb:''});$('status').textContent=on?'전송 중':'미리보기';$('status').classList.toggle('live',on);$('send').textContent=on?'전송 중지':'전송 시작';$('send').className=on?'stop':'prime';$('stats').textContent='1920 × 462'}
 if(k=='file')add({path:a,title:a.split('\\').pop()})
 if(k=='end'&&playing&&!mediaLoading)step(1,true)
 if(k=='mediaError'){mediaLoading=false;playing=null;index=-1;renderQueue();note(a);window.presetFailed?.()}
 if(k=='note')note(a)})
icons()
const lastMode=read('lastSource','clock'),facing=read('facing',[0,0]),above=read('alwaysTop',false)
orientation(!!facing[0]);show(['file','youtube'].includes(lastMode)?'video':lastMode,false)
$('topBtn').classList.toggle('active',above)
sync(true)
post(['ready',+read('sendEnabled',true),...facing,+above,lastMode].join('|'))

