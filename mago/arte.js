/* Tudo o que aparece no jogo é desenhado aqui. */
const TAU=Math.PI*2,INK='#2a1548';
const mist=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),x=p(a),y=p(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join()+')'};
const claro=(c,t=.4)=>mist(c,'#ffffff',t),escuro=(c,t=.3)=>mist(c,'#1a0b38',t);
function forma(g,cor,lw=3,linha=INK){if(cor){g.fillStyle=cor;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=linha;g.lineJoin=g.lineCap='round';g.stroke()}}
function bola(g,x,y,rx,ry,cor,lw=3,rot=0){g.beginPath();g.ellipse(x,y,rx,ry??rx,rot,0,TAU);forma(g,cor,lw)}
function poli(g,p,cor,lw=3,fecha=true){g.beginPath();p.forEach((q,i)=>q.length==2?(i?g.lineTo(...q):g.moveTo(...q)):q.length==4?g.quadraticCurveTo(...q):g.bezierCurveTo(...q));if(fecha)g.closePath();forma(g,cor,lw)}
function olho(g,x,y,r,dx=0,dy=0,pisca=0){if(pisca){g.beginPath();g.arc(x,y-r*.2,r*.8,.2,Math.PI-.2);forma(g,null,2.5);return}bola(g,x,y,r,r,'#fff',2.2);bola(g,x+dx*r*.4,y+dy*r*.4,r*.52,r*.58,INK,0);bola(g,x+dx*r*.4-r*.18,y+dy*r*.4-r*.22,r*.18,r*.18,'#fff',0)}
function estrela(g,x,y,r,cor,lw=0,rot=0,n=5,k=.45){g.beginPath();for(let i=0;i<n*2;i++){const a=rot-Math.PI/2+i*Math.PI/n,q=i%2?r*k:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();forma(g,cor,lw)}
/* a letra do balão é o próprio molde: a criança vê exatamente o que desenhar */
const CAMIN={};
function glifo(k){if(CAMIN[k])return CAMIN[k];const R=MOLDES[k][0].map(lerRisco);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of R.flat()){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}
 const m=Math.max(c-a,d-b);return CAMIN[k]=R.map(r=>r.map(p=>[(p[0]-(a+c)/2)/m,(p[1]-(b+d)/2)/m]))}
function risca(g,k,x,y,t,cor,lw){g.beginPath();for(const r of glifo(k))r.forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0]*t,y+p[1]*t));g.strokeStyle=cor;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.stroke()}
const CORES=['#ff4f6d','#ff8a1f','#ffc21a','#36c46a','#1fb5e8','#5b6bff','#b04dff','#ff5fc0'];
function balao(g,b,r,opaco,t){ // b: {k,txt,cor}
 g.save();g.globalAlpha*=opaco?.45:1;const c=b.cor;
 poli(g,[[-r*.16,r*1.2],[0,r*.98],[r*.16,r*1.2]],escuro(c,.15),2.5);
 g.beginPath();g.moveTo(0,r*1.05);g.bezierCurveTo(-r*.75,r*.75,-r,r*.1,-r,-r*.1);g.bezierCurveTo(-r,-r*.75,-r*.5,-r*1.08,0,-r*1.08);g.bezierCurveTo(r*.5,-r*1.08,r,-r*.75,r,-r*.1);g.bezierCurveTo(r,r*.1,r*.75,r*.75,0,r*1.05);g.closePath();
 const q=g.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.25);q.addColorStop(0,claro(c,.5));q.addColorStop(.45,c);q.addColorStop(1,escuro(c,.35));forma(g,q,3);
 g.beginPath();g.ellipse(-r*.48,-r*.58,r*.2,r*.11,-.7,0,TAU);g.fillStyle='#ffffffcc';g.fill();
 if(b.txt){g.font=`800 ${r*(b.txt.length>3?.72:.85)}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle=INK;g.lineJoin='round';g.strokeText(b.txt,0,r*.08);g.fillStyle='#fff';g.fillText(b.txt,0,r*.08)}
 else{const z=/[-|]/.test(b.k)?1.05:1;risca(g,b.k,0,-r*.02,r*z,INK,r*.37);risca(g,b.k,0,-r*.02,r*z,'#fff',r*.19)}
 g.restore()}
/* ---------- monstrinhos pendurados (centro em 0,0, uns 50 de altura) ---------- */
const boca=(g,y,w,tipo)=>{g.beginPath();if(tipo=='o')g.ellipse(0,y,w*.4,w*.5,0,0,TAU);else{g.moveTo(-w,y);g.quadraticCurveTo(0,y+w*1.3,w,y);g.closePath()}forma(g,'#7a1238',2.2)};
const MONSTROS=[
 function gosma(g,t,e){const s=Math.sin(t*5)*2;poli(g,[[-24,20],[-30,-6-s,-14,-20-s],[0,-30-s,14,-20-s],[30,-6-s,24,20],[16,26,12,20],[4,28,-4,20],[-14,28,-24,20]],'#59d46b');g.fillStyle='#ffffff66';g.beginPath();g.ellipse(-12,-10,4,7,.5,0,TAU);g.fill();olho(g,-8,-3,6.5,0,1);olho(g,8,-3,6.5,0,1);boca(g,7,7,e?'o':0)},
 function porco(g,t,e){bola(g,0,6,22,19,'#ff9fb8');bola(g,-10,24,5,4,'#e97c9b',2.5);bola(g,10,24,5,4,'#e97c9b',2.5);poli(g,[[-20,-2],[-22,-24,0,-25],[22,-24,20,-2]],'#aeb9cf');poli(g,[[-3,-24],[0,-38],[3,-24]],'#ff4f6d',2.5);olho(g,-8,1,5,0,1);olho(g,8,1,5,0,1);bola(g,0,10,8,6,'#ff7d9e',2.5);bola(g,-3,10,1.6,2.2,INK,0);bola(g,3,10,1.6,2.2,INK,0);if(e)boca(g,18,4,'o')},
 function abobora(g,t,e){bola(g,-11,4,14,18,'#ff8a1f');bola(g,11,4,14,18,'#ff8a1f');bola(g,0,4,13,20,'#ffa23f');poli(g,[[-3,-14],[-5,-24],[3,-26],[4,-14]],'#3a9b4e',2.5);poli(g,[[-14,0],[-8,-8],[-3,0]],'#fff27a',2.2);poli(g,[[3,0],[8,-8],[14,0]],'#fff27a',2.2);poli(g,[[-13,8],[-7,12],[-4,8],[0,13],[4,8],[7,12],[13,8],[6,20,0,19],[-6,20,-13,8]],'#fff27a',2.2)},
 function fantasma(g,t,e){const s=Math.sin(t*4)*3;poli(g,[[-20,22+s],[-24,-24,0,-26],[24,-24,20,22-s],[13,14,8,22+s],[3,14,0,22-s],[-5,14,-9,22+s],[-14,14,-20,22+s]],'#f4f0ff');bola(g,-7,-6,3.6,5.4,INK,0);bola(g,7,-6,3.6,5.4,INK,0);bola(g,-13,2,4,2.5,'#ffb3d1',0);bola(g,13,2,4,2.5,'#ffb3d1',0);boca(g,4,6,'o')},
 function olhudo(g,t,e){for(const s of[-1,1])poli(g,[[s*12,-16],[s*20,-22,s*22,-34],[s*24,-18,s*18,-10]],'#ffe08a',2.5);bola(g,0,2,23,23,'#a45bff');bola(g,-9,25,6,4,'#7d37d6',2.5);bola(g,9,25,6,4,'#7d37d6',2.5);olho(g,0,-4,11,Math.sin(t*2),.5);boca(g,12,8)},
 function morcego(g,t,e){const s=Math.sin(t*12)*9;for(const q of[-1,1])poli(g,[[q*10,0],[q*24,-22-s,q*42,-6-s],[q*36,-2-s,q*33,7],[q*28,0,q*23,10],[q*18,2,q*10,10]],'#6b4fd0');bola(g,0,4,16,17,'#4d3a9e');poli(g,[[-13,-6],[-12,-24],[-3,-12]],'#4d3a9e',2.5);poli(g,[[13,-6],[12,-24],[3,-12]],'#4d3a9e',2.5);olho(g,-6,0,5.5,0,1);olho(g,6,0,5.5,0,1);poli(g,[[-5,9],[-3,15],[-1,9],[1,9],[3,15],[5,9]],'#fff',2)},
 function robozinho(g,t,e){g.beginPath();g.roundRect(-20,-14,40,34,8);forma(g,'#43c7d9');g.beginPath();g.roundRect(-14,-8,28,15,5);forma(g,'#123',2.5);bola(g,-6,-1,3,3+Math.sin(t*6),'#7dff9a',0);bola(g,6,-1,3,3+Math.sin(t*6),'#7dff9a',0);poli(g,[[0,-14],[0,-24]],null,3,false);bola(g,0,-26,4,4,'#ff4f6d',2.5);g.beginPath();g.moveTo(-9,13);g.lineTo(9,13);forma(g,null,3);bola(g,-10,23,5,4,'#2a8fa3',2.5);bola(g,10,23,5,4,'#2a8fa3',2.5)}];
function dragao(g,t,dor){const a=Math.sin(t*3.2)*12;
 for(const s of[-1,1])poli(g,[[s*26,-8],[s*60,-60-a,s*104,-34-a],[s*92,-20-a,s*90,0-a*.4],[s*76,-12,s*70,10],[s*56,-4,s*48,18],[s*36,8,s*26,16]],'#ff8a1f',4);
 poli(g,[[20,40],[60,60,74,34],[86,30,90,18],[74,20,66,24],[54,40,26,22]],'#d92f5a',4);
 bola(g,0,14,38,44,dor?'#fff':'#ff4f6d',4);bola(g,0,24,24,30,'#ffd98a',3);for(let i=0;i<4;i++){g.beginPath();g.arc(0,2+i*13,19,.35,Math.PI-.35);forma(g,null,2,'#d99b4a')}
 for(const s of[-1,1]){bola(g,s*18,56,13,8,'#d92f5a',4);poli(g,[[s*20,-58],[s*30,-86,s*44,-84],[s*40,-66,s*32,-48]],'#ffe9b8',3.5)}
 bola(g,0,-36,38,30,dor?'#fff':'#ff4f6d',4);bola(g,0,-22,25,16,'#ff7d8f',3.5);bola(g,-8,-28,3,4,INK,0);bola(g,8,-28,3,4,INK,0);
 olho(g,-15,-48,10,0,.7);olho(g,15,-48,10,0,.7);poli(g,[[-27,-62],[-6,-54]],null,5,false);poli(g,[[27,-62],[6,-54]],null,5,false);
 poli(g,[[-17,-16],[0,-4,17,-16]],null,3.5,false);poli(g,[[-12,-13],[-9,-5],[-6,-11]],'#fff',2);poli(g,[[12,-13],[9,-5],[6,-11]],'#fff',2);
 poli(g,[[-14,-66],[-9,-80],[-3,-67],[3,-82],[8,-67],[14,-76],[16,-62]],'#ffc21a',3)}
/* ---------- os magos: 6 personagens ---------- */
const MAGOS=[{n:'Barbudo',cor:'#5b46e8',pele:'#ffd2a8',tipo:'barba'},{n:'Bruxinha',cor:'#e8388f',pele:'#ffcfa6',tipo:'trancas',cab:'#7a3b1c'},{n:'Aprendiz',cor:'#13a86b',pele:'#c98a5b',tipo:'menino',cab:'#2a1a1a'},{n:'Gato mago',cor:'#ff7a1f',pele:'#5a5f7d',tipo:'gato'},{n:'Sapo mago',cor:'#7a2fd0',pele:'#6fd052',tipo:'sapo'},{n:'Fada loira',cor:'#12a5d8',pele:'#ffdcbc',tipo:'fada',cab:'#ffd54a'}];
/* pes em 0,0; ~110 de altura. ang = direção da varinha */
function mago(g,i,t,o={}){const m=MAGOS[i]||MAGOS[0],c=m.cor,q=Math.sin(t*2.4)*1.5,ang=o.ang??-1.1,p=m.pele;g.save();if(o.tonto)g.rotate(Math.sin(t*20)*.08);if(o.pula)g.translate(0,-Math.abs(Math.sin(t*7))*16);
 bola(g,0,2,34,7,'#0003',0);
 if(m.tipo=='gato'){poli(g,[[18,-10],[44,-8,42,-34],[52,-40,50,-26],[50,4,18,0]],p,3)}
 if(m.tipo=='fada')for(const s of[-1,1]){bola(g,s*30,-46+q,19,12+Math.sin(t*9)*3,'#d8f6ffcc',2.5,s*-.5);bola(g,s*26,-28+q,12,8,'#d8f6ffcc',2.5,s*.5)}
 if(m.tipo=='trancas'||m.tipo=='fada'){for(const s of[-1,1])poli(g,[[s*14,-62],[s*32,-48,s*27,-20+q],[s*20,-16,s*16,-24]],m.cab,3)}
 poli(g,[[-26,0],[-24,-34,-13,-46+q],[13,-46+q],[24,-34,26,0],[0,8,-26,0]],c,3.5);
 poli(g,[[-26,0],[0,8,26,0],[25,-8],[0,0,-25,-8]],'#ffd23c',2.5);estrela(g,-9,-20,5,'#ffe98a');estrela(g,8,-28,4,'#ffe98a');
 // braço de trás
 poli(g,[[-13,-42+q],[-32,-34,-30,-20],[-24,-14],[-14,-24,-8,-30+q]],escuro(c,.12),3);bola(g,-28,-16,5.5,5.5,p,2.5);
 // cabeça
 const y=-60+q;if(m.tipo=='sapo'){bola(g,0,y,22,17,p);for(const s of[-1,1]){bola(g,s*11,y-13,8.5,8.5,p);olho(g,s*11,y-13,6,Math.cos(ang),Math.sin(ang),o.pisca)}g.beginPath();g.moveTo(-14,y+4);g.quadraticCurveTo(0,y+13,14,y+4);forma(g,null,3)}
 else{if(m.tipo=='gato')for(const s of[-1,1])poli(g,[[s*8,y-12],[s*21,y-27],[s*20,y-4]],p,3);
  bola(g,0,y,19,18,p);const ex=Math.cos(ang),ey=Math.sin(ang);olho(g,-7,y-2,5,ex,ey,o.pisca);olho(g,7,y-2,5,ex,ey,o.pisca);
  if(m.tipo=='barba'){poli(g,[[-19,y+2],[-22,y+30,0,y+40],[22,y+30,19,y+2],[10,y+7,0,y+7],[-10,y+7,-19,y+2]],'#f3f0ff',3);bola(g,-5,y+8,7,4,'#fff',2.5,.25);bola(g,5,y+8,7,4,'#fff',2.5,-.25);bola(g,0,y+4,4.5,4,'#ffb58a',2)}
  else if(m.tipo=='gato'){poli(g,[[-3,y+4],[3,y+4],[0,y+7]],'#ff8fb0',2);for(const s of[-1,1])for(const d of[0,5]){g.beginPath();g.moveTo(s*10,y+6+d*.6);g.lineTo(s*25,y+3+d);forma(g,null,1.8,'#fff')}g.beginPath();g.moveTo(-6,y+10);g.quadraticCurveTo(-2,y+13,0,y+8);g.quadraticCurveTo(2,y+13,6,y+10);forma(g,null,2.3)}
  else{bola(g,-12,y+6,3.5,2.3,'#ff8f8f99',0);bola(g,12,y+6,3.5,2.3,'#ff8f8f99',0);if(o.feliz)boca(g,y+7,5);else{g.beginPath();g.arc(0,y+5,5,.3,Math.PI-.3);forma(g,null,2.4)}
   poli(g,[[-19,y-2],[-20,y-16,0,y-18],[20,y-16,19,y-2],[12,y-9,4,y-9],[-6,y-6,-19,y-2]],m.cab,2.8)}}
 // chapéu
 const h=m.tipo=='sapo'?y-17:y-9;poli(g,[[-17,h],[-10,h-22,-4,h-36],[2,h-46,14+Math.sin(t*2)*2,h-43],[7,h-36,9,h-28],[14,h-12,17,h]],c,3.5);bola(g,14+Math.sin(t*2)*2,h-43,4.5,4.5,'#ffd23c',2.5);poli(g,[[-16,h-3],[0,h+3,16,h-3],[14,h-11],[0,h-5,-14,h-11]],'#ffd23c',2.2);bola(g,0,h+1,27,6,c,3.5);estrela(g,-1,h-18,5.5,'#ffe98a');
 // braço da varinha
 g.save();g.translate(13,-38+q);g.rotate(ang);poli(g,[[-4,-8],[14,-9],[25,-10],[25,9],[14,7],[-4,8]],c,3);poli(g,[[24,-1.5],[46,-1.5],[46,1.5],[24,1.5]],'#8a5a2b',2.5);bola(g,28,0,5.5,5.5,p,2.5);
 const b=o.brilho||0;if(b){g.globalAlpha=.5*b;bola(g,48,0,16+8*b,16+8*b,'#fff6b0',0);g.globalAlpha=1}estrela(g,48,0,8+4*b,'#ffe14a',2.5,t*2);g.restore();
 if(o.tonto)for(let k=0;k<3;k++)estrela(g,Math.cos(t*5+k*2.1)*26,y-22+Math.sin(t*5+k*2.1)*7,6,'#ffe14a',2);
 g.restore()}
/* ---------- cenários (pintados uma vez e guardados) ---------- */
const MUNDOS=[{n:'Castelo encantado',ceu:['#3b1d8f','#a83fc0','#ff9f7d'],chao:'#3f8f5a',pal:1},{n:'Praia mágica',ceu:['#1a8fe0','#6fd3f5','#fff1c4'],chao:'#f4d58a'},{n:'Floresta dos cogumelos',ceu:['#0c4a55','#1f9a86','#c8f09a'],chao:'#2f8a4a',pal:1},{n:'Reino do gelo',ceu:['#132a7a','#3f86dc','#c9f2ff'],chao:'#eef8ff',pal:1},{n:'Vulcão bravo',ceu:['#2a0a2e','#a01f3a','#ffb03a'],chao:'#5a2f3f',pal:1}];
function cenario(i,W,H,u,dpr){const c=document.createElement('canvas');c.width=W*dpr;c.height=H*dpr;const g=c.getContext('2d');g.scale(dpr,dpr);const m=MUNDOS[i],G=H-54*u;let sd=i*97+7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const q=g.createLinearGradient(0,0,0,H);m.ceu.forEach((k,j)=>q.addColorStop(j/2*.95,k));g.fillStyle=q;g.fillRect(0,0,W,H);
 if(m.pal)for(let k=0;k<70;k++){g.globalAlpha=.3+R()*.7;estrela(g,R()*W,R()*H*.55,(1+R()*2.6)*u,'#fff',0,0,4,.3)}g.globalAlpha=1;
 const nuvem=(x,y,s,a)=>{g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();for(const[p,r,v]of[[-30,14,0],[-12,21,-7],[10,18,-4],[30,13,1]]){g.moveTo(x+p*s,y);g.arc(x+p*s,y+v*s,r*s,0,TAU)}g.fill();g.globalAlpha=1};
 const morro=(y,a,n,cor)=>{g.beginPath();g.moveTo(0,H);const f=R()*9;for(let x=0;x<=W+8;x+=8)g.lineTo(x,y+Math.sin(x/W*n+f)*a+Math.sin(x/W*n*2.3+f*2)*a*.4);g.lineTo(W,H);g.closePath();g.fillStyle=cor;g.fill()};
 if(i==0){const x=W*.76,y=H*.2;g.fillStyle='#ffe9b822';for(const r of[95,72])bola(g,x,y,r*u,r*u,'#ffe9b822',0);bola(g,x,y,48*u,48*u,'#fff0c9',0);bola(g,x-14*u,y-9*u,9*u,9*u,'#f2d7a0',0);bola(g,x+15*u,y+13*u,6*u,6*u,'#f2d7a0',0);
  morro(H*.66,26*u,7,'#7a3aa8');const X=W*.28,Y=H*.74,s=1.35*u,K='#4a2288';const torre=(a,w,h)=>{g.fillStyle=K;g.fillRect(X+(a-w/2)*s,Y-h*s,w*s,(h+80)*s);for(let k=0;k<4;k++)g.fillRect(X+(a-w/2-3+k*(w+6)/3.4)*s,Y-(h+7)*s,(w+6)/6*s,9*s);poli(g,[[X+(a-w/2-5)*s,Y-(h+5)*s],[X+a*s,Y-(h+w*1.5)*s],[X+(a+w/2+5)*s,Y-(h+5)*s]],'#e8388f',0);g.fillStyle='#ffe27a';for(let k=0;k<(h-54)/26-.6;k++){g.beginPath();g.roundRect(X+(a-3)*s,Y-(h-14-k*26)*s,6*s,11*s,3*s);g.fill()}};
  torre(-46,24,86);torre(48,26,100);torre(-18,24,120);torre(20,30,150);g.fillStyle=K;g.fillRect(X-46*s,Y-54*s,96*s,130*s);g.fillStyle='#ffcf5a';g.beginPath();g.arc(X,Y-10*s,12*s,Math.PI,0);g.lineTo(X+12*s,Y+16*s);g.lineTo(X-12*s,Y+16*s);g.fill();morro(H*.8,18*u,5,'#5a3fa0');morro(H*.86,14*u,8,'#3f5f98')}
 if(i==1){for(const r of[100,74])bola(g,W*.22,H*.17,r*u,r*u,'#fff6b833',0);bola(g,W*.22,H*.17,46*u,46*u,'#fff3a0',0);nuvem(W*.75,H*.15,1.1*u,.9);nuvem(W*.5,H*.3,.8*u,.7);nuvem(W*.1,H*.36,.7*u,.7);
  g.fillStyle='#17a7c9';g.fillRect(0,H*.62,W,H);g.fillStyle='#38c9d9';g.fillRect(0,H*.7,W,H);g.fillStyle='#8ff0e8';g.fillRect(0,H*.79,W,H);for(let k=0;k<26;k++){g.fillStyle='#ffffff77';const y=H*(.63+R()*.17);g.beginPath();g.roundRect(R()*W,y,(20+R()*40)*u,2.5*u,2*u);g.fill()}
  poli(g,[[W*.62,H*.63],[W*.7,H*.54],[W*.78,H*.58],[W*.86,H*.51],[W*.98,H*.63]],'#3fae7a',0);g.beginPath();g.moveTo(W*.36,H*.655);g.lineTo(W*.52,H*.655);g.lineTo(W*.49,H*.675);g.lineTo(W*.39,H*.675);g.closePath();forma(g,'#ff5a4a',2);poli(g,[[W*.44,H*.65],[W*.44,H*.57],[W*.51,H*.645]],'#fff',2);
  morro(H*.85,8*u,4,'#ffe9ad');const palm=(x,s)=>{poli(g,[[x-6*s,G],[x+10*s*Math.sign(W/2-x),G-90*s,x+26*s*Math.sign(W/2-x),G-150*s],[x+34*s*Math.sign(W/2-x),G-148*s],[x+22*s*Math.sign(W/2-x),G-80*s,x+9*s,G]],'#b5743a',2.5);const cx=x+30*s*Math.sign(W/2-x),cy=G-150*s;for(let k=0;k<7;k++){const a=-Math.PI+k*Math.PI/6*1.0;poli(g,[[cx,cy],[cx+Math.cos(a)*40*s,cy+Math.sin(a)*46*s-10*s,cx+Math.cos(a)*74*s,cy+Math.sin(a)*34*s+26*s],[cx+Math.cos(a)*36*s,cy+Math.sin(a)*22*s+4*s,cx,cy]],k%2?'#1f9a5a':'#2fbf6b',2)}bola(g,cx-5*s,cy+6*s,6*s,6*s,'#7a4a20',2);bola(g,cx+7*s,cy+7*s,6*s,6*s,'#7a4a20',2)};palm(W*.06,1.25*u);palm(W*.95,1*u)}
 if(i==2){for(let k=0;k<5;k++){const x=W*(.05+k*.23),w=(16+R()*14)*u;g.fillStyle='#0f5a5a';g.fillRect(x,0,w,H);}morro(H*.7,22*u,6,'#147a68');for(let k=0;k<7;k++){const x=R()*W,s=(.6+R()*1)*u,y=H*(.74+R()*.1);poli(g,[[x-9*s,y+60*s],[x-6*s,y],[x+6*s,y],[x+9*s,y+60*s]],'#ffeccc',2.5);poli(g,[[x-36*s,y+4*s],[x-34*s,y-38*s,x,y-40*s],[x+34*s,y-38*s,x+36*s,y+4*s],[x,y+14*s,x-36*s,y+4*s]],['#ff4f6d','#ff8a1f','#b04dff'][k%3],2.5);for(const[a,b]of[[-16,-12],[4,-24],[18,-8]])bola(g,x+a*s,y+b*s,5*s,4*s,'#fff',0)}morro(H*.88,10*u,7,'#1f7f50')}
 if(i==3){for(let k=0;k<3;k++){g.globalAlpha=.28;g.beginPath();const y=H*(.13+k*.07);g.moveTo(0,y);for(let x=0;x<=W;x+=10)g.lineTo(x,y+Math.sin(x/W*6+k)*26*u);for(let x=W;x>=0;x-=10)g.lineTo(x,y+60*u+Math.sin(x/W*6+k+.5)*26*u);g.fillStyle=['#6dffb8','#7de0ff','#d08bff'][k];g.fill()}g.globalAlpha=1;
  const mt=(x,y,w,h,cor)=>{poli(g,[[x-w,y],[x,y-h],[x+w,y]],cor,0);poli(g,[[x-w*.33,y-h*.67],[x,y-h],[x+w*.33,y-h*.67],[x+w*.16,y-h*.58],[x,y-h*.7],[x-w*.14,y-h*.56]],'#fff',0)};mt(W*.2,H*.8,150*u,210*u,'#4a78c8');mt(W*.8,H*.8,170*u,250*u,'#5b8ad8');mt(W*.52,H*.82,130*u,150*u,'#6f9fe6');morro(H*.82,14*u,6,'#c8e6fb');for(let k=0;k<6;k++){const x=(k%2?W*(.78+R()*.25):W*(-.02+R()*.24)),y=H*(.86+R()*.04),s=(.7+R()*.6)*u;for(let j=0;j<3;j++)poli(g,[[x-(24-j*5)*s,y-j*20*s],[x,y-(38+j*20)*s],[x+(24-j*5)*s,y-j*20*s]],'#2f7f86',2.5);poli(g,[[x-9*s,y-64*s],[x,y-78*s],[x+9*s,y-64*s]],'#fff',0)}}
 if(i==4){poli(g,[[W*.02,H*.86],[W*.36,H*.42],[W*.6,H*.42],[W*1.02,H*.86]],'#5a1f3a',0);poli(g,[[W*.36,H*.42],[W*.6,H*.42],[W*.57,H*.55],[W*.53,H*.49],[W*.49,H*.68],[W*.44,H*.5],[W*.4,H*.56]],'#ff7a1f',0);poli(g,[[W*.38,H*.42],[W*.58,H*.42],[W*.54,H*.47],[W*.49,H*.58],[W*.45,H*.46]],'#ffd23c',0);for(let k=0;k<9;k++)nuvem(W*(.36+R()*.28),H*(.36-k*.035),(.7+k*.13)*u,.13);morro(H*.82,16*u,7,'#3f1530');g.fillStyle='#ff8a1f';g.fillRect(0,H*.885,W,H*.02)}
 // chão
 g.beginPath();g.moveTo(0,H);g.lineTo(0,G+4*u);g.quadraticCurveTo(W/2,G-14*u,W,G+4*u);g.lineTo(W,H);g.closePath();const z=g.createLinearGradient(0,G,0,H);z.addColorStop(0,m.chao);z.addColorStop(1,escuro(m.chao,.35));forma(g,z,3.5);
 for(let k=0;k<26;k++){const x=R()*W,y=G+(12+R()*40)*u;if(i==1||i==3)bola(g,x,y,(2+R()*4)*u,1.6*u,i==1?'#d9b56a':'#c6def0',0);else if(i==4)bola(g,x,y,(3+R()*6)*u,2.5*u,'#7a4252',0);else poli(g,[[x-4*u,y],[x-3*u,y-9*u],[x,y-3*u],[x+2*u,y-11*u],[x+4*u,y]],escuro(m.chao,.12),0)}
 return c}
function coracao(g,x,y,s,cor,lw=3){g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.8,y-s*1.1,x,y-s*.35);g.bezierCurveTo(x+s*.8,y-s*1.1,x+s*1.5,y-s*.1,x,y+s*.9);g.closePath();forma(g,cor,lw)}
function presente(g,t){g.save();g.rotate(Math.sin(t*3)*.12);g.beginPath();g.roundRect(-17,-10,34,28,4);forma(g,'#ffd23c');g.fillStyle='#ff4f6d';g.fillRect(-4,-9,8,26);g.beginPath();g.roundRect(-20,-15,40,11,3);forma(g,'#ff4f6d');bola(g,-7,-20,7,5,'#ff7d9e',2.5,.4);bola(g,7,-20,7,5,'#ff7d9e',2.5,-.4);g.restore()}
