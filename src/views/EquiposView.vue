<template>
  <div class="container mt-4">
    <h1>Gestión de Equipos</h1>
    <div class="mb-3">
      <button class="btn btn-primary" @click="mostrarFormulario = true">
        Añadir Equipo
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Deporte</th>
          <th>Categoría</th>
          <th>Nº Jugadores</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="equipo in equipos" :key="equipo.id">
          <td>{{ equipo.id }}</td>
          <td>{{ equipo.nombre }}</td>
          <td>{{ obtenerNombreDeporte(equipo.deporteId) }}</td>
          <td>{{ obtenerNombreCategoria(equipo.categoriaId) }}</td>
          <td>{{ equipo.jugadores.length }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editarEquipo(equipo)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarBorrado(equipo.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal para el formulario -->
    <div v-if="mostrarFormulario" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ modoEdicion ? 'Editar Equipo' : 'Añadir Equipo' }}</h5>
            <button type="button" class="btn-close" @click="cerrarFormulario"></button>
          </div>
          <div class="modal-body">
            <FormularioEquipo 
              :equipo="equipoSeleccionado"
              :deportes="deportes"
              :categorias="categorias"
              :jugadores="jugadores"
              @guardar="guardarEquipo" 
            />
          </div>
        </div>
      </div>
    </div>
     <div v-if="mostrarFormulario" class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { 
  obtenerEquipos, agregarEquipo, actualizarEquipo, borrarEquipo, 
  obtenerDeportes, obtenerCategorias, obtenerJugadores 
} from '@/services/db'
import type { Equipo, Deporte, Categoria, Jugador } from '@/services/db'
import FormularioEquipo from '@/components/FormularioEquipo.vue'

const equipos = ref<Equipo[]>([])
const deportes = ref<Deporte[]>([])
const categorias = ref<Categoria[]>([])
const jugadores = ref<Jugador[]>([])

const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const equipoSeleccionado = ref<Equipo | undefined>(undefined)

onMounted(async () => {
  await cargarDatos()
})

async function cargarDatos() {
  [equipos.value, deportes.value, categorias.value, jugadores.value] = await Promise.all([
    obtenerEquipos(), 
    obtenerDeportes(), 
    obtenerCategorias(), 
    obtenerJugadores()
  ])
}

function obtenerNombreDeporte(deporteId: number): string {
  const deporte = deportes.value.find(d => d.id === deporteId)
  return deporte ? deporte.nombre : 'Desconocido'
}

function obtenerNombreCategoria(categoriaId: number): string {
  const categoria = categorias.value.find(c => c.id === categoriaId)
  return categoria ? categoria.nombre : 'Desconocida'
}

function editarEquipo(equipo: Equipo) {
  modoEdicion.value = true
  equipoSeleccionado.value = { ...equipo }
  mostrarFormulario.value = true
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  modoEdicion.value = false
  equipoSeleccionado.value = undefined
}

async function guardarEquipo(equipo: Equipo | Omit<Equipo, 'id'>) {
  if (import.meta.env.DEV) {
    console.log('El manejador "guardarEquipo" ha sido llamado.')
  }
  try {
    // Convert reactive proxy to a plain JavaScript object before storing
    // Also ensure the nested array is a plain array
    const plainEquipo = { ...equipo, jugadores: [...equipo.jugadores] }

    if ('id' in plainEquipo && plainEquipo.id) {
      await actualizarEquipo(plainEquipo as Equipo)
    } else {
      await agregarEquipo(plainEquipo)
    }

    if (import.meta.env.DEV) {
      console.log('¡Equipo guardado en la BD con éxito!')
    }
    await cargarDatos()
    if (import.meta.env.DEV) {
      console.log('Datos de equipos recargados en la vista.')
    }
    cerrarFormulario()
  } catch (error) {
    console.error('Error al guardar el equipo:', error)
    alert(`Se ha producido un error al guardar el equipo: ${error}`)
  }
}

async function confirmarBorrado(id: number) {
  if (window.confirm('¿Estás seguro de que quieres borrar este equipo?')) {
    await borrarEquipo(id)
    await cargarDatos()
  }
}
</script>