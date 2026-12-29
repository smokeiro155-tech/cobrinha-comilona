/* Sala ao vivo: cada celular publica o seu próprio estado e lê o dos outros. Sem sala, o jogo funciona sozinho. */
(function(){
let sala=null,eu={},ultimo='',quando=0,avisa=()=>{};
const num=(v,a,b,d=0)=>typeof v=='number'&&isFinite(v)?Math.max(a,Math.min(b,v)):d;
window.Rede={num,get ok(){return!!sala},
 liga(f){avisa=f;window.claude?.use?.('room').then(r=>{if(!r)return;sala=r;r.onPeers(()=>avisa(),()=>{sala=null;avisa()});avisa()}).catch(()=>{})},
 outros(){return sala?sala.peers().filter(p=>!p.sameTab&&p.kind=='viewer'&&p.presence&&p.presence.in):[]},
 eu(){return sala?.peers().find(p=>p.sameTab)?.peer||''},
 publica(p,agora){if(!sala)return;Object.assign(eu,p);const s=JSON.stringify(eu),t=performance.now();if(!agora&&(s==ultimo||t-quando<45))return;ultimo=s;quando=t;sala.presence({...eu}).catch(()=>{})}};
})();
