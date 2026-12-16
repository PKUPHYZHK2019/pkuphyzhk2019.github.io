// Abstract illustrations, drawn in the browser. No measured data.
function randomSeries(seed) {
  return () => ((seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296)
}
const {cos,sin,PI,sqrt,pow,exp}=Math, tau=PI*2
function drawField(canvas, mode, t) {
  const ctx=canvas.getContext('2d')
  const rnd=randomSeries(3481)
  const w=canvas.width, h=canvas.height
  ctx.resetTransform()
  ctx.clearRect(0,0,w,h)
  ctx.translate(w*.497,h*.485)
  const scale=Math.min(w/720,h/540)
  ctx.scale(scale,scale)
  ctx.rotate(-.42)
  const a=t*.12
  ctx.lineWidth=.7
  for(let i=0;i<5;i++){
    ctx.beginPath()
    ctx.ellipse(0,0,266+i*13,62+22*i,.11*i-.18,0,tau)
    ctx.strokeStyle='rgba(63,103,235,'+(.42-i*.046)+')'
    ctx.stroke()
  }
  for(let i=0;i<3000;i++){
    const ang=tau*rnd(), len=163+pow(rnd(),2)*184
    const r=.3+pow(rnd(),6)*1.7
    ctx.fillStyle=i%6===0?'#1641b675':'#486dfc49'
    ctx.fillRect(len*cos(ang),len*.75*sin(ang),r,r)
  }
  const colors=['#092b9c','#1841d4','#244bef','#3766fb','#698cff','#96b8ff','#c6d5ff']
  for(let i=0;i<34000;i++){
    const u=(i+.5)/34000, v=Math.acos(2*u-1)
    const p=i*2.3999632297+a, sv=sin(v),cv=cos(v)
    const wave=sin(5*v+2.5*sin(p*2+a)*sv+t*.18)
    const radial=mode===0?161+25*wave+12*cos(4*p+v)*sv:mode===1?125+62*cos(4*v+t*.23):141+48*sin(3*p+v*4)*sv
    const d=radial+(rnd()-.5)*(7+48*pow(rnd(),5))
    const x=d*sv*cos(p),y=d*cv,z=d*sv*sin(p)
    const size=.8+rnd()*1.3+(z+180)*.0023
    const bright=2.4+wave*1.8+1.4*sin(11*v+sv*3*sin(p*2))-.008*y-.005*x
    ctx.fillStyle=colors[Math.max(0,Math.min(6,Math.floor(bright)))]
    ctx.globalAlpha=.45+.5*rnd()
    ctx.fillRect(x,y,size,size)
  }
  ctx.globalAlpha=1
  for(let i=0;i<4100;i++){
    const k=rnd()*2-1, u=rnd(),x=k*355
    const y=42*sin(k*3.7+a)-34*k+((rnd()+rnd()+rnd())-1.5)*(8+u*u*105)
    ctx.fillStyle=i%6?'#2348e398':'#fff'
    const r=.4+2*rnd()
    ctx.fillRect(x,y,r,r)
  }
}

function drawPanel(canvas){
  const mode=canvas.dataset.art
  const ctx=canvas.getContext('2d')
  const rnd=randomSeries(187)
  canvas.width=1000
  canvas.height=602
  ctx.translate(500,301)
  const rect=(color,x,y,s)=>{ctx.fillStyle=color;ctx.fillRect(x,y,s,s)}
  const spot=(x,y,r,colors)=>{
    const grad=ctx.createRadialGradient(x,y,0,x,y,r)
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color))
    ctx.fillStyle=grad
    ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  rect('#040920',-500,-301,1000)
  if(mode==='pulse'){
    spot(80,0,680,['#3d28af','#10178a','#030823'])
    ctx.rotate(-.31)
    ctx.globalCompositeOperation='lighter'
    for(let i=0;i<6200;i++){
      const x=rnd()*1200-600,y=(rnd()+rnd()+rnd()-1.5)*(.21*Math.abs(x-100)+40)
      rect('#1762db66',x,y,rnd()*2.8)
    }
    for(let i=0;i<460;i++){
      const v=(rnd()-.5)*2
      ctx.beginPath()
      ctx.moveTo(-650,v*158)
      ctx.bezierCurveTo(-300,v*67,175,v*-55,650,v*126)
      ctx.lineWidth=.35+rnd()*2
      ctx.strokeStyle=i%7?'#2573ff15':'#d9aaff20'
      ctx.stroke()
    }
    for(let i=0;i<25;i++){
      ctx.strokeStyle='#54c9ff5a'
      ctx.lineWidth=.6+rnd()*1.7
      ctx.beginPath()
      ctx.ellipse(34,0,18+i*4,30+i*13,.045,0,tau)
      ctx.stroke()
    }
    spot(25,0,180,['#fff','#7880fa80','#493be700'])
    spot(25,0,34,['#fff','#c3d4ff00'])
  }else if(mode==='atoms'){
    spot(180,-160,850,['#fcad75','#a33f22','#2b1424','#0d1426'])
    const beads=[]
    for(let i=0;i<3700;i++){
      const v=(i+.5)/3700*2-1,u=i*2.39996,d=sqrt(1-v*v)
      const z=d*sin(u),r=223+(rnd()**10)*95
      beads.push([d*cos(u)*r-30,v*r+26,z])
    }
    beads.sort((a,b)=>a[2]-b[2])
    for(const [x,y,z] of beads){
      const l=Math.max(0,.004*x-.003*y+.23*z)
      const r=(.9+.3*z)*(.58+rnd()*.65)*9
      ctx.globalAlpha=z<0?.55:1
      const g=ctx.createRadialGradient(x+.28*r,y-.44*r,0,x,y,r)
      g.addColorStop(0,l>.46?'#fffad6':'#ffb76e')
      g.addColorStop(.35,l>.46?'#ffa44b':'#be4d22')
      g.addColorStop(1,l>.46?'#b4420a':'#381127')
      ctx.fillStyle=g
      ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
    }
    ctx.globalAlpha=1
  }else if(mode==='diffraction'){
    const pixels=ctx.createImageData(1000,602)
    for(let i=0;i<pixels.data.length;i+=4){
      const x=i/4%1000-504,y=Math.floor(i/4000)-298
      const d=Math.hypot(x,y),a=Math.atan2(y,x)
      const s=d*(1+.07*cos(6*a+.3)+.05*sin(3*a))
      const signal=.5+.5*cos(.134*s+.37*sin(d*.2))
      const intensity=Math.min(1,(signal**3+.12)*exp(-d/340)*1.9+.4*exp(-d/150)+.12*rnd())
      pixels.data[i]=4+196*intensity**5
      pixels.data[i+1]=19+231*intensity**1.5
      pixels.data[i+2]=44+211*intensity**.85
      pixels.data[i+3]=255
    }
    ctx.putImageData(pixels,0,0)
  }else{
    rect('#150847',-500,-301,1000)
    ctx.globalCompositeOperation='lighter'
    for(let i=0;i<180;i++){
      const n=i/180-.5
      ctx.beginPath()
      for(let x=-500;x<=500;x+=3){
        const y=370*n+143*cos(x/184+4*n)+80*sin(x/87-5*n)
        ctx.lineTo(x,y)
      }
      ctx.strokeStyle=i%8===0?'#c097ffbd':'#5839cc59'
      ctx.stroke()
    }
  }
}
