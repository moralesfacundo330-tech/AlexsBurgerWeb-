document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     SEGURIDAD FRONTEND BÁSICA
  ========================= */
  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("copy", e => e.preventDefault());
  document.addEventListener("cut", e => e.preventDefault());
  document.addEventListener("keydown", e => {
    if (
      e.key === "F12" ||
      (e.ctrlKey && ["c", "x", "u", "s"].includes(e.key.toLowerCase())) ||
      (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(e.key.toLowerCase()))
    ) {
      e.preventDefault();
    }
  });

  /* =========================
     VARIABLES GENERALES
  ========================= */
  const header = document.getElementById("header");
  const banner = document.getElementById("banner");
  const productsContainer = document.getElementById("products");
  const filters = document.getElementById("category-filters");
  const filterButtons = document.querySelectorAll("#category-filters button");
  const accordionTitles = document.querySelectorAll(".accordion-title");

  const cartButton = document.getElementById("cart-button");
  const closeCart = document.getElementById("close-cart");
  const cart = document.getElementById("cart");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const cartCountEl = document.getElementById("cart-count");
  const checkoutBtn = document.getElementById("checkout");

  const products = PRODUCTS;
  let cartItems = [];
  let currentCategory = "all";

  /* =========================
     BANNER / SLIDER (AUTO FIX)
  ========================= */
  const slider = document.querySelector("#slider");

  if (slider && slider.children.length === 0) {
    ["banner-1.jpg", "banner-2.jpg", "banner-3.jpg"].forEach(src => {
      const div = document.createElement("div");
      div.className = "slide";
      div.style.backgroundImage = `url(${src})`;
      slider.appendChild(div);
    });
  }

  /* =========================
     RENDER LISTA PRODUCTOS
  ========================= */
  function renderProducts(category = "all") {
    currentCategory = category;
    productsContainer.innerHTML = "";

    banner.style.display = "block";
    filters.style.display = "";
    cartButton.style.display = "";

    const backBtn = document.getElementById("back-header-btn");
    if (backBtn) backBtn.remove();

    const filtered =
      category === "all"
        ? products
        : products.filter(p => p.categoria === category);

    filtered.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <div class="product-image">
          <img src="${product.imagen}" alt="${product.nombre}">
        </div>
        <div class="product-info">
          <h3>${product.nombre}</h3>
          <button class="add-to-cart">Agregar</button>
        </div>
      `;

      card.querySelector(".product-image").onclick = () => renderSingleProduct(product);
      card.querySelector("h3").onclick = () => renderSingleProduct(product);

      card.querySelector(".add-to-cart").onclick = e => {
        e.stopPropagation();
        addToCart(product);
      };

      productsContainer.appendChild(card);
    });
  }

  filterButtons.forEach(button => {
    button.onclick = () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      renderProducts(button.dataset.category);
    };
  });

  renderProducts();

  /* =========================
     VISTA PRODUCTO INDIVIDUAL
  ========================= */
  function renderSingleProduct(product) {
    productsContainer.innerHTML = "";

    banner.style.display = "none";
    filters.style.display = "none";
    cartButton.style.display = "";

    if (!document.getElementById("back-header-btn")) {
      const backBtn = document.createElement("button");
      backBtn.id = "back-header-btn";
      backBtn.className = "back-button";
      backBtn.textContent = "Volver";
      backBtn.onclick = () => renderProducts(currentCategory);
      productsContainer.parentNode.insertBefore(backBtn, productsContainer);
    }

    const single = document.createElement("div");
    single.className = "product-single";

    single.innerHTML = `
      <div class="product-single-image">
        <img src="${product.imagen}" alt="${product.nombre}">
      </div>
      <div class="product-single-info">
        <h2>${product.nombre}</h2>
        <p class="product-single-desc">
          ${product.ingredientes || product.descripcion || "Sin información"}
        </p>
        <p class="product-single-price">$${product.precio}</p>
        <button id="single-add" class="add-to-cart">Agregar</button>
      </div>
    `;

    productsContainer.appendChild(single);
    document.getElementById("single-add").onclick = () => addToCart(product);
  }

  /* =========================
     CARRITO
  ========================= */
  function addToCart(product) {
    const existing = cartItems.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cartItems.push({ ...product, qty: 1 });
    updateCart();
  }

  function removeFromCart(id) {
    cartItems = cartItems.filter(i => i.id !== id);
    updateCart();
  }

  function updateQty(id, value) {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    item.qty += value;
    if (item.qty <= 0) removeFromCart(id);
    updateCart();
  }

  function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    let count = 0;

    cartItems.forEach(item => {
      total += item.precio * item.qty;
      count += item.qty;

      const div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
        <div class="cart-item-info">
          <span>${item.nombre}</span>
          <span>$${item.precio * item.qty}</span>
        </div>
        <div class="cart-item-actions">
          <button data-minus>-</button>
          <span>${item.qty}</span>
          <button data-plus>+</button>
          <button data-remove>Eliminar</button>
        </div>
      `;

      div.querySelector("[data-minus]").onclick = () => updateQty(item.id, -1);
      div.querySelector("[data-plus]").onclick = () => updateQty(item.id, 1);
      div.querySelector("[data-remove]").onclick = () => removeFromCart(item.id);

      cartItemsContainer.appendChild(div);
    });

    cartTotalEl.textContent = total;
    cartCountEl.textContent = count;
  }

  cartButton.onclick = () => cart.classList.remove("hidden");
  closeCart.onclick = () => cart.classList.add("hidden");

  /* =========================
     CHECKOUT WHATSAPP
  ========================= */
  checkoutBtn.onclick = () => {
    if (!cartItems.length) return;

    let message = "Pedido Alex’S Burger:%0A%0A";
    let total = 0;

    cartItems.forEach(item => {
      message += `${item.qty} x ${item.nombre} $${item.precio * item.qty}%0A`;
      total += item.precio * item.qty;
    });

    message += `%0A*Total: $${total}*`;
    window.open(`https://wa.me/59899054491?text=${message}`, "_blank");
  };

  /* =========================
     SLIDER BANNER
  ========================= */
  let currentSlide = 0;
  const slides = document.querySelectorAll("#slider .slide");

  if (slides.length > 0) {
    slides.forEach(s => s.classList.remove("active"));
    slides[0].classList.add("active");

    setInterval(() => {
      slides.forEach(s => s.classList.remove("active"));
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add("active");
    }, 4000);
  }

  /* =========================
     FOOTER ACORDEÓN
  ========================= */
  accordionTitles.forEach(title => {
    title.onclick = () => {
      const content = title.nextElementSibling;
      document.querySelectorAll(".accordion-content").forEach(c => {
        if (c !== content) c.style.maxHeight = null;
      });
      content.style.maxHeight = content.style.maxHeight
        ? null
        : content.scrollHeight + "px";

        const copyBtn = document.getElementById("copy-btn");
const addressText = document.getElementById("address-text");

if (copyBtn && addressText) {
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(addressText.innerText.trim());
    copyBtn.innerText = "Copiado ✔";
    setTimeout(() => {
      copyBtn.innerText = "Copiar ubicación";
    }, 2000);
  });
}
    };
  });

});
