// Menu Items Data
const menuItems = [
    { id: 1, name: 'Biryani', price: 50, image: '../IMAGES/biryani.jpeg' },
    { id: 2, name: 'White Karahi', price: 70, image: '../IMAGES/karahi.jpeg' },
    { id: 3, name: 'Burger', price: 30, image: '../IMAGES/burger.jpeg' }
];

// Cart State
let cart = [];

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartItemsContainer = document.getElementById('cart-items-container');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize the App
function initApp() {
    renderMenu();
    setupEventListeners();
    updateCartUI();
}

// Render Menu Items
function renderMenu() {
    menuContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div class="card-img-container">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.name}</h3>
                <div class="card-price">$${item.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    <i class="fa-solid fa-plus"></i> Add to Cart
                </button>
            </div>
        `;
        menuContainer.appendChild(card);
    });
}

// Add Item to Cart
window.addToCart = function(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartUI();
};

// Remove Item from Cart
window.removeFromCart = function(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartUI();
};

// Update Item Quantity
window.updateQuantity = function(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartUI();
        }
    }
};

window.handleQuantityInput = function(itemId, value) {
    const item = cart.find(i => i.id === itemId);
    if(item) {
        const newQty = parseInt(value);
        if(isNaN(newQty) || newQty <= 0) {
            item.quantity = 1;
        } else {
            item.quantity = newQty;
        }
        updateCartUI();
    }
}

// Update Cart UI
function updateCartUI() {
    // Update Cart Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Calculate Total Price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `$${totalPrice.toFixed(2)}`;
    
    // Enable/Disable Checkout Button
    checkoutBtn.disabled = cart.length === 0;
    
    // Render Cart Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(emptyCartMessage);
        emptyCartMessage.style.display = 'flex';
    } else {
        emptyCartMessage.style.display = 'none';
        cartItemsContainer.innerHTML = '';
        
        cart.forEach(item => {
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <input type="number" class="item-qty" value="${item.quantity}" onchange="handleQuantityInput(${item.id}, this.value)">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });
    }
}

// Event Listeners
function setupEventListeners() {
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for your order! Checkout process would start here.');
        cart = [];
        updateCartUI();
    });
}

// Run init
initApp();
