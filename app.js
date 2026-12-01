
// ==========================================
// FOOD OPTIONS
// ==========================================

// Food choices for each category
const foodOptions = {
    entree: ["Grilled Chicken", "Turkey Sandwich", "Pasta"],
    drink: ["Water", "Apple Juice", "Milk"],
    sides: ["Mashed Potatoes", "Green Beans", "Fruit Cup"],
    snack: ["Crackers", "Yogurt", "Pudding"]
};

// Store the selected food for each category
const selectedFood = {
    entree: "None selected",
    drink: "None selected",
    sides: "None selected",
    snack: "None selected"
};


// ==========================================
// CREATING ORDERS
// ==========================================

// Display food choices when a category is selected
function showFood(category) {
    const foodArea = document.querySelector("#food-options");

    // Clear the previous food choices
    foodArea.innerHTML = "";

    // Create a button for each food item
    for (let i = 0; i < foodOptions[category].length; i++) {
        const foodButton = document.createElement("button");

        foodButton.className = "food-choice-button";
        foodButton.textContent = foodOptions[category][i];

        // Update the summary when a food is selected
        foodButton.addEventListener("click", function() {
            selectFood(category, foodOptions[category][i]);
        });

        foodArea.appendChild(foodButton);
    }
}


// Save the selected food and update the summary
function selectFood(category, food) {
    selectedFood[category] = food;

    const summaryItem = document.querySelector("#summary-" + category);
    summaryItem.textContent = food;
}


// Create a new order
function submitOrder() {

    // Get patient information
    const patientName = document.querySelector("#patient-name").value;
    const floor = document.querySelector("#floor").value;
    const room = document.querySelector("#room").value;
    const birthday = document.querySelector("#birthday").value;
    const diet = document.querySelector("#diet").value;

    // Make sure the required information is entered
    if (patientName === "" || floor === "" || room === "" || diet === "") {
        alert("Please fill in the required patient information.");
        return;
    }

    // Make sure at least one food item is selected
    if (
        selectedFood.entree === "None selected" &&
        selectedFood.drink === "None selected" &&
        selectedFood.sides === "None selected" &&
        selectedFood.snack === "None selected"
    ) {
        alert("Please select at least one food item.");
        return;
    }

    // Create an order object
    const newOrder = {
        id: Date.now(),
        patientName: patientName,
        floor: floor,
        room: room,
        birthday: birthday,
        diet: diet,
        foods: {
            entree: selectedFood.entree,
            drink: selectedFood.drink,
            sides: selectedFood.sides,
            snack: selectedFood.snack
        },
        status: "Being Made"
    };

    // Get existing orders from localStorage
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Add the new order
    orders.push(newOrder);

    // Save orders in localStorage
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear patient information
    document.querySelector("#patient-name").value = "";
    document.querySelector("#floor").value = "";
    document.querySelector("#room").value = "";
    document.querySelector("#birthday").value = "";
    document.querySelector("#diet").value = "";

    // Reset selected food
    selectedFood.entree = "None selected";
    selectedFood.drink = "None selected";
    selectedFood.sides = "None selected";
    selectedFood.snack = "None selected";

    // Reset the order summary
    document.querySelector("#summary-entree").textContent = "None selected";
    document.querySelector("#summary-drink").textContent = "None selected";
    document.querySelector("#summary-sides").textContent = "None selected";
    document.querySelector("#summary-snack").textContent = "None selected";

    // Reset food choices
    document.querySelector("#food-options").innerHTML =
        "<p>No category selected.</p>";

    alert("Order created successfully!");

    console.log(newOrder);
}


// ==========================================
// BEING MADE
// ==========================================

// Display orders that are being made
function showBeingMade() {
    const orderArea = document.querySelector("#being-made-orders");

    // Stop if this page does not contain the order area
    if (!orderArea) {
        return;
    }

    // Get saved orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Clear the order area
    orderArea.innerHTML = "";

    // Find orders that are being made
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "Being Made") {

            // Create a ticket
            const ticket = document.createElement("div");
            ticket.className = "order-ticket";

            ticket.innerHTML = `
                <h3>Order #${orders[i].id}</h3>
                <h2>${orders[i].floor}${orders[i].room}</h2>
            `;

            // Create the button to move the order
            const moveButton = document.createElement("button");
            moveButton.textContent = "Bump to Cart";
            moveButton.className = "ticket-button";

            moveButton.addEventListener("click", function() {
                moveToCart(orders[i].id);
            });

            ticket.appendChild(moveButton);
            orderArea.appendChild(ticket);
        }
    }

    // Show a message if there are no orders
    if (orderArea.innerHTML === "") {
        orderArea.innerHTML = `
            <div class="empty-message">
                <h3>No Orders Being Made</h3>
                <p>New orders will appear here when they are submitted.</p>
            </div>
        `;
    }
}


// Move an order to the next stage
function moveToCart(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id === orderId) {
            orders[i].status = "Bumped to Cart";
        }
    }

    // Save the updated orders
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh the tickets
    showBeingMade();
}

// Display orders when the page loads
showBeingMade();


// ==========================================
// BUMPED TO CART
// ==========================================

// Display orders that have been bumped to cart
function showCartOrders() {
    const orderArea = document.querySelector("#cart-orders");

    // Stop if this page does not contain the order area
    if (!orderArea) {
        return;
    }

    // Get saved orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Clear the order area
    orderArea.innerHTML = "";

    // Find orders that are bumped to cart
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "Bumped to Cart") {

            // Create a ticket
            const ticket = document.createElement("div");
            ticket.className = "order-ticket";

            ticket.innerHTML = `
                <h3>Order #${orders[i].id}</h3>
                <h2>${orders[i].floor}${orders[i].room}</h2>
            `;

            // Create button to start delivery
            const moveButton = document.createElement("button");
            moveButton.textContent = "Start Delivery";
            moveButton.className = "ticket-button";

            moveButton.addEventListener("click", function() {
                moveToDelivering(orders[i].id);
            });

            ticket.appendChild(moveButton);
            orderArea.appendChild(ticket);
        }
    }

    // Show a message if there are no orders
    if (orderArea.innerHTML === "") {
        orderArea.innerHTML = `
            <div class="empty-message">
                <h3>No Orders in Cart</h3>
                <p>Orders will appear here after they are bumped from Being Made.</p>
            </div>
        `;
    }
}


// Move an order to the delivering stage
function moveToDelivering(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id === orderId) {
            orders[i].status = "Delivering";
        }
    }

    // Save the updated orders
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh the cart screen
    showCartOrders();
}

// Display cart orders when the page loads
showCartOrders();


// ==========================================
// DELIVERING
// ==========================================

// Display orders currently being delivered
function showDeliveringOrders() {
    const orderArea = document.querySelector("#delivering-orders");

    // Stop if this page does not contain the order area
    if (!orderArea) {
        return;
    }

    // Get saved orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Clear the order area
    orderArea.innerHTML = "";

    // Find orders being delivered
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "Delivering") {

            // Create a ticket
            const ticket = document.createElement("div");
            ticket.className = "order-ticket";

            ticket.innerHTML = `
                <h3>Order #${orders[i].id}</h3>
                <h2>${orders[i].floor}${orders[i].room}</h2>
            `;

            // Create button to mark as delivered
            const moveButton = document.createElement("button");
            moveButton.textContent = "Mark as Delivered";
            moveButton.className = "ticket-button";

            moveButton.addEventListener("click", function() {
                moveToDelivered(orders[i].id);
            });

            ticket.appendChild(moveButton);
            orderArea.appendChild(ticket);
        }
    }

    // Show a message if there are no orders
    if (orderArea.innerHTML === "") {
        orderArea.innerHTML = `
            <div class="empty-message">
                <h3>No Orders Being Delivered</h3>
                <p>Orders will appear here when delivery begins.</p>
            </div>
        `;
    }
}


// Move an order to delivered / waiting for pickup
function moveToDelivered(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id === orderId) {
            orders[i].status = "Delivered";
        }
    }

    // Save the updated orders
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh the delivering screen
    showDeliveringOrders();
}

// Display orders when the page loads
showDeliveringOrders();


// ==========================================
// DELIVERED / WAITING FOR PICKUP
// ==========================================

// Display orders that have been delivered
function showDeliveredOrders() {
    const orderArea = document.querySelector("#delivered-orders");

    // Stop if this page does not contain the order area
    if (!orderArea) {
        return;
    }

    // Get saved orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Clear the order area
    orderArea.innerHTML = "";

    // Find orders waiting for pickup
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "Delivered") {

            // Create a ticket
            const ticket = document.createElement("div");
            ticket.className = "order-ticket";

            ticket.innerHTML = `
                <h3>Order #${orders[i].id}</h3>
                <h2>${orders[i].floor}${orders[i].room}</h2>
            `;

            // Create the pickup button
            const pickupButton = document.createElement("button");
            pickupButton.textContent = "Mark as Picked Up";
            pickupButton.className = "ticket-button";

            pickupButton.addEventListener("click", function() {
                removePickedUpOrder(orders[i].id);
            });

            ticket.appendChild(pickupButton);
            orderArea.appendChild(ticket);
        }
    }

    // Show a message if there are no orders
    if (orderArea.innerHTML === "") {
        orderArea.innerHTML = `
            <div class="empty-message">
                <h3>No Orders Waiting for Pickup</h3>
                <p>Delivered orders will appear here until they are picked up.</p>
            </div>
        `;
    }
}


// Remove an order after it has been picked up
function removePickedUpOrder(orderId) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Keep every order except the one that was picked up
    orders = orders.filter(function(order) {
        return order.id !== orderId;
    });

    // Save the updated orders
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh the delivered screen
    showDeliveredOrders();
}

// Display delivered orders when the page loads
showDeliveredOrders();
