// Array donde guardamos las inscripciones
let listaInscripciones = []
let indiceEdicion = null

// Referencias a elementos del DOM
const inputNombre = document.getElementById("nombrePersona")
const selectActividad = document.getElementById("actividadSeleccionada")
const botonGuardar = document.getElementById("botonGuardar")
const tabla = document.getElementById("cuerpoTablaInscripciones")

// Evento botón
botonGuardar.addEventListener("click", guardarInscripcion)

function guardarInscripcion() {
    const nombre = inputNombre.value.trim()
    const actividad = selectActividad.value
    const turnoSeleccionado = document.querySelector("input[name='turnoActividad']:checked")

    // Validación
    if (nombre === "" || actividad === "" || !turnoSeleccionado) {
        alert("Todos los campos son obligatorios")
        return
    }

    const inscripcion = {
        nombre: nombre,
        actividad: actividad,
        turno: turnoSeleccionado.value
    }

    // Crear o editar
    if (indiceEdicion === null) {
        listaInscripciones.push(inscripcion)
    } else {
        listaInscripciones[indiceEdicion] = inscripcion
        indiceEdicion = null
    }

    limpiarFormulario()
    mostrarInscripciones()
}

// Mostrar en tabla
function mostrarInscripciones() {
    tabla.innerHTML = ""

    listaInscripciones.forEach((item, index) => {
        tabla.innerHTML += `
        <tr>
            <td>${item.nombre}</td>
            <td>${item.actividad}</td>
            <td>${item.turno}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editar(${index})">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="borrar(${index})">Borrar</button>
            </td>
        </tr>
        `
    })
}

// Borrar
function borrar(index) {
    listaInscripciones.splice(index, 1)
    mostrarInscripciones()
}

// Editar
function editar(index) {
    const item = listaInscripciones[index]

    inputNombre.value = item.nombre
    selectActividad.value = item.actividad

    document.querySelectorAll("input[name='turnoActividad']").forEach(radio => {
        radio.checked = (radio.value === item.turno)
    })

    indiceEdicion = index
}

// Limpiar formulario
function limpiarFormulario() {
    inputNombre.value = ""
    selectActividad.value = ""

    document.querySelectorAll("input[name='turnoActividad']").forEach(radio => {
        radio.checked = false
    })
}