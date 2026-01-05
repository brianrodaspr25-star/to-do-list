const tarea = document.getElementById('input-tarea')
const btnAgregar = document.getElementById('btn-agregar')
const lista = document.getElementById('lista-tareas')

function conectarElemento(li) {

    li.addEventListener('click', function() {
        li.classList.toggle('completada')
        guardarDatos()
    })

    li.addEventListener('contextmenu', function(event) {
        event.preventDefault()
        li.remove()
        guardarDatos()
    })
}

function guardarDatos() {
    localStorage.setItem("mis-tareas", lista.innerHTML)
}

function cargarDatos() {

    const datosGuardados = localStorage.getItem("mis-tareas")

    if (datosGuardados) {
        lista.innerHTML = datosGuardados

        const elementosGuardados = lista.querySelectorAll('li')

        elementosGuardados.forEach(function(li) {
            conectarElemento(li)
        })
    }
}

btnAgregar.addEventListener('click', function() {
    if(tarea.value === "") {
        alert("Escribe algo")
    } else {
        const nuevoLi = document.createElement('li')
        nuevoLi.innerText = tarea.value

        conectarElemento(nuevoLi)

        lista.appendChild(nuevoLi)
        guardarDatos()
        tarea.value = ""
    }
})

cargarDatos()


