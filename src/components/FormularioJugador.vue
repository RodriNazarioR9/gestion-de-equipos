<template>
  <form @submit.prevent="guardar">
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="nombre" class="form-label">Nombre</label>
        <input type="text" class="form-control" id="nombre" v-model="jugadorEditable.nombre" required>
      </div>
      <div class="col-md-6 mb-3">
        <label for="apellidos" class="form-label">Apellidos</label>
        <input type="text" class="form-control" id="apellidos" v-model="jugadorEditable.apellidos" required>
      </div>
    </div>
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="dni" class="form-label">DNI</label>
        <input type="text" class="form-control" id="dni" v-model="jugadorEditable.dni" required>
      </div>
      <div class="col-md-6 mb-3">
        <label for="fechaNacimiento" class="form-label">Fecha de Nacimiento</label>
        <input type="date" class="form-control" id="fechaNacimiento" v-model="jugadorEditable.fechaNacimiento" required>
      </div>
    </div>
    <div class="mb-3">
      <label for="direccion" class="form-label">Dirección</label>
      <input type="text" class="form-control" id="direccion" v-model="jugadorEditable.direccion" required>
    </div>
    <div class="d-flex justify-content-end">
      <button type="submit" class="btn btn-primary">Guardar</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Jugador } from '@/services/db'

const props = defineProps<{
  jugador?: Jugador
}>()

const emit = defineEmits(['guardar'])

const jugadorEditable = ref<Omit<Jugador, 'id'>>({
  nombre: '',
  apellidos: '',
  dni: '',
  fechaNacimiento: '',
  direccion: ''
})

watch(() => props.jugador, (nuevoValor) => {
  if (nuevoValor) {
    jugadorEditable.value = { ...nuevoValor }
  } else {
    jugadorEditable.value = {
      nombre: '',
      apellidos: '',
      dni: '',
      fechaNacimiento: '',
      direccion: ''
    }
  }
}, { immediate: true })

function guardar() {
  emit('guardar', jugadorEditable.value)
}
</script>