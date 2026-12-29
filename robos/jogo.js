{
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pega=a=>a[Math.random()*a.length|0],lim=Sim.lim,el=(t,s)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;return e};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('cv'),g=cv.getContext('2d');
const ABAS=[['Carro',Sim.CARRO],['Rodas',Sim.RODA],['Frente',Sim.FRENTE],['Cima',Sim.CIMA],['Poder',Sim.PODER],['Cor',CORES],['Olhos',OLHOS]];
/* cfg = [carro, rodas, frente, cima, poder, cor, olhos] */
const RIVAIS=[{n:'Lataria',c:[0,0,1,0,2,8,5],a:0,d:'Acordou agora e nem sabe que vai lutar.'},{n:'Pé de Ferro',c:[4,0,0,4,1,1,1],a:0,d:'Vem devagar com a serra ligada.'},{n:'Cactus',c:[1,1,3,0,0,3,3],a:1,d:'Joga todo mundo para o alto.'},{n:'Areia Quente',c:[2,2,4,2,1,2,0],a:1,d:'Corre e cospe fogo.'},{n:'Barbatana',c:[3,3,1,1,3,4,2],a:1,d:'Um tubarão que saiu da água.'},
 {n:'Lunático',c:[4,2,2,4,4,8,4],a:2,d:'Na Lua os pulos são gigantes.'},{n:'Cratera',c:[1,1,0,3,0,9,2],a:2,d:'Martelo, serra e muito peso.'},{n:'Neon',c:[2,3,2,1,1,7,3],a:3,d:'O mais rápido da cidade.'},{n:'Mandíbula',c:[3,2,5,5,3,6,0],a:3,d:'Puxa, morde e dá choque.'},{n:'Rei Dragão',c:[5,4,4,3,5,0,0],a:3,d:'O campeão. Ninguém venceu ainda.'}];
let sv={cfg:[0,0,0,0,1,0,0],prog:0,nome:''};try{Object.assign(sv,JSON.parse(localStorage.getItem('robos.1')||'{}'))}catch{}
const cfgOk=c=>ABAS.map(([,l],i)=>Array.isArray(c)&&Number.isInteger(c[i])&&c[i]>=0&&c[i]<l.length?c[i]:0);sv.cfg=cfgOk(sv.cfg);sv.prog=lim(sv.prog|0,0,10);
const salva=()=>{try{localStorage.setItem('robos.1',JSON.stringify(sv))}catch{}};
const presa=(p,i)=>i<5&&ABAS[i][1][p].preso>sv.prog;sv.cfg=sv.cfg.map((p,i)=>presa(p,i)?0:p);
const nomeOk=(s,d='Amigo')=>String(s||'').replace(/[^\p{L}\p{N} ]/gu,'').trim().slice(0,10)||d;
let W=0,H=0,dpr=1,T=0,tela='garagem',aba=0,rival=Math.min(sv.prog,9),pecaT=0;
function mede(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr}addEventListener('resize',mede);
/* ---------- garagem ---------- */
function icone(i,p){const c=el('canvas');c.width=160;c.height=140;const q=c.getContext('2d');q.translate(80,70);const K=CORES[sv.cfg[5]];
 if(i==0){const k=[p,0,0,0,0,sv.cfg[5],1];q.scale(.98,.98);q.translate(-2,64);if(p==4)q.scale(.9,.9);rodas(q,0,0,.5,K);CORPOS[p].f(q,K,.5);rosto(q,1,CORPOS[p].o[0],CORPOS[p].o[1],CORPOS[p].o[2],.5,K)}
 else if(i==1){q.scale(1.12,1.12);q.translate(0,24);rodas(q,p,.4,.5,K)}else if(i==2){q.scale(p==4?.9:1.45,p==4?.9:1.45);q.translate(p==4?-126:-84,p==3?18:34);armaF(q,p,0,.5,p==4)}
 else if(i==3){const s=p==3?1.35:1.6;q.scale(s,s);q.translate(p==0?-10:p==3?16:-3,p==3?36:p==5?30:20);armaC(q,p,0,.5)}else if(i==4){q.scale(1.75,1.75);icPoder(q,p)}
 else if(i==5){bola(q,0,0,46,46,CORES[p],7);bola(q,-15,-17,12,8,claro(CORES[p],.6),0,-.6)}else{q.scale(2.5,2.5);rosto(q,p,-2,2,1,.5,K)}return c}
function retrato(cfg,dir){const c=el('canvas');c.width=160;c.height=140;const q=c.getContext('2d');q.translate(dir?92:68,134);q.scale(dir?-.85:.85,.85);robo(q,cfg,.5);return c}
function garagemUI(){const l=ABAS[aba][1],P=$('pecas');[...$('abas').children].forEach((b,i)=>b.setAttribute('aria-selected',i==aba));
 P.replaceChildren(...l.map((p,i)=>{const b=el('button'),pr=presa(i,aba);b.append(icone(aba,i));if(aba!=5)b.append(p.n||p);else b.setAttribute('aria-label','Cor '+(i+1));b.setAttribute('aria-pressed',sv.cfg[aba]==i);if(pr){b.className='preso';b.dataset.p='Vença o rival '+p.preso}
  b.onclick=()=>{Som.acorda();if(pr){Som.toca('toque');$('desc').textContent=p.n+': vença o rival '+p.preso+' para ganhar.';return}sv.cfg[aba]=i;salva();Som.toca('peca');pecaT=.35;const s=P.scrollLeft;garagemUI();$('pecas').scrollLeft=s};return b}));
 const p=l[sv.cfg[aba]],C=Sim.CARRO[sv.cfg[0]],R=Sim.RODA[sv.cfg[1]];$('desc').textContent=p.d||['Cada carro tem vida, peso e velocidade.','As rodas mudam velocidade, empurrão e pulo.','','','','Pinte do seu jeito.','Dê uma cara para ele.'][aba];
 const v=[['Vida',C.vida/125,'#24a848'],['Velocidade',C.vel*R.vel/1.65,'#2f7dff'],['Empurrão',C.massa*R.forca/2.2,'#ff8a1c']];if(!$('barras').children.length)$('barras').append(...v.map(([n,,c])=>{const d=el('div',n),i=el('i');i.style.setProperty('--c',c);d.append(i);return d}));v.forEach((q,i)=>$('barras').children[i].lastChild.style.setProperty('--w',lim(q[1]*100,8,100)+'%'));
 $('lsub').textContent=sv.prog>9?'Você é o campeão!':'Rival '+(sv.prog+1)+' de 10'}
$('abas').append(...ABAS.map(([n],i)=>{const b=el('button',n);b.setAttribute('role','tab');b.onclick=()=>{aba=i;Som.acorda();Som.toca('toque');garagemUI();$('pecas').scrollLeft=0;$('pecas').children[sv.cfg[i]]?.scrollIntoView({block:'nearest',inline:'center'})};return b}));
/* ---------- luta ---------- */
let S=null,F=null,V=[],part=[],txt=[],feixe=[],cam={x:500,z:.6},treme=0,ultEv=0,meu=-1,tFim=0,conta=9;
// F = {id, host, solo, bots:[{nome,cfg,time,dono}], ar, rival}
function entra(f,estado){F=f;S=f.host||f.solo?Sim.nova(f.bots,f.ar):{t:-3.2,L:f.bots.length>4?1400:1000,arena:f.ar,bots:f.bots.map((b,i)=>({...b,i,x:b.time?1000:0,y:0,vx:0,vy:0,hp:1,max:1,dir:b.time?-1:1,morto:0})),pj:[],ev:[],fim:0,venc:-1,remoto:1,visto:performance.now()};
 if(S.remoto)for(const b of S.bots)b.max=Sim.nova([f.bots[b.i]],0).bots[0].max;meu=f.bots.findIndex(b=>b.dono==='eu');V=S.bots.map(b=>({x:b.x,y:0,r:0,tilt:0,novo:1}));part=[];txt=[];feixe=[];ultEv=0;tFim=0;conta=9;treme=0;baixos.clear();rec.fill(0);
 cam={x:S.L/2,z:.5};montaTopo();montaCtrl();mostra('luta');Som.musica('luta')}
function montaTopo(){for(const t of[0,1]){const l=S.bots.filter(b=>b.time==t);$('t'+t).replaceChildren(...l.map(b=>{const d=el('div',b.i==meu?b.nome+(F.solo?'':' (você)'):b.nome);if(S.bots.length>2)d.className='varios';const i=el('i');i.id='hp'+b.i;d.append(i);return d}))}}
const BOT=[['esq','Andar para trás',Sim.E],['dir','Andar para a frente',Sim.D],['pul','Pular',Sim.PU],['a1','Arma da frente',Sim.A1],['a2','Arma de cima',Sim.A2],['po','Poder',Sim.PO]];
const baixos=new Map(),rec=[0,0,0,0,0,0];
function montaCtrl(){const c=$('ctrl');c.hidden=meu<0;if(meu<0)return;const cfg=S.bots[meu].cfg;c.replaceChildren(...BOT.map(([k,n],i)=>{const b=el('button');b.className=k;b.setAttribute('aria-label',n);
 if(i<3)b.innerHTML=`<svg viewBox="0 0 24 24"><path stroke="#17202e" stroke-width="1.5" stroke-linejoin="round" d="${['M19 3.5 5 12l14 8.5z','M5 3.5 19 12 5 20.5z','M12 3 3.5 14H9v7h6v-7h5.5z'][i]}"/></svg>`;else b.append(icone(i-1,cfg[i-1]));
 b.onpointerdown=e=>{e.preventDefault();Som.acorda();try{b.setPointerCapture(e.pointerId)}catch{}baixos.set(e.pointerId,i);rec[i]=performance.now()+150;b.classList.add('on')};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{baixos.delete(e.pointerId);b.classList.remove('on')};
 b.onpointermove=e=>{if(i>1||baixos.get(e.pointerId)==null)return;/* escorregar o dedo entre as setas */const o=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.esq,.dir');if(!o)return;const j=o.className.includes('esq')?0:1;if(baixos.get(e.pointerId)!=j){baixos.set(e.pointerId,j);c.children[0].classList.toggle('on',!j);c.children[1].classList.toggle('on',!!j)}};return b}))}
for(const n of['touchstart','touchmove','touchend'])$('ctrl').addEventListener(n,e=>e.preventDefault(),{passive:false});for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
addEventListener('gesturestart',e=>e.preventDefault());addEventListener('contextmenu',e=>e.preventDefault());
const TEC={ArrowLeft:0,a:0,ArrowRight:1,d:1,ArrowUp:2,w:2,' ':2,j:3,z:3,k:4,x:4,l:5,c:5};
addEventListener('keydown',e=>{if(tela!='luta'||e.repeat)return;const i=TEC[e.key];if(i!=null){e.preventDefault();baixos.set(e.key,i);rec[i]=performance.now()+150}if(e.key=='Escape')$('pausa').click()});addEventListener('keyup',e=>baixos.delete(e.key));addEventListener('blur',()=>baixos.clear());
function bits(){let k=0;const n=performance.now();for(const i of baixos.values())k|=BOT[i][2];rec.forEach((t,i)=>{if(t>n)k|=BOT[i][2]});return k}
/* ---------- efeitos ---------- */
const faz=(x,y,n,cs,v,r=5,o={})=>{if(calmo)n=n/3|0;for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(.2,1)*v;part.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q+v*.3,l:rnd(.25,.7)*(o.l||1),c:pega(cs),r:rnd(.5,1)*r,g:o.g??900,q:o.q,a:rnd(0,6)})}};
const num=(x,y,s,c,t=30)=>txt.push({x,y,s,c,t,l:1});
const FOGO=['#ff5a1c','#ffb31c','#fff3a0'],LUZ=['#fff','#ffd21f','#ffb31c'];
function evento(k,x,y,v){Som.toca(k);const d=Math.round(v/10);
 if(k=='pou'||k=='hit'){faz(x,y,14,LUZ,520,7);if(d>3){num(x,y+50,d,'#fff',Math.min(56,24+d*.9));treme=Math.max(treme,.14+d*.007)}if(d>=15)feixe.push({k:'pow',x,y,l:.25,m:.25})}
 else if(k=='faisca'){faz(x,y,6,['#fff','#ffd21f','#ff8a1c'],560,4);if(Math.random()<.3)num(x+rnd(-20,20),y+50,d,'#ffe58a',22)}
 else if(k=='fogo'){faz(x,y,5,FOGO,200,11,{g:-300});if(Math.random()<.25)num(x+rnd(-20,20),y+50,d,'#ffb31c',22)}
 else if(k=='raio'){faz(x,y,12,['#ff2f4d','#fff'],480,5);num(x,y+50,d,'#ffb0bb',34)}
 else if(k=='bum'){faz(x,y,18,FOGO,420,13,{g:-120});faz(x,y,6,['#5a6275'],200,16,{g:-150,l:1.5});treme=Math.max(treme,.22);if(d)num(x,y+60,d,'#fff',34)}
 else if(k=='gosma'){faz(x,y,18,['#55dd4a','#a8f06a','#2fa83a'],380,10);if(d)num(x,y+50,d,'#c9ff9a',32)}
 else if(k=='nhac'){faz(x,y,12,['#fff','#b9c6d6'],420,7);num(x,y+60,'Nhac! '+d,'#fff',36);treme=.2}
 else if(k=='choque'){faz(x,y,14,['#fff59a','#8fe4ff','#fff'],420,5,{g:0});num(x,y+60,d,'#fff59a',34)}
 else if(k=='esc')faz(x,y,5,['#a8dcff','#fff'],300,5);
 else if(k=='boom'){faz(x,y,40,FOGO,760,22,{g:-60,l:1.6});faz(x,y,22,['#7c8ba1','#b9c6d6','#39465c'],820,12,{q:1,l:2.4});faz(x,y,16,['#3a4152'],260,28,{g:-200,l:2.4});treme=.8;feixe.push({k:'pow',x,y,l:.5,m:.5,g:3})}
 else if(k=='laser')faz(x,y,5,['#ff2f4d','#fff'],250,4);else if(k=='canhao')faz(x,y,8,['#d9dfe8','#fff'],220,10,{g:-100});else if(k=='foguete')faz(x,y,8,['#d9dfe8'],180,10,{g:-100});
 else if(k=='tesla')feixe.push({k,x,y,X:v,l:.3,m:.3});else if(k=='cai'){faz(x-40,4,6,['#e8dcc0'],200,9,{g:-50});faz(x+40,4,6,['#e8dcc0'],200,9,{g:-50});treme=Math.max(treme,.12)}
 else if(k=='pod'){num(x,y+80,Sim.PODER[lim(v,0,5)|0].n+'!','#ffd21f',42);faz(x,y,16,['#ffd21f','#fff'],420,7,{g:0})}}
/* ---------- passo ---------- */
let acum=0;
function anda(dt){const n=performance.now();
 if(F.host||F.solo){acum=Math.min(.1,acum+dt);if(meu>=0)S.bots[meu].k=bits();
  if(F.host){const O=Rede.outros();for(const b of S.bots)if(b.dono&&b.dono!=='eu'){const p=O.find(p=>p.peer===b.dono);if(p&&p.presence.g===F.id){b.k=Rede.num(p.presence.k,0,63)|0;b.fora=0;b.nivel=null}else{b.fora=(b.fora||0)+dt;if(b.fora>4)b.nivel=.5;else b.k=0}}}
  while(acum>1/60){acum-=1/60;Sim.passo(S,1/60)}
  if(F.host){Rede.publica({g:F.id,k:0,s:Sim.empacota(S)});for(const p of Rede.outros()){const h=p.presence.h;if(h&&h.id<F.id&&p.presence.s&&!p.presence.s.f&&S.t<0){if(junta(p))return}}}}
 else{const p=Rede.outros().find(p=>p.peer===F.chefe),s=p&&p.presence.g===F.id?p.presence.s:null;if(s&&s!==F.ult&&Array.isArray(s.b)){F.ult=s;S.visto=n;recebe(s)}else{S.t+=dt;for(const b of S.bots){if(b.morto)continue;b.x+=b.vx*dt;if(b.y>0)b.y=Math.max(0,b.y+b.vy*dt);for(const c of Sim.CAMPOS)if(b[c]>0)b[c]=Math.max(0,b[c]-dt)}for(const q of S.pj){q.x+=q.vx*dt;q.y+=q.vy*dt}}
  if(n-S.visto>5000&&!S.fim){aviso='A conexão com a luta caiu.';F=null;return mostra('sala')}Rede.publica({g:F.id,k:meu>=0?bits():0})}
 for(const e of S.ev)if(e[0]>ultEv){ultEv=e[0];evento(e[1],e[2],e[3],e[4])}
 if(S.t<0){const c=Math.ceil(-S.t);if(c!=conta&&c<4){conta=c;Som.toca('conta')}}else if(conta!=0&&S.t<1){conta=0;Som.toca('vai')}
 S.bots.forEach((b,i)=>{const v=V[i];if(S.remoto&&!v.novo){const k=1-Math.exp(-18*dt);if(Math.abs(b.x-v.x)>300)v.x=b.x;v.x+=(b.x-v.x)*k;v.y+=(b.y-v.y)*k}else{v.x=b.x;v.y=b.y;v.novo=0}
  v.r+=b.vx*b.dir*dt/19;v.tilt+=(lim(b.vy/2200,-.3,.3)*-1+(b.a2>0&&b.cfg[3]==0?-.08:0)-v.tilt)*Math.min(1,dt*10);v.d=Math.max(0,(v.d||0)-dt);if(b.dor>.1)v.d=.09;
  if(!b.morto&&b.hp<b.max*.3&&Math.random()<dt*14)faz(v.x-b.dir*20,95+v.y,1,['#4a5264','#6b7488'],60,12,{g:-260,l:1.8});if(!b.morto&&b.turbo>0)faz(v.x-b.dir*70,25,3,FOGO,150,13,{g:-80});if(!b.morto&&b.cura>0&&Math.random()<.3)faz(v.x+rnd(-50,50),rnd(20,90),1,['#5dff8a'],50,8,{g:-300})});
 if(S.fim){tFim+=dt;if(tFim>2.6)acabou()}}
function recebe(s){const N=Rede.num;S.t=N(s.t,-4,200);S.fim=s.f?1:0;S.venc=s.v===1?1:s.v===0?0:-1;s.b.slice(0,8).forEach((q,i)=>{const b=S.bots[i];if(!b||!Array.isArray(q))return;b.x=N(q[0],-200,2000);b.y=N(q[1],-50,3000);b.vx=N(q[2],-3000,3000);b.vy=N(q[3],-3000,3000);b.hp=N(q[4],0,b.max);b.morto=q[5]?1:0;Sim.CAMPOS.forEach((c,j)=>b[c]=N(q[6+j],-99,999)/20)});
 S.pj=(Array.isArray(s.p)?s.p:[]).slice(0,24).filter(Array.isArray).map(p=>({id:p[0],k:N(p[1],0,4)|0,x:N(p[2],-500,3000),y:N(p[3],-500,3000),vx:N(p[4],-3000,3000),vy:N(p[5],-3000,3000)}));
 const e=(Array.isArray(s.e)?s.e:[]).filter(Array.isArray).map(e=>[N(e[0],0,1e9),String(e[1]),N(e[2],-500,3000),N(e[3],-500,3000),N(e[4],-1e4,1e4)]);if(!ultEv&&e.length>6)ultEv=e[e.length-2][0];S.ev=e}
function efeitos(dt){for(const p of part){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=p.g*dt;p.a+=dt*8;if(p.y<2&&p.g>0){p.y=2;p.vy*=-.45;p.vx*=.7}}part=part.filter(p=>p.l>0).slice(-320);for(const t of txt){t.l-=dt*1.2;t.y+=80*dt}txt=txt.filter(t=>t.l>0);for(const f of feixe)f.l-=dt;feixe=feixe.filter(f=>f.l>0);treme=Math.max(0,treme-dt);pecaT=Math.max(0,pecaT-dt)}
/* ---------- desenho ---------- */
const deitado=()=>W>H,chao=()=>deitado()?H*.74:H-Math.min(H*.44,330)-Math.max(62,H*.1);
function escreve(s,x,y,t,cor,a=1){g.globalAlpha=a;g.font=`400 ${t}px "Bowlby One","Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(s).width;if(m>W-20){t*=(W-20)/m;g.font=`400 ${t}px "Bowlby One","Baloo 2",sans-serif`}g.lineJoin='round';g.lineWidth=t*.26;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=cor;g.fillText(s,x,y);g.globalAlpha=1}
function umRobo(b,v,z,X,Y){g.save();g.translate(X,Y);g.globalAlpha=.25;bola(g,0,4*z,70*z,9*z,'#000',0);g.globalAlpha=1;g.translate(0,-v.y*z);const e=z*(b.gig>0?1.35:1);g.scale(e*b.dir,e);if(b.pres>0)g.translate(rnd(-2,2),rnd(-1,1));
 if(v.d>0)g.filter='brightness(1.9)';robo(g,b.cfg,T+b.i,{roda:v.r,a1:b.a1,a2:b.a2,on:b.a1>0,anda:Math.abs(b.vx)>40,y:v.y,tilt:v.tilt});g.filter='none';
 if(b.lento>0){g.globalAlpha=.75;for(const[x,h]of[[-40,18],[-14,28],[14,16],[40,24]])poli(g,[[x-10,-72],[x+10,-72],[x+7,-72+h,x,-68+h],[x-7,-72+h,x-10,-72]],'#55dd4a',2);g.globalAlpha=1}
 if(b.esc>0){g.globalAlpha=.32+Math.sin(T*9)*.08;bola(g,4,-48,92,74,'#6fc4ff',0);g.globalAlpha=.95;bola(g,4,-48,92,74,null,4)
  ;g.beginPath();g.ellipse(4,-48,82,64,0,3.6,4.5);forma(g,null,6,'#fff');g.globalAlpha=1}
 if(b.ima>0){for(let i=0;i<3;i++){const r=((T*2.2+i/3)%1);g.globalAlpha=r*.7;g.beginPath();g.arc(40,-45,250*(1-r),-.7,.7);forma(g,null,7,'#ff5d5d')}g.globalAlpha=1}
 if(b.pres>.12)for(let i=0;i<3;i++)estrela(g,Math.cos(T*6+i*2.1)*42,-112+Math.sin(T*6+i*2.1)*9,9,'#ffd21f',2.5);
 g.restore();if(b.i==meu&&S.bots.length>2||S.t<2.5&&b.i==meu){const y=Y-(v.y+155)*z-Math.abs(Math.sin(T*5))*6;poli(g,[[X-10,y],[X+10,y],[X,y+13]],'#ffd21f',3);escreve('Você',X,y-13,17,'#fff')}}
function pintaLuta(dt){const gy=chao(),vv=S.bots.map((b,i)=>[b,V[i]]).filter(q=>!q[0].morto||S.bots.length<3);let a=1e9,b=-1e9;for(const[,v]of vv){a=Math.min(a,v.x);b=Math.max(b,v.x)}const alvoZ=lim(W/(b-a+330),deitado()?.4:.3,Math.min(deitado()?1.25:1.05,(gy-60)/300)),k=1-Math.exp(-4*dt);cam.z+=(alvoZ-cam.z)*k;cam.x+=((a+b)/2-cam.x)*k;const z=cam.z;
 g.save();if(treme>0&&!calmo)g.translate(rnd(-1,1)*treme*22,rnd(-1,1)*treme*18);arena(g,S.arena,W,H,gy,cam.x,z,S.L,T);const X=x=>W/2+(x-cam.x)*z,by=gy+62*z,Y=y=>by-y*z;
 for(const[b,v]of S.bots.map((b,i)=>[b,V[i]]))if(!b.morto)umRobo(b,v,z,X(v.x),by);else{g.save();g.translate(X(v.x),by);g.scale(z*b.dir,z);g.rotate(.12);bola(g,0,-6,56,16,'#3a4152');caixa(g,-34,-34,50,24,7,'#566074');bola(g,38,-10,17,17,'#2b3444');bola(g,38,-10,8,8,ACO2,3);g.restore();if(Math.random()<.25)faz(v.x,30,1,['#3a4152','#6b7488'],40,16,{g:-260,l:2})}
 for(const p of S.pj){g.save();g.translate(X(p.x),Y(p.y));g.scale(z,z);if(p.k==0){bola(g,0,0,15,15,'#39465c');bola(g,-5,-5,4,4,'#9aa8bd',0)}else if(p.k==1){caixa(g,-34,-6,68,12,6,'#ff2f4d',0);caixa(g,-30,-3,60,6,3,'#fff',0)}else if(p.k==2){g.rotate(Math.atan2(-p.vy,p.vx));caixa(g,-14,-6,24,12,4,'#fff',3);poli(g,[[10,-6],[21,0],[10,6]],'#ff3b3b',3);poli(g,[[-14,-5],[-30-rnd(0,12),0],[-14,5]],'#ffb31c',0);if(Math.random()<.4)faz(p.x,p.y,1,['#d9dfe8'],30,9,{g:-60})}else if(p.k==3){poli(g,[[-18,-6],[-10,-70],[0,-46],[9,-76],[18,-6]],'#ffb31c',0);bola(g,0,0,23,22,'#8a5a44');bola(g,-7,-4,6,5,'#5f3a2c',0)}else{bola(g,0,0,14,13+Math.sin(T*30)*2,'#55dd4a');bola(g,-4,-4,4,3,'#d8ffb0',0)}g.restore()}
 for(const f of feixe){const q=f.l/f.m;g.globalAlpha=lim(q*2,0,1);if(f.k=='pow')estrela(g,X(f.x),Y(f.y),(1.3-q)*70*z*(f.g||1),'#fff',4,f.x,9,.55);else for(const[c,w]of[['#ffd21f',9],['#fff',4]]){g.beginPath();g.moveTo(X(f.x),Y(f.y));for(let i=1;i<8;i++)g.lineTo(X(f.x+(f.X-f.x)*i/8)+rnd(-8,8),Y(f.y+(55-f.y)*i/8)+rnd(-14,14));g.lineTo(X(f.X),Y(55));forma(g,null,w*z,c)}}g.globalAlpha=1;
 for(const p of part){g.globalAlpha=lim(p.l*2.6,0,1);if(p.q){g.save();g.translate(X(p.x),Y(p.y));g.rotate(p.a);caixa(g,-p.r*z,-p.r*.6*z,p.r*2*z,p.r*1.2*z,2,p.c,2.5);g.restore()}else bola(g,X(p.x),Y(p.y),p.r*z,p.r*z,p.c,0)}g.globalAlpha=1;
 for(const t of txt)escreve(t.s,lim(X(t.x),30,W-30),Y(t.y),t.t*Math.max(.62,z),t.c,lim(t.l*2.5,0,1));g.restore();
 if(!deitado()){g.fillStyle='#17202e';g.beginPath();g.roundRect(-6,H-Math.min(H*.44,330)+4,W+12,H,26);g.fill();g.fillStyle='#39465c';g.beginPath();g.roundRect(4,H-Math.min(H*.44,330)+12,W-8,H,20);g.fill()}
 const y=gy*.45;if(S.t<0&&S.t>-3)escreve(String(Math.ceil(-S.t)),W/2,y,110*(1+(Math.ceil(-S.t)+S.t)*-.3),'#ffd21f');else if(S.t>=0&&S.t<.9)escreve('Lutem!',W/2,y,74,'#ff5d5d',lim(3-S.t*3.2,0,1));
 if(S.fim)escreve('Nocaute!',W/2,y,70*lim(tFim*4,.3,1),'#ffd21f')}
let relT=0;
function topo(){for(const b of S.bots){const i=$('hp'+b.i),p=b.hp/b.max;if(!i)continue;i.style.setProperty('--h',p*100+'%');i.className=p<.3?'p':p<.6?'m':''}$('rel').textContent=Math.max(0,Math.ceil(Sim.FIMT-Math.max(0,S.t)));
 if(meu>=0){const b=S.bots[meu],c=$('ctrl').children,q=(i,v,m)=>{c[i].style.setProperty('--p',lim(v/m*100,0,100));c[i].classList.toggle('ok',v<=0)};q(3,b.cfg[2]&&b.cfg[2]!=4||b.cd1>.3?b.cd1:0,Sim.FRENTE[b.cfg[2]].cd);q(4,b.cd2,Sim.CIMA[b.cfg[3]].cd);q(5,b.cdp,Sim.PODER[b.cfg[4]].cd)}}
/* salão: o robô no pedestal, atrás dos menus */
function vitrine(lista){const gy=deitado()?H*.8:lista.gy;arena(g,lista.ar||0,W,H,gy,500,Math.max(.5,W/900),1e5,T);const cx=(deitado()?W*.24:W/2)-(lista.length==1?14*lista.z:0),z=lista.z;
 if(!lista.length)return;lista.forEach((c,i)=>{const n=lista.length,x=cx+(n>1?(i?1:-1)*W*(deitado()?.12:.24):0),d=tela=='vs'&&i?-1:1;g.save();g.translate(x,gy+14*z);bola(g,0,12*z,100*z,20*z,'#17202e',0);bola(g,0,4*z,98*z,19*z,'#ffd21f',4);bola(g,0,1*z,78*z,13*z,'#ffe98a',0);const s=z*(1+Math.sin(pecaT/.35*Math.PI)*.13);g.scale(s*d,s);robo(g,c,T+i*2,{a1:(T+i)%4<.3?.3-(T+i)%4:0,a2:(T+i+2)%5<.3?.3-(T+i+2)%5:0,on:(T+i)%4<.7});g.restore()})}
function altura(id){const s=$(id).querySelector('section').getBoundingClientRect(),t=$(id).querySelector('.vao').getBoundingClientRect();const l=[];l.gy=t.bottom-22;l.z=lim((t.height-14)/150,.6,deitado()?1.5:Math.min(2,W/265));return l}
function pinta(dt){g.setTransform(dpr,0,0,dpr,0,0);
 if(tela=='luta'||tela=='pare')return pintaLuta(dt);
 if(tela=='sala'){const l=[];l.gy=H*.7;l.z=1;return vitrine(l)}
 const l=altura(tela);if(tela=='garagem')l.push(sv.cfg);else if(tela=='vs'){l.push(sv.cfg,RIVAIS[rival].c);l.ar=RIVAIS[rival].a;l.z=Math.min(l.z,deitado()?W/900:W/430)}else{const c=venc.slice(0,2);l.push(...c);if(c.length>1)l.z=Math.min(l.z,W/430);l.ar=S?.arena||0;l.z=Math.min(l.z,2)}vitrine(l);if(tela=='vs')escreve('X',deitado()?W*.24:W/2,l.gy-60*l.z,44,'#ff5d5d');
 if(tela=='fim')for(const p of part){g.globalAlpha=lim(p.l*2,0,1);bola(g,p.x,H-p.y,p.r,p.r,p.c,0)}g.globalAlpha=1}
/* ---------- telas ---------- */
let venc=[],aviso='',time=0;
function mostra(t){tela=t;for(const i of['garagem','vs','sala','pare','fim'])$(i).hidden=i!=t;$('luta').hidden=t!='luta'&&t!='pare';if(t!='luta')baixos.clear();
 if(t=='garagem'||t=='sala')F=null;if(t=='garagem'){Som.musica('menu');garagemUI();Rede.publica({in:0,g:0,h:null,s:null,k:0},true)}if(t=='vs')vsUI();if(t=='sala'){Som.musica('menu');$('nome').value=sv.nome;estou();salaUI();chamado()}}
function vsUI(){const r=RIVAIS[rival];$('vt').textContent=r.n;$('vd').textContent=`Rival ${rival+1} de 10 · ${ARENAS[r.a].n}. ${r.d}`;$('ant').disabled=rival<1;$('prx').disabled=rival>=Math.min(9,sv.prog)}
const luteSolo=()=>{const r=RIVAIS[rival];entra({solo:1,rival,ar:r.a,bots:[{nome:nomeOk(sv.nome,'Você'),cfg:[...sv.cfg],time:0,dono:'eu'},{nome:r.n,cfg:r.c,time:1,nivel:.05+rival*.1,forte:.5+rival*.05,vida:.7+rival*.04}]})};
function acabou(){const f=F;let t;part=[];const eu=meu>=0?S.bots[meu]:null,g1=eu&&eu.time==S.venc;venc=S.bots.filter(b=>b.time==S.venc).map(b=>b.cfg);$('premio').replaceChildren();$('fx').textContent='';
 if(f.solo){t=g1?'Você venceu!':RIVAIS[f.rival].n+' venceu';if(g1){if(f.rival==sv.prog){sv.prog++;salva();ABAS.slice(0,5).forEach(([,l],i)=>l.forEach((p,j)=>{if(p.preso==sv.prog){$('premio').append(icone(i,j),'Ganhou: '+p.n+'!');setTimeout(()=>Som.toca('premio'),900)}}));if(sv.prog==10)$('fx').textContent='Você venceu os dez rivais. É o campeão!'}rival=Math.min(9,sv.prog,f.rival+1)}else $('fx').textContent='Troque uma peça e tente de novo!';$('f1').textContent=g1&&f.rival<9?'Próximo rival':'Lutar de novo'}
 else{const l=S.bots.filter(b=>b.time==S.venc);t=l.length==1?(l[0].i==meu?'Você venceu!':l[0].nome+' venceu!'):S.venc?'Time vermelho venceu!':'Time azul venceu!';$('fx').textContent=l.length>1?l.map(b=>b.nome).join(', '):'';$('f1').textContent='Outra luta';ultId=f.id}
 $('ft').textContent=t;Som.musica(null);Som.toca(g1||!eu?'ganha':'fim');mostra('fim');if(g1||!eu)for(let i=0;i<5;i++)setTimeout(()=>{if(tela=='fim')faz(rnd(.1,.9)*W,rnd(.5,.95)*H,30,CORES,380,8,{l:2})},i*260)}
/* ---------- jogar junto ---------- */
let ultId=0;
const gente=()=>Rede.outros().map(p=>({id:p.peer,n:nomeOk(p.presence.n),c:cfgOk(p.presence.c),t:Rede.num(p.presence.t,0,2)|0}));
function estou(){Rede.publica({in:1,n:nomeOk(sv.nome),c:sv.cfg,t:time,g:0,k:0,h:null,s:null},true)}
function salaUI(){if(tela!='sala')return;const o=gente();$('times').replaceChildren(...['Time azul','Time vermelho','Assistir'].map((n,i)=>{const b=el('button',n);b.setAttribute('role','radio');b.setAttribute('aria-checked',time==i);b.onclick=()=>{time=i;Som.toca('toque');estou();salaUI()};return b}));
 $('lista').replaceChildren(...[{n:nomeOk(sv.nome,'Você'),c:sv.cfg,t:time},...o.slice(0,7)].sort((a,b)=>a.t-b.t).map(q=>{const d=el('div');d.className='t'+q.t;d.append(retrato(q.c,q.t==1),el('span',q.n));return d}));
 const a=[0,1].map(t=>o.filter(q=>q.t==t).length+(time==t)),d=Math.abs(a[0]-a[1]);$('dica').textContent=aviso||(!Rede.ok?'A sala ainda não conectou. Ela funciona com o jogo aberto pelo Claude, em cada celular com a sua conta.':!o.length?'Abra este jogo nos outros celulares e toque em Jogar junto.':d?`O computador completa com ${d} robô${d>1?'s':''}.`:'Times prontos!');if(aviso)setTimeout(()=>{aviso='';salaUI()},5000);$('comecar').disabled=!Rede.ok;$('comecar').style.opacity=Rede.ok?1:.5}
function chama(){if(!Rede.ok)return;const l=[];if(time<2)l.push({nome:nomeOk(sv.nome),cfg:[...sv.cfg],time,dono:'eu'});for(const q of gente().slice(0,7))if(q.t<2)l.push({nome:q.n,cfg:q.c,time:q.t,dono:q.id});if(!l.length){aviso='Alguém precisa entrar em um time.';return salaUI()}
 const c=[0,1].map(t=>l.filter(b=>b.time==t).length),m=Math.max(...c);let k=Math.random()*9|0;for(const t of[0,1])for(let i=c[t];i<Math.min(m,3);i++){const r=RIVAIS[k++%9];l.push({nome:r.n,cfg:r.c,time:t,nivel:.5,forte:.85})}
 const id=1+Math.random()*9e8|0,ar=Math.random()*4|0,eu=Rede.eu();const bots=l.sort((a,b)=>a.time-b.time);
 Rede.publica({in:1,n:nomeOk(sv.nome),c:sv.cfg,t:time,g:id,k:0,h:{id,ar,b:bots.map(b=>[b.dono==='eu'?eu:b.dono||0,b.nome,b.cfg,b.time])},s:null},true);entra({id,host:1,ar,bots})}
function junta(p){const h=p.presence.h,id=Rede.num(h?.id,0,1e9);if(!id||id===ultId||!Array.isArray(h.b))return false;const eu=Rede.eu(),bots=h.b.slice(0,8).filter(Array.isArray).map(b=>({nome:nomeOk(b[1],'Robô'),cfg:cfgOk(b[2]),time:b[3]?1:0,dono:b[0]===eu?'eu':b[0]}));if(bots.length<2)return false;
 Rede.publica({g:id,k:0,h:null,s:null},true);entra({id,chefe:p.peer,ar:Rede.num(h.ar,0,3)|0,bots});return true}
function chamado(){if(tela!='sala')return;for(const p of Rede.outros()){const s=p.presence.s;if(p.presence.h&&s&&!s.f&&junta(p))return}}
Rede.liga(()=>{const o=gente();$('on').textContent=o.length==1?o[0].n+' está esperando!':o.length?o.length+' esperando!':'';if(tela=='sala'){salaUI();chamado()}});
/* ---------- botões ---------- */
const vai=(id,f)=>$(id).onclick=()=>{Som.acorda();Som.toca('toque');f()};
vai('lutar',()=>{rival=Math.min(9,sv.prog);mostra('vs')});vai('junto',()=>{const o=gente(),c=t=>o.filter(q=>q.t==t).length;time=c(1)<c(0)?1:0;mostra('sala')});
vai('ant',()=>{rival--;vsUI()});vai('prx',()=>{rival++;vsUI()});vai('vai',luteSolo);vai('vol1',()=>mostra('garagem'));vai('vol2',()=>mostra('garagem'));vai('comecar',chama);
$('nome').oninput=()=>{sv.nome=$('nome').value.slice(0,10);salva();estou();salaUI()};
vai('dado',()=>{sv.cfg=ABAS.map(([,l],i)=>{let p;do p=Math.random()*l.length|0;while(presa(p,i));return p});salva();pecaT=.35;Som.toca('peca');garagemUI()});
vai('pausa',()=>mostra('pare'));vai('segue',()=>mostra('luta'));vai('sair',()=>{const m=F&&!F.solo;if(m)ultId=F.id;mostra(m?'sala':'garagem')});
vai('f1',()=>mostra(F?.solo?'vs':'sala'));vai('f2',()=>mostra('garagem'));
const som=()=>{$('bsom').innerHTML=`<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="${Som.ligado?'M16.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13':'M17 9.5l5 5M22 9.5l-5 5'}"/></svg>`;$('bsom').setAttribute('aria-label',Som.ligado?'Desligar o som':'Ligar o som')};som();$('bsom').onclick=()=>{Som.troca();som()};
/* ---------- laço ---------- */
let ant=performance.now();
function laco(n){requestAnimationFrame(laco);const dt=Math.min(.05,(n-ant)/1000);ant=n;T+=dt;
 if(tela=='luta'||tela=='pare'&&!F?.solo){if(F)anda(dt);if((relT+=dt)>.08&&F&&S){relT=0;topo()}}else if(tela=='fim'&&F?.host)Rede.publica({s:Sim.empacota(S)});
 if(tela!='pare'||!F?.solo)efeitos(dt);pinta(dt)}
mede();document.fonts?.load?.('400 40px "Bowlby One"').catch(()=>{});mostra('garagem');requestAnimationFrame(laco);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&tela=='luta'&&F?.solo)mostra('pare')});
window.__robos={get e(){return{S,F,tela,meu,sv,time}},luta(r,cfg){rival=r;if(cfg)sv.cfg=cfg;luteSolo()},garagemUI};
}
