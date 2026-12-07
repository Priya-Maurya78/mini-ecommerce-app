// 1. Product Data Array (JS Objects)
const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 2499, icon: "🎧" },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 3299, icon: "⌨️" },
  { id: 3, name: "Smart Fitness Watch", category: "Wearables", price: 4199, icon: "⌚" },
  { id: 4, name: "Ergonomic Gaming Mouse", category: "Accessories", price: 1499, icon: "🖱️" },
  { id: 5, name: "USB-C Fast Charger", category: "Power", price: 999, icon: "🔌" },
  { id: 6, name: "Portable Bluetooth Speaker", category: "Audio", price: 1899, icon: "🔊" }
];

// Cart State
let cart = [];

// DOM References
const productGrid = document.getElementById("product-grid");
const cartItemsContainer = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const totalItemsEl = document.getElementById("total-items");
const totalPriceEl = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

// Modal References
const checkoutModal = document.getElementById("checkout-modal");
const modalOrderList = document.getElementById("modal-order-list");
const modalGrandTotal = document.getElementById("modal-grand-total");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelOrderBtn = document.getElementById("cancel-order-btn");
const confirmOrderBtn = document.getElementById("confirm-order-btn");

// 2. Dynamic Product Rendering from JS Objects
function renderProducts() {
  productGrid.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-icon">${product.icon}</div>
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">₹${product.price.toLocaleString("en-IN")}</div>
      </div>
      <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}

// 3. Cart Addition & Quantity Logic
function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }
  updateCartUI();
}

function changeQuantity(productId, delta) {
  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) return;

  cart[itemIndex].quantity += delta;
  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }
  updateCartUI();
}

// 4. Update Cart DOM, Item Count & Total Price
function updateCartUI() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your cart is currently empty.</p>`;
    checkoutBtn.disabled = true;
  } else {
    checkoutBtn.disabled = false;
    cart.forEach((item) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      itemEl.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.icon} ${item.name}</h4>
          <span>₹${item.price.toLocaleString("en-IN")} × ${item.quantity}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }

  // Calculate Totals
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartBadge.textContent = totalCount;
  totalItemsEl.textContent = totalCount;
  totalPriceEl.textContent = `₹${totalCost.toLocaleString("en-IN")}`;
}

// 5. Modal Checkout Preview Logic
checkoutBtn.addEventListener("click", () => {
  modalOrderList.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.quantity;
    grandTotal += subtotal;

    const row = document.createElement("div");
    row.className = "modal-item";
    row.innerHTML = `
      <span>${item.name} (×${item.quantity})</span>
      <strong>₹${subtotal.toLocaleString("en-IN")}</strong>
    `;
    modalOrderList.appendChild(row);
  });

  modalGrandTotal.textContent = `₹${grandTotal.toLocaleString("en-IN")}`;
  checkoutModal.classList.add("active");
});

function closeModal() {
  checkoutModal.classList.remove("active");
}

closeModalBtn.addEventListener("click", closeModal);
cancelOrderBtn.addEventListener("click", closeModal);

confirmOrderBtn.addEventListener("click", () => {
  alert("🎉 Order placed successfully! Thank you for shopping with TechStore.");
  cart = [];
  updateCartUI();
  closeModal();
});

// Scroll to cart on mobile navbar button click
document.getElementById("cart-toggle-btn").addEventListener("click", () => {
  document.getElementById("cart-sidebar").scrollIntoView({ behavior: "smooth" });
});

// Initialize App
renderProducts();
