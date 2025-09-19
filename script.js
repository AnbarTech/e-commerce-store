let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));

  // Show notification
  const notification = document.getElementById("cart-notification");
  notification.style.display = "block";
  setTimeout(() => { notification.style.display = "none"; }, 3000);
}

function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} - $${item.price}</span>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  cartTotal.textContent = `Total: $${total}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Checkout
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    cart = [];
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });
}

// Product Filtering
const searchBar = document.getElementById("searchBar");
if (searchBar) {
  searchBar.addEventListener("keyup", () => {
    let filter = searchBar.value.toLowerCase();
    let products = document.querySelectorAll(".product-card");
    products.forEach(product => {
      let text = product.innerText.toLowerCase();
      product.style.display = text.includes(filter) ? "block" : "none";
    });
  });
}

function filterCategory(category) {
  let products = document.querySelectorAll(".product-card");
  products.forEach(product => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

displayCart();
