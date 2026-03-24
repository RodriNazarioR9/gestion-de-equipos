<template>
  <form @submit.prevent="guardar">
    <div class="row">
      <div class="col-md-12 mb-3">
        <label for="nombre" class="form-label">Nombre del Equipo</label>
        <input type="text" class="form-control" id="nombre" v-model="equipoEditable.nombre" required>
      </div>
    </div>
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="deporte" class="form-label">Deporte</label>
        <select class="form-select" id="deporte" v-model="equipoEditable.deporteId" @change="filtrarCategorias" required>
          <option :value="0" disabled>Selecciona un deporte</option>
          <option v-for="deporte in deportes" :key="deporte.id" :value="deporte.id">
            {{ deporte.nombre }}
          </option>
        </select>
      </div>
      <div class="col-md-6 mb-3">
        <label for="categoria" class="form-label">Categoría</label>
        <select class="form-select" id="categoria" v-model="equipoEditable.categoriaId" :disabled="!equipoEditable.deporteId" required>
          <option :value="0" disabled>Selecciona una categoría</option>
          <option v-for="categoria in categoriasFiltradas" :key="categoria.id" :value="categoria.id">
            {{ categoria.nombre }}
          </option>
        </select>
      </div>
    </div>
    <div class="mb-3">
        <label class="form-label">Jugadores</label>
        <div class="form-control" style="height: 200px; overflow-y: auto;">
            <div v-for="jugador in jugadores" :key="jugador.id" class="form-check">
                <input 
                    class="form-check-input" 
                    type="checkbox" 
                    :value="jugador.id" 
                    :id="'jugador-' + jugador.id"
                    v-model="equipoEditable.jugadores">
                <label class="form-check-label" :for="'jugador-' + jugador.id">
                    {{ jugador.nombre }} {{ jugador.apellidos }}
                </label>
            </div>
        </div>
    </div>
    <div class="d-flex justify-content-end">
      <button type="submit" class="btn btn-primary">Guardar</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Equipo, Deporte, Categoria, Jugador } from '@/services/db'

const props = defineProps<{
  equipo?: Equipo,
  deportes: Deporte[],
  categorias: Categoria[],
  jugadores: Jugador[]
}>()

const emit = defineEmits(['guardar'])

const equipoEditable = ref<Omit<Equipo, 'id'>>({
  nombre: '',
  deporteId: 0,
  categoriaId: 0,
  jugadores: []
})

watch(() => props.equipo, (nuevoValor) => {
  if (nuevoValor) {
    equipoEditable.value = { ...nuevoValor, jugadores: [...nuevoValor.jugadores] }
  } else {
    equipoEditable.value = {
      nombre: '',
      deporteId: 0,
      categoriaId: 0,
      jugadores: []
    }
  }
}, { immediate: true })

const categoriasFiltradas = computed(() => {
    if (!equipoEditable.value.deporteId) {
        return []
    }
    return props.categorias.filter(c => c.deporteId === equipoEditable.value.deporteId)
})

function filtrarCategorias() {
    equipoEditable.value.categoriaId = 0;
}

function guardar() {
  if (equipoEditable.value.deporteId && equipoEditable.value.categoriaId) {
    emit('guardar', equipoEditable.value)
  } else {
    alert('Por favor, selecciona un deporte y una categoría.')
  }
}
</script>