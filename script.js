// ========== CATÁLOGO DE ZAPATOS ==========
const catalogoZapatos = [
    {
        id: "tao03-blanco-cafe",
        nombre: "Tao03 Blanco & Café",
        referencia: "TAO03-BC",
        descripcion: "Diseño vanguardista en blanco con detalles en café, cuero sintético de alta resistencia, plantilla anatómica y suela antideslizante.",
        precioAntiguo: 200000,
        precioActual: 99990,
        imagenes: [
            "tao03-blanco-cafe-f.png",
            "tao03-blanco-cafe-l.png",
            "tao03-blanco-cafe-p.png",
            "tao03-blanco-cafe-s.png"
        ],
        miniatura: "tao03-blanco-cafe-f.png"
    },
    {
        id: "tao03-blanco-gris",
        nombre: "Tao03 Blanco & Gris",
        referencia: "TAO03-BG",
        descripcion: "Elegancia en blanco con acentos grises, diseño moderno, cuero sintético de alta calidad y máxima comodidad.",
        precioAntiguo: 200000,
        precioActual: 99990,
        imagenes: [
            "tao03-blanco-gris-f.png",
            "tao03-blanco-gris-l.png",
            "tao03-blanco-gris-p.png",
            "tao03-blanco-gris-s.png"
        ],
        miniatura: "tao03-blanco-gris-f.png"
    },
    {
        id: "tao03-negro",
        nombre: "Tao03 Black Edition",
        referencia: "TAO03-BLK",
        descripcion: "Edición limitada en negro, diseño vanguardista, cuero sintético de alta resistencia, plantilla anatómica y suela antideslizante.",
        precioAntiguo: 200000,
        precioActual: 99990,
        imagenes: [
            "tao03-negro-f.png",
            "tao03-negro-l.png",
            "tao03-negro-p.png",
            "tao03-negro-s.png"
        ],
        miniatura: "tao03-negro-f.png"
    }
];

// ========== CARRITO DE COMPRAS ==========
let carrito = [];

function cargarCarrito() {
    const guardado = localStorage.getItem("zapsex_carrito");
    if (guardado) {
        carrito = JSON.parse(guardado);
    }
    actualizarCarritoUI();
}

function guardarCarrito() {
    localStorage.setItem("zapsex_carrito", JSON.stringify(carrito));
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const cartCount = document.getElementById("cartCount");
    const cartItemsDiv = document.getElementById("cartItems");
    const cartTotalSpan = document.getElementById("cartTotal");
    
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    if (cartItemsDiv) {
        if (carrito.length === 0) {
            cartItemsDiv.innerHTML = '<p class="cart-vacio">El carrito está vacío</p>';
        } else {
            cartItemsDiv.innerHTML = carrito.map(item => `
                <div class="cart-item" data-id="${item.id}" data-talla="${item.talla}">
                    <img class="cart-item-img" src="${item.imagen}" alt="${item.nombre}">
                    <div class="cart-item-info">
                        <h4>${item.nombre}</h4>
                        <p class="cart-item-talla">Talla: ${item.talla}</p>
                        <p class="cart-item-precio">$${formatearPrecio(item.precio)}</p>
                        <p>Cantidad: ${item.cantidad}</p>
                    </div>
                    <button class="cart-item-remove" onclick="eliminarDelCarrito('${item.id}', '${item.talla}')">🗑️</button>
                </div>
            `).join("");
        }
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    if (cartTotalSpan) cartTotalSpan.textContent = `$${formatearPrecio(total)}`;
}

function agregarAlCarrito(zapato, talla) {
    if (!talla) {
        mostrarMensaje("⚠️ Por favor, selecciona una talla", "error");
        return false;
    }
    
    const existente = carrito.find(item => item.id === zapato.id && item.talla === talla);
    
    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            id: zapato.id,
            nombre: zapato.nombre,
            talla: talla,
            precio: zapato.precioActual,
            imagen: zapato.miniatura,
            cantidad: 1
        });
    }
    
    guardarCarrito();
    mostrarMensaje(`✅ ${zapato.nombre} (Talla ${talla}) agregado al carrito`, "exito");
    return true;
}

function eliminarDelCarrito(id, talla) {
    const index = carrito.findIndex(item => item.id === id && item.talla === talla);
    if (index !== -1) {
        if (carrito[index].cantidad > 1) {
            carrito[index].cantidad--;
        } else {
            carrito.splice(index, 1);
        }
        guardarCarrito();
        mostrarMensaje("🗑️ Producto eliminado del carrito", "exito");
    }
}

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
}

// ========== VARIABLES GLOBALES ==========
let zapatoActual = null;
let indiceImagenActual = 0;

// Elementos DOM
const gridProductos = document.getElementById("gridProductos");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.querySelector(".close");
const prevBtnModal = document.querySelector(".prev-btn-modal");
const nextBtnModal = document.querySelector(".next-btn-modal");
const contadorImg = document.getElementById("contadorImg");
const modalNombreZapato = document.getElementById("modalNombreZapato");
const modalPrecioAntiguo = document.getElementById("modalPrecioAntiguo");
const modalPrecioActual = document.getElementById("modalPrecioActual");
const modalTallaSelect = document.getElementById("modalTallaSelect");
const modalAgregarCarritoBtn = document.getElementById("modalAgregarCarritoBtn");

// Elementos del carrito modal
const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.querySelector(".close-cart");
const checkoutBtn = document.getElementById("checkoutBtn");

// ========== FUNCIÓN PARA CARRUSEL HOVER (1000ms) ==========
function iniciarCarruselHover(imgElement, imagenes, velocidad = 1000) {
    let indiceActual = 0;
    const imagenOriginal = imgElement.src;
    
    const interval = setInterval(() => {
        indiceActual = (indiceActual + 1) % imagenes.length;
        imgElement.src = imagenes[indiceActual];
    }, velocidad);
    
    return { interval, indiceActual, imagenOriginal };
}

function detenerCarruselHover(imgElement, imagenOriginal, intervalObj) {
    if (intervalObj && intervalObj.interval) {
        clearInterval(intervalObj.interval);
    }
    imgElement.src = imagenOriginal;
}

// ========== RENDERIZAR GRID DE PRODUCTOS ==========
function renderizarProductos() {
    gridProductos.innerHTML = "";
    
    catalogoZapatos.forEach(zapato => {
        const card = document.createElement("div");
        card.className = "producto-card";
        card.setAttribute("data-id", zapato.id);
        
        card.innerHTML = `
            <div class="miniatura-container">
                <img class="miniatura" src="${zapato.miniatura}" alt="${zapato.nombre}" data-original="${zapato.miniatura}">
            </div>
            <div class="producto-info">
                <h3>${zapato.nombre}</h3>
                <p class="referencia-mini">Ref: ${zapato.referencia}</p>
                <p class="descripcion-mini">${zapato.descripcion.substring(0, 80)}...</p>
                <div class="precio-mini">
                    <span class="precio-antiguo-mini">$${formatearPrecio(zapato.precioAntiguo)}</span>
                    <span class="precio-actual-mini">$${formatearPrecio(zapato.precioActual)}</span>
                    <span class="oferta-mini">-${calcularPorcentaje(zapato.precioAntiguo, zapato.precioActual)}%</span>
                </div>
                <button class="btn-ver" data-id="${zapato.id}">Ver detalles</button>
            </div>
        `;
        
        gridProductos.appendChild(card);
        
        // Configurar carrusel hover (velocidad 1000ms)
        const imgElement = card.querySelector(".miniatura");
        const imagenesCarrusel = zapato.imagenes;
        let hoverData = null;
        
        imgElement.addEventListener("mouseenter", () => {
            if (hoverData) {
                detenerCarruselHover(imgElement, hoverData.imagenOriginal, hoverData);
            }
            const intervalObj = iniciarCarruselHover(imgElement, imagenesCarrusel, 1000);
            hoverData = {
                interval: intervalObj.interval,
                indiceActual: intervalObj.indiceActual,
                imagenOriginal: intervalObj.imagenOriginal
            };
        });
        
        imgElement.addEventListener("mouseleave", () => {
            if (hoverData) {
                detenerCarruselHover(imgElement, hoverData.imagenOriginal, hoverData);
                hoverData = null;
            }
        });
    });
    
    document.querySelectorAll(".btn-ver").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.getAttribute("data-id");
            abrirModalZapato(id);
        });
    });
    
    document.querySelectorAll(".producto-card").forEach(card => {
        card.addEventListener("click", (e) => {
            if (e.target.classList.contains("btn-ver")) return;
            const id = card.getAttribute("data-id");
            abrirModalZapato(id);
        });
    });
}

// ========== MODAL DE IMÁGENES ==========
function abrirModalZapato(id) {
    zapatoActual = catalogoZapatos.find(z => z.id === id);
    if (!zapatoActual) return;
    
    indiceImagenActual = 0;
    actualizarModalImagen();
    actualizarModalInfo();
    modalTallaSelect.value = "";
    
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function actualizarModalImagen() {
    if (zapatoActual && zapatoActual.imagenes[indiceImagenActual]) {
        modalImg.src = zapatoActual.imagenes[indiceImagenActual];
        contadorImg.textContent = `${indiceImagenActual + 1} / ${zapatoActual.imagenes.length}`;
    }
}

function actualizarModalInfo() {
    if (zapatoActual) {
        modalNombreZapato.textContent = zapatoActual.nombre;
        modalPrecioAntiguo.textContent = `$${formatearPrecio(zapatoActual.precioAntiguo)}`;
        modalPrecioActual.textContent = `$${formatearPrecio(zapatoActual.precioActual)}`;
    }
}

function siguienteImagen() {
    if (zapatoActual) {
        indiceImagenActual = (indiceImagenActual + 1) % zapatoActual.imagenes.length;
        actualizarModalImagen();
    }
}

function anteriorImagen() {
    if (zapatoActual) {
        indiceImagenActual = (indiceImagenActual - 1 + zapatoActual.imagenes.length) % zapatoActual.imagenes.length;
        actualizarModalImagen();
    }
}

function cerrarModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// ========== FUNCIONES DE CARRITO MODAL ==========
function abrirCartModal() {
    cartModal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function cerrarCartModal() {
    cartModal.style.display = "none";
    document.body.style.overflow = "auto";
}

function finalizarCompra() {
    if (carrito.length === 0) {
        mostrarMensaje("⚠️ Tu carrito está vacío", "error");
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    mostrarMensaje(`🎉 ¡Compra realizada! Total: $${formatearPrecio(total)}. Te contactaremos para el envío.`, "exito");
    vaciarCarrito();
    cerrarCartModal();
}

// ========== UTILIDADES ==========
function formatearPrecio(precio) {
    return precio.toLocaleString("es-CO");
}

function calcularPorcentaje(antiguo, actual) {
    return Math.round(((antiguo - actual) / antiguo) * 100);
}

function mostrarMensaje(texto, tipo) {
    const mensajeDiv = document.createElement("div");
    mensajeDiv.textContent = texto;
    mensajeDiv.style.position = "fixed";
    mensajeDiv.style.bottom = "20px";
    mensajeDiv.style.left = "50%";
    mensajeDiv.style.transform = "translateX(-50%)";
    mensajeDiv.style.padding = "15px 25px";
    mensajeDiv.style.borderRadius = "8px";
    mensajeDiv.style.fontWeight = "bold";
    mensajeDiv.style.zIndex = "2000";
    mensajeDiv.style.backgroundColor = tipo === "error" ? "#cc0000" : "#28a745";
    mensajeDiv.style.color = "white";
    mensajeDiv.style.animation = "fadeInUp 0.3s ease";
    
    document.body.appendChild(mensajeDiv);
    
    setTimeout(() => {
        mensajeDiv.remove();
    }, 3000);
}

// ========== PRECARGAR IMÁGENES ==========
function precargarImagenes() {
    catalogoZapatos.forEach(zapato => {
        zapato.imagenes.forEach(img => {
            const imgTemp = new Image();
            imgTemp.src = img;
        });
    });
}

// ========== EVENTOS ==========
closeModal.addEventListener("click", cerrarModal);
prevBtnModal.addEventListener("click", anteriorImagen);
nextBtnModal.addEventListener("click", siguienteImagen);
modalAgregarCarritoBtn.addEventListener("click", () => {
    if (zapatoActual) {
        const talla = modalTallaSelect.value;
        agregarAlCarrito(zapatoActual, talla);
    }
});

cartIcon.addEventListener("click", abrirCartModal);
closeCart.addEventListener("click", cerrarCartModal);
checkoutBtn.addEventListener("click", finalizarCompra);

modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) cerrarCartModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modal.style.display === "block") cerrarModal();
        if (cartModal.style.display === "block") cerrarCartModal();
    }
});

window.eliminarDelCarrito = eliminarDelCarrito;

// ========== INICIALIZAR ==========
cargarCarrito();
renderizarProductos();
precargarImagenes();

console.log("✅ ZapSex - Catálogo con 3 productos, carrusel hover 1000ms, carrito y navegación con triángulos activado!");