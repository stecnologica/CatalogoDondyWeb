document.addEventListener("DOMContentLoaded", () => {
  const contenedorCatalogo = document.getElementById("catalogo");
  const filtroCategoria = document.getElementById("filtro-categoria");
  const buscador = document.getElementById("buscador");
  const carritoContenedor = document.getElementById("carrito");
  const totalCarritoElem = document.getElementById("total-carrito");
  const btnEnviarPedido = document.getElementById("btn-enviar-pedido");

  let carrito = [];

  // Renderizar catálogo
  function renderCatalogo() {
    const categoriaSeleccionada = filtroCategoria.value;
    const textoBusqueda = buscador.value.trim().toLowerCase();

    const productosFiltrados = productos.filter((p) => {
      const coincideCategoria =
        categoriaSeleccionada === "all" ||
        p.categoria === categoriaSeleccionada;
      const coincideBusqueda = p.nombre.toLowerCase().includes(textoBusqueda);
      return coincideCategoria && coincideBusqueda;
    });

    if (productosFiltrados.length === 0) {
      contenedorCatalogo.innerHTML = `<p class="text-center fst-italic">No se encontraron productos.</p>`;
      return;
    }

    contenedorCatalogo.innerHTML = productosFiltrados
      .map(
        ({ id, nombre, precio, genero, imagen, imagen2, tallas }) => `
                    <article class="col-12 col-sm-6 col-md-4 mb-4" role="listitem">
                    <div class="card h-100 shadow-sm">
                        <div class="card-img-hover">
                        <img src="${imagen}" class="img-front" alt="Imagen frontal de ${nombre}">
                        <img src="${imagen2}" class="img-back" alt="Imagen trasera de ${nombre}">
                        </div>
                        <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${nombre}</h5>
                        <p class="card-text">${genero}</p>
                        <p class="card-text fw-bold">$${precio.toLocaleString()}</p>
                        <div class="d-flex align-items-center mb-2">
                            <label for="talla-${id}" class="form-label me-2 mb-0">Talla:</label>
                            <select id="talla-${id}" class="form-select talla-select" aria-label="Seleccionar talla para ${nombre}">
                            <option value="" selected>Selecciona</option>
                            ${tallas
                              .map((t) => `<option value="${t}">${t}</option>`)
                              .join("")}
                            </select>
                            <input type="number" id="cantidad-${id}" class="form-control cantidad-input" min="1" value="1" aria-label="Cantidad para ${nombre}" />
                        </div>
                        <button class="btn btn-primary mt-auto" onclick="agregarAlCarrito(${id})" aria-label="Agregar ${nombre} al carrito">Agregar al carrito</button>
                        </div>
                    </div>
                    </article>
                `
      )
      .join("");
  }
  
  // Agregar producto al carrito
    function agregarAlCarrito(id) {
    const producto = productos.find((p) => p.id === id);
    const tallaSelect = document.getElementById(`talla-${id}`);
    const cantidadInput = document.getElementById(`cantidad-${id}`);

    const talla = tallaSelect.value;
    const cantidad = parseInt(cantidadInput.value);

    if (!talla) {
      alert("Por favor, selecciona una talla.");
      tallaSelect.focus();
      return;
    }
    if (isNaN(cantidad) || cantidad < 1) {
      alert("Por favor, ingresa una cantidad válida.");
      cantidadInput.focus();
      return;
    }

    // Verificar si producto con misma talla ya está en carrito
    const itemExistenteIndex = carrito.findIndex(
      (item) => item.productoId === id && item.talla === talla
    );
    if (itemExistenteIndex > -1) {
      carrito[itemExistenteIndex].cantidad += cantidad;
    } else {
      carrito.push({ productoId: id, talla, cantidad });
    }

    alert(
      `Se agregó ${cantidad} x ${producto.nombre} (talla ${talla}) al carrito.`
    );
    renderCarrito();
  }
window.agregarAlCarrito = agregarAlCarrito;
  // Renderizar carrito
  function renderCarrito() {
    if (carrito.length === 0) {
      carritoContenedor.innerHTML = `<p class="text-center fst-italic">El carrito está vacío.</p>`;
      totalCarritoElem.textContent = "";
      btnEnviarPedido.disabled = true;
      return;
    }

    let total = 0;

    carritoContenedor.innerHTML = carrito
      .map(({ productoId, talla, cantidad }, index) => {
        const p = productos.find((prod) => prod.id === productoId);
        const subtotal = p.precio * cantidad;
        total += subtotal;

        return `
              <div class="list-group-item d-flex justify-content-between align-items-center" role="listitem">
                <div>
                  <h6 class="mb-1">${p.nombre} - Talla: ${talla}</h6>
                  <small>$${p.precio.toLocaleString()} x ${cantidad} = $${subtotal.toLocaleString()}</small>
                </div>
                <div>
                  <button class="btn btn-sm btn-outline-danger" aria-label="Eliminar ${
                    p.nombre
                  } talla ${talla}" onclick="eliminarDelCarrito(${index})">&times;</button>
                </div>
              </div>
            `;
      })
      .join("");

    totalCarritoElem.textContent = `Total: $${total.toLocaleString()}`;
    btnEnviarPedido.disabled = false;
  }

  // Eliminar item del carrito
  function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    renderCarrito();
  }
window.eliminarDelCarrito = eliminarDelCarrito;
  // Enviar pedido por WhatsApp
  btnEnviarPedido.addEventListener("click", () => {
    if (carrito.length === 0) return;

    let mensaje = "Hola, quiero hacer un pedido:\n\n";

    carrito.forEach(({ productoId, talla, cantidad }) => {
      const p = productos.find((prod) => prod.id === productoId);
      mensaje += `- ${
        p.nombre
      } (talla ${talla}): ${cantidad} x $${p.precio.toLocaleString()} = $${(
        p.precio * cantidad
      ).toLocaleString()}\n`;
    });

    const total = carrito.reduce((acc, item) => {
      const p = productos.find((prod) => prod.id === item.productoId);
      return acc + p.precio * item.cantidad;
    }, 0);

    mensaje += `\nTotal a pagar: $${total.toLocaleString()}\n\n¡Gracias!`;

    const urlWhatsApp = `https://wa.me/573007030556?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(urlWhatsApp, "_blank");
  });

  // Eventos filtro y buscador
  filtroCategoria.addEventListener("change", renderCatalogo);
  buscador.addEventListener("input", renderCatalogo);

  // Inicializar catálogo y carrito
  renderCatalogo();
  renderCarrito();

  // Validación y envío del formulario de contacto
  const formContacto = document.getElementById("form-contacto");

  formContacto.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validar campos
    const nombre = this.nombre.value.trim();
    const email = this.email.value.trim();
    const mensaje = this.mensaje.value.trim();

    let valid = true;

    if (!nombre) {
      this.nombre.classList.add("is-invalid");
      valid = false;
    } else {
      this.nombre.classList.remove("is-invalid");
    }

    if (!email || !validateEmail(email)) {
      this.email.classList.add("is-invalid");
      valid = false;
    } else {
      this.email.classList.remove("is-invalid");
    }

    if (!mensaje) {
      this.mensaje.classList.add("is-invalid");
      valid = false;
    } else {
      this.mensaje.classList.remove("is-invalid");
    }

    if (!valid) return;

    // Simulación envío
    alert(`Gracias por contactarnos, ${nombre}. Te responderemos pronto.`);

    // Limpiar formulario
    this.reset();
  });

  function validateEmail(email) {
    // Regex básico para validar email
    return /^\S+@\S+\.\S+$/.test(email);
  }
});
