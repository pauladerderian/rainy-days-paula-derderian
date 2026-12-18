// ===== CHECKOUT =====
// Order summary + the 3-step checkout flow: Shipping -> Payment -> Review.
// Needs js/shared.js to be loaded first.

const steps = document.querySelectorAll(".checkout-step");
const stepItems = document.querySelectorAll(".step-item");

const orderItemsList = document.getElementById("order-items-list");
const subtotalEl = document.getElementById("summary-subtotal");
const shippingEl = document.getElementById("summary-shipping");
const totalEl = document.getElementById("summary-total");
const promoBox = document.getElementById("promo-code");

let shippingCost = 0;

// Returns the line total (price × quantity) as HTML.
// If the product is on sale: original total crossed out + sale total.
function formatLineTotal(product, quantity) {
    const total = (getPrice(product) * quantity).toFixed(2);

    if (product.onSale) {
        const original = (product.price * quantity).toFixed(2);
        return `<span class="price-old">€${original}</span> <span class="price-sale">€${total}</span>`;
    }

    return `€${total}`;
}

// ---- Order summary (sidebar) ----

function renderOrderItems() {
    const basket = getBasket();
    orderItemsList.innerHTML = "";

    if (basket.length === 0) {
        orderItemsList.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
        return;
    }

    basket.forEach((item) => {
        const product = allProducts.find((p) => p.id === item.id);

        if (!product) {
            return;
        }

        const orderItem = document.createElement("div");
        orderItem.className = "order-item";

        orderItem.innerHTML = `
            <img src="${product.image.url}" alt="${product.image.alt}">
            <div class="order-item-details">
                <div class="order-item-row">
                    <p><strong>QTY. ${item.quantity}</strong></p>
                    <p><strong>${formatLineTotal(product, item.quantity)}</strong></p>
                </div>
                <div class="order-item-info">
                    <p><strong>${product.title}</strong></p>
                    <p>${product.gender.toUpperCase()} · SIZE ${item.size}</p>
                </div>
            </div>
        `;

        orderItemsList.appendChild(orderItem);
    });
}

// Calculates the totals from the basket data (getCartSubtotal is in shared.js).
function updateTotals() {
    const subtotal = getCartSubtotal();

    subtotalEl.textContent = `€${subtotal.toFixed(2)}`;
    shippingEl.textContent = shippingCost > 0 ? `€${shippingCost}` : "—";
    totalEl.textContent = `€${(subtotal + shippingCost).toFixed(2)}`;
}

async function initOrderSummary() {
    orderItemsList.innerHTML = `<p class="loading-message">Loading your order...</p>`;

    const products = await productsPromise;

    if (!products) {
        orderItemsList.innerHTML = `
            <div class="error-box">
                <p class="error-message">We couldn't load your order. Please check your internet connection and try again.</p>
                <button type="button" class="btn btn-retry">Try again</button>
            </div>
        `;
        return;
    }

    renderOrderItems();
    updateTotals();
}

document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
    radio.addEventListener("change", (event) => {
        shippingCost = Number(event.target.value) || 0;
        updateTotals();
    });
});

// ---- Step navigation ----

function goToStep(stepNumber) {
    steps.forEach((step) => {
        step.classList.toggle("active", Number(step.dataset.step) === stepNumber);
    });
    stepItems.forEach((item) => {
        const n = Number(item.dataset.step);
        item.classList.toggle("active", n === stepNumber);
        item.classList.toggle("completed", n < stepNumber);
    });

    // The promo code box only shows during the Payment step.
    if (promoBox) promoBox.classList.toggle("is-hidden", stepNumber !== 2);

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Hide the promo box on page load (we start on the Shipping step).
if (promoBox) promoBox.classList.add("is-hidden");

document.querySelectorAll(".step-continue").forEach((button) => {
    button.addEventListener("click", () => {
        const form = button.closest("form");

        // Validate the current step's required fields before going on.
        if (form && !form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const next = Number(button.dataset.next);
        if (next === 2) buildShippingSummary();
        if (next === 3) buildReviewSummary();
        goToStep(next);
    });
});

document.querySelectorAll(".step-back").forEach((button) => {
    button.addEventListener("click", () => goToStep(Number(button.dataset.goto)));
});

document.querySelectorAll(".btn-edit").forEach((button) => {
    button.addEventListener("click", () => goToStep(Number(button.dataset.goto)));
});

// ---- Summary builders ----

function buildShippingSummary() {
    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const postal = document.getElementById("postal").value.trim();

    const selectedShipping = document.querySelector('input[name="shipping"]:checked');
    const shippingLabel = selectedShipping ? selectedShipping.dataset.label : "";

    const summaryText = `${firstName} ${lastName} — ${address}, ${city} ${postal} — ${shippingLabel}`;
    document.getElementById("shipping-summary-text").textContent = summaryText;
}

function buildReviewSummary() {
    // Reuse the text already built for step 2's recap.
    const shippingText = document.getElementById("shipping-summary-text").textContent;
    document.getElementById("review-shipping-text").textContent = shippingText;

    const cardName = document.getElementById("card-name").value.trim();
    const cardNumber = document.getElementById("card-number").value.replace(/\s/g, "");
    const last4 = cardNumber.slice(-4);

    document.getElementById("review-payment-text").textContent =
        `${cardName} — Card ending in ${last4 || "****"}`;
}

// ---- Start ----

initOrderSummary();
