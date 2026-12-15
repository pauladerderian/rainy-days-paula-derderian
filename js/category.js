// ===== CATEGORY PAGES (women / men) =====
// Shows all jackets for the page's gender.
// Needs js/shared.js to be loaded first.

function getPageGender() {
    if (document.body.classList.contains("women-page")) {
        return "Female";
    }
    if (document.body.classList.contains("men-page")) {
        return "Male";
    }
    return null;
}

async function initCategoryPage() {
    const productList = document.getElementById("product-list");

    if (!productList) {
        return;
    }

    showProductsLoading(productList);

    const products = await productsPromise;

    if (!products) {
        renderProductsError(productList);
        return;
    }

    const gender = getPageGender();
    const genderProducts = gender
        ? products.filter((product) => product.gender === gender)
        : products;

    renderProducts(genderProducts, productList);
}

initCategoryPage();
