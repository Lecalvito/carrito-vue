<template>
  <div class="card h-100 product-card">
    <div class="card-body d-flex flex-column">
      <div class="d-flex align-items-center mb-2">
        <div class="me-2" style="font-size:2.2rem">{{ producto.icono }}</div>
        <h3 class="h6 mb-0">{{ producto.nombre }}</h3>
      </div>

      <div class="mb-2">
        <span class="badge text-bg-light border">Stock: {{ producto.stock }}</span>
      </div>

      <p class="mb-2 fw-semibold">{{ formatearMoneda(producto.precio) }}</p>

      <div class="mt-auto d-grid gap-2">
        <button class="btn btn-primary" @click="emitir('agregar', producto.id)">
          <i class="bi bi-cart-plus me-1"></i> Agregar al carrito
        </button>
        <button v-if="cantidadEnCarrito(producto.id)"
                class="btn btn-outline-secondary"
                @click="emitir('quitar', producto.id)">
          <i class="bi bi-cart-dash me-1"></i> Remover del carrito
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  producto: { type: Object, required: true },
  cantidadEnCarrito: { type: Function, required: true },
  formatearMoneda: { type: Function, required: true }
})
const emitir = defineEmits(['agregar', 'quitar'])
</script>
