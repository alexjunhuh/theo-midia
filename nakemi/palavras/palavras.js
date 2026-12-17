'use strict';
/* Listas de palavras (escritas por nós) para o caça-palavras e a forca */
window.PALAVRAS={
 'Animais':['cachorro','gato','cavalo','coelho','girafa','elefante','macaco','tartaruga','jacaré','borboleta','galinha','papagaio','tubarão','baleia','formiga','abelha','coruja','leão','zebra','camelo'],
 'Frutas':['banana','maçã','laranja','uva','morango','abacaxi','melancia','manga','goiaba','limão','pera','mamão','caju','acerola','jabuticaba','kiwi','ameixa','cereja','coco','pêssego'],
 'Cores':['vermelho','azul','amarelo','verde','roxo','laranja','rosa','marrom','preto','branco','cinza','dourado','prateado','bege','lilás'],
 'Profissões':['médico','professor','bombeiro','cozinheiro','pedreiro','dentista','motorista','padeiro','policial','enfermeiro','advogado','engenheiro','piloto','carteiro','jardineiro','costureira','veterinário'],
 'Escola':['caderno','lápis','borracha','mochila','régua','tesoura','apontador','estojo','quadro','carteira','recreio','merenda','livro','caneta','cola','globo'],
 'Corpo humano':['cabeça','braço','perna','joelho','cotovelo','ombro','pescoço','barriga','dedo','unha','orelha','nariz','boca','olho','coração','pulmão','cérebro','estômago'],
 'Animals (inglês)':['dog','cat','horse','rabbit','monkey','lion','tiger','elephant','bird','fish','turtle','zebra','snake','mouse','duck','bear'],
 'Colors (inglês)':['red','blue','yellow','green','purple','orange','pink','brown','black','white','gray','gold'],
 'Fruits (inglês)':['apple','banana','orange','grape','lemon','mango','peach','cherry','melon','strawberry','pineapple','coconut']
};
/* tira acento e põe em maiúsculas: JACARÉ → JACARE */
window.limpaPalavra=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
