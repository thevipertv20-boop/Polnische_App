function getBasketItemTemplate(i) {
    let price = basket[i].price * basket[i].amount;
    return `
    <div class="basket-card">
    <div class="basket-title">
        ${basket[i].amount} x ${basket[i].name}
    </div>
    <div class="basket-bottom">
        <div class="basket-actions">
        <button onclick="decreaseAmount(${i})">
            -
        </button>
        <span>
            ${basket[i].amount}
        </span>
        <button onclick="increaseAmount(${i})">
            +
        </button>
        </div>
        <div class="basket-price">
        ${price} €
        </div>
    </div>
    </div>
    `;

}

function getMealTemplate(i) {
    return `
    <div class="card">
    <img src="${meals[i].image}" alt="${meals[i].name}">
    <div class="card-info">
        <h3>${meals[i].name}</h3>
        <p>${meals[i].description}</p>
    </div>
    <div class="price">
        ${meals[i].price} €
    </div>
    <button
        class="add-btn"
        onclick="addToBasket(${i})">
        +
    </button>
    </div>
    `;
}