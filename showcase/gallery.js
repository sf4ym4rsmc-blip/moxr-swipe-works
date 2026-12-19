const models={}, lands={};let zooReady;const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],dlg=q('dialog'),pic=q('img',dlg),source='';
let list=[],idx=0,tx,topic;
function show(n){idx=(n+list.length)%list.length;pic.src=list[idx].src;pic.alt=list[idx].alt;q('aside span',dlg).textContent=topic+'　'+(idx+1)+' / '+list.length}
const observer=new IntersectionObserver(entries=>entries.forEach(async e=>{
if(!e.isIntersecting)return;const art=e.target;observer.unobserve(art)
try{const res=await fetch(art.id+'.json');if(!res.ok)throw Error();const pics=await res.json();for(let img of all('img[data-idx]',art))img.src=pics[+img.dataset.idx]}
catch{setTimeout(()=>observer.observe(art),4000)}
}),{rootMargin:'650px 0px'})
for(const art of all('article')){
observer.observe(art)

let imgs=all('.gallery img',art),gallery=q('.gallery',art),copy=q('.copy',art),frames=all('button',gallery),active=0;
const scene=document.createElement('section'),controls=document.createElement('div'),no=all('article').indexOf(art),pad=n=>String(n).padStart(2,'0')
art.dataset.scene=art.id==='s1'?'left':(['s11','s12','s16','s18','s19','s27','s28'].includes(art.id)?'panorama':['left','right','left','panorama','right'][no%5])
scene.className='shot';controls.className='transport'
art.prepend(scene);scene.append(gallery,copy);copy.append(controls)
const motion={s5:[['sub','舱内漫游 · 三维预演']],s8:[['yuan','大水法 · 水景复原预演']],s9:[['mr-street','街区探索 · 第一视角'],['mr-game','异兽对战 · 游戏实录']],s23:[['theater','《仓颉造字》· 演出片段']]}
if(motion[art.id])for(const [file,cap] of motion[art.id]){
 const film=document.createElement('figure');film.className='film'
 film.innerHTML='<video muted loop playsinline webkit-playsinline x5-playsinline preload="none" poster="'+file+'.jpg" aria-label="'+cap+'"></video><figcaption>'+cap+'<button type="button">播放</button></figcaption>'
 art.append(film);const v=q('video',film),btn=q('button',film);v.muted=true;let hold=matchMedia('(prefers-reduced-motion: reduce)').matches
 const play=()=>{if(!v.src)v.src=file+'.mp4';v.play().catch(()=>btn.textContent='点击播放')}
 const toggle=()=>{hold=!v.paused;if(hold)v.pause();else play()}
 v.onclick=btn.onclick=toggle;v.onplaying=()=>btn.textContent='暂停';v.onpause=()=>btn.textContent='播放'
 new IntersectionObserver(es=>{if(es[0].isIntersecting&&!hold)play();else v.pause()},{threshold:.32}).observe(v)
}

controls.innerHTML='<button aria-label="上一幅">←</button><button class="read" aria-label="查看原图"><b>01</b> / '+pad(imgs.length)+'</button><button aria-label="下一幅">→</button><button class="expand">查看大图　⤢</button>'
const btns=all('button',controls)
let rail=null
if(art.classList.contains('field')){
 art.dataset.scene='panorama'
 rail=document.createElement('div');rail.className='reel'
 const caption=document.createElement('div');caption.className='legend'
 art.append(rail,caption)
 imgs.forEach((img,i)=>{
  let b=document.createElement('button');b.setAttribute('aria-label',img.alt);let thumb=img.cloneNode();thumb.alt='';b.append(thumb);rail.append(b)
  b.onclick=()=>{if(active===i)frames[i].click();else select(i)}
 })
}
function select(n){
 active=(n+frames.length)%frames.length
 frames.forEach((el,i)=>{el.classList.toggle('current',active===i);el.tabIndex=i===active?0:-1;el.setAttribute('aria-hidden',i!==active)})
 q('b',controls).textContent=pad(active+1)
 if(rail){
 all('button',rail).forEach((el,i)=>el.setAttribute('aria-pressed',String(active===i)))
 q('.legend',art).textContent=imgs[active].alt
 art.classList.toggle('double',imgs[active].alt==='拍摄设备演示'||imgs[active].alt==='头显体验与现场拍摄')
}
if(n!==0)imgs[active].loading='eager'
}
select(0)
btns[0].onclick=()=>select(active-1);btns[2].onclick=()=>select(active+1)
btns[1].onclick=btns[3].onclick=()=>frames[active].click()
let from
gallery.addEventListener('touchstart',e=>from=e.touches[0],{passive:true})
gallery.addEventListener('touchend',e=>{if(!from)return;let x=from.clientX-e.changedTouches[0].clientX,y=from.clientY-e.changedTouches[0].clientY;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4){e.preventDefault();select(active+Math.sign(x))}},{passive:false})

all('.gallery button',art).forEach((btn,n)=>btn.onclick=()=>{list=imgs;topic=q('h2',art).textContent;show(n);dlg.showModal()})}
q('#close').onclick=()=>dlg.close();all('aside button',dlg).forEach((b,i)=>b.onclick=()=>show(idx+(i?1:-1)));dlg.onkeydown=e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)};dlg.ontouchstart=e=>tx=e.touches[0].clientX;dlg.ontouchend=e=>{let dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>65)show(idx-Math.sign(dx))};
let prev;function mark(){let a=all('nav a').filter(b=>q(b.hash).getBoundingClientRect().top<170).pop();if(a===prev)return;prev?.classList.remove('on');prev=a;if(a){a.classList.add('on');q('nav').scrollLeft=a.offsetLeft-20}}addEventListener('scroll',mark,{passive:true});mark()
const sender=q('#send'),addr=q('input',sender);addr.value=location.origin+location.pathname
q('#share').onclick=()=>sender.showModal()
q('#dismiss').onclick=()=>sender.close()
q('#cpLink').onclick=async e=>{try{await navigator.clipboard.writeText(addr.value);e.target.textContent='链接已复制'}catch{addr.select();e.target.textContent='请长按上方网址复制'}}
const svc=q('#services'),slides=all('.service',svc),tabs=all('.tabs button',svc),pause=q('#stopCycle')
let currentSlide=0,visibleSlide=false,pausedSlide=matchMedia('(prefers-reduced-motion: reduce)').matches,interval,startX
function syncCycle(){
 clearInterval(interval);pause.textContent=pausedSlide?'继续轮播':'暂停轮播'
 if(!pausedSlide&&visibleSlide&&!document.hidden)interval=setInterval(()=>goTo(currentSlide+1),5700)
}
function goTo(n){
 currentSlide=(n+slides.length)%slides.length
 slides.forEach((slide,i)=>{const on=currentSlide===i;slide.setAttribute('aria-hidden',!on);slide.inert=!on;tabs[i].setAttribute('aria-pressed',on)})
 for(const num of [currentSlide,(currentSlide+1)%slides.length]){
 const slide=slides[num],img=q('img',slide)
 if(!img.hasAttribute('src'))fetch(slide.dataset.case+'.json').then(r=>r.json()).then(a=>img.src=a[0]).catch(()=>{})
 }
 syncCycle()
}
pause.onclick=()=>{pausedSlide=!pausedSlide;syncCycle()}
tabs.forEach((b,i)=>b.onclick=()=>goTo(i))
svc.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
svc.addEventListener('touchend',e=>{let dx=startX-e.changedTouches[0].clientX;if(Math.abs(dx)>60)goTo(currentSlide+Math.sign(dx))},{passive:true})
new IntersectionObserver(e=>{visibleSlide=e[0].isIntersecting;if(visibleSlide)goTo(currentSlide);else syncCycle()},{threshold:.22}).observe(svc)
document.addEventListener('visibilitychange',syncCycle)
let zoo,stage=q('#stage'),statusEl=q('#status');
for(let key of all('[data-id]'))key.onclick=async()=>{
 let keys=all('[data-id]'),n=+key.dataset.id;
 keys.forEach(b=>b.disabled=true);
 statusEl.textContent='正在进入场景…';stage.classList.add('active');
 try{
 if(!zooReady)zooReady=new Promise((ok,no)=>{let tag=document.createElement('script');tag.onload=ok;tag.onerror=no;tag.src='zoo.js';document.head.append(tag)})
await zooReady;if(!models[n]){let a=await fetch('zoo'+n+'.json');if(!a.ok)throw Error();[models[n],lands[n]]=await a.json()}
if(!zoo)zoo=await createZoo(stage,models,lands,n);else await zoo.change(n);
 q('#act').hidden=q('#zoom').hidden=false;statusEl.textContent='左右拖动观察，轻触动物看动作';
 keys.forEach(b=>b.classList.toggle('sel',b===key))
 }catch(e){stage.replaceChildren();stage.classList.remove('active');statusEl.textContent='当前浏览器无法显示三维模型，请点上方图片查看。';console.error(e)}
 finally{keys.forEach(b=>b.disabled=false)}
};
q('#act').onclick=()=>zoo.action();q('#zoom').onclick=()=>zoo.zoom();
