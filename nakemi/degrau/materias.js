'use strict';
/* Matérias do Degrau. Todo o conteúdo é gerado ou foi escrito por nós (nada copiado). */
(function(G){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return (n/g)+'/'+(d/g)};
const sum=(a,b)=>({q:a+' + '+b,a:a+b,v:{x:a,y:b,op:'+'}});
const sub=(a,b)=>({q:a+' − '+b,a:a-b,v:{x:a,y:b,op:'−'}});
const mul=(a,b)=>({q:a+' × '+b,a:a*b,v:{x:a,y:b,op:'×'}});
const dv=(a,b)=>({q:a+' ÷ '+b,a:a/b});
const vg=x=>String(x).replace('.',',').replace('-','−');
const ng=x=>x<0?'('+vg(x)+')':vg(x);
const SUP={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
/* escolha entre opções: a certa + outras da lista, sem repetir */
function escolha(q,certa,todas,n=3,extra={}){const outras=shuf([...new Set(todas)].filter(x=>x!==certa)).slice(0,n-1);return Object.assign({t:'e',q,a:certa,ops:shuf([certa,...outras])},extra)}

/* ================= MATEMÁTICA ================= */
const MAT=[];
const add=(grupo,n,t,g,k)=>MAT.push({grupo,n,t,g,k});
add('Contagem','Qual número vem depois?',45,()=>{const n=R(1,49);return{q:'depois do '+n+' vem',a:n+1,h:'Escreva o número seguinte'}});
for(let k=1;k<=9;k++)add('Soma','Somar +'+k,45+k*2,()=>sum(R(0,10),k));
add('Soma','Somar até 10 (misturado)',55,()=>{const a=R(1,9);return sum(a,R(1,10-a))});
add('Soma','Somar passando do 10',70,()=>{const a=R(2,9);return sum(a,R(Math.max(2,11-a),9))});
add('Soma','Somar até 20 (misturado)',70,()=>{const a=R(1,12);return sum(a,R(1,20-a))});
for(let k=1;k<=9;k++)add('Subtração','Subtrair −'+k,50+k*2,()=>sub(R(k,k+10),k));
add('Subtração','Subtrair até 20 (misturado)',75,()=>{const a=R(5,20);return sub(a,R(1,a))});
add('Soma grande','Dezena + unidade (sem "vai um")',70,()=>{const t=R(1,8),u=R(0,8);return sum(t*10+u,R(1,9-u))});
add('Soma grande','Dezena + unidade (com "vai um")',80,()=>{const t=R(1,8),u=R(2,9);return sum(t*10+u,R(10-u,9))});
add('Soma grande','Dois números de 2 algarismos (sem "vai um")',90,()=>{const a=R(1,7),b=R(1,8-a),c=R(0,8),d=R(0,9-c);return sum(a*10+c,b*10+d)});
add('Soma grande','Dois números de 2 algarismos (com "vai um")',100,()=>{const c=R(2,9),d=R(10-c,9),a=R(1,6),b=R(1,8-a);return sum(a*10+c,b*10+d)});
add('Soma grande','Três algarismos + três algarismos',130,()=>sum(R(100,599),R(100,399)));
add('Subtração grande','Dezena − unidade (sem emprestar)',70,()=>{const t=R(1,9),u=R(1,9);return sub(t*10+u,R(1,u))});
add('Subtração grande','Dezena − unidade (emprestando)',85,()=>{const t=R(2,9),u=R(0,7);return sub(t*10+u,R(u+1,9))});
add('Subtração grande','2 algarismos − 2 algarismos (sem emprestar)',90,()=>{const a=R(3,9),b=R(1,a-1),c=R(1,9),d=R(0,c);return sub(a*10+c,b*10+d)});
add('Subtração grande','2 algarismos − 2 algarismos (emprestando)',110,()=>{const a=R(3,9),b=R(1,a-1),c=R(0,7),d=R(c+1,9);return sub(a*10+c,b*10+d)});
add('Subtração grande','Três algarismos − três algarismos',140,()=>{const a=R(300,999);return sub(a,R(100,a-50))});
for(let k=2;k<=9;k++)add('Tabuada','Tabuada do '+k,45+k*2,()=>{const b=R(1,10);return Math.random()<.5?mul(k,b):mul(b,k)});
add('Tabuada','Tabuada misturada',70,()=>mul(R(2,9),R(2,9)));
add('Multiplicação','2 algarismos × 1 (sem "vai um")',80,()=>{const b=R(2,4),t=R(1,Math.floor(9/b)),u=R(0,Math.floor(9/b));return mul(t*10+u,b)});
add('Multiplicação','2 algarismos × 1 (com "vai um")',110,()=>mul(R(13,49),R(3,9)));
add('Multiplicação','3 algarismos × 1',140,()=>mul(R(102,499),R(2,9)));
add('Multiplicação','2 algarismos × 2 algarismos',180,()=>mul(R(11,39),R(11,29)));
add('Divisão','Dividir por 2, 3, 4 e 5',60,()=>{const b=R(2,5);return dv(b*R(1,10),b)});
add('Divisão','Dividir por 6, 7, 8 e 9',70,()=>{const b=R(6,9);return dv(b*R(1,10),b)});
add('Divisão','Divisão com resto',110,()=>{const b=R(3,9),q=R(2,9),r=R(1,b-1),n=b*q+r;return Math.random()<.5?{q:n+' ÷ '+b,h:'Quanto dá? (sem o resto)',a:q}:{q:n+' ÷ '+b,h:'Quanto SOBRA?',a:r}});
add('Divisão','2 algarismos ÷ 1 (exata)',120,()=>{const b=R(2,6),q=R(11,Math.floor(99/b));return dv(b*q,b)});
add('Divisão','3 algarismos ÷ 1 (exata)',150,()=>{const b=R(2,9),q=R(Math.ceil(100/b),Math.floor(999/b));return dv(b*q,b)});
/* frações */
add('Frações','Fração de um número',100,()=>{const d=pick([2,3,4,5,10]),n=R(1,d-1),x=d*R(2,10);return{q:n+'/'+d+' de '+x,a:x*n/d}});
add('Frações','Frações equivalentes',100,()=>{const d=R(2,9),n=R(1,d-1),m=R(2,6);return{q:n+'/'+d+' = ?/'+(d*m),a:n*m,h:'Qual número vai no lugar do ?'}});
add('Frações','Simplificar frações',110,()=>{const d=R(2,9),n=R(1,d-1),g=gcd(n,d);const m=R(2,6);const N=(n/g)*m,Dd=(d/g)*m;return{q:'simplifique '+N+'/'+Dd,a:fr(N,Dd),exato:true,h:'Deixe o menor possível. Use a tecla /'}},'f');
add('Frações','Somar frações com o mesmo de baixo',110,()=>{const d=R(3,12),a=R(1,d-2),b=R(1,d-1-a);return{q:a+'/'+d+' + '+b+'/'+d,a:fr(a+b,d),h:'Use a tecla / para a fração'}},'f');
add('Frações','Subtrair frações com o mesmo de baixo',110,()=>{const d=R(3,12),a=R(2,d-1),b=R(1,a-1);return{q:a+'/'+d+' − '+b+'/'+d,a:fr(a-b,d),h:'Pode simplificar ou não: as duas valem'}},'f');
add('Frações','Somar frações com o de baixo diferente',150,()=>{const [d,e]=pick([[2,3],[2,4],[3,4],[2,5],[3,6],[4,8],[2,6],[5,10],[3,5],[4,6]]),a=R(1,d-1),b=R(1,e-1);return{q:a+'/'+d+' + '+b+'/'+e,a:fr(a*e+b*d,d*e),h:'Pode simplificar ou não: as duas valem'}},'f');
add('Frações','Subtrair frações com o de baixo diferente',150,()=>{for(let k=0;k<50;k++){const [d,e]=shuf(pick([[2,3],[2,4],[3,4],[2,5],[3,6],[4,8],[2,6],[3,5]])),a=R(1,d-1),b=R(1,e-1);if(a*e>b*d)return{q:a+'/'+d+' − '+b+'/'+e,a:fr(a*e-b*d,d*e),h:'Pode simplificar ou não: as duas valem'}}return{q:'3/4 − 1/2',a:'1/4'}},'f');
add('Frações','Multiplicar frações',120,()=>{const a=R(1,6),b=R(2,9),c=R(1,6),d=R(2,9);return{q:a+'/'+b+' × '+c+'/'+d,a:fr(a*c,b*d),h:'De cima vezes de cima, de baixo vezes de baixo'}},'f');
add('Frações','Dividir frações',130,()=>{const a=R(1,6),b=R(2,9),c=R(1,6),d=R(2,9);return{q:a+'/'+b+' ÷ '+c+'/'+d,a:fr(a*d,b*c),h:'Inverta a segunda e multiplique'}},'f');
/* decimais */
add('Decimais','Somar e subtrair com vírgula',110,()=>{const A=R(5,99)/10,B=R(5,99)/10;return Math.random()<.6?{q:vg(A)+' + '+vg(B),a:Math.round((A+B)*10)/10}:{q:vg(Math.max(A,B))+' − '+vg(Math.min(A,B)),a:Math.round((Math.max(A,B)-Math.min(A,B))*10)/10}},'d');
add('Decimais','Número com vírgula × número inteiro',110,()=>{const A=R(11,99)/10,b=R(2,9);return{q:vg(A)+' × '+b,a:Math.round(A*b*10)/10}},'d');
add('Decimais','Dividir por 10, 100 e 1000',90,()=>{const n=R(5,9999),p=pick([10,100,1000]);return{q:n+' ÷ '+p,a:Math.round(n/p*1000)/1000}},'d');
/* porcentagem e proporção */
add('Porcentagem','Porcentagem de um número',120,()=>{const p=pick([10,20,25,50,75]),base={10:10,20:5,25:4,50:2,75:4}[p],n=base*R(2,25);return{q:p+'% de '+n,a:n*p/100}});
add('Porcentagem','Aumento e desconto',140,()=>{const p=pick([10,20,25,50]),base={10:10,20:5,25:4,50:2}[p],n=base*R(3,30);return Math.random()<.5?{q:'R$ '+n+' com '+p+'% de desconto',a:n-n*p/100,h:'Quanto vai pagar?'}:{q:'R$ '+n+' com aumento de '+p+'%',a:n+n*p/100,h:'Quanto vai custar?'}});
add('Proporção','Regra de três',150,()=>{const it=pick([['cadernos','R$'],['canetas','R$'],['pães','R$'],['ingressos','R$']]),u=R(2,9),q1=R(2,5),q2=R(2,9);return q1===q2?{q:'2 '+it[0]+' custam R$ '+(2*u)+'. Quanto custam 3?',a:3*u}:{q:q1+' '+it[0]+' custam R$ '+(q1*u)+'. Quanto custam '+q2+'?',a:q2*u}});
/* negativos */
add('Negativos','Somar e subtrair com negativos',120,()=>{const a=R(-12,12),b=R(1,12);return Math.random()<.5?{q:ng(a)+' + '+b,a:a+b}:{q:ng(a)+' − '+b,a:a-b}},'n');
add('Negativos','Multiplicar e dividir com negativos',110,()=>{const a=R(2,9)*pick([1,-1]),b=R(2,9)*pick([1,-1]);return Math.random()<.5?{q:ng(a)+' × '+ng(b),a:a*b}:{q:ng(a*b)+' ÷ '+ng(b),a:a}},'n');
/* potências e raízes */
add('Potências','Potências',100,()=>{const t=R(0,2);if(t==0){const b=R(2,15);return{q:b+'²',a:b*b}}if(t==1){const b=R(2,6);return{q:b+'³',a:b**3}}const e=R(2,10);return{q:'2'+String(e).split('').map(c=>SUP[c]).join(''),a:2**e}});
add('Potências','Raiz quadrada',90,()=>{const b=R(2,15);return{q:'√'+(b*b),a:b}});
add('Expressões','Ordem das operações',150,()=>{const a=R(2,9),b=R(2,9),c=R(2,9),t=R(0,2);if(t==0)return{q:a+' + '+b+' × '+c,a:a+b*c,h:'Primeiro a multiplicação'};if(t==1)return{q:'('+a+' + '+b+') × '+c,a:(a+b)*c,h:'Primeiro o que está nos parênteses'};const d=R(2,5);return{q:a+' × '+b+' − '+(c*d)+' ÷ '+d,a:a*b-c,h:'× e ÷ antes de + e −'}},'n');
/* álgebra */
add('Equações','Equações simples: descubra o x',130,()=>{const x=R(2,15),t=R(0,2);if(t==0){const a=R(2,20);return{q:'x + '+a+' = '+(x+a),a:x,h:'Quanto vale x?'}}if(t==1){const a=R(2,9);return{q:a+'x = '+(a*x),a:x,h:'Quanto vale x?'}}const a=R(2,6),b=R(1,12);return{q:a+'x + '+b+' = '+(a*x+b),a:x,h:'Quanto vale x?'}});
add('Equações','Equações com x dos dois lados',160,()=>{const x=R(1,12),c=R(1,5),a=c+R(1,5),b=R(1,20),d=a*x+b-c*x;return{q:a+'x + '+b+' = '+c+'x + '+d,a:x,h:'Junte os x de um lado. Quanto vale x?'}});
add('Equações','Equações com resposta negativa',150,()=>{const x=R(-12,-1),a=R(2,7),b=R(1,20);return{q:a+'x + '+b+' = '+vg(a*x+b),a:x,h:'Quanto vale x? Pode dar negativo.'}},'n');
add('Equações','Sistemas de equações',170,()=>{const x=R(1,15),y=R(1,15);return Math.random()<.5?{q:'x + y = '+(x+y)+'   e   x − y = '+vg(x-y),a:x,h:'Quanto vale x?'}:{q:'x + y = '+(x+y)+'   e   x − y = '+vg(x-y),a:y,h:'Quanto vale y?'}},'n');
add('Funções','Valor de uma função',130,()=>{const a=R(-5,6)||2,b=R(-9,9),x=R(-4,6);const fx=(a===1?'':a===-1?'−':vg(a))+'x'+(b<0?' − '+(-b):b>0?' + '+b:'');return{q:'f(x) = '+fx+'.  f('+vg(x)+') = ?',a:a*x+b}},'n');
add('Equações','Equação do 2º grau',190,()=>{const r1=R(1,9),r2=R(r1+1,12),S=r1+r2,P=r1*r2;return Math.random()<.5?{q:'x² − '+S+'x + '+P+' = 0',a:r2,h:'Qual é a MAIOR raiz?'}:{q:'x² − '+S+'x + '+P+' = 0',a:r1,h:'Qual é a MENOR raiz?'}});

/* ================= PORTUGUÊS ================= */
const POR=[];
const addP=(grupo,n,t,g)=>POR.push({grupo,n,t,g});
const SIL='ma-ca-co ja-ne-la ca-dei-ra bo-ne-ca ca-va-lo sa-pa-to te-le-fo-ne bor-bo-le-ta ca-mi-sa me-ni-no es-co-la ba-na-na to-ma-te pa-ne-la fo-gue-te gi-ra-fa ce-nou-ra a-ba-ca-xi cho-co-la-te sor-ve-te pe-te-ca ca-ne-ta pi-po-ca bi-ci-cle-ta com-pu-ta-dor e-le-fan-te ja-ca-ré ár-vo-re xí-ca-ra pás-sa-ro ca-fé so-fá a-vi-ão co-ra-ção le-ão pão mão ca-sa bo-la ga-to pa-to li-vro me-sa lu-a sol mar da-do va-ca ra-to sa-po'.split(' ').map(w=>w.split('-'));
const LONGAS=SIL.filter(s=>s.length>=3&&!/[áéíóúâêôãõç]/.test(s.join('')));
addP('Letras','Qual vogal está faltando?',90,()=>{const p=pick(LONGAS).join(''),idx=[...p].map((c,i)=>'aeiou'.includes(c)?i:-1).filter(i=>i>0);const i=pick(idx);return{t:'e',q:p.slice(0,i)+'_'+p.slice(i+1),a:p[i],ops:['a','e','i','o','u'],h:'Toque na vogal que completa a palavra'}});
addP('Sílabas','Qual sílaba está faltando?',100,()=>{const s=pick(LONGAS),i=R(0,s.length-1),todas=SIL.flat();const w=s.map((x,j)=>j===i?'__':x).join('');return escolha(w,s[i],todas,3,{h:'Toque na sílaba que completa a palavra'})});
addP('Sílabas','Monte a palavra',110,()=>{const s=pick(SIL.filter(x=>x.length>=2));let t=shuf(s);if(t.join('')===s.join('')&&s.length>1)t=t.slice(1).concat(t[0]);return{t:'m',q:'Monte a palavra',tiles:t,a:s.join(''),sep:''}});
addP('Sílabas','Quantas sílabas tem a palavra?',90,()=>{const s=pick(SIL);return{t:'e',q:s.join(''),a:String(s.length),ops:['1','2','3','4','5'],h:'Bata palmas para cada sílaba'}});
addP('Letras','Ordem alfabética: qual vem primeiro?',100,()=>{const ws=shuf([...new Set(SIL.map(s=>s.join('')))]).slice(0,3);const a=ws.slice().sort((x,y)=>x.localeCompare(y,'pt'))[0];return{t:'e',q:'Qual vem primeiro no dicionário?',a,ops:ws}});
const GEN=[['o menino','a menina'],['o gato','a gata'],['o professor','a professora'],['o rei','a rainha'],['o cavalo','a égua'],['o boi','a vaca'],['o homem','a mulher'],['o pai','a mãe'],['o avô','a avó'],['o leão','a leoa'],['o ator','a atriz'],['o cantor','a cantora'],['o padrinho','a madrinha'],['o irmão','a irmã'],['o galo','a galinha'],['o carneiro','a ovelha'],['o príncipe','a princesa'],['o herói','a heroína'],['o genro','a nora'],['o cão','a cadela']];
addP('Palavras','Masculino e feminino',100,()=>{const [m,f]=pick(GEN);return escolha(m+' → ?',f,GEN.map(x=>x[1]))});
const PLU=[['pão','pães',['pãos','pões']],['mão','mãos',['mães','mões']],['leão','leões',['leãos','leães']],['avião','aviões',['aviãos','aviães']],['anel','anéis',['anels','aneles']],['papel','papéis',['papels','papeles']],['lápis','lápis',['lápises','lápiss']],['mês','meses',['mêss','mêses']],['animal','animais',['animals','animales']],['jornal','jornais',['jornals','jornales']],['flor','flores',['flors','flôres']],['nariz','narizes',['narizs','nariz']],['mar','mares',['mars','marres']],['irmão','irmãos',['irmões','irmães']],['limão','limões',['limãos','limães']],['hotel','hotéis',['hotels','hoteles']],['mulher','mulheres',['mulhers','mulheris']],['sol','sóis',['sols','soles']],['pastel','pastéis',['pastels','pasteles']],['alemão','alemães',['alemãos','alemões']]];
addP('Palavras','Singular e plural',110,()=>{const [s,p,e]=pick(PLU);return{t:'e',q:'um '+s+' → dois ?',a:p,ops:shuf([p,...e])}});
const ORT={
 'S, SS, Ç ou C?':{ops:['s','ss','ç','c'],w:[['pá_aro','ss','pássaro'],['a_ado','ss','assado'],['pa_eio','ss','passeio'],['va_oura','ss','vassoura'],['pê_ego','ss','pêssego'],['to_e','ss','tosse'],['cami_a','s','camisa'],['pen_ar','s','pensar'],['bol_a','s','bolsa'],['_apato','s','sapato'],['ma_ã','ç','maçã'],['ca_ula','ç','caçula'],['a_úcar','ç','açúcar'],['cabe_a','ç','cabeça'],['palha_o','ç','palhaço'],['len_ol','ç','lençol'],['_ebola','c','cebola'],['_inema','c','cinema'],['_idade','c','cidade'],['_ereja','c','cereja'],['alfa_e','c','alface'],['va_ina','c','vacina']]},
 'R ou RR?':{ops:['r','rr'],w:[['te_a','rr','terra'],['cacho_o','rr','cachorro'],['to_e','rr','torre'],['ga_afa','rr','garrafa'],['a_oz','rr','arroz'],['ba_iga','rr','barriga'],['ma_om','rr','marrom'],['ba_ata','r','barata'],['gi_afa','r','girafa'],['pi_ata','r','pirata'],['co_oa','r','coroa'],['pa_ede','r','parede'],['tesou_a','r','tesoura'],['cade_a','r','cadeira']]},
 'G ou J?':{ops:['g','j'],w:[['_irafa','g','girafa'],['_elo','g','gelo'],['_ente','g','gente'],['_eito','j','jeito'],['_iló','j','jiló'],['can_ica','j','canjica'],['laran_a','j','laranja'],['gara_em','g','garagem'],['ti_ela','g','tigela'],['su_eira','j','sujeira'],['berin_ela','j','berinjela'],['pá_ina','g','página'],['reló_io','g','relógio'],['_anela','j','janela']]},
 'X ou CH?':{ops:['x','ch'],w:[['_ícara','x','xícara'],['_uva','ch','chuva'],['pei_e','x','peixe'],['cai_a','x','caixa'],['_ave','ch','chave'],['mo_ila','ch','mochila'],['li_o','x','lixo'],['bi_o','ch','bicho'],['_inelo','ch','chinelo'],['en_ada','x','enxada'],['_adrez','x','xadrez'],['_ocolate','ch','chocolate'],['abaca_i','x','abacaxi'],['ca_orro','ch','cachorro']]},
 'M ou N antes de consoante?':{ops:['m','n'],w:[['ca_po','m','campo'],['te_po','m','tempo'],['bo_ba','m','bomba'],['so_bra','m','sombra'],['lâ_pada','m','lâmpada'],['e_pada','m','empada'],['se_pre','m','sempre'],['u_bigo','m','umbigo'],['ca_to','n','canto'],['po_te','n','ponte'],['ba_co','n','banco'],['mu_do','n','mundo'],['ci_to','n','cinto'],['ve_to','n','vento']]}
};
for(const [nome,o] of Object.entries(ORT))addP('Ortografia',nome,110,()=>{const [w,a,full]=pick(o.w);return{t:'e',q:w,a,ops:o.ops,h:'Qual completa a palavra?',sol:full}});
const ACE=['café','sofá','árvore','lâmpada','ônibus','pássaro','xícara','médico','família','música','número','matemática','relógio','jacaré','você','três','país','saúde','fácil','difícil','açúcar','avião','coração'];
const tira=s=>s.normalize('NFD').replace(/[̀-̂̃]/g,'').normalize('NFC');
function erraAcento(w){const b=tira(w);const vs=[...b].map((c,i)=>'aeiou'.includes(c)?i:-1).filter(i=>i>=0);const certo=[...w].findIndex((c,i)=>c!==b[i]);const outros=vs.filter(i=>i!==certo);if(!outros.length)return b+'h';const i=pick(outros),m={a:'á',e:'é',i:'í',o:'ó',u:'ú'};return b.slice(0,i)+m[b[i]]+b.slice(i+1)}
addP('Ortografia','Acentuação: qual está escrita certo?',100,()=>{const w=pick(ACE);let e2=erraAcento(w);if(e2===w||e2===tira(w))e2=tira(w)+'s';return{t:'e',q:'Qual está escrita certo?',a:w,ops:shuf([...new Set([w,tira(w),e2])])}});
const SIN=[['feliz','contente'],['bonito','belo'],['rápido','veloz'],['começar','iniciar'],['casa','lar'],['grande','enorme'],['pequeno','miúdo'],['longe','distante'],['perto','próximo'],['morar','residir'],['alegria','felicidade'],['medo','pavor'],['bravo','zangado'],['calmo','tranquilo'],['esperto','inteligente'],['achar','encontrar'],['triste','tristonho'],['falar','conversar']];
addP('Palavras','Sinônimos: mesmo sentido',100,()=>{const [a,b]=pick(SIN);return escolha('O que quer dizer o mesmo que "'+a+'"?',b,SIN.map(x=>x[1]))});
const ANT=[['alto','baixo'],['quente','frio'],['cheio','vazio'],['claro','escuro'],['rápido','lento'],['grande','pequeno'],['rico','pobre'],['abrir','fechar'],['entrar','sair'],['dia','noite'],['forte','fraco'],['novo','velho'],['limpo','sujo'],['alegre','triste'],['perto','longe'],['subir','descer'],['ganhar','perder'],['começo','fim'],['duro','mole'],['muito','pouco']];
addP('Palavras','Antônimos: sentido contrário',100,()=>{const [a,b]=pick(ANT);return escolha('Qual é o contrário de "'+a+'"?',b,ANT.map(x=>x[1]))});
const CLS={'substantivo (nome)':['mesa','cachorro','escola','cidade','árvore','amigo','livro','janela','bola','sapato'],'adjetivo (característica)':['bonito','feliz','alto','azul','rápido','gelado','cansado','inteligente','macio','barulhento'],'verbo (ação)':['correr','comer','estudar','pular','cantar','dormir','escrever','brincar','nadar','desenhar']};
addP('Gramática','Substantivo, adjetivo ou verbo?',110,()=>{const k=pick(Object.keys(CLS)),w=pick(CLS[k]);return{t:'e',q:'"'+w+'" é…',a:k,ops:Object.keys(CLS)}});
const TEMPO=[['Ontem eu brinquei no parque.','passado'],['Amanhã nós vamos viajar.','futuro'],['Agora ela estuda na sala.','presente'],['Semana passada choveu muito.','passado'],['Hoje o sol está forte.','presente'],['No ano que vem eu farei dez anos.','futuro'],['O gato dorme no sofá.','presente'],['Eles chegaram cedo.','passado'],['Depois da aula, vou jogar bola.','futuro'],['Meu pai trabalha de manhã.','presente'],['Nós comemos pizza ontem à noite.','passado'],['Vocês vão gostar do filme.','futuro'],['A professora explicou a lição.','passado'],['Eu gosto de ler gibi.','presente'],['O avião vai sair às dez.','futuro']];
addP('Gramática','Passado, presente ou futuro?',110,()=>{const [f,t]=pick(TEMPO);return{t:'e',q:f,a:t,ops:['passado','presente','futuro'],longo:true}});
const CONC=[['Os meninos ___ bola.','jogam','joga'],['A menina ___ muito bem.','canta','cantam'],['Nós ___ na mesma escola.','estudamos','estuda'],['Eu ___ feliz hoje.','estou','está'],['As flores ___ bonitas.','estão','está'],['O cachorro ___ alto.','late','latem'],['Vocês ___ cedo?','acordam','acorda'],['Meus avós ___ no interior.','moram','mora'],['A turma ___ para o passeio.','saiu','saíram'],['Tu ___ o caminho?','sabes','sabe'],['Os pássaros ___ no céu.','voam','voa'],['Ela e eu ___ amigas.','somos','são'],['O time ___ o jogo.','ganhou','ganharam'],['As crianças ___ no pátio.','brincam','brinca']];
addP('Gramática','Concordância: qual combina?',120,()=>{const [f,c,e]=pick(CONC);return{t:'e',q:f,a:c,ops:shuf([c,e]),longo:true}});
const PONT=[['Que horas são','?'],['Que bolo gostoso','!'],['Hoje está calor','.'],['Você vem amanhã','?'],['Cuidado com o degrau','!'],['Meu nome é Ana','.'],['Onde você mora','?'],['Que susto','!'],['A aula começa às oito','.'],['Quantos anos você tem','?'],['Parabéns pelo gol','!'],['O céu está nublado','.']];
addP('Gramática','Pontuação: qual sinal?',90,()=>{const [f,s]=pick(PONT);return{t:'e',q:f+' __',a:s,ops:['.','?','!'],longo:true}});
const FRA=['O gato subiu no telhado','Eu gosto de comer pipoca','A menina leu um livro','Nós vamos à escola de ônibus','Meu irmão joga futebol','A chuva molhou a roupa','O cachorro correu atrás da bola','Minha mãe fez um bolo','O sol nasce de manhã','Os pássaros cantam na árvore','A professora abriu a janela','Eu escovo os dentes todo dia'];
addP('Frases','Monte a frase',150,()=>{const f=pick(FRA),w=f.split(' ');let t=shuf(w);return{t:'m',q:'Monte a frase',tiles:t,a:f,sep:' '}});
const TXT=[
 ['Lia tem um cachorro chamado Bolinha. Todo dia, depois da escola, ela leva Bolinha para passear na praça. Ele adora correr atrás dos pombos.',[['Qual é o nome do cachorro?','Bolinha',['Lia','Pombo']],['Quando Lia leva o cachorro para passear?','depois da escola',['de manhã cedo','à noite']]]],
 ['Pedro plantou um pé de feijão num copinho. Ele regou a planta todos os dias. Depois de uma semana, apareceram as primeiras folhas.',[['O que Pedro plantou?','feijão',['milho','flor']],['Quanto tempo levou para aparecer as folhas?','uma semana',['um dia','um mês']]]],
 ['No sábado, a família de Bia foi à praia. O mar estava calmo e a água, quentinha. Bia fez um castelo de areia com o primo.',[['Aonde a família foi?','à praia',['ao parque','ao cinema']],['O que Bia fez com o primo?','um castelo de areia',['um bolo','uma pipa']]]],
 ['O ônibus da escola atrasou por causa da chuva. Os alunos esperaram embaixo da cobertura. Quando o ônibus chegou, todos entraram rindo.',[['Por que o ônibus atrasou?','por causa da chuva',['porque quebrou','porque o motorista dormiu']],['Onde os alunos esperaram?','embaixo da cobertura',['dentro da sala','no meio da rua']]]],
 ['Vovó Rosa faz o melhor bolo de cenoura da cidade. Aos domingos, os netos chegam cedo para ajudar. O mais novo sempre lambe a colher.',[['Que bolo a vovó faz?','de cenoura',['de chocolate','de milho']],['Em que dia os netos ajudam?','domingo',['sábado','segunda-feira']]]],
 ['Tiago perdeu o boné no recreio. Ele procurou no pátio e na quadra. A merendeira tinha guardado o boné na cozinha.',[['O que Tiago perdeu?','o boné',['a mochila','o lanche']],['Quem guardou o boné?','a merendeira',['a professora','o diretor']]]],
 ['A lagarta comeu muitas folhas e ficou gordinha. Depois, ela se fechou num casulo. Dias depois, saiu de lá uma borboleta colorida.',[['O que a lagarta comia?','folhas',['frutas','flores']],['O que saiu do casulo?','uma borboleta',['um besouro','uma abelha']]]],
 ['Carla queria comprar um livro, mas o dinheiro não dava. Ela juntou moedas no cofrinho por dois meses. No fim, comprou o livro e ainda sobrou troco.',[['O que Carla queria comprar?','um livro',['uma boneca','um tênis']],['Por quanto tempo ela juntou moedas?','dois meses',['dois dias','um ano']]]]
];
addP('Leitura','Leitura: entenda o texto',180,()=>{const [t,qs]=pick(TXT),[q,a,e]=pick(qs);return{t:'e',texto:t,q,a,ops:shuf([a,...e]),longo:true}});

/* ================= INGLÊS ================= */
const ING=[];
const addI=(grupo,n,t,g)=>ING.push({grupo,n,t,g});
const VOC={
 'Cores':[['vermelho','red'],['azul','blue'],['amarelo','yellow'],['verde','green'],['preto','black'],['branco','white'],['laranja (cor)','orange'],['rosa (cor)','pink'],['roxo','purple'],['marrom','brown'],['cinza','gray']],
 'Animais':[['cachorro','dog'],['gato','cat'],['pássaro','bird'],['peixe','fish'],['cavalo','horse'],['vaca','cow'],['porco','pig'],['rato','mouse'],['leão','lion'],['macaco','monkey'],['elefante','elephant'],['coelho','rabbit'],['pato','duck'],['urso','bear'],['cobra','snake']],
 'Família':[['mãe','mother'],['pai','father'],['irmão','brother'],['irmã','sister'],['avó','grandmother'],['avô','grandfather'],['filho','son'],['filha','daughter'],['tio','uncle'],['tia','aunt'],['primo','cousin'],['bebê','baby']],
 'Comida':[['água','water'],['pão','bread'],['leite','milk'],['maçã','apple'],['arroz','rice'],['feijão','beans'],['ovo','egg'],['queijo','cheese'],['carne','meat'],['suco','juice'],['bolo','cake'],['sorvete','ice cream'],['frango','chicken']],
 'Escola e casa':[['livro','book'],['caneta','pen'],['lápis','pencil'],['mesa','table'],['cadeira','chair'],['porta','door'],['janela','window'],['cama','bed'],['casa','house'],['escola','school'],['professor','teacher'],['mochila','backpack'],['caderno','notebook']],
 'Dias da semana':[['segunda-feira','Monday'],['terça-feira','Tuesday'],['quarta-feira','Wednesday'],['quinta-feira','Thursday'],['sexta-feira','Friday'],['sábado','Saturday'],['domingo','Sunday']],
 'Meses':[['janeiro','January'],['fevereiro','February'],['março','March'],['abril','April'],['maio','May'],['junho','June'],['julho','July'],['agosto','August'],['setembro','September'],['outubro','October'],['novembro','November'],['dezembro','December']],
 'Verbos':[['comer','eat'],['beber','drink'],['correr','run'],['dormir','sleep'],['ler','read'],['escrever','write'],['falar','speak'],['ouvir','listen'],['ver','see'],['brincar / jogar','play'],['nadar','swim'],['cantar','sing'],['andar','walk'],['pular','jump'],['estudar','study'],['trabalhar','work']],
 'Opostos':[['grande','big'],['pequeno','small'],['quente','hot'],['frio','cold'],['feliz','happy'],['triste','sad'],['rápido','fast'],['devagar','slow'],['velho','old'],['novo','new'],['alto','tall'],['aberto','open'],['fechado','closed'],['bom','good'],['ruim','bad']]
};
for(const [tema,lista] of Object.entries(VOC))addI('Vocabulário',tema,90,()=>{const [pt,en]=pick(lista);return Math.random()<.65?escolha('Como se diz "'+pt+'" em inglês?',en,lista.map(x=>x[1]),3):escolha('O que quer dizer "'+en+'"?',pt,lista.map(x=>x[0]),3)});
const NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const DEZ=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const numEn=n=>n<=20?NUM[n]:DEZ[Math.floor(n/10)]+(n%10?'-'+NUM[n%10]:'');
addI('Números','Números de 0 a 20',80,()=>{const n=R(0,20);return{q:numEn(n),a:n,h:'Escreva o número'}});
addI('Números','Números até 100',90,()=>{const n=R(21,99);return{q:numEn(n),a:n,h:'Escreva o número'}});
const SOLETRA=[['gato','cat'],['cachorro','dog'],['sol','sun'],['livro','book'],['casa','house'],['vermelho','red'],['azul','blue'],['mãe','mother'],['pai','father'],['água','water'],['escola','school'],['maçã','apple'],['peixe','fish'],['verde','green'],['leite','milk'],['mesa','table'],['porta','door'],['amigo','friend'],['feliz','happy'],['grande','big']];
addI('Escrita','Escreva a palavra em inglês',150,()=>{const [pt,en]=pick(SOLETRA);return{t:'d',q:'Escreva em inglês: '+pt,a:en,h:'Use o teclado'}});
const BE=[['I ___ happy.','am'],['She ___ a teacher.','is'],['They ___ my friends.','are'],['We ___ at school.','are'],['He ___ tall.','is'],['You ___ my sister.','are'],['It ___ a big dog.','is'],['I ___ ten years old.','am'],['The cats ___ black.','are'],['My mother ___ a doctor.','is'],['Tom and I ___ brothers.','are'],['The book ___ on the table.','is']];
addI('Gramática','Verb to be: am, is ou are?',100,()=>{const [f,a]=pick(BE);return{t:'e',q:f,a,ops:['am','is','are'],longo:true}});
const PRON=[['Maria','she'],['Pedro','he'],['o cachorro','it'],['os meninos','they'],['João e eu','we'],['você','you'],['a escola','it'],['minhas amigas','they'],['meu pai','he'],['minha avó','she']];
addI('Gramática','Pronomes: he, she, it, we, they',90,()=>{const [p,a]=pick(PRON);return{t:'e',q:p+' → ?',a,ops:['he','she','it','we','they','you']}});
const PLI=[['cat','cats',['cates','caties']],['box','boxes',['boxs','boxies']],['baby','babies',['babys','babyes']],['child','children',['childs','childes']],['man','men',['mans','manes']],['woman','women',['womans','womanes']],['foot','feet',['foots','footes']],['tooth','teeth',['tooths','toothes']],['mouse','mice',['mouses','mousies']],['bus','buses',['buss','busies']],['city','cities',['citys','cityes']],['toy','toys',['toies','toyes']],['leaf','leaves',['leafs','leafes']],['dish','dishes',['dishs','dishies']]];
addI('Gramática','Plural em inglês',100,()=>{const [s,p,e]=pick(PLI);return{t:'e',q:'one '+s+' → two ?',a:p,ops:shuf([p,...e])}});
const THERE=[['___ a cat on the bed.','There is'],['___ two books on the table.','There are'],['___ many people in the park.','There are'],['___ a bank near my house.','There is'],['___ three apples in the box.','There are'],['___ an egg in the fridge.','There is'],['___ some kids in the pool.','There are'],['___ a big tree in the garden.','There is']];
addI('Gramática','There is ou There are?',100,()=>{const [f,a]=pick(THERE);return{t:'e',q:f,a,ops:['There is','There are'],longo:true}});
const PRES=[['She ___ soccer. (play)','plays',['play','playing']],['He ___ TV every day. (watch)','watches',['watchs','watch']],['I ___ pizza. (like)','like',['likes','liking']],['They ___ to school by bus. (go)','go',['goes','gos']],['My sister ___ to school early. (go)','goes',['go','gos']],['He ___ a new bike. (have)','has',['have','haves']],['The bird ___ high. (fly)','flies',['flys','fly']],['We ___ lunch at noon. (eat)','eat',['eats','eating']],['My dad ___ in a bank. (work)','works',['work','workes']],['The baby ___ a lot. (cry)','cries',['crys','cry']]];
addI('Gramática','Presente: com ou sem -s?',120,()=>{const [f,a,e]=pick(PRES);return{t:'e',q:f,a,ops:shuf([a,...e]),longo:true}});
const PAST=[['play','played',['plaied','playt']],['watch','watched',['watcht','watchd']],['go','went',['goed','gone']],['eat','ate',['eated','eaten']],['see','saw',['seed','seen']],['have','had',['haved','has']],['do','did',['doed','done']],['buy','bought',['buyed','boughted']],['run','ran',['runned','runed']],['write','wrote',['writed','written']],['study','studied',['studyed','studed']],['make','made',['maked','makeed']],['come','came',['comed','come']],['take','took',['taked','taken']],['drink','drank',['drinked','drunk']],['sleep','slept',['sleeped','sleept']]];
addI('Gramática','Passado dos verbos',110,()=>{const [v,a,e]=pick(PAST);return{t:'e',q:'Passado de "'+v+'"',a,ops:shuf([a,...e])}});
const FRI=['I like to play soccer','She is my best friend','We go to school by bus','They are watching TV','My cat is very small','He has two brothers','I live in a big city','Can you help me','What is your name','Where do you live'];
addI('Frases','Monte a frase em inglês',150,()=>{const f=pick(FRI),w=f.split(' ');return{t:'m',q:'Monte a frase',tiles:shuf(w),a:f,sep:' '}});
const QA=[['How are you?',"I'm fine, thank you."],["What's your name?",'My name is Ana.'],['How old are you?',"I'm ten years old."],['Where are you from?',"I'm from Brazil."],['What time is it?',"It's three o'clock."],['Do you like pizza?','Yes, I do.'],['Can you swim?','Yes, I can.'],["What's your favorite color?",'My favorite color is blue.'],['Do you have a pet?','Yes, I have a dog.']];
addI('Conversa','Perguntas e respostas',120,()=>{const [q,a]=pick(QA);return escolha(q,a,QA.map(x=>x[1]),3,{longo:true,h:'Qual é a melhor resposta?'})});

/* pontos do teste de nivelamento */
const marcos=(L,passo)=>{const m=[];for(let i=0;i<L.length;i+=passo)m.push(i);return m};
G.MATERIAS={
 mat:{nome:'Matemática',D:MAT,MARCOS:[0,5,10,12,20,22,24,26,28,30,32,34,40,42,44,48,51,53,55,58,61,64,67,70]},
 por:{nome:'Português',D:POR,MARCOS:marcos(POR,2)},
 ing:{nome:'Inglês',D:ING,MARCOS:marcos(ING,2)}
};
G.MATERIAS.mat.MARCOS=G.MATERIAS.mat.MARCOS.filter(i=>i<MAT.length);
})(window);
