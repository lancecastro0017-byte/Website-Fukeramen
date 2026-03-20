let productsData = [];

fetch("data.json")
.then(res => res.json())
.then(data => {

    const container = document.getElementById("products");

    data.products.forEach(product => {

        container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="product">
            <h3>${product.name}</h3>
            <p>₱${product.price}</p>
            <button onclick="addtocart('${product.name}', ${product.price})">Add to Cart</button>
        </div>
        `;

    });

});
    function addToCart(productId) {

    const product = productsData.find(p => p.id === productId);

    if (product) {
        cart.push(product);
        console.log("Cart updated:", cart);
        renderCart(); 
    }
}
function renderCart() {
    const cartContainer = document.querySelector(".cart-items-container"); 
    const totalElement = document.querySelector(".total-price"); 
    
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price}</span>
            </div>
        `;
    });

    totalElement.innerText = `Total: $${total}`;
}


function showIngredients() {
    var ingredients = document.getElementById("ingredients");
    ingredients.classList.toggle("show");
}

function showSides() {
    var sidedish = document.getElementById("sidedish");
    sidedish.classList.toggle("show");
}

function showNoodles() {
    var noodles = document.getElementById("noodles");
    noodles.classList.toggle("show");
}

function showMenu() {
    var menu = document.getElementById("menu");
    menu.classList.toggle("show");
}

function showCart() {
    var cart = document.getElementById("cart");
    cart.classList.toggle("show");
}
function showDrinks() {
    var drinks = document.getElementById("drinks");
    drinks.classList.toggle("show");
}

function enterSite(){
    sessionStorage.setItem("visitedShop", "true");
    document.getElementById("welcome-screen").style.display = "none";
}

window.onload = function(){
    if(sessionStorage.getItem("visitedShop") === "true"){
        document.getElementById("welcome-screen").style.display = "none";
    }
}
// --- 1. UI TOGGLES ---
function showNoodles() { document.getElementById("noodles").classList.toggle("show"); }
function showSides() { document.getElementById("sidedish").classList.toggle("show"); }


function showCart() {
    const cartDiv = document.getElementById("cart");
    
    if (cartDiv.style.display === "none" || cartDiv.style.display === "") {
        cartDiv.style.display = "block";
    } else {
        cartDiv.style.display = "none";
    }
}

let cart = [];


function addtocart(name, price) {
    
    cart.push({ 
        name: name, 
        price: price 
    });
    
    updateUI();
    
    
    document.getElementById('cart').style.display = 'block';
}

function removeItem(index) {
    cart.splice(index, 1);
    updateUI();
}

function updateUI() {
    const list = document.getElementById('cart-list');
    const totalEl = document.getElementById('cart-total');
    const countEl = document.getElementById('cart-count');
    
    list.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.style.display = "flex";
        li.style.alignItems = "center";
        li.style.marginBottom = "10px";
        li.style.gap = "10px";


        li.innerHTML = `
            <div style="flex-grow: 1;">
                <span style="font-weight:bold; color: #bffaad;">${item.name}</span><br>
                <span style="font-size:1 em; color: white;">₱${item.price.toFixed(2)}</span>
            </div>
            <button onclick="removeItem(${index})" style="background:red; color:white; border:none; border-radius:3px; cursor:pointer; padding: 2px 8px;">x</button>
        `;
        list.appendChild(li);
        total += item.price;
    });

    if(totalEl) totalEl.innerText = total.toFixed(2);
    if(countEl) countEl.innerText = cart.length;
}

function checkout() {
    if (cart.length === 0) {
        document.getElementById('alert-empty').style.display = 'flex';
    } else {
        
        document.getElementById('custom-alert').style.display = 'flex';
        cart = []; 
        updateUI(); 
        
        document.getElementById('cart').style.display = 'none'; 
    }
}

function closeAlert(id) {
    document.getElementById(id).style.display = 'none';
}
