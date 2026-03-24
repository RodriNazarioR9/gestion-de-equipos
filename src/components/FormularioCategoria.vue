<template>
  <form @submit.prevent="guardar">
    <div class="mb-3">
      <label for="nombre" class="form-label">Nombre de la Categoría</label>
      <input type="text" class="form-control" id="nombre" v-model="categoriaEditable.nombre" required>
    </div>
    <div class="mb-3">
      <label for="deporte" class="form-label">Deporte</label>
      <select class="form-select" id="deporte" v-model="categoriaEditable.deporteId" required>
        <option :value="0" disabled>Selecciona un deporte</option>
        <option v-for="deporte in deportes" :key="deporte.id" :value="deporte.id">
          {{ deporte.nombre }}
        </option>
      </select>
    </div>
    <div class="d-flex justify-content-end">
      <button type="submit" class="btn btn-primary">Guardar</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Categoria, Deporte } from '@/services/db'

const props = defineProps<{
  categoria?: Categoria,
  deportes: Deporte[]
}>()

const emit = defineEmits(['guardar'])

const categoriaEditable = ref<Omit<Categoria, 'id'>>({ nombre: '', deporteId: 0 })

watch(() => props.categoria, (nuevoValor) => {
  if (nuevoValor) {
    categoriaEditable.value = { ...nuevoValor }
  } else {
    categoriaEditable.value = { nombre: '', deporteId: 0 }
  }
}, { immediate: true })

function guardar() {
    if(categoriaEditable.value.deporteId !== 0) {
        emit('guardar', categoriaEditable.value)
    } else {
        alert('Por favor, selecciona un deporte.')
    }
}
</script>