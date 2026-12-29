/* Desenho dos robôs, peças e arenas. Robô: chão em y=0, olhando para a direita, uns 130 x 110. */
const TAU=Math.PI*2,INK='#17202e',ACO='#b9c6d6',ACO2='#7c8ba1';
const mist=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const claro=(c,t=.4)=>mist(c,'#ffffff',t),escuro=(c,t=.3)=>mist(c,'#0c1220',t);
function forma(g,cor,lw=3.5,linha=INK){if(cor){g.fillStyle=cor;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=linha;g.lineJoin=g.lineCap='round';g.stroke()}}
function bola(g,x,y,rx,ry,cor,lw=3.5,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry??rx),rot,0,TAU);forma(g,cor,lw)}
function poli(g,p,cor,lw=3.5,fecha=true){g.beginPath();p.forEach((q,i)=>q.length==2?(i?g.lineTo(...q):g.moveTo(...q)):q.length==4?g.quadraticCurveTo(...q):g.bezierCurveTo(...q));if(fecha)g.closePath();forma(g,cor,lw)}
function caixa(g,x,y,w,h,r,cor,lw=3.5){g.beginPath();g.roundRect(x,y,w,h,r);forma(g,cor,lw)}
function linha(g,x,y,X,Y,lw,cor=INK){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);forma(g,null,lw,cor)}
function estrela(g,x,y,r,cor,lw=0,rot=0,n=5,k=.45){g.beginPath();for(let i=0;i<n*2;i++){const a=rot-Math.PI/2+i*Math.PI/n,q=i%2?r*k:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();forma(g,cor,lw)}
const CORES=['#ff3b3b','#ff8a1c','#ffd21f','#2fc45a','#17b6c9','#2f7dff','#8a4bff','#ff4fa8','#f4f6fa','#39465c'];
const deg=(g,c,y0,y1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,claro(c,.35));q.addColorStop(.45,c);q.addColorStop(1,escuro(c,.32));return q};
/* ---------- rodas ---------- */
function pneu(g,x,r,a,cor){bola(g,x,-r,r,r,'#2b3444',3.5);g.save();g.translate(x,-r);g.rotate(a);for(let i=0;i<8;i++){g.rotate(TAU/8);linha(g,r-1,0,r-5,0,4,'#5a677d')}bola(g,0,0,r*.56,r*.56,ACO,3);for(let i=0;i<5;i++){g.rotate(TAU/5);bola(g,r*.32,0,2.3,2.3,INK,0)}bola(g,0,0,r*.2,r*.2,cor,2.2);g.restore()}
function rodas(g,w,a,t,cor){
 if(w==0){pneu(g,-38,19,a,cor);pneu(g,36,19,a,cor)}
 else if(w==1){caixa(g,-62,-33,122,33,16.5,'#2b3444');g.save();g.beginPath();g.roundRect(-62,-33,122,33,16.5);g.clip();const s=((a*17)%14+14)%14;for(let x=-76;x<80;x+=14){linha(g,x+s,-33,x+s,-28,5,'#6b7890');linha(g,x-s+14,-5,x-s+14,0,5,'#6b7890')}g.restore();for(const x of[-44,-15,14,43]){bola(g,x,-16.5,9.5,9.5,ACO,3);bola(g,x,-16.5,3,3,cor,0)}}
 else if(w==2){pneu(g,-42,27,a*.7,cor);pneu(g,42,24,a*.8,cor)}
 else if(w==3){for(const x of[-40,36]){const f=14+Math.sin(t*40+x)*5;poli(g,[[x-11,-16],[x,-16+f*2,x+11,-16]],'#5be3ff',0);poli(g,[[x-6,-16],[x,-16+f*1.2,x+6,-16]],'#fff',0);poli(g,[[x-17,-34],[x+17,-34],[x+12,-14],[x-12,-14]],ACO2);caixa(g,x-19,-37,38,8,4,cor,3)}}
 else for(const[x,s,f]of[[-46,-1,0],[-16,-1,2],[18,1,1],[46,1,3]]){const q=Math.sin(a*1.6+f*1.6)*9,l=Math.max(0,Math.cos(a*1.6+f*1.6))*8;linha(g,x*.7,-34,x+s*12+q*.4,-44,11);linha(g,x*.7,-34,x+s*12+q*.4,-44,5,ACO);linha(g,x+s*12+q*.4,-44,x+s*16+q,-3-l,10);linha(g,x+s*12+q*.4,-44,x+s*16+q,-3-l,4.5,ACO);bola(g,x+s*12+q*.4,-44,5,5,cor,2.5)}}
const alturaRoda=[0,-4,-8,-6,-10];
/* ---------- olhos: jeito de cada robô ---------- */
const OLHOS=['Bravo','Feliz','Ciclope','Óculos','Radar','Dormindo'];
function rosto(g,i,x,y,s,t,cor){g.save();g.translate(x,y);g.scale(s,s);const p=(t%3.1)>2.98;
 const o=(a,b,r,q=0)=>{bola(g,a,b,r,p?1.5:r,'#fff',3);if(!p){bola(g,a+r*.3,b+q,r*.5,r*.55,INK,0);bola(g,a+r*.12,b-r*.22+q,r*.18,r*.18,'#fff',0)}};
 if(i==0){o(-8,0,8.5,1);o(11,0,8.5,1);poli(g,[[-19,-13],[2,-5],[2,-10],[-17,-19]],INK,1);poli(g,[[22,-13],[2,-5],[2,-10],[20,-19]],INK,1)}
 else if(i==1){o(-8,-1,9.5);o(12,-1,9.5)}
 else if(i==2){bola(g,2,-1,15,14,'#fff',3.2);if(!p){bola(g,6,-1,8,8.5,'#ff3b3b',2.5);bola(g,7,-1,3.6,4.4,INK,0);bola(g,3.5,-5,2.4,2.4,'#fff',0)}}
 else if(i==3){poli(g,[[-20,-10],[25,-10],[23,5],[14,9,6,5],[3,-1],[0,5],[-8,9,-18,5]],'#1b2436',3);poli(g,[[-15,-6],[-6,-6],[-12,3],[-15,2]],'#6fd6ff',0);poli(g,[[8,-6],[17,-6],[11,3],[8,2]],'#6fd6ff',0)}
 else if(i==4){caixa(g,-18,-10,42,17,8,'#101828',3);const q=Math.sin(t*4)*13;bola(g,3+q,-1.5,5.5,5.5,'#ff2f4d',0);g.globalAlpha=.4;bola(g,3+q-Math.cos(t*4)*7,-1.5,4.5,4.5,'#ff2f4d',0);g.globalAlpha=1}
 else for(const a of[-8,12]){bola(g,a,0,9,9,'#fff',3);g.beginPath();g.arc(a,0,9,Math.PI*.98,TAU*1.01);g.closePath();forma(g,cor,3);bola(g,a+2,4,3.4,3,INK,0)}
 g.restore()}
/* ---------- carros: devolvem onde vão os olhos e a arma de cima ---------- */
const CORPOS=[
 {o:[24,-62,1],c:[-16,-92],f(g,c){poli(g,[[-60,-26],[-66,-60,-34,-72],[-24,-92,4,-91],[34,-90,42,-66],[66,-58,64,-26]],deg(g,c,-92,-24));poli(g,[[-28,-70],[-20,-84,-4,-84],[-4,-68]],'#8fe4ff',3);g.beginPath();g.moveTo(-10,-62);g.lineTo(-12,-28);forma(g,null,2.5,escuro(c,.4));bola(g,56,-40,6,7,'#fff3a0',3);caixa(g,-66,-32,132,10,5,ACO,3);for(const[x,y]of[[-44,-52],[-30,-42],[-48,-38]])bola(g,x,y,5,5,escuro(c,.45),0)}},
 {o:[28,-54,.95],c:[-14,-86],f(g,c){poli(g,[[-66,-26],[-64,-58],[-48,-68],[52,-68],[68,-46],[64,-26]],deg(g,c,-88,-24));caixa(g,-42,-88,58,24,9,claro(c,.12));for(const x of[-56,-36,-16])bola(g,x,-34,2.6,2.6,INK,0);poli(g,[[-60,-44],[-30,-44],[-24,-52],[-60,-52]],escuro(c,.35),2.5);caixa(g,-70,-32,140,9,3,ACO2,3)}},
 {o:[30,-46,.8],c:[-20,-74],f(g,c){poli(g,[[-66,-24],[-68,-50],[-44,-58],[-22,-76,6,-70],[34,-58],[74,-36],[72,-24]],deg(g,c,-76,-22));poli(g,[[-20,-59],[-12,-69,4,-65],[14,-58]],'#8fe4ff',3);poli(g,[[-60,-50],[-76,-76],[-50,-72],[-38,-56]],escuro(c,.2));poli(g,[[-46,-42],[-8,-42],[-16,-34],[8,-34],[-38,-24],[-24,-34],[-52,-34]],'#ffe94a',2.5)}},
 {o:[22,-60,.9],c:[-22,-84],f(g,c){poli(g,[[-20,-76],[-34,-100],[-2,-92],[6,-78]],escuro(c,.15));poli(g,[[-62,-44],[-90,-68],[-82,-42],[-90,-24],[-60,-30]],escuro(c,.15));poli(g,[[-66,-30],[-60,-78,0,-82],[46,-80,74,-50],[58,-38],[66,-24],[-50,-22]],deg(g,c,-84,-22));poli(g,[[-54,-30],[0,-20,60,-34],[64,-24],[-48,-22]],'#fff',2.5);poli(g,[[72,-50],[66,-43],[62,-48],[56,-41],[52,-46],[46,-39],[43,-44]],'#fff',2.5);for(const x of[-28,-20,-12]){g.beginPath();g.arc(x,-46,9,-.9,.9);forma(g,null,2.8,escuro(c,.45))}}},
 {o:[24,-74,1],c:[-20,-104],f(g,c){linha(g,-40,-24,-24,-48,9);linha(g,38,-24,22,-48,9);linha(g,-40,-24,-24,-48,4,'#ffd21f');linha(g,38,-24,22,-48,4,'#ffd21f');poli(g,[[-64,-44],[-62,-74],[-36,-78],[-28,-104],[14,-104],[36,-84],[66,-78],[66,-44]],deg(g,c,-104,-42));poli(g,[[-26,-80],[-20,-96],[2,-96],[2,-80]],'#8fe4ff',3);caixa(g,48,-70,14,20,3,ACO,3);for(const y of[-65,-60,-55])linha(g,51,y,59,y,2);poli(g,[[-60,-56],[-40,-66],[-34,-54],[-14,-66],[-8,-54],[8,-62],[-4,-46],[-60,-46]],'#ff9a1c',2.5);for(const x of[-54,-46])poli(g,[[x,-78],[x-3,-100],[x+5,-100],[x+5,-78]],ACO,2.5)}},
 {o:[34,-78,.85],c:[-26,-76],f(g,c,t){const a=Math.sin(t*5)*6;poli(g,[[-52,-40],[-84,-44,-88,-70+a],[-98,-74+a],[-86,-86+a],[-76,-72+a],[-70,-56,-44,-58]],escuro(c,.12));poli(g,[[-20,-66],[-44,-108-a,-74,-100-a],[-64,-84,-56,-74],[-44,-78,-34,-62]],'#ff9a1c');poli(g,[[-62,-26],[-64,-66,-14,-68],[4,-72,8,-88],[20,-104,46,-98],[74,-90,78,-68],[58,-60,44,-62],[60,-44,62,-26]],deg(g,c,-104,-24));poli(g,[[-46,-26],[0,-46,54,-26]],'#ffe7a8',3);poli(g,[[14,-98],[4,-120],[28,-104]],'#fff3d0',3);bola(g,70,-76,2.4,3,INK,0);poli(g,[[72,-66],[69,-58],[65,-64],[61,-56],[57,-62]],'#fff',2);for(const x of[-46,-32,-18])poli(g,[[x-6,-64],[x,-78],[x+7,-66]],'#ffd21f',2.5)}}];
/* ---------- arma da frente; a = animação de 1 a 0 ---------- */
function armaF(g,i,a,t,on){g.save();g.translate(58,-36);
 if(i==0){linha(g,-6,0,24,2,12);linha(g,-6,0,24,2,6,ACO2);g.save();g.translate(32,4);g.rotate(t*(on?34:5));estrela(g,0,0,25,'#e3ebf5',3,0,12,.76);bola(g,0,0,9,9,'#ff3b3b',3);bola(g,0,0,3,3,INK,0);g.restore()}
 else if(i==1){const e=a>0?Math.sin(Math.min(1,a*1.4)*Math.PI)*72:0,n=6;g.beginPath();g.moveTo(0,0);for(let k=1;k<=n;k++)g.lineTo((14+e)*k/n,k%2?-7:7);forma(g,null,6);g.beginPath();g.moveTo(0,0);for(let k=1;k<=n;k++)g.lineTo((14+e)*k/n,k%2?-7:7);forma(g,null,2.5,'#fff');g.translate(18+e,0);caixa(g,-6,-11,11,22,3,'#fff',3);poli(g,[[4,-13],[14,-24,30,-17],[42,-10,38,6],[32,18,14,15],[4,13]],'#ff3b3b');bola(g,14,-13,8,6,'#ff5d5d',3,-.4);bola(g,28,-8,4,3,'#ffb0b0',0)}
 else if(i==2){caixa(g,-6,-13,18,26,5,ACO2);const s=t*(on||a>0?30:4);g.save();g.beginPath();g.moveTo(12,-16);g.lineTo(58,0);g.lineTo(12,16);g.closePath();forma(g,'#ffc21f');g.clip();for(let k=-1;k<5;k++){const x=12+((k*13+s*4)%65+65)%65-6;linha(g,x,-18,x+12,18,4,'#a86a00')}g.restore();g.beginPath();g.moveTo(12,-16);g.lineTo(58,0);g.lineTo(12,16);g.closePath();forma(g,null)}
 else if(i==3){g.translate(-4,24);g.rotate(a>0?-Math.sin(Math.min(1,a*1.5)*Math.PI)*1.1:0);poli(g,[[-4,-9],[30,-5],[56,7],[56,12],[-4,9]],'#ffc21f');for(const x of[6,20,34])poli(g,[[x,-7],[x+7,-6],[x+2,9],[x-5,9]],INK,0);poli(g,[[-4,-9],[30,-5],[56,7],[56,12],[-4,9]],null)}
 else if(i==4){caixa(g,-6,-10,24,20,5,'#ff7a1c');poli(g,[[16,-7],[36,-11],[36,11],[16,7]],ACO);bola(g,4,14,9,7,'#ff3b3b',3);if(on)for(const[c,l,h]of[['#ff5a1c',138,24],['#ffb31c',104,17],['#fff3a0',66,9]]){const w=()=>(Math.random()-.5)*h*.7;poli(g,[[38,-7],[80,-h+w(),38+l*.8,-h*.8+w()],[38+l+w(),0],[80,h+w(),38,7]],c,0)}}
 else{const o=a>0?.12+Math.abs(Math.cos(a*10))*.4:.36+Math.sin(t*3)*.05;bola(g,2,0,11,11,ACO2);for(const s of[-1,1]){g.save();g.rotate(s*o);poli(g,[[2,0],[6,s*22,42,s*18],[54,s*12,54,s*2],[47,s*8],[42,0],[36,s*8],[31,0],[25,s*8],[20,0]],ACO);g.restore()}bola(g,3,0,5,5,'#ff3b3b',2.5)}
 g.restore()}
function armaC(g,i,a,t){const k=a>0?a/.3:0;g.save();
 if(i==0){caixa(g,-15,-12,30,15,5,ACO2);g.rotate(-.42);g.translate(-k*13,0);caixa(g,-8,-27,48,22,8,'#4a5870');caixa(g,36,-30,11,28,4,'#2b3444');if(k>.5)estrela(g,60,-16,22,'#ffd21f',0,t*9,7)}
 else if(i==1){caixa(g,-13,-9,26,12,4,ACO2);caixa(g,-18,-31,42,24,7,'#eef3fa');caixa(g,22,-25,20,12,3,'#ff2f4d');for(const x of[-8,0,8])linha(g,x,-25,x,-14,3,'#17b6c9');if(k>0)bola(g,46,-19,13*k,13*k,'#ffd0d8',0)}
 else if(i==2){caixa(g,-11,-9,22,12,4,ACO2);g.rotate(-.32);caixa(g,-22,-36,46,29,5,'#3f7d3a');for(const[x,y]of[[24,-29],[24,-15]]){bola(g,x,y,6,6,INK,0);if(k<=0)poli(g,[[x-1,y-5],[x+12,y],[x-1,y+5]],'#ff3b3b',2.5)}caixa(g,-16,-26,14,9,2,'#ffd21f',0)}
 else if(i==3){const q=k>0?1.9*Math.sin(Math.min(1,k*1.25)*Math.PI*.5+.2):0;bola(g,8,-3,10,10,ACO2);g.translate(8,-4);g.rotate(-.55+q);linha(g,0,0,0,-48,12);linha(g,0,0,0,-48,6,'#c98a4b');caixa(g,-27,-71,54,29,6,ACO);caixa(g,-30,-73,13,33,4,'#ff8a1c');caixa(g,17,-73,13,33,4,'#ff8a1c')}
 else if(i==4){caixa(g,-12,-9,24,12,4,ACO2);bola(g,-3,-25,18,17,'#a8f0b044');g.save();g.beginPath();g.arc(-3,-25,17,0,Math.PI);forma(g,'#55dd4a',0);g.restore();bola(g,-9,-20,2.5,2.5,'#d8ffb0',0);bola(g,2,-15,2,2,'#d8ffb0',0);bola(g,-3,-25,18,17,null);caixa(g,13,-32,22,14,5,'#8a4bff')}
 else{linha(g,0,0,0,-30,12);linha(g,0,0,0,-30,5,ACO);for(const y of[-8,-16,-24])bola(g,0,y,13+y*.12,4,'#ffb31c',2.8);bola(g,0,-40,12,12,'#8fe4ff');const n=k>0?6:2;for(let j=0;j<n;j++){const q=t*7+j*2.3,x=Math.cos(q),y=Math.sin(q);g.beginPath();g.moveTo(x*8,-40+y*8);g.lineTo(x*16+y*5,-40+y*16);g.lineTo(x*24,-40+y*24);forma(g,null,2.6,'#fff59a')}}
 g.restore()}
/* cfg = [carro, rodas, frente, cima, poder, cor, olhos]; o = estado para animar */
function robo(g,cfg,t,o={}){const[c,r,f,m,,cor,ol]=cfg,C=CORES[cor]||CORES[0],B=CORPOS[c]||CORPOS[0],h=alturaRoda[r]||0,ba=o.y>4?0:Math.sin(t*9)*(o.anda?2:.9);
 if(r==3)g.translate(0,-5+Math.sin(t*5)*2.5);rodas(g,r,o.roda||0,t,C);g.save();g.translate(0,h+ba);if(o.tilt)g.rotate(o.tilt);g.save();g.translate(...B.c);armaC(g,m,o.a2||0,t);g.restore();B.f(g,C,t);rosto(g,ol,B.o[0],B.o[1],B.o[2],t,C);g.restore();
 g.save();g.translate(c==2||c==5?2:0,h*.4+ba);armaF(g,f,o.a1||0,t,o.on);g.restore()}
/* ---------- ícones de poder (20x20 em torno de 0,0) ---------- */
function icPoder(g,i,t=0){if(i==0){poli(g,[[0,-30],[14,-22,26,-22],[28,14,0,30],[-28,14,-26,-22],[-14,-22,0,-30]],'#2f9bff');poli(g,[[0,-19],[9,-14,16,-14],[17,9,0,19]],'#a8dcff',0)}
 else if(i==1){for(const y of[-14,0,14])linha(g,-30,y,-14,y,5,'#ffd21f');poli(g,[[-8,-22],[28,0],[-8,22],[2,0]],'#ff8a1c')}
 else if(i==2){g.save();g.rotate(-.75);caixa(g,-6,-8,12,36,5,'#8fd14f');poli(g,[[-7,-8],[-16,-14,-13,-28],[-5,-18],[5,-18],[13,-28],[16,-14,7,-8]],ACO);g.restore();caixa(g,10,4,18,7,2,'#ff3b3b',0);caixa(g,15.5,-1.5,7,18,2,'#ff3b3b',0)}
 else if(i==3){g.beginPath();g.arc(0,0,20,Math.PI,0);g.lineTo(20,22);g.lineTo(8,22);g.lineTo(8,0);g.arc(0,0,8,0,Math.PI,true);g.lineTo(-8,22);g.lineTo(-20,22);g.closePath();forma(g,'#ff3b3b');for(const x of[-20,8])caixa(g,x,12,12,11,1,'#fff',3)}
 else if(i==4){poli(g,[[-4,-6],[12,-32],[14,-16],[30,-26],[16,4]],'#ffb31c',3);bola(g,-5,8,18,17,'#8a5a44');bola(g,-11,3,4.5,4,'#5f3a2c',0);bola(g,2,14,4,3.5,'#5f3a2c',0)}
 else{caixa(g,-13,-6,26,34,6,'#2fc45a');poli(g,[[-26,-2],[0,-32],[26,-2],[11,-2],[11,10],[-11,10],[-11,-2]],'#2fc45a');bola(g,-5,18,2.5,2.5,'#fff',0);bola(g,5,18,2.5,2.5,'#fff',0)}}
/* ---------- arenas ---------- */
const ARENAS=[{n:'Oficina',ceu:['#23607d','#4fb0c0'],chao:['#e9a23b','#b86f1f']},{n:'Deserto',ceu:['#ff9a4d','#ffe0a0'],chao:['#e0843f','#a34d25']},{n:'Lua',ceu:['#0b1030','#33407e'],chao:['#c9cfe0','#7d86a5']},{n:'Cidade à noite',ceu:['#2a0f55','#d23f8a'],chao:['#3a4668','#1c2338']}];
/* fundo com profundidade: cx = câmera, z = zoom, gy = linha do chão na tela */
function arena(g,i,W,H,gy,cx,z,L,t){const A=ARENAS[i]||ARENAS[0],q=g.createLinearGradient(0,0,0,gy);q.addColorStop(0,A.ceu[0]);q.addColorStop(1,A.ceu[1]);g.fillStyle=q;g.fillRect(0,0,W,gy+2);
 const P=(x,f)=>W/2+(x-cx*f)*z;g.save();g.beginPath();g.rect(0,0,W,gy);g.clip();
 if(i==0){for(let k=-2;k<9;k++){const x=P(k*230,.4),s=z;caixa(g,x,gy-400*s,180*s,130*s,8*s,'#9fe3ea',0);linha(g,x+90*s,gy-400*s,x+90*s,gy-270*s,5*s,'#23607d');linha(g,x,gy-335*s,x+180*s,gy-335*s,5*s,'#23607d')}
  for(let k=-2;k<12;k++){const x=P(k*170,.65),s=z;caixa(g,x,gy-205*s,120*s,205*s,4*s,'#1d4a66',0);for(let j=0;j<3;j++){g.fillStyle='#143850';g.fillRect(x+6*s,gy-(195-j*64)*s,108*s,54*s);g.fillStyle=CORES[(k+j+12)%8];g.fillRect(x+14*s,gy-(168-j*64)*s,30*s,27*s);g.fillStyle=ACO2;g.beginPath();g.arc(x+80*s,gy-(154-j*64)*s,13*s,0,TAU);g.fill()}}}
 if(i==1){bola(g,W*.72,gy-330*z,60*z,60*z,'#fff4c9',0);for(let k=-2;k<8;k++){const x=P(k*330,.3),s=z;poli(g,[[x-130*s,gy],[x-100*s,gy-(190+k%3*50)*s],[x+90*s,gy-(190+k%3*50)*s],[x+130*s,gy]],'#d9713f',0);g.fillStyle='#f0935a';g.fillRect(x-98*s,gy-(170+k%3*50)*s,186*s,16*s)}for(let k=-1;k<9;k++){const x=P(k*240+60,.7),s=z*(.8+k%3*.2);const K='#3f9a55';caixa(g,x-13*s,gy-130*s,26*s,150*s,13*s,K,3);caixa(g,x-48*s,gy-92*s,40*s,17*s,8*s,K,3);caixa(g,x-48*s,gy-118*s,17*s,42*s,8*s,K,3);caixa(g,x+8*s,gy-70*s,38*s,17*s,8*s,K,3);caixa(g,x+30*s,gy-100*s,17*s,46*s,8*s,K,3)}}
 if(i==2){for(let k=0;k<60;k++){g.globalAlpha=.4+.6*Math.abs(Math.sin(t+k));bola(g,(k*137.5)%W,(k*71.3)%gy,1+k%3*.7,1+k%3*.7,'#fff',0)}g.globalAlpha=1;const x=W*.7,y=gy-320*z;bola(g,x,y,74*z,74*z,'#3a9bff',0);g.save();g.beginPath();g.arc(x,y,74*z,0,TAU);g.clip();bola(g,x-24*z,y-20*z,34*z,24*z,'#4fce6a',0,.5);bola(g,x+34*z,y+28*z,28*z,36*z,'#4fce6a',0,.3);bola(g,x+10*z,y-52*z,40*z,9*z,'#fff',0);g.restore();for(let k=-1;k<9;k++){const X=P(k*260,.5);poli(g,[[X-170*z,gy],[X-30*z,gy-(70+k%3*30)*z,X+40*z,gy-(60+k%2*40)*z],[X+110*z,gy-50*z,X+170*z,gy]],'#5a659a',0)}}
 if(i==3){for(let k=-3;k<18;k++){const h=(170+(k*83%5+5)%5*48)*z,x=P(k*105,.4),w=96*z;g.fillStyle='#3d1a6b';g.fillRect(x,gy-h,w,h);g.fillStyle='#ffd21f';for(let j=0;j<h/(30*z)-1;j++)for(let m=0;m<4;m++)if((k*7+j*3+m*5+40)%4)g.fillRect(x+(10+m*21)*z,gy-h+(12+j*30)*z,11*z,14*z)}for(let k=-1;k<7;k++){const x=P(k*300+90,.75);linha(g,x,gy,x,gy-190*z,8*z,'#1c0b3a');caixa(g,x-62*z,gy-250*z,124*z,62*z,8*z,['#17b6c9','#ff4fa8','#2fc45a'][(k+3)%3],4*z);g.font=`800 ${30*z}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(['ROBÔ','LUTA','TURBO'][(k+3)%3],x,gy-218*z)}}
 // plateia
 for(let k=-3;k<34;k++){const x=P(k*52,.88),y=gy-6*z-Math.abs(Math.sin(t*3+k*1.7))*7*z,s=z;bola(g,x,y,21*s,25*s,escuro(CORES[(k+20)%8],.45),0);for(const e of[-6,6])bola(g,x+e*s,y-9*s,4*s,4*s,'#fff',0)}
 g.restore();
 const c=g.createLinearGradient(0,gy,0,H);c.addColorStop(0,A.chao[0]);c.addColorStop(1,A.chao[1]);g.fillStyle=c;g.fillRect(0,gy,W,H-gy);
 g.fillStyle='#ffffff2e';for(let k=0;k<=L/100;k++){const x=P(k*100,1);poli(g,[[x-3*z,gy+18*z],[x+3*z,gy+18*z],[x+(x-W/2)*.5+7*z,gy+150*z],[x+(x-W/2)*.5-7*z,gy+150*z]],'#ffffff2e',0)}
 g.fillStyle='#ffd21f';g.fillRect(0,gy,W,15*z);g.fillStyle=INK;const s0=P(0,1)%(44*z);for(let x=s0-44*z;x<W+44*z;x+=44*z)poli(g,[[x,gy+15*z],[x+13*z,gy],[x+33*z,gy],[x+20*z,gy+15*z]],INK,0);linha(g,-9,gy,W+9,gy,3.5);linha(g,-9,gy+15*z,W+9,gy+15*z,3.5);
 for(const s of[0,1]){const x=P(s*L,1),d=s?1:-1;g.fillStyle='#39465c';g.fillRect(s?x:x-900*z,gy-170*z,900*z,170*z);g.lineWidth=4;g.strokeStyle=INK;g.strokeRect(s?x:x-900*z,gy-170*z,900*z,170*z);for(let k=0;k<4;k++)poli(g,[[x,gy-(10+k*40)*z],[x-d*24*z,gy-(28+k*40)*z],[x,gy-(46+k*40)*z]],'#e3ebf5',3)}}
