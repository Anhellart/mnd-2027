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
const foil=$('#scratch'),f=foil.getContext('2d')
let g=f.createLinearGradient(0,180,750,0)
;['#afbbb9','#ffffff','#ccd8d5','#ffffff','#abbab9'].forEach((v,i)=>g.addColorStop(i/4,v))
f.fillStyle=g;f.fillRect(0,0,900,180)
for(let i=0;i<32000;i++){f.fillStyle=i%2?'#fff5':'#244e5022';f.fillRect(Math.random()*900,Math.random()*180,2,2)}
f.strokeStyle='#69471999';f.setLineDash([9,7]);f.lineWidth=2;f.strokeRect(12,12,876,156)
f.fillStyle='#243c38';f.font='bold 39px monospace';f.textAlign='center';f.fillText('✦  СТЕРЕТЬ ПОКРЫТИЕ  ✦',450,104)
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
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
const [horizon,ice,dark,trees,hills]=[
 ['#ace2df','#c7ebe9','#154c50','#30786b','#60acb3'],
 ['#bbe8c2','#d4efda','#204b39','#418657','#69b088'],
 ['#ac6651','#ead4c7','#342828','#37544a','#82443b']
][stage-1]
const snow='#fffaf1',gold='#ffd26c'
let sky=c.createLinearGradient(0,0,0,75)
sky.addColorStop(0,getComputedStyle(document.body).getPropertyValue('--base').trim());sky.addColorStop(1,horizon)
box(0,0,240,82,sky)
for(let y=-13;y<=13;y++){let d=Math.round(Math.sqrt(175-y*y));box(168-d,22+y,2*d,1,snow)}
for(let x=0;x<240;x++){
 let h=Math.round(36+7*Math.sin(x/17)+4*Math.cos(x/10))
 box(x,h,1,50,hills);box(x,h,1,2,ice)
}
function pine(x,y,h,lit=false){
 box(x-1,y-h,3,h,dark)
 for(let j=0;j<3;j++){
 let top=y-h+j*h*.2
 for(let i=0;i<h*.39;i++){
 let w=Math.floor(i*(.43+j*.09))
 box(x-w,top+i,2*w+1,1,i<h*.13?snow:i<h*.2?ice:j===2?dark:trees)
 if(lit&&i%5===3)box(x+(i%2?w:-w),top+i,2,2,i%2?gold:'#fa6644')
 }}
 if(lit){box(x-3,y-h,7,1,gold);box(x,y-h-3,1,7,gold)}
}
for(let x=0;x<240;x+=7)pine(x,62,12+Math.random()*19)
box(0,61,240,21,ice)
function house(x,y,w){
 box(x-w,y-w,2*w,w,'#903e30');box(x-w,y-w,2*w,4,'#592733')
 box(x+w-7,y-w*2+3,5,14,'#932e27');box(x+w-8,y-w*2+2,7,2,snow)
 for(let i=0;i<w+4;i++){box(x-i,y-2*w+i,2*i+1,5,dark);box(x-i,y-2*w+i,2*i+1,3,snow)}
 for(let a of [-.65,.45]){let u=x+a*w;box(u-1,y-w+5,7,9,dark);box(u,y-w+6,5,7,gold);box(u+2,y-w+6,1,7,'#ad5936');box(u,y-w+9,5,1,'#ad5936')}
 box(x-3,y-10,6,10,dark);box(x+1,y-5,1,1,gold)
}
house(64,65,14);house(179,67,16);house(108,70,23)
for(let x=0;x<240;x++)box(x,69+3*Math.sin(x/23),1,18,snow)
for(let [x,h] of [[6,72],[28,50],[47,34],[145,55],[203,43],[229,69]])pine(x,78,h,x===145||x===28)
const back=c.getImageData(0,0,240,82)
const flakes=Array.from({length:105},()=>[Math.random()*240,Math.random()*82,Math.random()+.4])
function draw(t){
 c.putImageData(back,0,0)
 for(let [x,y,v] of flakes)box(x+Math.sin(t/1200+y)*2,(y+t*v/110)%82,1,1,snow)
 if(stage===3&&t%4000>3800)c.putImageData(back,6,0,0,35,240,4)
}
const motion=$('#motion'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
let frame,paused=false
function animate(t){
 draw(t)
 frame=requestAnimationFrame(animate)
}
function updateMotion(){
 cancelAnimationFrame(frame)
 const stopped=paused||reduced.matches
 motion.hidden=reduced.matches
 motion.textContent=paused?'▶':'Ⅱ'
 motion.title=paused?'Возобновить анимацию':'Остановить анимацию'
 motion.setAttribute('aria-label',motion.title)
 document.body.classList.toggle('still',stopped)
 if(card.hidden||document.hidden)return
 if(stopped)draw(0)
 else animate(performance.now())
}
motion.onclick=()=>{paused=!paused;updateMotion()}
reduced.addEventListener('change',updateMotion)
document.addEventListener('visibilitychange',updateMotion)
