'use strict';
/* Nakemi — utilidades comuns dos jogos */
(function(G){
const N={};
N.$=id=>document.getElementById(id);
N.R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
N.pick=a=>a[N.R(0,a.length-1)];
N.shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=N.R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
N.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
N.ler=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('nakemi-'+k));return v==null?d:v}catch(e){return d}};
N.gravar=(k,v)=>{try{localStorage.setItem('nakemi-'+k,JSON.stringify(v))}catch(e){}};
/* recorde por jogo e modo; devolve true se bateu */
N.recorde=(jogo,modo,pontos)=>{const r=N.ler('rec',{}),k=jogo+':'+modo,ant=r[k]||0;if(pontos>ant){r[k]=pontos;N.gravar('rec',r);return true}return false};
N.verRecorde=(jogo,modo)=>(N.ler('rec',{})[jogo+':'+modo]||0);
/* registro de partidas para a página inicial */
N.jogou=(jogo)=>{const j=N.ler('jogos',{});j[jogo]=(j[jogo]||0)+1;N.gravar('jogos',j)};
/* som curto (sem arquivos) */
let ac=null;
N.som=(tipo)=>{try{ac=ac||new (G.AudioContext||G.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);const t=ac.currentTime;
  if(tipo==='ok'){o.frequency.setValueAtTime(660,t);o.frequency.setValueAtTime(880,t+.08)}else{o.type='square';o.frequency.setValueAtTime(220,t)}
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start(t);o.stop(t+.26)}catch(e){}};
/* sair da tela durante a partida */
N.vigia=(cb)=>{document.addEventListener('visibilitychange',()=>{if(document.hidden)cb()})};
G.N=N;
})(window);
/* perfil do aluno: fica só neste aparelho (apelido, série, escola) */
N.SERIES=['1º ano','2º ano','3º ano','4º ano','5º ano','6º ano','7º ano','8º ano','9º ano','1º médio','2º médio','3º médio'];
N.perfil=()=>{const p=N.ler('perfil',null);return p&&p.serie?p:null};
N.faixa=s=>{const i=N.SERIES.indexOf(s);return i<0?0:i<2?1:i<5?2:i<9?3:4};
