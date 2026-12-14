// Sharpen — shared helpers: storage, synthesized sound, timers, results panel.
const Brain=(()=>{
  const load=(k,d)=>{try{const v=localStorage.getItem('sh_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}};
  const save=(k,v)=>{try{localStorage.setItem('sh_'+k,JSON.stringify(v))}catch(e){}};
  let AC=null;
  const muted=()=>!!load('muted',false);
  function tone(f,d,type='sine',v=.16,when=0,slide){if(muted())return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
    const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
  const sfx={
    tap:()=>tone(620,.06,'triangle',.1),
    good:()=>{tone(784,.1,'triangle',.14);tone(1175,.16,'triangle',.12,.07)},
    bad:()=>tone(190,.25,'sawtooth',.1,0,120),
    flip:()=>tone(440,.07,'sine',.08,0,660),
    swoosh:()=>tone(300,.18,'sine',.06,0,900),
    tick:()=>tone(1000,.03,'square',.04),
    win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.13,i*.11)),
    end:()=>[659,523,440].forEach((f,i)=>tone(f,.28,'triangle',.11,i*.14))
  };
  function best(game,score){const b=load('best',{});const nb=score>(b[game]||0);if(nb){b[game]=score;save('best',b)}
    const h=load('history',{});(h[game]=h[game]||[]).push({d:Date.now(),s:score});h[game]=h[game].slice(-30);save('history',h);return{best:b[game],isNew:nb}}
  function vibrate(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
  function muteButton(el){const r=()=>{el.textContent=muted()?'🔇':'🔊';el.setAttribute('aria-label',muted()?'Sound off':'Sound on')};r();el.onclick=()=>{save('muted',!muted());r()}}
  function fmt(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  // Generic panel: {tag,title,text,big,primary:[label,fn],secondary:[label,fn]}
  function panel(stage,o){stage.querySelectorAll('.panel').forEach(p=>p.remove());const p=document.createElement('div');p.className='panel';
    p.innerHTML=(o.tag?`<div class="tag">${o.tag}</div>`:'')+`<h2>${o.title}</h2>`+(o.big!=null?`<div class="big">${o.big}</div>`:'')+(o.text?`<p>${o.text}</p>`:'');
    if(o.primary){const b=document.createElement('button');b.className='btn';b.type='button';b.textContent=o.primary[0];b.onclick=()=>{p.remove();o.primary[1]()};p.appendChild(b)}
    if(o.secondary){const b=document.createElement('button');b.className='btn ghost';b.type='button';b.textContent=o.secondary[0];b.onclick=()=>{p.remove();o.secondary[1]()};p.appendChild(b)}
    stage.appendChild(p);return p}
  function toast(el,text,ms=900){el.textContent=text;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),ms)}
  // Pause when app is hidden
  function onHide(fn){document.addEventListener('visibilitychange',()=>{if(document.hidden)fn()})}
  return{load,save,tone,sfx,best,vibrate,muteButton,fmt,panel,toast,onHide}
})();
