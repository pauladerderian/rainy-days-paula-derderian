// ===== PRODUCT PAGE =====
// Shows one jacket, based on the ?id= in the URL.
// Needs js/shared.js to be loaded first.

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

function renderProductDetail(product) {
    document.body.classList.add(
        product.gender === "Female" ? "women-product-page" : "men-product-page"
    );

    document.title = `${product.title} | RainyDays`;

    const image = document.getElementById("product-image");
    image.src = product.image.url;
    image.alt = product.image.alt;

    document.getElementById("product-title").textContent = product.title;
    document.getElementById("product-price").innerHTML = formatPrice(product);
    document.getElementById("product-description").textContent = product.description;

    const sizeOptions = document.getElementById("size-options");

    sizeOptions.innerHTML = SIZE_ORDER.map((size) => {
        const available = product.sizes.includes(size);
        const inputId = `size-${size}`;

        return `
            <input type="radio" name="size" id="${inputId}" value="${size}" ${available ? "" : "disabled"}>
            <label for="${inputId}" class="size-btn${available ? "" : " disabled"}">${size}</label>
        `;
    }).join("");

    const sizeErrorMessage = document.getElementById("size-error-message");
    const addToCartBtn = document.getElementById("product-add-to-cart");

    addToCartBtn.addEventListener("click", () => {
        const selectedSize = sizeOptions.querySelector('input[name="size"]:checked');

        if (!selectedSize) {
            sizeErrorMessage.hidden = false;
            return;
        }

        sizeErrorMessage.hidden = true;
        addToBasket(product.id, selectedSize.value);
    });
}

function renderProductDetailError(message, showRetry) {
    const main = document.querySelector("main");

    const button = showRetry
        ? `<button type="button" class="btn btn-retry">Try again</button>`
        : `<a href="../index.html" class="btn">Back to shop</a>`;

    main.innerHTML = `
        <div class="error-box">
            <p class="error-message">${message}</p>
            ${button}
        </div>
    `;
}

async function initProductPage() {
    document.getElementById("product-title").textContent = "Loading...";
    document.getElementById("product-description").textContent = "Loading product details...";

    const products = await productsPromise;

    if (!products) {
        renderProductDetailError("We couldn't load this jacket. Please check your internet connection and try again.", true);
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const product = products.find((p) => p.id === productId);

    if (!product) {
        renderProductDetailError("Sorry, we couldn't find this jacket. It may no longer be available.", false);
        return;
    }

    renderProductDetail(product);
}

initProductPage();
