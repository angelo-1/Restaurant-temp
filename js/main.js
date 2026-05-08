/* ===== RESTAURANT TEMPLATE JAVASCRIPT START ===== */
const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartClose = document.getElementById("cartClose");
const backToTop = document.getElementById("backToTop");
const loader = document.getElementById("loader");
const tabs = document.querySelectorAll(".tab");
const menuCards = document.querySelectorAll(".menu-card");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const reviews = document.querySelectorAll(".review-card");
const galleryButtons = document.querySelectorAll("[data-lightbox]");
const orderButtons = document.querySelectorAll("[data-item][data-price]");
const cartList = document.getElementById("cartList");
const cartBadge = document.getElementById("cartBadge");
const cartTotal = document.getElementById("cartTotal");
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = document.getElementById("lightboxClose");
const cartStorageKey = "ma-cart";
let cart = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");

/* ===== LOADER START ===== */
function hideLoader() {
  window.setTimeout(() => loader?.classList.add("is-hidden"), 250);
}

document.addEventListener("DOMContentLoaded", hideLoader);
window.addEventListener("load", hideLoader);
/* ===== LOADER END ===== */

/* ===== NAVBAR INTERACTIONS START ===== */
function updateHeader() {
  const isScrolled = window.scrollY > 18;
  header?.classList.toggle("scrolled", isScrolled);
  backToTop?.classList.toggle("visible", window.scrollY > 560);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active", isOpen);
  header.classList.toggle("nav-active", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle?.classList.remove("active");
    header?.classList.remove("nav-active");
    document.body.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function openCart() {
  cartDrawer?.classList.add("active");
  document.body.classList.add("cart-open");
  cartDrawer?.setAttribute("aria-hidden", "false");
  cartToggle?.setAttribute("aria-expanded", "true");
}

function closeCart() {
  cartDrawer?.classList.remove("active");
  document.body.classList.remove("cart-open");
  cartDrawer?.setAttribute("aria-hidden", "true");
  cartToggle?.setAttribute("aria-expanded", "false");
}

cartToggle?.addEventListener("click", openCart);
cartBackdrop?.addEventListener("click", closeCart);
cartClose?.addEventListener("click", closeCart);
/* ===== NAVBAR INTERACTIONS END ===== */

/* ===== MENU FILTER START ===== */
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    menuCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
/* ===== MENU FILTER END ===== */

/* ===== ONLINE ORDER CART START ===== */
function renderCart() {
  if (!cartList || !cartTotal) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartBadge) cartBadge.textContent = totalItems;
  cartTotal.textContent = `$${subtotal}`;
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));

  if (!cart.length) {
    cartList.innerHTML = '<p class="empty-cart">Add dishes from the menu to preview an order.</p>';
    return;
  }

  cartList.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <small>${item.quantity} x $${item.price}</small>
          </div>
          <button type="button" data-remove-index="${index}" aria-label="Remove ${item.name}">-</button>
        </div>
      `
    )
    .join("");
}

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.item;
    const price = Number(button.dataset.price);
    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    button.textContent = "Added";
    window.setTimeout(() => {
      button.textContent = "Add to order";
    }, 900);

    renderCart();
  });
});

cartList?.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-index]");
  if (!removeButton) return;

  const index = Number(removeButton.dataset.removeIndex);
  const item = cart[index];

  if (!item) return;

  item.quantity -= 1;
  if (item.quantity <= 0) cart.splice(index, 1);
  renderCart();
});

document.querySelector(".checkout-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  const originalText = button.textContent;

  button.textContent = "Checkout Ready";
  window.setTimeout(() => {
    button.textContent = originalText;
  }, 1600);
});

renderCart();
/* ===== ONLINE ORDER CART END ===== */

/* ===== SCROLL REVEAL AND COUNTERS START ===== */
function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const suffix = target === 98 ? "%" : "+";
  const duration = 1200;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("in-view");

      if (entry.target.querySelectorAll) {
        entry.target.querySelectorAll("[data-count]").forEach((counter) => {
          if (counter.dataset.animated) return;
          counter.dataset.animated = "true";
          animateCounter(counter);
        });
      }

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((item) => revealObserver.observe(item));
counters.forEach((counter) => {
  const parent = counter.closest(".reveal") || counter;
  revealObserver.observe(parent);
});
/* ===== SCROLL REVEAL AND COUNTERS END ===== */

/* ===== TESTIMONIAL SLIDER START ===== */
let reviewIndex = 0;

if (reviews.length > 1) {
  window.setInterval(() => {
    reviews[reviewIndex].classList.remove("active");
    reviewIndex = (reviewIndex + 1) % reviews.length;
    reviews[reviewIndex].classList.add("active");
  }, 4800);
}
/* ===== TESTIMONIAL SLIDER END ===== */

/* ===== GALLERY LIGHTBOX START ===== */
galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const src = button.dataset.lightbox;
    const alt = button.querySelector("img")?.alt || "Restaurant gallery preview";

    if (!lightbox || !lightboxImage || !src) return;

    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;

  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
  if (event.key === "Escape") closeCart();
});
/* ===== GALLERY LIGHTBOX END ===== */

/* ===== RESERVATION FORM START ===== */
document.querySelector(".reservation-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  const originalText = button.textContent;

  button.textContent = "Request Sent";
  window.setTimeout(() => {
    button.textContent = originalText;
    event.currentTarget.reset();
  }, 1600);
});
/* ===== RESERVATION FORM END ===== */
/* ===== RESTAURANT TEMPLATE JAVASCRIPT END ===== */
