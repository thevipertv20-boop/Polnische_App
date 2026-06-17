let basket = [];

renderMeals();

function renderMeals() {

    renderCategory("pierogi", "pierogi");

    renderCategory("main", "mainMeals");

    renderCategory("soup", "soups");

    renderCategory("dessert", "desserts");

}

function renderCategory(category, id) {

    let container = document.getElementById(id);

    container.innerHTML = "";

    for (let i = 0; i < meals.length; i++) {

        if (meals[i].category === category) {

            container.innerHTML += `

      <div class="card">

        <img

        src="${meals[i].image}"

        alt="${meals[i].name}"

        >

        <div class="card-info">

          <h3>${meals[i].name}</h3>

          <p>${meals[i].description}</p>

        </div>

        <div class="price">

          ${meals[i].price.toFixed(2)} €

        </div>

        <button

        class="add-btn"

        onclick="addToBasket(${i})"

        >

        +

        </button>

      </div>

      `;

        }

    }

}

function addToBasket(index) {

    let meal = meals[index];

    let existingMeal = basket.find(

        item => item.name === meal.name

    );

    if (existingMeal) {

        existingMeal.amount++;

    }

    else {

        basket.push({

            name: meal.name,

            price: meal.price,

            amount: 1

        });

    }

    renderBasket();

}

function renderBasket() {

    let container =

        document.getElementById("basketItems");

    container.innerHTML = "";

    let total = 3.90;

    for (let i = 0; i < basket.length; i++) {

        let sum =

            basket[i].price *

            basket[i].amount;

        total += sum;

        container.innerHTML += `

    <div class="basket-item">

      <div class="basket-name">

      ${basket[i].amount} x

      ${basket[i].name}

      </div>

      <div class="basket-controls">

      <button

      onclick="decreaseAmount(${i})"

      >

      -

      </button>

      <span>

      ${basket[i].amount}

      </span>

      <button

      onclick="increaseAmount(${i})"

      >

      +

      </button>

      </div>

      <div>

      ${sum.toFixed(2)} €

      </div>

    </div>

    `;

    }

    document.getElementById("total")

        .innerHTML = total.toFixed(2) + " €";

}

function increaseAmount(index) {

    basket[index].amount++;

    renderBasket();

}

function decreaseAmount(index) {

    basket[index].amount--;

    if (basket[index].amount <= 0) {

        basket.splice(index, 1);

    }

    renderBasket();

}

function buyNow() {

    if (basket.length === 0) {

        alert("Der Warenkorb ist leer.");

        return;

    }

    alert("Vielen Dank für deine Bestellung 🇵🇱");

    basket = [];

    renderBasket();

}