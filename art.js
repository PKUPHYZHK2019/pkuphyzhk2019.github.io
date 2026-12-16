// Abstract illustrations, drawn in the browser. No measured data.
function randomSeries(seed) {
  return () => ((seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296)
}
const {cos,sin,PI,sqrt,pow,exp}=Math, tau=PI*2
// Decorative orbital paths behind the five original views.
function drawSky(canvas){
  const ctx=canvas.getContext('2d'),rng=randomSeries(91)
  ctx.scale(2,2)
  ctx.translate(385,280)
  const dot=(x,y,r,c)=>{
    ctx.fillStyle=c
    ctx.beginPath()
    ctx.arc(x,y,r,0,tau)
    ctx.fill()
  }
  const ring=(rx,ry,tilt,color,dash=[])=>{
    ctx.beginPath()
    ctx.ellipse(0,0,rx,ry,tilt,0,tau)
    ctx.strokeStyle=color
    ctx.setLineDash(dash)
    ctx.lineWidth=.85
    ctx.stroke()
  }
  for(let i=0;i<3900;i++){
    const theta=rng()*tau, r=.5+.64*rng()
    const x=r*340*cos(theta),y=r*250*sin(theta)
    dot(x,y,.15+rng()**5*1.2,'rgba(143,183,255,'+rng()*.56*Math.max(0,1.2-r)*2+')')
  }
  for(let i=0;i<1800;i++){
    const a=rng()*tau,r=270+33*(rng()+rng()+rng()-1.5)
    dot(r*cos(a),r*.53*sin(a)-.33*r*cos(a),.3+rng()**5,'rgba(134,165,255,'+rng()*.54+')')
  }
  ring(314,205,-.15,'#87b1ff73')
  ring(321,211,-.15,'#7b9bf966',[1,7])
  ring(347,141,-.39,'#8f9df552')
  ring(285,179,.29,'#b396ff45')
  ring(192,192,0,'#b3c5fd55',[1,6])
  ring(184,184,0,'#b3c5fd38')
  for(let i=0;i<120;i++){
    const a=tau*i/120
    ctx.beginPath()
    ctx.moveTo(175*cos(a),175*sin(a))
    const r=i%10?178:183
    ctx.lineTo(r*cos(a),r*sin(a))
    ctx.strokeStyle=i%10?'#a1bfff66':'#b8ceffbc'
    ctx.stroke()
  }
  for(let i=0;i<13;i++){
    const a=tau*i/13+.12
    const x=314*cos(a)*cos(-.15)-205*sin(a)*sin(-.15)
    const y=205*sin(a)*cos(-.15)+314*cos(a)*sin(-.15)
    ctx.shadowColor='#7098ff'
    ctx.shadowBlur=11
    dot(x,y,1.4+rng()*1.1,i%3?'#aedcff':'#ffbe8c')
    ctx.shadowBlur=0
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
