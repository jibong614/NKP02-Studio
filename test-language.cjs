const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const source=['languages','locale'].map(file=>fs.readFileSync('ui/'+file+'.js','utf8')).join('\n')
const data=new Map()
function launch(os){
 const select={},root={},messages=[]
 const context={window:{windowsLanguage:os,chrome:{webview:{postMessage:m=>messages.push(m)}}},
  document:{body:{nodeType:0},documentElement:root,getElementById:()=>select},
  Node:{TEXT_NODE:3,ELEMENT_NODE:1},MutationObserver:class{observe(){}},
  localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},tick(){}}
 vm.runInNewContext(source+'\nstudioLocale.bind()',context)
 return {select,root,messages,choose(value){select.value=value;select.onchange()}}
}
for(const [os,locale] of Object.entries({'ko-KR':'ko-KR','ja-JP':'ja-JP','en-GB':'en-US','zh-TW':'zh-CN','zh-CN':'zh-CN','fr-FR':'en-US'})){
 const app=launch(os)
 assert.equal(app.root.lang,locale)
 assert.equal(app.select.value,'auto')
 assert.equal(app.messages.at(-1),'language|'+locale.slice(0,2))
}
launch('ko').choose('ja')
const next=launch('zh')
assert.equal(next.root.lang,'ja-JP')
assert.equal(next.select.value,'ja')
next.choose('auto')
assert.equal(next.root.lang,'zh-CN')
assert.equal(launch('ko').root.lang,'ko-KR')
console.log('System language, fallback, override persistence and automatic mode OK')
