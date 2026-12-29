/* Motor da luta: só contas, nada de desenho. Roda no celular que criou a partida (e nos testes). */
(function(R){
const lim=(v,a,b)=>v<a?a:v>b?b:v;
/* vida, massa, velocidade; preso = peça que se ganha na escada */
const CARRO=[{n:'Besouro',vida:113,massa:1,vel:1},{n:'Tanque',vida:108,massa:1.5,vel:.8},{n:'Relâmpago',vida:109,massa:.85,vel:1.28},{n:'Tubarão',vida:111,massa:1,vel:1.1},{n:'Monstrão',vida:108,massa:1.25,vel:.92},{n:'Dragão',vida:108,massa:1.15,vel:1.05,preso:10}];
const RODA=[{n:'Pneus',vel:1,forca:1,pulo:1},{n:'Esteira',vel:.86,forca:1.45,pulo:.85},{n:'Rodonas',vel:1.08,forca:1.05,pulo:1.12},{n:'Turbinas',vel:1.25,forca:.75,pulo:1.15},{n:'Patas',vel:1.05,forca:1.1,pulo:1.4,preso:2}];
const FRENTE=[{n:'Serra',d:'Corta sem parar de perto',cd:.17,dano:2.35,alc:62},{n:'Soco',d:'Luva de mola que empurra longe',cd:1.15,dano:15,alc:150},{n:'Broca',d:'Avança furando',cd:1.6,dano:26,alc:200},{n:'Pá',d:'Joga o rival para o alto',cd:1.5,dano:19,alc:80},{n:'Chamas',d:'Fogo de média distância',cd:.15,dano:4,alc:200},{n:'Mordida',d:'Agarra e prende o rival',cd:1.7,dano:28,alc:85,preso:4}];
const CIMA=[{n:'Canhão',d:'Bola pesada que cai em arco',cd:1.6,dano:17},{n:'Laser',d:'Tiro reto e muito rápido',cd:1.25,dano:14.5},{n:'Foguetes',d:'Três de cada vez',cd:2.4,dano:8},{n:'Martelo',d:'Pancada enorme de perto',cd:1.7,dano:17,alc:135},{n:'Gosma',d:'Deixa o rival lento',cd:1.5,dano:14},{n:'Tesla',d:'Choque que paralisa',cd:2.2,dano:17,alc:360,preso:6}];
const PODER=[{n:'Escudo',d:'Quase nada machuca',cd:12},{n:'Turbo',d:'Atropela com tudo',cd:8},{n:'Conserto',d:'Recupera vida',cd:12},{n:'Ímã',d:'Puxa e trava os rivais',cd:7.5},{n:'Meteoros',d:'Chuva de pedras',cd:11},{n:'Gigante',d:'Cresce e bate mais forte',cd:13,preso:8}];
const PECAS=[CARRO,RODA,FRENTE,CIMA,PODER],VIDA=5.5,GRAV=1700,FIMT=90;
const E=1,D=2,A1=4,A2=8,PO=16,PU=32;
function robo(o,i,n,L){const[c,r]=o.cfg,C=CARRO[c]||CARRO[0],W=RODA[r]||RODA[0],hp=C.vida*VIDA;
 return{i,nome:o.nome,cfg:o.cfg,time:o.time,dono:o.dono||0,nivel:o.nivel,forte:o.forte||1,dir:o.time?-1:1,x:0,y:0,vx:0,vy:0,hp:hp*(o.vida||1),max:hp*(o.vida||1),massa:C.massa,vel:330*C.vel*W.vel,forca:W.forca,pulo:W.pulo,cd1:0,cd2:0,cdp:3,a1:0,a2:0,calor:0,pres:0,lento:0,esc:0,turbo:0,cura:0,gig:0,ima:0,dor:0,k:0,morto:0,esp:0,pens:0,quer:0,bateu:0}}
function nova(lista,arena=0){const n=lista.length,L=n>4?1400:1000,S={t:-3.2,L,arena,bots:[],pj:[],ev:[],n:0,fim:0,venc:-1,tf:0,ch:[]},c=[0,0];
 S.bots=lista.map((o,i)=>robo(o,i,n,L));for(const b of S.bots){const j=c[b.time]++;b.x=b.time?L-150-j*125:150+j*125}return S}
const ev=(S,k,x,y,v=0)=>{S.ev.push([++S.n,k,Math.round(x),Math.round(y),Math.round(v)]);if(S.ev.length>16)S.ev.shift()};
const vivo=b=>!b.morto,meia=b=>70*(b.gig>0?1.35:1),riv=(S,b)=>S.bots.filter(o=>o.time!=b.time&&!o.morto);
const perto=(S,b)=>{let m=null,d=1e9;for(const o of riv(S,b)){const q=Math.abs(o.x-b.x);if(q<d){d=q;m=o}}return m};
function fere(S,b,o,dano,emp=0,sobe=0,k='hit'){if(o.morto||S.fim)return;if(b)dano*=b.forte*(b.gig>0?1.45:1);if(o.esc>0){dano*=.15;emp*=.3;sobe=0;k='esc'}
 o.hp-=dano;o.dor=.14;const m=o.massa*(o.gig>0?2:1);if(emp)o.vx+=(b?b.dir:0)*emp/m;if(sobe&&o.y<60){o.vy=Math.max(o.vy,sobe/Math.sqrt(m));o.y+=1}
 ev(S,k,o.x-(b?b.dir*40:0),45+o.y,dano*10);if(o.hp<=0){o.hp=0;o.morto=1;ev(S,'boom',o.x,40+o.y,o.i)}}
/* rivais na frente, dentro do alcance */
const frente=(S,b,alc,alt=90)=>riv(S,b).filter(o=>{const d=(o.x-b.x)*b.dir-meia(b)-meia(o);return d<alc&&d>-150&&Math.abs(o.y-b.y)<alt+(b.gig>0?40:0)});
const tiro=(S,b,k,x,y,vx,vy,dano)=>S.pj.push({id:++S.n,k,x,y,vx,vy,dano,b:b.i,t:b.time,l:3});
function arma1(S,b){const w=b.cfg[2],A=FRENTE[w]||FRENTE[0];if(b.cd1>0)return;
 if(w==4){b.calor+=.05;b.cd1=A.cd;b.a1=.2;for(const o of frente(S,b,A.alc))fere(S,b,o,A.dano,18,0,'fogo');return}
 b.cd1=A.cd;b.a1=w?.32:.2;
 if(w==0){for(const o of frente(S,b,A.alc-20))fere(S,b,o,A.dano,-14,0,'faisca')}
 else if(w==1){ev(S,'mola',b.x+b.dir*80,45+b.y);for(const o of frente(S,b,A.alc-30))fere(S,b,o,A.dano,620,190,'pou')}
 else if(w==2){b.vx+=b.dir*520;b.bateu=.34;ev(S,'mola',b.x,40)}
 else if(w==3){ev(S,'mola',b.x+b.dir*80,30);for(const o of frente(S,b,A.alc-30))fere(S,b,o,A.dano,260,640,'pou')}
 else{ev(S,'mola',b.x+b.dir*80,40);for(const o of frente(S,b,A.alc-30)){fere(S,b,o,A.dano,-260,0,'nhac');if(o.esc<=0)o.pres=Math.max(o.pres,.45)}}}
function arma2(S,b){const w=b.cfg[3],A=CIMA[w]||CIMA[0];if(b.cd2>0)return;b.cd2=A.cd;b.a2=.3;const x=b.x+b.dir*40,y=100+b.y,o=perto(S,b),d=o?Math.abs(o.x-b.x):400;
 if(w==0){const t=.62;tiro(S,b,0,x,y,b.dir*lim(d/t,250,1000),(1100*t/2)-60/t,A.dano);ev(S,'canhao',x+b.dir*20,y)}
 else if(w==1){ev(S,'laser',x+b.dir*20,y-12);tiro(S,b,1,x+b.dir*30,y-32,b.dir*1500,0,A.dano)}
 else if(w==2){for(let i=0;i<3;i++)tiro(S,b,2,x-i*b.dir*22,y+i*12,b.dir*(380+i*70),220+i*90,A.dano);ev(S,'foguete',x,y)}
 else if(w==3){ev(S,'mola',b.x+b.dir*60,90);for(const o of frente(S,b,A.alc-45,120)){fere(S,b,o,A.dano,120,0,'pou');o.pres=Math.max(o.pres,.18)}}
 else if(w==4){const t=.55;tiro(S,b,4,x,y,b.dir*lim(d/t,250,1000),(1100*t/2)-60/t,A.dano);ev(S,'ploc',x,y)}
 else{const al=frente(S,b,A.alc-60,200);ev(S,'tesla',b.x+b.dir*20,110+b.y,al[0]?al[0].x:b.x+b.dir*260);for(const o of al.slice(0,2)){fere(S,b,o,A.dano,0,0,'choque');if(o.esc<=0)o.pres=Math.max(o.pres,.4)}}}
function poder(S,b){if(b.cdp>0)return;const w=b.cfg[4];b.cdp=(PODER[w]||PODER[0]).cd;ev(S,'pod',b.x,60+b.y,w);
 if(w==0)b.esc=2.6;else if(w==1){b.turbo=.75;b.bateu=.75}else if(w==2)b.cura=2.4;else if(w==3){b.ima=.9}else if(w==4){const al=riv(S,b);for(let i=0;i<7;i++){const o=al[i%al.length];S.ch.push({t:.25+i*.2,x:(o?o.x+o.vx*.3:S.L/2)+((i*37)%5-2)*42,b:b.i})}}else b.gig=5}
/* cabeça dos robôs do computador; nivel de 0 a 1 */
function pensa(S,b,dt){b.pens-=dt;if(b.pens>0)return b.quer;const N=b.nivel;b.pens=.42-.3*N+Math.random()*.12;const o=perto(S,b);if(!o)return b.quer=0;
 const d=(o.x-b.x)*b.dir-meia(b)-meia(o),w=b.cfg[2],alc=(FRENTE[w]||FRENTE[0]).alc-32,parede=b.time?S.L-b.x:b.x;let k=0;
 const quer=w==4?110:w==0?-6:w==2?90:alc*.6;
 if(b.cd1>.5&&w!=0&&w!=4&&d<alc&&Math.random()<N*.55&&parede>170)k|=b.dir>0?E:D;else if(d>quer)k|=b.dir>0?D:E;else if(d<quer-70&&parede>200)k|=b.dir>0?E:D;
 if(b.hp<b.max*.3&&Math.random()<.25*N&&parede>260&&b.cfg[3]!=3)k^=E|D;
 const quieto=Math.random()<.45-.45*N;if(!quieto){if(d<alc+(w==2?40:0))k|=A1;const c=CIMA[b.cfg[3]];if(c&&(!c.alc||d<c.alc-45))k|=A2;
  const p=b.cfg[4];if(b.cdp<=0&&(p==0?d<150&&b.hp<b.max*.85:p==1?d<330&&d>20:p==2?b.hp<b.max*.65:p==3?d>60&&d<520:p==5?d<160:true)&&Math.random()<.3+.7*N)k|=PO}
 if(S.pj.some(p=>p.t!=b.time&&Math.abs(p.x-b.x)<230&&p.y<120)&&Math.random()<N*.55)k|=PU;else if(Math.random()<.02)k|=PU;
 return b.quer=k}
function passo(S,dt){S.t+=dt;if(S.fim){S.tf+=dt;if(S.tf>.6)dt*=1;else dt*=.35}if(S.t<0)return;const g=S.arena==2?GRAV*.55:GRAV;
 for(const b of S.bots){if(b.morto)continue;for(const q of['cd1','cd2','cdp','a1','a2','pres','lento','esc','turbo','gig','ima','dor','bateu','esp'])b[q]=Math.max(0,b[q]-dt);
  let k=S.fim?0:b.nivel!=null?pensa(S,b,dt):b.k;b.kk=k;if(b.cura>0){b.cura-=dt;b.hp=Math.min(b.max,b.hp+b.max*.045*dt)}
  if(b.pres>0)k=0;const chao=b.y<=0,v=b.vel*(b.lento>0?.45:1)*(b.gig>0?.9:1);let q=(k&D?1:0)-(k&E?1:0);let alvo=q*v*(q*b.dir<0?.8:1);if(b.turbo>0)alvo=b.dir*980;
  b.vx+=(alvo-b.vx)*(1-Math.exp(-(chao?b.turbo>0?14:7:2.2)*dt));
  if(k&PU&&chao&&b.vy<=0){b.vy=560*b.pulo;b.y=1;ev(S,'pulo',b.x,0)}
  if(k&A1)arma1(S,b);if(k&A2)arma2(S,b);if(k&PO)poder(S,b);if(b.calor>1){b.cd1=1.2;b.calor=0}else if(!(k&A1))b.calor=Math.max(0,b.calor-dt*.8);
  if(b.ima>0){for(const o of riv(S,b)){const d=Math.abs(o.x-b.x);if(o.esc>0)continue;if(b.ima<.15&&d<270){o.pres=Math.max(o.pres,.8);fere(S,b,o,24,0,0,'choque');b.pg=1}else if(d>120){o.vx-=Math.sign(o.x-b.x)*2300*dt/o.massa;o.pres=Math.max(o.pres,.1)}}if(b.pg)b.pg=b.ima=0}
  if(b.bateu>0){for(const o of frente(S,b,14)){const t=b.turbo>0;fere(S,b,o,t?30:FRENTE[2].dano,t?760:240,t?330:60,'pou');b.bateu=0;if(t)b.turbo=0;break}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>0)b.vy-=g*dt;else{if(b.vy<-420)ev(S,'cai',b.x,0);b.y=0;if(b.vy<0)b.vy=0}
  const m=meia(b)+8;if(b.x<m||b.x>S.L-m){b.x=lim(b.x,m,S.L-m);b.vx*=-.2;if(b.esp<=0&&S.t>4&&!S.fim){b.esp=.8;fere(S,null,b,7,0,0,'faisca');b.vx+=b.x<S.L/2?260:-260}}}
 /* trombada: quem tem mais força e peso empurra */
 const V=S.bots.filter(vivo);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i].x<=V[j].x?V[i]:V[j],b=a==V[i]?V[j]:V[i];if(a.time==b.time){const d=95-(b.x-a.x);if(d>0){a.x-=d*1.6*dt;b.x+=d*1.6*dt}continue}
  const A=a.time?b:a,B=a.time?a:b,d=meia(A)+meia(B)-(B.x-A.x);if(d>0&&Math.abs(A.y-B.y)<70){const f=q=>q.massa*q.forca*(q.gig>0?2:1),r=f(A)/(f(A)+f(B));A.x-=d*(1-r);B.x+=d*r;const v=(A.vx*f(A)+B.vx*f(B))/(f(A)+f(B));A.vx+=(v-A.vx)*.5;B.vx+=(v-B.vx)*.5}}
 for(const c of S.ch){c.t-=dt;if(c.t<=0)S.pj.push({id:++S.n,k:3,x:c.x,y:760,vx:0,vy:-520,dano:13,b:c.b,t:S.bots[c.b].time,l:3})}S.ch=S.ch.filter(c=>c.t>0);
 for(const p of S.pj){p.l-=dt;const b=S.bots[p.b];if(p.k==0||p.k==4)p.vy-=1100*dt;if(p.k==2){const o=perto(S,b);p.vx+=b.dir*650*dt;if(o)p.vy+=((o.y+45-p.y)*7-p.vy)*(1-Math.exp(-3.2*dt))}p.x+=p.vx*dt;p.y+=p.vy*dt;
  for(const o of S.bots)if(o.time!=p.t&&!o.morto&&Math.abs(o.x-p.x)<meia(o)+10&&p.y>o.y-10&&p.y<o.y+(o.gig>0?140:104)){fere(S,b,o,p.dano,p.k==1?60:p.k==0?230:90,p.k==0?160:0,['pou','raio','bum','bum','gosma'][p.k]);if(p.k==4&&o.esc<=0)o.lento=2.2;p.l=0;break}
  if(p.l>0&&p.y<0){p.l=0;ev(S,p.k==4?'gosma':'bum',p.x,0)}if(p.x<-60||p.x>S.L+60)p.l=0}
 S.pj=S.pj.filter(p=>p.l>0);
 if(!S.fim){const a=[0,1].map(t=>S.bots.filter(b=>b.time==t&&!b.morto));if(!a[0].length||!a[1].length||S.t>FIMT){S.fim=1;const v=t=>S.bots.filter(b=>b.time==t).reduce((s,b)=>s+b.hp/b.max,0)/S.bots.filter(b=>b.time==t).length;S.venc=v(0)>=v(1)?0:1}}}
const r=Math.round,CAMPOS=['cd1','cd2','cdp','a1','a2','pres','lento','esc','turbo','cura','gig','ima','dor'];
/* resumo pequeno que viaja para os outros celulares */
const empacota=S=>({t:r(S.t*100)/100,f:S.fim,v:S.venc,tf:r(S.tf*10)/10,b:S.bots.map(b=>[r(b.x),r(b.y),r(b.vx),r(b.vy),r(b.hp),b.morto,...CAMPOS.map(c=>r(b[c]*20))]),p:S.pj.slice(0,24).map(p=>[p.id,p.k,r(p.x),r(p.y),r(p.vx),r(p.vy)]),e:S.ev.slice(-14)});
R.Sim={CARRO,RODA,FRENTE,CIMA,PODER,PECAS,CAMPOS,E,D,A1,A2,PO,PU,FIMT,nova,passo,empacota,meia,lim};
if(typeof module!='undefined')module.exports=R.Sim;
})(typeof window!='undefined'?window:globalThis);
