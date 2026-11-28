window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  setTimeout(function () {
    loader.classList.add("hide");
  }, 500);
});

const toast = document.getElementById("toast");
let toastTimer;

function showAlert(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2600);
}

const reveals = document.querySelectorAll(".reveal");

function checkReveal() {
  for (let i = 0; i < reveals.length; i++) {
    const top = reveals[i].getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      reveals[i].classList.add("show");
    }
  }
}

window.addEventListener("scroll", checkReveal);
window.addEventListener("load", checkReveal);

const filterBtns = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

for (let i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function () {
    for (let j = 0; j < filterBtns.length; j++) {
      filterBtns[j].classList.remove("active");
    }
    this.classList.add("active");

    const filter = this.getAttribute("data-filter");

    for (let k = 0; k < menuCards.length; k++) {
      const cat = menuCards[k].getAttribute("data-category");
      if (filter === "all" || filter === cat) {
        menuCards[k].classList.remove("hide-card");
      } else {
        menuCards[k].classList.add("hide-card");
      }
    }
  });
}

let cart = [];

const cartBadge = document.getElementById("cartBadge");
const floatingCartBar = document.getElementById("floatingCartBar");
const floatingCount = document.getElementById("floatingCount");
const floatingTotal = document.getElementById("floatingTotal");
const cartModal = document.getElementById("cartModal");
const cartItemsList = document.getElementById("cartItemsList");
const modalTotal = document.getElementById("modalTotal");

function formatSum(num) {
  return num.toLocaleString("en-US") + " so'm";
}

function updateCart() {
  let totalCount = 0;
  let totalSum = 0;
  cartItemsList.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    totalCount += cart[i].qty;
    totalSum += cart[i].price * cart[i].qty;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML =
      '<div class="cart-row-info">' +
      "<h4>" + cart[i].name + "</h4>" +
      "<span>" + formatSum(cart[i].price * cart[i].qty) + "</span>" +
      "</div>" +
      '<div class="qty-controls">' +
      '<button class="qty-btn minus" data-index="' + i + '">-</button>' +
      "<span>" + cart[i].qty + "</span>" +
      '<button class="qty-btn plus" data-index="' + i + '">+</button>' +
      "</div>";

    cartItemsList.appendChild(row);
  }

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<p style="color:#a1998c;text-align:center;">Savatchangiz bo\'sh</p>';
  }

  cartBadge.textContent = totalCount;
  if (totalCount > 0) {
    cartBadge.classList.add("visible");
    floatingCartBar.classList.remove("hidden");
  } else {
    cartBadge.classList.remove("visible");
    floatingCartBar.classList.add("hidden");
  }

  floatingCount.textContent = totalCount + " mahsulot";
  floatingTotal.textContent = formatSum(totalSum);
  modalTotal.textContent = formatSum(totalSum);

  const minusBtns = document.querySelectorAll(".minus");
  const plusBtns = document.querySelectorAll(".plus");

  for (let i = 0; i < minusBtns.length; i++) {
    minusBtns[i].addEventListener("click", function () {
      const idx = Number(this.getAttribute("data-index"));
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      updateCart();
    });
  }

  for (let i = 0; i < plusBtns.length; i++) {
    plusBtns[i].addEventListener("click", function () {
      const idx = Number(this.getAttribute("data-index"));
      cart[idx].qty += 1;
      updateCart();
    });
  }
}

const addBtns = document.querySelectorAll(".add-btn");

for (let i = 0; i < addBtns.length; i++) {
  addBtns[i].addEventListener("click", function () {
    const name = this.getAttribute("data-name");
    const price = Number(this.getAttribute("data-price"));
    let found = false;

    for (let j = 0; j < cart.length; j++) {
      if (cart[j].name === name) {
        cart[j].qty += 1;
        found = true;
        break;
      }
    }

    if (!found) {
      cart.push({ name: name, price: price, qty: 1 });
    }

    updateCart();
    showAlert(name + " savatchaga qo'shildi");
  });
}

document.getElementById("openCartTop").addEventListener("click", function () {
  updateCart();
  cartModal.classList.remove("hidden");
});

floatingCartBar.addEventListener("click", function () {
  updateCart();
  cartModal.classList.remove("hidden");
});

document.getElementById("closeCartModal").addEventListener("click", function () {
  cartModal.classList.add("hidden");
});

cartModal.addEventListener("click", function (e) {
  if (e.target === cartModal) {
    cartModal.classList.add("hidden");
  }
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    showAlert("Avval savatchaga mahsulot qo'shing");
    return;
  }
  cart = [];
  updateCart();
  cartModal.classList.add("hidden");
  showAlert("Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.");
});

const faqItems = document.querySelectorAll(".faq-item");

for (let i = 0; i < faqItems.length; i++) {
  const btn = faqItems[i].querySelector(".faq-question");
  btn.addEventListener("click", function () {
    faqItems[i].classList.toggle("active");
  });
}

document.getElementById("subscribeForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("subEmail").value = "";
  showAlert("Obuna bo'lganingiz uchun rahmat!");
});

document.getElementById("specialOrderBtn").addEventListener("click", function () {
  showAlert("Maxsus buyurtma uchun qo'ng'iroq qiling: +998 90 123 45 67");
});

const socialBtns = document.querySelectorAll(".social-btn");
for (let i = 0; i < socialBtns.length; i++) {
  socialBtns[i].addEventListener("click", function (e) {
    e.preventDefault();
    showAlert(this.getAttribute("data-msg"));
  });
}   