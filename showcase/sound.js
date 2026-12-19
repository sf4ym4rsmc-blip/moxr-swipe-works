(()=>{
const track=document.getElementById('music'),btn=document.getElementById('sound')
track.volume=.58
function refresh(){btn.setAttribute('aria-pressed',String(!track.paused));btn.setAttribute('aria-label',track.paused?'开启背景音乐':'暂停背景音乐');btn.querySelector('b').textContent=track.paused?'配乐':'暂停'}
track.addEventListener('playing',refresh);track.addEventListener('pause',refresh)
btn.onclick=async()=>{if(!track.paused){track.pause();return}
try{await track.play();btn.classList.add('played')}catch{btn.querySelector('b').textContent='重试'}}
const sync=()=>btn.classList.toggle('compact',scrollY>60)
sync();addEventListener('scroll',sync,{passive:true})
})()
