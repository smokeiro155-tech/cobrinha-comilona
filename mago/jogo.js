{
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pega=a=>a[Math.random()*a.length|0],lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('cv'),g=cv.getContext('2d');
/* ---------- o que vai nos balões ---------- */
const PAL='SOL MAR LUA GATO BOLA CASA PATO SAPO BOLO DADO FOCA LOBO MESA RATO SUCO VACA UVA PIPA AMOR FOGO PEIXE PRAIA AREIA LIVRO TIGRE ZEBRA NAVIO BARCO CARRO FESTA FLOR TREM DOCE MAGO REI NUVEM PIZZA QUEIJO COELHO BALEIA'.split(' ');
const MODOS=[
 {k:'rab',n:'Desenhos',d:'- | v o',svg:'M4 17 12 5l8 12zM30 5v12M24 11h12M46 11a6 6 0 1 0 12 0 6 6 0 1 0-12 0',etapas:['-|vo','^+x','znt','qwh','s@']},
 {k:'let',n:'Letras',b:'ABC',etapas:['ILOCTVX','UJASZN','EFHPDM','BKRYGQW']},
 {k:'num',n:'Números',b:'123',etapas:['1074','235','689']},
 {k:'pal',n:'Palavras',b:'GATO'},{k:'con',n:'Continhas',b:'2+3'},{k:'mix',n:'Tudo junto',b:'A5+',etapas:['ILOCTV174+','UASZNX23vt','EFHPDMJ05s','BKRYGQW689h']}];
const VEL=[{n:'Calmo',v:.62},{n:'Normal',v:1},{n:'Turbo',v:1.5}];
const FALA={'-':'linha','|':'linha','v':'vê','^':'telhado','+':'mais','x':'xis','o':'bola','t':'triângulo','q':'quadrado','z':'raio','s':'estrela','h':'coração','w':'onda','n':'arco','@':'caracol'};
let sv={av:0,modo:1,vel:0,nome:'',rec:{}};try{Object.assign(sv,JSON.parse(localStorage.getItem('mago.1')||'{}'))}catch{}
sv.av=lim(sv.av|0,0,MAGOS.length-1);sv.modo=lim(sv.modo|0,0,MODOS.length-1);sv.vel=lim(sv.vel|0,0,2);if(!sv.rec||typeof sv.rec!='object')sv.rec={};
const salva=()=>{try{localStorage.setItem('mago.1',JSON.stringify(sv))}catch{}};
/* ---------- estado ---------- */
let W=0,H=0,u=1,dpr=1,fundo=null,fundoI=-1,mundo=0,tela='menu',T=0;
let inim=[],part=[],textos=[],feixes=[],pontos=0,vidas=5,combo=0,maxCombo=0,onda=0,fila=[],tFila=0,intervalo=0,eGelo=0,eRaio=0,gelado=0,clarao=0,treme=0,tonto=0,brilho=0,ang=-1.1,feliz=0,estouros=0,aprendeu=false,faixa=null,balSorte=0;
let multi=null; // {id,resta,golpes,vistos}
let riscos=[],atual=null,tEsp=0,falha=null,pisca=0;
const chaoY=()=>H-54*u,magoY=()=>H-30*u;
function mede(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;u=lim(Math.min(W/400,H/720),.62,1.7);fundoI=-1}
addEventListener('resize',mede);
/* ---------- ondas ---------- */
const gemeas=(a,b)=>a==b||GEMEAS.some(q=>q.includes(a)&&q.includes(b));
const naTela=()=>inim.flatMap(e=>e.st=='desce'?e.b.filter(b=>!b.fim).map(b=>b.k):[]);
function pote(){const m=MODOS[sv.modo],e=m.etapas||['1074','235','689'];return[...e.slice(0,1+Math.floor(onda/2)).join('')]}
function letra(evita=[]){const p=pote(),na=naTela().concat(evita);for(let i=0;i<14;i++){const k=pega(p);if(!na.some(q=>gemeas(q,k)))return{k}}return{k:pega(p)}}
function conta(evita=[]){const na=naTela().concat(evita);let k,txt;for(let i=0;i<20;i++){const mx=Math.min(9,4+onda),r=1+Math.random()*mx|0,s=onda>2&&Math.random()<.45;if(s){const a=Math.min(9+onda,r+1+Math.random()*(4+onda)|0);txt=a+'-'+(a-r)}else{const a=Math.random()*(r+1)|0;txt=a+'+'+(r-a)}k=String(r);if(!na.some(q=>gemeas(q,k)))break}return{k,txt}}
const umBalao=ev=>({...(MODOS[sv.modo].k=='con'?conta(ev):letra(ev)),cor:pega(CORES),fase:rnd(0,6)});
function ganchos(n,r){const o=[];if(n==1)return[[0,-62]];const w=Math.min(r*1.95,(W/u-20)/n);for(let i=0;i<n;i++){const t=i-(n-1)/2;o.push([t*w,-66-(1-Math.abs(t)/(n/2))*r*.8])}return o}
function cria(op={}){const m=MODOS[sv.modo].k;let b=[],ordem=false,palavra='';
 if(op.chefe){const v=Math.min(18,6+onda*.8|0);op.resta=[];for(let i=0;i<v;i++)op.resta.push(umBalao(op.resta.slice(-3).map(q=>q.k)));b=op.resta.splice(0,3)}
 else if(m=='pal'&&!op.sorte){const mx=onda<3?3:onda<6?4:6,usa=new Set(inim.map(e=>e.palavra));const l=PAL.filter(p=>p.length<=mx&&!usa.has(p));palavra=pega(l.length?l:PAL);b=[...palavra].map(k=>({k,cor:pega(CORES),fase:rnd(0,6)}));ordem=true}
 else{const n=op.sorte||op.de?1:Math.random()<Math.min(.55,(onda-2)*.09)?(onda>6&&Math.random()<.35?3:2):1;for(let i=0;i<n;i++)b.push(umBalao(b.map(q=>q.k)))}
 const r=op.chefe?30:b.length>4?23:28,gs=ganchos(b.length,r);b.forEach((q,i)=>{q.x=gs[i][0];q.y=gs[i][1];q.r=r});
 const lar=Math.max(34,(b.length*r+8))*u,base=(op.chefe?11:m=='pal'?15+b.length*-.8:25)*VEL[sv.vel].v*(1+onda*.045);
 let x=W/2;if(!op.chefe)for(let i=0;i<8;i++){x=lar*2>=W?W/2:rnd(lar,W-lar);if(!inim.some(e=>e.st=='desce'&&e.y<150*u&&Math.abs(e.x-x)<(e.lar+lar)*.9))break}
 inim.push({x,x0:x,y:-20*u,vy:base*rnd(.9,1.12)*u*(op.sorte?1.5:op.de?1.15:1),b,ordem,palavra,tipo:Math.random()*MONSTROS.length|0,st:'desce',t:rnd(0,9),lar,...op});
 if(op.chefe){Som.toca('chefe');Som.musica('chefe')}}
function novaOnda(){onda++;const w=(onda-1)/5|0;if(!multi&&w%MUNDOS.length!=mundo){mundo=w%MUNDOS.length;clarao=.6}
 const chefe=onda%5==0,pal=MODOS[sv.modo].k=='pal';let n=pal?3+onda*.6|0:5+Math.min(16,onda*1.4|0);fila=[];
 const passo=(pal?5.2:Math.max(1.05,3-onda*.13))/VEL[sv.vel].v;for(let i=0;i<n;i++)fila.push({d:i?passo*rnd(.75,1.25):.6});if(chefe)fila.push({d:passo,chefe:true});
 faixa={t:0,a:chefe?'Lá vem o dragão!':'Onda '+onda,b:onda%5==1&&!multi?MUNDOS[mundo].n:''};Som.toca('onda');tFila=1.2}
function comeca(m){multi=m||null;inim=[];part=[];textos=[];feixes=[];riscos=[];atual=null;falha=null;pontos=0;vidas=5;combo=maxCombo=0;onda=0;fila=[];intervalo=0;eGelo=eRaio=0;gelado=0;tonto=0;estouros=0;balSorte=12;
 mundo=multi?multi.id%MUNDOS.length:0;faixa=null;mostra('jogo');Som.musica('jogo');if(!multi)novaOnda();hud()}
/* ---------- acertos ---------- */
const mult=()=>Math.min(5,1+(combo/6|0));
function particulas(x,y,n,cs,v=230){if(calmo)n=n/3|0;for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(.25,1)*v*u;part.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-60*u,l:rnd(.35,.8),c:pega(cs),r:rnd(2.5,6.5)*u,s:Math.random()<.35})}}
const texto=(x,y,s,c='#fff',t=26)=>textos.push({x,y,s,c,t,l:1});
const posBalao=(e,b)=>[e.x+(b.x+Math.sin(e.t*1.7+b.fase)*2.5)*u*(e.esc||1),e.y+(b.y+(e.chefe?-46:0)+Math.cos(e.t*2+b.fase)*2)*u];
function estoura(e,b,semCombo){if(b.fim)return;b.fim=1;const[x,y]=posBalao(e,b);particulas(x,y,16,[b.cor,claro(b.cor),'#fff']);estouros++;const p=10*mult();pontos+=p;texto(x,y,'+'+p);Som.toca('estouro',combo);
 if(!semCombo){eGelo=Math.min(100,eGelo+7);eRaio=Math.min(100,eRaio+4.5)}
 if(e.b.every(q=>q.fim)){
  if(e.resta&&e.resta.length){e.b=e.resta.splice(0,3);const gs=ganchos(e.b.length,30);e.b.forEach((q,i)=>{q.x=gs[i][0];q.y=gs[i][1];q.r=30});e.sobe=.9;e.dor=.3;treme=.25;Som.toca('tomba')}
  else{e.st='cai';e.vq=-90*u;e.gira=rnd(-5,5);const v=e.chefe?300:e.palavra?20*e.palavra.length:15;pontos+=v;Som.toca('cai');
   if(e.palavra){texto(e.x,e.y-40*u,e.palavra+'!','#ffe14a',34);Som.fala(e.palavra.toLowerCase(),true)}
   if(e.chefe){texto(W/2,H*.4,'Dragão vencido!','#ffe14a',38);particulas(e.x,e.y,70,CORES,420);Som.toca('ganha');Som.musica('jogo');feliz=2.5;vidas=Math.min(5,vidas+1)}
   if(e.sorte){if(vidas<5){vidas++;texto(e.x,e.y,'+1 coração','#ff9fb8',28)}else{eGelo=eRaio=100;texto(e.x,e.y,'Poderes cheios!','#9ff',28)}Som.toca('vida')}}}}
function acerta(k){let n=0,topo=null;aprendeu=true;combo++;maxCombo=Math.max(maxCombo,combo);
 for(const e of inim){if(e.st!='desce')continue;for(const b of e.b){if(b.fim||b.k!=k)continue;if(e.ordem&&e.b.find(q=>!q.fim)!=b)continue;const[x,y]=posBalao(e,b);feixes.push({x,y,l:.28,c:b.cor});topo=[x,y];n++;estoura(e,b);if(e.ordem)break}}
 if(topo){ang=Math.atan2(topo[1]-(magoY()-40*u),topo[0]-W/2);brilho=1}Som.toca('magia');
 if(n>1){pontos+=n*10;texto(W/2,H*.36,n==2?'Dupla!':n==3?'Tripla!':'Uau, '+n+' de uma vez!','#ffe14a',36)}
 if(combo%6==0&&combo<=24)texto(W/2,H*.44,'Pontos x'+mult(),'#8dffc0',32);
 if(multi&&(combo%8==0||n>2)){multi.golpes++;Som.toca('ataque');if(Rede.outros().some(p=>p.presence.g===multi.id))texto(W/2,H*.5,'Monstro enviado!','#ff9fe0',28)}
 const soPal=MODOS[sv.modo].k=='pal';if(!soPal)Som.fala(FALA[k]||k.toLowerCase());hud()}
/* com palavras, só vale a próxima letra de cada uma */
function opcoes(){const o=[];for(const e of inim)if(e.st=='desce'&&e.y>25*u){if(e.ordem){const b=e.b.find(q=>!q.fim);if(b)o.push(b.k)}else for(const b of e.b)if(!b.fim)o.push(b.k)}return o}
const TODAS={rab:Object.keys(MOLDES).filter(k=>!/[A-Z0-9]/.test(k)),let:[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],num:[...'0123456789']};TODAS.pal=TODAS.let;TODAS.con=TODAS.num;TODAS.mix=null;
let achado=null;
function avalia(){achado=null;const op=opcoes();if(!riscos.length||!op.length){tEsp=.7;return}
 const r=reconhece(riscos,op,TODAS[MODOS[sv.modo].k]);if(r){achado=r.k;const mais=PODE[r.k]||'';tEsp=op.some(c=>c!=r.k&&mais.includes(c))?.6:r.d<.12?.05:.3}else tEsp=.95}
function resolve(){if(achado&&opcoes().includes(achado)){const c=riscos.flat();acerta(achado);for(let i=0;i<c.length;i+=3)part.push({x:c[i][0],y:c[i][1],vx:(W/2-c[i][0])*1.2,vy:(magoY()-60*u-c[i][1])*1.2,l:.45,c:'#ffe98a',r:4*u})}
 else if(riscos.some(r=>r.length>4)&&opcoes().length){falha={r:riscos,l:.4};Som.toca('erra')}riscos=[];achado=null}
/* ---------- dedo ---------- */
let pid=null;
cv.addEventListener('pointerdown',e=>{Som.acorda();if(tela!='jogo'||pid!=null||multi&&multi.resta>DUR)return;e.preventDefault();pid=e.pointerId;try{cv.setPointerCapture(pid)}catch{}
 atual=[[e.clientX,e.clientY]];riscos.push(atual)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!=pid||!atual)return;for(const q of(e.getCoalescedEvents?.()||[e]).concat()){const p=atual[atual.length-1];if(Math.hypot(q.clientX-p[0],q.clientY-p[1])>2)atual.push([q.clientX,q.clientY])}if(Math.random()<.4&&!calmo)part.push({x:e.clientX,y:e.clientY,vx:rnd(-40,40),vy:rnd(-40,40),l:.4,c:pega(['#ffe14a','#fff','#ff9fe0']),r:3*u,s:1})});
const solta=e=>{if(e.pointerId!=pid)return;pid=null;if(atual&&atual.length<3)riscos=riscos.filter(r=>r!=atual);atual=null;if(riscos.length>7)riscos=riscos.slice(-5);avalia()};
cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
addEventListener('gesturestart',e=>e.preventDefault());
/* teclado, para quem joga no computador */
addEventListener('keydown',e=>{if(tela!='jogo'||e.ctrlKey||e.metaKey)return;const k=e.key.length==1?e.key.toUpperCase():e.key;if(e.key=='Escape')return $('pausa').click();if(opcoes().includes(k))acerta(k);else if(opcoes().includes(e.key))acerta(e.key)});
/* ---------- poderes ---------- */
$('gelo').onclick=()=>{if(eGelo<100||tela!='jogo')return;eGelo=0;gelado=6;clarao=.3;Som.toca('gelo');texto(W/2,H*.4,'Congelou!','#bdf3ff',38);hud()};
$('raio').onclick=()=>{if(eRaio<100||tela!='jogo')return;eRaio=0;clarao=.6;treme=.5;Som.toca('trovao');for(const e of[...inim])if(e.st=='desce')for(const b of[...e.b])if(!b.fim){const[x,y]=posBalao(e,b);feixes.push({x,y,l:.45,c:'#ffe14a',ceu:1});estoura(e,b,true)}texto(W/2,H*.4,'Trovão!','#ffe14a',44);hud()};
/* ---------- passo do jogo ---------- */
const DUR=150;
function chega(e){e.st='ri';e.tr=0;e.y=chaoY()-14*u;if(e.sorte){e.st='some';e.tr=0;return}
 combo=0;tonto=1;treme=.4;Som.toca('dor');particulas(e.x,chaoY(),14,['#fff','#c9b8ff']);vidas-=e.chefe?2:1;texto(W/2,magoY()-150*u,'Ai!','#ff9fb8',34);
 if(vidas<=0){vidas=0;if(multi){vidas=5;pontos=Math.max(0,pontos-50);texto(W/2,H*.4,'-50 pontos, e bora!','#ff9fb8',30);for(const q of inim)if(q!=e&&q.st=='desce'){q.st='cai';q.vq=-60*u;q.gira=2;for(const b of q.b)b.fim=1}}else acabou()}hud()}
function anda(dt){
 if(multi){const a=multi.resta;multi.resta-=dt;if(multi.resta>DUR){if(Math.ceil(a)!=Math.ceil(multi.resta))Som.toca('conta');rede();return}if(a>DUR){Som.toca('vai');novaOnda()}if(a<=10&&Math.ceil(a)!=Math.ceil(multi.resta))Som.toca('conta');if(multi.resta<=0){multi.resta=0;rede(true);return acabou()}rede()}
 const lento=gelado>0?.12:1;gelado-=dt;
 tFila-=dt*lento;const viv=inim.filter(e=>e.st=='desce');
 if(fila.length){if(tFila<=0||!viv.length&&tFila<2.2&&tFila>.5&&onda>1){const f=fila.shift();cria(f.chefe?{chefe:1}:{});tFila=fila[0]?.d||0}}
 else if(!viv.length){intervalo+=dt;if(intervalo>1.1){intervalo=0;novaOnda()}}
 balSorte-=dt*lento;if(balSorte<0&&onda>1){balSorte=rnd(22,36);cria({sorte:1})}
 for(const e of inim){e.t+=dt*(gelado>0?.15:1);e.dor-=dt;
  if(e.st=='desce'){if(e.sobe>0){e.sobe-=dt;e.y=Math.max(215*u,e.y-170*u*dt)}else e.y+=e.vy*lento*dt*(e.y<(e.chefe?215:95)*u?(e.chefe?9:2.6):1);e.x=lim(e.x0+Math.sin(e.t*.8)*(e.chefe?50:8)*u,Math.min(e.lar,W/2),Math.max(W-e.lar,W/2));if(e.y>chaoY()-(e.chefe?70:22)*u)chega(e)}
  else if(e.st=='cai'){e.vq+=900*u*dt;e.y+=e.vq*dt;e.rot=(e.rot||0)+e.gira*dt;if(e.y>chaoY()){e.st='fora';particulas(e.x,chaoY(),12,['#fff','#ffe98a']);Som.toca('tomba')}}
  else{e.tr+=dt;if(e.st=='ri'){e.x+=(e.x<W/2?-1:1)*(e.tr>.5?260*u:0)*dt;if(e.tr>2.4)e.st='fora'}else if(e.tr>.3)e.st='fora'}}
 inim=inim.filter(e=>e.st!='fora')}
function efeitos(dt){for(const p of part){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*u*dt}part=part.filter(p=>p.l>0).slice(-260);for(const t of textos){t.l-=dt*.95;t.y-=42*u*dt}textos=textos.filter(t=>t.l>0);for(const f of feixes)f.l-=dt;feixes=feixes.filter(f=>f.l>0);
 brilho=Math.max(0,brilho-dt*2.5);tonto-=dt;treme-=dt;clarao=Math.max(0,clarao-dt);feliz-=dt;if(falha&&(falha.l-=dt)<=0)falha=null;if(faixa&&(faixa.t+=dt)>2)faixa=null;pisca=(T%3.4)>3.25?1:0;
 if(!atual&&riscos.length&&(tEsp-=dt)<=0)resolve()}
/* ---------- desenho ---------- */
function tinta(rs,cor,a=1){g.globalAlpha=a;g.lineCap=g.lineJoin='round';for(const[c,w]of[[INK+'88',17],[cor,11],['#fff',5]]){g.strokeStyle=c;g.lineWidth=w*u;for(const r of rs){g.beginPath();r.forEach((p,i)=>{if(!i)return g.moveTo(...p);const q=r[i-1];g.quadraticCurveTo(q[0],q[1],(p[0]+q[0])/2,(p[1]+q[1])/2)});g.lineTo(...r[r.length-1]);g.stroke()}}g.globalAlpha=1}
function escreve(s,x,y,t,cor,a=1){g.globalAlpha=a;g.font=`400 ${t}px Chango,"Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(s).width;if(m>W-24){t*=(W-24)/m;g.font=`400 ${t}px Chango,"Baloo 2",sans-serif`}x=lim(x,Math.min(m,W-24)/2+8,W-Math.min(m,W-24)/2-8);g.lineJoin='round';g.lineWidth=t*.28;g.strokeStyle=INK;g.strokeText(s,x,y);g.fillStyle=cor;g.fillText(s,x,y);g.globalAlpha=1}
function inimigo(e){const alvo=e.ordem&&e.b.find(b=>!b.fim);g.save();g.translate(e.x,e.y);g.scale(u,u);if(e.rot)g.rotate(e.rot);if(e.st=='some')g.globalAlpha=Math.max(0,1-e.tr*3);
 if(e.st=='desce'){g.lineWidth=2.2;g.strokeStyle='#ffffffcc';for(const b of e.b)if(!b.fim){const[x,y]=posBalao(e,b),X=(x-e.x)/u,Y=(y-e.y)/u;g.beginPath();g.moveTo(X,Y+b.r);g.quadraticCurveTo(X*.4,Y+b.r+14,0,e.chefe?-76:-22);g.stroke()}}
 if(e.chefe)dragao(g,e.t,e.dor>0);else{g.save();if(e.st=='desce')g.rotate(Math.sin(e.t*2.1)*.1);else if(e.st=='ri')g.translate(0,-Math.abs(Math.sin(e.tr*11))*9);if(e.sorte)presente(g,e.t);else MONSTROS[e.tipo](g,e.t,e.st!='desce');if(gelado>0&&e.st=='desce')bola(g,0,2,30,32,'#aeeaff88',2.5);g.restore()}
 if(e.st=='desce')for(const b of e.b)if(!b.fim){const[x,y]=posBalao(e,b);g.save();g.translate((x-e.x)/u,(y-e.y)/u);if(b==alvo){const s=1.1+Math.sin(T*7)*.05;g.scale(s,s)}balao(g,b,b.r,alvo&&b!=alvo,T);g.restore()}
 if(e.de&&e.st=='desce'){g.font='800 14px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle=INK;g.lineJoin='round';g.strokeText('de '+e.de,0,38);g.fillStyle='#ffb8ef';g.fillText('de '+e.de,0,38)}
 g.restore()}
function pinta(){if(fundoI!=mundo){fundo=cenario(mundo,W,H,u,dpr);fundoI=mundo}
 g.setTransform(dpr,0,0,dpr,0,0);g.drawImage(fundo,0,0,W,H);
 if(tela=='menu'||tela=='sala'||tela=='fim'){for(let i=0;i<7;i++){const x=W*((i*.37+.08)%1),y=H*1.1-((T*(16+i*4)+i*190)%(H*1.3));g.save();g.translate(x+Math.sin(T+i)*8,y);g.scale(u,u);balao(g,{k:'AMO5SXB'[i],cor:CORES[i]},26,0,T);g.restore()}
  if(W>H||tela=='fim'){g.save();g.translate(W>H?W*.24:W/2,magoY());const s=(W>H?1.5:1.2)*u;g.scale(s,s);mago(g,sv.av,T,{pisca,ang:-1.1+Math.sin(T)*.25,brilho:.5,feliz:1,pula:tela=='fim'});g.restore()}for(const p of part){g.globalAlpha=lim(p.l*2,0,1);bola(g,p.x,p.y,p.r,p.r,p.c,0)}g.globalAlpha=1;return}
 g.save();if(treme>0&&!calmo)g.translate(rnd(-6,6)*treme*2*u,rnd(-6,6)*treme*2*u);
 g.save();g.translate(W/2,magoY());g.scale(1.12*u,1.12*u);mago(g,sv.av,T,{ang,brilho,pisca,tonto:tonto>0,feliz:feliz>0||brilho>0,pula:feliz>0});g.restore();
 for(const f of feixes){const x0=f.ceu?f.x+rnd(-60,60)*u:W/2+(13+Math.cos(ang)*48)*1.12*u,y0=f.ceu?-10:magoY()+(-38+Math.sin(ang)*48)*1.12*u;g.globalAlpha=lim(f.l*5,0,1);for(const[c,w]of[[f.c,11],['#fff',4]]){g.strokeStyle=c;g.lineWidth=w*u;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);for(let i=1;i<6;i++)g.lineTo(x0+(f.x-x0)*i/6+rnd(-9,9)*u,y0+(f.y-y0)*i/6+rnd(-9,9)*u);g.lineTo(f.x,f.y);g.stroke()}}g.globalAlpha=1;
 for(const e of inim)if(!e.chefe)inimigo(e);for(const e of inim)if(e.chefe)inimigo(e);
 for(const p of part){g.globalAlpha=lim(p.l*2.5,0,1);p.s?estrela(g,p.x,p.y,p.r*1.5,p.c,0,p.l*6,4,.35):bola(g,p.x,p.y,p.r,p.r,p.c,0)}g.globalAlpha=1;
 g.restore();
 if(gelado>0){g.globalAlpha=Math.min(.3,gelado*.2);g.fillStyle='#8fe6ff';g.fillRect(0,0,W,H);g.globalAlpha=1}
 if(clarao>0){g.globalAlpha=Math.min(.75,clarao);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1}
 if(falha)tinta(falha.r,'#8a86a0',falha.l*2);if(riscos.length)tinta(riscos.filter(r=>r.length>1),'#ff9f1a');
 for(const t of textos)escreve(t.s,t.x,t.y,t.t*u,t.c,lim(t.l*2,0,1));
 if(faixa){const a=lim(Math.min(faixa.t*5,(2-faixa.t)*3),0,1);escreve(faixa.a,W/2,H*.32,52*u,'#ffe14a',a);if(faixa.b)escreve(faixa.b,W/2,H*.32+48*u,26*u,'#fff',a)}
 if(multi&&multi.resta>DUR){escreve(String(Math.ceil(multi.resta-DUR)),W/2,H*.42,130*u,'#ffe14a');escreve('Quem fizer mais pontos ganha',W/2,H*.56,22*u,'#fff')}
 else if(!aprendeu&&!riscos.length){const e=inim.find(e=>e.st=='desce'&&e.y>90*u),b=e&&e.b.find(q=>!q.fim);if(b){const x=W/2,y=H*.6,t=100*u;escreve(b.txt?'Escreva a resposta com o dedo':'Desenhe com o dedo',x,y-86*u,22*u,'#fff');g.globalAlpha=.55;risca(g,b.k,x,y,t,'#fff',12*u);g.globalAlpha=1;
  const R=glifo(b.k),N=R.reduce((s,r)=>s+r.length,0);let i=Math.floor((T*.55%1)*N),r=0;while(i>=R[r].length){i-=R[r].length;r++}const a=R[r][i],c=R[r][Math.min(i+1,R[r].length-1)],f=(T*.55%1)*N%1,px=x+(a[0]+(c[0]-a[0])*f)*t,py=y+(a[1]+(c[1]-a[1])*f)*t;bola(g,px,py,15*u,15*u,'#ffe14a',4*u);estrela(g,px,py,9*u,'#fff')}}}
/* ---------- placar e telas ---------- */
const COR='<svg viewBox="0 0 24 24"><path d="M12 21S3 14.5 3 8.5A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.5C21 14.5 12 21 12 21z"/></svg>';
function hud(){$('pontos').textContent=pontos;$('vidas').innerHTML=[0,1,2,3,4].map(i=>i<vidas?COR:COR.replace('<svg','<svg class="f"')).join('');$('vidas').setAttribute('aria-label',vidas+' vidas');
 for(const[i,v]of[['gelo',eGelo],['raio',eRaio]]){$(i).style.setProperty('--p',v);$(i).classList.toggle('ok',v>=100)}}
const RET={};function retrato(i){const c=document.createElement('canvas');c.width=c.height=96;const q=c.getContext('2d');q.translate(46,122);q.scale(1.02,1.02);mago(q,i,.5,{ang:-.9});return c}
const nomeOk=(s,d='Amigo')=>String(s||d).replace(/[^\p{L}\p{N} ]/gu,'').trim().slice(0,10)||d;
function linha(q,sub,val){const d=document.createElement('div');if(q.eu)d.className='eu';d.append(retrato(q.a));const s=document.createElement('span');s.textContent=q.n;d.append(s);if(sub){const i=document.createElement('i');i.textContent=sub;d.append(i)}if(val!=null){const b=document.createElement('b');b.textContent=val;d.append(b)}return d}
const pessoa=p=>({n:nomeOk(p.presence.n),a:Rede.num(p.presence.a,0,5)|0,m:Rede.num(p.presence.m,0,5)|0,s:Rede.num(p.presence.s,0,1e7)|0,id:p.peer});
const eu=()=>({n:nomeOk(sv.nome,'Você'),a:sv.av,m:sv.modo,s:pontos,eu:1,id:'eu'});
const rank=()=>[eu(),...Rede.outros().filter(p=>p.presence.g===multi?.id).map(pessoa)].sort((a,b)=>b.s-a.s);
let tTurma=0;
function turma(){if(!multi)return;const r=rank(),d=$('turma');const ch=r.map(q=>q.id).join();if(d.dataset.k!=ch){d.dataset.k=ch;d.replaceChildren(...r.map(q=>{const e=linha(q,null,q.s);if(r.length>3&&!q.eu)e.querySelector('span').hidden=true;return e}))}else r.forEach((q,i)=>d.children[i].querySelector('b').textContent=q.s)}
function mostra(t){tela=t;for(const i of['menu','sala','fim','pare'])$(i).hidden=i!=t;$('hud').hidden=t!='jogo'&&t!='pare';$('turma').hidden=!multi;if(t!='jogo'){atual=null;riscos=[];pid=null}if(t=='menu'){multi=null;Som.musica('menu');rede()}if(t=='sala')salaUI()}
function acabou(){const m=MODOS[sv.modo].k+sv.vel;let t,x='';const pl=$('placar');Som.musica(null);feliz=0;
 if(multi){const r=rank();t=r[0].eu?'Você ganhou!':nomeOk(r[0].n)+' ganhou!';if(r[0].eu){Som.toca('ganha');festa()}else Som.toca('fim');placarM();x=estouros==1?'1 balão estourado':estouros+' balões estourados'}
 else{const rec=pontos>(sv.rec[m]||0);if(rec){sv.rec[m]=pontos;salva()}t=rec?'Novo recorde!':'Fim de jogo';pl.replaceChildren(linha(eu(),'',pontos));x=`Onda ${onda}, ${estouros} balões, melhor sequência ${maxCombo}.`+(rec?'':` Recorde: ${sv.rec[m]}.`);if(rec){Som.toca('ganha');festa()}else Som.toca('fim')}
 $('ft').textContent=t;$('fx').textContent=x;mostra('fim')}
const placarM=()=>$('placar').replaceChildren(...rank().map((q,i)=>linha({...q,n:(i+1)+'º '+q.n},MODOS[q.m].n,q.s)));
const festa=()=>{for(let i=0;i<5;i++)setTimeout(()=>particulas(rnd(.1,.9)*W,rnd(.1,.6)*H,30,CORES,380),i*260)};
/* ---------- jogar junto ---------- */
function rede(ja){const n=tela=='sala'||multi;Rede.publica(n?{in:1,n:nomeOk(sv.nome,'Amigo'),a:sv.av,m:sv.modo,g:multi?multi.id:0,r:multi?Math.round(Math.max(0,multi.resta)*10)/10:0,s:multi?pontos:0,k:multi?multi.golpes:0}:{in:0,g:0,r:0},ja);
 if(!multi||tela!='jogo'&&tela!='pare')return;
 for(const p of Rede.outros()){if(p.presence.g!==multi.id)continue;const k=Rede.num(p.presence.k,0,1e4)|0,v=multi.vistos.get(p.peer);if(v==null)multi.vistos.set(p.peer,k);else if(k>v){multi.vistos.set(p.peer,k);if(multi.resta<DUR)for(let i=0;i<Math.min(2,k-v);i++)cria({de:pessoa(p).n})}}}
function partida(id,resta){comeca({id,resta,golpes:0,vistos:new Map()});rede(true);turma()}
function chamado(){if(tela!='sala')return;for(const p of Rede.outros()){const id=Rede.num(p.presence.g,0,1e9),r=Rede.num(p.presence.r,0,DUR+4);if(id&&r>15){partida(id,r);return}}}
function salaUI(){if(tela!='sala')return;const o=Rede.outros().map(pessoa);$('lista').replaceChildren(linha(eu(),MODOS[sv.modo].n),...o.slice(0,7).map(q=>linha(q,MODOS[q.m].n)));
 $('dica').textContent=!Rede.ok?'A sala ainda não conectou. Ela funciona com o jogo aberto pelo Claude, em cada celular com a sua conta.':o.length?'Cada um joga no seu nível. Sequências boas mandam monstros para os outros!':'Abra este jogo nos outros celulares e toque em Jogar junto.';$('comecar').disabled=!Rede.ok;$('comecar').style.opacity=Rede.ok?1:.5}
Rede.liga(()=>{const n=Rede.outros().length;$('on').textContent=n==1?pessoa(Rede.outros()[0]).n+' está esperando!':n?n+' amigos esperando!':'';salaUI();chamado()});
/* ---------- botões ---------- */
function grupo(id,itens,campo){const d=$(id);d.replaceChildren(...itens.map((f,i)=>{const b=document.createElement('button');b.setAttribute('role','radio');f(b);b.onclick=()=>{sv[campo]=i;salva();marca();Som.acorda();Som.toca('toque')};return b}));const marca=()=>[...d.children].forEach((b,i)=>b.setAttribute('aria-checked',i==sv[campo]));marca()}
grupo('magos',MAGOS.map((m,i)=>b=>{b.setAttribute('aria-label',m.n);const c=document.createElement('canvas');c.width=120;c.height=146;const q=c.getContext('2d');q.translate(56,136);q.scale(1.12,1.12);mago(q,i,.5,{ang:-1});b.append(c)}),'av');
grupo('modos',MODOS.map(m=>b=>{if(m.svg)b.innerHTML=`<svg viewBox="0 0 62 22">${`<path d="${m.svg}"/>`}</svg>`;else{const s=document.createElement('b');s.textContent=m.b;b.append(s)}b.append(m.n)}),'modo');
grupo('vels',VEL.map(v=>b=>{b.textContent=v.n}),'vel');
const sons=()=>{$('bsom').textContent=Som.ligado?'Som ligado':'Som desligado';$('bvoz').textContent=Som.voz?'Voz ligada':'Voz desligada'};sons();
$('bsom').onclick=()=>{Som.troca();sons()};$('bvoz').onclick=()=>{Som.trocaVoz();sons()};
const vai=(id,f)=>$(id).onclick=()=>{Som.acorda();Som.toca('toque');f()};
vai('jogar',()=>comeca());vai('junto',()=>{mostra('sala');$('nome').value=sv.nome;rede(true);chamado()});vai('voltar',()=>mostra('menu'));
$('nome').oninput=()=>{sv.nome=$('nome').value.slice(0,10);salva();rede(true);const s=$('lista').querySelector('.eu span');if(s)s.textContent=eu().n};
vai('comecar',()=>{if(Rede.ok)partida(1+Math.random()*9e8|0,DUR+4)});
vai('denovo',()=>{if(multi){multi=null;mostra('sala');rede(true);chamado()}else comeca()});vai('inicio',()=>mostra('menu'));
vai('pausa',()=>mostra('pare'));vai('segue',()=>{mostra('jogo')});vai('sair',()=>mostra('menu'));
/* ---------- laço ---------- */
let ant=performance.now(),relogio=0;
function laco(n){requestAnimationFrame(laco);let dt=(n-ant)/1000;ant=n;if(dt>1&&multi&&tela!='fim'){multi.resta=Math.max(.1,multi.resta-dt)}dt=Math.min(.05,dt);T+=dt;
 if(tela=='jogo'){anda(dt);efeitos(dt)}else if(tela=='pare'&&multi){multi.resta-=dt;rede();if(multi.resta<=0){multi.resta=0;acabou()}}else if(tela!='pare')efeitos(dt);
 if((relogio+=dt)>.25){relogio=0;if(tela=='jogo'){hud();$('tempo').textContent=multi?Math.floor(Math.min(DUR,multi.resta)/60)+':'+String(Math.floor(Math.min(DUR,multi.resta)%60)).padStart(2,'0'):'Onda '+onda;turma()}else if(tela=='fim'&&multi){rede();placarM()}else rede()}
 if(tela!='pare')pinta()}
mede();document.fonts?.load?.('400 40px Chango').catch(()=>{});document.fonts?.load?.('800 20px "Baloo 2"').catch(()=>{});mostra('menu');requestAnimationFrame(laco);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&tela=='jogo'&&!multi)mostra('pare')});
window.__mago={set mundo(v){mundo=v},acerta,get e(){return{inim,pontos,vidas,onda,tela,multi,combo,riscos}},opcoes,cria,set onda(v){onda=v},poder(){eGelo=eRaio=100;hud()},fora(){vidas=0;acabou()}};
}
