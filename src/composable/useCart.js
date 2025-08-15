import { ref, computed } from 'vue'

const productos = ref([
  { id: 1, nombre: 'Audífono', precio: 30000, stock: 3, icono: '🎧' },
  { id: 2, nombre: 'Mouse',    precio: 20000, stock: 5, icono: '🖱️' },
  { id: 3, nombre: 'Teclado',  precio: 15000, stock: 10, icono: '⌨️' },
  { id: 4, nombre: 'Gabinete', precio: 35000, stock: 4, icono: '🗄️' },
  { id: 5, nombre: 'Pantalla', precio: 175000, stock: 3, icono: '🖥️' },
  { id: 6, nombre: 'Silla',    precio: 150000, stock: 2, icono: '💺' },
])


const carrito = ref([])

const alerta = ref({ visible: false, mensaje: '' })
let temporizadorAlertaId = null

function mostrarAlerta(mensaje) {
  alerta.value.mensaje = mensaje
  alerta.value.visible = true
  if (temporizadorAlertaId) clearTimeout(temporizadorAlertaId)
  temporizadorAlertaId = setTimeout(() => {
    alerta.value.visible = false
    temporizadorAlertaId = null
  }, 4000)
}

function formatearMoneda(valor) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(valor)
}

function cantidadEnCarrito(idProducto) {
  const elemento = carrito.value.find(e => e.idProducto === idProducto)
  return elemento ? elemento.cantidad : 0
}

function agregarAlCarrito(idProducto) {
  const producto = productos.value.find(p => p.id === idProducto)
  const cantidadActual = cantidadEnCarrito(idProducto)
  if (cantidadActual >= producto.stock) {
    mostrarAlerta(`Stock no disponible, se ha superado la cantidad`)
    return
  }
  if (cantidadActual === 0) {
    carrito.value.push({ idProducto, cantidad: 1 })
  } else {
    carrito.value = carrito.value.map(e =>
      e.idProducto === idProducto ? { ...e, cantidad: e.cantidad + 1 } : e
    )
  }
}

function quitarDelCarrito(idProducto) {
  carrito.value = carrito.value.filter(e => e.idProducto !== idProducto)
}

function incrementarCantidad(idProducto) {
  const producto = productos.value.find(p => p.id === idProducto)
  const elemento = carrito.value.find(e => e.idProducto === idProducto)
  if (!elemento) return
  if (elemento.cantidad >= producto.stock) {
    mostrarAlerta(`No puedes superar el stock de "${producto.nombre}" (${producto.stock}).`)
    return
  }
  elemento.cantidad += 1
}

function disminuirCantidad(idProducto) {
  const elemento = carrito.value.find(e => e.idProducto === idProducto)
  if (!elemento) return
  if (elemento.cantidad > 1) elemento.cantidad -= 1
}

function vaciarCarrito() {
  carrito.value = []
}

const elementosCarrito = computed(() =>
  carrito.value.map(e => {
    const p = productos.value.find(x => x.id === e.idProducto)
    return {
      id: p.id,
      nombre: p.nombre,
      precio: p.precio,
      stock: p.stock,
      icono: p.icono,
      cantidad: e.cantidad
    }
  })
)

const totalAPagar = computed(() =>
  elementosCarrito.value.reduce((suma, item) => suma + item.precio * item.cantidad, 0)
)

const totalDeItems = computed(() =>
  elementosCarrito.value.reduce((suma, item) => suma + item.cantidad, 0)
)

export function usoCarrito() {
  return {
    productos,
    carrito,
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
    mostrarAlerta,
    formatearMoneda
  }
}
