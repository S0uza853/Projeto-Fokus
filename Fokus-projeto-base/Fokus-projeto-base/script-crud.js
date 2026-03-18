//encontrar eselecionar o botão de adicionar tarefa//
const btnAdicionarTarefa = document.querySelector(".app__button--add-task")

//encontrar e selecionar o botão cancelar da area de texto//
const btnCancelarTarefa = document. querySelector('.app__form-footer__button--cancel')

//encontrar e selecionar a lista de tarefa//
const ListaTarefas = document.querySelector(".app__form-add-task")

//encontrar e selecionar area de texto//
const textArea = document.querySelector(".app__form-textarea")

//encontrar e selecionar seção da lista de tarefa//
const ulTarefas = document.querySelector('.app__section-task-list')

//encontrar e selecionar seção de descrição//
const descricaoTarefa = document.querySelector('.app__section-active-task-description')

//encontrar e selecionar a opção de deletar as tarefas concluidas//
const excluirConcluidas = document.querySelector('#btn-remover-concluidas')
//encontrar e selecionar a opção de deletar todas as tarefas//
const excluirTodas = document.querySelector('#btn-remover-todas')

//criar uma lista de tarefas vazia //
//puxar o item salvo na lical storage (tranformando a string em objeto) ou uma lista vazia//
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let tarefaSelecionada = null
let liTarefaSelecionada = null
//criar uma função que atualiza o nome da tarefa//
function atualizarTarefas () {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

//criar uma função que cria elementos em HTML para exibir a tarefa salva na lista(LI, SVG, P, BUTTON(com imagem)//
function criarListaDeTarefa(tarefa) {
    const li = document.createElement('li')
    li.classList.add('app__section-task-list-item')

    const svg = document.createElement('svg')
    svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z"
            fill="#01080E"></path>
        </svg>`

    const p = document.createElement('p')
    p.innerHTML = tarefa.descricao
    p.classList.add('app__section-task-list-item-description')

    const botao = document.createElement('button')
    botao.classList.add('app_button-edit') 
    
    //criar um evento de click na imagem que permite alterar e/ou limitar nome da tarefa//
    botao.onclick = () => {
        const novoTitulo = prompt('Qual será o nome da tarefa?')
        if(novoTitulo){
            p.textContent = novoTitulo
            tarefa.descricao = novoTitulo
            atualizarTarefas()
        }
    }

    const imagemBotao = document.createElement('img')
    imagemBotao.setAttribute('src', '/imagens/edit.png')
    botao.append(imagemBotao)    

    //adicionar ao elemento 'LI' os outros elementos
    li.append(svg)
    li.append(p)
    li.append(botao)

    //criar um 'if' que indique se a tarefa selecionada já esta completa//
    if (tarefa.completa) {
        li.classList.add('app__section-task-list-item-complete')
        botao.setAttribute('disabled','disabled')
    } else{
        //adicionar tarefa à lista de tarefas em andamento e adicionar a classe de tarefa ativa(deixar apenas a tarefa selecionada com a classe)//
        li.onclick =() => {
        
            document.querySelectorAll('.app__section-task-list-item-active')
            .forEach(elemento => {
             elemento.classList.remove('app__section-task-list-item-active')
            })
            
            if (tarefaSelecionada == tarefa) {
                descricaoTarefa.textContent = ''
                tarefaSelecionada = null
                liTarefaSelecionada = null
                return
            }
            liTarefaSelecionada = li
            tarefaSelecionada = tarefa
            descricaoTarefa.textContent = tarefa.descricao
            li.classList.add('app__section-task-list-item-active')
    
            console.log(tarefaSelecionada)
            console.log(liTarefaSelecionada)
        }
    }



    return li

}

//fazer a lista aparecer depois do click//
btnAdicionarTarefa.addEventListener("click", () => {
    ListaTarefas.classList.toggle("hidden")
})

//manipular o botão cancelar da area de texto(limpar o conteudo digitado e esconder o formulario)//
btnCancelarTarefa.addEventListener("click", () => {
    textArea.value = ''
    ListaTarefas.classList.add('hidden')
})

//submeter o texto digitado à lista de tarefas, evitar o comportamento padrão, capturar e transformar o texto em objeto de lista//
ListaTarefas.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const tarefa = {
        descricao: textArea.value
    }
    //enviar objeto de lista para lista(usando a tarefa como parâmetro) e adicionalo à localStorage//
    atualizarTarefas();
    tarefas.push(tarefa)
    //adicionar elementos em HTML sempre que for gerado uma nova tarefa//
    const elementoTarefa = criarListaDeTarefa(tarefa)
    ulTarefas.append(elementoTarefa)
    textArea.value = ''
    ListaTarefas.classList.add('hidden')

})

//chamar a função 'criarListaDeTarefa' para cada elemento da lista 'tarefas' e adiciona-lo a seção de tarefas//
tarefas.forEach(tarefa => {
    const elementoTarefa = criarListaDeTarefa(tarefa)
    ulTarefas.append(elementoTarefa)
});

//criar uma função que mude o 'li' da tarefa para 'completa' utilizando o evento customizado //
document.addEventListener('FocoFinalizado',() => {
    if (tarefaSelecionada && liTarefaSelecionada) {
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active')
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete')
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', 'disabled')
        tarefaSelecionada.completa = true
        atualizarTarefas()
    }
})

//criar uma função que filtre e delete as tarefas concluidas//
const removerTarefas = (somenteConcluidas) => {
    const seletor = somenteConcluidas? '.app__section-task-list-item-complete': '.app__section-task-list-item'
    document.querySelectorAll(seletor).forEach(elemento => {
        elemento.remove()
    })
    tarefas = somenteConcluidas? tarefas.filter(tarefas => !tarefas.completa) : []
    atualizarTarefas()
}

excluirConcluidas.onclick = () => removerTarefas(true)
excluirTodas.onclick = () => removerTarefas(false)