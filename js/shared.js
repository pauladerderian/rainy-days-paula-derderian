// ===== SHARED CODE =====
// Loaded on every page, BEFORE the page's own script.
// Everything here is used by more than one page: the API, prices,
// the basket, the cart pop-up and the product cards.

const PRODUCTS_API_URL = "https://v2.api.noroff.dev/rainy-days";
let allProducts = [];

// Category pages (women.html, men.html) live one folder deeper, so the link
// to the product page needs an extra "../" when it's created from there.
const isCategoryPage = window.location.pathname.includes("/category/");
const PRODUCT_PAGE_URL = isCategoryPage ? "../product/index.html" : "product/index.html";

// ---- Prices ----

// Returns the price the customer actually pays:
// the sale price if the product is on sale, otherwise the normal price.
function getPrice(product) {
    if (product.onSale) {
        return product.discountedPrice;
    }
    return product.price;
}

// Returns the price as HTML, ready to show on the page.
// If the product is on sale: old price crossed out + sale price.
function formatPrice(product) {
    if (product.onSale) {
        return `<span class="price-old">€${product.price}</span> <span class="price-sale">€${product.discountedPrice}</span>`;
    }
    return `€${product.price}`;
}

// ---- API ----

async function getAllProducts() {
    const response = await fetch(PRODUCTS_API_URL);

    if (!response.ok) {
        throw new Error(`Failed to fetch products (status ${response.status})`);
    }

    const result = await response.json();
    return result.data;
}

// Fetches the products once, saves them in allProducts and fills the cart.
// Returns the products, or null if something went wrong.
async function loadProducts() {
    showCartLoading();

    try {
        const products = await getAllProducts();
        allProducts = products;
        renderCartModal();
        return products;
    } catch (error) {
        console.error("Error loading products:", error);
        renderCartError();
        return null;
    }
}

// ---- Basket (saved in localStorage) ----

function getBasket() {
    const basket = localStorage.getItem("basket");
    return basket ? JSON.parse(basket) : [];
}

function saveBasket(basket) {
    localStorage.setItem("basket", JSON.stringify(basket));
}

function addToBasket(productId, size) {
    const basket = getBasket();

    const existingItem = basket.find(
        (item) => item.id === productId && item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        basket.push({ id: productId, size, quantity: 1 });
    }

    saveBasket(basket);
    updateCartCount();
    renderCartModal();
    showToast();
}

function updateQuantity(productId, size, action) {
    const basket = getBasket();
    const item = basket.find(
        (item) => item.id === productId && item.size === size
    );

    if (!item) {
        return;
    }

    if (action === "increase") {
        item.quantity++;
    } else if (action === "decrease") {
        item.quantity--;
    }

    const updatedBasket = basket.filter((item) => item.quantity > 0);

    saveBasket(updatedBasket);
    updateCartCount();
    renderCartModal();
}

// Calculates the subtotal from the basket data (not from the page text).
function getCartSubtotal() {
    const basket = getBasket();
    let subtotal = 0;

    basket.forEach((item) => {
        const product = allProducts.find((p) => p.id === item.id);

        if (product) {
            subtotal += getPrice(product) * item.quantity;
        }
    });

    return subtotal;
}

// ---- Cart pop-up ----

function createCartItem(product, quantity, size) {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.dataset.id = product.id;
    div.dataset.size = size;

    div.innerHTML = `
        <img src="${product.image.url}" alt="${product.image.alt}">
        <div class="cart-item-info">
            <div class="cart-item-top">
                <p class="cart-item-name">${product.title}</p>
                <p class="cart-item-price">${formatPrice(product)}</p>
            </div>
            <p class="cart-item-size">Size: ${size}</p>
            <div class="cart-quantity">
                <button class="qty-btn" data-action="decrease">-</button>
                <span class="qty-count">${quantity}</span>
                <button class="qty-btn" data-action="increase">+</button>
            </div>
        </div>
    `;

    return div;
}

function showCartLoading() {
    const cartItemsList = document.getElementById("cart-items-list");

    if (cartItemsList) {
        cartItemsList.innerHTML = `<p class="loading-message">Loading your cart...</p>`;
    }
}

function renderCartError() {
    const cartItemsList = document.getElementById("cart-items-list");

    if (cartItemsList) {
        cartItemsList.innerHTML = `<p class="error-message">We couldn't load your cart. Please try again later.</p>`;
    }
}

function renderCartModal() {
    const cartItemsList = document.getElementById("cart-items-list");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const checkoutBtn = document.getElementById("checkout-btn");

    if (!cartItemsList) {
        return;
    }

    const basket = getBasket();
    cartItemsList.innerHTML = "";

    if (basket.length === 0) {
        cartItemsList.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
        cartSubtotal.textContent = "€0";
        checkoutBtn.hidden = true;
        return;
    }

    checkoutBtn.hidden = false;

    basket.forEach((item) => {
        const product = allProducts.find((p) => p.id === item.id);

        if (product) {
            const cartItem = createCartItem(product, item.quantity, item.size);
            cartItemsList.appendChild(cartItem);
        }
    });

    cartSubtotal.textContent = `€${getCartSubtotal().toFixed(2)}`;
}

function updateCartCount() {
    const cartCountElement = document.querySelector(".cart-count");

    if (!cartCountElement) {
        return;
    }

    const basket = getBasket();
    const totalItems = basket.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;
}

let toastTimeoutId;

function showToast() {
    const toast = document.getElementById("toast");

    if (!toast) {
        return;
    }

    toast.classList.add("toast-visible");

    clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
        toast.classList.remove("toast-visible");
    }, 2000);
}

// ---- Product cards (homepage, women and men) ----

function createProductCard(product) {
    const li = document.createElement("li");

    const sizeOptions = product.sizes
        .map((size) => `<option value="${size}">${size}</option>`)
        .join("");

    const isGenderSpecificPage =
        document.body.classList.contains("women-page") ||
        document.body.classList.contains("men-page");

    const genderBadge = isGenderSpecificPage
        ? ""
        : `<span class="product-gender product-gender--${product.gender.toLowerCase()}">${product.gender}</span>`;

    li.innerHTML = `
        <a href="${PRODUCT_PAGE_URL}?id=${product.id}" class="product-grid">
            ${genderBadge}
            <img src="${product.image.url}" alt="${product.image.alt}">
            <div class="product-title">
                <h3>${product.title}</h3>
                <p>${formatPrice(product)}</p>
            </div>
            <div class="product-description">
                <p>${product.description}</p>
            </div>
        </a>
        <div class="size-select-wrap">
            <select class="size-select" aria-label="Select size for ${product.title}">
                <option value="" disabled selected>Select size</option>
                ${sizeOptions}
            </select>
        </div>
        <button class="btn-cart" data-id="${product.id}">Add to Cart</button>
    `;

    return li;
}

function renderProducts(products, container) {
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = `<li><p class="empty-message">No products found.</p></li>`;
        return;
    }

    products.forEach((product) => {
        container.appendChild(createProductCard(product));
    });
}

function showProductsLoading(container) {
    container.innerHTML = `<li><p class="loading-message">Loading products...</p></li>`;
}

function renderProductsError(container) {
    container.innerHTML = `
        <li class="error-box">
            <p class="error-message">We couldn't load the jackets. Please check your internet connection and try again.</p>
            <button type="button" class="btn btn-retry">Try again</button>
        </li>
    `;
}

// ---- Click listeners used on every page ----

// "Add to Cart" on a product card (homepage, women, men).
document.addEventListener("click", (event) => {
    const button = event.target.closest(".btn-cart");

    if (!button || !button.dataset.id) {
        return;
    }

    const li = button.closest("li");
    const sizeSelect = li ? li.querySelector(".size-select") : null;

    if (!sizeSelect) {
        return;
    }

    const size = sizeSelect.value;

    if (!size) {
        sizeSelect.classList.add("size-select-error");
        sizeSelect.focus();
        return;
    }

    sizeSelect.classList.remove("size-select-error");
    addToBasket(button.dataset.id, size);
});

// The + and - buttons in the cart pop-up.
const cartItemsListElement = document.getElementById("cart-items-list");

if (cartItemsListElement) {
    cartItemsListElement.addEventListener("click", (event) => {
        const button = event.target.closest(".qty-btn");

        if (!button) {
            return;
        }

        const cartItem = button.closest(".cart-item");
        updateQuantity(cartItem.dataset.id, cartItem.dataset.size, button.dataset.action);
    });
}

// "Try again" button on error messages: reloads the page to fetch the data again.
document.addEventListener("click", (event) => {
    if (event.target.closest(".btn-retry")) {
        window.location.reload();
    }
});

// ---- Start ----

updateCartCount();

// Start fetching the products right away. Each page's own script waits for
// this same request with "await productsPromise", so the API is only called once.
const productsPromise = loadProducts();
