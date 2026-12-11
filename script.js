
let pontosJogador = 0;
let pontosComputador = 0;

function jogar(escolhaJogador) {
    let jogador = document.getElementById('jogador');
    let computador = document.getElementById('computador');
    let mensagem = document.getElementById('mensagem');


    // Opções disponíveis
    const opcoes = ['pedra', 'papel', 'tesoura'];

    // Computador escolhe aleatoriamente uma das 3 opções
    const escolhaComputador = opcoes[
        Math.floor(Math.random() * 3)
    ];

    let resultado = '';

    // Verificando o resultado
    if (escolhaJogador === escolhaComputador) {

        resultado.textContent = 'Empate!';
        resultado.style.color ='blue';

    } 
    
    else if (
        (escolhaJogador === 'pedra' && escolhaComputador === 'tesoura') ||
        (escolhaJogador === 'papel' && escolhaComputador === 'pedra') ||
        (escolhaJogador === 'tesoura' && escolhaComputador === 'papel')){

        resultado = 'Você venceu!';
        pontosJogador++;
    } 

    else {

        resultado = 'Computador venceu!';
        pontosComputador++;

    }

    // Exibindo as escolhas
    
    jogador.textContent = 'Você: ' + escolhaJogador;
    computador.textContent = 'Computador: ' + escolhaComputador;

    // Exibindo o resultado
    mensagem.textContent = resultado;

    // Atualizando o placar
    document.getElementById('pontosJogador').textContent = pontosJogador;

    document.getElementById('pontosComputador').textContent = pontosComputador;
}

// Reiniciar o jogo
function reiniciar() {

    pontosJogador = 0;
    pontosComputador = 0;

    document.getElementById('jogador').textContent = 'Você: -';
    document.getElementById('computador').textContent = 'Computador: -';

    document.getElementById('mensagem').textContent = 'Faça sua escolha!';

    document.getElementById('pontosJogador').textContent = 0;
    document.getElementById('pontosComputador').textContent = 0;
}
