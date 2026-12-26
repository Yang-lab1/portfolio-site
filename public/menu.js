window.createStudy=function(host,group,close,names){
const ai=group===2
const root=host.attachShadow({mode:'open'})
root.innerHTML='<link rel="stylesheet" href="/menu.css">'+`
<main>
 <button id="close" aria-label="收起作品"><i aria-hidden="true"></i></button>
 <section id="scene" aria-label="工业产品设计"></section>
</main>
<dialog id="detail" aria-label="项目详情"><div id="loader">正在打开作品</div><button id="back">返回</button></dialog>
`
const get=id=>root.getElementById(id),scene=get('scene'),sheet=get('detail')
const projects=[[["wafer-crusher", "晶圆破碎机", "Wafer Crusher"], ["smart-waste", "便携式业务手提箱", "Portable Business Case"], ["horizontal-precision-storage", "卧式高精度柜", "Horizontal High-Precision Cabinet"], ["vertical-precision-storage", "立式高精度柜", "Vertical High-Precision Cabinet"]], [["xiaomi-cmf", "小米骨传导耳机", "Xiaomi Bone Conduction Headset"], ["xiaomi-airdots-youth", "小米 AirDots 青春版", "Mi AirDots Youth Edition"], ["heart-bracelet", "小米手表", "Xiaomi Smartwatch"]], [["miro", "Miro 演练系统", "Miro Rehearsal System"], ["palifood", "拍立食", "Pai Li Shi"], ["momenta-software", "Momenta AI 音乐交互", "Momenta AI Music"], ["sport", "WasteFlow 设计复用智能体", "WasteFlow Reuse Agent"]], [["cat-turntable", "复合转盘猫玩具", "Cat Turntable"], ["juice", "果汁瓶狗玩具", "Juice Bottle Dog Toys"], ["bowl", "水波纹硅胶碗", "Ripple Silicone Bowl"], ["plate", "婴儿分格餐盘", "Baby Divided Plate"]], [["momenta-hardware", "Momenta Touch", "Momenta Touch"], ["miro-hardware", "Miro 硬件设备", "Miro Hardware Device"], ["cross-ripple", "智能水疗穿戴辅具", "Cross-ripple"], ["cup-cup", "杯中杯饮水辅具", "The Cup’s Cup"]]][group]
const zhNames=projects.map(p=>p[1]),enNames=projects.map(p=>p[2])
let zh=true
let focused,stopHover=0
function closeView(){close()}
get('close').onclick=closeView
function detail(i){
 if(sheet.open||i<0)return
 const p=projects[i];focused=root.activeElement
 const f=document.createElement('iframe');f.title=p[1];f.inert=true;f.style.opacity='0'
 document.body.classList.add('in-detail');window.__portfolioLenis?.stop();get('loader').hidden=false;get('back').hidden=false;sheet.showModal();get('loader').textContent=(zh?'正在打开 ':'Opening ')+p[1]
 f.onload=()=>{
  if(!f.isConnected)return
  const doc=f.contentDocument
  let tries=0
  const connect=()=>{
   if(!f.isConnected)return
   const back=doc.querySelector('.back-button'),language=doc.querySelector('.language-toggle')
   if(!back||!language){
    if(++tries<130)return setTimeout(connect,65)
    get('loader').textContent='暂时无法加载项目，请返回后重试';return
   }
   if((doc.documentElement.lang==='zh')!==zh)language.click()
   doc.addEventListener('click',e=>{if(e.target.closest('.back-button')){e.preventDefault();e.stopImmediatePropagation();returnToList()}},true)
   doc.addEventListener('keydown',e=>{if(e.key==='Escape')returnToList()})
   requestAnimationFrame(()=>{if(f.isConnected){f.inert=false;f.style.opacity='1';get('loader').hidden=true;get('back').hidden=true;f.focus()}})
  }
  connect()
 }
 f.src='/?project='+p[0]+'&embedded=1';sheet.append(f)
}
function returnToList(){
 sheet.querySelector('iframe')?.remove();sheet.close();document.body.classList.remove('in-detail');window.__portfolioLenis?.start();stopHover=performance.now()+360
 if(focused?.isConnected)focused.focus({preventScroll:true})
}
get('back').onclick=returnToList
sheet.oncancel=e=>{e.preventDefault();returnToList()}


const shapes=[[["/portfolio/wafer-crusher/03-guide-grounded-v11.png", "402 54 555 443", 1250, 536, "M404 76L616 64 636 67 729 62 729 58 775 55 794 56 956 85 956 460 941 462 941 469 947 471 947 476 929 476 929 471 935 469 935 463 789 480 789 488 796 490 796 496 776 496 776 490 783 488 783 480 754 479 754 487 734 487 734 479 561 473 561 480 543 480 543 472 434 468 434 474 440 476 440 482 422 482 422 476 428 474 428 467 403 465Z"], ["/portfolio/portable-business-case-03.png", "415 26 407 475", 1250, 536, "M417 461L427 136Q427 128 435 125L478 111Q482 110 490 114L669 59Q671 52 676 51L729 34Q732 33 739 37L765 29Q773 26 779 30L787 35Q793 37 793 45L793 68 807 76Q811 78 811 84L820 418Q820 429 810 431L793 434 792 441Q783 444 776 441L775 438 516 492 514 497Q506 499 499 497L498 490 480 490 462 485 457 480 421 468Q416 466 417 461Z"], ["/portfolio/horizontal-precision-storage/perspective.png", "763 78 990 1372", 2560, 1440, ""], ["/portfolio/ufei-precision-cabinet-render.png", "693 20 1082 1412", 2560, 1440, ""]], [["/portfolio/xiaomi-bone-conduction-product.jpg", "270 198 3240 1730", 3780, 2126, "M783,207L850,211L918,229L982,257L1048,297L1122,350L1191,408L1253,470L1337,566L1360,589L1386,606L1433,619L1859,690L1936,716L2013,757L2046,786L2066,816L2074,839L2073,849L2083,872L2086,913L2077,948L2063,976L2037,1012L2005,1045L2143,1072L2288,1112L2783,1284L2800,1284L2823,1274L2961,1172L3038,1131L3105,1107L3149,1097L3204,1094L3244,1099L3275,1108L3307,1123L3354,1161L3379,1196L3394,1232L3419,1245L3440,1267L3455,1294L3465,1325L3468,1384L3457,1453L3362,1754L3350,1772L3335,1778L3310,1805L3294,1814L3272,1819L3253,1817L3229,1808L3186,1787L3169,1773L3158,1749L3157,1724L3137,1713L3121,1696L3111,1678L3104,1653L3104,1622L3144,1490L3157,1464L3169,1450L3190,1436L3216,1429L3268,1428L3298,1438L3327,1344L3337,1285L3306,1294L3251,1326L3219,1352L3173,1403L3113,1495L3021,1683L2972,1761L2956,1775L2934,1786L2878,1795L2740,1778L2726,1772L2534,1749L2493,1736L2469,1721L2455,1707L2442,1684L2436,1657L2438,1577L2320,1550L2215,1520L2106,1483L1981,1433L1881,1387L1793,1341L1704,1286L1639,1235L1478,1282L1341,1311L1183,1334L1016,1346L889,1346L792,1339L702,1325L629,1306L624,1337L608,1359L573,1372L533,1374L518,1369L501,1355L391,1214L373,1182L360,1148L343,1056L339,936L344,862L316,571L317,504L325,432L336,392L344,379L358,369L376,370L385,378L390,390L403,641L464,637L507,640L520,651L532,686L552,870L551,954L546,973L533,990L520,995L480,999L611,1180L623,1202L630,1231L635,1227L633,1222L664,1239L710,1254L832,1275L952,1283L1084,1282L1215,1272L1347,1253L1496,1221L1598,1190L1614,1211L1651,1240L1639,1228L1634,1228L1636,1226L1606,1197L1604,1199L1605,1195L1584,1171L1572,1144L1572,1108L1584,1079L1599,1061L1619,1048L1647,1037L1711,1025L1813,1023L1929,1033L1983,985L2009,952L2027,916L2031,890L2016,860L1983,830L1944,811L1891,799L1886,802L1880,852L1863,885L1829,913L1807,922L1787,925L1384,866L1354,860L1329,850L1302,828L1283,797L1228,639L1188,545L1154,488L1104,425L1032,359L952,309L874,278L832,270L799,269L752,279L720,302L706,332L706,382L722,526L756,533L791,553L814,580L827,611L845,752L843,802L816,865L782,897L755,908L715,911L693,907L665,895L634,869L616,838L607,800L595,686L595,648L603,617L624,574L645,552L628,387L630,322L644,281L660,259L681,240L704,226L733,215L783,208ZM1745,1080L1665,1089L1632,1102L1620,1112L1617,1119L1624,1136L1654,1173L1700,1155L1766,1128L1846,1087L1746,1080ZM1937,1097L1863,1142L1703,1214L1826,1287L2014,1371L2220,1443L2396,1487L2868,1552L2920,1555L2938,1549L2971,1525L3113,1376L3191,1307L3235,1272L3272,1249L3303,1235L3328,1229L3312,1199L3289,1177L3269,1165L3217,1150L3160,1151L3088,1171L3025,1207L2961,1266L2894,1349L2827,1452L2805,1476L2779,1490L2746,1492L2365,1358L2330,1341L2313,1325L2301,1298L2302,1192L2298,1190L2212,1160L2125,1136L1937,1098ZM3400,1318L3384,1385L3344,1507L3345,1515L3354,1519L3362,1524L3366,1522L3396,1419L3405,1368L3405,1338L3400,1319Z"], ["/portfolio/cmf-studies/airdots-cover.webp", "292 42 240 253", 600, 337.5, "M390 148C371 124 367 82 379 62Q385 50 401 47L414 44Q422 40 445 51L489 74Q532 102 530 160Q530 188 508 196Q500 206 480 204Q485 219 478 246Q467 293 409 293Q368 293 326 259Q296 241 294 186Q292 156 351 151Q378 143 390 148Z"], ["/watch.png", "0 0 374 447", 374, 447, "M177,6L223,6L239,10L243,9L243,11L258,16L276,28L294,48L310,54L323,69L331,87L341,89L345,93L350,103L354,119L353,129L347,135L347,138L352,158L356,189L356,238L359,241L370,277L370,292L368,297L362,304L360,303L353,307L347,307L340,334L325,369L307,397L289,416L271,429L251,437L235,439L235,441L201,441L164,439L130,434L117,430L106,424L102,424L100,421L93,419L91,416L79,409L65,395L58,385L45,381L37,373L32,359L32,353L36,353L20,345L13,337L6,323L3,306L3,128L7,110L12,102L11,100L25,85L32,82L34,69L39,59L46,53L58,49L68,38L86,25L104,17L124,12L151,8L177,7ZM178,43L174,46L178,54L177,77L186,82L194,91L201,103L205,117L206,196L211,192L212,197L218,201L221,210L221,222L218,230L212,235L206,235L206,302L204,320L194,342L185,353L183,352L177,356L178,377L173,386L187,406L201,395L204,392L204,389L208,388L212,384L227,362L242,331L253,294L253,291L246,283L234,246L235,238L238,235L246,234L248,196L241,150L240,148L236,148L230,144L224,130L223,122L221,121L220,111L224,107L224,101L202,65L185,47L179,43ZM141,66L67,71L59,69L55,74L68,73L135,69L155,70L156,66L142,66ZM7,123L5,128L5,307L9,325L14,335L19,340L20,339L18,337L14,333L9,322L6,306L7,124ZM196,210L196,224L196,211ZM255,257L254,259L256,267L257,266L259,257L256,257ZM353,282L351,289L353,288L353,283ZM296,310L291,314L291,316L299,316L304,312L304,310L297,310ZM288,341L283,344L288,345L293,343L293,341L289,341ZM55,360L54,361L58,365L72,363L153,367L156,367L155,363L56,360ZM158,365L158,377L158,366Z"]], [["/portfolio/miro-device-ui.png", "0 0 1440 900", 1440, 900, ""], ["/portfolio/palifood-home.png", "0 0 414 896", 414, 896, ""], ["/portfolio/momenta-software/momenta-software-05.webp", "211 7 89 169", 420, 180.9, "M230 19Q231 7 243 9L288 14Q299 16 296 31L278 164Q276 175 263 174L221 168Q210 166 213 149Z"], ["/panel1.png", "0 0 776 528", 776, 528, ""]], [["/portfolio/cat-turntable-render-source.jpg", "221 50 150 273", 600, 337.5, "M284 77L284 70L287 65L291 54L295 51L300 55L301 66L304 70L304 77L300 77L302 85L308 96L305 95L311 108L300 104L300 112L295 105L291 111L286 107L275 114L279 106L272 107L283 96L279 96L286 87L290 77Z M292 101C288 117 301 123 297 136Q294 149 294 187H296Q296 153 299 136C303 123 290 117 294 101Z M294 187Q310 185 309 202Q311 232 340 243Q362 248 356 276L335 278L334 291L337 291Q337 277 346 278Q354 279 351 290L367 289Q370 310 345 316L342 320L248 321L244 317Q222 312 223 289L255 290L254 278L235 276Q230 251 244 246Q281 232 283 200Q284 185 294 187Z"], ["/juice.jpeg", "37 101 383 140", 540, 303.75, "M40 181Q46 174 39 166L50 125Q44 122 49 118H92Q97 123 92 125L103 161Q104 166 101 169L103 181V232Q103 239 95 239H46Q40 238 40 233Z M253 102H279V117Q296 127 290 151L292 215Q295 238 289 238H243Q235 237 241 216L240 147Q239 126 253 119Z M332 118H343V109H360V118H395Q400 119 396 142V234Q396 239 390 239H337Q333 238 333 232V143Q330 128 332 118Z M142 116H192L194 128H201V138L197 139L193 229L191 238L144 238L142 231L137 139L133 138V129L140 128Z"], ["/bowl.png", "92 50 368 216", 540, 303.75, "M111 161C109 132 204 106 292 123C260 28 337 33 405 108C494 211 454 311 337 196Q315 255 236 252Q149 252 122 212L116 191Q75 199 111 161Z"], ["/plate.png", "290 163 1173 991", 1765, 1248, ""]], [["/portfolio/momenta-orbit-square.png", "492 365 321 372", 1254, 1254, "M494 648L508 411Q508 390 526 381L541 371Q552 365 567 368L773 414Q810 422 810 460L802 688Q802 725 774 728L755 734L548 701Q493 696 494 648Z"], ["/miro-32.png", "135 107 1203 1244", 1440, 1440, ""], ["/portfolio/watsu-detail-05.png", "123 40 354 191", 600, 257.1, "M125 135L155 81Q169 44 192 43L200 49L212 46L227 44Q258 71 273 112Q279 141 267 197L243 229Q238 225 242 188Q238 121 209 82L190 59L184 62L145 119Z M475 135L445 81Q431 44 408 43L400 49L388 46L373 44Q342 71 327 112Q321 141 333 197L357 229Q362 225 358 188Q362 121 391 82L410 59L416 62L455 119Z M224 55L260 53L281 42Q289 41 291 66H309Q311 41 319 42L340 53L376 55Q338 99 330 142L328 191Q307 178 272 191L270 142Q262 99 224 55Z"], ["/cup.jpeg", "77 29 230 455", 420, 534.8, "M93 82L94 67C104 23 240 21 278 54Q297 52 296 70L298 117L289 131H279Q260 144 242 148Q202 164 174 153Q118 150 96 128Q79 129 83 107Q71 83 93 82Z M89 209Q68 174 88 174Q99 172 102 188C139 158 259 166 284 195L299 196L303 281L288 283Q283 297 234 303Q203 325 145 306Q87 297 89 278Z M122 332Q158 318 220 324Q257 326 254 341L252 373L241 399L236 402L221 444Q188 482 124 482Z"]]][group],sizeMap=[[[71, 75], [62, 76.5], [61, 74], [65, 75]], [[80, 67], [60, 67], [54, 68]], [[87, 72], [51, 76], [54, 75], [81, 68]], [[51, 73], [81, 64], [77, 66], [61, 60]], [[59, 66], [63, 65], [78, 70], [51, 71]]][group]
const params=new URLSearchParams(location.search)
host.classList.add('quiet','objects','balanced','selected03')
let previous=-1000,sum=0,fired=false,dir=0
function rotateWheel(e,index,choose,busy){
 if(sheet.open||e.deltaY===0)return false
 const d=e.deltaY*(e.deltaMode?32:1),sign=Math.sign(d)
 const gap=e.timeStamp-previous
 if(gap>175||dir!==sign||Math.abs(d)>=90&&gap>105){dir=sign;fired=false;sum=0}
 previous=e.timeStamp
 if(!fired&&(index+sign<0||index+sign>=projects.length)&&!busy)return false
 e.preventDefault();e.stopImmediatePropagation()
 sum+=d
 if(!fired&&Math.abs(sum)>=5){fired=true;choose(index+sign)}
 return true
}
// Button activation is limited to the displayed object or the photograph area.
function within(btn,i,e){
 if(e.detail===0&&e.type==='click')return true
 let x,y,w,h
 const rect=btn.getBoundingClientRect()
 const art=btn.querySelector('.art[data-i="'+i+'"] svg')
 if(art){
  const b=art.getBoundingClientRect(),vb=art.viewBox.baseVal
  const k=Math.min(b.width/vb.width,b.height/vb.height)
  x=b.x+b.width/2;y=b.y+b.height/2;w=k*vb.width;h=k*vb.height
 }else{x=rect.x+rect.width/2;y=rect.y+rect.height/2;w=rect.width*.87;h=rect.height*.82}
 const dx=Math.abs(e.clientX-x),dy=Math.abs(e.clientY-y)
 return art&&projects[i][0]==='miro-hardware'?(dx/(w/2+10))**2+(dy/(h/2+10))**2<=1:dx<=w/2+10&&dy<=h/2+10
}
function cue(btn,i,e){
 btn.classList.toggle('aim',within(btn,i,e))
}

function illuminate(row,d){

 const t=Math.min(1,Math.abs(d)),u=t*t*(3-2*t),far=Math.min(1,Math.max(0,Math.abs(d)-1))
 row.style.setProperty('--light',(.98-.62*u-.15*far).toFixed(3))
 row.style.setProperty('--mist',(.72*u+1.05*far).toFixed(2)+'px')
 row.style.setProperty('--sink',(u*3+far*2).toFixed(2)+'px')
 row.style.setProperty('--size',(1-.04*u-.025*far).toFixed(3))
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const compactPhones=matchMedia('(max-width: 820px), (pointer: coarse) and (max-height: 540px)')
let active=Math.max(0,Math.min(projects.length-1,parseInt(params.get('item'))||0))
function stackView(){
 const isolated=true
 host.classList.add('stack-study')
 host.classList.toggle('isolated',isolated)
 scene.innerHTML='<div class="rows rail">'+projects.map((p,i)=>'<button class="row" data-i="'+i+'"><span class="num">0'+(i+1)+'</span><span class="name"></span></button>').join('')+'</div><div class="stack">'+projects.map((p,i)=>'<button class="card" data-i="'+i+'" style="--i:'+i+';--pos:'+p[2]+'">'+(isolated?art(i):'<img src="/portfolio/'+p[3]+'" alt="" draggable="false">')+'</button>').join('')+'</div>'
 const track=scene.querySelector('.stack'),cards=[...track.querySelectorAll('.card')],rail=[...scene.querySelectorAll('.row')]
 let singlePhone=compactPhones.matches
 const stage=document.createElement('div')
 stage.className='viewport'
 stage.append(...cards)
 track.append(stage)
 const stops=cards.map((_,i)=>{
  const stop=document.createElement('i')
  stop.className='snap'
  stop.setAttribute('aria-hidden','true')
  track.append(stop)
  return stop
 })
 let unit=1,selected=-1,target=active
 let position=active,velocity=0,animation=0,time=0,tracking=false
 const cap=v=>Math.max(0,Math.min(cards.length-1,v))
 function update(){
  const near=Math.round(cap(position))
  rail.forEach((r,i)=>illuminate(r,i-position))
  cards.forEach((card,i)=>{
   const delta=i-position,distance=Math.abs(delta),t=Math.min(1,distance)
   const strength=1-t*t*(3-2*t)
   const shown=distance<1.22
   card.style.visibility=shown?'visible':'hidden'
   card.tabIndex=i===near?0:-1
   card.setAttribute('aria-hidden',String(i!==near))
   card.style.pointerEvents=i===near?'auto':'none'
   if(!shown)return
   const y=delta<0?-Math.pow(distance,1.4)*.79:delta*.79
   const scale=1-.085*t
   card.style.transform='translate3d(0,'+(100*y)+'%,0) scale('+scale+')'
   card.style.opacity=String((.215+.785*strength)*Math.max(0,1-Math.max(0,distance-1)*5))
   card.style.filter='blur('+(4.4*t*t*t).toFixed(2)+'px)'
  })
  if(near!==selected){
   selected=near
   rail.forEach((b,i)=>{
    b.classList.toggle('lit',i===near)
    b.setAttribute('aria-pressed',String(i===near))
   })
  }
 }
 function finish(){
  cancelAnimationFrame(animation);animation=0
  velocity=0;position=target
  track.scrollTop=target*unit
  update()
 }
 function step(now){
  const dt=Math.max(0,Math.min(.055,(now-time)/1000))
  time=now
  // Exact critically damped motion. Reversal keeps the current position and velocity.
  const w=15.5,d=position-target,a=velocity+w*d,k=Math.exp(-w*dt)
  position=target+(d+a*dt)*k
  velocity=(velocity-w*a*dt)*k
  if(reduced.matches||Math.abs(position-target)<.0009&&Math.abs(velocity)<.017){finish();return}
  update()
  animation=requestAnimationFrame(step)
 }
 function seek(i,instant=false){
  target=cap(i)
  if(instant||reduced.matches){finish();return}
  if(!animation){time=performance.now();animation=requestAnimationFrame(step)}
 }
 function size(){
  if(track.clientHeight<1)return
  if(ai && singlePhone!==compactPhones.matches){
   singlePhone=compactPhones.matches
   cards[0].innerHTML=deviceArt(0)
   cards[1].innerHTML=deviceArt(1)
   cards[2].innerHTML=deviceArt(2)
  }
  unit=Math.round(track.clientHeight*.78)
  stops.forEach((s,i)=>s.style.top=i*unit+'px')
  track.style.setProperty('--extent',((cards.length-1)*unit)+'px')

  seek(target,true)
 }

 function localizeStack(lang){
  zh=lang.startsWith('zh')
  host.lang=zh?'zh':'en'
  projects.forEach((p,i)=>{
   const text=p[1]=(zh?zhNames:enNames)[i]
   rail[i].querySelector('.name').textContent=text
   cards[i].setAttribute('aria-label',(zh?'查看':'Open ')+text)
  })
  get('close').setAttribute('aria-label',zh?'收起作品':'Close projects')
  get('back').textContent=zh?'返回':'Back'
  scene.setAttribute('aria-label',names[zh?0:1])
 }
 rail.forEach((r,i)=>{
  r.onclick=()=>{if(i===selected&&i===target&&Math.abs(position-i)<.035)detail(i);else seek(i)}
  r.onpointermove=e=>{if(e.pointerType==='mouse'&&!r.classList.contains('lit'))r.classList.add('inspect')}
  r.onpointerleave=()=>r.classList.remove('inspect')
 })
 cards.forEach((card,i)=>{
  card.onpointermove=e=>cue(card,i,e)
  card.onpointerleave=()=>card.classList.remove('aim')
 })
 cards.forEach((card,i)=>card.onclick=e=>{
  if(!within(card,i,e))return
  if(i!==selected||Math.abs(position-i)>.035)seek(i)
  else detail(i)
 })
 // Touch movements are taken directly from the native scrolling surface.
 track.addEventListener('touchstart',()=>{
  tracking=true
  if(animation){
   cancelAnimationFrame(animation);animation=0;velocity=0
   track.scrollTop=cap(position)*unit
  }
 },{passive:true})
 track.onscroll=()=>{
  if(animation||!tracking)return
  position=cap(track.scrollTop/unit)
  target=Math.round(position);update()
 }
 track.addEventListener('scrollend',()=>{
  if(tracking&&!animation){
   tracking=false
   position=cap(track.scrollTop/unit)
   seek(Math.round(position),true)
  }
 })
 function wheel(e){
  tracking=false
  rail.forEach(r=>r.classList.remove('inspect'))
  return rotateWheel(e,target,seek,Math.abs(position-target)>.02)
 }
 function key(e){
  if(sheet.open||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key==='Escape')return closeView()
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
  const next=target+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)
  if(next<0||next>=cards.length)return
  e.preventDefault();seek(next);rail[next].focus({preventScroll:true})
 }
 root.querySelector('main').onclick=e=>{if(!e.target.closest('button,.stack'))closeView()}
 localizeStack(document.documentElement.lang)
 new ResizeObserver(size).observe(track)
 return {wheel,key,localize:localizeStack,show(keyboard){
  previous=-1000;tracking=false
  size()
  if(keyboard)requestAnimationFrame(()=>rail[target].focus({preventScroll:true}))
 },get detail(){return sheet.open}}
}

return stackView()
function deviceArt(i){
 const image=(src,x,y,w,h,aspect="xMidYMid meet")=>'<image href="'+src+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="'+aspect+'"/>'
 const wrap=(box,w,h,content)=>'<div class="art official" style="--w:'+w+'%;--h:'+h+'%" data-i="'+i+'" aria-hidden="true"><svg viewBox="'+box+'">'+content+'</svg></div>'
 const screen=(x,y,w,h,r,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>'
 if(i===0){
  if(compactPhones.matches){
   const glass=screen(64,64,1222,2633,196,'#060610')
   const review='<clipPath id="miro-review">'+glass+'</clipPath>'+
    '<g clip-path="url(#miro-review)">'+glass+image('/frame/miro-review-mobile.png',68,206,1214,2632)+'</g>'
   return wrap('0 0 1350 2760',82,89,review+image('/frame/natural.png',0,0,1350,2760))
  }
  return wrap('0 218 4260 2622',94,85,
    screen(389,288,3486,2268,32,'#040409')+image('/frame/miro-review-desktop.png',402,376,3456,2160)+image('/frame/laptop.png',0,0,4260,2840))
 }
 if(i===3){
  return wrap('0 0 5400 4160',90,82,screen(121,120,5158,2922,14,'#211e1b')+
   image('/frame/wasteflow.png',139,139,5122,2882)+image('/frame/display.png',0,0,5400,4160))
 }
 function phone(x,y,scale,model,src,area){
  const id='screen-'+i+'-'+x
  const clip='<clipPath id="'+id+'">'+screen(68,66,1214,2629,196,'black')+'</clipPath>'
  const ui=area?'<g transform="translate(70,68) scale(4.526) translate(-'+area[0]+',-'+area[1]+')">'+image(src,0,0,1915,821)+'</g>':image(src,68,66,1214,2629,'xMidYMid slice')
  return '<g transform="translate('+x+','+y+') scale('+scale+')">'+clip+'<g clip-path="url(#'+id+')">'+screen(66,65,1218,2632,192,'#080808')+ui+'</g>'+image('/frame/'+model+'.png',0,0,1350,2760)+'</g>'
 }
 const pair=(left,right)=>compactPhones.matches
  ? wrap('0 0 1350 2760',82,89,right(0))
  : wrap('0 0 2910 2760',82,77,left()+right(1560))
 if(i===1){
  const base='/portfolio/palifood-showcase/'
  return pair(
   ()=>phone(0,0,1,'black',base+'p2-center-fit-onboarding-1.webp'),
   x=>phone(x,0,1,'natural',base+'p2-left-top-nexus.webp'))
 }
 const src='/portfolio/momenta-software/momenta-software-08.webp'
 return pair(
  ()=>phone(0,0,1,'black',src,[677,104]),
  x=>phone(x,0,1,'natural',src,[298,105]))
}


function art(i){
 if(ai)return deviceArt(i)
 const [src,box,w,h,path]=shapes[i]
 const [width,height]=sizeMap[i]
 const id='cut'+group+'-'+i
 // Keep the product silhouette and discard the semi-transparent studio floor in these two renders.
 const cabinet=group===0 && (i===2 || i===3)
 const cutFloor=cabinet?'<defs><filter id="'+id+'-floor" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="linear" slope="2" intercept="-1"/></feComponentTransfer></filter></defs>':''
 const round=projects[i][0]==='momenta-hardware'?44:projects[i][0]==='miro-hardware'?20:0
 const clipped=path?'<path clip-rule="evenodd" d="'+path+'"/>':round?'<rect width="'+w+'" height="'+h+'" rx="'+round+'"/>':''
 const boundary=clipped?'<defs><clipPath id="'+id+'">'+clipped+'</clipPath></defs>':''
 return '<div class="art" style="--w:'+width+'%;--h:'+height+'%" data-i="'+i+'" aria-hidden="true"><svg viewBox="'+box+'">'+boundary+cutFloor+'<image '+(cabinet?'filter="url(#'+id+'-floor)" ':'')+'href="'+src+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" '+(clipped?'clip-path="url(#'+id+')"':'')+'/></svg></div>'
}
}
