<script setup>
import AlertaApp from './components/Alert.vue'
import TarjetaProducto from './components/ProductCard.vue'
import BarraCarrito from './components/CartSidebar.vue'
import { usoCarrito } from './composable/useCart'

const {
  productos,
  elementosCarrito,
  totalAPagar,
  totalDeItems,
  alerta,
  agregarAlCarrito,
  quitarDelCarrito,
  incrementarCantidad,
  disminuirCantidad,
  vaciarCarrito,
  cantidadEnCarrito,
  formatearMoneda
} = usoCarrito()
</script>

<template>
  <div class="container py-4">
    <header class="mb-4">
      <h1 class="h3 mb-1">Productos disponibles</h1>
    </header>

    <AlertaApp :modelo="alerta" />

    <div class="row g-4">
      <div class="col-12 col-lg-8">
        <div class="row g-3">
          <div class="col-12 col-md-6 col-xl-4" v-for="producto in productos" :key="producto.id">
            <TarjetaProducto
              :producto="producto"
              :cantidadEnCarrito="cantidadEnCarrito"
              :formatearMoneda="formatearMoneda"
              @agregar="agregarAlCarrito"
              @quitar="quitarDelCarrito"
            />
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-4">
        <BarraCarrito
          :items="elementosCarrito"
          :totalAPagar="totalAPagar"
          :totalDeItems="totalDeItems"
          :formatearMoneda="formatearMoneda"
          @incrementar="incrementarCantidad"
          @disminuir="disminuirCantidad"
          @quitar="quitarDelCarrito"
          @vaciar="vaciarCarrito"
        />
      </div>
    </div>
  </div>
</template>
