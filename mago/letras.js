/* Reconhece o que foi desenhado com o dedo.
   Cada letra tem um ou mais moldes: riscos numa grade de 0 a 10. "~" no começo do risco = curva. */
const MOLDES={
A:[['0,10 5,0 10,10','2,6.5 8,6.5'],['~0,10 .5,3 4,0 7.5,3 8,10','0,6 8,6']],
B:[['0,0 0,10','~0,0 5,.2 7,2.5 5,4.7 0,5','~0,5 6,5.2 8,7.5 6,9.8 0,10']],
C:[['~9,2 5,0 1,2.5 0,5 1,7.5 5,10 9,8'],['~6,0 2,1.5 0,5 2,8.5 6,10']],
D:[['0,0 0,10','~0,0 5,.8 8,5 5,9.2 0,10']],
E:[['7,0 0,0 0,10 7,10','0,5 6,5']],
F:[['7,0 0,0 0,10','0,5 6,5']],
G:[['~9,2 5,0 1,2.5 0,5 1,7.5 5,10 9,8','5,5.5 9,5.5 9,9.5'],['~9,1.5 5,0 1,2.5 0,5 1,7.5 5,10 8.5,8.5 9,5.5','9,5.5 5,5.5']],
H:[['0,0 0,10','8,0 8,10','0,5 8,5']],
I:[['0,0 0,10'],['0,0 6,0','3,0 3,10','0,10 6,10']],
J:[['~6,0 6,7 4,9.8 1,9.5 0,7.5'],['~5,0 5,7 3.5,9.8 1,9.5 0,7.5','2,0 8,0'],['5,0 5,10 0,10']],
K:[['0,0 0,10','7,0 0,5.5 7,10']],
L:[['0,0 0,10 6,10']],
M:[['0,10 1,0 5,6 9,0 10,10'],['0,10 0,0 5,5 10,0 10,10'],['0,10 0,0 5,9 10,0 10,10']],
N:[['0,10 0,0 8,10 8,0']],
O:[['~5,0 1,1.5 0,5 1,8.5 5,10 9,8.5 10,5 9,1.5 5,0']],
P:[['0,0 0,10','~0,0 5,.2 7,2.8 5,5.3 0,5.5']],
Q:[['~5,0 1,1.5 0,5 1,8.5 5,10 9,8.5 10,5 9,1.5 5,0','6,7 10,11']],
R:[['0,0 0,10','~0,0 5,.2 7,2.6 5,4.9 0,5.2','2,5.2 7,10']],
S:[['~8,1.5 4,0 .5,2.3 4,4.8 8,7.5 4,10 0,8.5'],['7,0 0,0 0,5 7,5 7,10 0,10']],
T:[['0,0 9,0','4.5,0 4.5,10']],
U:[['~0,0 0,6 1.5,9.3 4,10 6.5,9.3 8,6 8,0'],['0,0 0,10 8,10 8,0']],
V:[['0,0 4.5,10 9,0']],
W:[['0,0 3,10 6,2 9,10 12,0'],['0,0 1,10 5.5,5 10,10 11,0'],['~0,0 .5,8 3,10 5.5,7 6,2 6.5,7 9,10 11.5,8 12,0']],
X:[['0,0 8,10','8,0 0,10']],
Y:[['0,0 4.5,5 9,0','4.5,5 4.5,10'],['0,0 4.5,5.5','9,0 3,10'],['~0,0 1,4 4,5 7,4 8,0','8,0 8,6 6,10 1,10']],
Z:[['0,0 8,0 0,10 8,10'],['0,0 8,0 0,10 8,10','2,5 6,5']],
0:[['~4,0 1,1.5 0,5 1,8.5 4,10 7,8.5 8,5 7,1.5 4,0'],['~4,0 1,1.5 0,5 1,8.5 4,10 7,8.5 8,5 7,1.5 4,0','7,1.5 1,8.5']],
1:[['0,0 0,10'],['0,3 3,0 3,10'],['0,3 3,0 3,10','0,10 6,10']],
2:[['~0,2.5 3,0 7,1.5 6,5 0,10','0,10 8,10'],['~0,2 4,0 7,2 5,6 0,10 2,8.5 5,9.5 8,9.5']],
3:[['~0,1 4,0 7,2.3 4,4.7 2,4.8','~2,4.8 5,5 7.5,7.5 4,10 0,9'],['0,0 7,0 3,4.5','~3,4.5 7,5.5 7.3,8 4,10 0,9']],
4:[['5,0 0,7 8,7','6,3 6,10'],['0,0 0,5.5 7,5.5','6,0 6,10']],
5:[['7,0 1,0 .5,4.5','~.5,4.5 4,3.8 7.5,6.5 4.5,10 0,9']],
6:[['~6,0 2,2.5 0,6.5 2,9.7 5,9.7 7,7.2 5,5 2,5.2 .3,7'],['~3,0 .5,4 0,8 3,10 6,8 4,5.5 .5,6.5']],
7:[['0,0 7,0 2,10'],['0,0 7,0 2,10','1.5,5 7,5']],
8:[['~3.5,4.8 .8,2.5 3.5,0 6.2,2.5 3.5,4.8 0,7.5 3.5,10 7,7.5 3.5,4.8']],
9:[['~6.5,3 4,0 .5,2.5 3,5.3 6.5,3','6.5,3 6,10'],['~6.5,3 4,0 .5,2.5 3,5.3 6.5,3 6,8 2,10']],
/* rabiscos, para quem ainda não sabe ler */
'-':[['0,0 10,0']],'|':[['0,0 0,10']],
'v':[['0,0 5,8 10,0']],'^':[['0,8 5,0 10,8']],
'o':[['~5,0 1,1.5 0,5 1,8.5 5,10 9,8.5 10,5 9,1.5 5,0']],
't':[['5,0 0,9 10,9 5,0']],'q':[['0,0 0,10 10,10 10,0 0,0']],
'z':[['5.5,0 0,5.6 6,4.6 1,10.5'],['0,0 8,0 0,10 8,10'],['4,0 0,5 7,5 3,10']],
'+':[['5,0 5,10','0,5 10,5']],'x':[['0,0 10,10','10,0 0,10']],
'w':[['~0,4 1.5,.5 3.3,4 5,7.5 6.7,4 8.5,.5 10,4'],['~0,4 1.5,.5 3.3,4 5,7.5 6.7,4'],['~0,0 1.7,4 3.3,0 5,4 6.7,0 8.3,4 10,0']],
'h':[['~5,2.5 3.5,.2 1,.5 0,3 1.5,6 5,9.5','~5,2.5 6.5,.2 9,.5 10,3 8.5,6 5,9.5']],
's':[['1.9,9.5 5,0 8.1,9.5 0,3.6 10,3.6 1.9,9.5'],['5,0 6.2,3.6 10,3.6 6.9,5.9 8.1,9.5 5,7.3 1.9,9.5 3.1,5.9 0,3.6 3.8,3.6 5,0']],
'n':[['~0,7 .8,3 5,0 9.2,3 10,7']],
'@':[['~5,5 6.2,4.5 5.8,6.5 3.6,6 3.4,3.6 6,2.6 8,5 6.5,8.4 3,8.6 .6,5 2.5,.8 6,0 9.3,2']]};
/* depois de reconhecer a 1ª, espera um pouco se uma destas também está na tela (I pode virar T) */
const PODE={I:'BDEFHKLMNPRTUY14',L:'E',F:'E',P:'RB',C:'GOQ',G:'Q',O:'Q',V:'WMNXY',N:'M',J:'U',T:'IF',D:'B',Y:'X',1:'I4',7:'Z',3:'B8',0:'Q8',5:'S',
 '-':'+tqx','|':'+q','v':'wzxq','^':'tsw','n':'ow@','x':'s','o':'@','z':'s','w':'s'};
/* parecidas demais para ficar juntas na tela */
const GEMEAS=['OQ0','UV','I1','S5','Z2','B8','DO0','CG','|I1','VY','PD','MW','ON','vw','nw','n^','oq','ho','th','xs+','7Z1','AR','3B','69','zw'];
const NPT=44;
const curva=p=>{const o=[],n=p.length,g=i=>p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++){const[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];for(let k=0;k<8;k++){const t=k/8,q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}}o.push(p[n-1]);return o};
const lerRisco=s=>{const c=s[0]=='~',p=(c?s.slice(1):s).trim().split(/\s+/).map(q=>q.split(',').map(Number));return c?curva(p):p};
/* estica pouco: letra gorda ou magra dá no mesmo, mas um traço continua um traço */
const fator=a=>a<.25?a:a<.5?.25+(a-.25)*2:.75+(a-.5)*.5;
function nuvem(riscos){
 let a=1e9,b=1e9,c=-1e9,d=-1e9,L=0;
 for(const r of riscos)for(let i=0;i<r.length;i++){const p=r[i];a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}
 const w=c-a,h=d-b,m=Math.max(w,h);if(!(m>0))return null;
 const sx=w?fator(w/m)/w:0,sy=h?fator(h/m)/h:0,x0=(a+c)/2,y0=(b+d)/2;
 const R=riscos.map(r=>r.map(p=>[(p[0]-x0)*sx,(p[1]-y0)*sy]));
 for(const r of R)for(let i=1;i<r.length;i++)L+=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);
 if(!(L>0))return null;
 const passo=L/NPT,o=[];let falta=passo/2;
 for(const r of R)for(let i=1;i<r.length;i++){const p=r[i-1],q=r[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!l)continue;let t=falta;const an=2*Math.atan2(q[1]-p[1],q[0]-p[0]);
  while(t<=l){o.push([p[0]+(q[0]-p[0])*t/l,p[1]+(q[1]-p[1])*t/l,.13*Math.cos(an),.13*Math.sin(an)]);t+=passo}falta=t-l}
 return{p:o,L,a:w/(w+h)}}
/* tira o tremido do dedo antes de medir */
function limpa(r){if(r.length<3)return r;const o=[r[0]];let u=r[0];for(const p of r)if(Math.hypot(p[0]-u[0],p[1]-u[1])>=5){o.push(p);u=p}if(o.length<2)o.push(r[r.length-1]);
 return o.map((p,i)=>i&&i<o.length-1?[(o[i-1][0]+2*p[0]+o[i+1][0])/4,(o[i-1][1]+2*p[1]+o[i+1][1])/4]:p)}
const PRONTOS={};for(const k in MOLDES)PRONTOS[k]=MOLDES[k].map(m=>nuvem(m.map(lerRisco)));
function lado(A,B){let s=0;const v=[];for(const p of A){let m=9;for(const q of B){const x=p[0]-q[0],y=p[1]-q[1],z=p[2]-q[2],w=p[3]-q[3],d=x*x+y*y+z*z+w*w;if(d<m)m=d}m=Math.sqrt(m);s+=m;v.push(m)}
 v.sort((a,b)=>a-b);let t=0;const n=Math.max(1,v.length*.18|0);for(let i=v.length-n;i<v.length;i++)t+=v[i];return s/A.length*.6+t/n*.4}
const distancia=(A,B)=>(lado(A.p,B.p)+lado(B.p,A.p))/2+Math.abs(Math.log(A.L/B.L))*.1+Math.abs(A.a-B.a)*.12;
const nota=(N,k)=>(k=='@'?.03:0)+Math.min(...PRONTOS[k].map(m=>distancia(N,m)));
const LIMITE=.26,FIRME=.2;
/* riscos: [[[x,y],...],...]; opcoes: letras que estão na tela; devolve {k, d} ou null */
function reconhece(riscos,opcoes,todas){
 const base=riscos.map(limpa).filter(r=>r.length>1);let k=null,d=9,N=null;
 for(const g of[0,-.17,.17]){const M=nuvem(g?base.map(r=>r.map(p=>[p[0]*Math.cos(g)-p[1]*Math.sin(g),p[0]*Math.sin(g)+p[1]*Math.cos(g)])):base);if(!M)return null;
  for(const c of new Set(opcoes)){if(!PRONTOS[c])continue;const s=nota(M,c)+(g?.012:0);if(s<d){d=s;k=c;N=M}}}
 if(!k||d>LIMITE)return null;
 /* é claramente outra letra, que não está na tela? então não vale */
 if(todas){let f=9;for(const c of todas)f=Math.min(f,nota(N,c));if(d>(d<FIRME?f*1.6+.03:f*1.3+.015))return null}
 return{k,d}}
if(typeof module!='undefined')module.exports={reconhece,nuvem,nota,limpa,PRONTOS,MOLDES,lerRisco,PODE,GEMEAS};
