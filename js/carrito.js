const CLAVE_CARRITO = "mjFanPageCarrito";

function obtenerCarrito() {
  const carritoGuardado = localStorage.getItem(CLAVE_CARRITO);
  return carritoGuardado === null ? [] : JSON.parse(carritoGuardado);
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

function agregarProducto(id) {
  const producto = productos.find(function (item) {
    return item.id === id;
  });

  if (!producto) {
    throw new Error("No se encontró el producto con id " + id);
  }

  const carrito = obtenerCarrito();
  const itemEnCarrito = carrito.find(function (item) {
    return item.id === id;
  });

  if (itemEnCarrito) {
    itemEnCarrito.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Agregaste: " + producto.nombre,
    showConfirmButton: false,
    timer: 1500
  });
}

function eliminarProducto(id) {
  const carrito = obtenerCarrito().filter(function (item) {
    return item.id !== id;
  });
  guardarCarrito(carrito);
}

function vaciarCarrito() {
  guardarCarrito([]);
}

function calcularTotal() {
  return obtenerCarrito().reduce(function (total, item) {
    return total + item.precio * item.cantidad;
  }, 0);
}

function contarProductos() {
  return obtenerCarrito().reduce(function (cantidad, item) {
    return cantidad + item.cantidad;
  }, 0);
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = contarProductos();
  }
}

function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}

actualizarContador();
