document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("stylemate-cart")) || [];
  const orderItemsContainer = document.getElementById("order-items");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");

  let subtotal = 0;
  cart.forEach((item) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p>${item.name} x ${item.quantity} — ₹${item.price * item.quantity}</p>
    `;
    orderItemsContainer.appendChild(div);
    subtotal += item.price * item.quantity;
  });

  subtotalEl.textContent = subtotal;
  totalEl.textContent = subtotal + 50;

  // Place Order
  document.getElementById("place-order").addEventListener("click", () => {
    alert("Order Placed Successfully!");
    localStorage.removeItem("stylemate-cart");
    window.location.href = "shop.html";
  });
});
