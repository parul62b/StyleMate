document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.querySelector(".cart-items");
  const summarySubtotal = document.querySelector(
    ".summary-line span:nth-child(2)"
  );
  const summaryTotal = document.querySelector(
    ".summary-line.total span:nth-child(2)"
  );
  const shippingCost = 50;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function updateCartDisplay() {
    cartItemsContainer.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="item-details">
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <div class="quantity-control">
            <button class="qty-btn decrease">-</button>
            <input type="number" value="${item.quantity}" min="1"/>
            <button class="qty-btn increase">+</button>
          </div>
          <button class="remove-item">Remove</button>
        </div>
      `;

      cartItemsContainer.appendChild(itemDiv);

      subtotal += item.price * item.quantity;

      // Quantity buttons
      itemDiv.querySelector(".increase").addEventListener("click", () => {
        cart[index].quantity++;
        saveCart();
      });

      itemDiv.querySelector(".decrease").addEventListener("click", () => {
        if (cart[index].quantity > 1) {
          cart[index].quantity--;
          saveCart();
        }
      });

      itemDiv.querySelector(".remove-item").addEventListener("click", () => {
        cart.splice(index, 1);
        saveCart();
      });

      itemDiv.querySelector("input").addEventListener("change", (e) => {
        const value = parseInt(e.target.value);
        if (value >= 1) {
          cart[index].quantity = value;
          saveCart();
        }
      });
    });

    summarySubtotal.textContent = `₹${subtotal}`;
    summaryTotal.textContent = `₹${subtotal + shippingCost}`;
  }

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
  }

  updateCartDisplay();

  // Continue Shopping
  document.querySelector(".continue-shopping").addEventListener("click", () => {
    window.location.href = "shop.html";
  });

  // Checkout - (just alert for now)
  document.querySelector(".checkout-btn").addEventListener("click", () => {
    alert("Proceeding to checkout...");
  });

  // Promo code - dummy apply
  document.querySelector(".apply-promo").addEventListener("click", () => {
    alert("Promo applied (demo only)");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.querySelector(".cart-items");
  const summarySubtotal = document.querySelector(
    ".summary-line span:nth-child(2)"
  );
  const summaryTotal = document.querySelector(
    ".summary-line.total span:nth-child(2)"
  );
  const shippingCost = 50;

  let cart = JSON.parse(localStorage.getItem("stylemate-cart")) || [];

  function updateCartDisplay() {
    cartItemsContainer.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="item-details">
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <div class="quantity-control">
            <button class="qty-btn decrease">-</button>
            <input type="number" value="${item.quantity}" min="1"/>
            <button class="qty-btn increase">+</button>
          </div>
          <button class="remove-item">Remove</button>
        </div>
      `;

      cartItemsContainer.appendChild(itemDiv);

      subtotal += item.price * item.quantity;

      // Quantity buttons
      itemDiv.querySelector(".increase").addEventListener("click", () => {
        cart[index].quantity++;
        saveCart();
      });

      itemDiv.querySelector(".decrease").addEventListener("click", () => {
        if (cart[index].quantity > 1) {
          cart[index].quantity--;
          saveCart();
        }
      });

      itemDiv.querySelector(".remove-item").addEventListener("click", () => {
        cart.splice(index, 1);
        saveCart();
      });

      itemDiv.querySelector("input").addEventListener("change", (e) => {
        const value = parseInt(e.target.value);
        if (value >= 1) {
          cart[index].quantity = value;
          saveCart();
        }
      });
    });

    summarySubtotal.textContent = `₹${subtotal}`;
    summaryTotal.textContent = `₹${subtotal + shippingCost}`;
  }

  function saveCart() {
    localStorage.setItem("stylemate-cart", JSON.stringify(cart));
    updateCartDisplay();
  }

  updateCartDisplay();
});
