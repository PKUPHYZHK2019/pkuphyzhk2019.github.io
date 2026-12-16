const $=selector=>document.querySelector(selector)
const field=$('#hero-art')
const motion=$('#motion')
const captions=['Particle field','Polar lobes','Twisted shell']
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches
let scene=0
field.width=1440
field.height=1080
function show(step){
  scene=(scene+step+captions.length)%captions.length
  drawField(field,scene,scene*3)
  field.setAttribute('aria-label','Abstract illustration: '+captions[scene])
  $('#caption').textContent='0'+(scene+1)+'  /  '+captions[scene]
}
function setMotion(stop){
  paused=stop
  $('#artwork').classList.toggle('paused',stop)
  motion.setAttribute('aria-label',stop?'Play motion':'Pause motion')
  motion.querySelector('path').setAttribute('d',stop?'M6 4L19 12 6 20Z':'M8 5v14m8-14v14')
}
$('#previous').onclick=()=>show(-1)
$('#next').onclick=()=>show(1)
motion.onclick=()=>setMotion(!paused)
reduced.addEventListener('change',e=>setMotion(e.matches))
setMotion(paused)
show(0)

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
const dialog=$('dialog')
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
