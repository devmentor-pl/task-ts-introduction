"use strict";
let products = [
    ["Smartfon", "Elektronika" /* ProductsCategoryEnum.Elektronika */, 3000, true, 11],
    ["Laptop", "Elektronika" /* ProductsCategoryEnum.Elektronika */, 6000, false, 15],
    ["T-shirt", "Odzie\u017C" /* ProductsCategoryEnum.Odzież */, 50, true, 13],
    ["Bluza", "Odzie\u017C" /* ProductsCategoryEnum.Odzież */, 150, false, 99],
    ["Lodówka", "AGD" /* ProductsCategoryEnum.AGD */, 2000, true, 22],
];
function filteredAvailableProducts(products) {
    const filteredProducts = products.filter(prod => prod[3] === true);
    return filteredProducts;
}
function filteredCategoryProducts(products, category) {
    const filteredProducts = products.filter(prod => prod[1] === category);
    return filteredProducts;
}
function avgProductPriceFromCat(products, category) {
    const categoryProducts = filteredCategoryProducts(products, category);
    const totalPrice = categoryProducts.reduce((sum, prod) => sum + prod[2], 0);
    if (categoryProducts.length === 0) {
        return "Nie ma produktów w danej kategorii";
    }
    else {
        const averagePrice = totalPrice / categoryProducts.length;
        return averagePrice;
    }
}
function sortProducts(products, category, sortBy, direction) {
    const categoryProducts = filteredCategoryProducts(products, category);
    if (sortBy === "price") {
        if (direction === "asc") {
            categoryProducts.sort((a, b) => a[2] - b[2]);
        }
        else {
            categoryProducts.sort((a, b) => b[2] - a[2]);
        }
    }
    else if (sortBy === "sales") {
        if (direction === "asc") {
            categoryProducts.sort((a, b) => a[4] - b[4]);
        }
        else {
            categoryProducts.sort((a, b) => b[4] - a[4]);
        }
    }
    else if (sortBy === "name") {
        if (direction === "asc") {
            categoryProducts.sort((a, b) => a[0].localeCompare(b[0]));
        }
        else {
            categoryProducts.sort((a, b) => b[0].localeCompare(a[0]));
        }
    }
    return categoryProducts;
}
