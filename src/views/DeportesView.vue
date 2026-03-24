<template>
  <div class="container mt-4">
    <h1>Gestión de Deportes</h1>
    <div class="mb-3">
      <button class="btn btn-primary" @click="mostrarFormulario = true">
        Añadir Deporte
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="deporte in deportes" :key="deporte.id">
          <td>{{ deporte.id }}</td>
          <td>{{ deporte.nombre }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editarDeporte(deporte)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarBorrado(deporte.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal para el formulario -->
    <div v-if="mostrarFormulario" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ modoEdicion ? 'Editar Deporte' : 'Añadir Deporte' }}</h5>
            <button type="button" class="btn-close" @click="cerrarFormulario"></button>
          </div>
          <div class="modal-body">
            <FormularioDeporte :deporte="deporteSeleccionado" @guardar="guardarDeporte" />
          </div>
        </div>
      </div>
    </div>
    <div v-if="mostrarFormulario" class="modal-backdrop fade show"></div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { obtenerDeportes, agregarDeporte, actualizarDeporte, borrarDeporte } from '@/services/db'
import type { Deporte } from '@/services/db'
import FormularioDeporte from '@/components/FormularioDeporte.vue'

const deportes = ref<Deporte[]>([])
const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const deporteSeleccionado = ref<Deporte | undefined>(undefined)

onMounted(async () => {
  await cargarDeportes()
})

async function cargarDeportes() {
  deportes.value = await obtenerDeportes()
}

function editarDeporte(deporte: Deporte) {
  modoEdicion.value = true
  deporteSeleccionado.value = { ...deporte }
  mostrarFormulario.value = true
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  modoEdicion.value = false
  deporteSeleccionado.value = undefined
}

async function guardarDeporte(deporte: Deporte | Omit<Deporte, 'id'>) {
  if (import.meta.env.DEV) {
    console.log('El manejador "guardarDeporte" ha sido llamado en la vista.')
  }
  try {
    // Convert reactive proxy to a plain JavaScript object before storing
    const plainDeporte = { ...deporte }

    if ('id' in plainDeporte && plainDeporte.id) {
      await actualizarDeporte(plainDeporte as Deporte)
    } else {
      await agregarDeporte(plainDeporte)
    }
    if (import.meta.env.DEV) {
      console.log('¡Guardado en la BD con éxito!')
    }
    await cargarDeportes()
    if (import.meta.env.DEV) {
      console.log('Datos recargados en la vista.')
    }
    cerrarFormulario()
  } catch (error) {
    console.error('Error al guardar:', error)
    alert(`Se ha producido un error al guardar en la base de datos: ${error}`)
  }
}

async function confirmarBorrado(id: number) {
  if (window.confirm('¿Estás seguro de que quieres borrar este deporte?')) {
    await borrarDeporte(id)
    await cargarDeportes()
  }
}
</script>