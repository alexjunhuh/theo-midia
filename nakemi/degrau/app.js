'use strict';
{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(n,d)=>{const g=gcd(n,d);return (n/g)+'/'+(d/g)};
/* matérias (conteúdo em materias.js) */
const MAT=window.MATERIAS;
for(const m in MAT)for(const l of MAT[m].D)l.vert=['Soma grande','Subtração grande'].includes(l.grupo)||(l.grupo==='Multiplicação'&&!l.n.startsWith('2 algarismos × 2'));
let D=MAT.mat.D,MARCOS=MAT.mat.MARCOS;
const N=10,META=2,BOAS=3;
/* pontos do teste de nivelamento (índices de degraus) */
const pad=n=>String(n).padStart(2,'0');
const hoje=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60));
const novo=()=>({lvl:0,run:0,ruins:0,hist:[],fatos:{},testado:false,modo:(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)>=600)?'escrever':'teclado'});
let S=novo();
try{const v=JSON.parse(localStorage.getItem('degrau-v2')||'null');if(v&&Array.isArray(v.hist))S=Object.assign(novo(),v)}catch(e){}
const save=()=>{try{localStorage.setItem('degrau-v2',JSON.stringify(S))}catch(e){}};
const daMateria=h=>(h.m||'mat')===S.m;
function aplicaMateria(){S.m=MAT[S.m]?S.m:'mat';S.p=S.p||{};D=MAT[S.m].D;MARCOS=MAT[S.m].MARCOS;if(S.lvl>=D.length)S.lvl=D.length-1}
function trocar(m){if(m===S.m)return;S.p=S.p||{};S.p[S.m]={lvl:S.lvl,run:S.run,ruins:S.ruins,fatos:S.fatos,memo:S.memo};const p=S.p[m]||{lvl:0,run:0,ruins:0,fatos:{},memo:{}};S.m=m;Object.assign(S,p);aplicaMateria();save();home()}
aplicaMateria();
let F=null,tick=null,T=null;

function show(id){document.body.classList.toggle('foco',id==='folha');for(const s of ['home','folha','result','pais'])$(s).classList.toggle('hide',s!==id);window.scrollTo(0,0)}
const folhasDia=d=>S.hist.filter(h=>h.d===d&&!h.saiu&&!h.teste).length;
function seq(){let n=0,d=new Date();if(folhasDia(hoje(d))<META)d.setDate(d.getDate()-1);while(folhasDia(hoje(d))>=META){n++;d.setDate(d.getDate()-1)}return n}

function home(){
  const l=D[S.lvl];
  $('lvlTitle').textContent='Degrau '+(S.lvl+1)+' de '+D.length;
  $('lvlName').textContent=l.n;
  const ex=l.g();$('lvlEx').textContent=l.grupo+(ex.t?'':' · ex.: '+ex.q)+' · tempo da folha: '+fmt(l.t);
  $('pHoje').textContent=folhasDia(hoje())+'/'+META;$('pSeq').textContent=seq();
  $('pRun').innerHTML=[0,1,2].map(i=>'<span class="'+(i<S.run?'on':'')+'"></span>').join('');
  $('stairs').innerHTML=D.map((_,i)=>'<i class="'+(i<S.lvl?'done':i==S.lvl?'now':'')+'" style="height:'+(8+i*1.6)+'%" title="Degrau '+(i+1)+'"></i>').join('');
  $('testeBox').classList.toggle('hide',S.hist.some(h=>!h.teste&&daMateria(h)));
  $('tabs').innerHTML=Object.entries(MAT).map(([k,v])=>'<button role="tab" data-m="'+k+'" aria-selected="'+(k===S.m)+'">'+esc(v.nome)+'</button>').join('');
  show('home')
}

/* folha: reforço com as contas que o aluno errou neste degrau */
const chave=q=>q.q+' → '+q.a;
function montar(lvl,n){
  const l=D[lvl],qs=[],seen=new Set();
  const erradas=Object.entries(S.fatos[lvl]||{}).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const memo=(S.memo&&S.memo[lvl])||{};
  for(const [k] of erradas)if(memo[k]){qs.push(Object.assign({reforco:true},memo[k]));seen.add(memo[k].q)}
  let g=0;while(qs.length<n&&g<300){g++;const x=l.g();if(seen.has(x.q)&&g<250)continue;seen.add(x.q);qs.push(x)}
  for(let i=qs.length-1;i>0;i--){const j=R(0,i);[qs[i],qs[j]]=[qs[j],qs[i]]}
  return qs
}
function start(fix){
  if(!fix)F={lvl:S.lvl,qs:montar(S.lvl,N),ans:Array(N).fill(''),i:0,t0:Date.now(),saiu:0,fix:false,teste:false};
  else{F.fix=true;F.todo=F.qs.map((q,i)=>i).filter(i=>!F.right[i]);F.k=0;F.i=F.todo[0];F.ans[F.i]='';if(F.cel)for(const i of F.todo)F.cel[i]=null;if(F.mt)for(const i of F.todo)F.mt[i]=null}
  abrir()
}
function abrir(){
  $('warn').classList.add('hide');$('timer').classList.remove('late');
  $('timer').textContent=F.fix?'sem tempo':F.teste?'teste':'0:00 / '+fmt(D[F.lvl].t);
  buildPad();render();show('folha');
  clearInterval(tick);tick=setInterval(()=>{if(!F||F.fix||F.teste)return;const s=(Date.now()-F.t0)/1000;$('timer').textContent=fmt(s)+' / '+fmt(D[F.lvl].t);$('timer').classList.toggle('late',s>D[F.lvl].t)},250)
}
function buildPad(){
  const k=D[F.lvl].k,keys=['7','8','9','⌫','4','5','6','OK','1','2','3',k=='f'?'/':k=='d'?',':k=='n'?'−':'','0'];
  $('pad').innerHTML=keys.map(c=>c===''?'<span></span>':'<button data-k="'+c+'" class="'+(c=='OK'?'ok':c=='⌫'?'del':'')+'" aria-label="'+(c=='⌫'?'Apagar':c=='OK'?'Confirmar':c)+'">'+c+'</button>').join('')
}
function render(){
  const q=F.qs[F.i];
  $('fTitle').textContent=F.teste?'Teste de nivelamento · '+D[F.lvl].grupo:F.fix?'Corrigindo os erros':'Degrau '+(F.lvl+1)+' · '+D[F.lvl].n;
  $('qNum').textContent=F.teste?'Pergunta '+(F.i+1)+' de '+F.qs.length:F.fix?'Erro '+(F.k+1)+' de '+F.todo.length:(D[F.lvl].grupo.match(/Soma|Subtra|Tabuada|Multipl|Divis|Contagem/)?'Conta ':'Pergunta ')+(F.i+1)+' de '+N+(q.reforco?' · treino':'');
  const arm=ehArmada(q),tp=q.t||'num';
  for(const [id,on] of [['opcoes',tp==='e'],['monta',tp==='m'],['txtBox',tp==='d'],['texto',!!q.texto]])$(id).classList.toggle('hide',!on);
  $('btnModo').classList.toggle('hide',tp!=='num');$('btnRas').classList.toggle('hide',tp!=='num');
  $('qText').classList.toggle('longo',!!(q.longo||String(q.q).length>18));
  if(q.texto)$('texto').textContent=q.texto;
  $('qText').classList.toggle('hide',arm);$('ans').classList.toggle('hide',arm);$('armada').classList.toggle('hide',!arm);
  $('qText').textContent=q.q+(q.q.startsWith('depois')?':':' =');$('qHint').textContent=arm?'Comece pela casa da direita. Para o "vai um", toque na casinha de cima.':(q.h||'');$('ans').textContent=F.ans[F.i]||'\u00a0';
  if(arm)desenhaArmada();
  if(tp!=='num'){$('ans').classList.add('hide');$('escBox').classList.add('hide');$('pad').classList.add('hide');$('qText').textContent=q.q;if(tp==='e')desenhaOpcoes(q);if(tp==='m')desenhaMonta();if(tp==='d'){$('txt').value='';setTimeout(()=>$('txt').focus(),50)}return}
  modo();
  $('prog').style.width=(F.fix?(F.k/F.todo.length):(F.i/F.qs.length))*100+'%';
}
function certo(v,q){
  v=String(v).trim().replace(/−/g,'-');
  if(q.t==='m'){const n=s=>String(s).toLowerCase().replace(/[.?!,]/g,'').replace(/\s+/g,' ').trim();return n(v)===n(q.a)}
  if(q.t==='d'){const n=s=>String(s).toLowerCase().replace(/\s+/g,' ').trim();return n(v)===n(q.a)||(q.alt||[]).some(x=>n(x)===n(v))}
  if(q.t==='e')return v===String(q.a);
  if(String(q.a).includes('/')&&/^-?\d+$/.test(v)){const [a,b]=String(q.a).split('/').map(Number);return !q.exato||b===1?+v*b===a:false}
  if(q.exato)return v.replace(/\s/g,'')===String(q.a);
  if(String(q.a).includes('/')){const m=v.match(/^(\d+)\/(\d+)$/);if(!m||+m[2]==0)return false;const [a,b]=String(q.a).split('/').map(Number);return +m[1]*b===a*+m[2]}
  const x=parseFloat(v.replace(',','.'));return v!==''&&Math.abs(x-Number(q.a))<1e-9
}
function desenhaOpcoes(q){$('opcoes').innerHTML=q.ops.map((o,i)=>'<button data-o="'+i+'">'+esc(o)+'</button>').join('')}
$('opcoes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!F)return;F.ans[F.i]=F.qs[F.i].ops[+b.dataset.o];next()});
function estMonta(){F.mt=F.mt||{};if(!F.mt[F.i])F.mt[F.i]={res:[]};return F.mt[F.i]}
function desenhaMonta(){const q=F.qs[F.i],st=estMonta(),usado=new Set(st.res);
  $('montaRes').innerHTML=st.res.map((t,j)=>'<button class="tile" data-r="'+j+'">'+esc(q.tiles[t])+'</button>').join('')||'<span style="color:var(--soft)">toque nas peças na ordem certa</span>';
  $('montaPool').innerHTML=q.tiles.map((t,i)=>usado.has(i)?'':'<button class="tile" data-p="'+i+'">'+esc(t)+'</button>').join('')}
$('montaPool').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!F)return;estMonta().res.push(+b.dataset.p);desenhaMonta()});
$('montaRes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!F)return;estMonta().res.splice(+b.dataset.r,1);desenhaMonta()});
$('montaDel').onclick=()=>{if(!F)return;estMonta().res.pop();desenhaMonta()};
$('montaOk').onclick=()=>{if(!F)return;const q=F.qs[F.i],st=estMonta();if(st.res.length<q.tiles.length){$('qHint').textContent='Use todas as peças.';return}F.ans[F.i]=st.res.map(t=>q.tiles[t]).join(q.sep);next()};
$('txtOk').onclick=()=>{if(!F)return;const v=$('txt').value.trim();if(!v){$('qHint').textContent='Escreva a resposta primeiro.';return}F.ans[F.i]=v;next()};
$('txt').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('txtOk').click()}});
function ehArmada(q){return !!(q&&q.v&&D[F.lvl].vert)}
function celulas(){
  const q=F.qs[F.i];F.cel=F.cel||{};
  if(!F.cel[F.i]){const x=String(q.v.x),y=String(q.v.y),nc=q.v.op==='−'?x.length:Math.max(x.length,y.length)+1;F.cel[F.i]={nc,res:Array(nc).fill(''),car:Array(nc).fill(''),ac:0,sel:'res'}}
  return F.cel[F.i]
}
function desenhaArmada(){
  const q=F.qs[F.i],c=celulas(),x=String(q.v.x),y=String(q.v.y),nc=c.nc,g=$('armada');
  g.style.gridTemplateColumns='44px repeat('+nc+',auto)';
  const dig=(s,k)=>{const i=s.length-1-k;return i>=0?s[i]:''};
  let h='<span></span>';
  for(let k=nc-1;k>=0;k--)h+='<span class="cr'+(c.sel==='car'&&c.ac===k?' sel':'')+'" data-r="car" data-k="'+k+'">'+esc(c.car[k])+'</span>';
  h+='<span></span>';for(let k=nc-1;k>=0;k--)h+='<span class="n">'+esc(dig(x,k))+'</span>';
  h+='<span class="n">'+esc(q.v.op)+'</span>';for(let k=nc-1;k>=0;k--)h+='<span class="n">'+esc(dig(y,k))+'</span>';
  h+='<span></span><span class="ln"></span>';
  h+='<span></span>';for(let k=nc-1;k>=0;k--)h+='<span class="rs'+(c.sel==='res'&&c.ac===k?' sel':'')+'" data-r="res" data-k="'+k+'">'+esc(c.res[k])+'</span>';
  g.innerHTML=h
}
$('armada').addEventListener('click',e=>{const t=e.target.closest('[data-r]');if(!t||!F)return;const c=celulas();c.sel=t.dataset.r;c.ac=+t.dataset.k;desenhaArmada()});
function keyArmada(c){
  const q=F.qs[F.i],x=celulas();
  if(/^[0-9]$/.test(c)){
    if(x.sel==='car'){x.car[x.ac]=c;x.sel='res';x.ac=Math.max(0,x.ac-1);const k=x.res.findIndex(v=>v==='');x.ac=k<0?x.ac:k}
    else{x.res[x.ac]=c;if(x.ac<x.nc-1)x.ac++}
  }else if(c==='⌫'){
    const arr=x.sel==='car'?x.car:x.res;
    if(arr[x.ac]==='')x.ac=Math.max(0,x.ac-1);arr[x.ac]=''
  }else if(c==='OK'){
    let s=x.res.slice().reverse().join('|');const parts=x.res.slice().reverse();
    while(parts.length&&parts[0]==='')parts.shift();
    if(!parts.length){$('qHint').textContent='Escreva a resposta nas casinhas de baixo.';return}
    if(parts.includes('')){$('qHint').textContent='Falta preencher uma casa no meio.';return}
    F.ans[F.i]=parts.join('');return next()
  }
  desenhaArmada()
}
function key(c){
  if(!F||$('folha').classList.contains('hide'))return;
  if(ehArmada(F.qs[F.i]))return keyArmada(c);
  let v=F.ans[F.i]||'';
  if(c=='⌫')v=v.slice(0,-1);
  else if(c=='OK'){if(!v)return;return next()}
  else if(v.length<8){if((c=='/'||c==',')&&(v.includes(c)||!v||v=='−'))return;if(c=='−'&&v)return;v+=c}
  F.ans[F.i]=v;$('ans').textContent=v||' '
}
function next(){
  if(F.teste)return nextTeste();
  if(F.fix){const q=F.qs[F.i];if(certo(F.ans[F.i],q)){F.right[F.i]=true;F.k++;if(F.k>=F.todo.length)return fixDone();F.i=F.todo[F.k];F.ans[F.i]=''}else{F.ans[F.i]='';if(F.cel)F.cel[F.i]=null;if(F.mt)F.mt[F.i]=null;render();$('qHint').textContent='Ainda não. Tente de novo.';return}render();return}
  F.i++;window.__limparRas&&window.__limparRas();if(F.i>=N)return finish();render()
}

/* ---- a regra que se ajusta ao aluno ---- */
function finish(){
  clearInterval(tick);
  const sec=Math.round((Date.now()-F.t0)/1000),l=D[F.lvl],lvl=F.lvl;
  F.right=F.qs.map((q,i)=>certo(F.ans[i],q));const ok=F.right.filter(Boolean).length;
  // memória de contas erradas (reforço nas próximas folhas)
  S.fatos[lvl]=S.fatos[lvl]||{};S.memo=S.memo||{};S.memo[lvl]=S.memo[lvl]||{};
  F.qs.forEach((q,i)=>{const f=S.fatos[lvl],ch=chave(q);if(!F.right[i]){f[ch]=(f[ch]||0)+1;const c=Object.assign({},q);delete c.reforco;S.memo[lvl][ch]=c}else if(f[ch]>0){f[ch]--;if(!f[ch])delete S.memo[lvl][ch]}});
  const valido=!F.saiu,rapido=sec<=l.t*0.6,noTempo=sec<=l.t;
  let tipo,msg,sub='';
  if(!valido){tipo='nao';msg='Esta folha não valeu'}
  else if(ok===N&&rapido){tipo='voou';S.run=BOAS}
  else if(ok>=9&&noTempo){tipo='boa';S.run++}
  else if(ok>=9){tipo='lenta'}
  else{tipo='fraca';S.run=0;if(ok<=5)S.ruins++}
  if(valido&&tipo!=='fraca')S.ruins=0;
  let mudou=0;
  if(S.run>=BOAS&&S.lvl<D.length-1){S.lvl++;S.run=0;mudou=1}
  if(S.ruins>=2&&S.lvl>0){S.lvl--;S.run=0;S.ruins=0;mudou=-1}
  S.hist.push({d:hoje(),ts:Date.now(),lvl,ok,tot:N,sec,saiu:F.saiu,tipo,m:S.m});if(S.hist.length>3000)S.hist=S.hist.slice(-3000);
  save();
  const T={nao:'Não valeu',voou:'Voando!',boa:'Muito bem!',lenta:'Certo! Mais rápido',fraca:ok<=5?'Vamos com calma':'Vamos treinar'}[tipo];
  carimbo(T);
  $('rTitle').textContent=mudou>0?'Subiu de degrau!':mudou<0?'Voltou um degrau para firmar':{nao:'Esta folha não valeu',voou:'Rápido e sem erro!',boa:'Folha boa!',lenta:'Tudo certo, mas passou do tempo',fraca:'Vamos treinar este degrau'}[tipo];
  if(tipo==='voou')sub='Foi tão rápido que já subiu direto, sem precisar repetir.';
  else if(tipo==='boa'&&!mudou)sub='Mais '+(BOAS-S.run)+' folha(s) boa(s) para subir.';
  else if(tipo==='lenta')sub='Acertou, mas a meta de tempo é '+fmt(l.t)+'. A próxima folha conta se for mais rápida.';
  else if(tipo==='fraca'&&!mudou)sub='As contas que errou vão voltar nas próximas folhas para treinar.';
  if(mudou<0)sub='Duas folhas difíceis seguidas: voltamos um passo para ganhar segurança.';
  if(!valido)sub='Você saiu da tela '+F.saiu+' vez(es). Pode corrigir os erros para treinar, mas não conta para subir.';
  if(mudou>0)sub+=(sub?' ':'')+'Agora: '+D[S.lvl].n+'.';
  $('rScore').innerHTML=esc(ok+' de '+N+' certas · tempo '+fmt(sec)+' (meta '+fmt(l.t)+')')+(sub?'<br>'+esc(sub):'');
  $('rSheet').innerHTML=F.qs.map((q,i)=>'<div class="'+(F.right[i]?'v':'x')+'"><span>'+esc(q.q)+' = <em>'+esc(F.ans[i]||'—')+'</em></span><span>'+(F.right[i]?'✓':'✗')+'</span></div>').join('');
  $('btnFix').classList.toggle('hide',ok===N);$('btnNext').classList.toggle('hide',ok!==N);
  show('result')
}
function carimbo(t){const st=$('stamp');st.classList.remove('hide');st.textContent=t;st.style.animation='none';void st.offsetWidth;st.style.animation=''}
function fixDone(){
  carimbo('Corrigido!');$('rTitle').textContent='Erros corrigidos!';$('rScore').textContent='Toda folha termina assim: com tudo certo.';
  $('rSheet').innerHTML=F.qs.map((q,i)=>'<div class="v"><span>'+esc(q.q)+' = <em>'+esc(F.ans[i])+'</em></span><span>✓</span></div>').join('');
  $('btnFix').classList.add('hide');$('btnNext').classList.remove('hide');show('result')
}

/* ---- teste de nivelamento: sobe enquanto acerta rápido ---- */
function iniciarTeste(){T={m:0,passou:-1};testeBloco()}
function testeBloco(){
  const lvl=MARCOS[T.m];
  F={lvl,qs:montar(lvl,5),ans:Array(5).fill(''),i:0,t0:Date.now(),saiu:0,fix:false,teste:true};abrir()
}
function nextTeste(){
  F.i++;if(F.i<F.qs.length)return render();
  const sec=(Date.now()-F.t0)/1000,ok=F.qs.filter((q,i)=>certo(F.ans[i],q)).length,limite=D[F.lvl].t/N*5*1.2;
  S.hist.push({d:hoje(),ts:Date.now(),lvl:F.lvl,ok,tot:5,sec:Math.round(sec),saiu:F.saiu,teste:true,m:S.m});
  if(ok>=4&&sec<=limite&&!F.saiu){T.passou=T.m;T.m++;if(T.m<MARCOS.length)return testeBloco()}
  const ini=T.passou<0?0:MARCOS[T.passou];
  S.lvl=ini;S.run=0;S.ruins=0;S.testado=true;save();
  carimbo('Pronto!');$('rTitle').textContent='Ponto de partida: degrau '+(ini+1);
  $('rScore').textContent='Começa em "'+D[ini].n+'". Começar num degrau confortável é de propósito: se for fácil, o programa sobe rápido sozinho.';
  $('rSheet').innerHTML='';$('btnFix').classList.add('hide');$('btnNext').classList.remove('hide');F=null;show('result')
}

document.addEventListener('visibilitychange',()=>{
  if(!F||F.fix||$('folha').classList.contains('hide'))return;
  if(document.hidden){F.saiu++}else{$('warn').textContent='Você saiu da tela. Esta folha não vai valer.';$('warn').classList.remove('hide')}
});
$('pad').addEventListener('click',e=>{const b=e.target.closest('button');if(b)key(b.dataset.k)});
document.addEventListener('keydown',e=>{if($('folha').classList.contains('hide')||document.activeElement===$('txt'))return;if(F&&F.qs[F.i]&&F.qs[F.i].t)return;if(e.key=='-'){key('−');return}if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('⌫');else if(e.key=='Enter')key('OK');else if(e.key=='/'||e.key==',')key(e.key);else if(e.key=='.')key(',')});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)trocar(b.dataset.m)});
$('btnStart').onclick=()=>start(false);
$('btnTeste').onclick=iniciarTeste;
$('btnFix').onclick=()=>start(true);
$('btnNext').onclick=()=>start(false);
$('btnHome').onclick=home;
$('btnSair').onclick=()=>{clearInterval(tick);F=null;home()};

/* ---- escrever à mão: o aluno escreve o número e o programa lê ---- */
{
  const cv=$('esc'),ctx=cv.getContext('2d');let tr=[],cur=null,tm=null,ultimo=null;
  const ajusta=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=getComputedStyle(document.body).color};
  window.__ajustaEsc=ajusta;
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const limpa=()=>{tr=[];ctx.clearRect(0,0,cv.width,cv.height)};
  cv.addEventListener('pointerdown',e=>{clearTimeout(tm);if(!cv.width)ajusta();cur=[pt(e)];tr.push(cur);cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!cur)return;const p=pt(e),l=cur[cur.length-1];ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();cur.push(p)});
  const fim=()=>{if(!cur)return;cur=null;clearTimeout(tm);tm=setTimeout(ler,650)};
  cv.addEventListener('pointerup',fim);cv.addEventListener('pointercancel',fim);
  function ler(){
    const r=window.Letra&&Letra.reconhecer(tr);const tracos=tr;limpa();$('escAlt').innerHTML='';
    if(!r){$('escMsg').textContent='Não entendi. Escreva de novo, um número por vez.';return}
    ultimo={tracos,d:r.d};key(r.d);$('escMsg').textContent='Entendi: '+r.d;
    if(r.segundo&&r.certeza<0.6){$('escAlt').innerHTML='<button class="alt" id="escTroca">Era '+esc(r.segundo)+'?</button>';$('escTroca').onclick=()=>{key('⌫');key(r.segundo);Letra.aprender(ultimo.tracos,r.segundo);$('escMsg').textContent='Certo: '+r.segundo+'. Vou lembrar do seu jeito de escrever.';$('escAlt').innerHTML=''}}
  }
  window.__lerAgora=()=>{if(tr.length){clearTimeout(tm);ler()}};
  window.__escreverTracos=(t)=>{tr=t;ler()};
  $('escDel').onclick=()=>{limpa();key('⌫')};
  $('escOk').onclick=()=>{if(tr.length){clearTimeout(tm);ler()}key('OK')};
}
function modo(){
  const esc=S.modo==='escrever',k=D[F.lvl].k;
  $('escBox').classList.toggle('hide',!esc);$('pad').classList.toggle('hide',esc);
  $('btnModo').textContent=esc?'⌨️ Teclado':'✍️ Escrever';
  $('escExtra').innerHTML=k=='f'?'<button class="sec" data-x="/">/</button>':k=='d'?'<button class="sec" data-x=",">,</button>':k=='n'?'<button class="sec" data-x="−">−</button>':'';
  if(esc)requestAnimationFrame(()=>window.__ajustaEsc&&window.__ajustaEsc());
}
$('escExtra').addEventListener('click',e=>{const b=e.target.closest('button');if(b)key(b.dataset.x)});
$('btnModo').onclick=()=>{S.modo=S.modo==='escrever'?'teclado':'escrever';save();modo()};
/* ---- rascunho: o aluno faz a conta com o dedo, como no papel ---- */
{
  const cv=$('ras'),ctx=cv.getContext('2d');let des=false,ult=null;
  const ajusta=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=getComputedStyle(document.body).color};
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener('pointerdown',e=>{des=true;ult=pt(e);cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!des)return;const p=pt(e);ctx.beginPath();ctx.moveTo(...ult);ctx.lineTo(...p);ctx.stroke();ult=p});
  for(const ev of ['pointerup','pointercancel'])cv.addEventListener(ev,()=>{des=false});
  window.__limparRas=()=>ctx.clearRect(0,0,cv.width,cv.height);
  $('btnRas').onclick=()=>{const b=$('rasBox');b.classList.toggle('hide');if(!b.classList.contains('hide'))ajusta()};
  $('rasLimpar').onclick=window.__limparRas;
}
/* ---- área dos pais ---- */
let gate=0;
$('btnPais').onclick=()=>{const a=R(12,19),b=R(3,9);gate=a*b;$('gQ').textContent=a+' × '+b+' = ?';$('gA').value='';$('gMsg').textContent='';$('gate').classList.remove('hide');$('rep').classList.add('hide');show('pais')};
$('gGo').onclick=()=>{if(Number($('gA').value)===gate){$('gate').classList.add('hide');rep()}else $('gMsg').textContent='Resposta errada. Esta área é para os pais.'};
$('gA').addEventListener('keydown',e=>{if(e.key=='Enter')$('gGo').click()});
$('btnPaisBack').onclick=home;
function rep(){
  $('rep').classList.remove('hide');
  const d0=new Date(),days=[];for(let i=13;i>=0;i--){const d=new Date(d0);d.setDate(d.getDate()-i);days.push(hoje(d))}
  const h14=S.hist.filter(h=>days.includes(h.d)&&!h.teste&&daMateria(h)),val=h14.filter(h=>!h.saiu);
  $('kLvl').textContent=MAT[S.m].nome+' '+(S.lvl+1)+'/'+D.length;$('kFol').textContent=val.length;
  $('kAc').textContent=val.length?Math.round(val.reduce((s,h)=>s+h.ok,0)/val.reduce((s,h)=>s+h.tot,0)*100)+'%':'—';
  $('kSaiu').textContent=h14.reduce((s,h)=>s+(h.saiu||0),0)+'x';
  const mx=Math.max(META,...days.map(folhasDia));
  $('kDays').innerHTML=days.map(d=>{const n=folhasDia(d);return '<div><i style="height:'+(n/mx*85)+'%"></i>'+d.slice(8)+'</div>'}).join('');
  const by={};for(const h of S.hist){if(h.saiu||h.teste||!daMateria(h))continue;const b=by[h.lvl]||(by[h.lvl]={ok:0,tot:0,n:0,sec:0});b.ok+=h.ok;b.tot+=h.tot;b.n++;b.sec+=h.sec}
  const ks=Object.keys(by).map(Number).sort((a,b)=>a-b);
  $('kRows').innerHTML=ks.length?ks.map(k=>{const b=by[k],p=Math.round(b.ok/b.tot*100);return '<div><span>'+(k+1)+'. '+esc(D[k].n)+'</span><span class="track"><i style="width:'+p+'%"></i></span><span>'+p+'% · '+b.n+'f · '+fmt(b.sec/b.n)+'</span></div>'}).join(''):'<p class="note">Ainda não há folhas feitas.</p>';
  const err=[];for(const [l,f] of Object.entries(S.fatos))for(const [q,n] of Object.entries(f))if(n>0)err.push([q,n,+l]);
  err.sort((a,b)=>b[1]-a[1]);
  $('kErr').textContent=err.length?err.slice(0,6).map(([q,n])=>q+' ('+n+(n==1?' erro)':' erros)')).join(' · ')+'. Essas contas voltam nas próximas folhas até ele acertar.':'Nenhuma conta pendente. Tudo em dia!';
  $('selLvl').innerHTML=D.map((l,i)=>'<option value="'+i+'"'+(i==S.lvl?' selected':'')+'>'+(i+1)+'. '+esc(l.grupo)+' — '+esc(l.n)+'</option>').join('');
}
$('selLvl').onchange=e=>{S.lvl=Number(e.target.value);S.run=0;S.ruins=0;save();rep()};
$('btnReset').onclick=()=>$('confirm').classList.remove('hide');
$('btnResetNo').onclick=()=>$('confirm').classList.add('hide');
$('btnResetOk').onclick=()=>{S=novo();save();$('confirm').classList.add('hide');rep()};

window.__degrau={get D(){return D},get MARCOS(){return MARCOS},trocar,get F(){return F},get S(){return S},key:c=>key(c)};
const h=window.claude?.hot;
h?.snapshot?.(()=>({S}));
const boot=d=>{if(d&&d.S&&Array.isArray(d.S.hist))S=Object.assign(novo(),d.S);aplicaMateria();home()};
h?.ready?h.ready(boot):boot({});
}
