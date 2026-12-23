const stage=+document.body.dataset.stage
const [title,lines,hint,note,joke]=[
 ['Поздравляю!', ['Ты получил набор вещей, которые никто не просил. Однако не спеши радоваться.','Для продолжения тебе необходимо обнаружить объект.'],'[место]','Сотри покрытие или нажми на него','Заявление на радость пока на рассмотрении.'],
 ['Квалификация повышена',['Поздравляем! Объект найден.','Ваша квалификация повышена до уровня «человек, которому можно доверить открытие консервной банки».','Для дальнейшего повышения квалификации проследуйте'],'[подсказка]','Сотри покрытие или нажми на него','Допуск к шпротам действует до конца праздников.'],
 ['Ошибка 31.12',['Произошла техническая ошибка.','Система обнаружила подозрительно высокий уровень ожиданий получателя.','Для устранения неполадки необходимо найти контрольный объект по адресу:'],'[место]','Приносим извинения за доставленные неудобства. Хотя, если честно, не очень.','Служба поддержки ушла за мандаринами.']
][stage-1]
const $=s=>document.querySelector(s)
$('h1').textContent=title
for(const line of lines){const p=document.createElement('p');p.textContent=line;$('#letter').append(p)}
$('strong').textContent=hint
$('#note').textContent=note
$('aside').textContent=joke
const music=$('audio'),btn=$('#sound')
music.volume=.36
function syncSound(){
 const silent=music.paused||music.muted
 btn.classList.toggle('silent',silent)
 btn.title=silent?'Включить звук':'Выключить звук'
 btn.setAttribute('aria-label',btn.title)
}
function startMusic(){
 music.play().catch(syncSound)
}
for(const event of ['playing','volumechange','pause','error'])music.addEventListener(event,syncSound)
let resumeMusic=false
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  resumeMusic=!music.paused&&!music.muted
  music.pause()
 }else if(resumeMusic){
  resumeMusic=false
  startMusic()
 }
})
btn.onclick=()=>{
 music.muted=music.paused?false:!music.muted
 if(music.paused)startMusic()
 syncSound()
}
const mail=$('#mail'), card=$('main')
// Wait for both Cyrillic faces, with a fallback for slow or failed requests.
const fontsReady=document.fonts ? Promise.allSettled([
 document.fonts.load('400 38px Pacifico','Лично в руки'),
 document.fonts.load('500 16px Comfortaa','Министерство')
]) : Promise.resolve()
const ready=Promise.race([Promise.allSettled([fontsReady,$(".village img").decode()]),new Promise(resolve=>setTimeout(resolve,4000))])
ready.then(()=>{
 $('#loader').remove()
 mail.hidden=false
})
$('#open').addEventListener('click',event=>{
 startMusic()
 mail.classList.add('opening')
 setTimeout(()=>{
  mail.remove()
  card.hidden=false
  updateMotion()
  if(event.detail===0)btn.focus({preventScroll:true})
 },matchMedia('(prefers-reduced-motion: reduce)').matches?0:850)
},{once:true})
function snowflake(ctx,x,y,r,color){
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(r/10,r/10)
 ctx.strokeStyle=color
 ctx.lineWidth=1.35
 ctx.lineCap='round'
 ctx.setLineDash([])
 ctx.beginPath()
 for(let i=0;i<6;i++){
  ctx.moveTo(0,0);ctx.lineTo(0,-9)
  ctx.moveTo(-2.6,-7.7);ctx.lineTo(0,-5);ctx.lineTo(2.6,-7.7)
  ctx.rotate(Math.PI/3)
 }
 ctx.stroke()
 ctx.restore()
}
const ornament=$('.rule canvas').getContext('2d')
for(const x of [51,135,219])snowflake(ornament,x,33,x===135?32:22,'#af202b')

const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
svg.setAttribute('class','lights')
svg.setAttribute('aria-hidden','true')
svg.setAttribute('preserveAspectRatio','none')
const lamps=[[26,28],[69,38],[112,23],[151,18],[199,32],[245,21],[288,23],[337,37],[375,23],[432,37],[485,34],[531,20],[585,21],[633,36],[683,26],[731,18],[787,36],[836,32],[885,21],[932,29],[986,36],[1034,23],[1081,30],[1145,20],[1190,33],[1232,24]]
svg.setAttribute('viewBox','28 0 1198 '+(stage===3?419:489))
if(stage===3){
 svg.innerHTML=lamps.map(([x,y],i)=>'<g style="animation-delay:-'+i*.73+'s"><circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff9cd" opacity=".54" style="filter:blur(6px)"/></g>').join('')
}else{
 // Match the third scene's light positions and pixel-art cable.
 const colors=['#ff50bd','#ff403d','#ffc624','#65f74a','#39cfff','#ff8bef','#ff4343','#ffcf25']
 const peaks=[0,125,236,362,496,556,712,810,944,1060,1164,1254]
 let wire='M0 0'
 for(let i=1;i<peaks.length;i++){
  const start=peaks[i-1],width=peaks[i]-start
  for(let dx=0;dx<width;dx+=5){
   const u=dx/width
   wire+='H'+(start+dx)+'V'+(3*Math.round(28*u*(1-u)))
  }
 }
 let strand='<path d="'+wire+'H1254" fill="none" stroke="#262126" stroke-width="5"/>'
 lamps.forEach(([x,y],i)=>{
  const j=peaks.findIndex(v=>v>x),left=peaks[j-1],right=peaks[j]
  const u=(x-left)/(right-left),top=3*Math.round(28*u*(1-u))
  y=Math.max(y,top+10)
  const color=colors[i%colors.length]
  strand+='<path stroke="#262126" stroke-width="5" d="M'+x+' '+top+'V'+y+'"/>'+
   '<g transform="translate('+x+' '+y+')" style="animation-delay:-'+i*.73+'s;color:'+color+'">'+
   '<circle r="19" fill="currentColor" style="filter:blur(10px)"/>'+
   '<rect x="-10" y="-10" width="20" height="20" rx="6" fill="currentColor"/>'+
   '<rect x="-6" y="-6" width="12" height="12" rx="3" fill="#ffffec"/></g>'
 })
 svg.innerHTML=strand
}
$('.village').append(svg)

const foil=$('#scratch'),f=foil.getContext('2d')
let g=f.createLinearGradient(0,180,750,0)
;['#afbbb9','#ffffff','#ccd8d5','#ffffff','#abbab9'].forEach((v,i)=>g.addColorStop(i/4,v))
f.fillStyle=g;f.fillRect(0,0,900,180)
for(let i=0;i<32000;i++){f.fillStyle=i%2?'#fff5':'#244e5022';f.fillRect(Math.random()*900,Math.random()*180,2,2)}
f.strokeStyle='#69471999';f.setLineDash([9,7]);f.lineWidth=2;f.strokeRect(12,12,876,156)
// Canvas text must be drawn after the Cyrillic font has loaded.
ready.then(()=>{
 if(!foil.isConnected||cleared)return
 f.save()
 f.globalCompositeOperation='source-over'
 f.fillStyle='#243c38'
 f.font='500 39px Comfortaa, sans-serif'
 f.textAlign='center'
 const label='СТЕРЕТЬ ПОКРЫТИЕ'
 f.fillText(label,450,104)
 const offset=f.measureText(label).width/2+43
 for(const x of [450-offset,450+offset])snowflake(f,x,90,22,'#243c38')
 f.restore()
})
f.globalCompositeOperation='destination-out';f.setLineDash([]);f.strokeStyle='#000';f.lineWidth=98;f.lineCap='round'
const cover=$('#reveal'), result=$('#hint')
// Estimate cleared area on a small grid without reading pixels from the canvas.
const cells=new Uint8Array(90*18)
let cleared=0,prev,active,rect,origin,dragged=false
function reveal(){
 if(!cover.isConnected)return
 active=null
 cover.remove()
 result.removeAttribute('aria-hidden')
 result.focus({preventScroll:true})
 if(stage!==3)$('#note').textContent='Рассекречено. Съедать документ необязательно.'
}
function mark(x,y){
 for(let j=Math.max(0,Math.floor(y/10)-5);j<18&&j*10<y+49;j++){
  for(let i=Math.max(0,Math.floor(x/10)-5);i<90&&i*10<x+49;i++){
   const k=j*90+i
   if(!cells[k]&&(10*i+5-x)**2+(10*j+5-y)**2<49**2){
    cells[k]=1
    cleared++
   }
  }
 }
}
function rub(e){
 if(active!==e.pointerId)return
 if(Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>6)dragged=true
 const x=(e.clientX-rect.left)*900/rect.width,y=(e.clientY-rect.top)*180/rect.height
 const [a,b]=prev||[x,y]
 f.beginPath();f.moveTo(a,b);f.lineTo(x,y);f.stroke()
 const steps=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/12))
 for(let i=1;i<=steps;i++)mark(a+(x-a)*i/steps,b+(y-b)*i/steps)
 prev=[x,y]
 if(cleared>cells.length*.38)reveal()
}
cover.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 rect=cover.getBoundingClientRect()
 origin={x:e.clientX,y:e.clientY}
 dragged=false
 active=e.pointerId
 cover.setPointerCapture(active)
 prev=null
 rub(e)
}
cover.onpointermove=rub
cover.onlostpointercapture=()=>active=null
cover.onclick=e=>{if(!dragged||e.detail===0)reveal()}
const c=$('#town').getContext('2d')
const flakes=Array.from({length:105},()=>[Math.random()*240,Math.random()*82,Math.random()+.4])
function draw(t){
 c.clearRect(0,0,240,82)
 c.fillStyle='#fffc'
 for(let [x,y,v] of flakes)c.fillRect(Math.round(x+Math.sin(t/1200+y)*2),Math.round((y+t*v/110)%82),1,1)
 const img=$('.village img')
 if(stage===3&&t%4000>3800&&img.naturalWidth)c.drawImage(img,28,1013,1198,20,6,35,240,4)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let frame
function animate(t){
 draw(t)
 frame=requestAnimationFrame(animate)
}
function updateMotion(){
 cancelAnimationFrame(frame)
 if(card.hidden||document.hidden)return
 if(reduced.matches)draw(0)
 else animate(performance.now())
}
reduced.addEventListener('change',updateMotion)
document.addEventListener('visibilitychange',updateMotion)
