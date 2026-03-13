/* ===============================
   CART.JS – Alex’S Burger
   Carrito COMPLETO y funcional
   =============================== */

/* ===============================
   VARIABLES
   =============================== */
let CART = [];

/* ===============================
   SELECTORES DOM
   =============================== */
const cartElement = document.getElementById("cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");
const closeCartBtn = document.getElementById("close-cart");
const checkoutBtn = document.getElementById("checkout");

/* ===============================
   ABRIR / CERRAR CARRITO
   =============================== */
if (cartButton) {
  cartButton.addEventListener("click", () => {
    cartElement.classList.remove("hidden");
  });
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", () => {
    cartElement.classList.add("hidden");
  });
}

/* ===============================
   AGREGAR PRODUCTO
   =============================== */
function addToCart(product) {
  const existing = CART.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    CART.push({
      id: product.id,
      nombre: product.nombre,
      precio: product.precio,
      imagen: product.imagen,
      qty: 1
    });
  }

  renderCart();
}

/* ===============================
   QUITAR PRODUCTO
   =============================== */
function removeFromCart(id) {
  CART = CART.filter(item => item.id !== id);
  renderCart();
}

/* ===============================
   CAMBIAR CANTIDAD
   =============================== */
function changeQty(id, amount) {
  const item = CART.find(i => i.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    renderCart();
  }
}

/* ===============================
   RENDER CARRITO
   =============================== */
function renderCart() {
  cartItemsContainer.innerHTML = "";

  let total = 0;
  let count = 0;

  CART.forEach(item => {
    total += item.precio * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-info">
        <span>${item.nombre} x${item.qty}</span>
        <span>$${item.precio * item.qty}</span>
      </div>
      <div class="cart-item-actions">
        <button class="minus">-</button>
        <button class="plus">+</button>
        <button class="remove">Eliminar</button>
      </div>
    `;

    div.querySelector(".minus").addEventListener("click", () => {
      changeQty(item.id, -1);
    });

    div.querySelector(".plus").addEventListener("click", () => {
      changeQty(item.id, 1);
    });

    div.querySelector(".remove").addEventListener("click", () => {
      removeFromCart(item.id);
    });

    cartItemsContainer.appendChild(div);
  });

  cartTotalEl.textContent = total;
  cartCountEl.textContent = count;
}

/* ===============================
   CHECKOUT WHATSAPP
   =============================== */
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (CART.length === 0) return;

    let message = "Pedido Alex’S Burger:%0A%0A";
    let total = 0;

    CART.forEach(item => {
      message += `${item.qty} x ${item.nombre} $${item.precio * item.qty}%0A`;
      total += item.precio * item.qty;
    });

    message += `%0A*Total: $${total}*`;

    const phone = "59899054491";
    const url = `https://wa.me/${phone}?text=${message}`;

    window.open(url, "_blank");
  });
}
