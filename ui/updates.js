// The startup notice and Settings share the same download state.
const studioUpdates=(()=>{
 const notice=$('updateNotice')
 let state='idle',tag='',percent=0,dismissed=false
 function render(){
  const busy=['checking','downloading','installing'].includes(state)
  const available=['available','invalid','downloadFailed'].includes(state)
  const text={
   idle:'',checking:'업데이트 확인 중',current:'최신 버전을 사용 중입니다.',
   available:'새 버전이 있습니다.',downloading:'업데이트 다운로드 중',
   installing:'설치 후 Studio가 다시 시작됩니다.',
   failed:'업데이트를 확인하지 못했습니다. 네트워크를 확인하세요.',
   invalid:'설치 파일을 검증하지 못했습니다. 다시 다운로드하세요.',
   downloadFailed:'다운로드에 실패했습니다. 다시 시도하세요.',
   development:'설치된 Studio에서 업데이트할 수 있습니다.'
  }
  const label=state==='available'?'지금 업데이트':available?'다시 시도':'업데이트 확인'
  const status=text[state]+(state==='downloading'?' '+percent+'%':'')
  const title=tag?'Studio '+window.studioVersion+' → '+tag:'Studio '+window.studioVersion
  notice.hidden=dismissed||!tag
  const settings=$('updateSettings')
  for(const box of [notice,settings]){
   if(!box)continue
   box.querySelector('b').textContent=title
   box.querySelector('p').textContent=status
   const button=box.querySelector('.updateAction')
   button.disabled=busy||state==='development'
   button.classList.toggle('prime',available)
   button.textContent=label
   const progress=box.querySelector('progress')
   progress.hidden=state!=='downloading'
   progress.value=percent
  }
 }
 function act(){
  const install=!!tag
  dismissed=false
  post(install?'installUpdate':'checkUpdate')
 }
 notice.querySelector('.updateAction').onclick=act
 $('updateLater').onclick=()=>{dismissed=true;notice.hidden=true}
 chrome.webview.addEventListener('message',event=>{
  if(!event.data.startsWith('update|'))return
  const [,next,version,value]=event.data.split('|')
  if(next==='available'||next==='invalid'||next==='downloadFailed')dismissed=false
  state=next
  tag=version
  percent=Number(value)
  render()
 })
 return {bind(){
  $('updateSettings').querySelector('.updateAction').onclick=act
  render()
 }}
})()
