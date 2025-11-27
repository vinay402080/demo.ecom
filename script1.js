// Load products and cart from localStorage on initial load
let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save both products and cart to localStorage
function saveLocal() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Render the product list
function renderProducts() {
    const list = document.getElementById("product-list");
    list.innerHTML = "";

    products.forEach((p, index) => {
        list.innerHTML += `
        <div class="col-md-4">
            <div class="card product-card p-2">
                <img src="${p.image}" class="card-img-top" height="200">
                <div class="card-body">
                    <h5 class="card-title">${p.name}</h5>
                    <p>${p.desc}</p>
                    <h6 class="text-primary fw-bold">${p.price} ₹</h6>

                    <button class="btn btn-sm btn-primary" onclick="addToCart(${index})">Add to Cart</button>
                    <button class="btn btn-sm btn-warning" onclick="openEdit(${index})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct(${index})">Delete</button>
                </div>
            </div>
        </div>`;
    });
}

// Save a new or edited product
function saveProduct() {
    let name = document.getElementById("product-name").value;
    let price = document.getElementById("product-price").value;
    let image = document.getElementById("product-image").value;
    let desc = document.getElementById("product-desc").value;
    let index = document.getElementById("edit-index").value;

    if (index === "") {
        products.push({ name, price, image, desc });
    } else {
        products[index] = { name, price, image, desc };
    }

    saveLocal();
    renderProducts();
    document.querySelector(".btn-close").click();
}

// Open the product edit modal
function openEdit(index) {
    const p = products[index];
    document.getElementById("modal-title").innerText = "Edit Product";
    document.getElementById("product-name").value = p.name;
    document.getElementById("product-price").value = p.price;
    document.getElementById("product-image").value = p.image;
    document.getElementById("product-desc").value = p.desc;
    document.getElementById("edit-index").value = index;

    new bootstrap.Modal("#productModal").show();
}

// Delete a product
function deleteProduct(index) {
    products.splice(index, 1);
    saveLocal();
    renderProducts();
}

// Open the Add Product modal
function openAddProduct() {
    document.getElementById("modal-title").innerText = "Add Product";

    // Clear fields
    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-image").value = "";
    document.getElementById("product-desc").value = "";

    // Reset index
    document.getElementById("edit-index").value = "";

    // Open modal
    new bootstrap.Modal("#productModal").show();
}

//=======================================================================

// ADD TO CART
function addToCart(index) {
    let p = products[index];
    let item = cart.find(i => i.name === p.name);

    if (item) {
        item.qty++;
    } else {
        cart.push({ ...p, qty: 1 });
    }

    saveLocal();
    updateCartCount();
}

// UPDATE CART COUNT
function updateCartCount() {
    document.getElementById("cart-count").innerText =
        cart.reduce((a, c) => a + c.qty, 0);
}

// CHANGE QUANTITY
function changeQty(i, change) {
    cart[i].qty += change;
    if (cart[i].qty <= 0) cart.splice(i, 1);

    saveLocal();
    renderCartPage();
    updateCartCount();
}

// REMOVE ITEM
function removeItem(i) {
    cart.splice(i, 1);
    saveLocal();
    renderCartPage();
    updateCartCount();
}

// OPEN CART PAGE
function openCartPage() {
    // Hide product section
    document.querySelector(".container").classList.add("d-none");

    // Show cart page
    document.getElementById("cart-page").classList.remove("d-none");

    renderCartPage();
}

// RENDER CART PAGE
function renderCartPage() {
    let box = document.getElementById("cart-page-items");
    box.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, i) => {
        subtotal += item.price * item.qty;

        box.innerHTML += `
        <div class="cart-item-box shadow-sm">
            <img src="${item.image}">
            <div class="flex-grow-1">
                <h5 class="fw-bold">${item.name}</h5>
                <p class="text-muted">${item.price} ₹ each</p>

                <div class="d-flex align-items-center">
                    <button class="btn btn-sm btn-secondary" onclick="changeQty(${i}, -1)">-</button>
                    <span class="mx-2 fw-bold">${item.qty}</span>
                    <button class="btn btn-sm btn-secondary" onclick="changeQty(${i}, 1)">+</button>
                </div>
            </div>

            <div class="text-end">
                <h6 class="fw-bold">${item.price * item.qty} ₹</h6>
                <button class="btn btn-sm btn-danger" onclick="removeItem(${i})">Remove</button>
            </div>
        </div>`;
    });

    let tax = subtotal * 0.05;
    let total = subtotal + tax;

    document.getElementById("bill-subtotal").innerText = subtotal + " ₹";
    document.getElementById("bill-tax").innerText = tax.toFixed(0) + " ₹";
    document.getElementById("bill-total").innerText = total.toFixed(0) + " ₹";
}

// CHECKOUT
function checkout() {
    alert("Thank you! Your order has been placed.");
    cart = [];
    saveLocal();
    updateCartCount();
    renderCartPage();

    // Show main product page again
    document.getElementById("cart-page").classList.add("d-none");
    document.querySelector(".container").classList.remove("d-none");
}

// Open the main products page again
function openProductsPage() {
    // Show product list
    document.querySelector(".container").classList.remove("d-none");

    // Hide cart page
    document.getElementById("cart-page").classList.add("d-none");

    renderProducts(); // refresh product list
}

// Initial load
renderProducts();
updateCartCount();
