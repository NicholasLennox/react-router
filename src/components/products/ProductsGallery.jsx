import ProductCard from "./ProductCard"

function ProductsGallery({products}) {

    return (
        <div className="card-container">
                {
                    products.map(product => {
                        return <ProductCard product={product} key={product.id} />
                    })
                }
            </div>
    )
}

export default ProductsGallery