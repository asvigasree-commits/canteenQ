
// --------------------------------
// 1. FOOD ITEMS
// --------------------------------

// These are the food items available in our canteen.

let foodItems = [
    { id: 1, name: "Masala Dosa", price: 50, emoji: "🥞", type: "South Indian" },
    { id: 2, name: "Veg Sandwich", price: 40, emoji: "🥪", type: "Quick bite" },
    { id: 3, name: "Veg Fried Rice", price: 70, emoji: "🍚", type: "Lunch favourite" },
    { id: 4, name: "Samosa", price: 20, emoji: "🥟", type: "Snacks" },
    { id: 5, name: "Fresh Juice", price: 35, emoji: "🧃", type: "Drinks" },
    { id: 6, name: "Veg Burger", price: 60, emoji: "🍔", type: "Popular" }
];


// --------------------------------
// 2. VARIABLES
// --------------------------------

// cart stores the food items selected by the student.
// orders stores the orders placed by the student.

let cart = [];
let orders = [];


// --------------------------------
// 3. DISPLAY FOOD MENU
// --------------------------------

function displayFoodMenu() {

    let menu = document.getElementById("food-menu");
    let popularMenu = document.getElementById("popular-foods");

    let searchText = document.getElementById("food-search").value.toLowerCase();

    menu.innerHTML = "";

    // Check whether the food name matches the search.
    for (let i = 0; i < foodItems.length; i++) {

        let food = foodItems[i];

        if (food.name.toLowerCase().includes(searchText)) {

            menu.innerHTML += `
                <div class="food-card">

                    <div class="food-picture">${food.emoji}</div>

                    <p class="food-type">${food.type}</p>

                    <h3>${food.name}</h3>

                    <div class="food-card-bottom">

                        <span class="food-price">₹${food.price}</span>

                        <button class="add-button" onclick="addToCart(${food.id})">
                            + Add
                        </button>

                    </div>

                </div>
            `;
        }
    }

    // Show a message if the search does not match any food.
    if (menu.innerHTML === "") {
        menu.innerHTML = "<p>No food items found.</p>";
    }

    // Display the first three items as student favourites.
    popularMenu.innerHTML = "";

    for (let i = 0; i < 3; i++) {

        let food = foodItems[i];

        popularMenu.innerHTML += `
            <div class="food-card">

                <div class="food-picture">${food.emoji}</div>

                <p class="food-type">${food.type}</p>

                <h3>${food.name}</h3>

                <div class="food-card-bottom">

                    <span class="food-price">₹${food.price}</span>

                    <button class="add-button" onclick="addToCart(${food.id})">
                        + Add
                    </button>

                </div>

            </div>
        `;
    }
}


// --------------------------------
// 4. ADD FOOD TO CART
// --------------------------------

function addToCart(foodId) {

    let found = false;

    // Check whether this food is already in the cart.
    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === foodId) {

            cart[i].quantity++;
            found = true;
            break;
        }
    }

    // If it is a new item, add it to the cart.
    if (found === false) {

        for (let i = 0; i < foodItems.length; i++) {

            if (foodItems[i].id === foodId) {

                let newItem = {
                    id: foodItems[i].id,
                    name: foodItems[i].name,
                    price: foodItems[i].price,
                    emoji: foodItems[i].emoji,
                    quantity: 1
                };

                cart.push(newItem);
                break;
            }
        }
    }

    displayCart();
}


// --------------------------------
// 5. CHANGE FOOD QUANTITY
// --------------------------------

function changeQuantity(foodId, change) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === foodId) {

            cart[i].quantity += change;

            // Remove the item if its quantity becomes zero.
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }

            break;
        }
    }

    displayCart();
}


// --------------------------------
// 6. DISPLAY CART
// --------------------------------

function displayCart() {

    let cartArea = document.getElementById("cart-items");

    let total = 0;
    let itemCount = 0;

    cartArea.innerHTML = "";

    if (cart.length === 0) {

        cartArea.innerHTML = "<p>Your cart is empty. Add some food!</p>";

    }

    // Display each selected food item.
    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        itemCount += item.quantity;

        cartArea.innerHTML += `
            <div class="cart-row">

                <div>
                    <p class="cart-food-name">
                        ${item.emoji} ${item.name}
                    </p>

                    <p class="cart-food-price">
                        ₹${item.price} each
                    </p>
                </div>

                <div class="quantity-controls">

                    <button class="quantity-button"
                        onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button class="quantity-button"
                        onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <strong>₹${itemTotal}</strong>

            </div>
        `;
    }

    // Show the total amount and number of items.
    document.getElementById("cart-total").innerText = "₹" + total;

    document.getElementById("cart-count").innerText = itemCount;
}


// --------------------------------
// 7. PLACE ORDER
// --------------------------------

function placeOrder() {

    let message = document.getElementById("cart-message");

    // Do not allow an empty cart to be ordered.
    if (cart.length === 0) {

        message.innerText = "Please add food to your cart first.";

        return;
    }

    let total = 0;
    let itemNames = [];

    // Calculate the total bill.
    for (let i = 0; i < cart.length; i++) {

        total += cart[i].price * cart[i].quantity;

        itemNames.push(
            cart[i].name + " x " + cart[i].quantity
        );
    }

    // Generate a simple order number.
    let orderNumber = Math.floor(1000 + Math.random() * 9000);

    let pickupTime = document.getElementById("pickup-time").value;

    // Create a new order.
    let newOrder = {
        id: orderNumber,
        items: itemNames.join(", "),
        total: total,
        pickupTime: pickupTime,
        status: "Received"
    };

    // Save the order in the orders array.
    orders.unshift(newOrder);

    // Empty the cart after placing the order.
    cart = [];

    displayCart();
    displayOrders();

    message.innerText = "Your order has been placed successfully!";
}


// --------------------------------
// 8. DISPLAY MY ORDERS
// --------------------------------

function displayOrders() {

    let ordersArea = document.getElementById("orders-list");

    ordersArea.innerHTML = "";

    if (orders.length === 0) {

        ordersArea.innerHTML = `
            <div class="order-card">
                <p>You have not placed any orders yet.</p>
            </div>
        `;
    }

    // Display all orders placed by the student.
    for (let i = 0; i < orders.length; i++) {

        let order = orders[i];

        ordersArea.innerHTML += `
            <div class="order-card">

                <div class="order-top">

                    <strong>Order #${order.id}</strong>

                    <span class="order-status">
                        ${order.status}
                    </span>

                </div>

                <p class="order-details">
                    ${order.items}
                </p>

                <p class="order-details">
                    Pickup: ${order.pickupTime}
                    | Total: ₹${order.total}
                </p>

            </div>
        `;
    }

    displayAdminOrders();
}


// --------------------------------
// 9. ADMIN DASHBOARD
// --------------------------------

function displayAdminOrders() {

    let adminArea = document.getElementById("admin-list");

    adminArea.innerHTML = "";

    if (orders.length === 0) {

        adminArea.innerHTML = `
            <div class="order-card">
                <p>No orders have arrived yet.</p>
            </div>
        `;
    }

    // Display every order in the admin section.
    for (let i = 0; i < orders.length; i++) {

        let order = orders[i];

        adminArea.innerHTML += `
            <div class="order-card">

                <div class="order-top">

                    <strong>Order #${order.id}</strong>

                    <strong>₹${order.total}</strong>

                </div>

                <p class="order-details">
                    ${order.items}
                </p>

                <label for="status-${order.id}">
                    Order status
                </label>

                <select
                    id="status-${order.id}"
                    class="admin-select"
                    onchange="updateOrderStatus(${order.id}, this.value)"
                >

                    <option ${order.status === "Received" ? "selected" : ""}>
                        Received
                    </option>

                    <option ${order.status === "Preparing" ? "selected" : ""}>
                        Preparing
                    </option>

                    <option ${order.status === "Ready" ? "selected" : ""}>
                        Ready
                    </option>

                </select>

            </div>
        `;
    }
}


// --------------------------------
// 10. UPDATE ORDER STATUS
// --------------------------------

function updateOrderStatus(orderId, newStatus) {

    // Find the selected order and update its status.
    for (let i = 0; i < orders.length; i++) {

        if (orders[i].id === orderId) {

            orders[i].status = newStatus;

            break;
        }
    }

    // Refresh the student order page and admin page.
    displayOrders();
}


// --------------------------------
// 11. CHANGE WEBSITE PAGE
// --------------------------------

function showPage(pageName) {

    let pages = ["home", "menu", "cart", "orders", "admin"];

    // Hide all pages first.
    for (let i = 0; i < pages.length; i++) {

        document.getElementById(pages[i] + "-page").hidden = true;
    }

    // Show only the page selected by the user.
    document.getElementById(pageName + "-page").hidden = false;

    // Highlight the selected navigation button.
    let buttons = document.querySelectorAll(".nav-button");

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].classList.remove("active");

        if (buttons[i].dataset.page === pageName) {
            buttons[i].classList.add("active");
        }
    }

    // Refresh the information when opening these pages.
    if (pageName === "cart") {
        displayCart();
    }

    if (pageName === "orders" || pageName === "admin") {
        displayOrders();
    }
}


// --------------------------------
// 12. NAVIGATION BUTTONS
// --------------------------------

let navigationButtons = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationButtons.length; i++) {

    navigationButtons[i].addEventListener("click", function() {

        showPage(this.dataset.page);

    });
}


// The buttons on the home page also open the menu.
let menuButtons = document.querySelectorAll("[data-go]");

for (let i = 0; i < menuButtons.length; i++) {

    menuButtons[i].addEventListener("click", function() {

        showPage(this.dataset.go);

    });
}


// --------------------------------
// 13. SEARCH FOOD
// --------------------------------

// Update the food menu whenever the student types.
document.getElementById("food-search").addEventListener(
    "input",
    displayFoodMenu
);


// --------------------------------
// 14. PLACE ORDER BUTTON
// --------------------------------

document.getElementById("place-order-button").addEventListener(
    "click",
    placeOrder
);


// --------------------------------
// 15. START THE WEBSITE
// --------------------------------

// Display the menu and empty cart when the website opens.

displayFoodMenu();

displayCart();

displayOrders();

showPage("home");
