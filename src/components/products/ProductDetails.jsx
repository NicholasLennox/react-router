function ProductDetails({product}) {

    return (
        <div className="product-details">
                <img src={product.imageUrl} alt={product.name} />
                <div>
                    <h4>{product.name}</h4>
                    <p>{product.description}</p>
                    <p>{product.price} Nok</p>
                    <p>{product.stock > 0 ? `Has stock! (${product.stock})` : "Out of stock!"}</p>
                    <p><strong>Brand: </strong>{product.brand}</p>
                    <p><strong>Category: </strong>{product.category}</p>
                    <p><strong>SKU: </strong>{product.sku}</p>
                    <button onClick={() => alert('Coming soon')} className="button-link">Purchase</button>
                </div>
            </div>
    )
}

export default ProductDetails