const $=s=>document.querySelector(s),K='cf_regs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}},S=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}};
const ST={pending:'Pending review',approved:'Approved',rejected:'Not approved'};
(()=>{const L=$('.lights'),c=['#ff5a6e','#ffd56b','#6be0a3','#6bb7ff'];if(L)for(let i=0,n=Math.max(12,innerWidth/48|0);i<n;i++){const b=document.createElement('span');b.className='bulb';b.style.setProperty('--c',c[i%4]);b.style.setProperty('--d',i*.37+'s');L.appendChild(b)}
const s=document.createElement('div');s.className='snow';s.setAttribute('aria-hidden',1);for(let i=0;i<26;i++){const f=document.createElement('span');f.className='fl';f.textContent='\u2744';f.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*12}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;s.appendChild(f)}document.body.appendChild(s);
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));document.querySelectorAll('.rv').forEach(e=>io.observe(e))})();
let ac,mt,on=0;const N={E:329.6,G:392,C:261.6,D:293.7,F:349.2},T="E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2".split(' ');
function tune(){if(!on)return;let t=ac.currentTime+.05;T.forEach(s=>{const d=+s.slice(1)*.38,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=N[s[0]];g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);t+=d});mt=setTimeout(tune,(t-ac.currentTime+1.2)*1e3)}
function music(b){if(on){on=0;clearTimeout(mt);b.textContent='\uD83D\uDD07 Music off';return}on=1;b.textContent='\uD83D\uDD0A Music on';ac=ac||new(window.AudioContext||webkitAudioContext)();tune()}
