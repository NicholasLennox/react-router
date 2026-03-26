import products from "../data/products";

function getAllProducts() {
    return products.map(p => ({
        id: p.id,
        name: p.name,
        imageUrl: p.imageUrl,
        shortDescription: p.shortDescription,
        price: p.price,
        stock: p.stock
    }));
}

function getProductById(id) {
    return products.find(p => p.id === Number(id));
}

export { getAllProducts, getProductById }