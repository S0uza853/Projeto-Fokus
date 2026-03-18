const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt= document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const startPauseBt = document.querySelector('#start-pause')
const musicaFocoInput = document.querySelector('#alternar-musica')
const iniciarOuPausarBt = document.querySelector('#start-pause')
const tempoNaTela = document.querySelector('#timer')
const iniciarOuPausarBtIcone = document.querySelector(".app__card-primary-butto-icon") 

const musica = new Audio('/sons/luna-rise-part-one.mp3');
const audioPlay = new Audio('/sons/play.wav')
const audioPause = new Audio('/sons/pause.mp3')
const audioTempoFinalizado = new Audio('/sons/beep.mp3')

musica.loop = true

let tempoDecorridoEmSegundos = 30
let intervaloId = null

musicaFocoInput.addEventListener('change', ()=>{
    if (musica.paused) {
        musica.play()
    }else{
        musica.pause()
    }
})

focoBt.addEventListener('click', ()=>{
    tempoDecorridoEmSegundos = 1500
    alterarContexto('foco')
    focoBt.classList.add('active')
})

curtoBt.addEventListener('click', ()=> {
    tempoDecorridoEmSegundos = 300
    alterarContexto('descanso-curto')
    curtoBt.classList.add('active')
})

longoBt.addEventListener('click', ()=> {
    tempoDecorridoEmSegundos = 900
    alterarContexto('descanso-longo')
    longoBt.classList.add('active')
})

//para facilitar a leitura do código e, para evitar linhas de codigos repetidas, é necessario a criação de uma função que faça essa refatoração

function alterarContexto(contexto){
    mostrarTempo()
    botoes.forEach(function (contexto){
        contexto.classList.remove('active')
    });
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `imagens/${contexto}.png`)

    switch (contexto) {
        case "foco":
            titulo.innerHTML= `
            Otimize sua produtividade,<br>
            <strong class="app__title-strong">mergulhe no que importa.</strong>`
        break;

        case "descanso-curto":
            titulo.innerHTML = `
            Que tal dar uma respirada?<strong class="app__title-strong"> Faça uma pausa curta!</strong>`
        break;

        case "descanso-longo":
            titulo.innerHTML= `
            Hora de voltar à superfície. <strong class="app__title-strong">Faça uma pausa longa.</strong>`
        default:
        break;
    }
}

const contagemRegressiva = () =>{
    if (tempoDecorridoEmSegundos <= 0) {
        //audioTempoFinalizado.play()
        zerar()
        const focoAtivo = html.getAttribute('data-contexto') == 'foco'
        console.log(focoAtivo)
        if (focoAtivo) {
            const evento = new CustomEvent ('FocoFinalizado')
            document.dispatchEvent(evento)
        }
        alert('Tempo finalisado')
        return
    }
    tempoDecorridoEmSegundos -= 1;
    mostrarTempo()
}

startPauseBt.addEventListener('click', iniciarOuPausar)

function iniciarOuPausar (){
    if(intervaloId){
        zerar()
        audioPause.play()
        return
    }
    audioPlay.play()
    intervaloId = setInterval(contagemRegressiva, 1000)
    iniciarOuPausarBt.textContent = "Pausar"
    iniciarOuPausarBtIcone.setAttribute('src', `/imagens/pause.png`)
}

function zerar() {
    clearInterval(intervaloId) 
    iniciarOuPausarBt.textContent = "Começar"
    iniciarOuPausarBtIcone.setAttribute('src', `/imagens/play_arrow.png`)
    intervaloId = null
}

function mostrarTempo(){
    const tempo = new Date (tempoDecorridoEmSegundos * 1000)
    const tempoFormatado = tempo.toLocaleString('pt-br', {minute:"2-digit", second:'2-digit'})
    tempoNaTela.innerHTML = `${tempoFormatado}`
}

mostrarTempo()