// --- Staff Login ---
const STAFF_PASSWORD = "1234";

function checkPassword() {
    const password = document.getElementById("staffPassword").value;
    if(password === STAFF_PASSWORD) {
        document.getElementById("loginContainer").style.display = "none";
        document.getElementById("staffPanel").style.display = "block";
        renderStaffDishes();
    } else {
        alert("Incorrect password!");
    }
}

// --- Dishes & Restaurant State ---
let dishes = JSON.parse(localStorage.getItem("dishes")) || [];
let restaurantOpen = JSON.parse(localStorage.getItem("restaurantOpen")) || false;
let currentCategory = "All";

// --- Restaurant Open/Closed Toggle ---
function toggleRestaurantStatus() {
    restaurantOpen = !restaurantOpen;
    localStorage.setItem("restaurantOpen", JSON.stringify(restaurantOpen));
    document.getElementById("statusText").textContent = restaurantOpen ? "Open" : "Closed";
    renderCustomerMenu();
}

// Initialize toggle on staff page
if(document.getElementById("restaurantStatus")) {
    document.getElementById("restaurantStatus").checked = restaurantOpen;
    document.getElementById("statusText").textContent = restaurantOpen ? "Open" : "Closed";
}

// --- Add Dish ---
function addDish() {
    const name = document.getElementById("dishName").value;
    const price = document.getElementById("dishPrice").value;
    const category = document.getElementById("dishCategory").value;

    if(name && price && category) {
        dishes.push({name, price, show: false, category});
        localStorage.setItem("dishes", JSON.stringify(dishes));
        renderStaffDishes();
        document.getElementById("dishName").value = "";
        document.getElementById("dishPrice").value = "";
    } else {
        alert("Enter dish name, price, and category");
    }
}

// --- Toggle Dish Visibility ---
function toggleDish(index) {
    dishes[index].show = !dishes[index].show;
    localStorage.setItem("dishes", JSON.stringify(dishes));
    renderCustomerMenu();
}

// --- Filter Category ---
function filterCategory(category) {
    currentCategory = category;
    renderCustomerMenu();
}

// --- Render Staff Dishes ---
function renderStaffDishes() {
    const dishList = document.getElementById("dishList");
    if(!dishList) return;

    dishList.innerHTML = "";
    dishes.forEach((dish, index) => {
        const card = document.createElement("div");
        card.className = "dish-card";
        card.innerHTML = `
            <div class="dish-info">
                <div class="dish-name">${dish.name}</div>
                <div class="dish-price">₹${dish.price}</div>
                <div class="dish-category">${dish.category}</div>
            </div>
            <label class="switch">
                <input type="checkbox" ${dish.show ? "checked" : ""} onchange="toggleDish(${index})">
                <span class="slider"></span>
            </label>
        `;
        dishList.appendChild(card);
    });
}

// --- Render Customer Menu ---
function renderCustomerMenu() {
    const customerMenu = document.getElementById("customerMenu");
    if(!customerMenu) return;

    customerMenu.innerHTML = "";

    if(!restaurantOpen) {
        customerMenu.innerHTML = `<h2 style="text-align:center; color:#c0392b;">Restaurant is Closed</h2>`;
        return;
    }

    const filteredDishes = dishes.filter(dish => dish.show && (currentCategory === "All" || dish.category === currentCategory));

    if(filteredDishes.length === 0) {
        customerMenu.innerHTML = `<h3 style="text-align:center;">No dishes available in this category</h3>`;
        return;
    }

    filteredDishes.forEach(dish => {
        const card = document.createElement("div");
        card.className = "customer-card";
        card.innerHTML = `<div class="dish-name">${dish.name}</div><div class="dish-price">₹${dish.price}</div><div class="dish-category">${dish.category}</div>`;
        customerMenu.appendChild(card);
    });
}

// --- Initial Render ---
renderStaffDishes();
renderCustomerMenu();
