<template>
  <div class="container mt-4">
    <h1>Gestión de Categorías</h1>
    <div class="mb-3">
      <button class="btn btn-primary" @click="mostrarFormulario = true">
        Añadir Categoría
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Deporte</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="categoria in categorias" :key="categoria.id">
          <td>{{ categoria.id }}</td>
          <td>{{ categoria.nombre }}</td>
          <td>{{ obtenerNombreDeporte(categoria.deporteId) }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editarCategoria(categoria)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarBorrado(categoria.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal para el formulario -->
    <div v-if="mostrarFormulario" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ modoEdicion ? 'Editar Categoría' : 'Añadir Categoría' }}</h5>
            <button type="button" class="btn-close" @click="cerrarFormulario"></button>
          </div>
          <div class="modal-body">
            <FormularioCategoria :categoria="categoriaSeleccionada" :deportes="deportes" @guardar="guardarCategoria" />
          </div>
        </div>
      </div>
    </div>
    <div v-if="mostrarFormulario" class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { obtenerCategorias, agregarCategoria, actualizarCategoria, borrarCategoria, obtenerDeportes } from '@/services/db'
import type { Categoria, Deporte } from '@/services/db'
import FormularioCategoria from '@/components/FormularioCategoria.vue'

const categorias = ref<Categoria[]>([])
const deportes = ref<Deporte[]>([])
const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const categoriaSeleccionada = ref<Categoria | undefined>(undefined)

onMounted(async () => {
  await cargarDatos()
})

async function cargarDatos() {
  [categorias.value, deportes.value] = await Promise.all([obtenerCategorias(), obtenerDeportes()])
}

function obtenerNombreDeporte(deporteId: number): string {
  const deporte = deportes.value.find(d => d.id === deporteId)
  return deporte ? deporte.nombre : 'Desconocido'
}

function editarCategoria(categoria: Categoria) {
  modoEdicion.value = true
  categoriaSeleccionada.value = { ...categoria }
  mostrarFormulario.value = true
}

function cerrarFormulario() {
  mostrarFormulario.value = false
  modoEdicion.value = false
  categoriaSeleccionada.value = undefined
}

async function guardarCategoria(categoria: Categoria | Omit<Categoria, 'id'>) {
  if (import.meta.env.DEV) {
    console.log('El manejador "guardarCategoria" ha sido llamado.')
  }
  try {
    // Convert reactive proxy to a plain JavaScript object before storing
    const plainCategoria = { ...categoria }

    if ('id' in plainCategoria && plainCategoria.id) {
      await actualizarCategoria(plainCategoria as Categoria)
    } else {
      await agregarCategoria(plainCategoria)
    }

    if (import.meta.env.DEV) {
      console.log('¡Categoría guardada en la BD con éxito!')
    }
    await cargarDatos()
    if (import.meta.env.DEV) {
      console.log('Datos de categorías recargados en la vista.')
    }
    cerrarFormulario()
  } catch (error) {
    console.error('Error al guardar categoría:', error)
    alert(`Se ha producido un error al guardar la categoría: ${error}`)
  }
}

async function confirmarBorrado(id: number) {
  if (window.confirm('¿Estás seguro de que quieres borrar esta categoría?')) {
    await borrarCategoria(id)
    await cargarDatos()
  }
}
</script>