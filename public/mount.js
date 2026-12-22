// Interaction study only. The native page owns all vertical scrolling.
(()=>{
const q=new URLSearchParams(location.search)
if(q.has('embedded'))return
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const names=[["B 端设备", "B2B Equipment", "晶圆破碎机 / 业务手提箱 / 卧式与立式高精度柜", "Wafer Crusher / Business Case / Precision Cabinets"], ["消费电子 CMF", "Consumer Electronics CMF", "耳机 / 手表", "Headphones / Smartwatches"], ["AI 产品", "AI Products", "演练系统 / 移动应用 / 设计工具", "Rehearsal systems / Mobile apps / Design tools"], ["儿童与宠物", "Kids & Pets", "儿童餐具 / 宠物玩具", "Tableware / Pet toys"], ["概念产品", "Concept Products", "智能硬件 / 穿戴辅具 / 饮水辅助", "Smart hardware / Wearable aids / Drinking aids"]]
let panels=[],views=[],current=-1,hoverTimer=0,hoverIndex=-1,ignoreUntil=0,anchor=null
let resizing=false,settleTimer=0,exitFrom=-1,resizeTimer=0,lastMove=null,initialized=false
const style=document.createElement('style')
style.textContent=`
.category-study:nth-child(2) .daima-work-panel__media-layer{transition:filter .26s ease,scale .29s ease}
.category-study:nth-child(2).exploring .daima-work-panel__media-layer{filter:blur(22px) brightness(.68);scale:1.09}
@media(prefers-reduced-motion:reduce){.category-study:nth-child(2) .daima-work-panel__media-layer{transition:none!important}}
.category-study .daima-work-panel__category{text-transform:none;line-height:1.45}
@media(max-width:640px){.category-study .daima-work-panel__title-line{font-size:clamp(23px,7.5vw,32px)}.category-study .daima-work-panel__title-line:lang(en){font-size:clamp(17px,5.6vw,27px)}}
.category-study.exploring:not(:first-child) .daima-work-panel__media-layer{filter:blur(18px) brightness(.67);scale:1.08}
.category-study .daima-work-panel__media-layer{transition:filter .26s ease,scale .29s ease}
.category-study .daima-work-panel__title-track{transform:none!important}
.category-study .daima-work-panel__title-line{width:100%}
.category-study .daima-work-panel__content{transition:opacity .25s ease,scale .32s cubic-bezier(.2,.7,.22,1)}
.category-study.exploring .daima-work-panel__content{opacity:0;scale:.985;transition:opacity .135s ease,scale .19s ease}
body .agent-layer,body .email-copy-layer{transition:opacity .19s ease}
body.exploring .agent-layer,body.exploring .email-copy-layer{opacity:0;pointer-events:none;visibility:hidden}
body.in-detail .site-header{visibility:hidden!important}
body.in-detail{overflow:hidden}
@media(prefers-reduced-motion:reduce){.category-study .daima-work-panel__content,body .agent-layer,body .email-copy-layer{transition:none!important}}
`
document.head.append(style)
function top(i){return Math.round(scrollY+panels[i].getBoundingClientRect().top)}
function go(y,now){
 const lenis=window.__portfolioLenis
 if(lenis)lenis.scrollTo(y,{force:true,immediate:now||reduced.matches,lerp:.135})
 else window.scrollTo({top:y,behavior:now||reduced.matches?'instant':'smooth'})
}
function cancelHover(){clearTimeout(hoverTimer);hoverTimer=0;hoverIndex=-1}
function cancelSettle(){clearTimeout(settleTimer);exitFrom=-1}
function close(scroll=false,focus=false){
 if(current<0||views[current].api.detail)return
 const i=current,{host}=views[i]
 current=-1;cancelHover();ignoreUntil=performance.now()+(scroll?290:380)
 host.classList.toggle('leaving',scroll);host.classList.remove('on');host.inert=true
 panels[i].classList.remove('exploring')
 document.body.classList.remove('exploring')
 if(focus)panels[i].focus({preventScroll:true})
}
function open(i,keyboard=false){
 if(current===i||!views[i]||document.body.classList.contains('in-detail'))return
 cancelSettle();cancelHover()
 if(current>=0)close()
 if(Math.abs(panels[i].getBoundingClientRect().top)>.7)go(top(i),true)
 current=i;anchor=scrollY
 const {host,api}=views[i]
 host.inert=false;host.classList.remove('leaving')
 panels[i].classList.add('exploring')
 document.body.classList.add('exploring')
 host.classList.add('on');api.show(keyboard)
}
function refresh(){
 const fresh=Array.from(document.querySelectorAll('.daima-work-panel')).slice(0,names.length)
 if(fresh.length<names.length)return false
 panels=fresh
 const zh=document.documentElement.lang.startsWith('zh')
 panels.forEach((panel,i)=>{
  const title=names[i][zh?0:1]
  panel.classList.add('category-study')
  const sub=names[i][zh?2:3]
  const subtitle=panel.querySelector('.daima-work-panel__category')
  if(subtitle.textContent!==sub)subtitle.textContent=sub
  panel.setAttribute('aria-label',title+' '+sub)
  panel.closest('.daima-works-showcase').setAttribute('aria-label',zh?'精选作品':'Selected work')
  panel.querySelectorAll('.daima-work-panel__title-line').forEach(el=>{if(el.textContent!==title)el.textContent=title})
  if(!views[i]){
   const host=document.createElement('div')
   host.id=["industrial", "cmf", "digital", "family", "concept"][i]
   if(i===2)host.classList.add('ai')
   if(q.has('subtle'))host.classList.add('subtle')
   host.inert=true;document.body.appendChild(host)
   const api=createStudy(host,i,()=>close(false,true),names[i])
   views.push({host,api})
  }
  views[i].api.localize(document.documentElement.lang)
 })
 return true
}
function begin(){
 if(q.get('lang')==='zh'&&!document.documentElement.lang.startsWith('zh')&&document.querySelector('.language-toggle')){
  document.querySelector('.language-toggle').click()
  setTimeout(startup,90);return
 }
 startup()
}
function startup(){
 if(!panels.length&&!refresh()){if(document.querySelector('.detail-page')){const restart=new MutationObserver(()=>{if(document.querySelector('.daima-work-panel')){restart.disconnect();startup()}});restart.observe(document.getElementById('root'),{childList:true,subtree:true});return}return setTimeout(startup,100)}
 if(initialized)return
 initialized=true
 const initial=Math.min(names.length-1,Math.max(0,Number(q.get('group'))||0))
 let interacted=false
 const mark=()=>{interacted=true}
 for(const event of ['wheel','pointerdown','keydown','touchstart'])window.addEventListener(event,mark,{once:true,capture:true,passive:true})
 if(q.has('group')&&!q.has('top')){
  const start=()=>{if(!interacted&&current<0)go(top(initial),true)}
  start();setTimeout(start,140);setTimeout(start,420);if(q.has("open"))setTimeout(()=>{if(!interacted)open(initial)},540)
 }
 const obs=new MutationObserver(()=>{
  if(panels.some((p,i)=>!p.isConnected||p.querySelector('.daima-work-panel__title-line')?.textContent!==names[i][document.documentElement.lang.startsWith('zh')?0:1]))refresh()
 })
 obs.observe(document.getElementById('root'),{childList:true,characterData:true,subtree:true})
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}
window.addEventListener('load',()=>{

 setTimeout(begin,110)
},{once:true})
document.addEventListener('click',e=>{
 if(e.target.closest('.site-header')){
  cancelHover();cancelSettle()
  if(!e.target.closest('.language-toggle')&&e.target.closest('button,a'))close()
  return
 }
 if(document.querySelector('.detail-page'))return
 const i=panels.findIndex(panel=>panel.contains(e.target))
 if(i<0)return
 e.stopImmediatePropagation();e.preventDefault();open(i,!e.detail)
},true)
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!matchMedia('(hover:hover)').matches)return
 const last=lastMove;lastMove=[e.clientX,e.clientY]
 if(last&&last[0]===e.clientX&&last[1]===e.clientY)return
 if(current>=0||performance.now()<ignoreUntil||resizing||document.querySelector('.work-mega-menu.is-open,.detail-page'))return
 const i=panels.findIndex(p=>{
  const r=p.getBoundingClientRect()
  if(Math.abs(r.top)>innerHeight*.095)return false
  const title=p.querySelector('.daima-work-panel__title-line')
  const range=document.createRange()
  range.selectNodeContents(title)
  const t=range.getBoundingClientRect()
  range.selectNodeContents(p.querySelector('.daima-work-panel__category'))
  const sub=range.getBoundingClientRect()
  if(e.clientX>=sub.left-12&&e.clientX<=sub.right+12&&e.clientY>=sub.top-10&&e.clientY<=sub.bottom+10)return true
  return e.clientX>=t.left-44&&e.clientX<=t.right+44&&e.clientY>=t.top-25&&e.clientY<=t.bottom+25
 })
 if(i===hoverIndex)return
 cancelHover()
 if(i<0)return
 hoverIndex=i
 hoverTimer=setTimeout(()=>{if(hoverIndex===i&&Math.abs(panels[i].getBoundingClientRect().top)<innerHeight*.095)open(i)},145)
},{passive:true})
document.documentElement.addEventListener('pointerleave',cancelHover)
window.addEventListener('blur',cancelHover)
window.addEventListener('keydown',e=>{
 if(current<0||e.defaultPrevented||e.target.closest('.site-header')||views[current].api.detail)return
 views[current].api.key(e)
 if(e.defaultPrevented)return
 if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp'].includes(e.key))close(true)
},true)
// Finish a deliberate wheel gesture only between adjacent covers. A new input can interrupt it.
function settle(){
 if(exitFrom<0||current>=0)return
 const from=exitFrom;exitFrom=-1
 const start=top(from)
 const y=window.__portfolioLenis?.targetScroll??scrollY
 const next=from+Math.sign(y-start);if(!panels[next])return
 const end=top(next),distance=Math.abs(y-start)
 if(distance<2||distance>=Math.abs(end-start)-1)return
 go(distance>=Math.min(86,innerHeight*.14)?end:start,false)
}
window.addEventListener('wheel',e=>{
 if(e.target.closest('.work-mega-menu,.detail-page')||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||document.body.classList.contains('in-detail'))return
 if(current>=0&&views[current].api.wheel?.(e))return
 cancelHover();ignoreUntil=performance.now()+270
 if(exitFrom<0&&current<0){
  // A passive wheel listener may run after native scrolling, especially without Lenis.
  const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
  exitFrom=panels.findIndex(p=>{
   const y=p.getBoundingClientRect().top
   return Math.abs(y)<5||(!window.__portfolioLenis&&Math.abs(y+d)<6)
  })
 }
 if(current>=0){
  exitFrom=current
  close(true)
 }
 if(exitFrom>=0){
  clearTimeout(settleTimer);settleTimer=setTimeout(settle,156)
 }
},{passive:false,capture:true})
let touchOrigin=-1,swiping=false,touchTimer=0
function touchDone(){
 if(touchOrigin<0||swiping)return
 if(current>=0){touchOrigin=-1;return}
 const i=touchOrigin;touchOrigin=-1
 const next=i+Math.sign(scrollY-top(i));if(!panels[next]||next===i)return
 const d=top(next)-top(i),portion=(scrollY-top(i))/d
 if(portion<=.001||portion>=.999)return
 go(top(portion>.21?next:i),false)
}
window.addEventListener('touchstart',e=>{
 clearTimeout(touchTimer);cancelSettle()
 swiping=true
 touchOrigin=e.touches.length===1&&!document.body.classList.contains('in-detail')?panels.findIndex(p=>Math.abs(p.getBoundingClientRect().top)<6):-1
},{passive:true})
function endTouch(){
 swiping=false
 clearTimeout(touchTimer);touchTimer=setTimeout(touchDone,135)
}
window.addEventListener('touchend',endTouch,{passive:true})
window.addEventListener('touchcancel',endTouch,{passive:true})

window.addEventListener('pointerdown',cancelSettle,{passive:true})
window.addEventListener('scroll',()=>{
 cancelHover();ignoreUntil=performance.now()+145
 if(touchOrigin>=0&&!swiping){clearTimeout(touchTimer);touchTimer=setTimeout(touchDone,125)}
 if(current>=0&&!resizing&&!views[current].api.detail&&Math.abs(scrollY-anchor)>3)close(true)
},{passive:true})
window.addEventListener('resize',()=>{
 cancelHover();cancelSettle()
 if(current<0)return
 resizing=true
 const fit=()=>{if(current>=0&&!views[current].api.detail){go(top(current),true);anchor=scrollY}}
 fit();requestAnimationFrame(fit);clearTimeout(resizeTimer)
 resizeTimer=setTimeout(()=>{fit();resizing=false},420)
})
})()
