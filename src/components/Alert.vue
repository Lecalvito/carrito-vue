<template>
  <div v-if="modelo.visible" class="alert alert-warning d-flex align-items-center" role="alert">
    <i class="bi bi-exclamation-triangle-fill me-2"></i>
    <div class="flex-grow-1">{{ modelo.mensaje }}</div>
    <button type="button" class="btn-close" aria-label="Cerrar" @click="modelo.visible=false"></button>
  </div>
</template>

<script setup>
defineProps({
  modelo: { type: Object, required: true }
})
</script>
