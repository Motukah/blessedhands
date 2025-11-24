// ---------------- CART PAGE ---------------- //

document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.querySelector(".cart-items");
  const totalPriceEl = document.querySelector(".cart-total span");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty.</p>";
      totalPriceEl.textContent = "KES0";
      return;
    }

    cart.forEach((item, index) => {
      const itemEl = document.createElement("div");
      itemEl.classList.add("cart-item");
      itemEl.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="info">
          <h3>${item.title}</h3>
          <p>${item.price}</p>
          <p>Color: ${item.color.name} | Size: ${item.size}</p>
          <div class="quantity">
            <button class="decrease">-</button>
            <span>${item.quantity}</span>
            <button class="increase">+</button>
          </div>
        </div>
        <button class="delete-btn"><i class="ri-delete-bin-line"></i></button>
      `;
      cartContainer.appendChild(itemEl);

      itemEl.querySelector(".delete-btn").addEventListener("click", () => {
        cart.splice(index, 1);
        updateCart();
      });

      itemEl.querySelector(".increase").addEventListener("click", () => {
        cart[index].quantity++;
        updateCart();
      });

      itemEl.querySelector(".decrease").addEventListener("click", () => {
        if (cart[index].quantity > 1) {
          cart[index].quantity--;
        } else {
          cart.splice(index, 1);
        }
        updateCart();
      });
    });

    const total = cart.reduce((sum, item) => {
      const price = parseFloat(item.price.replace("KES", ""));
      return sum + price * item.quantity;
    }, 0);
    totalPriceEl.textContent = `KES${total.toFixed(2)}`;
  }

  function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const countEl = document.querySelector(".cart-item-count");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (countEl) {
    countEl.textContent = totalItems > 0 ? totalItems : "";
  }
}


  renderCart();
});

document.addEventListener("DOMContentLoaded", () => {
  const countElement = document.querySelector('.cart-item-count');
  if (!countElement) return; // if the element isn't present on this page, stop

  // Get the cart from localStorage
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Update the badge count
  if (cart.length > 0) {
    countElement.textContent = cart.length;
    countElement.style.display = "inline-block";
  } else {
    countElement.style.display = "none";
  }
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Save cart items and total to localStorage
  localStorage.setItem("checkoutData", JSON.stringify({
    items: cart,
    total: calculateTotal()
  }));

  // Redirect to checkout page
  window.location.href = "checkout.html";
});

function calculateTotal() {
  return cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace("KES", ""));
    return sum + price * (item.quantity || 1);
  }, 0);
}
