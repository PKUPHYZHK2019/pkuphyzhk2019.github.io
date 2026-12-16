const $=selector=>document.querySelector(selector)
// One silent film carries all five crops, so even a paused frame stays aligned.
const film=$('#frames')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const viewer=$('#viewer')
const figure=$('.instrument')
const stage=figure.parentNode
const motion=$('#motion')
const expand=$('#expand')
const labels=['Density cutaway','Outer surface','Diffraction cutaway','Diffraction slice','Density slice']
const panels=labels.map((label,i)=>{
  const button=document.createElement('button')
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=264
  button.setAttribute('aria-label',label)
  button.className='sample sample-'+i
  button.append(canvas)
  $('#views').append(button)
  button.onclick=()=>i===center ? toggleViewer() : focusView(i)
  return {button,ctx:canvas.getContext('2d',{alpha:false})}
})
let center=0
function focusView(index){
  center=(index+panels.length)%panels.length
  panels.forEach(({button},i)=>{
    button.dataset.slot=(i-center+panels.length)%panels.length
    button.setAttribute('aria-pressed',String(i===center))
  })
}
focusView(0)
drawSky($('#sky'))
$('#previous').onclick=()=>focusView(center-1)
$('#next').onclick=()=>focusView(center+1)

const poster=new Image()
function drawFrame(){
  const source=film.readyState>=2?film:poster
  if(source===poster&&!poster.naturalWidth)return
  panels.forEach(({ctx},i)=>ctx.drawImage(source,264*i,0,264,264,0,0,264,264))
}
poster.onload=drawFrame
poster.src='./media/melbourne.jpg'
film.muted=true
film.addEventListener('loadeddata',drawFrame)
film.addEventListener('seeked',drawFrame)
let scheduled=false
function scheduleFrame(){
  if(scheduled||film.paused)return
  scheduled=true
  function tick(){
    scheduled=false
    drawFrame()
    scheduleFrame()
  }
  if(film.requestVideoFrameCallback)film.requestVideoFrameCallback(tick)
  else requestAnimationFrame(tick)
}
function updatePlayback(){
  const stopped=film.paused
  motion.setAttribute('aria-label',stopped?'Play animation':'Pause animation')
  motion.querySelector('path').setAttribute('d',stopped?'M6 4L19 12 6 20Z':'M8 5v14m8-14v14')
  scheduleFrame()
}
let wantsPlay=!reduced.matches
let inView=true
function playback(){
  if(!wantsPlay||document.hidden||!inView)film.pause()
  else film.play().catch(()=>{if(film.paused)updatePlayback()})
}
motion.onclick=()=>{wantsPlay=film.paused;playback()}
film.onplay=film.onpause=updatePlayback
reduced.addEventListener('change',e=>{wantsPlay=!e.matches;playback()})
document.addEventListener('visibilitychange',playback)
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting
  playback()
}).observe(figure)
function toggleViewer(){
  if(viewer.open){viewer.close();return}
  viewer.append(figure)
  expand.setAttribute('aria-label','Close enlarged animation')
  expand.querySelector('path').setAttribute('d','M5 5L19 19M5 19L19 5')
  viewer.showModal()
  expand.focus({preventScroll:true})
}
expand.onclick=toggleViewer
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onclose=()=>{
  stage.append(figure)
  expand.setAttribute('aria-label','Enlarge animation')
  expand.querySelector('path').setAttribute('d','M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6')
  expand.focus({preventScroll:true})
}

function nav(open){
  $('#nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>nav(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))nav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)})

const cards=[...document.querySelectorAll('article')]
const filters=document.querySelectorAll('[data-filter]')
for(const filter of filters){
  filter.onclick=()=>{
    for(const item of filters)item.setAttribute('aria-pressed',String(item===filter))
    for(const card of cards)card.hidden=filter.dataset.filter!=='all'&&card.dataset.kind!==filter.dataset.filter
  }
}
const dialog=$('#project-dialog')
const panel=$('#detail')
for(const card of cards){
  const media=card.querySelector('.media').firstElementChild
  if(media.tagName==='CANVAS')drawPanel(media)
  const title=card.querySelector('h3')
  const text=title.textContent
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-haspopup','dialog')
  button.textContent=text
  button.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#out"/></svg>')
  title.replaceChildren(button)
  button.onclick=()=>{
    const img=new Image()
    img.src=media.tagName==='CANVAS'?media.toDataURL():media.src
    img.alt=media.alt||''
    const heading=document.createElement('h2')
    heading.id='detail-title'
    heading.textContent=text
    const story=card.querySelector('.story').cloneNode(true)
    story.hidden=false
    panel.replaceChildren(img,card.querySelector('.label').cloneNode(true),heading,story)
    dialog.showModal()
    dialog.scrollTop=0
  }
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
