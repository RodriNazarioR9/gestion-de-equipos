<template>
  <form @submit.prevent="guardar">
    <div class="mb-3">
      <label for="nombre" class="form-label">Nombre del Deporte</label>
      <input type="text" class="form-control" id="nombre" v-model="deporteEditable.nombre" required>
    </div>
    <div class="d-flex justify-content-end">
      <button type="submit" class="btn btn-primary">Guardar</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Deporte } from '@/services/db'

const props = defineProps<{
  deporte?: Deporte
}>()

const emit = defineEmits(['guardar'])

const deporteEditable = ref<Omit<Deporte, 'id'> | Deporte>({ nombre: '' })

watch(() => props.deporte, (nuevoValor) => {
  if (nuevoValor) {
    deporteEditable.value = { ...nuevoValor }
  } else {
    deporteEditable.value = { nombre: '' }
  }
}, { immediate: true })

function guardar() {
  if (deporteEditable.value.nombre && deporteEditable.value.nombre.trim() !== '') {
    emit('guardar', deporteEditable.value)
  } else {
    alert('El nombre del deporte no puede estar vacío.')
  }
}
</script>