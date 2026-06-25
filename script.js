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
            container.innerHTML += getMealTemplate(i);
        }
    }
}
function addToBasket(index) {
    let meal = meals[index];
    let foundMeal = false;
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === meal.name) {
            basket[i].amount++;
            foundMeal = true;
        }
    }
    if (foundMeal === false) {
        basket.push({
            name: meal.name,
            price: meal.price,
            amount: 1
        });
    }
    renderBasket();
}
function renderBasket() {
    let basketRef = document.getElementById("basketItems");
    let totalRef = document.getElementById("total");
    basketRef.innerHTML = "";
    let total = 3.90;
    for (let i = 0; i < basket.length; i++) {
        total += basket[i].price * basket[i].amount;
        basketRef.innerHTML += getBasketItemTemplate(i);
    }
    totalRef.innerHTML = total + " €";
}
function increaseAmount(index) {
    basket[index].amount++;
    renderBasket();
}
function decreaseAmount(index) {
    basket[index].amount--;
    if (basket[index].amount <= 0) {
        let newBasket = [];
        for (let i = 0; i < basket.length; i++) {
            if (i !== index) {
                newBasket.push(basket[i]);
            }
        }
        basket = newBasket;
    }
    renderBasket();
}
function buyNow() {
    if (basket.length === 0) {
        alert("Der Warenkorb ist leer.");
        return;
    }
    document.getElementById("orderDialog").showModal();
    basket = [];
    renderBasket();
}