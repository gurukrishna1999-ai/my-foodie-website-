
const foods = [
    {
        name: "Burger",
        price: 120,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "Pizza",
        price: 250,
        image: "https://images.unsplash.com/photo- pizza"
    },
    {
        name: "Biryani",
        price: 180,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        name: "French Fries",
        price: 90,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        name: "Sandwich",
        price: 100,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        name: "Noodles",
        price: 150,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"
    }
];

let cart = [];

function displayFoods(items = foods) {
    const foodList = document.getElementById("foodList");

    foodList.innerHTML = items.map((food) => `
        <div class="food-card">
            <img src="${food.image}"
                 alt="${food.name}"
                 onerror="this.src='https://placehold.co/500x300?text=Food'">
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button onclick="addToCart('${food.name}')">
                Add To Cart
            </button>
        </div>
    `).join("");
}

function searchFood() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    const result = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    displayFoods(result);
}

function addToCart(name) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        const food = foods.find(item => item.name === name);
        cart.push({...food, quantity: 1});
    }

    displayCart();
}

function changeQuantity(name, amount) {
    const item = cart.find(food => food.name === name);

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(food => food.name !== name);
        }
    }

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>₹${item.price * item.quantity}</span>
            <div>
                <button onclick="changeQuantity('${item.name}', -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity('${item.name}', 1)">+</button>
            </div>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food to your cart!");
        return;
    }

    alert("Your order has been placed successfully! 🎉");

    cart = [];
    displayCart();
}

displayFoods();
displayCart();
