// ===== UNIT IV: JavaScript =====
// Array of objects (data)
const soaps = [
  { name: "Shea Milk Bar",      concern: "Dry Skin",          price: 250 },
  { name: "Honey Butter Bar",   concern: "Dry Skin",          price: 280 },
  { name: "Tea Tree Clear",     concern: "Acne Prone",        price: 260 },
  { name: "Neem Charcoal",      concern: "Acne Prone",        price: 270 },
  { name: "Oatmeal Calm",       concern: "Sensitive Eczema",  price: 300 },
  { name: "Calendula Soothe",   concern: "Sensitive Eczema",  price: 320 },
  { name: "Coffee Scrub",       concern: "Exfoliating Scrub", price: 240 },
  { name: "Walnut Scrub",       concern: "Exfoliating Scrub", price: 255 }
];

let cartCount = 0;   // variable
let cartTotal = 0;
const productsDiv = document.getElementById("products");

// Function: show soaps (filtered)
function showSoaps(concern) {
  productsDiv.innerHTML = "";
  soaps.forEach(function (soap) {
    if (concern === "All" || soap.concern === concern) {   // conditional
      productsDiv.innerHTML += `
        <article class="card">
          <h3>${soap.name}</h3>
          <span class="tag">${soap.concern}</span>
          <p>₹${soap.price}</p>
          <button data-price="${soap.price}">Add to cart</button>
        </article>`;
    }
  });
}

// Function: add to cart
function addToCart(price) {
  cartCount++;
  cartTotal += Number(price);
  document.getElementById("cartCount").textContent = cartCount;
  document.getElementById("cartTotal").textContent = cartTotal;
}

// Filter buttons
document.querySelectorAll(".filters button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    showSoaps(btn.dataset.concern);
  });
});

// Add-to-cart (event delegation)
productsDiv.addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") addToCart(e.target.dataset.price);
});

// Form: validate and thank user
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const concern = document.getElementById("concern").value;
  const msg = document.getElementById("msg");
  const matches = soaps.filter(s => s.concern === concern).map(s => s.name);
  msg.textContent = "Thank you, " + name.toUpperCase() + "! Try: " + matches.join(", ");
  this.reset();
});

showSoaps("All");   // first load
