<template>
  <div class="card sticky-summary">
    <div class="card-header d-flex align-items-center justify-content-between">
    <header class="mb-4">
      <h4 class="h4 mb-1">Carrito de compra</h4>
    </header>
    </div>

    <div class="card-body">
      <div v-if="items.length === 0" class="empty-hint">
        Tu carrito está vacío. Agrega productos desde la lista.
      </div>

      <ul v-else class="list-group list-group-flush mb-3">
        <li
          v-for="item in items"
          :key="item.id"
          class="list-group-item d-flex align-items-center justify-content-between"
        >
          <div class="me-2">
            <span class="cart-item-icon me-2">{{ item.icono }}</span>
            <span class="fw-semibold">{{ item.nombre }}</span>
            <div class="small text-muted">
              {{ formatearMoneda(item.precio) }} · Stock: {{ item.stock }}
            </div>
          </div>

          <div class="d-flex align-items-center gap-1">
            <button
              class="btn btn-sm btn-outline-secondary qty-btn"
              @click="$emit('disminuir', item.id)"
              :disabled="item.cantidad <= 1"
              aria-label="Disminuir cantidad"
            >
              −
            </button>
            <input
              type="text"
              class="form-control form-control-sm text-center"
              style="width:3.2rem"
              :value="item.cantidad"
              readonly
              aria-label="Cantidad en carrito"
            />
            <button
              class="btn btn-sm btn-outline-secondary qty-btn"
              @click="$emit('incrementar', item.id)"
              aria-label="Incrementar cantidad"
            >
              +
            </button>

            <button
              class="btn btn-sm btn-outline-danger ms-2"
              @click="$emit('quitar', item.id)"
              aria-label="Quitar del carrito"
            >
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </li>
      </ul>

      <div class="d-flex justify-content-between align-items-center">
        <span class="fw-semibold">Total a pagar:</span>
        <strong class="fs-5">{{ formatearMoneda(totalAPagar) }}</strong>
      </div>
    </div>

    <div class="card-footer d-flex justify-content-end gap-2">
      <button class="btn btn-outline-secondary" @click="$emit('vaciar')" :disabled="items.length===0">
        Vaciar
      </button>
      <button class="btn btn-success" :disabled="items.length===0">
        Pagar
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
  totalAPagar: { type: Number, required: true },
  totalDeItems: { type: Number, required: true },
  formatearMoneda: { type: Function, required: true }
})

defineEmits(['incrementar', 'disminuir', 'quitar', 'vaciar'])
</script>
