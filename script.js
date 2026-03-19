const allPlantsDiv = document.getElementById("all-plants");
const categoryDiv = document.getElementById("category");
const cartList = document.getElementById("cart");
const totalCost = document.getElementById("totalCost");

let plants = [];
let plantsURL = "https://openapi.programming-hero.com/api/plants";
async function fetchAllPlants() {
  try {
    const response = await fetch(plantsURL);
    const data = await response.json();
    plants = data.plants;
    renderPlants();
    renderCart();
  } catch (error) {
    console.log(error);
  }
}
fetchAllPlants();
console.log(plants);

function renderPlants() {
  allPlantsDiv.innerHTML = "";
  plants.forEach((plant) => {
    allPlantsDiv.innerHTML += `<div class="bg-white p-4 rounded-lg">
    <img
    src=${plant.image}
    class="h-[250px] w-full object-cover"
    />

    <h2 class="font-bold text-xl py-2">${plant.name}</h2>
    <p class="text-gray-600 text-xs">
    ${plant.description}
    </p>
    <div class="flex justify-between mt-4">
    <p class="bg-green-200 px-2 py-1 rounded-xl text-green-800">
    ${plant.category}
    </p>
    <p>৳${plant.price}</p>
    </div>
    <button class="bg-green-600 text-white w-full mt-4 py-1 rounded-xl cursor-pointer hover:bg-green-500"  onclick="addToCart(${plant.id})">
    Add To Cart
    </button>
    </div>`;
  });
}

function renderCart() {
  cartList.innerHTML = "";
  carts.forEach((cart) => {
    cartList.innerHTML += `<li class="bg-green-200 px-4 py-2 mb-2 flex justify-between">
    <div>
    <h2 class="font-bold">${cart.name}</h2>
    <p>৳${cart.price} x ${cart.quantity}</p>
    </div>
    <button class="text-red-500" onclick="removeFromCart(${cart.id})">X</button>
    </li>`;
  });
}

let carts = JSON.parse(localStorage.getItem("carts")) || [];

let totalPrice = 0;
function addToCart(id) {
  const isExistIncart = carts.find((item) => item.id === id);

  if (isExistIncart) {
    isExistIncart.quantity++;
  } else {
    const item = plants.find((plant) => plant.id === id);
    const cartItem = { ...item, quantity: 1 };
    carts.push(cartItem);
  }
  console.log(carts);

  calcualteTotal(carts);
  totalCost.innerHTML = `Toatl:${totalPrice}`;

  localStorage.setItem("carts", JSON.stringify(carts));
  renderCart();
}

function removeFromCart(id) {
  const cartItem = carts.find((item) => item.id === id);
  const index = carts.indexOf(cartItem);
  carts.splice(index, 1);

  calcualteTotal(carts);
  totalCost.innerHTML = `Toatl:${totalPrice}`;
  localStorage.setItem("carts", JSON.stringify(carts));
  renderCart();
}
function calcualteTotal(carts) {
  const total = carts.reduce(
    (total, item) => (total += item.price * item.quantity),
    0,
  );
  totalPrice = total;
}

function renderCategory() {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      categoryDiv.innerHTML = "";

      data.categories.forEach((category) => {
        categoryDiv.innerHTML += `
          <li onclick="changeCategory(${category.id})">
            <button class="w-full text-left px-4 py-2 hover:bg-green-50">
              ${category.category_name}
            </button>
          </li>
        `;
      });
    })
    .catch((error) => console.log(error));
}
renderCategory();

function changeCategory(id) {
  plantsURL = `https://openapi.programming-hero.com/api/category/${id}`;
  console.log("clicked:", plantsURL);
  fetchAllPlants();
}
