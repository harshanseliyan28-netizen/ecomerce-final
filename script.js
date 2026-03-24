function showMessage(text, type) {
  const messageEl = document.getElementById("message");
  messageEl.textContent = text;
  messageEl.className = "message " + (type || "info");
}

function goToCart() {
  window.location.href = "cart.html";
}

function logout() {
  logoutLocal();
  window.location.href = "login.html";
}

function addToCart(productId) {
  addToCartLocal(productId, 1);
  showMessage("Added to cart successfully.", "success");
}

function loadProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  const data = getProducts();

  if (!Array.isArray(data) || data.length === 0) {
    container.innerHTML = "<p class='subtext'>No products available right now.</p>";
    return;
  }

  data.forEach((p) => {
    const div = document.createElement("article");
    div.className = "card";

    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p class="price">₹${Number(p.price).toFixed(2)}</p>
      <button class="primary-btn" onclick="addToCart('${p.id}')">Add to Cart</button>
    `;

    container.appendChild(div);
  });
}

requireAuth();
loadProducts();