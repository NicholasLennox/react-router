import { Link } from "react-router-dom"

function ProductCard({product}) {
    return (
        <div className="card">
            <img src={product.imageUrl} alt={product.name} />
            <div className="card-content">
                <h4>{product.name}</h4>
                <p>{product.shortDescription}</p>
                <div className="card-meta">
                    <p>{product.price} Nok</p>
                    <p>{product.stock > 0 ? 'Has Stock!' : 'Out of stock!'}</p>
                </div>
            </div>

            {/* Link to product details */}
            <Link to={`/products/${product.id}`} className="button-link">
                View details
            </Link>
        </div>
    )
}

export default ProductCard