
const coins = [
  {id:1, name:"Bitcoin", icon:"₿", price:850000, category:"popular"},
  {id:2, name:"Ethereum", icon:"Ξ", price:650000, category:"crypto"},
  {id:3, name:"Gold Coin", icon:"🪙", price:250000, category:"popular"},
  {id:4, name:"Game Coin", icon:"🎮", price:50000, category:"game"},
  {id:5, name:"Diamond Coin", icon:"💎", price:450000, category:"game"},
  {id:6, name:"Solana", icon:"◎", price:350000, category:"crypto"}
];

let cart = [];
let favorites = [];
let currentCategory = "all";

const productList = document.getElementById("product-list");

function showCoins() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = coins.filter(coin =>
    coin.name.toLowerCase().includes(search) &&
    (currentCategory === "all" || coin.category === currentCategory)
  );

  productList.innerHTML = filtered.map(coin => `
    <div class="product">
      <button class="favorite" onclick="toggleFavorite(${coin.id})">
        ${favorites.includes(coin.id) ? "❤️" : "♡"}
      </button>
      <div class="coin-icon">${coin.icon}</div>
      <h3>${coin.name}</h3>
      <p class="price">${coin.price.toLocaleString("uz-UZ")} so'm</p>
      <button class="add-btn" onclick="addToCart(${coin.id})">
        🛒 Savatchaga qo'shish
      </button>
    </div>
  `).join("");
}

function filterCoins(category, button) {
  currentCategory = category;

  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");
  showCoins();
}

function addToCart(id) {
  const coin = coins.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...coin, quantity:1});
  }

  updateCart();
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  showCoins();
}

function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;

  document.getElementById("cart-items").innerHTML =
    cart.length === 0 ? "<p>Savatcha hozircha bo'sh.</p>" :
    cart.map(item => `
      <div class="cart-row">
        <span>${item.icon} ${item.name} x${item.quantity}</span>
        <span>${(item.price * item.quantity).toLocaleString("uz-UZ")} so'm</span>
        <button onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join("");

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("total").textContent =
    total.toLocaleString("uz-UZ");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function openCart() {
  document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Savatchangiz bo'sh!");
    return;
  }

  alert("Bu demo do'kon. Haqiqiy to'lov ulanmagan!");
}

document.getElementById("search").addEventListener("input", showCoins);

showCoins();
updateCart();
