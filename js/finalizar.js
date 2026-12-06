function mostrarCarrito() {
  const carrito = obtenerCarrito();
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total-carrito");

  if (carrito.length === 0) {
    lista.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío. <a href="index.html">Ver álbumes</a></p>';
    total.textContent = formatearPrecio(0);
    return;
  }

  lista.innerHTML = "";

  carrito.forEach(function (item) {
    lista.innerHTML += `
      <div class="item-carrito">
        <span class="item-nombre">${item.nombre}</span>
        <span>x ${item.cantidad}</span>
        <span class="item-precio">${formatearPrecio(item.precio * item.cantidad)}</span>
        <button onclick="quitarYMostrar(${item.id})" title="Quitar ${item.nombre}" aria-label="Quitar ${item.nombre}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  });

  total.textContent = formatearPrecio(calcularTotal());
}

function quitarYMostrar(id) {
  eliminarProducto(id);
  mostrarCarrito();
}

function finalizarCompra() {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    Swal.fire({
      icon: "warning",
      title: "Carrito vacío",
      text: "Agregá un álbum antes de confirmar la compra."
    });
    return;
  }

  if (nombre === "" || email === "") {
    Swal.fire({
      icon: "error",
      title: "Faltan datos",
      text: "Completá tu nombre y tu email."
    });
    return;
  }

  const total = calcularTotal();
  vaciarCarrito();

  Swal.fire({
    icon: "success",
    title: "¡Gracias por tu compra, " + nombre + "!",
    text: "Total: " + formatearPrecio(total),
    confirmButtonText: "Volver a la página",
    confirmButtonColor: "#2F8F83"
  }).then(function () {
    window.location.href = "index.html";
  });
}

mostrarCarrito();
