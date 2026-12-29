/* Sons e música feitos na hora, sem arquivos. */
(function(){
let ac=null,out,ruido,ligado=true,voz=true,tocando=null,timer=0,passo=0,quando=0;const ult={};
try{ligado=localStorage.getItem('mago.som')!=='0';voz=localStorage.getItem('mago.voz')!=='0'}catch{}
const guarda=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch{}};
function acorda(){if(!ligado)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state!='running')ac.resume().catch(()=>{})}catch{ac=null}}
function tom(f,g,t,v,tipo='triangle',at=0){const s=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(g,s+t);a.gain.setValueAtTime(.0001,s);a.gain.linearRampToValueAtTime(v,s+.008);a.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(a).connect(out);o.start(s);o.stop(s+t+.02)}
function chiado(f,t,v,tipo='lowpass',at=0){const b=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),s=ac.currentTime+at;b.buffer=ruido;q.type=tipo;q.frequency.setValueAtTime(f,s);q.frequency.exponentialRampToValueAtTime(f/5,s+t);a.gain.setValueAtTime(v,s);a.gain.exponentialRampToValueAtTime(.001,s+t);b.connect(q).connect(a).connect(out);b.start(s);b.stop(s+t)}
const arp=(n,d,t,v,tipo)=>n.forEach((f,i)=>tom(f,f,t,v,tipo,i*d));
const FX={
 estouro:n=>{const k=2**(Math.min(n||0,14)/12);chiado(3200,.09,.4);tom(520*k,980*k,.13,.22,'square');tom(1040*k,1560*k,.2,.1,'sine',.05)},
 magia:()=>{tom(500,1900,.22,.12,'sawtooth');tom(900,2600,.26,.08,'sine',.03)},
 cai:()=>tom(900,140,.55,.13,'sine'),tomba:()=>{chiado(900,.2,.4);tom(150,60,.2,.3)},
 erra:()=>{tom(230,170,.13,.12,'square');tom(170,130,.16,.12,'square',.1)},
 dor:()=>{tom(330,90,.45,.28,'sawtooth');chiado(700,.3,.3)},
 gelo:()=>{arp([1568,1319,1760,1175,2093],.05,.4,.1,'sine');chiado(7000,.6,.12,'highpass')},
 trovao:()=>{chiado(2600,.9,.7);tom(90,35,.8,.5);tom(1800,120,.2,.2,'sawtooth')},
 pronto:()=>arp([660,880,1320],.07,.18,.13),onda:()=>arp([392,523,659,784],.09,.22,.17),
 chefe:()=>arp([196,185,175,131],.2,.32,.2,'sawtooth'),vida:()=>arp([784,988,1175,1568],.06,.2,.13,'sine'),
 ganha:()=>arp([523,659,784,1047,784,1047,1319],.12,.3,.2),fim:()=>arp([523,440,392,330],.18,.4,.18),
 ataque:()=>arp([330,415,494,622],.05,.12,.12,'square'),conta:()=>tom(600,600,.13,.2,'square'),vai:()=>tom(1200,1200,.4,.2,'square'),toque:()=>tom(620,760,.05,.12)};
/* duas melodias em laço: menu e jogo */
const M={menu:{t:.19,b:[0,0,-4,-4,-7,-7,-5,-5],m:[12,,16,,19,,16,,12,,14,16,,14,,,9,,12,,16,,12,,7,,11,14,,11,,]},
 jogo:{t:.145,b:[0,0,3,-2,0,0,-4,-2],m:[12,,15,12,19,,15,,20,,19,15,17,,15,,12,,15,12,19,,22,,24,,22,19,17,15,14,]},
 chefe:{t:.125,b:[0,0,1,0,0,0,-2,-1],m:[12,12,,13,,12,,,15,,13,,12,,,,12,12,,18,,17,,,15,,13,,10,,11,]}};
function musica(){if(!ac||!ligado||!tocando||ac.state!='running')return;if(quando<ac.currentTime)quando=ac.currentTime+.05;const m=M[tocando];
 while(quando<ac.currentTime+.4){const at=quando-ac.currentTime,r=m.b[(passo>>3)%8],f=n=>164.8*2**(n/12);
  if(passo%4==0)tom(f(r-12),f(r-12),.2,.17,'triangle',at);if(passo%8==4)chiado(1800,.07,.1,'bandpass',at);if(passo%2)chiado(8000,.03,.03,'highpass',at);
  const n=m.m[passo%m.m.length];if(n!=null)tom(f(n),f(n),.17,.05,'square',at);if(passo%8==2||passo%8==6)tom(f(r+7),f(r+7),.1,.035,'triangle',at);passo++;quando+=m.t}}
window.Som={acorda,get ligado(){return ligado},get voz(){return voz},
 troca(){ligado=!ligado;guarda('mago.som',ligado);if(ligado)acorda();else ac?.suspend().catch(()=>{});return ligado},
 trocaVoz(){voz=!voz;guarda('mago.voz',voz);if(!voz)try{speechSynthesis.cancel()}catch{}return voz},
 toca(k,n){if(!ligado||!ac||ac.state!='running')return;const t=performance.now();if(t-(ult[k]||0)<45)return;ult[k]=t;try{FX[k](n)}catch{}},
 musica(k){if(tocando!=k){tocando=k;passo=0}clearInterval(timer);if(k)timer=setInterval(musica,120)},
 fala(s,forte){if(!voz)return;try{const S=speechSynthesis;if(S.speaking){if(!forte)return;S.cancel()}const u=new SpeechSynthesisUtterance(s);u.lang='pt-BR';u.rate=1.1;u.pitch=1.15;S.speak(u)}catch{}}};
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else if(ligado)ac.resume().catch(()=>{})});
})();
