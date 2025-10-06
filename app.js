// app.js — solución base enfocada a los requerimientos del desafío
// Requisitos cubiertos:
// 1) Evento onclick() en los botones (+ y -)
// 2) Uso de querySelector() e innerHTML para actualizar el DOM
// 3) Cálculo del total = precioBase * cantidad
// 4) Aumentar/disminuir la cantidad evitando negativos

// Estado
const state = {
  precioBase: 3990, // CLP
  cantidad: 1,
};

// Selección de nodos con querySelector / getElementById
const priceEl = document.querySelector('#price');
const qtyEl = document.getElementById('quantity');
const totalEl = document.getElementById('total');
const btnMinus = document.getElementById('btn-minus');

// Utilidad para formatear moneda CLP
function formatoCLP(value){
  return value.toLocaleString('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  });
}

// Render simple usando innerHTML
function render(){
  priceEl.innerHTML = formatoCLP(state.precioBase);
  qtyEl.innerHTML = state.cantidad;
  totalEl.innerHTML = formatoCLP(state.precioBase * state.cantidad);
  btnMinus.disabled = state.cantidad === 0;
}

// Handlers llamados desde los atributos onclick del HTML
function increment(){
  state.cantidad += 1;
  render();
}

function decrement(){
  state.cantidad = Math.max(0, state.cantidad - 1);
  render();
}

function addToCart(){
  alert(`Agregado al carrito: ${state.cantidad} unidad(es) por un total de ${formatoCLP(state.precioBase * state.cantidad)}`);
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', render);

// Exponer handlers en el scope global para que funcionen los atributos onclick
window.increment = increment;
window.decrement = decrement;
window.addToCart = addToCart;
