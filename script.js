//telas
const menu = document.getElementById('menu')
const Jogo = document.getElementById('Jogo')
const telaperteu = document.getElementById('telaperteu')
const telaDeTutorial = document.getElementById('telaDeTutorial')
//variavel
let pontuacao = 0

let numeroPonto = 0;
let recorde = Number(localStorage.getItem("Recorde:")) || 0
let  Recorde= document.getElementById('recorde');
let  tepRe= document.getElementById('tepRe');
Recorde.innerHTML = "Recorde:"+recorde
tepRe.innerHTML = "Recorde:"+recorde
let pontu = document.getElementById('ponto');
let pont = document.getElementById('pontuacao')
let PalavrasAcertado = 0;
let pacert = document.getElementById('pacert');
let PalavrasErradas = 0;
let paerr = document.getElementById('paerr');

pont.innerHTML = "pontuação:"+pontuacao
pontu.innerHTML = "ponto:"+numeroPonto
pacert.innerHTML = "Palavras acertado:"+PalavrasAcertado;
paerr.innerHTML = "Palavras erradas:"+PalavrasErradas;

const palavra = document.getElementById('palavra');

let contagem = 30;
let contado = document.getElementById('contado');
contado.innerHTML = contagem;
//função
function Tutorial() {
    ponto = 0
    if (tempo) {
        clearInterval(tempo);
    }
    recet()
    menu.style.display = "none" //block
    Jogo.style.display = "none"
    telaperteu.style.display = "none"
    messagem.style.display = "none"
    telaDeTutorial.style.display = "flex"
}
let aleatorio;
function gerapalavra() {
    let listaDePalavra = ["694172","escrever", "pneumoultramicrosco","sol","lua","mar","rio","céu","flor","casa","porta","janela","mesa",
"cadeira","livro","caneta","papel","escola","professor","aluno","cidade","bairro","rua",
"carro","ônibus","avião","bicicleta","moto","estrada","ponte","praça","parque","jardim",
"árvore","folha","raiz","tronco","fruto","semente","terra","água","fogo","ar",
"vento","chuva","tempestade","nuvem","raio","trovão","calor","frio","verão","inverno",
"primavera","outono","tempo","dia","noite","manhã","tarde","hora","minuto","segundo",
"amigo","amizade","amor","família","pai","mãe","irmão","irmã","filho","filha",
"trabalho","emprego","dinheiro","banco","loja","mercado","produto","compra","venda","preço",
"comida","bebida","água","suco","café","leite","pão","arroz","feijão","carne",
"frango","peixe","salada","legume","fruta","banana","maçã","laranja","uva","abacaxi",
"computador","teclado","mouse","monitor","internet","site","programa","código","sistema","rede",
"jogo","nível","fase","ponto","placar","vitória","derrota","empate","jogador","time",
"bola","campo","gol","partida","torcida","estádio","treino","técnico","campeonato","liga",
"história","geografia","matemática","ciência","biologia","química","física","arte","música","teatro",
"filme","série","ator","atriz","diretor","roteiro","cena","imagem","som","efeito",
"polícia","hospital","médico","enfermeiro","paciente","remédio","doença","cura","saúde","exame",
"viagem","turismo","hotel","pousada","reserva","passagem","destino","origem","mapa","guia",
"idioma","palavra","frase","texto","leitura","escrita","fala","ouvido","voz","som",
"energia","força","movimento","velocidade","distância","tempo","massa","peso","altura","largura",
"profissão","engenheiro","médico","professor","advogado","programador","designer","motorista","vendedor","gerente",
"empresa","negócio","projeto","plano","meta","objetivo","resultado","processo","sistema","controle",
"segurança","risco","perigo","alerta","aviso","proteção","defesa","ataque","estratégia","tática",
"natureza","animal","cachorro","gato","pássaro","peixe","inseto","floresta","selva","deserto",
"oceano","continente","país","estado","cidade","capital","fronteira","território","região","zona",
"extraordinário","incrivelmente","desenvolvimento","responsabilidade","característica","possibilidade","conhecimento","aprendizado","transformação","comunicação",
"internacional","nacionalidade","diversidade","criatividade","produtividade","organização","planejamento","gerenciamento","investimento","oportunidade",
"tecnologia","inovação","inteligência","artificial","computação","algoritmo","programação","desempenho","eficiência","otimização",
"velocidade","processamento","armazenamento","memória","dispositivo","interface","aplicativo","plataforma","digital","virtual",
"realidade","experiência","interação","usuário","navegação","visualização","estrutura","arquitetura","desenvolvedor","engenharia",
]; 
    
    aleatorio = listaDePalavra[Math.floor(Math.random() * listaDePalavra.length)];
    palavra.innerHTML = aleatorio
    document.getElementById("inputEscrever").placeholder = aleatorio;
}
let messagem = document.getElementById('mess')
//função
let ponto = 0;
function ok() {
    let inputEscrever = document.getElementById('inputEscrever');
    let inputvalor = inputEscrever.value.trim()
    if (inputvalor == ""){
        messagem.textContent = "voce não escrevel nada."
        messagem.style.color = "red"
    }else if (inputvalor == aleatorio) {
        gerapalavra()
        ++ponto
        ++PalavrasAcertado;
        pacert.innerHTML = "Palavras acertado:"+PalavrasAcertado;

        if (ponto == 5) {
            ponto = 0
            ++pontuacao
            ++numeroPonto
            if (pontuacao > recorde) {
                recorde = pontuacao;
                localStorage.setItem("recorde", recorde);
                Recorde.innerHTML = "Recorde: " + recorde;
                tepRe.innerHTML = "Recorde:"+recorde;
            }
            Recorde.innerHTML = "Recorde:"+recorde
            pont.innerHTML = "pontuação:"+pontuacao
            pontu.innerHTML = "ponto:"+numeroPonto
            if (numeroPonto >=0 && numeroPonto<=9) {
                contagem = 30;
                contado.innerHTML = contagem;
            } else if (numeroPonto >=10 && numeroPonto<=24) {
                contagem = 20;
                contado.innerHTML = contagem;
            } else if (numeroPonto >=25 && numeroPonto<=39) {
                contagem = 15;
                contado.innerHTML = contagem;
            } else if (numeroPonto >=40) {
               contagem = 10;
               contagem.innerHTML = contagem;
            }
        }
        messagem.textContent = "palavra certa"
        messagem.style.color = "green"
        //Xp
        const listaDeXp = document.getElementById('listaDepx');
        const msg = document.createElement("ul");
        msg.style.color = "green"
        msg.classList.add("XP");
        msg.innerText = "1XP";
        listaDeXp.appendChild(msg);

        setTimeout(() => {
            msg.classList.add("sumir");
        }, 1000);
        setTimeout(() => {
            msg.remove();
        }, 1500);
    } else {
        ++PalavrasErradas;
        paerr.innerHTML = "Palavras erradas:"+PalavrasErradas;
        
        messagem.textContent = "palavra errada"
        messagem.style.color = "red"
    }
    inputEscrever.value = ""
}
let botãoOK = document.getElementById('botãoOK');
botãoOK.onclick = () => {
    ok()
}
    document.addEventListener("keydown", function(event) {
    if (event.key == "Enter"){
        ok()
    }
});
function carregarSite() {
    ponto = 0
    if (tempo) {
        clearInterval(tempo);
    }
    recet()
    menu.style.display = "block" //block
    Jogo.style.display = "none"
    telaperteu.style.display = "none"
    messagem.style.display = "none"
    telaDeTutorial.style.display = "none"
}
function copiar() {
    let chvepix = "6b55101a-ef13-4796-b1b1-ef045d4792c0";

    navigator.clipboard.writeText(chvepix)
        .then(() => {
           alert("Chave Pix Copiado!")
        });
}
let tempo;
function jogoinicia() {
    recet()
    ponto = 0
    gerapalavra()
    tempo =setInterval(() => {
        --contagem
        contado.innerHTML = contagem;
        if (contagem <=0) {
            contagem = 0
            contado.innerHTML = contagem;
                
            if (tempo) {
                clearInterval(tempo);
            } 
            ponto = 0
            menu.style.display = "none";
            telaperteu.style.display = "block";
            Jogo.style.display = "none";
            messagem.style.display = "none"
            telaDeTutorial.style.display = "none"
        }
    }, 1000);
    menu.style.display = "none";
    telaperteu.style.display = "none";
    Jogo.style.display = "block";
    messagem.style.display = "block"
    telaDeTutorial.style.display = "none"
}
function recet() {
    ponto:0;
    pontuacao = 0;
    numeroPonto = 0;
    PalavrasAcertado = 0;
    PalavrasErradas = 0;

   pont.innerHTML = "pontuação:"+pontuacao;
   pontu.innerHTML = "ponto:"+numeroPonto;
   pacert.innerHTML = "Palavras acertado:"+PalavrasAcertado;
   paerr.innerHTML = "Palavras erradas:"+PalavrasErradas;
   contagem = 30;
   contado.innerHTML = contagem;
}