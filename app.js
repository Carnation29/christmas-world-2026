const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const img=(name,cls='',lazy=true)=>`<img class="${cls}" alt="" decoding="async" ${lazy?'loading="lazy"':''} src="art/${name}.webp">`
const couple=(lazy=true)=>`<div class="pair" role="img" aria-label="Biswajit and his love dressed as Santa and an elf">${img('him','',lazy)}${img('her','',lazy)}</div>`
const next=t=>`<a class="next" aria-label="${t}" href="#story"><span></span></a>`
const lamp='<i class="lamp"></i>'
const tree=`<div class="tree">${repeat(5,i=>`<i style="--i:${4-i}"></i>`)}<b>★</b></div>`
const marks=['♥','★',img('bow'),'<svg viewBox="0 0 40 40" width="34"><path fill="#efb43e" d="M17 6a3 3 0 1 1 6 0Q33 8 32 22L37 29H3L8 22Q7 8 17 6M15 31a5 5 0 0 0 10 0"/></svg>','❄︎']
const titles=[story.intro,story.greeting,'Our memories','Decorate our tree','A Christmas gift',story.finalHeading]
const center=[
`<div class="flap"></div><div class="flap other"></div><div class="strap"></div>${img('bow','ribbon',false)}<div class="copy"><small>Christmas · ${story.christmasYear}</small><h1></h1><button class="primary" id="open">Open your Christmas surprise <span>→</span></button></div>${couple(false)}`,
`<h2></h2><p>Tap the cottage windows and lantern to light the night.</p><button id="house" aria-label="Cottage windows" aria-pressed="false">${img('house')}</button><button id="lamp" aria-label="Lantern" aria-pressed="false">${lamp}</button>${img("sled","model sled")}${next('Explore our little world')}`,
`<h2></h2><div class="cord"></div><div class="album"><div class="strip"></div><button id="prev" aria-label="Previous memory">←</button><button id="forward" aria-label="Next memory">→</button><button id="pause">Pause slideshow</button></div><p id="counter" aria-live="polite"></p>${next('To our tree')}`,
`<h2></h2>${tree}${img("topper","model topper")}<div class="tray">${story.ornaments.map((o,i)=>`<button aria-label="${o.label}">${marks[i]}</button>`).join('')}</div><p id="note" aria-live="polite"></p><div id="status"></div>${next('Find your gift')}`,
`<h2></h2>${img("gifts","model gifts")}<button id="box" aria-label="Open gift"><i>${img('bow')}</i></button><button class="read primary">Open my letter</button>${next('One last page')}`,
`<h2></h2>${tree}${img("heart","model heart")}${lamp}${lamp}<p></p><div class="actions"><button class="read">Read my letter again</button><button id="replay">Replay our Christmas</button></div>`]
const plane=(d,c,html='')=>`<div class="layer ${c}" style="--d:${d}" aria-hidden="true">${html}</div>`
$('main').innerHTML=center.map((body,i)=>{
 const art=(n,c)=>img(n,c,i!==0)
 return `<section id="page${i}" class="s${i}" tabindex="-1">
 ${plane(.1,'stars',repeat(65,j=>`<i style="left:${(j*37)%100}%;top:${(j*j*13+j*7)%83}%;font-size:${j%7===0?20:7}px">${j%4?'·':'✦'}</i>`))}
 ${plane(.22,'far')}${plane(.32,'forest',repeat(9,j=>art('fir','')))}
 ${plane(.43,'snow')}${plane(.49,'homes',art('house','left')+art('blue','right'))}
 ${i===1?plane(.51,'square',art('clock','tower')+art('chalet','greenhouse'))+plane(.59,'street',art('bakery','store')+art('blue','cabin')):''}
 ${plane(.56,'bank')}${plane(.66,'pines',art('fir','left')+art('fir','right'))}
 ${plane(.7,'strings',repeat(6,j=>`<b style="left:${[13,19,26,74,81,87][j]}%;height:${[33,22,14,14,22,33][j]}%">★</b>`))}
 <div class="content">${body}</div>
 ${plane(.81,'drift')}${repeat(3,j=>plane(.85+j*.05,'rim r'+j))}${plane(1,'trim',repeat(4,j=>art('holly','leaf l'+j)))}
 </section>`
}).join('')+'<div class="snowfall" aria-hidden="true"><canvas></canvas><canvas></canvas></div>'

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
 ${plane(.13,'stars',repeat(30,j=>`<i style="top:${j*37%95}%;left:${j*19%97}%">✦</i>`))}
 ${plane(.25,'vista',name==='globe'?img('peaks'):img('holly')+img('holly'))}
 ${plane(.38,'ledge')}
 <div class="prose"><small>✦ &nbsp; ${chapter.kicker} &nbsp; ✦</small><h2></h2><p></p></div>
 <button class="keepsake" aria-label="${chapter.action}">
 ${img(name)}
 ${name==='globe'?`<span class="flurry">${repeat(45,j=>`<i style="left:${j*31%100}%;animation-delay:-${j*.31}s"></i>`)}</span>`:''}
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
function go(i){sections[i].focus({preventScroll:true});sections[i].scrollIntoView({behavior:motion.matches?'instant':'smooth'})}
all('.next').forEach((b,i)=>{
 b.href='#'+sections[i+2].id
 b.onclick=e=>{e.preventDefault();go(i+2)}
})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||$('dialog').open||!['PageDown','PageUp'].includes(e.key))return
 const current=sections.findIndex(s=>s.getBoundingClientRect().bottom>innerHeight/2)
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
 card.innerHTML=`<span class="paperCard"><span class="message"></span><span class="print"><img loading="lazy" decoding="async" draggable="false" alt="" src="${m.src||'art/'+pictures[i%6]+'.webp'}"><i>♥</i></span></span>`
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
const pine=$('.s3 .tree')
function update(note){
 const left=all('.tray button:not(:disabled)').length
 $('#note').textContent=note||'Choose an ornament for our tree.'
 $('#status').innerHTML=(left?left+' left':'All lit up!')+' <button id="reset">Reset</button>'
 $('#reset').onclick=()=>{all('.tray button').forEach(b=>b.disabled=false);all('.bauble').forEach(b=>b.remove());pine.classList.remove('lit');update();$('.tray button').focus()}
 if(!left){pine.classList.add('lit');burst(pine)}
}
all('.tray button').forEach((b,i)=>b.onclick=()=>{
 b.disabled=true
 pine.insertAdjacentHTML('beforeend',`<span class="bauble o${i}">${marks[i]}</span>`)
 update(story.ornaments[i].message)
 $('.tray button:enabled,#reset').focus({preventScroll:true})
})
update()
const letter=$('dialog')
$('dialog p').textContent=story.loveLetter
let timer
all('.read,#box').forEach(b=>b.onclick=()=>{
 clearTimeout(timer)
 const delay=!motion.matches&&!$('#box').classList.contains('opened')&&$('.s4').contains(b)
 $('#box').classList.add('opened')
 timer=setTimeout(()=>{b.focus({preventScroll:true});letter.showModal()},delay?550:0)
})
$('#closeLetter').onclick=()=>letter.close()
$('#secret').onclick=()=>{$('#secret').textContent='One more Christmas wish — you ♥';burst(letter)}
$('#replay').onclick=()=>{
 clearTimeout(opening);opening=null;clearTimeout(timer)
 sections[0].classList.remove('unwrap');sections[1].classList.remove('seen')
 all('[aria-pressed]').forEach(b=>b.ariaPressed='false')
 resetChapters();memory(-index);setPaused(false);$('#reset').click();$('#box').classList.remove('opened');$('#secret').textContent='Unseal a little wish ♡'
 sections[0].focus({preventScroll:true});scrollTo(0,0)
}
const active=new Set()
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.classList.toggle('active',isIntersecting)
 if(target.matches(".s2"))schedule()
 if(isIntersecting){target.classList.add("seen");active.add(target);if(x||y)queuePointer()}else active.delete(target)
}))
sections.forEach(s=>observer.observe(s))
// Only update pointer depth while the pointer is moving. Native scroll timelines
// move the artwork independently, leaving the browser in control of scrolling.
const depthGroups=new Map()
for(const [i,section] of sections.entries()){
 const layers=[...section.querySelectorAll('.layer,.model')]
 depthGroups.set(section,layers.map(el=>[el,Number(el.style.getPropertyValue('--d'))||.78]))
 if(!i)continue
 const drift=document.createElement('div')
 drift.className='seam'
 drift.ariaHidden='true'
 drift.innerHTML='<div class="snowcut"></div><span>✦</span>'
 section.before(drift)
}
let x=0,y=0,u=0,v=0,pending=0
function pointerFrame(){
 pending=0
 if(motion.matches)return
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
 if(!pending&&!motion.matches)pending=requestAnimationFrame(pointerFrame)
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||motion.matches)return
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
  const w=c.width=Math.min(2000,innerWidth+80),h=Math.min(1200,innerHeight)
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

// Opening paper theatre. The same clock drives every depth plane.
function journey(){
 if(motion.matches||$('#journey'))return
 history.scrollRestoration='manual'
 const stage=document.createElement('aside')
 stage.id='journey'
 stage.setAttribute('aria-label','A Christmas journey through the village toward the mountains')
 const contour='M0 0H1000V1000H0Z M500 39 Q535 83 735 90 Q747 151 879 157 Q965 164 948 255 Q971 293 961 385 L962 815 Q946 872 848 879 Q821 920 713 916 Q551 920 500 965 Q440 919 292 919 Q179 923 146 878 Q40 869 39 803 L39 367 Q23 301 51 260 Q18 173 125 155 Q249 149 265 90 Q457 83 500 39Z'
 const arch=['#507e90','#80adba','#bdd9df'].map((color,i)=>`<svg class="cutframe" aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path fill-rule="evenodd" fill="${color}" transform="translate(500 500) scale(${.91+i*.045}) translate(-500 -500)" d="${contour} M-100 -100H1100V1100H-100Z M0 0H1000V1000H0Z"/></svg>`).join('')
 const cut=(name,x,w,y=74)=>`<img alt="" src="art/${name}.webp" style="left:${x}%;width:${w}%;top:${y}%">`
 const gate=(at,html,kind='')=>`<div class="gate ${kind}" data-at="${at}">${html}</div>`
 const trees=(at,x,w)=>gate(at,cut('fir',x,w)+cut('fir',100-x,w),'grove')
 stage.innerHTML=`<div class="night">${repeat(85,i=>`<i style="left:${i*37%100}%;top:${(i*29+i*i*7)%67}%;font-size:${i%5?9:22}px">✦</i>`)}<b></b></div>
 <div class="valley"></div>
 <div class="camera">
 ${gate(8.7,cut('peaks',50,206,73),'summit')}
 ${gate(6,cut('peaks',-3,95,71)+cut('peaks',103,95,71),'pass')}
 ${trees(5.2,12,45)}
 ${gate(4.5,cut('clock',23,28)+cut('blue',77,32))}
 ${gate(3.65,cut('bakery',78,34)+cut('chalet',22,25))}
 ${gate(3,cut('house',15,37)+cut('fir',86,36))}
 ${trees(2.15,17,40)}
 ${trees(1.45,15,50)}
 ${trees(.65,18,40)}
 ${trees(-.1,13,54)}
 </div>
 <div class="banks"></div>
 <div class="wish" aria-label="Merry Christmas"><div class="festoon">${repeat(13,i=>`<i style="--n:${i};--drop:${36-(i-6)**2}"></i>`)}</div>${['Merry','Christmas'].map(word=>`<strong aria-hidden="true">${word==='Merry'?img('cap','hat',false):''}${[...word].map(c=>`<span>${c}</span>`).join('')}</strong>`).join(' ')}</div>
 <div class="dusk"></div>
 ${arch}
 <div class="flakes">${repeat(72,i=>`<i style="--fx:${i*67%100}vw;--fy:${i*29%100}vh;left:var(--fx);top:var(--fy);width:${i%5+2}px;animation-delay:-${i%17*.24}s"></i>`)}</div>
 <button id="skip">Skip intro &nbsp; →</button><div class="timeline"></div>`
 document.body.append(stage)
 $('main').inert=true
 document.documentElement.classList.add('watching')
 scrollTo(0,0)
 const skip=$('#skip')
 const duration=8400
 function finish(){
  if(!stage.isConnected)return
  stage.remove()
  scrollTo(0,0)
  $('main').inert=false
  document.documentElement.classList.remove('watching')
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
 // Drive the trip and the greeting from one timeline. Ease into the summit.
 const track=[[0,0],[.4,6.25],[.49,7.32],[.6,7.57],[1,7.67]]
 const play=(el,frames)=>el.animate(frames,{duration,fill:'both'})
 for(const layer of stage.querySelectorAll('.gate')){
  const at=Number(layer.dataset.at)
  const project=t=>'translateZ('+Math.min(695,(t-at)*530)+'px)'
  play(layer,track.map(([offset,t])=>({offset,transform:project(t)})))
  if(at<6){
   const exit=(at+1.31)*.4/6.25
   play(layer,[{opacity:1,offset:exit-.028},{opacity:0,offset:exit},{opacity:0,offset:1}])
  }
 }
 stage.querySelectorAll('.cutframe').forEach((el,i)=>play(el,[
  {transform:'scale(1)'},{transform:'scale(1.02)',offset:.86},
  {transform:'scale('+(1.55+i*.22)+')'}
 ]))
 play(stage.querySelector('.night b'),[{opacity:1,offset:.36},{opacity:0,offset:.46},{opacity:0}])
 stage.querySelectorAll('.wish span').forEach((el,i)=>{
  const start=.415+i*.007
  play(el,[{offset:start,opacity:0,transform:'translateY(.35em) scale(.65)'},{offset:start+.07,opacity:1,transform:'translateY(-.05em) scale(1.05)'},{offset:start+.1,opacity:1,transform:'none'},{opacity:1,transform:'none'}])
 })
 play(stage,[{opacity:1,offset:.90},{opacity:0}]).onfinish=finish
}
journey()
$('#replay').addEventListener('click',journey)
