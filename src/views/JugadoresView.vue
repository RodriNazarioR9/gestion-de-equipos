<template>
  <div class="container mt-4">
    <h1>Gestión de Jugadores</h1>
    <div class="mb-3">
      <button class="btn btn-primary" @click="mostrarFormulario = true">
        Añadir Jugador
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Apellidos</th>
          <th>DNI</th>
          <th>Fecha de Nacimiento</th>
          <th>Dirección</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="jugador in jugadores" :key="jugador.id">
          <td>{{ jugador.id }}</td>
          <td>{{ jugador.nombre }}</td>
          <td>{{ jugador.apellidos }}</td>
          <td>{{ jugador.dni }}</td>
          <td>{{ jugador.fechaNacimiento }}</td>
          <td>{{ jugador.direccion }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editarJugador(jugador)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarBorrado(jugador.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal para el formulario -->
    <div v-if="mostrarFormulario" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ modoEdicion ? 'Editar Jugador' : 'Añadir Jugador' }}</h5>
            <button type="button" class="btn-close" @click="cerrarFormulario"></button>
          </div>
          <div class="modal-body">
            <FormularioJugador :jugador="jugadorSeleccionado" @guardar="guardarJugador" />
          </div>
        </div>
      </div>
    </div>
    <div v-if="mostrarFormulario" class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { obtenerJugadores, agregarJugador, actualizarJugador, borrarJugador } from '@/services/db'
import type { Jugador } from '@/services/db'
import FormularioJugador from '@/components/FormularioJugador.vue'

const jugadores = ref<Jugador[]>([])
const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const jugadorSeleccionado = ref<Jugador | undefined>(undefined)

onMounted(async () => {
  await cargarJugadores()
})

async function cargarJugadores() {
  jugadores.value = await obtenerJugadores()
}

function editarJugador(jugador: Jugador) {
  modoEdicion.value = true
  jugadorSeleccionado.value = { ...jugador }
  mostrarFormulario.value = true
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  modoEdicion.value = false
  jugadorSeleccionado.value = undefined
}

async function guardarJugador(jugador: Jugador | Omit<Jugador, 'id'>) {
  if (import.meta.env.DEV) {
    console.log('El manejador "guardarJugador" ha sido llamado.')
  }
  try {
    // Convert reactive proxy to a plain JavaScript object before storing
    const plainJugador = { ...jugador }

    if ('id' in plainJugador && plainJugador.id) {
      await actualizarJugador(plainJugador as Jugador)
    } else {
      await agregarJugador(plainJugador)
    }
    if (import.meta.env.DEV) {
      console.log('¡Jugador guardado en la BD con éxito!')
    }
    await cargarJugadores()
    if (import.meta.env.DEV) {
      console.log('Datos de jugadores recargados en la vista.')
    }
    cerrarFormulario()
  } catch (error) {
    console.error('Error al guardar el jugador:', error)
    // Specific error for unique constraint
    if (error instanceof DOMException && error.name === 'ConstraintError') {
      alert('Error: El DNI introducido ya existe en la base de datos.')
    } else {
      alert(`Se ha producido un error al guardar el jugador: ${error}`)
    }
  }
}

async function confirmarBorrado(id: number) {
  if (window.confirm('¿Estás seguro de que quieres borrar este jugador?')) {
    await borrarJugador(id)
    await cargarJugadores()
  }
}
</script>