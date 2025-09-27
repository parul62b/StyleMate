// Scroll and Filter Logic
const filterButtons = document.querySelectorAll(".filters button");
const productsContainer = document.getElementById("products-container");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.getElementById(filter)?.scrollIntoView({ behavior: "smooth" });
    displayProducts(filter === "all" ? "all" : filter);
  });
});

// Category Click Scroll + Products
document.addEventListener("DOMContentLoaded", () => {
  const categories = document.querySelectorAll(".category");
  categories.forEach((category) => {
    category.addEventListener("click", (event) => {
      const categoryId = event.currentTarget.id;
      displayProducts(categoryId);
      document
        .getElementById(categoryId)
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });

  displayProducts("all");
});

function displayProducts(category) {
  productsContainer.innerHTML = "";

  const products = {
    girls: [
      { id: "g1", name: "Dress", image: "m3.webp", price: 999 },
      { id: "g2", name: "Skirt", image: "k1.jpg", price: 799 },
      {
        id: "g3",
        name: "Blouse",
        image: "images/girls-blouse.jpg",
        price: 699,
      },
      { id: "g4", name: "Heels", image: "images/party-heels.jpg", price: 899 },
    ],
    boys: [
      {
        id: "b1",
        name: "T-shirt",
        image: "images/casual-boys.jpg",
        price: 599,
      },
      { id: "b2", name: "Jeans", image: "images/boys-jeans.jpg", price: 1099 },
      {
        id: "b3",
        name: "Jacket",
        image: "images/boys-korean-style.jpg",
        price: 1299,
      },
      {
        id: "b4",
        name: "Sneakers",
        image: "images/boys-sneakers.jpg",
        price: 1499,
      },
    ],
    accessories: [
      {
        id: "a1",
        name: "Necklace",
        image: "images/accessory-necklace.jpg",
        price: 499,
      },
      {
        id: "a2",
        name: "Bracelet",
        image: "images/accessory-bracelet.jpg",
        price: 399,
      },
      { id: "a3", name: "Bag", image: "images/accessory-bag.jpg", price: 999 },
      {
        id: "a4",
        name: "Sunglasses",
        image: "images/accessory-sunglasses.jpg",
        price: 599,
      },
    ],
  };

  const selected =
    category === "all"
      ? Object.values(products).flat()
      : products[category] || [];

  selected.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product-card");
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button class="add-to-cart" data-product='${JSON.stringify(
        product
      )}'>Add to Cart</button>
      <button class="try-on-btn" data-image="${
        product.image
      }">👗 Try On</button>
    `;
    productsContainer.appendChild(productDiv);
  });

  addCartListeners();
}

// 🟢 FIXED: Removed old duplicate setupTryOnButtons()

function addCartListeners() {
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const product = JSON.parse(e.target.dataset.product);
      addToCart(product);
    });
  });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("stylemate-cart")) || [];
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("stylemate-cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// === Try-On Modal Logic (CLEANED + FIXED) ===

// Open modal when "Try On" button is clicked
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("try-on-btn")) {
    const productImage = e.target.dataset.image;

    try {
      // 🟢 FIXED: fetch cloth as blob + store globally
      const clothResponse = await fetch(productImage);
      if (!clothResponse.ok) throw new Error("Failed to fetch cloth image");
      const clothBlob = await clothResponse.blob();
      window.selectedCloth = new File([clothBlob], "cloth.jpg", {
        type: "image/jpeg",
      });

      document.getElementById("tryon-modal").classList.remove("hidden");
      document.getElementById("tryon-result").src = productImage;
    } catch (err) {
      console.error(err);
      alert("Error loading cloth image!");
    }
  }
});

// Close modal
document.querySelector(".close-modal").addEventListener("click", () => {
  document.getElementById("tryon-modal").classList.add("hidden");
});

// Handle Try-On request
document.getElementById("run-tryon").addEventListener("click", async () => {
  const userFile = document.getElementById("user-photo").files[0];
  if (!userFile || !window.selectedCloth) {
    alert("Please upload your photo and select a dress first!");
    return;
  }

  const formData = new FormData();
  formData.append("person", userFile); // 🟢 FIXED key
  formData.append("cloth", window.selectedCloth); // 🟢 FIXED blob cloth

  try {
    const response = await fetch(
      "https://huggingface.co/spaces/Kwai-Kolors/Kolors-Virtual-Try-On",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer hf_Your token", // 🟢 FIX: replace with your token
        },
        body: formData,
      }
    );

    if (!response.ok) throw new Error("Try-On failed!");

    const blob = await response.blob();
    const resultUrl = URL.createObjectURL(blob);
    document.getElementById("tryon-result").src = resultUrl;
  } catch (err) {
    alert("Error: " + err.message);
    console.error(err);
  }
});

// Select modal + elements
const tryonModal = document.getElementById("tryon-modal");
const closeModal = document.querySelector(".close-modal");
const runTryOnBtn = document.getElementById("run-tryon");
const tryOnResult = document.getElementById("tryon-result");
let selectedCloth = null;

// Open modal when "Try On" clicked
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("try-on-btn")) {
    const productImage = e.target.dataset.image;
    try {
      const response = await fetch(productImage);
      const blob = await response.blob();
      window.selectedCloth = new File([blob], "cloth.jpg", { type: blob.type });
      document.getElementById("tryon-modal").classList.remove("hidden");
      document.getElementById("tryon-result").src = productImage;
    } catch (err) {
      alert("Error loading cloth image!");
      console.error(err);
    }
  }
});

// Close modal
closeModal.addEventListener("click", () => {
  tryonModal.classList.add("hidden");
});

// Run AI Try-On when user clicks
runTryOnBtn.addEventListener("click", async () => {
  const userPhoto = document.getElementById("user-photo").files[0];
  if (!userPhoto || !selectedCloth) {
    alert("Please upload your photo and select a cloth.");
    return;
  }

  // Convert user photo → Blob
  const formData = new FormData();
  formData.append("cloth", selectedCloth);
  formData.append("photo", userPhoto);

  // Example Hugging Face call
  const response = await fetch(
    "https://huggingface.co/spaces/Kwai-Kolors/Kolors-Virtual-Try-On",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer YOUR_hf`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    alert("AI Try-On failed. Check console.");
    console.error(await response.text());
    return;
  }

  const blob = await response.blob();
  tryOnResult.src = URL.createObjectURL(blob);
});
