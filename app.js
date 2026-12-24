const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const introEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches
let waitForIntro=introEnabled
const img=(name,cls='',lazy=true)=>`<img class="${cls}" alt="" decoding="async" ${lazy?'loading="lazy"':''} ${waitForIntro?"data-src":"src"}="art/${name}.webp">`
const couple=(lazy=true)=>`<div class="pair" role="img" aria-label="Biswajit and his love dressed as Santa and an elf">${img('him','',lazy)}${img('her','',lazy)}</div>`
const next=t=>`<a class="next" aria-label="${t}" href="#story"><span></span></a>`
const lamp='<i class="lamp"></i>'
const tree=`<div class="tree">${repeat(5,i=>`<i style="--i:${4-i}"></i>`)}<b>★</b></div>`
const titles=[story.intro,story.greeting,'Our memories','Decorate our tree','A Christmas gift',story.finalHeading]
const center=[
`<div class="strap"></div>${img('bow','ribbon',false)}<div class="copy"><small>Christmas · ${story.christmasYear}</small><h1></h1><button class="primary" id="open">Open your Christmas surprise <span>→</span></button></div>${couple(false)}`,
`<h2></h2><p>Tap the cottage windows and lantern to light the night.</p><button id="house" aria-label="Cottage windows" aria-pressed="false">${img('house')}</button><button id="lamp" aria-label="Lantern" aria-pressed="false">${lamp}</button>${img("sled","model sled")}${next('Explore our little world')}`,
`<h2></h2><div class="cord"></div><div class="album"><div class="strip"></div><button id="prev" aria-label="Previous memory">←</button><button id="forward" aria-label="Next memory">→</button><button id="pause">Pause slideshow</button></div><p id="counter" aria-live="polite"></p>${next('To our tree')}`,
`<h2></h2>${tree}<p id="note"></p>${next('Find your gift')}`,
`<h2></h2><button id="box" aria-label="Open gift" aria-haspopup="dialog">
 <span class="mailer" aria-hidden="true">
  <span class="lid"><span>For you</span></span>
  <span class="stationery"><strong></strong><span></span><em></em></span>
  <span class="pocket"></span>
  <span class="tie across"></span><span class="tie down"></span><span class="tie across west"></span><span class="tie down south"></span>
  <svg class="knot" viewBox="-60 -40 120 100">
   <defs><linearGradient id="silk"><stop stop-color="#8c0d23"/><stop offset=".42" stop-color="#f14043"/><stop offset="1" stop-color="#790d20"/></linearGradient></defs>
   <g fill="none" stroke="url(#silk)" stroke-width="10">
    <path d="M0 0C-16 -32 -59 -27 -43 -10Q-33 -3 0 0"/><path d="M0 0C35 -45 72 -13 27 -6Z"/>
    <path d="M0 0Q-7 25 -34 45" stroke-width="14"/><path d="M0 0Q20 18 19 44" stroke-width="14"/>
   </g><rect x="-10" y="-9" width="20" height="19" rx="5" fill="url(#silk)"/>
  </svg>
 </span></button>
 <button class="read" aria-haspopup="dialog">Open my letter</button>${next('Visit the snow globe')}`,
`<h2></h2>${tree}${img("heart","model heart")}${lamp}${lamp}<p></p><div class="actions"><button class="read">Read my letter again</button><button id="replay">Replay our Christmas</button></div>`]
const plane=(d,c,html='')=>`<div class="layer ${c}" style="--d:${d}" aria-hidden="true">${html}</div>`
$('main').innerHTML=center.map((body,i)=>{
 if(i===0)return `<section id="page0" class="s0" tabindex="-1">
 <div class="emerald" aria-hidden="true"></div>
 <div class="content">${body}</div></section>`
 const art=(n,c)=>img(n,c,true)
 return `<section id="page${i}" class="s${i}" tabindex="-1">
 ${i===2?'':plane(.1,'stars')}
 ${i===2||i===4?'':plane(.22,'far')+plane(.32,'forest',repeat(9,j=>art('fir','')))+plane(.43,'snow')}

 ${i===1?plane(.51,'square',art('clock','tower')+art('chalet','greenhouse'))+plane(.59,'street',art('bakery','store')+art('blue','cabin')):''}
 ${i===2||i===4?'':plane(.56,'bank')+plane(.66,'pines',art('fir','left')+art('fir','right'))}
 ${[0,3,4].includes(i)?plane(.7,'strings',repeat(6,j=>`<b style="left:${[13,19,26,74,81,87][j]}%;height:${[33,22,14,14,22,33][j]}%">★</b>`)):''}
 <div class="content">${body}</div>
 ${[2,4].includes(i)?'':plane(.81,'drift')}
 ${[1,4].includes(i)?'':repeat(3,j=>plane(.85+j*.05,'rim r'+j))}
 ${[1,3].includes(i)?'':plane(1,'trim',repeat(4,j=>art('holly','leaf l'+j)))}
 </section>`
}).join('')+'<div class="snowfall" aria-hidden="true"><canvas></canvas></div>'

all('h1,h2').forEach((h,i)=>{h.textContent=titles[i];if(!i){const [a,b]=titles[i].split(', ');h.textContent=a+',';h.append(Object.assign(document.createElement('em'),{textContent:b}))}})
$('.s5 p').textContent=story.signature+'.'
const chapters=[
 ['cocoa',1,'Our memories'],
 ['post',2,'Decorate our tree'],
 ['globe',4,'One last page']
]
for(const [name,after,destination] of chapters){
 const chapter=story[name]
 const anchor=$('.s'+after)
 anchor.querySelector('.next').ariaLabel=chapter.title
 anchor.insertAdjacentHTML('afterend',`<section class="chapter ${name}" id="${name}" tabindex="-1">
 ${plane(.13,'stars')}
 ${plane(.25,'vista',name==='globe'?img('peaks'):img('holly')+img('holly'))}
 ${plane(.38,'ledge')}
 <div class="prose"><small>✦ &nbsp; ${chapter.kicker} &nbsp; ✦</small><h2></h2><p></p></div>
 <button class="keepsake" aria-label="${chapter.action}">
 ${img(name)}
 ${name==='globe'?`<span class="flurry">${repeat(14,j=>`<i style="left:${j*31%100}%;animation-delay:-${j*.31}s"></i>`)}</span>`:''}
 ${name==='cocoa'?'<span class="steam">∿ &nbsp; ∿</span>':''}
 ${name==='post'?'<span class="envelope">♥</span>':''}
 </button>
 <div class="response" aria-live="polite"></div>
 ${plane(.84,'sprigs',img(name==='globe'?'fir':'holly')+img(name==='globe'?'fir':'holly'))}
 ${next(destination)}</section>`)
 const scene=$('#'+name)
 scene.querySelector('h2').textContent=chapter.title
 scene.querySelector('p').textContent=chapter.body
 const button=scene.querySelector('button')
 button.onclick=()=>{
  const i=Number(button.dataset.turn||0)
  scene.querySelector('.response').textContent=chapter.notes[i]
  button.dataset.turn=(i+1)%chapter.notes.length
  if(!motion.matches)button.animate([{rotate:'0deg'},{rotate:'-5deg'},{rotate:'4deg'},{rotate:'0deg'}],420)
  burst(button)
 }
}
function resetChapters(){
 for(const [name] of chapters){
  $('#'+name+' button').dataset.turn=0
  $('#'+name+' .response').textContent=story[name].action+' →'
 }
}
resetChapters()
const sections=all('section')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
// Sample short bursts during the intro and first scroll. Keep the lower-cost
// composition for this visit if Chrome repeatedly misses the frame budget.
let sampling=false, samples=0, light=false
function checkCadence(){
 if(sampling||motion.matches||light||document.hidden||samples>=4)return
 sampling=true
 const intervals=[]
 let previous
 function measure(now){
  if(document.hidden){sampling=false;return}
  if(previous)intervals.push(now-previous)
  previous=now
  if(intervals.length<20){requestAnimationFrame(measure);return}
  samples++
  sampling=false
  if(intervals.filter(dt=>dt>26).length>=9||intervals.filter(dt=>dt>48).length>=4){
   light=true
   document.documentElement.classList.add('light-motion')
  }
 }
 requestAnimationFrame(measure)
}
checkCadence()
function go(i){sections[i].focus({preventScroll:true});(sections[i]===treeScene?grove:sections[i]===gift?parcel:sections[i]).scrollIntoView({behavior:motion.matches?'instant':'smooth'})}
all('.next').forEach((b,i)=>{
 b.href='#'+sections[i+2].id
 b.onclick=e=>{e.preventDefault();go(i+2)}
})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||$('dialog').open||!['PageDown','PageUp'].includes(e.key))return
 const current=sections.findIndex(s=>s.getBoundingClientRect().bottom>innerHeight/2)
 if(sections[current]===gift&&!motion.matches){
  if(e.key==='PageDown'&&giftProgress<.98){
   e.preventDefault()
   scrollBy({top:parcel.getBoundingClientRect().bottom-gift.clientHeight,behavior:'smooth'})
   return
  }
  if(e.key==='PageUp'&&giftProgress>.01){e.preventDefault();go(current);return}
 }
 if(sections[current]===treeScene&&e.key==='PageDown'&&travel<.9){e.preventDefault();finishTree();return}
 if(sections[current]===treeScene&&e.key==='PageUp'&&travel>.01){e.preventDefault();go(current);return}
 if(sections[current].offsetHeight>innerHeight+2)return
 e.preventDefault()
 go(Math.max(0,Math.min(sections.length-1,current+(e.key==='PageDown'?1:-1))))
})
let opening
$('#open').onclick=()=>{
 if(opening){clearTimeout(opening);go(1);return}
 sections[0].classList.add('unwrap')
 opening=setTimeout(()=>go(1),motion.matches?0:750)
}
for(const b of all('[aria-pressed]'))b.onclick=()=>b.ariaPressed=String(b.ariaPressed!=='true')
const memories=story.memories
const album=$('.album')
const pictures=['sled','pout','her','gifts','topper','heart']
let index=0,paused=false,advance
const cards=memories.map((m,i)=>{
 const card=document.createElement('button')
 card.className='memory'
 card.innerHTML=`<span class="paperCard"><span class="message"></span><span class="print"><img loading="lazy" decoding="async" draggable="false" alt="" ${waitForIntro?"data-src":"src"}="${m.src||'art/'+pictures[i%6]+'.webp'}"><i>♥</i></span></span>`
 card.querySelector('.message').textContent=m.caption
 card.onclick=()=>{
  if(index!==i){memory(i-index);return}
  card.classList.toggle('revealed')
  describe()
  schedule()
 }
 album.querySelector('.strip').append(card)
 return card
})
function describe(){
 const current=cards[index]
 const shown=current.classList.contains('revealed')
 current.ariaExpanded=String(shown)
 current.ariaLabel=shown?memories[index].caption+' · Show picture':'Read message '+(index+1)
 $('#counter').textContent=`${index+1} / ${cards.length} · Tap to ${shown?'see the picture':'read the message'}`
}
function schedule(){
 clearTimeout(advance)
 if(paused||motion.matches||document.hidden||!$('.s2').classList.contains('active')||cards[index].classList.contains('revealed'))return
 advance=setTimeout(()=>memory(1),4200)
}
function memory(step){
 const focused=cards.includes(document.activeElement)
 const count=cards.length
 index=(index+step+count)%count
 cards.forEach((card,i)=>{
  const slot=(i-index+count+Math.floor(count/2))%count-Math.floor(count/2)
  const wrap=Math.abs(Number(card.dataset.slot)-slot)>1
  card.classList.remove('revealed')
  card.ariaExpanded='false'
  card.ariaLabel='View memory '+(i+1)
  card.style.transitionDuration=wrap?'0s':''
  card.dataset.slot=slot
  card.style.setProperty('--slot',slot)
  card.style.setProperty('--away',Math.abs(slot))
  card.style.zIndex=5-Math.abs(slot)
  card.tabIndex=slot===0?0:-1
  card.inert=Math.abs(slot)>1
 })
 describe()
 if(focused)cards[index].focus({preventScroll:true})
 schedule()
}
$('#prev').onclick=()=>memory(-1)
$('#forward').onclick=()=>memory(1)
album.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  memory(e.key==='ArrowRight'?1:-1)
 }
}
function setPaused(value){
 album.classList.toggle("paused",value)
 paused=value
 $('#pause').textContent=paused?'Play slideshow':'Pause slideshow'
 schedule()
}
$('#pause').onclick=()=>setPaused(!paused)
album.addEventListener('focusin',()=>{if(!motion.matches&&document.activeElement!==$('#pause'))setPaused(true)})
document.addEventListener('visibilitychange',schedule)
motion.addEventListener('change',schedule)
memory(0)
function burst(el){
 if(motion.matches)return
 for(let i=0;i<34;i++){
 const a=document.createElement('i');a.className='spark';el.append(a)
 a.animate([{transform:'translate(0,0)'},{transform:`translate(${Math.sin(i)*210}px,${Math.cos(i)*210}px) rotate(400deg)`,opacity:0}],900).onfinish=()=>a.remove()
 }}
// Each ornament travels from an independent starting point to its branch.
const treeScene=$('.s3')
const pine=treeScene.querySelector('.tree')
const grove=document.createElement('div')
grove.className='tree-scroll'
treeScene.before(grove)
grove.append(treeScene)
const star=pine.querySelector('b')
star.textContent='★'
const decorations=[
 '<path fill="#c72c38" d="M24 43C-18 13 14 -1 24 15C34 -1 66 13 24 43Z"/><path fill="#f45850" d="M24 40C-12 12 15 4 24 16Z"/>',
 '<path fill="#efb13b" d="M24 3L30 17L46 19L34 30L37 45L24 37L11 45L14 30L2 19L18 17Z"/><path fill="#fff1a5" d="M24 4V25L3 19L18 17ZM24 25L36 44L24 37ZM24 25L45 19L31 17Z"/>',
 img('bow'),
 '<circle cx="24" cy="39" r="5" fill="#b77421"/><path fill="#e9a630" d="M6 37Q12 30 12 21A12 12 0 0 1 36 21Q36 30 42 37Z"/><path fill="#ffdb73" d="M24 10Q15 11 15 23L12 33H24Z"/><path d="M7 36H41" stroke="#fff1b1" stroke-width="4"/>',
 '<circle cx="24" cy="24" r="21" fill="#43788b"/><g stroke="#fff7e1" stroke-width="3" stroke-linecap="round">'+repeat(6,i=>`<path transform="rotate(${60*i} 24 24)" d="M24 24V7M19 11L24 16L29 11"/>`)+'</g>'
]
const routes=[
 [31,76,-1,53],[69,76,1,59],[38,51,-1,36],[62,51,1,43],[50,28,-1,26]
]
const lights=document.createElement('div')
lights.className='twinkle'
lights.innerHTML=[.19,.32,.45,.58,.71].map((r,i)=>repeat(5+i,j=>{
 const a=j/(4+i)*2-1
 return `<span style="left:${50+a*(10+i*6)}%;top:${100*r+5*(1-a*a)}%"></span>`
})).join('')
pine.append(lights)
const pieces=routes.map(([x,y,side,launch],i)=>{
 const item=document.createElement('span')
 item.className='ornament'
 item.setAttribute('role','img')
 item.ariaLabel=story.ornaments[i].label
 item.style.left=x+'%'
 item.style.top=y+'%'
 item.innerHTML=i===2?decorations[i]:`<svg viewBox="0 0 48 48" stroke="#ffe6aa" stroke-width="1.1" stroke-linejoin="round">${decorations[i]}</svg>`
 pine.append(item)
 return {item,x,y,side,launch}
})
const treeArrow=treeScene.querySelector('.next')
const message=$('#note')
const clamp=n=>Math.max(0,Math.min(1,n))
let travel=0,treeFrame=0,lastStep=-2
function drawTree(){
 treeFrame=0
 const bounds=grove.getBoundingClientRect()
 const width=treeScene.clientWidth,height=treeScene.clientHeight
 const spread=pine.offsetWidth,rise=pine.offsetHeight
 travel=motion.matches?1:clamp(-bounds.top/Math.max(1,bounds.height-height))
 const reach=Math.min(width*.34,height*.55)
 pieces.forEach(({item,x,y,side,launch},i)=>{
  const p=clamp((travel-i*.134)/.235)
  const remaining=1-p*p*(3-2*p)
  const arc=Math.sin(p*Math.PI)
  const dx=(side*reach*(i===4?.68:1)-(x-50)*spread/100)*remaining
  const dy=((launch-53)*height/100-(y-50)*rise/100)*remaining-arc*height*(i===3?.045:.085)
  item.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${side*(remaining*24-arc*24)}deg) scale(${1+arc*.25+remaining*.14})`
 })
 const crown=clamp((travel-.71)/.19)
 star.style.transform=`translate3d(${reach*.65*(1-crown)}px,${Math.sin(crown*Math.PI)*-height*.045}px,0) rotate(${(1-crown)*68}deg)`
 const glow=clamp((travel-.83)/.1)
 lights.style.opacity=glow
 pine.classList.toggle('lit',glow>.55)
 const step=travel>=.9?5:Math.min(4,Math.max(-1,Math.floor((travel-.14)/.134)))
 if(lastStep!==step){
  if(step===5&&lastStep===4)burst(pine)
  lastStep=step
  message.textContent=step<0?'Scroll to decorate our tree':step===5?'Every little light is a wish for us.':story.ornaments[step].message
  treeArrow.ariaLabel=step===5?'Find your gift':'Light up our tree'
 }
}
function queueTree(){
 if(!treeFrame)treeFrame=requestAnimationFrame(drawTree)
}
addEventListener('scroll',()=>{if(treeScene.classList.contains('active'))queueTree()},{passive:true})
addEventListener('resize',queueTree)
motion.addEventListener('change',queueTree)
new ResizeObserver(queueTree).observe(grove)
function finishTree(){
 const end=grove.getBoundingClientRect().bottom+scrollY-treeScene.clientHeight
 scrollTo({top:end,behavior:motion.matches?'instant':'smooth'})
}
treeArrow.onclick=e=>{
 e.preventDefault()
 if(travel<.9)finishTree()
 else go(sections.indexOf(treeScene)+1)
}
drawTree()
const gift=$('.s4'), parcel=document.createElement('div')
parcel.className='parcel'
gift.before(parcel)
parcel.append(gift)
const mail=$('.mailer'), sheet=$('.stationery'), flap=$('.lid'), knot=$('.knot')
const [leftLoop,rightLoop,leftEnd,rightEnd,centerTie]=knot.querySelectorAll('path,rect')
const ribbons=all('.mailer .tie')
const letterText=story.loveLetter
const greeting=letterText.indexOf('.')+1, sign=letterText.lastIndexOf('Love,')
$('.stationery strong').textContent=letterText.slice(0,greeting)
$('.stationery span').textContent=letterText.slice(greeting,sign>0?sign:undefined).trim()
$('.stationery em').textContent=sign>0?letterText.slice(sign):''
let giftProgress=0, giftFrame=0
function drawGift(){
 giftFrame=0
 const rect=parcel.getBoundingClientRect(), h=gift.clientHeight
 const t=giftProgress=motion.matches?0:Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height-h)))
 const phase=(a,b)=>{
  const x=Math.max(0,Math.min(1,(t-a)/(b-a)))
  return x*x*(3-2*x)
 }
 const settle=phase(0,.16), open=phase(.47,.60)
 const lift=phase(.59,.76), turn=phase(.75,.94)
 const angle=22-27*settle+5*open
 const scale=.74+.26*settle
 const drop=12*open+105*lift
 mail.style.transform=`translateY(${drop}cqh) rotate(${angle}deg) scale(${scale})`
 // Pull the two tails in sequence, then let each band unwind from the knot.
 const left=phase(.15,.31), right=phase(.20,.35), release=phase(.30,.41)
 leftLoop.style.transform=`rotate(${-18*left}deg) scale(${1-left})`
 rightLoop.style.transform=`rotate(${23*right}deg) scale(${1-right})`
 const horizontal=phase(.34,.47), vertical=phase(.31,.45)
 leftEnd.style.transform=`translateX(${-110*horizontal}px) rotate(${32*left+18*horizontal}deg) scaleY(${1+.65*left})`
 rightEnd.style.transform=`translateX(${319*horizontal}px) rotate(${-48*right-20*horizontal}deg) scaleY(${1+.85*right})`
 centerTie.style.transform=`scale(${1-release})`
 knot.style.opacity=1-phase(.395,.47)
 ribbons[0].style.transform=ribbons[2].style.transform=`scaleX(${1-horizontal})`
 ribbons[1].style.transform=ribbons[3].style.transform=`scaleY(${1-vertical})`
 flap.style.transform=`perspective(1100px) rotateX(${180*open}deg)`
 flap.firstElementChild.style.opacity=1-phase(.47,.53)
 flap.style.zIndex=open>.5?0:3
 const zoom=Math.min(1.48,.65*h/Math.min(innerWidth*.84,h*.66))
 sheet.style.transform=`translateY(-${drop+9*lift*(1-turn)}cqh) rotate(${90*(1-turn)}deg) scale(${.96+(zoom-.96)*phase(.81,.94)})`
 sheet.style.zIndex=lift>.98?5:1
 sheet.style.setProperty('--ink',.23+.77*phase(.75,.94))
 $('#box').classList.toggle('unwrapped',t>.81)
}
function queueGift(){if(!giftFrame)giftFrame=requestAnimationFrame(drawGift)}
addEventListener('scroll',()=>{if(gift.classList.contains('active'))queueGift()},{passive:true})
new ResizeObserver(queueGift).observe(parcel)
motion.addEventListener('change',queueGift)
drawGift()
const letter=$('dialog')
$('dialog p').textContent=letterText
all('.read,#box').forEach(b=>b.onclick=()=>{
 b.focus({preventScroll:true})
 letter.showModal()
})
$('#closeLetter').onclick=()=>letter.close()
$('#secret').onclick=()=>{$('#secret').textContent='One more Christmas wish — you ♥';burst(letter)}
$('#replay').onclick=()=>{
 clearTimeout(opening);opening=null
 sections[0].classList.remove('unwrap');sections[1].classList.remove('seen')
 all('[aria-pressed]').forEach(b=>b.ariaPressed='false')
 resetChapters();memory(-index);setPaused(false);$('#secret').textContent='Unseal a little wish ♡'
 sections[0].focus({preventScroll:true});scrollTo(0,0)
}
// Decode the next chapter before it enters the viewport.
const prepare=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  prepare.unobserve(target)
  for(const image of target.querySelectorAll('img[loading="lazy"]')){
   image.loading='eager'
   image.decode().catch(()=>{})
  }
 }
},{rootMargin:'65% 0px'})
function loadStory(){
 waitForIntro=false
 for(const image of all('main img[data-src]')){
  image.src=image.dataset.src
  image.removeAttribute('data-src')
 }
 sections.forEach(section=>prepare.observe(section))
}
if(!introEnabled)loadStory()
const active=new Set()
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.classList.toggle('active',isIntersecting)
 if(!isIntersecting&&target===sections[0]&&opening){
  clearTimeout(opening);opening=null
  target.classList.remove('unwrap')
 }
 if(target.matches(".s2"))schedule()
 if(target===treeScene)queueTree()
 if(target===gift)queueGift()
 if(isIntersecting){target.classList.add("seen");active.add(target);if(x||y)queuePointer()}else active.delete(target)
}))
sections.forEach(s=>observer.observe(s))
// Only update pointer depth while the pointer is moving. Native scroll timelines
// move the artwork independently, leaving the browser in control of scrolling.
const edgeArt={page1:'woodland',cocoa:'icing',page2:'film',post:'mail',page3:'baubles',page4:'ribbon',globe:'frost',page5:'wishes'}
const depthGroups=new Map()
for(const [i,section] of sections.entries()){
 const layers=[...section.querySelectorAll('.forest,.snow,.pines,.homes,.model,.sprigs,.street,.square,.vista')]
 depthGroups.set(section,layers.map(el=>[el,Number(el.style.getPropertyValue('--d'))||.78]))
 if(!i)continue
 const drift=document.createElement('div')
 drift.className='seam'
 drift.ariaHidden='true'
 const theme=edgeArt[section.id]
 drift.classList.add('edge-'+theme)
 drift.style.setProperty('--edge-art','url("art/edges/'+theme+'.svg")')
 const boundary=section===treeScene?grove:section===gift?parcel:section
 boundary.before(drift)
}
let x=0,y=0,u=0,v=0,pending=0,scrolling=false,settled
function resumePointer(){
 scrolling=false
 if(Math.abs(x-u)+Math.abs(y-v)>.003)queuePointer()
}
addEventListener('scroll',()=>{
 if(!scrolling)checkCadence()
 scrolling=true
 clearTimeout(settled)
 settled=setTimeout(resumePointer,140)
},{passive:true})
function pointerFrame(){
 pending=0
 if(scrolling||motion.matches)return
 x+=(u-x)*.14;y+=(v-y)*.14
 const dx=x*Math.min(innerWidth*.013,17)
 for(const scene of active){
  for(const [el,depth] of depthGroups.get(scene)){
   el.style.transform='translate3d('+(dx*depth).toFixed(2)+'px,'+(y*8*depth).toFixed(2)+'px,0)'
  }
 }
 if(Math.abs(x-u)+Math.abs(y-v)>.003)pending=requestAnimationFrame(pointerFrame)
}
function queuePointer(){
 if(!pending&&!motion.matches&&!scrolling)pending=requestAnimationFrame(pointerFrame)
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||light||motion.matches||document.documentElement.classList.contains('watching'))return
 u=e.clientX/innerWidth*2-1
 v=e.clientY/innerHeight*2-1
 queuePointer()
},{passive:true})
motion.addEventListener('change',()=>{
 for(const group of depthGroups.values())for(const [el] of group)el.style.removeProperty('transform')
})
// Render snow once per viewport size, then move the repeating sheets with CSS.
function snowfield(){
 for(const [i,c] of all('.snowfall canvas').entries()){
  const ctx=c.getContext('2d')
  const w=c.width=Math.min(1100,innerWidth+80),h=Math.min(850,innerHeight)
  c.height=h*2
  ctx.fillStyle=i?'#fff9':'#fffa'
  for(let j=0;j<(i?23:36);j++){
   const px=Math.random()*w,py=Math.random()*h,r=Math.random()+1+i*.7
   for(const dy of [-h,0,h,2*h]){
    ctx.beginPath();ctx.arc(px,py+dy,r,0,Math.PI*2);ctx.fill()
   }
  }
 }
}
snowfield()
let resizing
addEventListener('resize',()=>{
 clearTimeout(resizing)
 resizing=setTimeout(snowfield,180)
})
// Keep the browser in charge of vertical gestures.
let swipe
album.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1?e.touches[0]:null
},{passive:true})
album.addEventListener('touchend',e=>{
 if(!swipe)return
 const dx=e.changedTouches[0].clientX-swipe.clientX
 const dy=e.changedTouches[0].clientY-swipe.clientY
 swipe=null
 if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.6){
  if(e.cancelable)e.preventDefault()
  setPaused(true);memory(dx<0?1:-1)
 }
},{passive:false})

// Project independent cutouts into one opaque viewport. No moving DOM tiles.
function paperCamera(canvas,art,contour){
 const ctx=canvas.getContext('2d',{alpha:false})
 const sky=document.createElement('canvas'),border=document.createElement('canvas')
 const aperture=new Path2D(contour.slice(contour.indexOf('M500')))
 const edge=new Path2D('M-500 -500H1500V1500H-500Z')
 edge.addPath(aperture)
 let w,h,portrait
 function resize(){
  const scale=Math.min(devicePixelRatio,1.6,Math.sqrt(1750000/(innerWidth*innerHeight)))
  w=Math.round(innerWidth*scale);h=Math.round(innerHeight*scale)
  portrait=w<h
  for(const el of [canvas,sky,border]){el.width=w;el.height=h}
  const bg=sky.getContext('2d')
  bg.fillStyle='#102b43';bg.fillRect(0,0,w,h)
  bg.fillStyle='#ffeabd'
  for(let i=1;i<=72;i++){
   bg.beginPath();bg.arc((i*67%101)/101*w,(i*31%103)/103*h*.52,Math.min(w,h)*(.001+i%4*.00055),0,Math.PI*2);bg.fill()
  }
  bg.fillStyle='#fff1c4';bg.shadowColor='#ffdb8d';bg.shadowBlur=w*.025
  bg.beginPath();bg.arc(w*.69,h*.225,Math.min(w,h)*.062,0,Math.PI*2);bg.fill()
  const rim=border.getContext('2d')
  rim.shadowColor='#061b3280';rim.shadowBlur=Math.min(w,h)*.015;rim.shadowOffsetY=h*.007
  ;['#507e90','#80adba','#bdd9df'].forEach((color,i)=>{
   const s=.91+i*.045
   rim.setTransform(w*s/1000,0,0,h*s/1000,w*(1-s)/2,h*(1-s)/2)
   rim.fillStyle=color;rim.fill(edge,'evenodd')
  })
 }
 function hill(y,bend,color){
  ctx.fillStyle=color
  ctx.beginPath();ctx.moveTo(0,h*y)
  ctx.bezierCurveTo(w*.32,h*(y+bend),w*.67,h*(y-bend),w,h*y)
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill()
 }
 const pairs=[
  [5.2,'fir','fir',.12,.45],[4.5,'clock','blue',.23,.29],
  [3.65,'bakery','chalet',.22,.32],[3,'house','fir',.15,.37],
  [2.15,'fir','fir',.17,.40],[1.45,'fir','fir',.15,.5],
  [.65,'fir','fir',.18,.40],[-.1,'fir','fir',.13,.54]
 ]
 function preview(){
  ctx.drawImage(sky,0,0)
  hill(.57,.09,'#e0eaf0')
  hill(.72,-.19,'#fff6e5')
  ctx.drawImage(border,0,0)
 }
 function paint(progress){
  const t=progress*7.4
  const z=t<3.1?t*1.94:6.014+1.53*(1-Math.pow(1-Math.min(1,(t-3.1)/1.58),2))
  const depth=at=>1/Math.max(.28,1+(at-z)*.49)
  ctx.drawImage(sky,0,0)
  hill(.51,.035,'#a2bec9')
  const peak=depth(8.7)
  const pw=w*peak*2.06, ph=h*peak*(portrait?.42:.58)
  ctx.drawImage(art.peaks,(w-pw)/2,h*(.49+.19*peak)-ph,pw,ph)
  hill(.49+.16*peak,-.045,'#e0eaf0')
  const pass=depth(6)
  for(const side of [-1,1]){
   const x=w*(.5+side*.55*pass)
   const height=h*pass*(portrait?.33:.48)
   ctx.drawImage(art.peaks,x-.47*w*pass,h*(.49+.22*pass)-height,.94*w*pass,height)
  }
  hill(.49+.20*pass,.09,'#f3eddf')
  hill(.72,-.19,'#fff6e5')
  for(const [at,left,right,inset,size] of pairs){
   const k=depth(at),foot=h*(.49+.25*k)
   if(foot>h*1.34)continue
   for(const side of [-1,1]){
    const name=side<0?left:right
    const asset=art[name],fir=name==='fir'
    const x=w*(.5+side*(.5-inset)*k)
    let width=w*size*k
    let height=fir?h*k*(portrait?.37:.59):width*asset.height/asset.width
    if(!fir&&height>h*.51*k){height=h*.51*k;width=height*asset.width/asset.height}
    if(x+width/2<0||x-width/2>w)continue
    ctx.drawImage(asset,x-width/2,foot-height,width,height)
    ctx.fillStyle='#fff4df'
    ctx.beginPath();ctx.ellipse(x,foot,width*.52,h*.021*k,side*.035,0,Math.PI*2);ctx.fill()
   }
  }
  hill(.87,.12,'#ecf1ed');hill(.92,-.15,'#fff8ec')
  ctx.fillStyle='rgba(6,34,57,'+Math.min(.63,Math.max(0,(t-2.85)*.7))+')'
  ctx.fillRect(0,0,w,h)
  for(let i=0;i<27;i++){
   const f=(t*.26+i*.37)%1
   const x=w*(.5+Math.cos(i*2.4)*f*.75),y=h*(.5+Math.sin(i*2.4)*f*.74)
   ctx.globalAlpha=f*.85;ctx.fillStyle='#fff'
   ctx.beginPath();ctx.arc(x,y,(.6+f*2)*Math.min(w,h)/750,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=1
  const zoom=1+.55*Math.pow(Math.max(0,(progress-.87)/.13),2)
  ctx.drawImage(border,(1-zoom)*w/2,(1-zoom)*h/2,w*zoom,h*zoom)
 }
 resize()
 return {paint,resize,preview}
}

// Opening paper theatre. The same clock drives every depth plane.
async function journey(){
 if(motion.matches||$('#journey'))return
 history.scrollRestoration='manual'
 const stage=document.createElement('aside')
 stage.id='journey'
 stage.className='preparing'
 stage.setAttribute('aria-label','A Christmas journey through the village toward the mountains')
 const contour='M0 0H1000V1000H0Z M500 39 Q535 83 735 90 Q747 151 879 157 Q965 164 948 255 Q971 293 961 385 L962 815 Q946 872 848 879 Q821 920 713 916 Q551 920 500 965 Q440 919 292 919 Q179 923 146 878 Q40 869 39 803 L39 367 Q23 301 51 260 Q18 173 125 155 Q249 149 265 90 Q457 83 500 39Z'
 stage.innerHTML=`<canvas class="scenery" aria-hidden="true"></canvas>
 <div class="wish" aria-label="Merry Christmas"><div class="festoon">${repeat(13,i=>`<i style="--n:${i};--drop:${36-(i-6)**2}"></i>`)}</div>${['Merry','Christmas'].map(word=>`<strong aria-hidden="true">${word==='Merry'?'<img class="hat" alt="" src="art/intro/cap.webp">':''}${[...word].map(c=>`<span>${c}</span>`).join('')}</strong>`).join(' ')}</div>
 <button id="skip">Skip intro &nbsp; →</button><div class="timeline"></div>`
 document.body.append(stage)
 $('main').inert=true
 document.documentElement.classList.add('watching')
 scrollTo(0,0)
 const skip=$('#skip')
 const duration=7400
 let frameId,timeout,camera,clock
 function draw(){
  camera.paint(Math.min(1,(clock.currentTime||0)/duration))
  frameId=requestAnimationFrame(draw)
 }
 function refit(){
  camera.resize()
  camera.paint((clock.currentTime||0)/duration)
 }
 function finish(){
  if(!stage.isConnected)return
  cancelAnimationFrame(frameId)
  clearTimeout(timeout)
  window.removeEventListener('resize',refit)
  if(waitForIntro)loadStory()
  stage.remove()
  scrollTo(0,0)
  $('main').inert=false
  document.documentElement.classList.remove('watching')
  checkCadence()
  document.removeEventListener('keydown',escape,true)
  motion.removeEventListener('change',finish)
  sections[0].focus({preventScroll:true})
 }
 function escape(e){
  if(e.key==='Escape')finish()
  if(e.key==='PageDown'||e.key==='PageUp')e.stopPropagation()
 }
 skip.onclick=finish
 document.addEventListener('keydown',escape,true)
 motion.addEventListener('change',finish)
 const art={}
 const ready=['fir','peaks','house','chalet','bakery','clock','blue'].map(name=>{
  const image=art[name]=new Image()
  image.fetchPriority='high'
  image.src='art/intro/'+name+'.webp'
  return image.decode()
 })
 timeout=setTimeout(finish,5500)
 try{
  camera=paperCamera(stage.querySelector('.scenery'),art,contour)
  camera.preview()
  await Promise.all(ready)
  if(!stage.isConnected)return
  clearTimeout(timeout)
  camera.paint(0)
 }catch(error){finish();return}
 window.addEventListener('resize',refit)
 stage.classList.remove('preparing')
 const play=(el,frames)=>el.animate(frames,{duration,fill:'both'})
 stage.querySelectorAll('.wish span').forEach((el,i)=>{
  const start=.415+i*.007
  play(el,[{offset:start,opacity:0,transform:'translateY(.35em) scale(.65)'},{offset:start+.07,opacity:1,transform:'translateY(-.05em) scale(1.05)'},{offset:start+.1,opacity:1,transform:'none'},{opacity:1,transform:'none'}])
 })
 clock=play(stage,[{opacity:1,offset:.90},{opacity:0}])
 clock.onfinish=finish
 frameId=requestAnimationFrame(draw)
 if(waitForIntro)loadStory()
}
journey()
$('#replay').addEventListener('click',journey)

// Audible autoplay depends on the browser. Retry on a real interaction only
// while the listener hasn't chosen to pause the soundtrack.
const song=$('#song'), music=$('#music')
song.volume=.45
let wantsMusic=true
function showPlayback(){
 const playing=!song.paused
 music.setAttribute('aria-pressed',String(playing))
 music.setAttribute('aria-label',(playing?'Pause':'Play')+' Ishq Wala Love')
 music.querySelector('span').textContent=playing?'Pause music':'Play music'
}
function startMusic(){
 if(!wantsMusic||!song.paused)return
 song.play().catch(error=>{
  showPlayback()
  if(!['NotAllowedError','AbortError'].includes(error.name)){
   music.querySelector('span').textContent='Retry music'
  }
 })
}
song.addEventListener('play',showPlayback)
song.addEventListener('pause',showPlayback)
music.addEventListener('click',()=>{
 wantsMusic=song.paused
 if(wantsMusic)startMusic()
 else song.pause()
})
function unlockMusic(e){
 if(e.isTrusted&&!music.contains(e.target))startMusic()
}
document.addEventListener('click',unlockMusic,true)
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '||e.key==='Escape')unlockMusic(e)
},true)
startMusic()
