const button = document.querySelector ('.btn-add-task')
const input = document.querySelector ('.input-task')
const listaCompleta = document.querySelector ('.list-tasks')

let valueBox = []

function inputValue () {
    valueBox.push ({
        tarefa: input.value,
        concluida: false
    })

    input.value = ''

    mostrarTarefas ()
}

function mostrarTarefas () {
    let novaLi = ''

    valueBox.forEach((item, position) => {
        novaLi = novaLi + `
            <li class="task ${item.concluida && "done"}">
                <img src="./img/checked.png" alt="checked" onclick = "concluirTarefa (${position})">
                <p>${item.tarefa}</p>
                <img src="./img/trash.png" alt="trash" onclick = "deletarItem(${position})">
            </li>
    `
})

listaCompleta.innerHTML = novaLi

localStorage.setItem('lista', JSON.stringify(valueBox))

}

function concluirTarefa (position) {
    valueBox[position].concluida = !valueBox[position].concluida

    mostrarTarefas ()
}

function deletarItem (position) {
    valueBox.splice (position, 1)
    console.log(position)

    mostrarTarefas ()
}

function recarregarTarefas () {
    const tarefasLocalStorage = localStorage.getItem ('lista')

    if(tarefasLocalStorage) {
        valueBox = JSON.parse(tarefasLocalStorage)
    }
    
    mostrarTarefas ()
}

recarregarTarefas()
button.addEventListener('click', inputValue)