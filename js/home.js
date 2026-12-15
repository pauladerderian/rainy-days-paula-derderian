// ===== HOMEPAGE =====
// Shows 4 featured products: 2 women's and 2 men's jackets.
// Needs js/shared.js to be loaded first.

function getFeaturedProducts(products) {
    const femaleProducts = products.filter((p) => p.gender === "Female");
    const maleProducts = products.filter((p) => p.gender === "Male");

    const featured = [...femaleProducts.slice(0, 2), ...maleProducts.slice(0, 2)];

    if (featured.length < 4) {
        const remaining = products.filter((p) => !featured.includes(p));
        featured.push(...remaining.slice(0, 4 - featured.length));
    }

    return featured;
}

async function initHomePage() {
    const productList = document.getElementById("homepage-product-list");

    if (!productList) {
        return;
    }

    showProductsLoading(productList);

    const products = await productsPromise;

    if (!products) {
        renderProductsError(productList);
        return;
    }

    renderProducts(getFeaturedProducts(products), productList);
}

initHomePage();
